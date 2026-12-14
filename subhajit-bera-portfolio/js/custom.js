(function ($) {
  "use strict";

  var VALID_SECTIONS = [
    "home",
    "about",
    "skills",
    "projects",
    "certificates",
    "education",
    "contact"
  ];

  var toastTimer = null;

  function showToast(message) {
    var $toast = $("#portfolio-toast");
    if (!$toast.length) return;
    $toast.text(message).addClass("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.removeClass("show");
    }, 4200);
  }

  function activateSection(sectionId, updateHash) {
    if (VALID_SECTIONS.indexOf(sectionId) === -1) {
      sectionId = "home";
    }

    var $target = $("#" + sectionId);
    if (!$target.length) return;

    $("#main > section.active").removeClass("active");
    $target.addClass("active").scrollTop(0);

    $(".top-nav-links li, .mobile-nav-list li").removeClass("active");
    $('.top-nav-links li a[href="#' + sectionId + '"]')
      .parent()
      .addClass("active");
    $('.mobile-nav-list li a[href="#' + sectionId + '"]')
      .parent()
      .addClass("active");

    // Close mobile drawer if open
    $("#mobile-nav-drawer").removeClass("open");
    $("#mobile-menu-toggle")
      .attr("aria-expanded", "false")
      .find("i")
      .removeClass("fa-times")
      .addClass("fa-bars");

    if (updateHash && window.history && window.history.pushState) {
      var newHash = "#" + sectionId;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, "", newHash);
      }
    }
  }

  function applyTheme(theme) {
    var isLight = theme === "light";
    $("body").toggleClass("light", isLight).toggleClass("dark", !isLight);
    var $icon = $("#theme-toggle i");
    if (isLight) {
      $icon.removeClass("fa-sun-o").addClass("fa-moon-o");
      $("#theme-toggle").attr("title", "Switch to Dark Mode");
    } else {
      $icon.removeClass("fa-moon-o").addClass("fa-sun-o");
      $("#theme-toggle").attr("title", "Switch to Light Mode");
    }
  }

  $(window).on("load", function () {
    // Fast, smooth preloader dismissal
    setTimeout(function () {
      $(".preloader").addClass("loaded");
    }, 350);

    // Initialize animated headline rotator if present
    if ($("#selector").length && $.fn.animatedHeadline) {
      $("#selector").animatedHeadline({
        animationType: "clip"
      });
    }
  });

  $(document).ready(function () {
    // Restore saved theme (default: dark)
    var savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem("portfolio_theme") || "dark";
    } catch (e) {}
    applyTheme(savedTheme);

    // Theme toggle button
    $("#theme-toggle").on("click", function () {
      var nextTheme = $("body").hasClass("dark") ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("portfolio_theme", nextTheme);
      } catch (e) {}
    });

    // Mobile drawer toggle
    $("#mobile-menu-toggle").on("click", function () {
      var $drawer = $("#mobile-nav-drawer");
      var isOpen = $drawer.toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", String(isOpen));
      $(this)
        .find("i")
        .toggleClass("fa-bars", !isOpen)
        .toggleClass("fa-times", isOpen);
    });

    // Section navigation (Navbar, Mobile Drawer, Brand, and Hero CTAs)
    $(document).on("click", "a[data-section]", function (e) {
      e.preventDefault();
      var targetSection = $(this).data("section");
      activateSection(targetSection, true);
    });

    // Handle initial URL hash
    if (window.location.hash) {
      var initialHash = window.location.hash.replace(/^#/, "");
      activateSection(initialHash, false);
    }

    // Handle browser back / forward buttons
    $(window).on("popstate hashchange", function () {
      var hash = window.location.hash.replace(/^#/, "") || "home";
      activateSection(hash, false);
    });

    // Resume Download Button (graceful check so there is never a broken 404)
    $("#download-resume-btn").on("click", function (e) {
      var resumeUrl = $(this).attr("href");
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        e.preventDefault();
        fetch(resumeUrl, { method: "HEAD" })
          .then(function (res) {
            if (res.ok) {
              var a = document.createElement("a");
              a.href = resumeUrl;
              a.download = "Subhajit_Bera_Resume.pdf";
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
            } else {
              showToast(
                "Resume PDF not added yet. Place your file at assets/Subhajit_Bera_Resume.pdf to enable downloads."
              );
            }
          })
          .catch(function () {
            showToast(
              "Place your resume PDF at assets/Subhajit_Bera_Resume.pdf to enable downloads."
            );
          });
      }
    });

    // Placeholder link helper (for VoteSecure repo & IBM credential placeholder)
    $(document).on("click", "a[data-placeholder-msg]", function (e) {
      e.preventDefault();
      showToast($(this).data("placeholder-msg"));
    });

    // Contact form handling (static-hosting safe for Vercel)
    $("#contact-form").on("submit", function (e) {
  e.preventDefault();
  var form = this;
  var name = $.trim($("#contact-name").val());
  var email = $.trim($("#contact-email").val());
  var message = $.trim($("#contact-message").val());
  var $status = $("#form-status-msg").removeClass("success info");

  if (!name || !email || !message) {
    $status.text("Please fill in your name, email, and message.");
    return;
  }

  $status.addClass("info").text("Sending...");

  fetch("https://formspree.io/f/xljnnjad", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ name: name, email: email, message: message })
  })
    .then(function (res) {
      if (!res.ok) throw new Error("Send failed");
      $status.removeClass("info").addClass("success")
        .text("Thank you, " + name + "! Your message has been sent.");
      form.reset();
    })
    .catch(function () {
      $status.removeClass("info")
        .text("Your message could not be sent. Please try again later.");
    });
});

// Certificate Lightbox Preview
(function ($) {
  "use strict";
  $(document).ready(function () {
    function openCertLightbox(src, title) {
      $("#cert-lightbox-img").attr("src", src).attr("alt", title || "Certificate Preview");
      $("#cert-lightbox-title").text(title || "Certificate Preview");
      $("#cert-lightbox").addClass("open").attr("aria-hidden", "false");
    }

    function closeCertLightbox() {
      $("#cert-lightbox").removeClass("open").attr("aria-hidden", "true");
    }

    $(document).on("click", "[data-cert-preview]", function (e) {
      e.preventDefault();
      var src = $(this).data("cert-preview");
      var title = $(this).data("cert-title");
      openCertLightbox(src, title);
    });

    $("#cert-lightbox-close").on("click", closeCertLightbox);

    $("#cert-lightbox").on("click", function (e) {
      if (e.target === this) {
        closeCertLightbox();
      }
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape" && $("#cert-lightbox").hasClass("open")) {
        closeCertLightbox();
      }
    });
  });
})(jQuery);

  });
})(jQuery);