export function openBurgerMenu() {
  const burgerButton = document.getElementById("burger-button");
  const headerList = document.getElementById("header-list");

  if (!burgerButton || !headerList) return;

  burgerButton.addEventListener("click", () => {
    burgerButton.classList.toggle("active");
    headerList.classList.toggle("active");

    document.body.style.overflow = headerList.classList.contains("active")
      ? "hidden"
      : "";
  });

  const headerLinks = document.querySelectorAll(".header__link");
  headerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      burgerButton.classList.remove("active");
      headerList.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  document.addEventListener("click", (e) => {
    if (
      !headerList.contains(e.target) &&
      !burgerButton.contains(e.target) &&
      headerList.classList.contains("active")
    ) {
      burgerButton.classList.remove("active");
      headerList.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}
