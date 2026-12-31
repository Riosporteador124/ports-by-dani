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
// Fichas informativas sin archivos de distribución.
const astalon = PROYECTOS.find(p => p.id === 'astalon');
Object.assign(astalon, {
  capturas: [...[
    [
        "https://images.nintendolife.com/screenshots/114884/large.jpg",
        "https://www.nintendolife.com/reviews/switch-eshop/astalon_tears_of_the_earth"
    ],
    [
        "https://www.nintendoworldreport.com/media/50971/1/2.jpg",
        "https://www.nintendoworldreport.com/review/57340/astalon-tears-of-the-earth-switch-review"
    ],
    [
        "https://img.itch.zone/aW1hZ2UvMTAwNTc0Ny81NzI4MzIyLnBuZw%3D%3D/original/0Eb4Pw.png",
        "https://dangen-entertainment.itch.io/astalon-tears-of-the-earth"
    ]
], ...astalon.capturas],
  informativa: true, descarga: '', release: '', repositorio: '', tienda: '',
  fuenteImagen: '', creditoImagen: '', detalles: [], nota: '',
  resumen: 'Tres héroes, una torre llena de trampas y un pacto con la muerte.',
  descripcion: 'Explora la Torre de la Serpiente con un guerrero, una arquera y un mago. Cambia de héroe para alcanzar nuevos pasadizos y usa los orbes que reúnes para mejorar al grupo después de cada derrota.',
  pendiente: '', estado: 'Sin descarga', fechaFicha: '2026-12-30'
});
PROYECTOS.push(...[
  {
    id: 'infernax', release: 'https://github.com/Riosporteador124/ports-by-dani/releases/tag/infernax-ficha-2026-12-30', titulo: 'Infernax', generos: ['Metroidvania', 'Acción'],
    resumen: 'Regresa a una tierra maldita y decide a quién salvar.',
    descripcion: 'Alcedor vuelve de la guerra y encuentra su hogar invadido por demonios. Con una maza y un escudo, explora castillos, aprende hechizos y enfréntate a jefes. Tus decisiones cambian las misiones y el desenlace.',
    capturas: [
    [
        "https://www.thearcadecrew.com/PressKit/Games/Infernax/images/Feb%202022%3A%20Alcedor/screenshot4.png",
        "https://www.thearcadecrew.com/PressKit/project/Games/Infernax"
    ],
    [
        "https://berzerkstudio.com/app/uploads/2023/06/infernax_screenshot_fullres5.png",
        "https://berzerkstudio.com/presskit/infernaxpresskit/"
    ],
    [
        "https://images.nintendolife.com/411c6515fb3d8/screenshot7.large.jpg",
        "https://www.nintendolife.com/features/infernax-devs-discuss-gross-out-pixel-gore-and-calling-it-a-zeldavania"
    ]
],
    color: 'gold', portadaPrimero: true, imagen: 'assets/juegos/infernax-cover.jpg',
    creditoImagen: 'The Arcade Crew', fuenteImagen: 'https://www.thearcadecrew.com/PressKit/project/Games/Infernax'
  },
  {
    id: 'cyber-shadow', titulo: 'Cyber Shadow', generos: ['Acción', 'Plataformas'],
    resumen: 'Cruza una ciudad en ruinas a golpe de katana para rescatar a tu clan.',
    descripcion: 'En las calles de Mekacity, Shadow combate a un ejército de máquinas. Cada ninja que rescatas te devuelve una técnica del clan. Combina saltos en pared, ataques en picado y carreras para atravesar las defensas de la ciudad.',
    capturas: [
    [
        "https://www.nme.com/wp-content/uploads/2021/01/Cyber-Shadow-3-Credit-Immersive-VR-Education%402000x1125.jpg",
        "https://www.nme.com/reviews/game-reviews/cyber-shadow-review-classic-8-bit-ninja-action-platformer-2864882"
    ],
    [
        "https://images.nintendolife.com/screenshots/111922/900x.jpg",
        "https://www.nintendolife.com/reviews/switch-eshop/cyber_shadow"
    ],
    [
        "https://videochums.com/review/cyber-shadow-3.jpg",
        "https://videochums.com/review/cyber-shadow"
    ]
],
    color: 'blue', portadaPrimero: true, imagen: 'assets/juegos/cyber-shadow-cover.jpg',
    creditoImagen: 'Yacht Club Games · Nintendo Switch'
  }
].map(p => ({
  ...p, tipo: 'port', origen: 'Switch', estado: 'Sin descarga', fecha: '', fechaFicha: '2026-12-30',
  informativa: true, consolas: [...astalon.consolas], motor: ''
})));


const groups = [
  { key: 'generos', title: 'Por género', icon: 'game', defaults: [] },
  { key: 'origen', title: 'Plataforma de origen', icon: 'layers', defaults: ['Android', 'Switch', 'PC', 'PS2', 'Xbox'] },
  { key: 'consolas', title: 'Por consola', icon: 'console', defaults: ["R36S","R36S Max","R36 Ultra","R36 Ultra X","R36 Max V2"] },
  { key: 'motor', title: 'Por motor', icon: 'engine', defaults: ['Unity', 'GameMaker', 'Godot', 'Otros'] },
  { key: 'estado', title: 'Estado', icon: 'layers', defaults: ['Jugable', 'Disponible', 'En pruebas', 'En desarrollo'] }
];
const states = {
  'Jugable': { style: 'available', icon: 'check' },
  'Disponible': { style: 'available', icon: 'check' },
  'En pruebas': { style: 'testing', icon: 'flask' },
  'Sin descarga': { style: 'testing', icon: 'info' },
  'Pendiente': { style: 'pending', icon: 'tool' },
  'Próximamente': { style: 'upcoming', icon: 'clock' },
  'En desarrollo': { style: 'dev', icon: 'tool' }
};
const windowsAnswer = `<p>El preparador de datos de Windows es una herramienta que viene con algunos ports. Comprueba y organiza los archivos de tu copia del juego en tu PC antes de pasarlos a la microSD.</p>
    <p>Puede detectar archivos que faltan o versiones incorrectas y ahorrar tiempo en el primer arranque de la consola.</p>
    <p><strong>¿Es obligatorio?</strong> Si el port admite preparación automática en la consola, puedes prescindir del PC y abrir el juego directamente desde Ports.</p>`;

const pages = {
  tutoriales: {
    title: '¿Qué necesitas para instalar un port?',
    html: `<p>Descarga el ZIP del port y reúne los archivos de tu propia copia del juego. Comprueba en la ficha el modelo de consola, la versión del juego y el espacio libre necesario.</p>
    <section class="windows-answer">
      <h3>¿Qué es el preparador de datos de Windows?</h3>
      ${windowsAnswer}
      <p>Cuando termine la preparación en Windows, copia la carpeta preparada y el lanzador <code>.sh</code> en <code>ports/</code> de tu microSD.</p>
      <a class="how-link" href="#preparador">Cómo usarlo paso a paso ${icon('arrow')}</a>
    </section>
    <h3>Archivos necesarios por plataforma</h3>
    <div class="requirements-grid">
      <section><h3>Switch</h3><strong>NSP base + prod.keys</strong><p>Coloca el NSP de la edición compatible y el archivo <code>prod.keys</code> de tu propia Switch en la carpeta <code>gamedata/</code> del port. Una actualización o un DLC por sí solos no sirven. Mantén tus claves en privado.</p></section>
      <section><h3>Android</h3><strong>APK de la versión indicada</strong><p>Revisa la arquitectura (ARMv7 o ARM64) y el número de versión. Teslagrad y Wonder Boy requieren también su OBB. Usa un XAPK completo solo si la ficha lo admite.</p></section>
      <section><h3>PC · Windows</h3><strong>Archivos del juego instalado</strong><p>Respeta los nombres y las subcarpetas. Algunos ports de Unity piden <code>_Data</code> y <code>MonoBleedingEdge</code>. Otros, como Warcraft III, usan archivos <code>.mpq</code>. Revisa la lista de tu juego.</p></section>
      <section><h3>PC · Fangames de Pokémon</h3><strong>Carpeta o archivo del fangame</strong><p>Copia la versión de Windows del fangame en <code>gamedata/</code>. La mayoría admite carpetas, ZIP, RAR o 7z. Para Pokémon Iberia copia Game.rgssad, Game.ini, Audio y Fonts. El ZIP del port se extrae por separado.</p></section>
      <section><h3>PlayStation 2</h3><strong>Una ISO de tu disco</strong><p>Comprueba la región, el código de disco y la revisión. Coloca la ISO en <code>gamedata/</code>. Para Contra Shattered Soldier, ten en cuenta que la ISO supera el límite de tamaño de FAT32.</p></section>
      <section><h3>Xbox original</h3><strong>Próximamente</strong><p>Los requisitos de cada juego se publicarán con su descarga. Consulta la sección <a href="#proximamente">Próximamente</a>.</p></section>
    </div>
    <h3>Cómo instalarlo en tu consola</h3>
    <ol><li>Guarda una copia del juego y de tus partidas fuera de la microSD. Algunos preparadores borran los archivos de entrada al terminar.</li>
    <li>Extrae el ZIP del port en <code>ports/</code>. Deja el lanzador <code>.sh</code> junto a la carpeta del juego.</li>
    <li>Copia los datos en la ruta de la ficha. Suele ser <code>gamedata/</code>, aunque Sword of Xolan usa <code>entrada/</code>.</li>
    <li>Abre el juego desde Ports y espera a que termine la preparación inicial. Si la ficha ofrece la opción de Windows, también puedes preparar los datos en tu PC antes de copiarlos a la microSD.</li></ol>
    <a class="button" href="#ports">Ver catálogo ${icon('arrow')}</a>`
  },
  preparador: {
    title: '¿Qué es el preparador de datos de Windows?',
    html: `${windowsAnswer}
    <h3>Cómo usarlo</h3>
    <ol><li>Extrae el ZIP del port en una carpeta de Windows. Guarda una copia de tus originales en otro lugar, ya que algunos preparadores eliminan los archivos de entrada tras verificarlos.</li>
    <li>Coloca los datos del juego en la ruta que indica la ficha. El preparador necesita esos archivos para funcionar.</li>
    <li>Abre el archivo <code>.cmd</code> indicado en la guía. Por ejemplo, The Mummy Demastered incluye <code>Preparar en Windows.cmd</code> y Astalon usa <code>Preparar carpeta en Windows.cmd</code>.</li>
    <li>Espera a que termine sin errores. Copia el lanzador <code>.sh</code> y la carpeta completa ya preparada en <code>ports/</code> de la microSD.</li>
    <li>Inserta la tarjeta en la consola y abre el juego desde Ports.</li></ol>
    <h3>¿Y si faltan archivos?</h3><p>Revisa la versión, la ruta y los nombres que indica la ficha. Si el ZIP incluye <code>VERSION REQUERIDA.txt</code>, compara los datos con ese archivo. Si no encuentras el preparador, sigue la instalación específica del port.</p>
    <a class="button" href="#tutoriales">Ver requisitos por plataforma ${icon('arrow')}</a>`
  },
  info: {
    title: 'Acerca de Portlandia',
    html: '<p>Catálogo de Portlandia para portátiles Linux ARM. La compatibilidad con DavOS, dArkOS y ArkOSClone depende del modelo, el kernel y el controlador gráfico.</p><p>Consulta cada ficha para conocer los requisitos, los controles y el rendimiento del port.</p><a class="button" href="#inicio">Volver al inicio ' + icon('arrow') + '</a>'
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
    console: project.consolas.length ? '<span class="tag models" aria-label="' + label.replace('Sistemas','Consolas') + '">' + icon('console') + project.consolas.map(name => '<span>' + escape(name) + '</span>').join('') + '</span>' : '',
    systems: project.portadaPrimero ? '' : '<div class="systems" role="group" aria-label="' + label + '">' + tiles + '</div>',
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
  const image = project.portadaPrimero ? coverUrl(project) : project.capturas[0]?.[0] || coverUrl(project);
  const open = ' data-project="' + escape(project.id) + '"';
  const sample = project.ejemplo ? '<span class="sample">EJEMPLO</span>' : project.lanzamiento ? '<span class="sample release-badge">NUEVO</span>' : '';
  const notice = project.pendiente ? '<p class="pending-note">' + escape(project.pendiente) + '</p>' : '';
  const summary = project.resumen ? '<p class="card-summary">' + escape(project.resumen) + '</p>' : '';
  return '<article class="card" data-index="' + index + '" data-color="' + escape(project.color) + '">' +
    '<div class="cover' + (project.estado === 'Próximamente' ? ' upcoming' : '') + '">' +
      sample + (image ? '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + escape(image) + '" alt="">' : icon(project.estado === 'Próximamente' ? 'clock' : 'game')) + '</div>' +
    '<div class="card-body"><h3><button type="button"' + open + '>' + escape(project.titulo) + '</button></h3>' +
    '<p class="genres">' + escape(project.generos.join(' · ')) + '</p>' + notice + summary + '<div class="tags">' + badges.origin + badges.console + badges.engine + badges.fps + badges.systems + '</div>' +
    '<div class="card-meta">' + badges.version + badges.status +
    '<button type="button" class="card-cta" aria-label="Ver ficha de ' + escape(project.titulo) + '"' + open + '>' + icon('arrow') + '</button></div></div></article>';
}

function inSection(project) {
  if (project.estado === 'Pendiente') return section === 'pendientes';
  if (project.estado === 'Próximamente') return section === 'proximamente';
  if (section === 'pendientes' || section === 'proximamente') return false;
  return section !== 'lanzamientos' || project.lanzamiento;
}

function makeFilters() {
  const filterProjects = PROYECTOS.filter(inSection);
  el('filters').innerHTML = groups.map(group => {
    const defaults = group.defaults.filter(v => filterProjects.some(p => [p[group.key]].flat().includes(v)));
    const values = new Set([...defaults, ...filterProjects.flatMap(project => project[group.key] || [])]);
    if (!values.size) return '';
    return '<details open class="filter-group"><summary><span data-icon="' + group.icon + '"></span>' +
      group.title + '<span class="chevron" data-icon="chevron"></span></summary><div class="filter-options">' +
      [...values].sort(group.key === 'generos' ? (a,b) => a.localeCompare(b,'es') : () => 0).map(value => '<label><input type="checkbox" name="' + group.key + '" value="' +
        escape(value) + '">' + escape(value) + '</label>').join('') + '</div></details>';
  }).join('');
  el('filters').querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));
}

function renderCatalog() {
  const selections = new FormData(el('filters'));
  const search = normalized(el('search').value).trim();
  const aliases = {
    r36s: 'R36S', r36max: 'R36S Max', r36smax: 'R36S Max',
    r36ultra: 'R36 Ultra', r36ultrax: 'R36 Ultra X', ultrax: 'R36 Ultra X',
    r36maxv2: 'R36 Max V2', r36smaxv2: 'R36 Max V2', maxv2: 'R36 Max V2'
  };
  const requestedModels = [];
  const query = search.replace(/\b(?:r36s?\s*max\s*v2|r36s?\s*max|r36\s*ultra(?:\s*x)?|ultra\s*x|max\s*v2|r36s)\b/g, match => {
    requestedModels.push(aliases[match.replace(/\s+/g, '')]);
    return ' ';
  }).split(/\s+/).filter(Boolean);
  const upcoming = section === 'proximamente';
  const categoryProjects = PROYECTOS.filter(inSection);
  const results = categoryProjects.filter(project => {
    if (requestedModels.some(name => !project.consolas.includes(name))) return false;
    const haystack = normalized([project.titulo, project.pendiente, ...project.generos, project.origen, project.resumen, project.descripcion, project.motor, project.estado, ...project.consolas].join(' '));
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
      default: return (b.fechaFicha || b.fecha).localeCompare(a.fechaFicha || a.fecha);
    }
  });

  el('catalog-title').textContent = section === 'inicio' ? 'Catálogo' : section === 'lanzamientos' ? 'Novedades' : section === 'pendientes' ? 'Ports pendientes' : upcoming ? 'Próximamente' : 'Todos los ports';
  el('catalog-intro').hidden = false;
  el('catalog-intro').textContent = section === 'pendientes' ? 'Aquí aparecen los ports que necesitan una corrección.' : upcoming ? 'Ports de Xbox · Los recuadros indican los sistemas previstos.' : 'Según Dani, en la mayoría de los juegos con cifras de FPS el rendimiento se mantuvo estable de principio a fin. El símbolo ≈ indica un promedio estimado.';
  el('catalog-intro').textContent += ' Las capturas son de referencia. El rendimiento puede variar según la consola.';
  el('result-count').textContent = results.length + (results.length === 1 ? ' port' : ' ports') +
    (results.length && results.every(project => project.ejemplo) ? ' · Muestra' : '');
  el('cards').innerHTML = results.map(card).join('');
  for (const image of el('cards').querySelectorAll('.cover img')) {
    const project = results[image.closest('.card').dataset.index];
    const sources = project.portadaPrimero ? project.capturas.map(pair => pair[0]) : [...project.capturas.slice(1).map(pair => pair[0]), coverUrl(project)];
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
  const [route, id] = location.hash.slice(1).split('/');
  section = route;
  if (route === 'pendientes' && PROYECTOS.some(p => p.informativa && p.id === id)) {
    section = 'ports';
    history.replaceState(null, '', '#ports/' + id);
  }
  document.querySelector('[data-nav="pendientes"]').hidden = !PROYECTOS.some(p => p.estado === 'Pendiente');
  if (el('details').open) el('details').close();
  if (section === 'adaptadores') section = 'ports';
  if (!['inicio', 'ports', 'lanzamientos', 'pendientes', 'proximamente', 'tutoriales', 'preparador', 'actualizaciones', 'info'].includes(section)) section = 'inicio';
  document.querySelector('.hero').hidden=section!=='inicio';
  window.scrollTo(0,0);
  makeFilters();
  el('search').value = '';
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === (section === 'preparador' ? 'tutoriales' : section)) link.setAttribute('aria-current', 'page');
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
    const selected = PROYECTOS.find(p => p.id === id && inSection(p));
    if (selected) detail(selected);
  }
}

function resetFilters() {
  el('filters').reset();
  el('search').value = '';
  renderCatalog();
}

function requirement(project) {
  const specific = {
    'blasphemous-pc': 'Carpeta Blasphemous_Data completa del primer juego para Windows (Unity 2017.4.40f1 Mono). El archivo data.unity3d de referencia ocupa 182 050 510 bytes.',
    'teslagrad': 'APK 2.2 + OBB main.96, o XAPK completo de esa versión.',
    'wonder-boy': 'APK 1.1.0 + OBB main.103, o XAPK completo de esa versión.',
    'fifa-14-android': 'APK completo 1.3.6 con el OBB base incluido. El mod es opcional.',
    'sword-of-xolan': 'APK 1.0.24 ARM64 en swordofxolan/entrada/.',
    'pokemon-iberia': 'Versión 2.03 con Game.rgssad, Game.ini y las carpetas Audio y Fonts.',
    'the-mummy-demastered': 'Carpeta completa del juego de Windows x86 en gamedata/Mummy_Data/.',
    'max-payne-2': 'Instalación española con el ejecutable, DLL, e2driver, movies y los ocho archivos MP2_*.ras.',
    'wild-guns-reloaded': 'Carpeta WildGunsReloaded_Data de tu instalación de Windows o el archivo comprimido compatible.',
    'critadel': 'data.win, options.ini, text_test_0.txt y los 47 archivos audiogroup*.dat.',
    'alien-hominid-hd': 'Carpeta data completa de PC, incluido data/game/alien.pak.',
    'guilty-gear-x2-reload': 'Instalación de PC con ggx2.exe, los archivos cddata y el resto de datos de la guía.',
    'warcraft-iii-r36s': 'war3.mpq y War3Patch.mpq. Para The Frozen Throne añade War3x.mpq y War3xlocal.mpq.',
    'skullgirls-r36s': 'SkullGirls.exe, LOCALE.txt, ProgressionInit.txt, data01/ y Salmon/. Se necesita Python 3.'
  };
  if (project.estado === 'Próximamente') return 'Los requisitos se anunciarán con la descarga.';
  if (specific[project.id]) return specific[project.id];
  if (project.origen === 'Switch') return 'NSP base del juego y prod.keys de tu propia Switch, juntos en gamedata/.';
  if (project.origen === 'PS2') return 'Una ISO de tu disco en gamedata/. Comprueba la región y la edición indicadas en esta ficha.';
  if (project.origen === 'Android') {
    const xapk = project.detalles?.some(group => group.puntos.some(line => line.includes('XAPK completo')));
    return 'APK de la versión y arquitectura indicadas en la instalación.' + (xapk ? ' También se admite el XAPK completo de esa versión.' : '');
  }
  if (project.motor === 'RPG Maker XP') return 'Fangame de Windows en carpeta, ZIP, RAR o 7z dentro de gamedata/.';
  if (project.motor === 'Unity' && project.origen === 'PC') return 'Datos de la versión de Windows indicada. Conserva la estructura de _Data y MonoBleedingEdge que se detalla abajo.';
  return 'Consulta la edición y los archivos indicados en la guía del juego.';
}

function detail(project) {
  const gallery = el('gallery');
  const controls = el('gallery-controls');
  const source = el('shot-source');
  const switchPort = project.origen === 'Switch';
  const isNintendoStore = url => switchPort && /^https?:\/\/(?:[\w-]+\.)*nintendo\.com\//i.test(url);
  const art = [coverUrl(project), project.fuenteImagen];
  const shots = project.portadaPrimero ? [art, ...project.capturas] : [...project.capturas, art];
  const coverIndex = shots.indexOf(art);
  const failed = new Set();
  function show(index) {
    const [url, origin] = shots[index];
    const cover = index === coverIndex;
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
    el('shot-note').textContent = cover ? 'Portada' : 'Gameplay de referencia · Puede variar según la consola';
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
    button.textContent = i === coverIndex ? 'Portada' : 'Captura ' + (i < coverIndex ? i + 1 : i);
    button.onclick = () => show(i);
    controls.append(button);
  });
  gallery.hidden = false;
  show(0);
  el('detail-title').textContent = project.tituloDetalle || project.titulo;
  el('detail-type').textContent = (project.generos.join(' · ') || 'PORT') + (project.ejemplo ? ' / FICHA DE EJEMPLO' : '');
  el('detail-tags').innerHTML = Object.values(tags(project)).join('');
  el('detail-pending').hidden = !project.pendiente;
  el('detail-pending').textContent = project.pendiente || '';
  el('detail-description').textContent = project.descripcion;
  el('required-files').closest('aside').hidden = !!project.informativa;
  el('required-files').textContent = project.informativa ? '' : requirement(project);
  el('windows-help').hidden = !project.detalles?.some(group => group.puntos.some(line => /Windows\.cmd/i.test(line)));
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
  el('detail-actions').innerHTML = project.informativa ?
    (release ? '<a class="button secondary" href="' + escape(release) + '">Ver publicación en GitHub ' + icon('arrow') + '</a>' : '') +
    '<p>Ficha informativa · Sin descarga</p>' :
    (download ? '<a class="button" href="' + escape(download) + '">' + icon('download') + (project.pendiente ? 'Descargar versión pendiente de corrección' : 'Descargar port') + '</a>' : '') +
    (release ? '<a class="button secondary" href="' + escape(release) + '">Ver release ' + icon('arrow') + '</a>' : '') +
    (repo ? '<a class="button secondary" href="' + escape(repo) + '">Ver repositorio ' + icon('arrow') + '</a>' : '') +
    (projectUrl(project.gog) ? '<a class="button secondary" href="' + escape(projectUrl(project.gog)) + '">Tienda · GOG ' + icon('arrow') + '</a>' : '') +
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
  if (event.target === el('details') || event.target.closest('.requirements a')) el('details').close();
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




