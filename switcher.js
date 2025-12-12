const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  const isLight = body.classList.toggle("theme--light");
  toggleBtn.textContent = isLight ? "🌙" : "☀️";
});
