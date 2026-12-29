'use strict';

const icons = {
  home: '<path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/>',
  game: '<path d="M7 7h10c3 0 4 3 5 8s-2 5-4 3l-3-3H9l-3 3c-2 2-5 2-4-3s2-8 5-8Z"/><path d="M7 9v5m-2.5-2.5h5m6.5-1h.01m2.5 2h.01"/>',
  tool: '<path d="M14 7a5 5 0 0 1 6-5l-3 3 2 2 3-3a5 5 0 0 1-6 6L7 21a2 2 0 0 1-3-3l10-11Z"/>',
  book: '<path d="M12 6v15m0-15C9 3 5 3 2 4v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  search: '<circle cx="10.7" cy="10.7" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  filter: '<path d="M3 6h18M6 12h12m-9 6h6"/><circle cx="7" cy="6" r="1"/><circle cx="15" cy="12" r="1"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  grid: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/>',
  list: '<path d="M8 5h12M8 12h12M8 19h12M4 5h.01M4 12h.01M4 19h.01"/>',
  sort: '<path d="M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4"/>',
  gauge: '<path d="M3 17a9 9 0 1 1 18 0M12 15l4-5M5 17h14"/>',
  console: '<rect x="2" y="5" width="20" height="14" rx="3"/><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M5 11v2m14-2h.01m0 3h.01"/>',
  engine: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  tag: '<path d="M20 4h-8L3 13l8 8 9-9V4Zm-4 4h.01"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  flask: '<path d="M9 3h6m-5 0v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 14h10"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>'
};

const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const normalized = value => String(value).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const el = id => document.getElementById(id);
for (const project of PROYECTOS) {
  Object.assign(project, window.GAMEPLAY?.[project.id] || {generos: [], capturas: []});
}
const groups = [
  { key: 'generos', title: 'Por género', icon: 'game', defaults: [] },
  { key: 'origen', title: 'Plataforma de origen', icon: 'layers', defaults: ['Android', 'Switch', 'PC', 'PS2', 'Xbox'] },
  { key: 'consolas', title: 'Por consola', icon: 'console', defaults: ['R36S', 'R36 Max'] },
  { key: 'motor', title: 'Por motor', icon: 'engine', defaults: ['Unity', 'GameMaker', 'Godot', 'Otros'] },
  { key: 'estado', title: 'Estado', icon: 'layers', defaults: ['Jugable', 'Disponible', 'En pruebas', 'En desarrollo'] }
];
const states = {
  'Jugable': { style: 'available', icon: 'check' },
  'Disponible': { style: 'available', icon: 'check' },
  'En pruebas': { style: 'testing', icon: 'flask' },
  'Próximamente': { style: 'upcoming', icon: 'clock' },
  'En desarrollo': { style: 'dev', icon: 'tool' }
};
const pages = {
  tutoriales: {
    title: 'Tutoriales',
    html: '<p>Antes de instalar un port, abre su ficha y revisa las consolas compatibles.</p><ol><li>Descarga el archivo desde la ficha y lee las instrucciones del proyecto.</li><li>Comprueba si requiere archivos de una copia del juego o una versión concreta del sistema.</li><li>Copia tus originales y partidas fuera de la microSD. Algunos preparadores eliminan las copias utilizadas de gamedata al validar la instalación.</li><li>Extrae el ZIP en ports/ y deja el lanzador .sh junto a la carpeta del juego. Sigue las instrucciones de la ficha para preparar los datos y abre el juego desde Ports.</li></ol><a class="button" href="#ports">Ver catálogo ' + icon('arrow') + '</a>'
  },
  info: {
    title: 'Acerca de Ports by Dani',
    html: '<p>Catálogo de Dani para portátiles Linux ARM. La compatibilidad con DavOS, dArkOS y ArkOSClone depende del modelo, el kernel y el controlador gráfico.</p><p>Consulta cada ficha para conocer los requisitos, los controles y el rendimiento del port.</p><a class="button" href="#inicio">Volver al inicio ' + icon('arrow') + '</a>'
  }
};

let section = 'inicio';

function projectUrl(value) {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) {
    try { return new URL(value).href; } catch { return ''; }
  }
  return /^(?:\.\/)?(?:assets|descargas)\/[a-z0-9_.%/ -]+$/i.test(value) && !value.includes('..') ? value : '';
}

function tags(project) {
  const state = states[project.estado] || {style: 'dev', icon: 'info'};
  const fps = project.fps;
  const hasRange = fps && Number.isFinite(fps.min) && Number.isFinite(fps.max);
  const fpsLabel = hasRange ? fps.min + '–' + fps.max + ' FPS' : fps ? (fps.estimado ? '≈ ' : '') + fps.promedio.toLocaleString('es-PE') + (fps.estable ? ' FPS estables' : ' FPS') : '';
  const fpsContext = fps && fps.estable ? 'Rendimiento estable reportado por Dani' : hasRange ? 'Rango según la zona del juego' : fps && fps.estimado ? 'Promedio estimado' : 'FPS reportados';
  const systems = [['dArkOS','Clone'],['ArkOS','Clone'],['dArkOS','RE'],['dArkOS','EN'],['DavOS','']];
  const label = project.estado === 'Próximamente' ? 'Sistemas previstos' : 'Sistemas compatibles';
  const tiles = systems.map(([name,edition]) => '<span class="system-tile" title="' + name + edition + '"><b>' + name + '</b>' + (edition ? '<span>' + edition + '</span>' : '') + '</span>').join('');
  return {
    origin: '<span class="origin origin-' + escape(project.origen.toLowerCase()) + '" title="Plataforma de origen"><span class="sr">Origen · </span>' + escape(project.origen) + '</span>',
    console: project.consolas.length ? '<span class="tag">' + icon('console') + escape(project.consolas.join(' / ')) + '</span>' : '',
    systems: '<div class="systems" role="group" aria-label="' + label + '">' + tiles + '</div>',
    engine: project.motor ? '<span class="tag engine">' + icon('engine') + escape(project.motor) + '</span>' : '',
    fps: !fps ? '' : '<span class="tag fps" title="' + escape(fpsContext) + '">' +
      icon('gauge') + escape(fpsLabel) + '</span>',
    status: project.estado ? '<span class="status ' + state.style + '">' + icon(state.icon) + escape(project.estado) + '</span>' : '',
    version: project.version ? '<span class="version">' + icon('tag') + escape(project.version) + '</span>' : ''
  };
}

function coverUrl(project) {
  return projectUrl(project.imagen);
}

function card(project, index) {
  const badges = tags(project);
  const image = project.capturas[0]?.[0] || coverUrl(project);
  const open = ' data-project="' + escape(project.id) + '"';
  const sample = project.ejemplo ? '<span class="sample">EJEMPLO</span>' : project.lanzamiento ? '<span class="sample release-badge">NUEVO</span>' : '';
  const summary = project.resumen ? '<p class="card-summary">' + escape(project.resumen) + '</p>' : '';
  return '<article class="card" data-index="' + index + '" data-color="' + escape(project.color) + '">' +
    '<div class="cover' + (project.estado === 'Próximamente' ? ' upcoming' : '') + '">' +
      sample + (image ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + escape(image) + '" alt="">' : icon(project.estado === 'Próximamente' ? 'clock' : 'game')) + '</div>' +
    '<div class="card-body"><h3><button type="button"' + open + '>' + escape(project.titulo) + '</button></h3>' +
    '<p class="genres">' + escape(project.generos.join(' · ')) + '</p>' + summary + '<div class="tags">' + badges.origin + badges.console + badges.engine + badges.fps + badges.systems + '</div>' +
    '<div class="card-meta">' + badges.version + badges.status +
    '<button type="button" class="card-cta" aria-label="Ver ficha de ' + escape(project.titulo) + '"' + open + '>' + icon('arrow') + '</button></div></div></article>';
}

function makeFilters() {
  const upcoming = section === 'proximamente';
  const filterProjects = PROYECTOS.filter(project => (project.estado === 'Próximamente') === upcoming);
  el('filters').innerHTML = groups.map(group => {
    const defaults = group.defaults.filter(v => filterProjects.some(p => [p[group.key]].flat().includes(v)));
    const values = new Set([...defaults, ...filterProjects.flatMap(project => project[group.key] || [])]);
    if (upcoming && group.key === 'motor' && !filterProjects.some(project => project.motor)) return '';
    return '<details open class="filter-group"><summary><span data-icon="' + group.icon + '"></span>' +
      group.title + '<span class="chevron" data-icon="chevron"></span></summary><div class="filter-options">' +
      [...values].sort(group.key === 'generos' ? (a,b) => a.localeCompare(b,'es') : () => 0).map(value => '<label><input type="checkbox" name="' + group.key + '" value="' +
        escape(value) + '">' + escape(value) + '</label>').join('') + '</div></details>';
  }).join('');
  el('filters').querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));
}

function renderCatalog() {
  const selections = new FormData(el('filters'));
  const query = normalized(el('search').value).trim().split(/\s+/).filter(Boolean);
  const upcoming = section === 'proximamente';
  const categoryProjects = PROYECTOS.filter(project =>
    (project.estado === 'Próximamente') === upcoming &&
    (section !== 'lanzamientos' || project.lanzamiento)
  );
  const results = categoryProjects.filter(project => {
    const haystack = normalized([project.titulo, ...project.generos, project.origen, project.resumen, project.descripcion, project.motor, project.estado, ...project.consolas].join(' '));
    return query.every(word => haystack.includes(word)) && groups.every(group => {
      const selected = selections.getAll(group.key);
      const values = [project[group.key]].flat();
      return selected.length === 0 || selected.some(value => values.includes(value));
    });
  });

  results.sort((a, b) => {
    switch (el('sort').value) {
      case 'name': return a.titulo.localeCompare(b.titulo, 'es');
      case 'status': {
        const order = groups.find(group => group.key === 'estado').defaults;
        const rank = state => order.includes(state) ? order.indexOf(state) : order.length;
        return rank(a.estado) - rank(b.estado) || b.fecha.localeCompare(a.fecha);
      }
      default: return b.fecha.localeCompare(a.fecha);
    }
  });

  el('catalog-title').textContent = section === 'inicio' ? 'Catálogo' : section === 'lanzamientos' ? 'Novedades' : upcoming ? 'Próximamente' : 'Todos los ports';
  el('catalog-intro').hidden = false;
  el('catalog-intro').textContent = upcoming ? 'Ports de Xbox · Los recuadros indican los sistemas previstos.' : 'Según Dani, en la mayoría de los juegos con cifras de FPS el rendimiento se mantuvo estable de principio a fin. El símbolo ≈ indica un promedio estimado.';
  el('catalog-intro').textContent += ' Las capturas son de referencia y pueden variar en la consola.';
  el('result-count').textContent = results.length + (results.length === 1 ? ' port' : ' ports') +
    (results.length && results.every(project => project.ejemplo) ? ' · Muestra' : '');
  el('cards').innerHTML = results.map(card).join('');
  for (const image of el('cards').querySelectorAll('.cover img')) {
    const project = results[image.closest('.card').dataset.index];
    const sources = [...project.capturas.slice(1).map(pair => pair[0]), coverUrl(project)];
    const retry = () => {
      const next = sources.shift();
      if (next && next !== image.src) image.src = next;
      else image.remove();
    };
    image.addEventListener('error', retry);
    const fitCover = () => {
      const ratio = image.naturalWidth / image.naturalHeight;
      if (ratio > 1.92 || ratio < 1.55) {
        const frame = image.parentElement;
        frame.classList.add('fit');
        frame.style.setProperty('--art', 'url("' + image.src + '")');
      }
    };
    if (image.complete && image.naturalWidth) fitCover();
    else if (image.complete) { retry(); image.addEventListener("load", fitCover, {once:true}); }
    else image.addEventListener('load', fitCover, {once:true});
  }
  el('empty').hidden = results.length !== 0;
  const emptyCategory = categoryProjects.length === 0;
  el('empty-title').textContent = emptyCategory ? 'Aún no hay proyectos aquí' : 'No hay coincidencias';
  el('empty-description').textContent = emptyCategory ? 'Las fichas aparecerán cuando se añadan al catálogo.' : 'Prueba con otro término o limpia los filtros.';
  el('empty-action').hidden = emptyCategory;
}

function renderPage() {
  section = location.hash.slice(1);
  if (section === 'adaptadores') section = 'ports';
  if (!['inicio', 'ports', 'lanzamientos', 'proximamente', 'tutoriales', 'actualizaciones', 'info'].includes(section)) section = 'inicio';
  document.querySelector('.hero').hidden=section!=='inicio';
  window.scrollTo(0,0);
  makeFilters();
  el('search').value = '';
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === section) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const showUpdates = section === 'actualizaciones';
  const page = pages[section];
  el('page').hidden = !page && !showUpdates;
  el('catalogo').hidden = !el('page').hidden;
  if (showUpdates) {
    el('page-title').textContent = 'Actualizaciones';
    const updates = PROYECTOS.filter(project => !project.ejemplo && project.fecha)
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
    el('page-body').innerHTML = updates.length
      ? '<ul>' + updates.map(project => '<li><time datetime="' + escape(project.fecha) + '">' +
        escape(project.fecha) + '</time> · ' + escape(project.titulo) + ' ' + escape(project.version ? project.version : '') + '</li>').join('') + '</ul>'
      : '<p>Las versiones de los proyectos publicados se mostrarán aquí.</p>';
  } else if (page) {
    el('page-title').textContent = page.title;
    el('page-body').innerHTML = page.html;
  } else {
    renderCatalog();
  }
}

function resetFilters() {
  el('filters').reset();
  el('search').value = '';
  renderCatalog();
}

function detail(project) {
  const gallery = el('gallery');
  const controls = el('gallery-controls');
  const source = el('shot-source');
  const switchPort = project.origen === 'Switch';
  const isNintendoStore = url => switchPort && /^https?:\/\/(?:[\w-]+\.)*nintendo\.com\//i.test(url);
  const shots = [...project.capturas, [coverUrl(project), project.fuenteImagen]];
  const failed = new Set();
  function show(index) {
    const [url, origin] = shots[index];
    const cover = index === project.capturas.length;
    const img = new Image();
    img.id = 'detail-image';
    img.referrerPolicy = 'no-referrer';
    img.alt = (cover ? 'Portada de ' : 'Gameplay de ') + project.titulo;
    el('detail-image').replaceWith(img);
    const link = isNintendoStore(origin) ? '' : projectUrl(origin);
    source.hidden = !link;
    if (link) source.href = link;
    else source.removeAttribute('href');
    source.textContent = cover ? 'Fuente de la portada ↗' : 'Fuente de la captura ↗';
    el('shot-note').textContent = cover ? 'Portada' : 'Gameplay de referencia · Puede variar en R36S y Max';
    [...controls.children].forEach((btn,i) => btn.setAttribute('aria-pressed', String(i === index)));
    img.onerror = () => {
      if (!img.isConnected) return;
      failed.add(index);
      controls.children[index].disabled = true;
      const next = shots.findIndex((_,i) => !failed.has(i));
      if (next >= 0) show(next);
      else gallery.hidden = true;
    };
    img.src = url;
  }
  controls.replaceChildren();
  shots.forEach((_,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = i === project.capturas.length ? 'Portada' : 'Captura ' + (i+1);
    button.onclick = () => show(i);
    controls.append(button);
  });
  gallery.hidden = false;
  show(0);
  el('detail-title').textContent = project.tituloDetalle || project.titulo;
  el('detail-type').textContent = (project.generos.join(' · ') || 'PORT') + (project.ejemplo ? ' / FICHA DE EJEMPLO' : '');
  el('detail-tags').innerHTML = Object.values(tags(project)).join('');
  el('detail-description').textContent = project.descripcion;
  const guide = el('detail-guide');
  guide.hidden = !project.detalles?.length && !project.nota;
  guide.innerHTML = (project.detalles ?? []).map(({titulo, puntos, numerado}) => {
    const list = numerado ? 'ol' : 'ul';
    return '<section><h3>' + escape(titulo) + '</h3><' + list + '>' +
      puntos.map(point => '<li>' + escape(point) + '</li>').join('') +
      '</' + list + '></section>';
  }).join('') + (project.nota ? '<p class="detail-note">' + escape(project.nota) + '</p>' : '');
  const credit = el('detail-credit');
  credit.hidden = !project.creditoImagen;
  credit.textContent = project.creditoImagen ? 'Portada · ' + project.creditoImagen : '';
  if (!isNintendoStore(project.fuenteImagen) && project.fuenteImagen && /^https:\/\//.test(project.fuenteImagen)) {
    const source = document.createElement('a');
    source.href = project.fuenteImagen;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = 'Fuente de la imagen ↗';
    credit.append(' · ', source);
  }
  const download = projectUrl(project.descarga);
  const release = projectUrl(project.release);
  const repo = projectUrl(project.repositorio);
  const storeUrl = switchPort ? '' : projectUrl(project.tienda);
  el('detail-actions').innerHTML =
    (download ? '<a class="button" href="' + escape(download) + '">' + icon('download') + 'Descargar port' + '</a>' : '') +
    (release ? '<a class="button secondary" href="' + escape(release) + '">Ver release ' + icon('arrow') + '</a>' : '') +
    (repo ? '<a class="button secondary" href="' + escape(repo) + '">Ver repositorio ' + icon('arrow') + '</a>' : '') +
    (storeUrl ? '<a class="button secondary" href="' + escape(storeUrl) + '">' + (project.fangame ? 'Descargar fangame' : 'Tienda · ' + escape(project.nombreTienda)) + '</a>' : '') +
    (!download && !repo ? '<p>' + (project.ejemplo ? 'Esta ficha de ejemplo no tiene descarga.' : 'Los enlaces de este proyecto aún están pendientes.') + '</p>' : '');
  el('details').showModal();
  el('details').scrollTop = 0;
}

document.querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));
renderPage();
window.addEventListener('hashchange', renderPage);
el('search').addEventListener('input', renderCatalog);
el('filters').addEventListener('change', renderCatalog);
el('filters').addEventListener('submit', event => event.preventDefault());
el('sort').addEventListener('change', renderCatalog);
el('reset').addEventListener('click', resetFilters);
el('empty-action').addEventListener('click', () => {
  resetFilters();
  el('search').focus();
});
el('cards').addEventListener('click', event => {
  const button = event.target.closest('[data-project]') || event.target.closest('.card')?.querySelector('[data-project]');
  if (button) detail(PROYECTOS.find(project => project.id === button.dataset.project));
});
el('details').addEventListener('click', event => {
  if (event.target === el('details')) el('details').close();
});
for (const button of document.querySelectorAll('[data-view]')) {
  button.addEventListener('click', () => {
    for (const option of document.querySelectorAll('[data-view]')) option.setAttribute('aria-pressed', option === button);
    el('cards').classList.toggle('list', button.dataset.view === 'list');
  });
}

function setFiltersOpen(open) {
  el('filter-toggle').setAttribute('aria-expanded', open);
  el('filter-body').hidden = !open;
}
const mobile = window.matchMedia('(max-width: 850px)');
setFiltersOpen(!mobile.matches);
mobile.addEventListener('change', event => setFiltersOpen(!event.matches));
el('filter-toggle').addEventListener('click', () => setFiltersOpen(el('filter-body').hidden));
el('search-shortcut').addEventListener('click', () => {
  if (el('catalogo').hidden) {
    location.hash = 'inicio';
    window.addEventListener('hashchange', () => el('search').focus(), {once:true});
  }
  el('search').focus();
});




