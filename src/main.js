const CONFIG = {
  // Public links only. Never put API keys or secrets in this frontend file.
  discordInviteUrl: "",
  youtubeChannelUrl: "",
  twitchChannelUrl: ""
};

const pages = ["home", "clan", "videos", "live"];
const sidebar = document.querySelector("#sidebar");
const modal = document.querySelector("#auth-modal");
const mobileMenu = document.querySelector("#mobile-menu");
const authForm = document.querySelector("#auth-form");
const authFeedback = document.querySelector("#auth-feedback");
let authMode = "login";
let lastFocusedElement = null;

document.querySelector("#year").textContent = String(new Date().getFullYear());

function setExternalLink(id, value) {
  const element = document.getElementById(id);
  if (!element) return;

  let url;
  try {
    url = new URL(value);
  } catch {
    url = null;
  }

  if (!url || url.protocol !== "https:") {
    element.removeAttribute("href");
    element.removeAttribute("target");
    element.setAttribute("aria-disabled", "true");
    element.setAttribute("tabindex", "-1");
    element.classList.add("is-disabled");
    element.title = "Dieser Link ist noch nicht konfiguriert.";
    element.addEventListener("click", event => event.preventDefault());
    return;
  }

  element.href = url.href;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  element.removeAttribute("aria-disabled");
  element.removeAttribute("tabindex");
  element.classList.remove("is-disabled");
  element.removeAttribute("title");
}

["discord-sidebar", "discord-hero", "discord-card", "discord-clan"].forEach(id => {
  setExternalLink(id, CONFIG.discordInviteUrl);
});
setExternalLink("youtube-link", CONFIG.youtubeChannelUrl);
setExternalLink("twitch-link", CONFIG.twitchChannelUrl);

function navigate(page, { updateHistory = false, scroll = true } = {}) {
  const nextPage = pages.includes(page) ? page : "home";

  if (updateHistory && location.hash !== `#${nextPage}`) {
    history.pushState({ page: nextPage }, "", `#${nextPage}`);
  }

  document.querySelectorAll(".page").forEach(section => {
    section.classList.toggle("active", section.id === `page-${nextPage}`);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    const active = link.dataset.page === nextPage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const currentPage = document.querySelector(`#page-${nextPage}`);
  document.querySelector("#breadcrumb-current").textContent =
    currentPage?.dataset.title || "Startseite";

  closeMobileMenu();
  if (scroll) {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }
}

document.querySelectorAll("[data-page], [data-page-link]").forEach(link => {
  link.addEventListener("click", event => {
    const page = link.dataset.page || link.dataset.pageLink;
    if (!page) return;
    event.preventDefault();
    navigate(page, { updateHistory: true });
  });
});

// pushState does not emit hashchange. popstate handles browser Back/Forward.
window.addEventListener("popstate", () => {
  navigate(location.hash.slice(1), { scroll: false });
});

function closeMobileMenu() {
  sidebar.classList.remove("open");
  mobileMenu.setAttribute("aria-expanded", "false");
}

mobileMenu.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", event => {
  if (
    window.innerWidth <= 760 &&
    sidebar.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    !event.target.closest("#mobile-menu")
  ) {
    closeMobileMenu();
  }
});

function openAuth(mode) {
  authMode = mode === "register" ? "register" : "login";
  const registering = authMode === "register";
  lastFocusedElement = document.activeElement;

  document.querySelector("#auth-title").textContent =
    registering ? "Account erstellen." : "Willkommen zurück.";
  document.querySelector("#auth-description").textContent = registering
    ? "Erstelle deinen PoisonPulse Community Account."
    : "Melde dich mit deinem PoisonPulse Account an.";
  document.querySelector("#auth-submit").innerHTML =
    registering ? "Registrieren <span>→</span>" : "Anmelden <span>→</span>";
  document.querySelector("#auth-password").autocomplete =
    registering ? "new-password" : "current-password";
  document.querySelector("#switch-auth").textContent =
    registering ? "Zum Login" : "Account erstellen";
  authFeedback.textContent = registering
    ? "Neue Accounts müssen vor einer Freischaltung vom Team bestätigt werden."
    : "Die Anmeldung ist noch nicht verfügbar. Es werden keine Zugangsdaten übertragen.";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector("#auth-username").focus();
}

function closeAuth() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

document.querySelectorAll("[data-open-auth]").forEach(button => {
  button.addEventListener("click", () => openAuth(button.dataset.openAuth));
});
document.querySelector("#modal-close").addEventListener("click", closeAuth);
document.querySelector("#switch-auth").addEventListener("click", event => {
  event.preventDefault();
  openAuth(authMode === "login" ? "register" : "login");
});
modal.addEventListener("click", event => {
  if (event.target === modal) closeAuth();
});

document.addEventListener("keydown", event => {
  if (!modal.classList.contains("open")) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeAuth();
    return;
  }

  if (event.key !== "Tab") return;
  const focusable = [...modal.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter(element => element.getClientRects().length > 0);

  if (focusable.length === 0) {
    event.preventDefault();
    modal.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

authForm.addEventListener("submit", event => {
  event.preventDefault();
  authFeedback.textContent =
    "Login und Registrierung sind noch nicht mit einem Backend verbunden. Deine Eingaben wurden nicht gesendet oder gespeichert.";
});

navigate(location.hash.slice(1), { scroll: false });
