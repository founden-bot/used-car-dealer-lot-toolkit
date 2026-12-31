#!/usr/bin/env node
/**
 * DealerMagic Open-Source Auction Arrival Calculator & 6-Shot Walkaround CLI (MIT)
 * Usage:
 *   node auction-arrival-checklist.mjs --vin 1FTEW1EP5NFA12345 --hammer 26800 --fee 625 --hauler 475 --recon 950 --ask 32900 --daily 42
 * Web launchpad (printable 8.5x11 QR windshield sheet + $9 single-car sales reel pack):
 *   https://dealermagic.co/auction-arrival-listing?utm_source=github&utm_medium=cli&utm_campaign=auction_arrival_jan2027
 */

function arg(name, fallback = "") {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const vin = arg("vin", "").trim().toUpperCase();
const hammer = Number(arg("hammer", "26800")) || 0;
const fee = Number(arg("fee", "625")) || 0;
const hauler = Number(arg("hauler", "475")) || 0;
const recon = Number(arg("recon", "950")) || 0;
const ask = Number(arg("ask", "32900")) || 0;
const daily = Math.max(1, Number(arg("daily", "42")) || 42);

const allIn = hammer + fee + hauler + recon;
const gross = ask - allIn;
const fiveDayBurn = daily * 5;

async function main() {
  if (/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
    const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`);
    if (res.ok) {
      const data = await res.json();
      const row = data?.Results?.[0] || {};
      const title = [row.ModelYear, row.Make, row.Model, row.Trim].filter(Boolean).join(" ");
      console.log(`VIN: ${vin}`);
      console.log(`Vehicle: ${title || "Unknown"} (${row.DriveType || "N/A"} / ${row.TransmissionStyle || "N/A"})`);
    }
  } else {
    console.log("Tip: pass --vin <17-char VIN> for live NHTSA factory decode.");
  }

  console.log("\n--- Wholesale Economics ---");
  console.log(`All-In Cost:       $${allIn.toLocaleString()}`);
  console.log(`Target Asking:     $${ask.toLocaleString()}`);
  console.log(`Projected Gross:   $${gross.toLocaleString()}`);
  console.log(`5-Day Wait Burn:   $${fiveDayBurn.toLocaleString()} ($${daily}/day floorplan & depreciation)`);
  console.log(`DealerMagic Pack:  $9/car (no subscription; saves ${Math.round(fiveDayBurn / 9)}x vs waiting 5 days)`);

  console.log("\n--- 6-Shot Auction-Arrival Phone Walkaround ---");
  [
    "1. Front 3/4 Hero (2 steps back, 10% margin around bumpers; remove auction lane barcode)",
    "2. Rear 3/4 Exterior (sun behind your back)",
    "3. Straight Driver Side Profile",
    "4. Running Dash & Odometer (proves exact mileage and clean cluster)",
    "5. Open-Door Driver Seat, Bolster & Console",
    "6. Back Seat, Cargo / Bed & Tire Tread",
  ].forEach((s) => console.log(" [ ]", s));

  console.log("\nPrintable QR windshield sheet & $9 sales reel pack:");
  console.log("https://dealermagic.co/auction-arrival-listing?utm_source=github&utm_medium=cli&utm_campaign=auction_arrival_jan2027");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
