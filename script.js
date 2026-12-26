const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.getElementById("service");
    if (serviceSelect) serviceSelect.value = link.dataset.service;
  });
});

const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localDate;
}

const form = document.getElementById("bookingForm");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const area = document.getElementById("area").value.trim();
    const date = document.getElementById("date").value || "Not specified";
    const details = document.getElementById("details").value.trim() || "Not specified";
    const digits = phone.replace(/\D/g, "");
    const status = document.getElementById("formStatus");
    if (digits.length < 10 || digits.length > 13) {
      status.textContent = "Please enter a valid contact number.";
      return;
    }

    // Solar enquiries go to the dedicated Vansaflick solar cleaning WhatsApp number.
    const isSolar = /solar/i.test(service);
    const destination = isSolar ? "919555589001" : "919151496600";
    const businessLabel = isSolar ? "Vansaflick Solar Cleaning" : "Vansa Clean";
    const message = [
      "Hello " + businessLabel + ", I would like to request a cleaning service.",
      "",
      "Name: " + name,
      "Contact number: " + phone,
      "Service: " + service,
      "Area / locality: " + area,
      "Preferred date: " + date,
      "Details: " + details,
      "",
      "Please confirm availability and final price."
    ].join("\n");
    status.textContent = isSolar
      ? "Opening WhatsApp for Vansaflick Solar Cleaning..."
      : "Opening WhatsApp for Vansa Clean...";
    window.open("https://wa.me/" + destination + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
}

// Floating WhatsApp shortcut defaults to Vansa Clean's general cleaning number.
document.getElementById("year").textContent = new Date().getFullYear();
