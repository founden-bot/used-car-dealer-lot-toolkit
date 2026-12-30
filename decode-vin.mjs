#!/usr/bin/env node
/**
 * Zero-dependency 17-digit US VIN decoder powered by the official US DOT NHTSA vPIC API.
 * Usage:
 *   node decode-vin.mjs 4T1G11AK5NU654321
 *   node decode-vin.mjs 4T1G11AK5NU654321 --csv
 */

const rawVin = (process.argv[2] || "").trim().toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, "");
const asCsv = process.argv.includes("--csv");

if (rawVin.length !== 17) {
  console.error("Error: Provide a valid 17-character VIN (excluding I, O, Q).");
  console.error("Example: node decode-vin.mjs 4T1G11AK5NU654321");
  process.exit(1);
}

const clean = (v) => {
  if (!v) return "";
  const s = String(v).trim();
  return /^(not applicable|null|n\/a|0)$/i.test(s) ? "" : s;
};

async function main() {
  const url = `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/${encodeURIComponent(rawVin)}?format=json`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`NHTSA vPIC HTTP ${res.status}`);
  const data = await res.json();
  const row = data?.Results?.[0];
  if (!row) throw new Error("No NHTSA decode result returned.");

  const year = Number.parseInt(row.ModelYear || "", 10) || null;
  const disp = clean(row.DisplacementL);
  const cyl = clean(row.EngineCylinders);
  const fuel = clean(row.FuelTypePrimary);
  const engine = [disp ? `${Number(disp).toFixed(1)}L` : "", cyl ? `${cyl}-Cyl` : "", fuel].filter(Boolean).join(" ");

  const decoded = {
    vin: rawVin,
    year,
    make: clean(row.Make),
    model: clean(row.Model),
    trim: clean(row.Trim) || clean(row.Series),
    bodyClass: clean(row.BodyClass),
    drivetrain: clean(row.DriveType),
    transmission: clean(row.TransmissionStyle),
    engine,
    fuelType: fuel,
    doors: clean(row.Doors),
    plantCountry: clean(row.PlantCountry),
  };

  if (asCsv) {
    const headers = ["VIN", "Year", "Make", "Model", "Trim", "Drivetrain", "Transmission", "Engine", "FuelType"];
    const vals = [decoded.vin, decoded.year ?? "", decoded.make, decoded.model, decoded.trim, decoded.drivetrain, decoded.transmission, decoded.engine, decoded.fuelType];
    console.log(headers.join(","));
    console.log(vals.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
  } else {
    console.log(JSON.stringify(decoded, null, 2));
  }
}

main().catch((err) => {
  console.error("Decode failed:", err.message);
  process.exit(1);
});
