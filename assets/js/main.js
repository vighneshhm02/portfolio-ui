(function () {
  "use strict";

  /* Footer year */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    var setMenu = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* Placeholder contact form */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var valid = true;

      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.required) return;

        var ok = el.type === "email" ? el.value.includes("@") : el.value.trim() !== "";
        el.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok) valid = false;
      });

      if (!valid) {
        status.textContent = "Please fill in every field with a valid value.";
        return;
      }

      // Demo only: no network request is made.
      form.reset();
      status.textContent =
        "Thanks! This is a demo form, so nothing was actually sent.";
    });
  }

  /* Highlight the section currently in view */
  var links = Array.prototype.slice.call(
    document.querySelectorAll(".nav__menu a[href^='#']")
  );

  if (links.length && "IntersectionObserver" in window) {
    var sections = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          links.forEach(function (link) {
            var active =
              link.getAttribute("href") === "#" + entry.target.id;
            link.toggleAttribute("aria-current", active);
            if (active) {
              link.style.color = "var(--text)";
            } else {
              link.style.removeProperty("color");
            }
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();