document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.querySelector(".year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navbar = document.querySelector(".navbar-custom");
  const handleNavShadow = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 16);
  };
  handleNavShadow();
  window.addEventListener("scroll", handleNavShadow);

  const joinForm = document.querySelector("#join form");
  if (joinForm) {
    joinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const button = joinForm.querySelector("button[type='submit']");
      if (button) {
        button.classList.add("disabled");
        const originalText = button.textContent;
        button.textContent = "Pendaftaran terkirim!";
        setTimeout(() => {
          button.classList.remove("disabled");
          button.textContent = originalText;
          joinForm.reset();
        }, 2200);
      }
    });
  }
});
