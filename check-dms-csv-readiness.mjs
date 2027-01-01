#!/usr/bin/env node
/**
 * Independent dealer inventory and photo list, MIT. Node built-ins only.
 * node check-dms-csv-readiness.mjs inventory.csv
 * node check-dms-csv-readiness.mjs inventory.csv --photo-list > lot-photos.csv
 *
 * Runs offline. No image requests, file uploads, VIN lookups or telemetry.
 */
import { readFileSync } from "node:fs";

const [file, option, ...extra] = process.argv.slice(2);
const web = "https://dealermagic.co/check-inventory?from=toolkit&utm_source=github&utm_medium=cli&utm_campaign=inventory_photos";
const checklist = "https://dealermagic.co/car-photo-checklist?utm_source=dealer_resource&utm_campaign=lot_photo_guide&utm_medium=inventory";

function stop(message) {
  console.error(message);
  process.exit(1);
}
if (!file || file.startsWith("--") || (option && option !== "--photo-list") || extra.length) {
  stop("Usage: node check-dms-csv-readiness.mjs inventory.csv [--photo-list]");
}

// Quoted fields can contain commas, escaped quotes and multiple lines of dealer notes.
function records(text) {
  const rows = [];
  let row = [], field = "", quoted = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') field += ch;
      else if (text[i + 1] === '"') { field += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (ch === "," || ch === "\n") {
      row.push(field.trim());
      field = "";
      closed = false;
      if (ch === "\n") {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else if (ch === '"' && !field && !closed) {
      quoted = true;
    } else if (ch === '"' || (closed && ch.trim())) {
      stop("Check the quotation marks in CSV record " + (rows.length + 1) + ".");
    } else {
      field += ch;
    }
  }
  if (quoted) stop("Unclosed quotation mark in the CSV.");
  if (rows.length < 2) stop("Include column names and at least one vehicle.");
  return rows;
}
let raw;
try { raw = readFileSync(file, "utf8"); }
catch { stop("Could not read the inventory file. Use a UTF-8 CSV export."); }
const [header, ...data] = records(raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n") + "\n");
const keys = header.map(s => s.toLowerCase().replace(/[^a-z0-9]/g, ""));
const named = keys.filter(Boolean);
if (!named.length || named.length !== new Set(named).size) stop("Use a single header row with distinct column names.");
const clean = value => String(value).replace(/[\u0000-\u001f\u007f-\u009f]+/g, " ").trim();
function cell(value) {
  const safe = clean(value).replace(/^[=+@-]/, "'$&");
  return '"' + safe.replaceAll('"', '""') + '"';
}
const photoColumns = ["mainphoto","primaryimageurl","imagelink","imageurl","photourl","photourls","imageurls","images","photos","photolist","additionalimagelink","additionalimagelinks"];
for (let i = 1; i <= 12; i++) photoColumns.push("photo"+i,"image"+i,"photourl"+i,"imageurl"+i);
function photoLinks(record) {
  const links = new Set();
  let first = "";
  for (const column of photoColumns) {
    for (const item of (record[column] || "").split(/\s*\|\s*|[;,\s]+(?=https?:\/\/)/i)) {
      const value = item.trim();
      if (value && !first) first = value;
      if (!/^https:\/\//i.test(value) || /[\s\\]/.test(value) || value.length > 2048) continue;
      try {
        const url = new URL(value);
        if (url.username || url.password || url.port || !/^(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,63}$/.test(url.hostname) ||
          /\.(?:localhost|local|internal|lan|home|invalid|onion)$/.test(url.hostname)) continue;
        url.hash = "";
        links.add(url.href);
      } catch { /* Leave broken addresses out of the team file. */ }
    }
  }
  const values = [...links].slice(0,12);
  let primary;
  try {
    const url = new URL(first);
    url.hash = "";
    if (values[0] === url.href) primary = url.href;
  } catch { /* Missing or malformed cover link. */ }
  return {values, primary};
}
const counts = new Map();
const count = key => counts.set(key, (counts.get(key) || 0) + 1);
const units = data.map((cols,i) => {
  if (cols.length !== keys.length) stop("Check column count in CSV record " + (i+2) + ". Quote values containing commas.");
  const row = Object.fromEntries(keys.map((key,index) => [key,cols[index]]));
  const pick = (...names) => names.map(k => row[k]).find(Boolean) || "";
  const stock = pick("stocknumber","stock","stockno","stockid","vehiclestocknumber","unit","unitnumber","sku");
  const stockKey = stock.replace(/^#+/,"").replace(/\s+/g,"").toUpperCase();
  const vin = pick("vin","vinnumber","vehiclevin").toUpperCase();
  const status = pick("status","inventorystatus","lotstatus","vehiclestatus","salestatus","availability","stage").replace(/[_-]/g," ");
  const excluded = !/^not sold$/i.test(status) &&
    /\b(sold|retired|wholesale|wholesaled|delivered|off ?lot|archived|inactive|unavailable|auctioned|auction|traded out|out of stock|not available|pending|deposit|hold|held|reserved)\b/i.test(status);
  const year = pick("year","modelyear","yr"), make = pick("make","brand","manufacturer"), model = pick("model","vehiclemodel");
  const price = pick("internetprice","price","askingprice","saleprice","retailprice","listprice","webprice","cashprice","specialprice","sellingprice","dealerprice").replace(/\s*USD$/i,"");
  const amount = /^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(price) ? Number(price.replace(/[$,\s]/g,"")) : 0;
  const miles = pick("mileage","odometer","odometerreading","miles","odo");
  const links = photoLinks(row);
  for (const link of links.values) count(link);
  if (stockKey) count("stock:"+stockKey);
  if (vin.length===17) count("vin:"+vin);
  const issues = [], notes = [];
  if (!stockKey || stock.length>64) issues.push("check stock number");
  if (!(year && make && model)) issues.push("check year, make and model");
  if (!(amount>0 && amount<=999999999.99)) issues.push("check asking price");
  if (!miles) notes.push("no odometer");
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) notes.push(vin ? "invalid VIN format" : "no VIN");
  return { stock:stock || "Row "+(i+1), stockKey, vin, title:[year,make,model].filter(Boolean).join(" "),
    amount, excluded, issues, notes, cover:links.primary };
});

let ready=0, excluded=0, attention=0;
const report = [["Stock or row","Vehicle","Photo task","Four-shot checklist"]];
for (const unit of units) {
  if (unit.excluded) { excluded++; continue; }
  const {stock, stockKey, vin, title, amount, issues, notes, cover} = unit;
  const conflict = counts.get("stock:"+stockKey)>1 || counts.get("vin:"+vin)>1;
  if (conflict) issues.push("resolve duplicate stock number or VIN");
  if (!issues.length) ready++;
  const action = conflict || !stockKey || stock.length>64 ? "Verify the stock number and VIN first." :
    !cover ? "Take a cover photo or supply a public HTTPS image link." :
    counts.get(cover)>1 ? "Check the cover link repeated on another row." : "";
  if (action) attention++;
  report.push([stock, title, action || "Open the cover and check the car and file size.", checklist]);
  if (!option) {
    const price = amount ? amount.toLocaleString("en-US",{style:"currency",currency:"USD"}) : "";
    console.log(clean([issues.length ? "[FIX NEEDED]" : "[SPECS READY]",stock,title,price,...issues,...notes,action || "cover link present, file unchecked"].filter(Boolean).join(" | ")));
  }
}
if (option === "--photo-list") {
  process.stdout.write(report.map(row => row.map(cell).join(",")).join("\r\n")+"\r\n");
} else {
  console.log("Total vehicles", data.length, "| Sold or held", excluded, "| Specs ready", ready, "| Need price or detail fixes", data.length-excluded-ready, "| Photo tasks", attention);
  console.log("To check image access, size and identical files, open your authorized CSV in DealerMagic.");
  console.log(web);
}
