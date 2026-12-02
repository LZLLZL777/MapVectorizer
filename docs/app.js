const cases = [
  { id: '01', title: '龙川东出口土地使用规划图', source: '北京城建', type: 'road', tag: '土地使用规划', image: './assets/cases/01.png' },
  { id: '02', title: '龙川县佗城组团土地利用规划图', source: '广州筑鼎建筑', type: 'road', tag: '土地利用规划', image: './assets/cases/02.png' },
  { id: '03', title: '鹤山市基准地价图', source: '金兰德', type: 'land', tag: '基准地价', image: './assets/cases/03.png' },
  { id: '04', title: '信宜市基准地价图', source: '金兰德', type: 'land', tag: '基准地价', image: './assets/cases/04.png' },
  { id: '05', title: '揭西新城控制性详细规划图', source: '省城规院', type: 'road', tag: '控制性详细规划', image: './assets/cases/05.png' },
  { id: '06', title: '路网图', source: '网络搜索', type: 'land', tag: '道路与分区', image: './assets/cases/06.png' },
  { id: '07', title: '廉江市基准地价图', source: '中地', type: 'land', tag: '基准地价', image: './assets/cases/07.png' },
  { id: '08', title: '揭西商贸城路网图', source: '中天设计', type: 'land', tag: '道路与分区', image: './assets/cases/08.png' },
];

const grid = document.querySelector('#case-grid');
const filters = [...document.querySelectorAll('.filter')];
const dialog = document.querySelector('#case-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogCanvas = document.querySelector('#dialog-canvas');
const viewButtons = [...document.querySelectorAll('.dialog-controls button')];
let activeCase = null;
let activeView = 'all';
let loadedImage = null;

function makeCard(item) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'case-card';
  card.dataset.type = item.type;
  card.setAttribute('aria-label', `查看${item.title}处理案例`);
  card.innerHTML = `
    <span class="case-image"><img src="${item.image}" width="3300" height="1240" loading="lazy" alt="${item.title}的原图、GIS 平滑结果和局部细节对照" /><span class="case-open" aria-hidden="true">↗</span></span>
    <span class="case-info"><span class="case-index">${item.id} / 08</span><span class="case-title">${item.title}</span><span class="case-tag">${item.tag}</span></span>
    <span class="case-source">图件来源标识：${item.source} <span>${item.type === 'road' ? '主色与道路' : '主色'}</span></span>`;
  card.addEventListener('click', () => openCase(item));
  return card;
}

cases.forEach(item => grid.appendChild(makeCard(item)));

filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(candidate => {
    const selected = candidate === button;
    candidate.classList.toggle('is-active', selected);
    candidate.setAttribute('aria-pressed', String(selected));
  });
  grid.querySelectorAll('.case-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.type !== filter;
  });
  document.querySelector('#case-count').textContent = `显示 ${grid.querySelectorAll('.case-card:not([hidden])').length} / ${cases.length} 个案例`;
}));

const cropPositions = {
  original: { x: 80, y: 190, w: 980, h: 980 },
  result: { x: 1160, y: 190, w: 980, h: 980 },
  detail: { x: 2240, y: 190, w: 980, h: 980 },
};

function setView(view) {
  activeView = view;
  viewButtons.forEach(button => { const selected = button.dataset.view === view; button.classList.toggle('is-active', selected); button.setAttribute('aria-pressed', String(selected)); });
  dialogImage.hidden = view !== 'all';
  dialogCanvas.hidden = view === 'all';
  if (view !== 'all' && loadedImage?.complete && loadedImage.naturalWidth) {
    const { x, y, w, h } = cropPositions[view];
    const context = dialogCanvas.getContext('2d');
    context.clearRect(0, 0, 980, 980);
    context.drawImage(loadedImage, x, y, w, h, 0, 0, 980, 980);
  }
}

function openCase(item) {
  activeCase = item;
  loadedImage = new Image();
  document.querySelector('#dialog-title').textContent = item.title;
  document.querySelector('#dialog-meta').textContent = `${item.id} / 08    ${item.tag}    ·    ${item.type === 'road' ? '主色与道路' : '主色'} GIS 平滑`;
  document.querySelector('#open-full-image').href = item.image;
  dialogImage.src = item.image;
  dialogImage.alt = `${item.title}：原图、GIS 平滑结果和局部细节`;
  const pending = loadedImage;
  pending.onload = () => { if (loadedImage === pending && activeCase === item) setView(activeView); };
  pending.onerror = () => { if (loadedImage === pending) setView('all'); };
  loadedImage.src = item.image;
  setView(window.matchMedia('(max-width: 700px)').matches ? 'original' : 'all');
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
}

viewButtons.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  activeCase = null;
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', event => {
  if (!dialog.open || !activeCase) return;
  const views = ['all', 'original', 'result', 'detail'];
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    const next = (views.indexOf(activeView) + (event.key === 'ArrowRight' ? 1 : -1) + views.length) % views.length;
    setView(views[next]);
  }
});

function navigateCase(delta) {
  const filter = document.querySelector('.filter.is-active').dataset.filter;
  const visible = cases.filter(item => filter === 'all' || item.type === filter);
  const index = visible.indexOf(activeCase);
  if (index >= 0) openCase(visible[(index + delta + visible.length) % visible.length]);
}
document.querySelector('#prev-case').addEventListener('click', () => navigateCase(-1));
document.querySelector('#next-case').addEventListener('click', () => navigateCase(1));
const backTop = document.querySelector('#back-top');
window.addEventListener('scroll', () => { backTop.hidden = window.scrollY < 600; }, {passive:true});
backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
