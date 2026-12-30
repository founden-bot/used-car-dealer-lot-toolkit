const apiBase = "https://dealermagic.co";
const vinInput = document.getElementById("vinInput");
const priceInput = document.getElementById("priceInput");
const milesInput = document.getElementById("milesInput");
const scanStatus = document.getElementById("scanStatus");
const resultCard = document.getElementById("resultCard");
const vehTitle = document.getElementById("vehTitle");
const vehMeta = document.getElementById("vehMeta");
const recallLine = document.getElementById("recallLine");
const studioLink = document.getElementById("studioLink");
const docsLink = document.getElementById("docsLink");
const decodeBtn = document.getElementById("decodeBtn");
const scanBtn = document.getElementById("scanBtn");

let lastDecoded = null;

function updateLinks() {
  const sp = new URLSearchParams({ prefill: "1", utm_source: "browser_extension", utm_medium: "popup" });
  const vin = (vinInput.value || "").trim().toUpperCase();
  if (vin.length === 17) sp.set("vin", vin);
  if (priceInput.value.trim()) sp.set("price", priceInput.value.replace(/[^0-9]/g, ""));
  if (milesInput.value.trim()) sp.set("mileage", milesInput.value.replace(/[^0-9]/g, ""));
  if (lastDecoded) {
    if (lastDecoded.year) sp.set("year", String(lastDecoded.year));
    if (lastDecoded.make) sp.set("make", lastDecoded.make);
    if (lastDecoded.model) sp.set("model", lastDecoded.model);
    if (lastDecoded.trim) sp.set("trim", lastDecoded.trim);
    if (lastDecoded.drivetrain) sp.set("drivetrain", lastDecoded.drivetrain);
    if (lastDecoded.transmission) sp.set("transmission", lastDecoded.transmission);
    if (Array.isArray(lastDecoded.highlights) && lastDecoded.highlights.length) {
      sp.set("highlights", lastDecoded.highlights.join("|"));
    }
  }
  studioLink.href = apiBase + "/?" + sp.toString();
  docsLink.href = apiBase + "/used-car-window-sticker-generator?" + sp.toString();
}

async function decodeVin() {
  const clean = (vinInput.value || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  vinInput.value = clean;
  if (clean.length !== 17) {
    scanStatus.textContent = "Enter a valid 17-character US VIN (no I, O, or Q).";
    return;
  }
  decodeBtn.disabled = true;
  scanStatus.textContent = "Decoding via US DOT NHTSA vPIC...";
  try {
    const res = await fetch(apiBase + "/api/lot/vin-decode?vin=" + encodeURIComponent(clean));
    const data = await res.json();
    if (!res.ok || !data.decoded) {
      scanStatus.textContent = data.error || "Could not decode VIN.";
      return;
    }
    lastDecoded = data.decoded;
    const title = [lastDecoded.year, lastDecoded.make, lastDecoded.model, lastDecoded.trim].filter(Boolean).join(" ");
    vehTitle.textContent = title || clean;
    vehMeta.textContent = [lastDecoded.drivetrain, lastDecoded.transmission, lastDecoded.engine].filter(Boolean).join(" · ");
    const rc = data.recalls && typeof data.recalls.count === "number" ? data.recalls.count : 0;
    recallLine.textContent = rc > 0
      ? rc + " NHTSA model-year safety recall campaign" + (rc === 1 ? "" : "s") + " found"
      : "0 NHTSA model-year safety recalls on file";
    resultCard.style.display = "block";
    scanStatus.textContent = "Decoded live from NHTSA. Click below to build your reel or sticker.";
    updateLinks();
  } catch {
    scanStatus.textContent = "Could not reach DealerMagic NHTSA decoder.";
  } finally {
    decodeBtn.disabled = false;
  }
}

async function scanActiveTab() {
  const api = typeof browser !== "undefined" ? browser : chrome;
  if (!api || !api.tabs || !api.scripting) {
    scanStatus.textContent = "Paste a 17-digit VIN above to decode.";
    return;
  }
  try {
    const tabs = await api.tabs.query({ active: true, currentWindow: true });
    const tab = tabs && tabs[0];
    if (!tab || !tab.id) return;
    const results = await api.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const text = (document.body && document.body.innerText) ? document.body.innerText.slice(0, 60000) : "";
        const vinMatch = text.match(/\b[A-HJ-NPR-Z0-9]{17}\b/);
        const priceMatch = text.match(/\$\s*([1-9][0-9]{0,2}(?:,[0-9]{3})+|[1-9][0-9]{3,5})\b/);
        const milesMatch = text.match(/\b([1-9][0-9]{0,2}(?:,[0-9]{3})+)\s*(?:mi|miles|odometer)\b/i);
        return {
          vin: vinMatch ? vinMatch[0] : "",
          price: priceMatch ? priceMatch[1].replace(/,/g, "") : "",
          miles: milesMatch ? milesMatch[1].replace(/,/g, "") : "",
        };
      },
    });
    const found = results && results[0] && results[0].result;
    if (found && found.price) priceInput.value = found.price;
    if (found && found.miles) milesInput.value = found.miles;
    if (found && found.vin) {
      vinInput.value = found.vin;
      scanStatus.textContent = "Found VIN " + found.vin + " on this listing page.";
      await decodeVin();
    } else {
      scanStatus.textContent = "No 17-digit VIN detected on this tab. Paste any VIN above.";
      updateLinks();
    }
  } catch {
    scanStatus.textContent = "Paste a 17-digit VIN from your DMS or Facebook Marketplace listing.";
  }
}

decodeBtn.addEventListener("click", () => void decodeVin());
scanBtn.addEventListener("click", () => void scanActiveTab());
vinInput.addEventListener("input", updateLinks);
priceInput.addEventListener("input", updateLinks);
milesInput.addEventListener("input", updateLinks);
void scanActiveTab();
