const CONFIG = {
  discordInviteUrl: "",
  youtubeChannelUrl: "",
  twitchChannelUrl: ""
};

const pages = ["home", "clan", "videos", "live"];
const sidebar = document.querySelector("#sidebar");
const modal = document.querySelector("#auth-modal");
let authMode = "login";

document.querySelector("#year").textContent = new Date().getFullYear();

function setExternalLink(id, url) {
  const element = document.getElementById(id);
  if (!element) return;
  if (url) element.href = url;
  else {
    element.href = "#";
    element.addEventListener("click", event => {
      event.preventDefault();
      alert("Der Link wird später in der Server-Konfiguration hinterlegt.");
    });
  }
}

["discord-sidebar", "discord-hero", "discord-card", "discord-clan"].forEach(id => setExternalLink(id, CONFIG.discordInviteUrl));
setExternalLink("twitch-link", CONFIG.twitchChannelUrl);

function navigate(page) {
  if (!pages.includes(page)) page = "home";
  document.querySelectorAll(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.page === page));
  document.querySelector("#breadcrumb-current").textContent = document.querySelector(`#page-${page}`)?.dataset.title || "Startseite";
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page], [data-page-link]").forEach(link => {
  link.addEventListener("click", event => {
    const page = link.dataset.page || link.dataset.pageLink;
    if (!page) return;
    event.preventDefault();
    history.replaceState(null, "", `#${page}`);
    navigate(page);
  });
});

window.addEventListener("hashchange", () => navigate(location.hash.slice(1)));
document.querySelector("#mobile-menu").addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("click", event => {
  if (window.innerWidth <= 760 && sidebar.classList.contains("open") && !sidebar.contains(event.target) && !event.target.closest("#mobile-menu")) sidebar.classList.remove("open");
});

function openAuth(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.querySelector("#auth-title").textContent = registering ? "Account erstellen." : "Willkommen zurück.";
  document.querySelector("#auth-description").textContent = registering ? "Erstelle deinen PoisonPulse Community Account." : "Melde dich mit deinem PoisonPulse Account an.";
  document.querySelector("#auth-submit").innerHTML = registering ? "Registrieren <span>→</span>" : "Anmelden <span>→</span>";
  document.querySelector("#auth-password").autocomplete = registering ? "new-password" : "current-password";
  document.querySelector("#switch-auth").textContent = registering ? "Zum Login" : "Account erstellen";
  document.querySelector("#auth-feedback").textContent = registering
    ? "Neue Accounts müssen vor der Bot-Freischaltung vom Team bestätigt werden."
    : "Die Anmeldung wird mit dem Backend aktiviert.";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeAuth() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-open-auth]").forEach(button => button.addEventListener("click", () => openAuth(button.dataset.openAuth)));
document.querySelector("#modal-close").addEventListener("click", closeAuth);
document.querySelector("#switch-auth").addEventListener("click", event => {
  event.preventDefault();
  openAuth(authMode === "login" ? "register" : "login");
});
modal.addEventListener("click", event => { if (event.target === modal) closeAuth(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeAuth(); });

document.querySelector("#auth-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#auth-feedback").textContent = "Das Login- und Registrierungssystem wird in der nächsten Entwicklungsphase mit dem sicheren Backend verbunden. Es werden noch keine Zugangsdaten übertragen.";
});
navigate(location.hash.slice(1));
