// פתרונות מתקדמים — PWA install + service worker
(function () {
  "use strict";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () { /* offline support optional */ });
    });
  }

  var deferredPrompt = null;
  var installBtn = document.getElementById("installBtn");
  var installHelp = document.getElementById("installHelp");
  var isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  function showHelp() {
    if (!installHelp) return;
    var ua = navigator.userAgent || "";
    var isIOS = /iPhone|iPad|iPod/i.test(ua);
    installHelp.innerHTML = isIOS
      ? "<strong>באייפון:</strong> לחצו על כפתור השיתוף בתחתית הדפדפן, ואז על \"הוספה למסך הבית\". הסמל של פתרונות מתקדמים יופיע במסך הבית כמו אפליקציה."
      : "<strong>להתקנה:</strong> פתחו את תפריט הדפדפן (שלוש הנקודות) ובחרו \"התקנת האפליקציה\" או \"הוספה למסך הבית\". הסמל של פתרונות מתקדמים יופיע במסך הבית כמו אפליקציה.";
    installHelp.hidden = false;
    installHelp.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (isStandalone && installBtn) {
    installBtn.textContent = "האפליקציה כבר מותקנת ✓";
    installBtn.disabled = true;
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    if (installBtn) {
      installBtn.textContent = "האפליקציה הותקנה ✓";
      installBtn.disabled = true;
    }
    if (installHelp) installHelp.hidden = true;
  });

  if (installBtn) {
    installBtn.addEventListener("click", function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
      } else {
        showHelp();
      }
    });
  }

  // Reveal-on-scroll for sections (entrance animations)
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
