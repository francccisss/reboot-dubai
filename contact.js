const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const contactRecipient = "rebootpcdubai@protonmail.com";

function composeContactMessage() {
  if (!contactForm.reportValidity()) return null;
  const fields = new FormData(contactForm);
  const name = fields.get("name").trim();
  const email = fields.get("email").trim();
  const message = fields.get("message").trim();
  if (!name || !message) {
    contactStatus.textContent = "Enter your name and a message.";
    return null;
  }
  return ["Name: " + name, "Email: " + email, "", message]
    .join("\n").replace(/\r?\n/g, "\r\n");
}

contactForm.hidden = false;
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = composeContactMessage();
  if (!message) return;
  window.location.href = "mailto:" + contactRecipient +
    "?subject=Reboot%20Dubai%20website%20enquiry&body=" + encodeURIComponent(message);
  contactStatus.textContent = "Review and send the draft in your email app. If it doesn’t open, use Copy message.";
});

document.querySelector("#contact-copy").addEventListener("click", async () => {
  const message = composeContactMessage();
  if (!message) return;
  try {
    await navigator.clipboard.writeText(message);
    contactStatus.textContent = "Message copied. Paste it into a new email to " + contactRecipient + ".";
  } catch {
    const messageField = contactForm.elements.message;
    messageField.focus();
    messageField.select();
    contactStatus.textContent = "Message selected. Copy it using your device and paste it into your email app.";
  }
});
