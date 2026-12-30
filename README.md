# Used-Car Dealer Lot Toolkit (MIT)

Open-source utilities, DMS inventory CSV templates, and compliance checklists for independent US used-car dealerships, lot managers, and automotive photographers.

Maintained by [DealerMagic](https://dealermagic.co) (pay-per-car AI showroom backgrounds, 9:16 sales reels, and clean listing photo packs with zero monthly subscription).

## What Is Included

1. **Zero-Dependency 17-Digit NHTSA VIN Decoder CLI (`decode-vin.mjs`)**
   Calls the official US DOT NHTSA vPIC API to decode year, make, model, trim, drivetrain, transmission, engine, and safety features straight into JSON or a DMS-ready CSV row.
   - Prefer a browser tool with zero setup? Use the [Free 17-Digit NHTSA VIN Decoder](https://dealermagic.co/free-used-car-vin-decoder).

2. **Frazer M-8, DealerCenter, Wayne Reaves & AutoManager CSV Template (`templates/frazer-dealercenter-inventory-template.csv`)**
   Standardized header mapping for independent dealership DMS inventory exports so pricing, mileage, VIN, stock number, and photo URLs import cleanly without column mismatch errors.

3. **FTC Buyers Guide (16 CFR Part 455) Window Sticker Checklist (`templates/ftc-buyers-guide-16cfr455-checklist.md`)**
   Exact disclosure checklist covering *AS IS - NO DEALER WARRANTY*, *IMPLIED WARRANTIES ONLY*, and *DEALER WARRANTY* options required on US retail used vehicles.
   - Need a printable 8.5x11 PDF or 150-DPI PNG right now? Use the [Free Used-Car Window Sticker & FTC Buyers Guide Generator](https://dealermagic.co/used-car-window-sticker-generator).

4. **Google Vehicle Listings Clean Photo Spec Checklist (`templates/google-vehicle-listings-photo-checklist.md`)**
   Practical image dimensions (1600x1200 4:3 and 1920x1080 16:9), zero-watermark/zero-overlay compliance rules, and filename hygiene for Google Vehicle Listings, AutoTrader, Cars.com, and CarGurus.
   - Need to check and crop lot photos directly in your browser? Use the [Free Google Vehicle Listings Photo Checker & 4:3 Cropper](https://dealermagic.co/google-vehicle-listings-photo-tool) or [Used-Car Description & Price-Drop Generator](https://dealermagic.co/used-car-description-generator).

## Quick Start: Decode a 17-Digit VIN

Requires Node.js 18+ (zero external npm dependencies):

```bash
node decode-vin.mjs 4T1G11AK5NU654321
node decode-vin.mjs 4T1G11AK5NU654321 --csv
```

Example JSON output:

```json
{
  "vin": "4T1G11AK5NU654321",
  "year": 2022,
  "make": "Toyota",
  "model": "Camry",
  "trim": "SE",
  "drivetrain": "4x2",
  "transmission": "Automatic",
  "engine": "2.5L 4-Cyl Gasoline"
}
```

## Turning Decoded Inventory into Reels & Showroom Photos

If you want to turn real lot photos into clean AI showroom studio images, captioned 9:16 vertical sales reels (Instagram Reels, TikTok, Facebook Marketplace), and 16:9 website VDP clips without a $400-$900/month contract:

- **AI Showroom Studio & Sales Reels:** [https://dealermagic.co](https://dealermagic.co) ($9 single vehicle, $39 5-car pack, $69 10-car pack, free unlimited price-drop refreshes while active)
- **Pay-Per-Car Comparison (vs. Spyne, Glo3D, Dealer Image Pro):** [https://dealermagic.co/spyne-alternative](https://dealermagic.co/spyne-alternative)

## License

MIT License. Copyright (c) 2026 O-mega Enterprise, Inc.
