// Lingua: quella scelta, altrimenti italiano solo se il browser è in italiano (come nel gioco).
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lingua"); } catch (e) {}
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("it") === 0 ? "it" : "en");
  function apply(l) {
    document.documentElement.lang = l;
    document.documentElement.dataset.lang = l;
    document.querySelectorAll("[data-set]").forEach(function (b) {
      b.classList.toggle("on", b.dataset.set === l);
    });
  }
  document.querySelectorAll("[data-set]").forEach(function (b) {
    b.addEventListener("click", function () {
      try { localStorage.setItem("lingua", b.dataset.set); } catch (e) {}
      apply(b.dataset.set);
    });
  });
  apply(lang);
})();
