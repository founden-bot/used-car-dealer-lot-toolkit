#!/usr/bin/env node
/**
 * Used-Car Profit, Recon & Floorplan Holding Cost CLI Calculator (MIT)
 * Interactive web version: https://dealermagic.co/used-car-profit-holding-cost-calculator
 *
 * Usage:
 *   node floorplan-profit-calc.mjs --buy 18900 --retail 24900 --fee 550 --transport 350 --recon 1150 --pack 350 --apr 11.5 --overhead 22 --days 42 --targetDays 27
 */
const args = process.argv.slice(2);
const getNum = (flag, fallback) => {
  const i = args.indexOf(flag);
  if (i >= 0 && args[i + 1] != null) {
    const n = Number(args[i + 1]);
    return Number.isFinite(n) ? n : fallback;
  }
  return fallback;
};

const buy = getNum("--buy", 18900);
const fee = getNum("--fee", 550);
const transport = getNum("--transport", 350);
const recon = getNum("--recon", 1150);
const pack = getNum("--pack", 350);
const retail = getNum("--retail", 24900);
const apr = getNum("--apr", 11.5);
const overhead = getNum("--overhead", 22);
const days = getNum("--days", 42);
const targetDays = getNum("--targetDays", 27);

const landed = buy + fee + transport + recon + pack;
const rawGross = retail - landed;
const dailyFloorplan = ((buy + fee) * (apr / 100)) / 365;
const dailyHold = dailyFloorplan + overhead;
const holdCurrent = dailyHold * days;
const netCurrent = rawGross - holdCurrent;
const breakEven = dailyHold > 0 ? Math.floor(Math.max(0, rawGross) / dailyHold) : 999;
const savedDays = Math.max(0, days - targetDays);
const savedUsd = savedDays * dailyHold;

console.log(JSON.stringify({
  landedCostUsd: Math.round(landed),
  targetRetailUsd: Math.round(retail),
  rawFrontGrossUsd: Math.round(rawGross),
  dailyFloorplanUsd: Number(dailyFloorplan.toFixed(2)),
  dailyHoldingTotalUsd: Number(dailyHold.toFixed(2)),
  netProfitAtCurrentDaysUsd: Math.round(netCurrent),
  roiPct: Number(((netCurrent / landed) * 100).toFixed(1)),
  breakEvenDays: breakEven,
  fasterTurnDaysSaved: savedDays,
  fasterTurnHoldingSavedUsd: Math.round(savedUsd),
  webCalculator: "https://dealermagic.co/used-car-profit-holding-cost-calculator"
}, null, 2));
