// Turns the 9:1 cycloidal drive on the actuator page.
// One full turn of the input moves the disc and output back by a ninth of a turn.
(function () {
  const svg = document.getElementById("drive");
  const disc = document.getElementById("drive-disc");
  const input = document.getElementById("drive-input");
  const output = document.getElementById("drive-output");
  const button = document.getElementById("drive-toggle");
  if (!svg || !button) return;
  document.documentElement.classList.add("js");

  const RATIO = 9;
  const OFFSET = 8; // how far the input pushes the disc off centre, in drawing units
  const SECONDS_PER_TURN = 7;
  let angle = 0;
  let running = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let held = false;
  let visible = true;
  let last = 0;
  let frame = 0;

  function draw() {
    const deg = (angle * 180) / Math.PI;
    const x = OFFSET * Math.cos(angle);
    const y = OFFSET * Math.sin(angle);
    disc.setAttribute("transform", `translate(${x} ${y}) rotate(${-deg / RATIO})`);
    input.setAttribute("transform", `rotate(${deg})`);
    output.setAttribute("transform", `rotate(${-deg / RATIO})`);
  }

  function tick(now) {
    if (last) angle += (Math.min(now - last, 100) / 1000 / SECONDS_PER_TURN) * 2 * Math.PI;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    if (running && visible && !held) frame = requestAnimationFrame(tick);
    button.textContent = running ? "Pause the drive" : "Run the drive";
  }

  function pointerAngle(event) {
    const box = svg.getBoundingClientRect();
    return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2);
  }

  let from = 0;
  svg.addEventListener("pointerdown", (event) => {
    held = true;
    from = pointerAngle(event);
    svg.setPointerCapture(event.pointerId);
    svg.classList.add("held");
    update();
  });
  svg.addEventListener("pointermove", (event) => {
    if (!held) return;
    const to = pointerAngle(event);
    // Shortest way round, so crossing the left-hand side doesn't jump a full turn.
    angle += Math.atan2(Math.sin(to - from), Math.cos(to - from));
    from = to;
    draw();
  });
  function release() {
    held = false;
    svg.classList.remove("held");
    update();
  }
  svg.addEventListener("pointerup", release);
  svg.addEventListener("pointercancel", release);

  button.addEventListener("click", () => {
    running = !running;
    update();
  });
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    update();
  }).observe(svg);

  draw();
  update();
})();
