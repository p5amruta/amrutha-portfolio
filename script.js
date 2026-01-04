function showSection(id) {
  // Hide home
  document.getElementById("home").style.display = "none";

  // Hide all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach(sec => sec.classList.add("hidden"));

  // Show selected section
  const target = document.getElementById(id);
  target.classList.remove("hidden");

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  // Hide all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach(sec => sec.classList.add("hidden"));

  // Show home
  document.getElementById("home").style.display = "flex";

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}
