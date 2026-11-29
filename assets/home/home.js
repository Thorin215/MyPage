const emailButton = document.querySelector(".email-contact");
emailButton.addEventListener("click", () => {
  window.location.assign("mailto:" + window.atob(emailButton.dataset.mailbox));
});
emailButton.hidden = false;

if (["chunwang.site", "www.chunwang.site"].includes(location.hostname) ||
    (location.hostname === "thorin215.github.io" && /^\/MyPage\/(?:index\.html)?$/.test(location.pathname))) {
  const map = document.querySelector(".visitor-map");
  const preview = map.querySelector("img");
  const caption = map.querySelector("figcaption");
  const live = new Image(180, 112);
  live.alt = "World map of visitors to chunwang.site";
  live.addEventListener("load", () => {
    preview.replaceWith(live);
    caption.hidden = true;
  }, { once: true });
  live.addEventListener("error", () => {
    caption.textContent = "Visitor map · Saved snapshot";
  }, { once: true });
  live.src = preview.dataset.liveSrc;
}

const viewer = document.querySelector("#figure-viewer");
const image = document.querySelector("#figure-image");
const title = document.querySelector("#figure-title");
const source = document.querySelector("#figure-source");
const fullSize = document.querySelector("#full-size");

document.querySelector("#publications").addEventListener("click", (event) => {
  const trigger = event.target.closest(".figure-link");
  if (!trigger || typeof viewer.showModal !== "function" ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  image.src = trigger.href;
  image.alt = trigger.querySelector("img").alt;
  title.textContent = trigger.dataset.figureTitle;
  fullSize.href = trigger.href;
  source.href = trigger.dataset.figureSource;
  viewer.showModal();
});

viewer.addEventListener("click", (event) => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
});
