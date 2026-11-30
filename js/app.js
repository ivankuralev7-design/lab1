// js/app.js — интерактивный интерфейс кондитерской «Patisserie» (ЛР4)

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu(); // все страницы
  initQuickView(); // pages/catalog.html
  initFavorites(); // pages/catalog.html (Вариант 8: Кондитерская)
  initTabs(); // pages/product.html и pages/product2.html
});

/* ---------- 1. Бургер-меню ---------- */
function initBurgerMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector("#main-nav");
  if (!burger || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  }

  burger.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  // Закрытие при клике по ссылке в меню
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  // Закрытие по клавише Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

/* ---------- 2. Окно «Быстрый просмотр» ---------- */
function initQuickView() {
  const modal = document.querySelector("#quick-view");
  const catalog = document.querySelector(".catalog");
  if (!modal || !catalog) return;

  const image = modal.querySelector(".modal__image");
  const title = modal.querySelector(".modal__title");
  const price = modal.querySelector(".modal__price");
  const description = modal.querySelector(".modal__desc");
  const link = modal.querySelector(".modal__link");
  const closeButton = modal.querySelector(".modal__close");

  let lastFocused = null;

  function open(card) {
    const cardImage = card.querySelector("img");
    const cardTitle = card.querySelector("h2, h3");
    const cardLink = card.querySelector(".card__details");

    image.src = cardImage
      ? cardImage.getAttribute("src")
      : "../images/placeholder.jpg";
    image.alt = cardImage ? cardImage.alt : cardTitle.textContent;
    title.textContent = cardTitle.textContent;
    price.textContent = card.querySelector(".price").textContent;
    description.textContent = card.dataset.description || "";
    link.href = cardLink ? cardLink.getAttribute("href") : "order.html";

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    closeButton.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  }

  // Делегирование клика по кнопке «Быстрый просмотр»
  catalog.addEventListener("click", (event) => {
    const button = event.target.closest(".card__quick");
    if (!button) return;
    open(button.closest(".card"));
  });

  // Закрытие по крестику или клику по тёмному фону
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest(".modal__close")) {
      close();
    }
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
}

/* ---------- 3. Вариант 8: «В избранное» на карточках каталога ---------- */
function initFavorites() {
  const catalog = document.querySelector(".catalog");
  if (!catalog) return;

  // Один делегированный обработчик на весь контейнер каталога
  catalog.addEventListener("click", (event) => {
    const button = event.target.closest(".favorite");
    if (!button) return;

    const isOn = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(isOn));
    button.classList.toggle("is-active", isOn);
    button.textContent = isOn ? "♥ В избранном" : "♡ В избранное";
  });
}

/* ---------- 4. Табы на страницах товаров ---------- */
function initTabs() {
  const tabs = document.querySelector(".tabs");
  if (!tabs) return;

  tabs.querySelector(".tabs__nav").addEventListener("click", (event) => {
    const button = event.target.closest(".tabs__btn");
    if (!button) return;

    const targetId = button.dataset.tab;

    tabs.querySelectorAll(".tabs__btn").forEach((b) => {
      const isActive = b === button;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    tabs.querySelectorAll(".tabs__panel").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== targetId;
    });
  });
}
