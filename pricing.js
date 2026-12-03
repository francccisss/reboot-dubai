// Public asking prices and repair rates checked on 3 December 2026.
// Ranges are in AED. Adjust the allowance using actual buyback and repair costs.
const marketDate = "3 December 2026";
const genius = "https://www.geniustechuae.com/en/pricing";
const smartFixIpad = "https://smartfix.ae/en/repair/ipad/ipad-9";
const dubizzle = "https://dubai.dubizzle.com/classified/gaming/gaming-systems/";
const playStation4 = dubizzle + "sony-playstation-4/";
const playStation5 = dubizzle + "sony-playstation-5/";
const switches = dubizzle + "nintendo-switch/";
const vita = dubizzle + "ps-vita/";
const psp = "https://uae.dubizzle.com/classified/gaming/gaming-systems/sony-psp/";
const hdmi = {cost: [300, 300], source: ["SmartFix Dubai · PlayStation HDMI repair from AED 300", "https://smartfix.ae/en/repair/playstation/hdmi"]};

function consoleBenchmark(name, resale, listings, repair, handheld = false) {
  return {
    category: "other", name, resale, handheld,
    sources: listings.map(([price, url]) => ["Dubizzle UAE · asking price AED " + price.toLocaleString("en-AE"), url]),
    repairs: repair ? {port: repair} : {}
  };
}

const devicePrices = {
  iphone13: {
    category: "phone", name: "iPhone 13 · 128 GB", resale: [893, 1039],
    sources: [
      ["Sasta · UAE prices from AED 893", "https://sasta.ae/apple/iphone-13/128gb/"],
      ["Revibe · AED 1,039 for refurbished 128 GB", "https://revibe.me/products/iphone-13?variant=45726106321215"]
    ],
    repairs: {
      display: {cost: [800, 800], source: ["SmartFix Dubai · iPhone 13 screen replacement from AED 800", "https://smartfix.ae/en/repair/iphone/iphone-13/screen"]},
      battery: {cost: [150, 450], source: ["Genius Tech · iPhone battery price range", genius]},
      port: {cost: [150, 350], source: ["Genius Tech · iPhone charging-port price range", genius]}
    }
  },
  macbookM1: {
    category: "laptop", name: "MacBook Air M1 (2020) · 8 GB / 256 GB", resale: [1799, 1850],
    sources: [["Stok Dubai · refurbished listings at AED 1,799 and AED 1,850", "https://stok.io/apple/ae/dubai/macbook/air"]],
    repairs: {
      display: {cost: [700, 1200], source: ["Genius Tech · MacBook Air M1 screen repair", genius]},
      battery: {cost: [350, 950], source: ["Genius Tech · MacBook battery price range", genius]}
    }
  },
  ipad9: {
    category: "tablet", name: "iPad 9th gen · Wi-Fi / 64 GB", resale: [700, 800],
    sources: [
      ["Sasta · UAE listings for iPad 9th gen", "https://sasta.ae/apple/ipad-9th-gen/"],
      ["BSM Phones · refurbished grades at AED 700–800", "https://bsmphones.com/phones/ipad-9th-generation/"]
    ],
    repairs: {
      display: {cost: [900, 900], source: ["SmartFix Dubai · iPad 9 display replacement from AED 900", "https://smartfix.ae/en/repair/ipad/ipad-9/display"]},
      battery: {cost: [350, 350], source: ["SmartFix Dubai · iPad 9 battery replacement from AED 350", smartFixIpad]}
    }
  },
  ps4: consoleBenchmark("PlayStation 4 · Original / 500 GB", [350, 450], [
    [350, playStation4 + "2026/11/28/ps4-original-500gb-2-controllers-2-153---61fb89003b2e4f0b8c0d865527bbf450/"],
    [450, playStation4]
  ], hdmi),
  ps4Slim: consoleBenchmark("PlayStation 4 Slim", [550, 700], [
    [550, playStation4 + "2026/11/25/playstation-4-ps4-slim-500gb-original-cont-2-919---a34345b6394d4bccbdeed926b5ba086c/"],
    [700, playStation4]
  ], hdmi),
  ps4Pro: consoleBenchmark("PlayStation 4 Pro", [650, 750], [[650, playStation4], [750, playStation4]], hdmi),
  ps5: consoleBenchmark("PlayStation 5 · Original Disc / 825 GB", [1750, 1949], [
    [1750, playStation5 + "2026/11/25/ps5-disc-version-2-917---315f4bd8e906404cbe95868914151f37/"],
    [1949, playStation5 + "2026/11/12/sony-playstation-5-fat-ps5-disc-edition-82-2-166---8b8a559e94b84ec38691aa3e2eae931a/"]
  ], hdmi),
  ps5Digital: consoleBenchmark("PlayStation 5 · Original Digital / 825 GB", [1600, 1600], [
    [1600, playStation5 + "2026/12/01/sony-ps5-digital-edition-original-model-1--2-067---ee6db6fa32244bdb80ed0f03d45eec68/"]
  ], hdmi),
  ps5SlimDisc: consoleBenchmark("PlayStation 5 Slim · Disc", [1990, 2099], [
    [1990, playStation5 + "2026/11/03/ps5-slim-disc-edition-1tb-like-new-barely--2-093---547b36bb7f1b4cafa6dd2d328191d3e8/"],
    [2099, playStation5 + "2026/09/28/ps5-slim-disc-1tb-cfi-2015-a01-console-jus-2-874---6c7e0a9ea36b40b99590325b8d7e8e7d/"]
  ], hdmi),
  ps5SlimDigital: consoleBenchmark("PlayStation 5 Slim · Digital", [1950, 2000], [
    [1950, playStation5 + "2026/10/25/sony-ps5-slim-1tb-digital-edition-with-2-c-2-291---a6c1f49189a647c3bebab58bfb080df8/"],
    [2000, playStation5 + "2026/10/25/ps5-slim-digital-edition-uae-version-with--2-101---1a5304b3aed64d80a3fa18567d4e0b14/"]
  ], hdmi),
  ps5Pro: consoleBenchmark("PlayStation 5 Pro · 2 TB", [3200, 4700], [
    [3200, playStation5 + "2026/09/06/ps5-pro-2tb-2-580---f3aa11dafa3349cfae82f6da9e3fb6d2/"],
    [4700, playStation5 + "2026/11/30/ps5-pro-2tb-uae-version-under-warranty-lik-2-355---71f6460c393941b1ba3040016a809ad5/"]
  ], hdmi),
  switchV2: consoleBenchmark("Nintendo Switch · V2", [500, 750], [
    [500, switches],
    [750, "https://abudhabi.dubizzle.com/classified/gaming/gaming-systems/nintendo-switch/2026/11/02/nintendo-switch-oled-lite-v2-3-558---ad260d0397444e188a3d39b6f0680ca1/"]
  ], null, true),
  switchOLED: consoleBenchmark("Nintendo Switch · OLED", [600, 1000], [
    [600, switches + "2026/11/07/nintendo-switch-oled-2-927---b7d9168c02db42ef8a9708fbbdc6695d/"],
    [1000, switches + "2026/11/01/nintendo-switch-oled-with-few-extras-2-383---1d9b30d188fc40819540133ccda84c22/"]
  ], null, true),
  switchLite: consoleBenchmark("Nintendo Switch · Lite", [550, 550], [
    [550, switches + "2026/10/24/nintendo-switch-lite-2-733---ea1604fa756c4ee9a2ba83eb46770e03/"]
  ], null, true),
  vita1000: consoleBenchmark("PS Vita · PCH-1000 OLED", [550, 1200], [
    [550, vita],
    [1200, vita + "2026/08/24/ps-vita-1000-256gb-screen-protector-back-p-2-953---5bc43badd10f48e882a668d827b2f291/"]
  ], null, true),
  vita2000: consoleBenchmark("PS Vita · PCH-2000 Slim", [700, 1000], [
    [700, psp + "2026/11/22/sony-ps-vita-slim-pch-2000-in-good-working-3-908---c59a229ffde4411591cfdd2dc8a20582/"],
    [1000, vita]
  ], null, true),
  psp1000: consoleBenchmark("PSP · 1000", [700, 700], [
    [700, "https://dubai.dubizzle.com/classified/gaming/gaming-accessories/sony-psp/"]
  ], null, true),
  psp2000: consoleBenchmark("PSP · 2000", [350, 350], [
    [350, psp + "2026/10/25/sony-psp-20003000-red-handheld-console-goo-2-248---6bbdbe75f15445ac95f40e6212e9c549/"]
  ], null, true),
  psp3000: consoleBenchmark("PSP · 3000", [350, 690], [
    [350, psp + "2026/10/25/sony-psp-20003000-red-handheld-console-goo-2-248---6bbdbe75f15445ac95f40e6212e9c549/"],
    [690, psp + "2026/10/14/sony-psp-3000-with-charger-working-perfect-2-964---be2fc4702e444d4a8172b4445c310685/"]
  ], null, true)
};

function calculateEstimate(model, {power, fault, parts}) {
  if (!model || ["unknown", "intermittent", "dead"].includes(power) ||
      ["unknown", "liquid", "multiple", "other"].includes(fault) || parts !== "complete") return null;

  const repair = model.repairs[fault];
  const allowances = {working: [0, 0], cosmetic: [.08, .18], screen: [.30, .55]};
  const [low, high] = model.resale;
  if (!repair && !allowances[fault]) return null;
  const [repairLow, repairHigh] = repair ? repair.cost : [low * allowances[fault][0], high * allowances[fault][1]];
  // Reserve 25–40% of working resale price for testing, overhead and resale margin.
  const minimum = Math.max(0, Math.floor((low * .60 - repairHigh) / 25) * 25);
  const maximum = Math.max(0, Math.ceil((high * .75 - repairLow) / 25) * 25);
  return maximum > 0 ? {minimum, maximum, repair} : null;
}
