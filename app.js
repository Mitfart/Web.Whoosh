const menu = document.querySelector(".menu-toggle");
document.querySelectorAll("img").forEach((image) => { image.draggable = false; });
document.addEventListener("dragstart", (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
});
document.addEventListener("contextmenu", (event) => {
  const target = event.target;
  if (target instanceof Element && (target.matches("img, [data-background-surface]") || target.closest("[data-image-surface]"))) event.preventDefault();
});
const navigation = document.querySelector("#mobile-menu");
function closeMenu() { menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Открыть меню"); navigation.hidden = true; }
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.hidden = !open;
});
const hint = document.querySelector(".hint");
document.querySelectorAll("[data-hint]").forEach((button) => {
  button.addEventListener("click", () => {
    const same = hint.textContent === button.dataset.hint && !hint.hidden;
    hint.hidden = same;
    hint.textContent = button.dataset.hint;
    const rect = button.getBoundingClientRect();
    hint.style.left = `${Math.max(12, Math.min(innerWidth - 260, rect.left - 60))}px`;
    hint.style.top = `${rect.bottom + 18}px`;
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { hint.hidden = true; if (!navigation.hidden) { closeMenu(); menu.focus(); } }
});
for (const [selector, id] of [["[data-order]", "order"], ["[data-about]", "about"]]) {
  document.querySelectorAll(selector).forEach((button) => button.addEventListener("click", () => { closeMenu(); document.querySelector(`#${id}`).showModal(); }));
}
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
