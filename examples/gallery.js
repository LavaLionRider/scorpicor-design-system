"use strict";
const byId = id => document.getElementById(id);
const shell = byId("shell"), toggle = byId("toggle"), menu = byId("menu"), drawer = byId("drawer");
const media = matchMedia("(max-width: 760px)");
let compact = false, destination = null;
try { compact = localStorage.getItem("sds.gallery.compact") === "true"; } catch {}
function setCompact(value) {
  compact = value;
  shell.dataset.compact = String(value);
  toggle.setAttribute("aria-expanded", String(!value));
  toggle.setAttribute("aria-label", value ? "Expand navigation" : "Collapse navigation");
  toggle.firstElementChild.textContent = value ? "»" : "«";
  try { localStorage.setItem("sds.gallery.compact", String(value)); } catch {}
}
setCompact(compact);
toggle.addEventListener("click", () => setCompact(!compact));
menu.addEventListener("click", () => { destination = null; drawer.showModal(); menu.setAttribute("aria-expanded", "true"); byId("close").focus(); });
byId("close").addEventListener("click", () => drawer.close());
drawer.addEventListener("close", () => {
  menu.setAttribute("aria-expanded", "false");
  if (destination) { destination.focus(); destination = null; }
  else if (media.matches) menu.focus();
  else toggle.focus();
});
drawer.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { destination = document.querySelector(link.getAttribute("href")); drawer.close(); }));
media.addEventListener("change", event => { if (!event.matches && drawer.open) drawer.close(); });

const save = byId("save"), reset = byId("reset"), result = byId("result"), form = byId("form");
const email = byId("email"), emailError = byId("email-error");
function validateEmail() {
  email.setAttribute("aria-invalid", String(!email.validity.valid));
  emailError.hidden = email.validity.valid;
}
email.addEventListener("input", validateEmail);
function status(message, state) { result.textContent = message; result.dataset.state = state; }
save.addEventListener("click", () => {
  if (!form.reportValidity()) { status("Check the required example fields.", "error"); return; }
  save.disabled = reset.disabled = true;
  const spinner = document.createElement("span"); spinner.className = "sds-spinner"; spinner.setAttribute("aria-hidden", "true");
  save.replaceChildren(spinner, "Saving…"); status("Saving synthetic example…", "pending");
  setTimeout(() => { save.textContent = "Save example"; save.disabled = reset.disabled = false; status("Synthetic example saved.", "success"); }, 700);
});
reset.addEventListener("click", () => {
  if (confirm("Reset the synthetic example?")) { form.reset(); validateEmail(); status("Example reset.", "success"); }
});
form.addEventListener("submit", event => event.preventDefault());
