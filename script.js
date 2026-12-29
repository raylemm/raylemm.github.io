const modal = document.getElementById("project-modal");
const title = document.getElementById("modal-title");
const description = document.getElementById("modal-description");
const cards = document.querySelectorAll(".project-card");

function openProject(card) {
  title.textContent = card.dataset.title;
  description.textContent = card.dataset.description;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
cards.forEach(card => {
  card.addEventListener("click", () => openProject(card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card);
    }
  });
});
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});
document.getElementById("year").textContent = new Date().getFullYear();
