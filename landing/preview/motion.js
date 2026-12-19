import { onBeforeUnmount, onMounted, ref } from "./vue.js";
import { springStep } from "./nova.js";
const YIELD_MS = 6e3;
const easeOutExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
function useLandingMotion(root, options = {}) {
  const reduced = ref(false);
  const paused = ref(false);
  let replayReveal = () => {
  };
  const cleanups = [];
  const frames = /* @__PURE__ */ new Set();
  function tween(from, to, ms, onValue) {
    if (reduced.value || typeof requestAnimationFrame === "undefined" || ms <= 0) {
      onValue(to);
      return;
    }
    const start = performance.now();
    let id = 0;
    const step = (now) => {
      frames.delete(id);
      const t = Math.min(1, (now - start) / ms);
      onValue(from + (to - from) * easeOutExpo(t));
      if (t < 1) {
        id = requestAnimationFrame(step);
        frames.add(id);
      }
    };
    onValue(from);
    id = requestAnimationFrame(step);
    frames.add(id);
  }
  onMounted(() => {
    const el = root.value;
    if (!el) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    reduced.value = media.matches;
    const onMedia = () => reduced.value = media.matches;
    media.addEventListener?.("change", onMedia);
    cleanups.push(() => media.removeEventListener?.("change", onMedia));
    const blocks = Array.from(el.querySelectorAll("[data-reveal]"));
    const enter = (block) => {
      block.classList.add("is-in");
      const name = block.dataset.reveal;
      if (name) options.onEnter?.[name]?.();
    };
    if (!("IntersectionObserver" in window) || reduced.value) {
      blocks.forEach(enter);
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            io.unobserve(entry.target);
            enter(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      el.classList.add("is-ready");
      blocks.forEach((block) => io.observe(block));
      cleanups.push(() => io.disconnect());
      replayReveal = () => blocks.forEach((block) => {
        block.classList.remove("is-in");
        io.unobserve(block);
        io.observe(block);
      });
    }
    const loops = options.ambient ?? {};
    const zones = /* @__PURE__ */ new Map();
    el.querySelectorAll("[data-ambient]").forEach((zone) => {
      const name = zone.dataset.ambient;
      if (name) zones.set(name, { el: zone, visible: !("IntersectionObserver" in window), touched: -Infinity });
    });
    if ("IntersectionObserver" in window && zones.size) {
      const watch = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const zone = zones.get(entry.target.dataset.ambient ?? "");
            if (zone) zone.visible = entry.isIntersecting;
          }
        },
        { threshold: 0.2 }
      );
      zones.forEach((zone) => watch.observe(zone.el));
      cleanups.push(() => watch.disconnect());
    }
    const touch = (event) => {
      const zone = event.target?.closest?.("[data-ambient]");
      const state = zone ? zones.get(zone.dataset.ambient ?? "") : void 0;
      if (state) state.touched = performance.now();
    };
    for (const type of ["pointerdown", "keydown", "focusin"]) {
      el.addEventListener(type, touch, { passive: true });
      cleanups.push(() => el.removeEventListener(type, touch));
    }
    for (const [name, loop] of Object.entries(loops)) {
      const timer = window.setInterval(() => {
        const zone = zones.get(name);
        if (!zone || !zone.visible || document.hidden || reduced.value || paused.value) return;
        if (loop.yieldToUser !== false) {
          if (performance.now() - zone.touched < YIELD_MS) return;
          if (zone.el.querySelector("[data-hover-pause]:hover")) return;
        }
        loop.run();
      }, loop.every);
      cleanups.push(() => window.clearInterval(timer));
    }
    const stage = el.querySelector("[data-pointer]");
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (stage && fine && !reduced.value) {
      const axes = { px: 0, py: 0, mx: 0, my: 0 };
      const names = Object.keys(axes);
      const target = { ...axes };
      const speed = { ...axes };
      let frame = 0;
      let last = 0;
      let seeded = false;
      const paint = () => {
        stage.style.setProperty("--px", axes.px.toFixed(4));
        stage.style.setProperty("--py", axes.py.toFixed(4));
        stage.style.setProperty("--mx", `${axes.mx.toFixed(1)}px`);
        stage.style.setProperty("--my", `${axes.my.toFixed(1)}px`);
      };
      const loop = (now) => {
        frames.delete(frame);
        frame = 0;
        const dt = Math.min(1 / 30, last ? (now - last) / 1e3 : 1 / 60);
        last = now;
        let moving = false;
        for (const name of names) {
          const unit = name === "px" || name === "py" ? 1 : 600;
          const next = springStep(axes[name], target[name], speed[name], 130, 22, dt);
          axes[name] = next.value;
          speed[name] = next.velocity;
          if (Math.abs(target[name] - next.value) > 1e-3 * unit || Math.abs(next.velocity) > 1e-3 * unit) moving = true;
        }
        paint();
        if (moving) wake();
        else last = 0;
      };
      const wake = () => {
        if (frame) return;
        frame = requestAnimationFrame(loop);
        frames.add(frame);
      };
      const onMove = (event) => {
        if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        const box = stage.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        target.px = Math.max(-1, Math.min(1, x / box.width * 2 - 1));
        target.py = Math.max(-1, Math.min(1, y / box.height * 2 - 1));
        target.mx = x;
        target.my = y;
        if (!seeded) {
          seeded = true;
          axes.mx = x;
          axes.my = y;
        }
        stage.classList.add("has-pointer");
        wake();
      };
      const onLeave = () => {
        target.px = 0;
        target.py = 0;
        stage.classList.remove("has-pointer");
        wake();
      };
      stage.addEventListener("pointermove", onMove, { passive: true });
      stage.addEventListener("pointerleave", onLeave, { passive: true });
      cleanups.push(() => {
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
      });
    }
  });
  onBeforeUnmount(() => {
    cleanups.splice(0).forEach((fn) => fn());
    frames.forEach((id) => cancelAnimationFrame(id));
    frames.clear();
  });
  return { reduced, paused, tween, replayReveal: () => replayReveal() };
}
export {
  useLandingMotion
};
