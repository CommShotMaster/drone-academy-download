// Drone Academy download site: language switch (EN / 中文 / BM) and an iPhone note.
(function () {
  "use strict";

  var root = document.documentElement;
  var TITLES = {
    en: "Drone Academy – learn the parts, build your drone, fly it",
    zh: "Drone Academy 无人机学院 – 认识零件，组装无人机，飞起来",
    ms: "Drone Academy – kenali bahagian, bina dron anda, terbangkannya"
  };
  var HTML_LANG = { en: "en", zh: "zh-CN", ms: "ms" };

  function stored(value) {
    try {
      if (value === undefined) return localStorage.getItem("lang");
      localStorage.setItem("lang", value);
    } catch (e) { return null; }
  }

  function guess() {
    // A link can choose the language: ...?lang=zh or ?lang=ms
    var m = /[?&]lang=(en|zh|ms)(&|$)/.exec(location.search);
    if (m) return m[1];
    var saved = stored();
    if (saved && TITLES[saved]) return saved;
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).toLowerCase();
      if (l.indexOf("zh") === 0) return "zh";
      if (l.indexOf("ms") === 0 || l.indexOf("id") === 0) return "ms";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", HTML_LANG[lang]);
    document.title = TITLES[lang];
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    var shots = document.querySelectorAll("img[data-src-" + lang + "]");
    for (var k = 0; k < shots.length; k++) {
      shots[k].src = shots[k].getAttribute("data-src-" + lang);
    }
    var imgs = document.querySelectorAll("img[data-alt-" + lang + "]");
    for (var j = 0; j < imgs.length; j++) {
      imgs[j].alt = imgs[j].getAttribute("data-alt-" + lang);
    }
  }

  setLang(guess());
  document.querySelector(".lang").addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (!b) return;
    var lang = b.getAttribute("data-set-lang");
    setLang(lang);
    stored(lang);
  });

  // iPhone / iPad: the APK won't install there, so say so under the button.
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) document.getElementById("device-note").hidden = false;
})();
