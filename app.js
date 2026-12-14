// BlueSails Fleet OS — lanzador móvil.
// Cada ficha es un repositorio: el icono abre su web en Vercel
// y el enlace «GitHub» abre el código fuente.
'use strict';

var SVG = {
  sail: '<path d="M12 3v13H5z"/><path d="M15 6l5 10h-5z"/><path d="M3 21c3-2 6-2 9 0s6 2 9 0"/>',
  cube: '<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M12 11L4 6.5M12 11l8-4.5M12 11v9"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1L7.3 14 2.5 9.4l6.6-.9z"/>',
  anchor: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 12H2c0 5 4 9 10 9s10-4 10-9h-3M5 12l2-3M19 12l-2-3"/>',
  heart: '<path d="M12 20.5S3.5 15.5 3.5 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.8c0 5.7-8.5 10.7-8.5 10.7z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'
};

var APPS = [
  { name: 'Catamaran Costa Brava',       repo: 'catamaran-costa-brava',  icon: 'sail',    color: '#199b97', web: 'https://catamaran-costa-brava-5rahq0juv-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'BlueSail 3D',                 repo: 'bluesail3d',             icon: 'cube',    color: '#1474ac', web: 'https://bluesail3d-7ct9ye0rj-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'BlueSail Costa Brava',        repo: 'bluesail-costa-brava',   icon: 'compass', color: '#147bbf', web: 'https://bluesail-costa-brava-c2kzo99aa-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Despedidas Costa Brava',      repo: 'despedidas-costa-brava', icon: 'heart',   color: '#c36550', web: 'https://despedidas-costa-brava-mf4r5fpmg-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Refit Catamaran',             repo: 'costa-brava-refit',      icon: 'anchor',  color: '#8866c2', web: 'https://costa-brava-refit-catamaran-20pg66b5y.vercel.app' },
  { name: 'Refit Despedidas',            repo: 'costa-brava-refit',      icon: 'star',    color: '#ad567e', web: 'https://costa-brava-refit-despedidas-jd57ezpbj.vercel.app' },
  { name: 'BlueSail 3D Studio',          repo: 'bluesail3d-studio',      icon: 'layers',  color: '#168ca9', web: 'https://bluesail3d-studio-547dnkczv-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Costa Brava Icons',           repo: 'costa-brava-icons',      icon: 'grid',    color: '#397e93', web: 'https://icons-6a9x5su5q-belentani7pedro-6758s-projects.vercel.app' }
];

var root = document.querySelector('#apps');
var empty = document.querySelector('#empty');

function el(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function checkStatus(dot, url) {
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, 6000);
  fetch(url, { mode: 'no-cors', signal: ctrl.signal })
    .then(function () { dot.classList.add('ok'); dot.title = 'En producción'; })
    .catch(function () { dot.classList.add('down'); dot.title = 'Sin respuesta'; })
    .finally(function () { clearTimeout(timer); });
}

function render(query) {
  var q = (query || '').trim().toLowerCase();
  root.replaceChildren();
  var shown = 0;
  APPS.forEach(function (app) {
    var haystack = (app.name + ' ' + app.repo).toLowerCase();
    if (q && haystack.indexOf(q) === -1) return;
    shown++;

    var tile = el('article', 'app');

    var main = el('a', 'app-main');
    main.href = app.web;
    main.target = '_blank';
    main.rel = 'noopener noreferrer';
    main.setAttribute('aria-label', app.name + ' — abrir web');

    var glyph = el('span', 'glyph');
    glyph.style.setProperty('--c', app.color);
    glyph.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SVG[app.icon] + '</svg>';
    var dot = el('span', 'dot');
    dot.title = 'Comprobando…';
    glyph.appendChild(dot);
    checkStatus(dot, app.web);

    main.append(glyph, el('span', null, app.name));

    var source = el('a', 'source', 'GitHub');
    source.href = 'https://github.com/belentani7/' + app.repo;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.setAttribute('aria-label', app.name + ' — repositorio en GitHub');

    tile.append(main, source);
    root.append(tile);
  });
  empty.hidden = shown !== 0;
}

document.querySelector('#search').addEventListener('input', function (e) {
  render(e.target.value);
});
render('');

// Otras versiones publicadas (despliegues alternativos, no repositorios).
var VARIANTS = [
  { name: 'Catamaran Two', url: 'https://catamaran-two.vercel.app/' },
  { name: 'Second Editorial', url: 'https://catamaran-second-editorial.vercel.app/' },
  { name: 'Main Motion', url: 'https://catamaran-main-motion.vercel.app/' },
  { name: 'Despedidas Lloret V3', url: 'https://despedidas-lloret-v3.vercel.app/' },
  { name: 'HyperGL 2027', url: 'https://catamaran-hypergl-2027.vercel.app/' }
];

var variantsSection = el('section', 'variants');
variantsSection.setAttribute('aria-label', 'Otras versiones publicadas');
variantsSection.append(el('h2', null, 'Otras versiones publicadas'));
VARIANTS.forEach(function (v) {
  var a = el('a', null, v.name);
  a.href = v.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  variantsSection.append(a);
});
root.after(variantsSection);