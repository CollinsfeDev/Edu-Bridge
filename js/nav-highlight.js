// Marks the nav link for the current page with aria-current="page"
(() => {
  "use strict";
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[href], #mobile-menu a[href]").forEach((link) => {
    if (link.getAttribute("href").toLowerCase() === page.toLowerCase()) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
})();
