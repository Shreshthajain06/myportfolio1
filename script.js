(function () {
  // footer year
  document.getElementById("yr").textContent = new Date().getFullYear();

  // sticky header, back-to-top button and scrollspy
  var hdr = document.getElementById("hdr"),
    topBtn = document.getElementById("top");

  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle("stuck", y > 20);
    topBtn.classList.toggle("show", y > 500);

    var links = document.querySelectorAll(".menu a"),
      cur = "";
    document.querySelectorAll("section[id]").forEach(function (s) {
      if (y >= s.offsetTop - 120) cur = s.id;
    });
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + cur);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // mobile menu
  var burger = document.getElementById("burger"),
    menu = document.getElementById("menu");

  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    }
  });

  // typing effect
  var words = [
    "clean backend APIs.",
    "things with Java.",
    "Spring Boot services.",
    "solutions to hard problems.",
  ];
  var el = document.getElementById("typed"),
    w = 0,
    c = 0,
    deleting = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    el.textContent = words[0];
  } else {
    (function type() {
      var word = words[w];
      el.textContent = deleting ? word.slice(0, --c) : word.slice(0, ++c);
      var wait = deleting ? 45 : 85;
      if (!deleting && c === word.length) {
        deleting = true;
        wait = 1600;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        wait = 350;
      }
      setTimeout(type, wait);
    })();
  }

  // skill bars fill when scrolled into view
  var bars = document.querySelectorAll(".bar b");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.style.width = en.target.dataset.w + "%";
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    bars.forEach(function (b) {
      io.observe(b);
    });
  } else {
    bars.forEach(function (b) {
      b.style.width = b.dataset.w + "%";
    });
  }

  // contact form opens the visitor's email app
  document.getElementById("send").addEventListener("click", function () {
    var n = document.getElementById("n").value.trim(),
      e = document.getElementById("e").value.trim(),
      s = document.getElementById("s").value.trim(),
      m = document.getElementById("m").value.trim(),
      note = document.getElementById("note");

    if (!n || !e || !m) {
      note.textContent = "Add your name, email and a message before sending.";
      return;
    }
    note.textContent = "Opening your email app with the message ready to send.";
    var body = "Name: " + n + "\nEmail: " + e + "\n\n" + m;
    window.location.href =
      "mailto:shreshthajain46@gmail.com?subject=" +
      encodeURIComponent(s || "Portfolio enquiry from " + n) +
      "&body=" +
      encodeURIComponent(body);
  });
})();
