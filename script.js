(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var bands = document.querySelectorAll(".band");
  bands.forEach(function (band) {
    band.querySelectorAll(".entry, .contact-line").forEach(function (el, i) {
      el.style.setProperty("--i", i + 1);
    });
  });

  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(
      function (items) {
        items.forEach(function (item) {
          if (item.isIntersecting) {
            item.target.classList.add("in");
            reveal.unobserve(item.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    bands.forEach(function (band) {
      reveal.observe(band);
    });

    var links = document.querySelectorAll(".top nav a");
    var spy = new IntersectionObserver(
      function (items) {
        items.forEach(function (item) {
          if (!item.isIntersecting) return;
          links.forEach(function (link) {
            if (link.getAttribute("href") === "#" + item.target.id) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    document.querySelectorAll(".hero, .band").forEach(function (section) {
      spy.observe(section);
    });
  } else {
    bands.forEach(function (band) {
      band.classList.add("in");
    });
  }

  var top = document.querySelector(".top-wrap");
  function onScroll() {
    top.classList.toggle("scrolled", window.scrollY > 8);
    var doc = document.documentElement;
    if (window.scrollY > 8 && window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
      document.querySelectorAll(".top nav a").forEach(function (link) {
        if (link.getAttribute("href") === "#contact") {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var phrases = document.querySelectorAll(".rotor .phrase");
  if (!reduce && phrases.length > 1) {
    var current = 0;
    setInterval(function () {
      if (document.hidden) return;
      var out = phrases[current];
      current = (current + 1) % phrases.length;
      var next = phrases[current];
      out.classList.remove("is-on");
      out.classList.add("is-off");
      next.classList.add("is-on");
      setTimeout(function () {
        out.classList.remove("is-off");
      }, 800);
    }, 3000);
  }

  var clock = document.getElementById("clock");
  if (clock && window.Intl) {
    var format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      hour: "numeric",
      minute: "2-digit",
    });
    var tick = function () {
      clock.textContent = ". It's " + format.format(new Date()) + " here.";
    };
    tick();
    setInterval(tick, 30000);
  }
})();
