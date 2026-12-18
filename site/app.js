// Downloads that follow the latest release, the system picker, copy buttons
// and the suggestion box. The page works without it, with version 0.3.0.
const REPO = "santi1303ss/MineServer";
let version = "0.3.0";

const files = (v) => ({
  exe: `MineServer_${v}_x64-setup.exe`,
  msi: `MineServer_${v}_x64_es-ES.msi`,
  zip: "mineserver-web-windows-x64.zip",
  deb: `MineServer_${v}_amd64.deb`,
  rpm: `MineServer-${v}-1.x86_64.rpm`,
  appimage: `MineServer_${v}_amd64.AppImage`,
  tar: "mineserver-web-linux-x64.tar.gz",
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

const systemTabs = document.querySelector("#systems");
if (systemTabs) {
  const pickSystem = tabs(systemTabs);
  document.querySelectorAll(".distros").forEach((g) => tabs(g));
  const linux = /Linux|X11/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent);
  if (linux) pickSystem(document.getElementById("tab-linux"));
  document.querySelectorAll("[data-os-label]").forEach((el) => (el.textContent = linux ? "Linux" : "Windows"));
  document.querySelectorAll("[data-os-link]").forEach((el) => {
    if (linux) { el.removeAttribute("data-file"); el.href = "#descargar"; }
  });
  // Open a system from another button, such as the Linux link in the hero.
  document.querySelectorAll("[data-show]").forEach((a) =>
    a.addEventListener("click", () => pickSystem(document.getElementById(a.dataset.show))),
  );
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
