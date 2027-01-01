=== DealerMagic Vehicle QR Signs ===
Contributors: glp1prices
Tags: qr code, vehicle inventory, car dealer, windshield, print
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

Print a windshield QR sign for a vehicle or a batch of up to 25. Each scan opens the listing on your site. Save individual QR codes as SVG.

== Description ==

Give someone walking your lot a direct way to see the car's page on their phone. Choose listings from your normal WordPress admin list. Each sign uses the site name, local site logo if available, published title, optional stock number, QR code and site domain. Title edits and stock numbers stay in the current screen only.

* Print one sign per page or use the browser's Save as PDF.
* Download the QR code by itself for a sign you already use.
* For Motors, Inventory Presser and LotPress Inventory, the print screen fills in stock numbers when available and skips cars marked sold in the standard fields. Check your selection if you use custom statuses.
* No account, external QR service, visitor tracking or changes to the public site are required.
* Works with public posts, pages and public vehicle post types that use the standard WordPress list table. An inventory embedded from another service in a single frame has no individual WordPress listings to select.

Select only pages for vehicles currently for sale. A published page can still be sold or protected by a membership plugin. Try every code while signed out before putting it on the vehicle. Remove signs when listings close and reprint if the permalink changes. A sign is not a substitute for required vehicle documents.

= Optional external service =

Generating a code and printing use local JavaScript only. Nothing is sent to DealerMagic automatically. Clicking the optional reel button opens DealerMagic in a new tab. Your public listing URL is prefilled from a URL fragment. If you request a preview, DealerMagic receives that URL and reads the listing and its photos to create an unlisted vehicle reel. Use only material you have permission to share. Text edited for printing and the WordPress admin URL are not shared. The preview is free. Downloading a vehicle media pack is a separate purchase.

DealerMagic is operated by O-mega Enterprise, Inc.

Service: https://dealermagic.co/wordpress-vehicle-qr-signs
Terms: https://dealermagic.co/legal/terms
Privacy: https://dealermagic.co/legal/privacy

= Source and license =

All JavaScript and CSS are included in readable form. No build step is required.
vendor/qrcode.js is the unminified qrcode-generator 2.0.4 distribution by Kazuhiko Arase (MIT, see vendor/license.txt).
Source: https://github.com/kazuhikoarase/qrcode-generator

== Installation ==

1. Upload the plugin ZIP under Plugins > Add Plugin > Upload Plugin and activate it.
2. Open Tools > Vehicle QR signs and choose your inventory list.
3. Choose Vehicle QR sign below a published listing. For several cars, select their rows and use Bulk actions > Print vehicle QR signs > Apply.
4. Check the titles and destinations. Add stock numbers if desired. Print in portrait with browser headers and footers turned off.

== Frequently Asked Questions ==

= Does this change my inventory or add a badge to my website? =

No. The plugin adds admin actions only. Deactivating the plugin leaves printed codes working as long as their original pages are public at the same URLs.

= Why is a vehicle missing? =

You must be able to edit it. Untitled listings, drafts, attachments, private and password-protected pages, off-site destinations, extra query parameters and very long URLs are excluded. Use a short public permalink. For a large inventory select up to 25 at a time.

== Changelog ==

= 1.0.0 =
* Initial release with individual and bulk signs, optional stock labels, local QR generation and SVG export.
