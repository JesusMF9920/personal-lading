/* Barra de progreso de scroll + nav que se "compacta" + sección activa en el
   nav (IntersectionObserver) + menú móvil. */
export function initNav(): void {
  const progress = document.querySelector<HTMLElement>(".progress");
  const nav = document.querySelector<HTMLElement>("nav.top");

  const onScroll = (): void => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (scrollY / h) * 100 + "%";
    if (nav) nav.classList.toggle("scrolled", scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".nav-links a"),
  );
  const sections = links
    .map((a) => {
      const href = a.getAttribute("href");
      return href ? document.querySelector(href) : null;
    })
    .filter((s): s is Element => Boolean(s));

  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = "#" + en.target.id;
        links.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === id),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => navObs.observe(s));

  const menuBtn = document.querySelector<HTMLElement>(".menu-btn");
  const navLinks = document.querySelector<HTMLElement>(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => navLinks.classList.remove("open")),
      );
  }
}
