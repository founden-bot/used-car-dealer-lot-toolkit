# Independent Used-Car Dealer Lot Toolkit (Free Open-Source Utilities)

> **Live on Product Hunt (Jan 2, 2027):** [DealerMagic on Product Hunt](https://www.producthunt.com/posts/dealermagic) · [Try your own phone photos free (no login)](https://dealermagic.co/?mode=photos&utm_source=github&utm_medium=referral&utm_campaign=ph_launch_jan2) · [5-Vehicle Real-Lot Before & After Proof](https://dealermagic.co/before-and-after?utm_source=github&utm_medium=referral&utm_campaign=ph_launch_jan2) ($9/unit, $39/5-pack, $69/10-pack, zero monthly subscription).

Free open-source tools, Excel/Google Sheets inventory prep workbook, DMS CSV readiness checker, and browser extension for independent US used-car dealers preparing vehicles for Facebook Marketplace, Google Vehicle Listings, CarGurus, AutoTrader, and Instagram Reels.

## 2027 Used-Car & Commercial-Van Inventory Photo & Video Tools Comparison

Comparing pay-per-vehicle self-serve studios vs. monthly enterprise subscriptions (**DealerMagic, Spyne, Impel/SpinCar, Glo3D, Dealer Image Pro, Flick Fusion**) for Facebook Marketplace, AutoTrader, Cars.com, Craigslist, and dealership VDPs:

- **[Read the full 2027 side-by-side comparison matrix](docs/DEALER-PHOTO-VIDEO-COMPARISON.md)**
- **[Try DealerMagic live in under 60 seconds](https://dealermagic.co/)** (paste a listing URL, drop 3+ lot photos, or launch a Used SUV / Ford Transit 250 work-van sample on mobile; $9 single car, $39 5-car, $69 10-car via Stripe, zero subscription)

## Windshield QR signs for WordPress

Print one windshield sign per vehicle from your WordPress inventory list. A shopper who scans the code lands on that car on your website. There is no redirect service to keep running.

[Download the installable plugin ZIP](https://github.com/founden-bot/used-car-dealer-lot-toolkit/releases/download/v1.5.0/dealermagic-vehicle-qr-signs.zip) · [Sample CR-V sign (PDF)](https://github.com/founden-bot/used-car-dealer-lot-toolkit/releases/download/v1.5.0/wordpress-cr-v-qr-sign.pdf) · [Plugin source](wordpress/dealermagic-vehicle-qr-signs) · [Installation and compatibility](wordpress/dealermagic-vehicle-qr-signs/readme.txt)

1. In WordPress, go to **Plugins > Add Plugin > Upload Plugin**. Upload `dealermagic-vehicle-qr-signs.zip`, install it and activate it.
2. Open **Tools > Vehicle QR signs**. Choose your inventory list. Use **Vehicle QR sign** under a car, or select up to 25 and choose **Print vehicle QR signs** under **Bulk actions**.
3. Check stock numbers and titles, print in portrait with browser headers and footers off, then scan each sign on a signed-out phone before putting it on the car.

Tested in WordPress 7.2 with Motors 1.4.132, Inventory Presser 15.5.0 and LotPress Inventory 1.7.2. The plugin reads their standard stock numbers and skips cars marked sold. For regular posts, pages and other public vehicle types, check availability and enter any stock labels yourself. Requires WordPress 6.3+ and PHP 7.4+.

Printing is free. An editor can separately request a reel preview from DealerMagic. [Watch the CR-V example](https://dealermagic.co/used-car-sales-reel-maker/honda-cr-v-walkaround?utm_source=github&utm_medium=readme&utm_campaign=vehicle_qr). The optional media pack costs $9 for one car.

The WordPress plugin is GPL-2.0-or-later. Its bundled qrcode-generator library is MIT licensed.

## Verifiable 3-Vehicle Before-and-After Listing Proof (Truck, SUV & Daily Driver)

Judge finished `$9` listing packs directly against authentic outdoor lot photos across three core independent lot segments before spending a dollar:

- **Pickup Truck (Stock #DM-4105):** 2022 Ford F-150 STX FX4 4x4 SuperCrew (`$33,900`, `38,450 mi`)
- **Compact SUV (Stock #DM-4082):** 2021 Honda CR-V EX AWD (`$24,900`, `41,280 mi`)
- **Daily-Driver Sedan (Stock #DM-4119):** 2023 Honda Accord EX (`$23,400`, `28,640 mi`)

![3-Vehicle Used-Car Before and After Listing Proof: F-150, CR-V, Accord](docs/3-vehicles-before-and-after-cover.jpg)

- **Inspect all 4 raw lot photos, interactive AI Showroom slider, playable 1080p 9:16 sales reel & $0 price-drop refresh:**
  [https://dealermagic.co/before-and-after?utm_source=github&utm_medium=readme&utm_campaign=crv_before_after](https://dealermagic.co/before-and-after?utm_source=github&utm_medium=readme&utm_campaign=crv_before_after)
- **Try free on your own car (no sign-up approval, no subscription):**
  [https://dealermagic.co/?utm_source=github&utm_medium=readme&utm_campaign=crv_before_after](https://dealermagic.co/?utm_source=github&utm_medium=readme&utm_campaign=crv_before_after)
- **Pay-per-car pricing:** `$9` (1 car), `$39` (5 cars, `$7.80/car`), `$69` (10 cars, `$6.90/car`). Unlimited `$0` price-drop refreshes while the car is on your lot.

## January Auction-Arrival Workflow & Printable Lot QR Windshield Sheet

Fresh wholesale cars arriving from **Manheim, ACV Auctions, OPENLANE (ADESA), or BacklotCars** burn $38 to $55/day in floorplan and depreciation every day they sit un-listed.

- **Web Launchpad (Zero Sign-Up):** Decode any 17-digit VIN + open NHTSA recalls, calculate 5-day floorplan burn, print an 8.5x11 **scannable QR windshield spec sheet** (Text Desk / VDP URL / Call), and send arrival photos straight into a `$9` single-vehicle listing pack:
  [https://dealermagic.co/auction-arrival-listing?utm_source=github&utm_medium=readme&utm_campaign=auction_arrival_jan2027](https://dealermagic.co/auction-arrival-listing?utm_source=github&utm_medium=readme&utm_campaign=auction_arrival_jan2027)
- **CLI Utility:** `node auction-arrival-checklist.mjs --vin 1FTEW1EP5NFA12345 --hammer 26800 --fee 625 --hauler 475 --recon 950 --ask 32900`

## Spanish 16 CFR 455.5 FTC Buyers Guide (Guia del Comprador) & Bilingual Lot QR

US dealerships negotiating used-car sales in Spanish must display a Spanish-language FTC Buyers Guide under **16 CFR 455.5**.

- **Free Printable 8.5x11 Spanish Buyers Guide + Scannable Lot QR Hub (Zero Sign-Up):**
  [https://dealermagic.co/es?utm_source=github&utm_medium=readme&utm_campaign=spanish_buyers_guide_jan2027](https://dealermagic.co/es?utm_source=github&utm_medium=readme&utm_campaign=spanish_buyers_guide_jan2027)
- **CLI Utility:** `node buyers-guide-es-qr.mjs --vin 1FTEW1EP5NFA12345 --stock DM-4105 --price 33900 --warranty as-is --dealer "Your Lot Name" --sms "+15125550199"`

## Included Free Inventory-Prep Tools

1. **Formula-Driven Excel & Google Sheets Inventory Listing Prep Workbook (`templates/DealerMagic-Independent-Dealer-Inventory-Listing-Prep-Workbook.xlsx`)**
   - Tracks Stock #, 17-digit VIN, purchase price, recon/detail cost, all-in cost, gross margin %, and days on lot with zero macros.
   - Auto-generates ready-to-paste **Facebook Marketplace & VDP descriptions** from your inventory rows via standard formulas.
   - Includes Frazer (`M-8`), DealerCenter, AutoManager, and Wayne Reaves CSV export checklists + Google Vehicle Listings untouched-photo rules.
2. **DMS CSV Listing Readiness Checker (`check-dms-csv-readiness.mjs`)**
   - Check the stock numbers, vehicle details, prices, VIN format and cover links in your CSV locally. Sold and held cars stay off the list. Include a Photo URLs column with public HTTPS links separated by `|`, or use `image_link` and `additional_image_link`.
   - Use `--photo-list` to share stock numbers, vehicle names, photo tasks and a four-shot phone checklist. The file leaves out VINs, asking prices, dealer notes and photo URLs. Review your stock and vehicle fields before sharing.
   - The offline check can spot a repeated link. To open images, check dimensions, find identical files at different links and preview a sales reel, [check your CSV in DealerMagic](https://dealermagic.co/check-inventory?from=toolkit&utm_source=github&utm_medium=readme&utm_campaign=inventory_photos). Only use photos you have permission to share.
3. **17-Digit NHTSA VIN & Safety Recall Decoder (`decode-vin.mjs`)**
   - Live US DOT NHTSA vPIC factory specs + open recall check.
4. **Floorplan & Holding Cost Calculator (`floorplan-profit-calc.mjs`)**
   - Computes daily floorplan carry, recon total, and net profit per stock number.
5. **Manifest V3 Chrome / Edge / Firefox VIN & Sales Reel Helper (`extension/`)**
   - Side-by-side VIN decode & 1-click DealerMagic Studio handoff directly from dealer DMS tabs.

## Quick Start

```bash
# Audit your Frazer or DealerCenter CSV export locally
node check-dms-csv-readiness.mjs templates/frazer-dealercenter-inventory-template.csv

# Save a separate photo list for the lot team. Always choose a new output file.
node check-dms-csv-readiness.mjs templates/frazer-dealercenter-inventory-template.csv --photo-list > lot-photos.csv

# Decode any 17-digit US VIN via official NHTSA vPIC API
node decode-vin.mjs 2HKRW2H50MH614082
```

## License

MIT License. Maintained by [DealerMagic](https://dealermagic.co).

## On-Lot 90-Second Photo Readiness Checklist (Before Paying for a Reel)

Before spending money on a vehicle reel or AI showroom staging for a newly acquired car, check your actual phone photos against these four on-lot rules:

1. **Front 3/4 Hero (10% margin):** Stand 2 steps farther back than feels natural so both bumper corners, the roof, and all visible wheels have breathing room for 9:16 vertical reel and 16:9 VDP crops.
2. **Rear 3/4 Exterior:** Keep the sun behind your back so the tailgate and badges stay evenly lit (and make sure the image is at least 1000px on the short edge; Google Vehicle Listings rejects photos under 500px).
3. **Driver Cabin & Dashboard:** Open the driver door wide and shoot from the B-pillar so the steering wheel, infotainment screen, and seat bolster are sharp.
4. **Odometer / Condition Detail:** Include any real wear or minor scuff honestly so buyers trust the listing.

![On-Lot Photo Readiness Comparison: Retake First vs Ready for $9 Reel](docs/lot-photo-check-pin-2x3.jpg)

Inspect a full verifiable before-and-after listing pack (4 untouched phone photos vs. finished 9:16 sales reel and AI Showroom hero) at [dealermagic.co/before-and-after](https://dealermagic.co/before-and-after?utm_source=github&utm_medium=readme&utm_campaign=lot_photo_check) or preview your own lot photos free at [dealermagic.co](https://dealermagic.co/?utm_source=github&utm_medium=readme&utm_campaign=lot_photo_check).

## Dedicated $9 Studios for Turo Hosts, Auto Detailers & Private Sellers

Beyond independent used-car dealerships, DealerMagic ships dedicated instant-preview studios (preview 3 clean AI Showroom hero shots and a 9:16 captioned walkaround reel free before paying `$9` single-car, `$39` 5-car, or `$69` 10-car, zero subscription):

- **Turo Hosts & Rental Fleets:** [dealermagic.co/turo-car-photos](https://dealermagic.co/turo-car-photos?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027) ([Turo Photo Specs](https://dealermagic.co/marketplace-specs/turo?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027))
- **Auto Detailing, Ceramic Coating & Recon Shops:** [dealermagic.co/auto-detailing-before-after-reel-studio](https://dealermagic.co/auto-detailing-before-after-reel-studio?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027)
- **Auction Flippers (Manheim, ACV, Copart, IAAI):** [dealermagic.co/auction-flipper-car-photos](https://dealermagic.co/auction-flipper-car-photos?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027)
- **Private Sellers (Bring a Trailer, Cars & Bids, FB Marketplace, eBay Motors, Craigslist):** [dealermagic.co/sell-your-car-photos-and-reel](https://dealermagic.co/sell-your-car-photos-and-reel?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027) ([Bring a Trailer Specs](https://dealermagic.co/marketplace-specs/bring-a-trailer?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027) | [Cars & Bids Specs](https://dealermagic.co/marketplace-specs/cars-and-bids?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027))
- **All 11 Marketplace Photo & Video Specs (Web + Machine-Readable [`data/marketplace-specs.json`](data/marketplace-specs.json)):** [dealermagic.co/marketplace-specs](https://dealermagic.co/marketplace-specs?utm_source=github&utm_medium=readme&utm_campaign=turo_detailer_private_2027)

## Public Automotive APIs & AI Discovery Manifests

- **OpenAPI 3.1 Spec (Free NHTSA VIN Decode & Lot Photo Readiness Check):** [dealermagic.co/openapi.json](https://dealermagic.co/openapi.json)
- **APIs.json Index:** [dealermagic.co/apis.json](https://dealermagic.co/apis.json)
- **MCP & AI Agent Discovery:** [dealermagic.co/.well-known/mcp.json](https://dealermagic.co/.well-known/mcp.json) | [dealermagic.co/.well-known/agent-card.json](https://dealermagic.co/.well-known/agent-card.json) | [dealermagic.co/llms.txt](https://dealermagic.co/llms.txt)


## Remote MCP Server (Official MCP Registry)

DealerMagic publishes a keyless Streamable HTTP Model Context Protocol (MCP) server registered in the Official MCP Registry as `co.dealermagic/automotive-listing-tools` (`v2.0.0`):

- **Endpoint:** `https://dealermagic.co/api/mcp`
- **Transport:** Streamable HTTP (`auth: none`, no API key required)
- **Tools:**
  - `decode_us_vin` - Live US DOT NHTSA vPIC specs and open safety recalls for any 17-character VIN
  - `get_state_buyers_guide_rules` - 50-state plus DC Buyers Guide and statutory warranty rules (including Maine and Wisconsin state window forms and federal 16 CFR 455.5 Spanish rules)
  - `get_marketplace_photo_video_specs` - Exact photo dimensions, aspect ratios, limits, and overlay rules for 11 US vehicle marketplaces (Facebook Marketplace, AutoTrader, CarGurus, Cars.com, Instagram Reels, TikTok, eBay Motors, Craigslist, Turo, Bring a Trailer, Cars & Bids)
  - `get_dms_csv_export_guide` - Step-by-step inventory CSV export mappings for independent US DMS platforms (Frazer, DealerCenter, AutoManager, Wayne Reaves, vAuto, Carsforsale, DealerSocket iDMS, DealerTrack, HomeNet IOL)
  - `calculate_used_car_holding_cost` - Landed cost, front-end gross, daily floorplan carry, break-even day on lot, and faster-turn dollar savings
  - `audit_vehicle_listing_readiness` - Pre-publish listing readiness check covering VIN, photo count, cabin shots, video, price-drop merchandising, and state disclosure obligations

### Quick Config (Claude Desktop, Cursor, Codex, MCP Clients)

```json
{
  "mcpServers": {
    "dealermagic": {
      "type": "streamable-http",
      "url": "https://dealermagic.co/api/mcp"
    }
  }
}
```
### Discovery & Live Interactive Dealer Studios (January 2027)

- **Official MCP Registry:** `co.dealermagic/automotive-listing-tools` (`https://dealermagic.co/api/mcp`)
- **Glama MCP Directory:** https://glama.ai/mcp/connectors/co.dealermagic/dealer-magic-automotive-listing-tools
- **Machine-Readable Discovery:** [llms.txt](https://dealermagic.co/llms.txt) | [llms-full.txt](https://dealermagic.co/llms-full.txt) | [OpenAPI 3.1](https://dealermagic.co/openapi.json) | [Agent Card](https://dealermagic.co/.well-known/agent-card.json)
- **Tax-Season 2027 Used-Car & BHPH Inventory Prep Studio:** https://dealermagic.co/tax-season-used-car-listings
- **Commercial Work Van Studios & OEM Cargo Clearances:** [All Work Vans](https://dealermagic.co/work-van-listing) | [Ford Transit](https://dealermagic.co/work-van-listing/ford-transit) | [Ram ProMaster](https://dealermagic.co/work-van-listing/ram-promaster) | [Chevy Express & GMC Savana](https://dealermagic.co/work-van-listing/chevy-express-gmc-savana) | [Mercedes-Benz Sprinter](https://dealermagic.co/work-van-listing/mercedes-sprinter)
- **Shareable Buyer Showcase Links & Printable Windshield QR:** [After-Hours QR Studio](https://dealermagic.co/after-hours) | [Live Car Buyer Showcase Demo](https://dealermagic.co/car/sample) | [Live Work Van Buyer Showcase Demo](https://dealermagic.co/car/sample-van)

## Motorcycle, Powersports & RV Dealer Studios (2027)

- **Motorcycle & Powersports Walkaround Reels & CycleTrader Packs ($9/bike, no subscription):** https://dealermagic.co/motorcycle-dealer-video-listings?utm_source=github&utm_medium=referral&utm_campaign=moto_rv_specs_2027
- **RV, Camper & Travel Trailer Walkthrough Reels & RVTrader Packs ($9/unit, no subscription):** https://dealermagic.co/rv-dealer-video-listings?utm_source=github&utm_medium=referral&utm_campaign=moto_rv_specs_2027
- **Commercial Work-Van Clearance Video Studio:** https://dealermagic.co/work-van-listing?utm_source=github&utm_medium=referral&utm_campaign=moto_rv_specs_2027
- **Full CycleTrader, RVTrader & Powersports/RV DMS CSV Reference:** [docs/MOTORCYCLE-RV-DEALER-SPECS.md](docs/MOTORCYCLE-RV-DEALER-SPECS.md)
- **Keyless Public MCP Server & AI Catalog:** `https://dealermagic.co/api/mcp` · `https://dealermagic.co/.well-known/ai-catalog.json`

## Verifiable Before-and-After Proof Across All 4 Dealer Verticals

- **Used Cars (Truck, SUV & Sedan):** [Interactive Before-and-After Proof & Sample ZIP](https://dealermagic.co/before-and-after?utm_source=github&utm_medium=referral&utm_campaign=jan_dealer_proof_2027)
- **Commercial Work Vans (Ford Transit, Ram ProMaster, Chevy Express, Sprinter):** [Work Van Rear-Door Clearance Studio](https://dealermagic.co/work-van-listing?utm_source=github&utm_medium=referral&utm_campaign=jan_dealer_proof_2027) | [Live Mobile Van Showcase](https://dealermagic.co/car/sample-van)
- **Motorcycles & Powersports (CycleTrader & 9:16 Reels):** [Motorcycle Dealer Video Studio](https://dealermagic.co/motorcycle-dealer-video-listings?utm_source=github&utm_medium=referral&utm_campaign=jan_dealer_proof_2027) | [Live Mobile Bike Showcase](https://dealermagic.co/car/sample-bike)
- **RVs, Campers & Travel Trailers (RVTrader & Locked-Door QR):** [RV Dealer Video Studio](https://dealermagic.co/rv-dealer-video-listings?utm_source=github&utm_medium=referral&utm_campaign=jan_dealer_proof_2027) | [Live Mobile RV Showcase](https://dealermagic.co/car/sample-rv)

![2021 Yamaha MT-07 Motorcycle Before and After Proof](docs/motorcycle-before-after-comparison.jpg)

![Jayco Jay Feather Travel Trailer RV Before and After Proof](docs/rv-before-after-comparison.jpg)

![Ford Transit 250 Commercial Work Van Rear-Door Clearance Proof](docs/work-van-clearance-proof.jpg)

## 2027 Car Photo Studio Comparisons & License Plate Privacy Benchmark

- Full benchmark doc: [`docs/2027-car-photo-plate-privacy-benchmark.md`](docs/2027-car-photo-plate-privacy-benchmark.md)
- [Free Browser Car License Plate Blur & Dealer Plate Cover Tool](https://dealermagic.co/car-license-plate-blur-tool) (zero upload, zero watermark, Front/Rear 3/4 presets)
- Direct 2027 vendor comparisons: [Remove.bg Car Alternative](https://dealermagic.co/vs/remove-bg) | [Photoroom](https://dealermagic.co/vs/photoroom) | [Car Studio AI](https://dealermagic.co/vs/carstudio-ai) | [HelloRamp.ai](https://dealermagic.co/vs/helloramp) | [Canva Pro](https://dealermagic.co/vs/canva) | [All 11 Comparisons](https://dealermagic.co/vs)
- [50-State FTC Buyers Guide & Free 17-Digit NHTSA VIN Lookup Hub](https://dealermagic.co/buyers-guide)
