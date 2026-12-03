const get = (id) => document.getElementById(id);
const categories = {phone: "Phone", laptop: "Laptop", tablet: "Tablet", other: "Console or other electronics"};
const powers = {yes: "Yes, it starts normally", intermittent: "Sometimes, or it gets stuck starting", dead: "No power", unknown: "I haven’t tested it"};
const parts = {complete: "Nothing essential is missing", missing: "Something essential is missing", unknown: "I’m not sure"};
const faults = {
  working: "Everything works", cosmetic: "Scratches, dents or casing damage only",
  screen: "Cracked screen, but image and touch still work where applicable",
  display: "Display is blank, distorted or touch is faulty", battery: "Battery drains quickly",
  port: "Charging or HDMI port fault", liquid: "Liquid damage",
  multiple: "Multiple faults", other: "Another fault", unknown: "I don’t know"
};
const fields = ["device", "model", "power", "fault", "parts"];
const form = get("estimate-form");
const steps = [...form.querySelectorAll("[data-step]")];
const result = get("result");
const number = window.REBOOT_WHATSAPP;
const hasWhatsApp = /^[1-9][0-9]{7,14}$/.test(number);
let step = 0;
let shareLines = [];

function addChoices(field, options, selected) {
  const container = get(field + "-options");
  container.replaceChildren(...Object.entries(options).map(([value, title]) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = field;
    input.value = value;
    input.checked = selected === value;
    label.append(input, document.createTextNode(title));
    return label;
  }));
}

function choice(name) {
  return form.elements[name]?.value;
}

function updateModels() {
  const device = choice("device");
  const models = Object.fromEntries(Object.entries(devicePrices)
    .filter(([, model]) => model.category === device)
    .map(([id, model]) => [id, model.name]));
  addChoices("model", {...models, unlisted: "My model isn’t listed / I’m not sure"});
  get("custom-label").hidden = true;
  get("custom-model").value = "";
}

function updateFaults() {
  const device = choice("device");
  const handheld = devicePrices[choice("model")]?.handheld;
  const applicableFaults = {...faults};
  if (device === "other" && !handheld) {
    delete applicableFaults.screen;
    delete applicableFaults.display;
    delete applicableFaults.battery;
    applicableFaults.port = "HDMI port fault";
  } else {
    applicableFaults.port = "Charging port fault";
  }
  addChoices("fault", applicableFaults);
}

function showStep(next, focus = true) {
  step = next;
  steps.forEach((element, index) => { element.hidden = index !== step; });
  get("back").hidden = step === 0;
  get("next").textContent = step === steps.length - 1 ? "See my estimate" : "Continue";
  get("step-status").textContent = "Question " + (step + 1) + " of " + steps.length;
  get("form-error").textContent = "";
  if (focus) steps[step].querySelector("legend").focus();
}

const money = new Intl.NumberFormat("en-AE");
function showResult() {
  const model = devicePrices[choice("model")];
  const faultLabel = get("fault-options").querySelector("input:checked").parentElement.textContent;
  const modelName = model?.name || get("custom-model").value.trim() || "Model unknown";
  const estimate = calculateEstimate(model, {power: choice("power"), fault: choice("fault"), parts: choice("parts")});
  const headline = estimate ? "AED " + money.format(estimate.minimum) + "–" + money.format(estimate.maximum) : "Manual quote needed";
  get("result-heading").textContent = headline;
  get("device-summary").textContent = modelName + " · " + faultLabel;
  get("result-info").textContent = estimate
    ? "Indicative buyback range. The final offer depends on inspection and confirming the fault."
    : "These details need a closer look before we can estimate a buyback price. Share your answers to ask for a quote.";
  const list = get("references");
  list.replaceChildren();
  if (model) {
    const sources = estimate?.repair ? [...model.sources, estimate.repair.source] : model.sources;
    for (const [name, url] of sources) {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = name;
      const item = document.createElement("li");
      item.append(link);
      list.append(item);
    }
    const method = document.createElement("li");
    method.textContent = "Prices checked " + marketDate + ". Some listings include accessories or games. The estimate uses working-device asking prices, reserves 25–40% for testing, overhead and resale margin, then deducts a published repair benchmark where available or a condition allowance for cosmetics (8–18%) or a cracked but working screen (30–55%).";
    list.append(method);
  }
  get("reference-details").hidden = !model;
  get("reference-details").open = false;
  get("message-label").hidden = true;
  get("share-status").textContent = "";
  get("step-status").textContent = "";
  shareLines = ["Hi Reboot Dubai, I’d like a quote for a device.", "Device: " + categories[choice("device")],
    "Model: " + modelName, "Power: " + powers[choice("power")], "Issue: " + faultLabel,
    "Parts: " + parts[choice("parts")], "Estimated buyback: " + headline];
  fillContactMessage();
  form.hidden = true;
  result.hidden = false;
  get("result-heading").focus();
}

const device = new URLSearchParams(window.location.search).get("device");
addChoices("device", categories, device);
addChoices("power", powers);
addChoices("parts", parts);
updateModels();
updateFaults();
showStep(Object.hasOwn(categories, device) ? 1 : 0, false);
form.hidden = false;
form.addEventListener("change", (event) => {
  if (event.target.name === "device") updateModels();
  if (event.target.name === "model") {
    get("custom-label").hidden = choice("model") !== "unlisted";
    updateFaults();
  }
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!choice(fields[step])) {
    get("form-error").textContent = "Choose an answer to continue.";
    steps[step].querySelector("input").focus();
    return;
  }
  if (step === steps.length - 1) showResult();
  else showStep(step + 1);
});
get("back").addEventListener("click", () => showStep(step - 1));
get("edit").addEventListener("click", () => {
  result.hidden = true;
  form.hidden = false;
  showStep(0);
});
if (hasWhatsApp) get("share").textContent = "Request a quote on WhatsApp";
function quoteMessage() {
  const notes = get("notes").value.trim();
  return [...shareLines, ...(notes ? ["Notes: " + notes] : [])].join("\n");
}

function fillContactMessage() {
  get("contact-message").value = quoteMessage();
}

get("notes").addEventListener("input", fillContactMessage);
get("share").addEventListener("click", async () => {
  const message = quoteMessage();
  const copyArea = get("quote-message");
  copyArea.value = message;
  get("message-label").hidden = false;
  if (hasWhatsApp) {
    window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    get("share-status").textContent = "Send the prepared message in WhatsApp to request your quote.";
    return;
  }
  try {
    await navigator.clipboard.writeText(message);
    get("share-status").textContent = "Quote details copied.";
  } catch {
    copyArea.focus();
    copyArea.select();
    get("share-status").textContent = "Quote details selected. Use your device’s Copy command.";
  }
});
