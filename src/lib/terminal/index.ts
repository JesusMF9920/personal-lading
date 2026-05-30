/* ===========================================================
   TERMINAL "modo dev" — overlay full-screen sobre el sitio cálido.
   Abrir: botón >_ del nav · pista del hero · tecla ~ · teclear "dev".
   Cerrar: exit · site · Esc · botón ✕ · punto rojo.
   El DOM se construye aquí (igual que el diseño original).
   =========================================================== */
import "~/styles/terminal.css";
import "@fontsource-variable/jetbrains-mono";
import { siteConfig } from "~/data/site";
import { esc } from "~/lib/terminal/render";
import { commands, aliases } from "~/lib/terminal/commands";
import type { TerminalUI } from "~/lib/terminal/types";

const NAME = siteConfig.handle;
const TT_KEY = "wf-v4-tt";

function setup(): void {
  if (document.getElementById("terminal")) return;

  const el = document.createElement("div");
  el.id = "terminal";
  el.setAttribute("data-tt", "green");
  el.innerHTML = `
    <div class="tm-scan"></div><div class="tm-vig"></div>
    <div class="tm-win">
      <div class="tm-bar">
        <div class="tm-dots"><i class="r tm-exit-dot"></i><i class="y"></i><i class="g"></i></div>
        <span class="tm-path">— <b>${NAME}</b>@portfolio: ~/dev</span>
        <div class="tm-right">
          <button class="tm-theme">◐ theme</button>
          <button class="tm-exit">✕ exit</button>
        </div>
      </div>
      <div class="tm-body"></div>
      <div class="tm-chips"><span class="lbl">try:</span></div>
      <div class="tm-input">
        <span class="tm-prompt"><span>visitor</span><span class="at">@</span><span class="h">portfolio</span><span class="d">:~$</span></span>
        <span class="tm-mirror"></span><span class="tm-caret"></span>
        <input class="tm-hidden" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" />
        <span class="tm-hint">exit · Esc para volver al sitio</span>
      </div>
      <div class="tm-status">
        <span class="mode">NORMAL</span><span>~/portfolio.sh</span>
        <span class="sp">${siteConfig.yearsExp}y exp</span><span>·</span><span class="acc tm-acc">● online</span>
      </div>
    </div>`;
  document.body.appendChild(el);

  const body = el.querySelector<HTMLElement>(".tm-body")!;
  const hidden = el.querySelector<HTMLInputElement>(".tm-hidden")!;
  const mirror = el.querySelector<HTMLElement>(".tm-mirror")!;
  const chipsBar = el.querySelector<HTMLElement>(".tm-chips")!;

  const scroll = (): void => {
    body.scrollTop = body.scrollHeight;
  };
  const add = (html: string, cls?: string): HTMLElement => {
    const d = document.createElement("div");
    d.className = "tm-row" + (cls ? " " + cls : "");
    d.innerHTML = html;
    body.appendChild(d);
    scroll();
    return d;
  };
  const gap = (): void => {
    add("&nbsp;");
  };

  /* ---- estado de tema (verde / ámbar) ---- */
  const toggleTermTheme = (): void => {
    const n = el.getAttribute("data-tt") === "green" ? "amber" : "green";
    el.setAttribute("data-tt", n);
    try {
      localStorage.setItem(TT_KEY, n);
    } catch {
      /* sin almacenamiento */
    }
  };
  const savedTT = (() => {
    try {
      return localStorage.getItem(TT_KEY);
    } catch {
      return null;
    }
  })();
  if (savedTT) el.setAttribute("data-tt", savedTT);

  /* ---- open / close ---- */
  let isOpen = false;
  const open = (): void => {
    if (isOpen) return;
    isOpen = true;
    el.classList.remove("closing");
    el.classList.add("open");
    document.body.style.overflow = "hidden";
    doBoot();
    setTimeout(focusInput, 260);
  };
  const close = (): void => {
    if (!isOpen) return;
    isOpen = false;
    el.classList.add("closing");
    setTimeout(() => {
      el.classList.remove("open", "closing");
      document.body.style.overflow = "";
    }, 350);
  };

  /* ---- controlador expuesto a los comandos ---- */
  const ui: TerminalUI = {
    add,
    gap,
    clear: () => {
      body.innerHTML = "";
    },
    close,
    toggleTheme: toggleTermTheme,
    getTheme: () => el.getAttribute("data-tt") ?? "green",
  };

  /* ---- ejecución de comandos ---- */
  const history: string[] = [];
  let hi = 0;
  const runCmd = (raw: string): void => {
    const input = raw.trim();
    add('<span class="tm-prompt">visitor@portfolio:~$</span> ' + esc(input));
    if (!input) return;
    const parts = input.split(/\s+/);
    let c = (parts[0] ?? "").toLowerCase();
    const rest = parts.slice(1);
    const alias = aliases[c];
    if (alias) c = alias;
    const cmd = commands[c];
    if (cmd) {
      cmd(ui, rest.join(" "));
    } else {
      add(
        '<span class="tm-pink">comando no encontrado:</span> <span class="tm-muted">' +
          esc(c) +
          " — escribe help</span>",
      );
    }
    history.push(input);
    hi = history.length;
    gap();
  };

  /* ---- input ---- */
  let buffer = "";
  const renderBuf = (): void => {
    mirror.textContent = buffer;
  };
  const focusInput = (): void => {
    hidden.focus({ preventScroll: true });
  };
  el.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    if (!target.closest("a,button,.tm-chip,.tm-copy")) focusInput();
  });
  hidden.addEventListener("input", () => {
    buffer = hidden.value;
    renderBuf();
  });
  hidden.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const v = buffer;
      buffer = "";
      hidden.value = "";
      renderBuf();
      runCmd(v);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length) {
        hi = Math.max(0, hi - 1);
        buffer = history[hi] ?? "";
        hidden.value = buffer;
        renderBuf();
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (history.length) {
        hi = Math.min(history.length, hi + 1);
        buffer = history[hi] ?? "";
        hidden.value = buffer;
        renderBuf();
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const all = Object.keys(commands).concat(Object.keys(aliases));
      const m = all.filter((x) => x.startsWith(buffer.toLowerCase()));
      if (m.length === 1) {
        buffer = m[0] ?? buffer;
        hidden.value = buffer;
        renderBuf();
      } else if (m.length > 1) {
        add('<span class="tm-muted">' + m.join("   ") + "</span>");
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      ui.clear();
    }
  });

  /* ---- chips clickeables ---- */
  (
    [
      "about",
      "projects",
      "stack",
      "experience",
      "blog",
      "contact",
      "cv",
      "site",
    ] as const
  ).forEach((c) => {
    const b = document.createElement("button");
    b.className = "tm-chip";
    b.textContent = c;
    b.addEventListener("click", () => {
      focusInput();
      runCmd(c);
    });
    chipsBar.appendChild(b);
  });

  /* ---- copiar (links tm-copy del cuerpo) ---- */
  body.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const cp = target.closest<HTMLElement>(".tm-copy");
    if (!cp) return;
    e.preventDefault();
    const text = cp.dataset.copy ?? "";
    navigator.clipboard.writeText(text).catch(() => {});
    add('<span class="tm-ok">copiado: ' + esc(text) + "</span>");
  });

  el.querySelector(".tm-theme")?.addEventListener("click", toggleTermTheme);
  el.querySelector(".tm-exit")?.addEventListener("click", close);
  el.querySelector(".tm-exit-dot")?.addEventListener("click", close);

  /* ---- boot sequence ---- */
  const banner = [
    '<span class="tm-banner">╔══════════════════════════════════════════════════════╗</span>',
    '<span class="tm-banner">║   ' +
      NAME +
      "  ·  fullstack &amp; mobile developer        ║</span>",
    '<span class="tm-banner">║   ' +
      siteConfig.yearsExp +
      "y · next · node · nest · aws · postgres · mongo    ║</span>",
    '<span class="tm-banner">╚══════════════════════════════════════════════════════╝</span>',
  ];
  const bootLines = [
    '<span class="tm-muted">init dev-mode …</span>',
    '<span class="tm-ok">switching context: warm-site → terminal</span>',
    '<span class="tm-ok">modules: about, projects, stack, exp, blog, contact</span>',
  ];
  let booted = false;
  function doBoot(): void {
    if (booted) return;
    booted = true;
    let i = 0;
    const tick = (): void => {
      if (i < bootLines.length) {
        add(bootLines[i] ?? "");
        i++;
        setTimeout(tick, 200);
      } else {
        gap();
        banner.forEach((b) => add(b));
        gap();
        add(
          '<span>bienvenid@ al modo dev. soy <span class="tm-acc tm-b">' +
            NAME +
            ".</span></span>",
        );
        add(
          '<span>escribe <span class="tm-acc">help</span>, o <span class="tm-acc">exit</span> para volver al sitio.</span>',
        );
        gap();
      }
    };
    tick();
  }

  /* ---- disparadores de apertura ---- */
  document
    .querySelectorAll("[data-open-terminal]")
    .forEach((b) => b.addEventListener("click", open));

  let seq = "";
  window.addEventListener("keydown", (e) => {
    if (isOpen) return;
    const tag = ((e.target as HTMLElement)?.tagName ?? "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "`" || e.key === "~") {
      e.preventDefault();
      open();
      return;
    }
    if (/^[a-z]$/i.test(e.key)) {
      seq = (seq + e.key.toLowerCase()).slice(-3);
      if (seq === "dev") open();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setup);
} else {
  setup();
}
