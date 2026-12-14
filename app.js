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
  { name: 'Catamarán',  icon: 'sail',    color: '#199b97', web: 'https://catamaran-costa-brava-5rahq0juv-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'BlueSail 3D',             icon: 'cube',    color: '#1474ac', web: 'https://bluesail3d-7ct9ye0rj-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'BlueSail',   icon: 'compass', color: '#147bbf', web: 'https://bluesail-costa-brava-c2kzo99aa-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Despedidas', icon: 'heart',   color: '#c36550', web: 'https://despedidas-costa-brava-mf4r5fpmg-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Catamarán Refit',      icon: 'anchor',  color: '#8866c2', web: 'https://costa-brava-refit-catamaran-20pg66b5y.vercel.app' },
  { name: 'Despedidas Refit',      icon: 'star',    color: '#ad567e', web: 'https://costa-brava-refit-despedidas-jd57ezpbj.vercel.app' },
  { name: 'Studio 3D',      icon: 'layers',  color: '#168ca9', web: 'https://bluesail3d-studio-547dnkczv-belentani7pedro-6758s-projects.vercel.app' },
  { name: 'Icons',      icon: 'grid',    color: '#397e93', web: 'https://icons-6a9x5su5q-belentani7pedro-6758s-projects.vercel.app' }
];


const root = document.querySelector('#apps');
for (const app of APPS) {
  const link = document.createElement('a');
  link.className = 'app';
  link.href = app.web;
  const icon = document.createElement('span');
  icon.className = 'glyph';
  icon.style.setProperty('--c', app.color);
  icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + SVG[app.icon] + '</svg>';
  const label = document.createElement('span');
  label.className = 'name';
  label.textContent = app.name;
  link.append(icon, label);
  root.append(link);
}
