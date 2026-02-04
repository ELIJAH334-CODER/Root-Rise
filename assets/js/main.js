const scrollTopButton = document.querySelector(".scroll-top");

if (scrollTopButton) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopButton.classList.add("show");
    } else {
      scrollTopButton.classList.remove("show");
    }
  });

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const toggleButtons = document.querySelectorAll("[data-theme-toggle]");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const label = document.body.classList.contains("dark-mode")
      ? "Light Mode"
      : "Dark Mode";
    toggleButtons.forEach((item) => {
      item.querySelector("span").textContent = label;
    });
  });
});
