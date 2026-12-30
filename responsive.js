/* Accessible mobile navigation for Manan Digitals */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("nav.navbar").forEach(function (nav, index) {
    var menu = nav.querySelector(":scope > ul");
    if (!menu) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "mobile-menu-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open navigation menu");
    button.innerHTML = '<span>Manan Digitals</span><span class="menu-icon" aria-hidden="true">☰</span>';
    button.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      button.querySelector(".menu-icon").textContent = isOpen ? "×" : "☰";
    });

    nav.insertBefore(button, menu);

    menu.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      if (window.matchMedia("(max-width: 768px)").matches) {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation menu");
        button.querySelector(".menu-icon").textContent = "☰";
      }
    });
  });
});
