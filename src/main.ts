import "bootstrap";
import { Offcanvas } from "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./assets/scss/custom.scss";

const THEME_KEY = "bs-theme";

const applyTheme = (theme: "light" | "dark") => {
  document.documentElement.setAttribute("data-bs-theme", theme);
  const icon = document.getElementById("themeToggleIcon");
  if (icon) {
    icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }
};

const storedTheme = localStorage.getItem(THEME_KEY);
if (storedTheme === "light" || storedTheme === "dark") {
  applyTheme(storedTheme);
} else {
  applyTheme((document.documentElement.getAttribute("data-bs-theme") as "light" | "dark") || "dark");
}

const themeToggle = document.getElementById("themeToggle");
themeToggle?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

const sidebarToggle = document.getElementById("sidebarToggle");
const appWrapper = document.getElementById("appWrapper");
const sidebarEl = document.getElementById("appSidebar");

sidebarToggle?.addEventListener("click", () => {
  if (!appWrapper || !sidebarEl) return;
  const isMobile = window.innerWidth < 992;

  if (isMobile) {
    Offcanvas.getOrCreateInstance(sidebarEl).toggle();
  } else {
    const collapsed = appWrapper.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
  }
});
