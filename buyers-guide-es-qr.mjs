#!/usr/bin/env node
/**
 * Spanish 16 CFR 455.5 FTC Buyers Guide (Guia del Comprador) + Lot QR Checklist CLI
 * Zero external dependencies (Node 18+). Decodes any 17-digit US VIN via official NHTSA vPIC
 * and generates a ready-to-print Spanish 16 CFR 455.5 text summary + Lot QR payload.
 *
 * Usage:
 *   node buyers-guide-es-qr.mjs --vin 1FTEW1EP5NFA12345 --stock DM-4105 --price 33900 --warranty as-is --dealer "Apex Auto Sales" --sms "+15125550199"
 */

const args = process.argv.slice(2);
const getArg = (flag, fallback = "") => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const vin = getArg("--vin").trim().toUpperCase();
const stock = getArg("--stock", "DM-1001").trim();
const price = Number(getArg("--price", "0"));
const warranty = getArg("--warranty", "as-is").toLowerCase();
const dealer = getArg("--dealer", "Independent Auto Dealer").trim();
const sms = getArg("--sms", "").trim();

if (!vin || vin.length !== 17) {
  console.error("Usage: node buyers-guide-es-qr.mjs --vin <17-char-VIN> [--stock DM-4105] [--price 33900] [--warranty as-is|implied|dealer] [--dealer \"Dealer Name\"] [--sms \"+15125550199\"]");
  process.exit(1);
}

const warrantyBlocks = {
  "as-is": "COMO ESTA - SIN GARANTIA DEL CONCESIONARIO\nEL CONCESIONARIO NO OFRECE NINGUNA GARANTIA PARA ESTE VEHICULO, CON EXCEPCION DE LAS GARANTIAS QUE NO PUEDAN RENUNCIARSE SEGUN LA LEY ESTATAL.",
  "implied": "SOLO GARANTIAS IMPLICITAS\nEl concesionario no hace ninguna promesa de reparar nada que necesite reparacion cuando usted compre el vehiculo o despues. Pero las garantias implicitas segun la ley estatal pueden darle algunos derechos si el concesionario vende el vehiculo con problemas serios.",
  "dealer": "GARANTIA DEL CONCESIONARIO\n[ ] GARANTIA COMPLETA   [ ] GARANTIA LIMITADA\nEl concesionario pagara ___% de la mano de obra y ___% de las piezas para los sistemas cubiertos que fallen durante el periodo de garantia."
};

async function run() {
  const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvaluesextended/${encodeURIComponent(vin)}?format=json`);
  if (!res.ok) throw new Error(`NHTSA vPIC HTTP ${res.status}`);
  const data = await res.json();
  const v = data.Results?.[0] || {};
  const year = v.ModelYear || "N/A";
  const make = v.Make || "N/A";
  const model = v.Model || "N/A";
  const trim = v.Trim || "";
  const title = [year, make, model, trim].filter(Boolean).join(" ");

  const qrPayload = sms
    ? `SMSTO:${sms}:Hola ${dealer}, me interesa el ${title} (Stock #${stock}, VIN ${vin})`
    : `https://dealermagic.co/es?vin=${encodeURIComponent(vin)}&stock=${encodeURIComponent(stock)}`;

  console.log("================================================================");
  console.log("  GUIA DEL COMPRADOR (16 CFR 455.5 - FTC SPANISH BUYERS GUIDE)");
  console.log("================================================================");
  console.log(`Concesionario : ${dealer}`);
  console.log(`Vehiculo      : ${title}`);
  console.log(`VIN           : ${vin}`);
  console.log(`Stock #       : ${stock}`);
  if (price > 0) console.log(`Precio        : $${price.toLocaleString("en-US")}`);
  console.log("----------------------------------------------------------------");
  console.log(warrantyBlocks[warranty] || warrantyBlocks["as-is"]);
  console.log("----------------------------------------------------------------");
  console.log("CONTRATO DE MANTENIMIENTO: Disponible con costo adicional. Pregunte por los detalles de cobertura, deducibles, precio y exclusiones.");
  console.log("INSPECCION PREVIA: Pregunte al concesionario si su mecanico puede inspeccionar el vehiculo dentro o fuera del lote.");
  console.log("----------------------------------------------------------------");
  console.log(`LOT QR PAYLOAD: ${qrPayload}`);
  console.log("PRINT 8.5x11 PDF + SCANNABLE QR SHEET (FREE, NO SIGN-UP):");
  console.log("https://dealermagic.co/es?utm_source=github&utm_medium=cli&utm_campaign=spanish_buyers_guide_jan2027");
  console.log("TURN 4-6 REAL LOT PHOTOS INTO A 9:16 SALES REEL ($9/CAR):");
  console.log("https://dealermagic.co/before-and-after?utm_source=github&utm_medium=cli&utm_campaign=spanish_buyers_guide_jan2027");
  console.log("================================================================");
}

run().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
