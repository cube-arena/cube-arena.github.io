// Feature loops: play only while on screen, so the page doesn't download every clip at once.
(function () {
  var loops = document.querySelectorAll("video.loop");
  if (!("IntersectionObserver" in window)) {
    loops.forEach(function (v) { v.preload = "auto"; v.play().catch(function () {}); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        v.play().catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.35 });
  loops.forEach(function (v) { io.observe(v); });
})();

// Screenshot lightbox (arrow keys, Esc, click outside to close).
(function () {
  var box = document.querySelector(".lightbox");
  if (!box) return;
  var img = box.querySelector("img");
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  var index = 0;

  function show(i) {
    index = (i + links.length) % links.length;
    img.src = links[index].href;
    img.alt = links[index].querySelector("img").alt;
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
  }
  function hide() {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
  }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) { e.preventDefault(); show(i); });
  });
  box.querySelector(".prev").addEventListener("click", function (e) { e.stopPropagation(); show(index - 1); });
  box.querySelector(".next").addEventListener("click", function (e) { e.stopPropagation(); show(index + 1); });
  box.querySelector(".close").addEventListener("click", hide);
  box.addEventListener("click", function (e) { if (e.target === box) hide(); });
  img.addEventListener("click", function (e) { e.stopPropagation(); show(index + 1); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
