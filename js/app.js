/**
 * NoeNails - Lógica del sitio y renderizado dinámico desde js/data.js
 */

const DEFAULT_WHATSAPP_NUMBER = "5210000000000";

/**
 * Construye un elemento HTML con clase y texto opcionales.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [text]
 * @returns {HTMLElement}
 */
function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

/**
 * Construye la URL de WhatsApp con un mensaje prellenado.
 * @param {string} serviceName
 * @param {string} whatsappNumber
 * @returns {string}
 */
function buildWhatsAppUrl(serviceName, whatsappNumber) {
  const cleanNumber = String(whatsappNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  const message = `¡Hola NoeNails! Me gustaría agendar ${serviceName}. ¿Qué horarios tienes disponibles?`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Renderiza las tarjetas de servicios dentro de #servicesGrid.
 * @param {Array<Object>} services
 */
function renderServices(services = []) {
  const container = document.getElementById("servicesGrid");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  services.forEach((service) => {
    const card = createElement("article", "card service-card");

    const top = createElement("div", "service-top");
    top.appendChild(createElement("h3", "", service.title || ""));
    top.appendChild(createElement("span", "price", service.price || ""));

    const meta = createElement("p", "service-meta", service.meta || "");
    const description = createElement("p", "", service.description || "");

    const button = createElement(
      "button",
      "btn btn-outline btn-block js-whatsapp",
      service.buttonText || "Reservar este servicio"
    );
    button.type = "button";
    button.dataset.service = service.whatsappService || service.title || "una cita";

    card.append(top, meta, description, button);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza las tarjetas de la galería dentro de #galleryGrid.
 * Si el ítem incluye `image`, muestra la foto real; si no, el placeholder.
 * @param {Array<Object>} items
 */
function renderGallery(items = []) {
  const container = document.getElementById("galleryGrid");
  if (!container) return;

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const figure = createElement("figure", "gallery-item");

    if (item.image) {
      const img = createElement("img");
      img.src = item.image;
      img.alt = item.alt || item.subtitle || item.title || "Diseño de uñas NoeNails";
      img.loading = "lazy";
      figure.appendChild(img);
    } else {
      const toneClass = item.tone || "tone-1";
      const placeholder = createElement("div", `gallery-placeholder ${toneClass}`);
      placeholder.appendChild(createElement("span", "", item.title || ""));
      placeholder.appendChild(createElement("small", "", item.subtitle || ""));
      figure.appendChild(placeholder);
    }

    fragment.appendChild(figure);
  });

  container.replaceChildren(fragment);
}

/**
 * Renderiza una lista de pares etiqueta/valor (horarios o contacto).
 * @param {string} containerId
 * @param {Array<{label: string, value: string, url?: string}>} items
 */
function renderInfoList(containerId, items = []) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const li = createElement("li");
    const label = createElement("strong", "", item.label || "");
    li.appendChild(label);
    li.appendChild(document.createTextNode(" "));

    if (item.url) {
      const link = createElement("a", "", item.value || "");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      li.appendChild(link);
    } else {
      li.appendChild(document.createTextNode(item.value || ""));
    }

    fragment.appendChild(li);
  });

  container.replaceChildren(fragment);
}

/**
 * Activa el menú hamburguesa en pantallas móviles.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cierra el menú cuando la usuaria toca cualquier enlace
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Conecta todos los botones/enlaces con clase .js-whatsapp.
 * @param {string} whatsappNumber
 */
function initWhatsAppButtons(whatsappNumber) {
  const buttons = document.querySelectorAll(".js-whatsapp");

  buttons.forEach((element) => {
    const serviceName = element.dataset.service || "una cita";
    const url = buildWhatsAppUrl(serviceName, whatsappNumber);

    if (element.tagName === "A") {
      element.setAttribute("href", url);
      element.setAttribute("target", "_blank");
      element.setAttribute("rel", "noopener noreferrer");
      return;
    }

    element.addEventListener("click", () => {
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

/**
 * Coloca el año actual en el pie de página.
 */
function setFooterYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}

// Ejecutamos todo cuando la página termina de cargar
document.addEventListener("DOMContentLoaded", () => {
  const siteData = typeof NOENAILS_DATA !== "undefined" ? NOENAILS_DATA : {};

  renderServices(siteData.services);
  renderGallery(siteData.gallery);
  renderInfoList("hoursList", siteData.hours);
  renderInfoList("contactList", siteData.contact);

  initMobileMenu();
  initWhatsAppButtons(siteData.whatsappNumber);
  setFooterYear();
});
