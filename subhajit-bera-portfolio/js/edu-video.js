// Education videos: play on mouse hover, tap or keyboard toggles
(function () {
  "use strict";
  var cards = [].slice.call(document.querySelectorAll("#education .card"));

  function stop(card) {
    card.classList.remove("is-playing");
    card.querySelector(".edu-media").setAttribute("aria-pressed", "false");
    card.querySelector("video").pause();
  }

  function play(card) {
    cards.forEach(function (other) { if (other !== card) stop(other); });
    card.classList.add("is-playing");
    card.querySelector(".edu-media").setAttribute("aria-pressed", "true");
    var p = card.querySelector("video").play();
    if (p) p.catch(function () {
      if (card.querySelector("video").paused) stop(card);
    });
  }

  cards.forEach(function (card) {
    var lastPointer = "";
    card.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") play(card);
    });
    card.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse") stop(card);
    });
    var button = card.querySelector(".edu-media");
    button.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType; });
    button.addEventListener("click", function (e) {
      // A mouse click must not pause the video that hover just started
      if (e.detail && lastPointer === "mouse") return play(card);
      card.classList.contains("is-playing") ? stop(card) : play(card);
    });
  });

  // Stop when the visitor moves to another section or tab
  function stopAll() { cards.forEach(stop); }
  window.addEventListener("hashchange", stopAll);
  window.addEventListener("popstate", stopAll);
  document.addEventListener("visibilitychange", function () { if (document.hidden) stopAll(); });
  document.addEventListener("click", function (e) {
    if (e.target.closest("a[data-section]")) stopAll();
  });
})();
