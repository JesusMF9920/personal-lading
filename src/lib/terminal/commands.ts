import { siteConfig } from "~/data/site";
import { projects } from "~/data/projects";
import { stack } from "~/data/stack";
import { experience } from "~/data/experience";
import { posts } from "~/data/posts";
import { esc, bar } from "~/lib/terminal/render";
import type { CommandFn, TerminalUI } from "~/lib/terminal/types";

const EMAIL = siteConfig.email;

/* Registro de comandos. Cada uno recibe el controlador `ui`. */
export const commands: Record<string, CommandFn> = {
  help(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">comandos disponibles</span>');
    const list: [string, string][] = [
      ["about / whoami", "quién soy"],
      ["projects", "trabajo seleccionado"],
      ["stack", "tecnologías"],
      ["experience", "trayectoria"],
      ["blog", "escritos"],
      ["contact", "cómo encontrarme"],
      ["cv", "descargar CV"],
      ["site", "volver al sitio visual"],
      ["theme", "verde / ámbar"],
      ["clear", "limpiar"],
      ["exit", "salir de la terminal"],
    ];
    let h = '<div class="tm-block"><div class="tm-kv">';
    list.forEach(([c, d]) => {
      h += '<div class="k tm-acc">' + c + "</div><div>" + d + "</div>";
    });
    h += "</div></div>";
    ui.add(h);
    ui.add(
      '<span class="tm-muted">↑ ↓ historial · Tab autocompleta · o clic en los chips.</span>',
    );
  },

  about(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ whoami</span>');
    ui.add(
      '<div class="tm-block"><div class="tm-kv">' +
        '<div class="k">nombre</div><div class="tm-b">' +
        esc(siteConfig.name) +
        "</div>" +
        '<div class="k">rol</div><div>' +
        esc(siteConfig.roleLong) +
        "</div>" +
        '<div class="k">exp</div><div>' +
        siteConfig.yearsExp +
        " años enviando producto end-to-end</div>" +
        '<div class="k">ubicación</div><div>' +
        esc(siteConfig.location) +
        "</div>" +
        '<div class="k">estado</div><div class="tm-acc">● disponible · freelance &amp; full-time</div>' +
        "</div></div>",
    );
    ui.add(
      'Disfruto tanto el <span class="tm-acc">pixel</span> como la <span class="tm-acc">infra</span>. Del concepto al deploy sin perder el craft.',
    );
  },

  whoami(ui: TerminalUI) {
    commands.about?.(ui);
  },

  projects(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ ls ~/projects --featured</span>');
    projects.forEach((p) => {
      const links = p.links
        .map(
          (l) =>
            '<a class="tm-link" href="' +
            l.href +
            '">[ ' +
            esc(l.label) +
            " ]</a>",
        )
        .join(" &nbsp; ");
      ui.add(
        '<div class="tm-block">' +
          '<div><span class="tm-acc tm-b">[' +
          p.id +
          "] " +
          esc(p.title) +
          '</span>  <span class="tm-muted">— ' +
          esc(p.role) +
          "</span></div>" +
          '<div style="margin:5px 0 6px">' +
          esc(p.description) +
          "</div>" +
          '<div class="tm-muted">stack: <span class="tm-acc">' +
          esc(p.tags.join(" · ")) +
          "</span></div>" +
          '<div style="margin-top:6px">' +
          links +
          "</div></div>",
      );
    });
  },

  stack(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ cat ~/.stackrc</span>');
    let h = '<div class="tm-block"><div class="tm-grid2">';
    stack.forEach((s) => {
      h +=
        '<div style="margin:2px 0"><div><span class="tm-b">' +
        esc(s.name) +
        '</span> <span class="tm-muted">· ' +
        esc(s.short) +
        '</span></div><div style="font-size:13px">' +
        bar(s.level) +
        "</div></div>";
    });
    h += "</div></div>";
    ui.add(h);
  },

  experience(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ git log --oneline ~/career</span>');
    experience.forEach((e) => {
      ui.add(
        '<div class="tm-block"><div><span class="tm-warn">●</span> <span class="tm-muted">' +
          esc(e.period) +
          '</span></div><div class="tm-b" style="margin:3px 0">' +
          esc(e.title) +
          ' <span class="tm-muted">@ ' +
          esc(e.company) +
          "</span></div><div>" +
          esc(e.description) +
          "</div></div>",
      );
    });
  },

  blog(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ ls ~/blog -lt</span>');
    let h = '<div class="tm-block"><div class="tm-kv">';
    posts.forEach((p) => {
      h +=
        '<div class="k">' +
        esc(p.date) +
        ' <span class="tm-pink">' +
        esc(p.category) +
        '</span></div><div><a class="tm-link" href="' +
        p.href +
        '">' +
        esc(p.title) +
        "</a></div>";
    });
    h += "</div></div>";
    ui.add(h);
  },

  contact(ui: TerminalUI) {
    ui.add('<span class="tm-acc tm-b">$ ./contact.sh</span>');
    let h =
      '<div class="tm-block"><div class="tm-kv">' +
      '<div class="k">email</div><div><a class="tm-link tm-copy" data-copy="' +
      EMAIL +
      '" href="#">' +
      EMAIL +
      '</a> <span class="tm-muted">(clic = copiar)</span></div>';
    siteConfig.socials.forEach((s) => {
      h +=
        '<div class="k">' +
        s.key +
        '</div><div><a class="tm-link" href="' +
        s.href +
        '">' +
        esc(s.handle) +
        " ↗</a></div>";
    });
    h += "</div></div>";
    ui.add(h);
    ui.add(
      '<span class="tm-acc">¿Construimos algo juntos?</span> <span class="tm-muted">respondo rápido.</span>',
    );
  },

  cv(ui: TerminalUI) {
    ui.add('<span class="tm-muted">› descargando cv.pdf</span>');
    let p = 0;
    const line = ui.add('<span class="tm-muted">' + bar(0) + "</span>");
    const iv = setInterval(() => {
      p += Math.random() * 24;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
      }
      line.innerHTML =
        '<span class="tm-muted">' + bar(Math.round(p)) + "</span>";
      if (p === 100) {
        ui.add(
          '<span class="tm-ok">cv.pdf listo. <a class="tm-link" href="' +
            siteConfig.cvUrl +
            '" download>[ descargar ↓ ]</a> <span class="tm-muted">(enlaza tu PDF real)</span></span>',
        );
      }
    }, 130);
  },

  resume(ui: TerminalUI) {
    commands.cv?.(ui);
  },

  theme(ui: TerminalUI) {
    ui.toggleTheme();
    ui.add(
      '<span class="tm-muted">› tema → <span class="tm-acc">' +
        ui.getTheme() +
        "</span></span>",
    );
  },

  clear(ui: TerminalUI) {
    ui.clear();
  },

  site(ui: TerminalUI) {
    ui.add('<span class="tm-muted">› volviendo al sitio…</span>');
    setTimeout(() => ui.close(), 250);
  },

  exit(ui: TerminalUI) {
    commands.site?.(ui);
  },

  sudo(ui: TerminalUI) {
    ui.add(
      '<span class="tm-pink">visitor no está en sudoers. Este incidente será reportado. ;)</span>',
    );
  },

  ls(ui: TerminalUI) {
    commands.projects?.(ui);
  },

  neofetch(ui: TerminalUI) {
    commands.about?.(ui);
  },
};

/* Alias → comando canónico. */
export const aliases: Record<string, string> = {
  "?": "help",
  quit: "exit",
  ":q": "exit",
  man: "help",
};
