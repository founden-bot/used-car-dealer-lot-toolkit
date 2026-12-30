# Used-Car Dealer Lot Toolkit (MIT)

Open-source CLI utilities, DMS CSV templates, and federal/state compliance checklists for independent US used-car dealerships and automotive lot photographers, maintained by **[DealerMagic](https://dealermagic.co)**.

## Check Whether Your Own Inventory Can Make a Usable Listing (No Sign-Up)

Upload your Frazer, DealerCenter, AutoManager, Wayne Reaves, DealerClick, MotorLot, or Dealer OS CSV export (or test a single 17-digit VIN + real lot photos) live in your browser to see which units pass Google Vehicle Listings, Facebook Marketplace, and 9:16 sales reel requirements:

- **Live Inventory Readiness Check & First Usable Listing Preview:** https://dealermagic.co/check-inventory
- **Frazer CSV direct check:** https://dealermagic.co/check-inventory?dms=frazer
- **DealerCenter CSV direct check:** https://dealermagic.co/check-inventory?dms=dealercenter
- **AutoManager CSV direct check:** https://dealermagic.co/check-inventory?dms=automanager

## Included CLI Scripts & Templates

1. **Independent DMS CSV Listing-Readiness CLI (`check-dms-csv-readiness.mjs`)**
   - Audits local Frazer, DealerCenter, AutoManager, Wayne Reaves, DealerClick, or custom CSV inventory exports for missing Stock #s, $0 asking prices, missing Year/Make/Model, and VIN/odometer gaps.
   - Interactive web version with photo resolution check + live 9:16 reel & clean photo preview: https://dealermagic.co/check-inventory
2. **17-Digit US NHTSA VIN Decoder (`decode-vin.mjs`)**
   - Zero-dependency Node.js CLI decoding any 17-character US VIN against official DOT NHTSA vPIC data.
   - Interactive web tool & free public JSON API: https://dealermagic.co/free-used-car-vin-decoder
3. **Used-Car Profit, Recon & Floorplan Holding Cost CLI (`floorplan-profit-calc.mjs`)**
   - Computes landed cost, daily floorplan APR carry, break-even days on lot, and holding cost saved from faster turn.
   - Interactive web calculator: https://dealermagic.co/used-car-profit-holding-cost-calculator
4. **US State-by-State FTC Buyers Guide & Statutory Warranty Reference (`docs/state-buyers-guide-laws.md`)**
   - Quick lookup for 15 top US used-car retail states (California BHPH, New York, Massachusetts, New Jersey, Minnesota, Connecticut, Illinois, Arizona, Texas, Florida, Georgia, Ohio, Pennsylvania, North Carolina, Michigan).
   - Free printable 8.5x11 state-configured FTC Buyers Guide generators: https://dealermagic.co/buyers-guide
5. **Independent DMS Inventory CSV Templates (`templates/`)**
   - Ready-to-import CSV schemas compatible with Frazer, DealerCenter, AutoManager, Wayne Reaves, DealerClick, MotorLot, and Dealer OS.
   - Full DMS CSV mapping guides: https://dealermagic.co/integrations
6. **AI Agent Skill (`skills/dealermagic-used-car-merchandising/SKILL.md`)**
   - Agent-ready skill definition for Claude Code, OpenClaw, and Codex workflows.

## Free Browser Tools for Used-Car Lots (No Signup)

- **Inventory Listing Readiness Check (CSV / VIN + Lot Photos):** https://dealermagic.co/check-inventory
- **17-Digit NHTSA VIN Decoder:** https://dealermagic.co/free-used-car-vin-decoder
- **Used-Car Window Sticker & FTC Buyers Guide Generator:** https://dealermagic.co/used-car-window-sticker-generator
- **State-by-State FTC Buyers Guides (15 States):** https://dealermagic.co/buyers-guide
- **Car License Plate Blur & Dealer Plate Cover Tool:** https://dealermagic.co/car-license-plate-blur-tool
- **Used-Car Profit & Floorplan Holding Cost Calculator:** https://dealermagic.co/used-car-profit-holding-cost-calculator
- **Google Vehicle Listings Clean 4:3 / 16:9 Photo Checker:** https://dealermagic.co/google-vehicle-listings-photo-tool
- **Marketplace & Price-Drop Description Generator:** https://dealermagic.co/used-car-description-generator

## Pay-Per-Car AI Showroom Studio & 9:16 Sales Reels

Need to turn raw outdoor lot photos into AI Showroom Studio hero shots, captioned 9:16 Reels/TikTok/Shorts videos, 16:9 VDP cuts, and clean Google Vehicle Listings photos without a monthly contract?

- **Pricing:** $9 single car, $39 for 5 cars ($7.80/car), $69 for 10 cars ($6.90/car), valid 12 months, unlimited free price-drop refreshes: https://dealermagic.co/pricing
- **Compare vs monthly vendors (Spyne, Glo3D, Dealer Image Pro, Impel/SpinCar, Flick Fusion, CarCutter, AutoBG):** https://dealermagic.co/vs
