// Downloads that follow the latest release, the system picker, copy buttons
// and the suggestion box. The page works without it, with version 1.5.7.
const REPO = "santi1303ss/Terronia";
let version = "1.7.0";

const files = (v) => ({
  exe: `Terronia_${v}_x64-setup.exe`,
  msi: `Terronia_${v}_x64_es-ES.msi`,
  zip: "terronia-web-windows-x64.zip",
  deb: `Terronia_${v}_amd64.deb`,
  rpm: `Terronia-${v}-1.x86_64.rpm`,
  appimage: `Terronia_${v}_amd64.AppImage`,
  tar: "terronia-web-linux-x64.tar.gz",
});

function render() {
  const f = files(version);
  const url = (name) => `https://github.com/${REPO}/releases/download/v${version}/${name}`;
  document.querySelectorAll("[data-file]").forEach((el) => {
    const name = f[el.dataset.file];
    if (el.tagName === "A") el.href = url(name);
    else el.textContent = name;
  });
  document.querySelectorAll("[data-cmd]").forEach((el) => {
    el.firstChild.textContent = el.dataset.cmd.replace(/\{(\w+)\}/g, (_, k) => f[k]);
  });
  document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = version));
}

// One group of tabs: buttons with aria-controls, panels by id.
function tabs(group, onPick) {
  const buttons = [...group.querySelectorAll("button[role=tab]")];
  const pick = (b) => {
    buttons.forEach((x) => {
      const on = x === b;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    onPick?.(b);
  };
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => pick(b));
    b.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = buttons[(i + step + buttons.length) % buttons.length];
      next.focus();
      pick(next);
    });
  });
  return pick;
}

// Linux has several files, so its buttons go to the download page.
const linux = /Linux|X11/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent);
if (linux) {
  document.querySelectorAll("[data-os-label]").forEach((el) => (el.textContent = "Linux"));
  document.querySelectorAll("[data-os-link]").forEach((el) => { el.removeAttribute("data-file"); el.href = "descargar.html"; });
}

const systemTabs = document.querySelector("#systems");
if (systemTabs) {
  const pickSystem = tabs(systemTabs);
  document.querySelectorAll(".distros").forEach((g) => tabs(g));
  if (linux || location.hash === "#linux") pickSystem(document.getElementById("tab-linux"));
}

document.querySelectorAll(".term").forEach((term) => {
  const button = document.createElement("button");
  button.className = "copy-btn";
  button.type = "button";
  button.textContent = "Copiar";
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(term.firstChild.textContent.trim());
    button.textContent = "Copiado";
    setTimeout(() => (button.textContent = "Copiar"), 1600);
  });
  term.append(button);
});

// The suggestion box opens a new post in the forum, already written.
const box = document.getElementById("suggest");
box?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(box);
  const params = new URLSearchParams({
    category: data.get("kind"),
    title: data.get("title"),
    body: data.get("body"),
  });
  window.open(`https://github.com/${REPO}/discussions/new?${params}`, "_blank", "noopener");
});

render();
fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then((r) => (r.ok ? r.json() : null))
  .then((release) => {
    const tag = release?.tag_name?.replace(/^v/, "");
    if (tag && tag !== version) { version = tag; render(); }
  })
  .catch(() => {});

// Guide and features: one topic at a time.
document.querySelectorAll(".explore .tabs").forEach((g) => tabs(g)(g.querySelector("button")));

// Features page: the chosen side swallows the screen, then its details come in.
const split = document.querySelector(".split");
if (split) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;
  const show = (animate) => {
    const key = ["servidor", "launcher"].find((k) => location.hash === `#${k}`);
    const wasSplit = !split.hidden;
    clearTimeout(timer);
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("on"));
    split.classList.toggle("open", !!key);
    split.querySelectorAll(".half").forEach((a) => {
      a.classList.toggle("win", a.dataset.open === key);
      a.classList.toggle("lose", !!key && a.dataset.open !== key);
    });
    const done = () => {
      split.hidden = !!key;
      if (key) document.getElementById(key).classList.add("on");
      scrollTo({ top: 0, behavior: "instant" });
    };
    if (key && wasSplit && animate && !still) timer = setTimeout(done, 800);
    else done();
  };
  document.documentElement.classList.add("js");
  addEventListener("hashchange", () => show(true));
  document.querySelectorAll("[data-back]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      history.pushState(null, "", location.pathname);
      show(false);
    }),
  );
  addEventListener("popstate", () => show(false));
  show(false);
}

// Blocks rise into place as they reach the screen.
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${i * 70}ms`;
      e.target.classList.add("in");
      seen.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".halves li, .features > div, .steps li, .gallery figure, .release, .faq details, .links a").forEach((el) => {
    if (el.closest(".view")) return;
    el.classList.add("rise");
    seen.observe(el);
  });
}

// Arriving from a Linux button: the download page shows Linux only.
if (systemTabs && location.hash === "#linux") {
  systemTabs.hidden = true;
  document.getElementById("d-title").textContent = "Descargar para Linux";
  document.querySelector("#descargar .lede").textContent = "Elige tu distro y te mostramos el archivo justo.";
}

// Older releases come in four at a time.
const older = document.querySelector(".versions .older");
if (older) {
  const rows = [...older.querySelectorAll(".past")];
  const more = document.createElement("button");
  more.type = "button";
  more.className = "btn ghost load";
  more.textContent = "Ver 4 más";
  let shown = 0;
  const next = () => {
    shown += 4;
    rows.forEach((r, i) => (r.hidden = i >= shown));
    more.hidden = shown >= rows.length;
  };
  more.addEventListener("click", next);
  older.querySelector(".list").append(more);
  next();
}

// Feature details appear as you scroll, both down and up.
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      // Remember which side it left from, so it comes back from there.
      if (!e.isIntersecting) e.target.classList.toggle("above", e.boundingClientRect.top < 0);
      e.target.classList.toggle("in", e.isIntersecting);
    });
  }, { rootMargin: "-6% 0px" });
  document.querySelectorAll(".view .row, .view .features > div, .view .end").forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
  });
}

// Small screens: tap a capture to see it big and drag across it.
const small = matchMedia("(max-width: 979px)");
document.addEventListener("click", (e) => {
  const img = e.target.closest(".row img, .stage img, .home .shot img");
  if (!img || !small.matches) return;
  const box = document.createElement("dialog");
  box.className = "zoom";
  box.innerHTML = '<button type="button">Cerrar</button><div></div>';
  const big = img.cloneNode();
  big.removeAttribute("loading");
  box.lastChild.append(big);
  box.firstChild.addEventListener("click", () => box.close());
  box.addEventListener("close", () => box.remove());
  document.body.append(box);
  box.showModal();
});
