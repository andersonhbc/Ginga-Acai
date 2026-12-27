/* ==========================================================================
   Spinning bowl
   Idle rotation, impulse on click, direct manipulation on drag.
   ========================================================================== */
window.Ginga = window.Ginga || {};

Ginga.initBowl = () => {
  const { $, reducedMotion } = Ginga.utils;
  const bowl = $('[data-bowl]');
  const photo = $('[data-roll]');
  const halo = $('[data-halo]');
  const star = $('[data-star]');
  const calm = reducedMotion();

  // Tuning (deg/ms unless noted)
  const IDLE = 0.004;           // idle speed
  const PUSH = 0.075;           // click impulse
  const MAX = 0.13;             // max release speed
  const GLIDE = 1300;           // impulse decay (ms)
  const SOFT = 420;             // acceleration smoothing (ms)

  let angle = calm ? 0 : -60;
  let velocity = 0;
  let push = calm ? 0 : 0.046;  // intro spin
  let held = false;             // dragging
  let visible = true;
  let last = 0;

  function draw() {
    photo.style.transform = `rotate(${angle}deg)`;
    halo.style.transform = `rotate(${angle * -0.2}deg)`;       // counter-rotate halo
    star.style.transform = `rotate(${angle * 0.5}deg)`;
  }

  function step(time) {
    const dt = Math.min(time - last, 50);                      // frame delta, clamped
    last = time;
    if (!held) {
      push *= Math.exp(-dt / GLIDE);                           // decay impulse
      const goal = calm ? 0 : (push < 0 ? -IDLE : IDLE) + push;
      velocity += (goal - velocity) * (1 - Math.exp(-dt / SOFT));   // ease toward target
      angle += velocity * dt;
    }
    draw();
    if (visible) requestAnimationFrame(step);
  }

  /* ---------- Drag ---------- */
  // Pointer angle around the bowl center, in degrees.
  function fingerAngle(event) {
    const box = bowl.getBoundingClientRect();
    return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) * 180 / Math.PI;
  }
  let pressed = false;
  let previous = 0;
  let previousTime = 0;
  let travelled = 0;

  bowl.addEventListener('pointerdown', (event) => {
    if (event.button) return;                                  // primary button only
    pressed = true;
    travelled = 0;
    previous = fingerAngle(event);
    previousTime = event.timeStamp;
    bowl.setPointerCapture(event.pointerId);
    bowl.classList.add('is-held');
  });

  bowl.addEventListener('pointermove', (event) => {
    if (!pressed) return;
    const now = fingerAngle(event);
    const delta = ((now - previous + 540) % 360) - 180;        // shortest signed delta, handles wraparound
    const ms = Math.max(event.timeStamp - previousTime, 1);
    if (held) angle += delta;
    travelled += Math.abs(delta);
    if (!held && travelled > 3) { held = true; velocity = 0; } // drag threshold: 3deg
    if (held) velocity = Math.max(-MAX, Math.min(MAX, velocity * 0.6 + (delta / ms) * 0.4));
    previous = now;
    previousTime = event.timeStamp;
  });

  function release(event) {
    pressed = false;
    bowl.classList.remove('is-held');
    if (!held) return;
    held = false;
    if (calm || event.timeStamp - previousTime > 90) velocity = 0;   // paused before release
    push = velocity;
  }
  bowl.addEventListener('pointerup', release);
  bowl.addEventListener('pointercancel', release);

  /* ---------- Click / Enter ---------- */
  bowl.addEventListener('click', (event) => {
    if (event.detail && travelled > 3) return;                 // ignore click after drag
    if (calm) angle += 45;
    else push = Math.min(push + PUSH, PUSH * 1.8);
  });

  // Pause the loop when off-screen.
  new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting;
    if (visible && !was) { last = performance.now(); requestAnimationFrame(step); }
  }).observe($('[data-hero]'));

  requestAnimationFrame((time) => { last = time; step(time); });
};
