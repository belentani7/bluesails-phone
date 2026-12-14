"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const input = $("#search"),
  entries = $$(".entry"),
  groups = $$(".group"),
  archive = $("details.archive");
const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem("fleet.v3." + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem("fleet.v3." + key, JSON.stringify(value));
  } catch {}
};
const make = (tag, cls, label) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (label) n.textContent = label;
  return n;
};
const icons = {
  sail: '<path d="M12 3v13H4zM15 7l5 9h-5zM3 20c3-2 6-2 9 0s6 2 9 0"/>',
  cube: '<path d="M12 3 21 8v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9"/>',
  photo:
    '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="2"/><path d="m3 17 6-5 4 4 3-3 5 5"/>',
  party: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>',
  refit:
    '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M4 13H2a10 10 0 0 0 20 0h-2M5 10h14"/>',
  tools:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
};
const categories = {
  studio: "Studio 3D",
  sail: "Catamaran",
  party: "Despedidas",
  refit: "Refit",
  editorial: "Editorial",
  tools: "Recursos",
};
const family = (name, group) =>
  group === "tools"
    ? "tools"
    : /studio|3d|hypergl/i.test(name)
      ? "studio"
      : /despedidas/i.test(name)
        ? "party"
        : /refit/i.test(name)
          ? "refit"
          : /atelier|editorial|motion|photos|max/i.test(name)
            ? "editorial"
            : "sail";
const model = entries.map((node, index) => {
  const name = node.querySelector("h3").textContent,
    link = node.querySelector(".open"),
    group = node.closest(".group"),
    category = family(name, group.classList[1]);
  return {
    node,
    index,
    name,
    link,
    id: node.dataset.versionId || link.href,
    group,
    category,
    search: normalize(node.dataset.search + " " + categories[category]),
  };
});
const versionIds = new Set(model.map(({ id }) => id));
const readVersions = (key) => {
  const saved = read(key, []);
  return Array.isArray(saved) ? saved.filter((id) => versionIds.has(id)) : [];
};
let favorites = new Set(readVersions("favorites")),
  recent = readVersions("recent"),
  category = "all",
  mode = "all",
  sort = "original",
  view = read("view", "grid") === "list" ? "list" : "grid",
  theme = read("theme", "dark") === "light" ? "light" : "dark",
  archiveBeforeFilter = null;
const controls = make("section", "controls");
controls.setAttribute("aria-label", "Organizar flota");
const tabs = make("div", "tabs");
tabs.setAttribute("role", "group");
tabs.setAttribute("aria-label", "Filtrar familia");
const filterButtons = new Map();
for (const [id, label] of [["all", "Todas"], ...Object.entries(categories)]) {
  const b = make("button", "chip", label);
  b.type = "button";
  b.addEventListener("click", () => {
    category = id;
    render();
  });
  tabs.append(b);
  filterButtons.set(id, b);
}
const actions = make("div", "control-actions");
const modeButtons = new Map();
for (const [id, label] of [
  ["all", "Explorar"],
  ["favorites", "Favoritos"],
  ["recent", "Recientes"],
]) {
  const b = make("button", "chip", label);
  b.type = "button";
  b.addEventListener("click", () => {
    mode = id;
    render();
  });
  actions.append(b);
  modeButtons.set(id, b);
}
const select = make("select", "sort");
select.setAttribute("aria-label", "Orden de versiones");
for (const [id, label] of [
  ["original", "Orden editorial"],
  ["az", "Nombre A–Z"],
  ["za", "Nombre Z–A"],
]) {
  const op = make("option", "", label);
  op.value = id;
  select.append(op);
}
select.addEventListener("change", () => {
  sort = select.value;
  render();
});
const grid = make("button", "chip");
grid.type = "button";
grid.addEventListener("click", () => {
  view = view === "grid" ? "list" : "grid";
  save("view", view);
  render();
});
const themeButton = make("button", "chip");
themeButton.type = "button";
themeButton.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  save("theme", theme);
  render();
});
actions.append(select, grid, themeButton);
controls.append(tabs, actions);
$("#apps").before(controls);
const summary = make("div", "summary");
for (const [id, label] of [
  ["total", "Versiones y recursos"],
  ["repos", "Repositorios vinculados"],
  ["favorites", "Favoritos"],
]) {
  const box = make("div", "metric");
  const value = make("strong", "metric-value");
  value.id = "metric-" + id;
  box.append(value, make("span", "metric-label", label));
  summary.append(box);
}
controls.after(summary);
const color = {
  studio: "#64cedc",
  sail: "#5bb8ad",
  party: "#dd906d",
  refit: "#b5a2ef",
  editorial: "#d9b786",
  tools: "#8cacca",
};
const iconName = {
  studio: "cube",
  sail: "sail",
  party: "party",
  refit: "refit",
  editorial: "photo",
  tools: "tools",
};
for (const m of model) {
  m.node.dataset.family = m.category;
  m.node.style.setProperty("--accent", color[m.category]);
  const symbol = m.node.querySelector(".symbol");
  symbol.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[iconName[m.category]] +
    "</svg>";
  const iconLink = make("a", "icon-link");
  iconLink.href = m.link.href;
  iconLink.target = "_blank";
  iconLink.rel = "noopener noreferrer";
  iconLink.setAttribute("aria-label", "Abrir " + m.name);
  symbol.replaceWith(iconLink);
  iconLink.append(symbol);
  const tag = make("span", "family-label", categories[m.category]);
  m.node.querySelector(".entry-text").prepend(tag);
  const star = make("button", "favorite");
  star.type = "button";
  star.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>';
  star.addEventListener("click", () => {
    favorites.has(m.id) ? favorites.delete(m.id) : favorites.add(m.id);
    save("favorites", [...favorites]);
    render();
  });
  m.star = star;
  m.node.append(star);
  const remember = () => {
    recent = [m.id, ...recent.filter((id) => id !== m.id)].slice(0, 12);
    save("recent", recent);
  };
  m.link.addEventListener("click", remember);
  iconLink.addEventListener("click", remember);
}
function render() {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.view = view;
  grid.textContent = view === "grid" ? "Vista lista" : "Vista iconos";
  themeButton.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  for (const [id, b] of filterButtons)
    b.setAttribute("aria-pressed", String(category === id));
  for (const [id, b] of modeButtons)
    b.setAttribute("aria-pressed", String(mode === id));
  const words = normalize(input.value).split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || category !== "all" || mode !== "all";
  let count = 0;
  for (const m of model) {
    const yes =
      words.every((word) => m.search.includes(word)) &&
      (category === "all" || category === m.category) &&
      (mode === "all" ||
        (mode === "favorites" ? favorites.has(m.id) : recent.includes(m.id)));
    m.node.hidden = !yes;
    if (yes) count++;
    const marked = favorites.has(m.id);
    m.star.setAttribute("aria-pressed", String(marked));
    m.star.setAttribute(
      "aria-label",
      (marked ? "Quitar de favoritos: " : "Añadir a favoritos: ") + m.name,
    );
  }
  for (const group of groups) {
    const items = model.filter((m) => m.group === group);
    items.sort((a, b) =>
      mode === "recent"
        ? recent.indexOf(a.id) - recent.indexOf(b.id)
        : sort === "az"
          ? a.name.localeCompare(b.name, "es")
          : sort === "za"
            ? b.name.localeCompare(a.name, "es")
            : a.index - b.index,
    );
    const list = group.querySelector(".entries");
    if (items.some((item, index) => list.children[index] !== item.node)) {
      list.append(...items.map((item) => item.node));
    }
    const visible = items.filter((m) => !m.node.hidden).length;
    group.hidden = !visible;
    group.querySelector("small").textContent = visible;
  }
  if (filtering) {
    if (archiveBeforeFilter === null) archiveBeforeFilter = archive.open;
    archive.open = !archive.hidden;
  } else if (archiveBeforeFilter !== null) {
    archive.open = archiveBeforeFilter;
    archiveBeforeFilter = null;
  }
  $("#count").textContent =
    count + " de " + model.length + " versiones y recursos";
  $("#empty").hidden = count !== 0;
  $("#metric-total").textContent = model.length;
  $("#metric-repos").textContent = new Set(
    $$(".source").map((a) => a.href),
  ).size;
  $("#metric-favorites").textContent = favorites.size;
}
input.addEventListener("input", render);
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    input.focus();
  }
  if (e.key === "Escape" && document.activeElement === input) {
    input.value = "";
    render();
  }
});
render();
