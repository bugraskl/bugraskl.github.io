// Language: ?lang= > saved choice > browser language. English is the no-JS default.
(function () {
  var d = document.documentElement;
  function get() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "tr" || q === "en") return q;
    try { var s = localStorage.getItem("ge-lang"); if (s) return s; } catch (e) {}
    return /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
  }
  function set(l, save) {
    d.classList.toggle("tr", l === "tr");
    d.lang = l;
    if (save) try { localStorage.setItem("ge-lang", l); } catch (e) {}
    document.querySelectorAll("[data-alt-tr]").forEach(function (el) {
      if (!el.dataset.altEn) el.dataset.altEn = el.alt;
      el.alt = l === "tr" ? el.dataset.altTr : el.dataset.altEn;
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.value === l));
    });
    var t = d.getAttribute("data-title-" + l);
    if (t) document.title = t;
    // pause the video of the hidden language
    document.querySelectorAll("video").forEach(function (v) { if (!v.offsetParent) v.pause(); });
  }
  set(get(), false);
  document.addEventListener("DOMContentLoaded", function () {
    set(d.lang, false);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { set(b.value, true); });
    });
  });
})();
