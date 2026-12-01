const config = window.SITE_CONFIG || {};
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const emailDisplay = document.getElementById("contact-email-display");
const formMessage = document.getElementById("form-message");
if (config.contactEmail) {
  emailDisplay.textContent = config.contactEmail;
  formMessage.textContent = "Your email app will open with the enquiry prepared. Review and send it to complete your enquiry.";
}

document.querySelectorAll(".enquire-dog").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#contact select[name='interest']").value = "Available puppy";
    document.querySelector("#contact textarea[name='message']").value = `Hello, I would like more information about ${button.dataset.dog}. Please share verified details and current availability.`;
    document.querySelector("#contact").scrollIntoView({behavior:"smooth"});
  });
});

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!config.contactEmail) {
    formMessage.textContent = "The business email is not configured yet. Add it in config.js before accepting enquiries.";
    formMessage.classList.add("error");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry: ${data.get("interest")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("interest")}\n\nMessage:\n${data.get("message")}`
  );
  window.location.href = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${subject}&body=${body}`;
});
