const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const darkToggle = document.getElementById("darkToggle");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navMenu.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.replace("fa-xmark", "fa-bars");
  });
});

function setTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  if (darkToggle) {
    darkToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme === "dark");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark-mode");
    setTheme(nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  });
}
