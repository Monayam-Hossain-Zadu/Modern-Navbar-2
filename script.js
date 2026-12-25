const navLinks = document.querySelectorAll(".navLinks");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });
    this.classList.add("active");
  });
});