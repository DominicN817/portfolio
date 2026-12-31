// Marks the section being read in the left column of a project page.
(function () {
  const links = [...document.querySelectorAll(".rail-sections a")];
  const parts = links.map((link) => document.getElementById(link.hash.slice(1)));
  if (!links.length) return;
  let queued = false;

  function mark() {
    queued = false;
    const line = innerHeight * 0.35;
    let at = -1;
    parts.forEach((part, i) => {
      if (part.getBoundingClientRect().top <= line) at = i;
    });
    // The last section may be too short to reach the line.
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = parts.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle("here", i === at);
      if (i === at) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(mark);
    }
  }, { passive: true });
  mark();

  // Opening a link to a folded section unfolds it.
  function unfold() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    const fold = target && target.querySelector("details");
    if (fold) fold.open = true;
  }
  addEventListener("hashchange", unfold);
  unfold();
})();
