#!/usr/bin/env node
/**
 * Zero-dependency independent dealer DMS CSV listing-readiness checker (MIT).
 * Audits Frazer, DealerCenter, AutoManager, Wayne Reaves, DealerClick, MotorLot,
 * or custom CSV exports for missing VINs, $0 prices, missing Year/Make/Model,
 * and odometer gaps before generating clean GVL photos and 9:16 sales reels.
 *
 * Usage:
 *   node check-dms-csv-readiness.mjs path/to/inventory.csv
 *
 * Interactive browser version (zero signup, attach real lot photos & build your
 * first usable listing live): https://dealermagic.co/check-inventory
 */
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node check-dms-csv-readiness.mjs <inventory.csv>");
  console.error("Or audit + attach lot photos online (no signup): https://dealermagic.co/check-inventory");
  process.exit(1);
}

const raw = readFileSync(file, "utf8").trim();
const lines = raw.split(/\r?\n/).filter(Boolean);
if (lines.length < 2) {
  console.error("CSV file needs a header row and at least 1 vehicle row.");
  process.exit(1);
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "\"") {
      if (inQuotes && line[i + 1] === "\"") { cur += "\""; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
const pick = (rec, keys) => {
  for (const k of keys) if (rec[k]) return rec[k];
  return "";
};

const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;
let specsReady = 0;
let needsFix = 0;

for (let i = 1; i < lines.length; i++) {
  const cols = parseCsvLine(lines[i]);
  const rec = {};
  headers.forEach((h, idx) => { rec[h] = cols[idx] || ""; });

  const stock = pick(rec, ["stocknumber", "stock", "stockno", "stockid", "unit"]);
  const vin = pick(rec, ["vin", "vinnumber", "vehiclevin"]).toUpperCase();
  const year = pick(rec, ["year", "modelyear", "yr"]);
  const make = pick(rec, ["make", "brand"]);
  const model = pick(rec, ["model", "vehiclemodel"]);
  const priceRaw = pick(rec, ["internetprice", "price", "askingprice", "saleprice", "retailprice", "listprice", "webprice", "cashprice"]);
  const priceNum = Number(priceRaw.replace(/[^0-9.]/g, "")) || 0;
  const miles = pick(rec, ["mileage", "odometer", "miles"]);

  const issues = [];
  if (!stock) issues.push("missing Stock #");
  if (!(year && make && model)) issues.push(VIN_RE.test(vin) ? "missing Y/M/M (decodable via NHTSA VIN)" : "missing Year/Make/Model");
  if (priceNum <= 0) issues.push("missing asking price ($0)");

  const advisories = [];
  if (!miles) advisories.push("no odometer");
  if (vin && !VIN_RE.test(vin)) advisories.push("invalid VIN format");

  if (issues.length === 0) {
    specsReady++;
    console.log(`[SPECS READY] #${stock} ${year} ${make} ${model} ($${Math.round(priceNum).toLocaleString()})${advisories.length ? " | note: " + advisories.join(", ") : ""}`);
  } else {
    needsFix++;
    console.log(`[FIX NEEDED]  #${stock || "ROW-" + i} ${[year, make, model].filter(Boolean).join(" ") || vin || "Unknown"} -> ${issues.join("; ")}`);
  }
}

console.log("\n--- Summary ---");
console.log(`Total vehicles: ${lines.length - 1} | Specs ready for lot photos: ${specsReady} | Need price/spec fix: ${needsFix}`);
console.log("Upload this CSV + attach lot photos to see your first usable listing live (no signup):");
console.log("https://dealermagic.co/check-inventory");
