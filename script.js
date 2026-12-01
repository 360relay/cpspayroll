// CPS Payroll Group — interactive enhancements
// Keep it light and unobtrusive for the organic feel.

document.addEventListener("DOMContentLoaded", function () {
  // ===== Smooth scroll for any in-page anchors =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ===== Active nav link highlighting =====
  // Compare current page filename with each nav link's href
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  var navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === currentPage) {
      link.style.color = "#1d2b2b";
      link.style.borderBottomColor = "#b1a48b";
      link.style.fontWeight = "450";
    }
  });

  // ===== Contact form handling (demo only) =====
  var contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        var originalText = submitBtn.textContent;
        submitBtn.textContent = "Message sent ✓";
        submitBtn.style.background = "#4d6a5e";
        submitBtn.disabled = true;
        setTimeout(function () {
          submitBtn.textContent = originalText;
          submitBtn.style.background = "";
          submitBtn.disabled = false;
          contactForm.reset();
        }, 3000);
      }
    });
  }

  // ===== Subtle organic shape wobble on hover (hero only) =====
  var heroShape = document.querySelector(".hero .organic-shape");
  if (heroShape) {
    heroShape.addEventListener("mouseenter", function () {
      this.style.borderRadius = "42% 58% 37% 63% / 58% 42% 58% 42%";
      this.style.transition = "border-radius 0.6s ease";
    });
    heroShape.addEventListener("mouseleave", function () {
      this.style.borderRadius = "63% 37% 42% 58% / 47% 42% 58% 53%";
    });
  }

  // ===== Fade-in on scroll (simple intersection observer) =====
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    // Apply fade-in to sections and cards
    var fadeElements = document.querySelectorAll(
      ".section, .service-card, .director-card, .value-item",
    );
    fadeElements.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
  }
});

// ===== Join page application form =====
var applicationForm = document.getElementById("applicationForm");
if (applicationForm) {
  applicationForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop the page from reloading

    var submitBtn = applicationForm.querySelector('button[type="submit"]');
    var formSuccess = document.getElementById("formSuccess");

    // Disable button to prevent double submission
    if (submitBtn) {
      submitBtn.textContent = "Submitting...";
      submitBtn.disabled = true;
    }

    // ⚠️ PASTE YOUR DEPLOYED WEB APP URL HERE ⚠️
    var scriptURL =
      "https://script.google.com/macros/s/AKfycbz1TreRQTTsN8EB8y_2bA2TTAi2W9SBsGX6FcR_tGYfOoesv87X1-nThycp9_hDegwp/exec";

    // Collect the form data
    var formData = new FormData(applicationForm);

    // Send data to Google Sheets
    fetch(scriptURL, {
      method: "POST",
      body: new URLSearchParams(formData), // Encodes data for Google Apps Script
    })
      .then(function (response) {
        // Hide form and show success message on the page
        applicationForm.style.display = "none";
        if (formSuccess) {
          formSuccess.style.display = "block";
        }
      })
      .catch(function (error) {
        console.error("Error!", error.message);
        alert("Something went wrong. Please try again.");
        // Re-enable button on error
        if (submitBtn) {
          submitBtn.textContent = "Submit Application";
          submitBtn.disabled = false;
        }
      });
  });
}
