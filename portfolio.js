// Contact Info Data
const contactData = {
  email: "minhazuddinsapui@gmail.com",
  phone: "+91 7980187082",
  location: "Bhanger, South 24 Paraganas, West Bengal, India, Kol-700135"
};

// Show Contact Info
function showContactInfo() {
  const infoBox = document.getElementById("contact-info");
  infoBox.innerHTML = `
    <p><i class="fa-solid fa-envelope"></i> Email: ${contactData.email}</p>
    <p><i class="fa-solid fa-phone"></i> Phone: ${contactData.phone}</p>
    <p><i class="fa-solid fa-location-dot"></i> Location: ${contactData.location}</p>
  `;
  infoBox.style.display = "block";
}

// Toggle Project Details
function toggleDetails(id) {
  const element = document.getElementById(id);
  element.style.display = (element.style.display === "block") ? "none" : "block";
}

// Contact Button Click
document.getElementById("contact-btn").addEventListener("click", showContactInfo);

// Hero Contact Button Scroll and Show Info
document.getElementById("hero-contact-btn").addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(showContactInfo, 500);
});
