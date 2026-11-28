const galleryButton = document.querySelector(".gallery-toggle");

if (galleryButton) {
  galleryButton.addEventListener("click", () => {
    const pictures = document.querySelectorAll(".gallery-extra");
    const isExpanded = galleryButton.getAttribute("aria-expanded") === "true";

    pictures.forEach((picture) => {
      picture.hidden = isExpanded;
    });

    galleryButton.setAttribute("aria-expanded", String(!isExpanded));
    galleryButton.innerHTML = isExpanded
      ? "Show all photos <span>↓</span>"
      : "Show fewer photos <span>↑</span>";
  });
}
