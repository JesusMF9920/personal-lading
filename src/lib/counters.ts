/* Contadores animados (stats de "Sobre mí") al entrar en viewport. */
export function initCounters(): void {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        const target = parseFloat(el.dataset.count ?? "0");
        const suffix = el.dataset.suffix ?? "";
        const dur = 1400;
        const start = performance.now();
        const step = (now: number): void => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent =
            (target % 1
              ? (eased * target).toFixed(0)
              : Math.round(eased * target)) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );
  document
    .querySelectorAll<HTMLElement>("[data-count]")
    .forEach((el) => obs.observe(el));
}
