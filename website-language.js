/* Only the Korean landing URL auto-selects a language. Direct guide/English links stay put. */
(function () {
  "use strict";
  var key = "heart-monitor-site-language";
  var url = new URL(window.location.href);
  var choice = url.searchParams.get("lang");
  var saved = null;
  try {
    if (choice === "ko" || choice === "en") localStorage.setItem(key, choice);
    saved = localStorage.getItem(key);
  } catch (_) { /* Pages still work when storage is unavailable. */ }
  if (choice === "ko" || choice === "en") return;
  if (document.documentElement.dataset.autoLanguage !== "true") return;
  var language = saved === "ko" || saved === "en" ? saved :
      (/^ko(?:-|$)/i.test(navigator.language || "en") ? "ko" : "en");
  if (language === "en") {
    var target = new URL("index-en.html", url);
    target.search = url.search;
    target.hash = url.hash;
    window.location.replace(target.href);
  }
}());
