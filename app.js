const form = document.querySelector("#quote-form");
const deviceType = document.querySelector("#device-type");
const submit = document.querySelector("#submit-quote");
const draft = document.querySelector("#draft");
const message = document.querySelector("#message");
const status = document.querySelector("#status");
const whatsapp = window.REBOOT_WHATSAPP;
const hasWhatsApp = /^[1-9][0-9]{7,14}$/.test(whatsapp);
if (hasWhatsApp) submit.textContent = "Open WhatsApp";

document.querySelectorAll("[data-device]").forEach((link) => {
  link.addEventListener("click", () => {
    deviceType.value = link.dataset.device;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const model = data.get("model").trim();
  const condition = data.get("condition").trim();
  const area = data.get("area").trim();
  if (!model || !condition) {
    status.textContent = "Please enter a model and describe its condition.";
    return;
  }
  const details = [
    "Hi Reboot Dubai, I'd like a quote for a device.",
    "",
    "Device: " + data.get("device"),
    "Brand and model: " + model,
    "Condition: " + condition
  ];
  if (area) details.push("Dubai area: " + area);
  message.value = details.join("\n");
  draft.hidden = false;
  if (hasWhatsApp) {
    window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message.value), "_blank", "noopener,noreferrer");
    status.textContent = "Send the prepared message in WhatsApp to request a quote.";
  } else {
    status.textContent = "Your request is ready to copy. The shop’s WhatsApp number hasn’t been configured yet.";
  }
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "Quote request copied.";
  } catch {
    message.focus();
    message.select();
    status.textContent = "Your request is selected. Use your device’s Copy command.";
  }
});
