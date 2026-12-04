'use strict';

const settings = document.querySelector('#settings');
const controls = [...settings.elements];
const paper = document.querySelector('#paper');
const printColumn = paper.closest('figure');

function updatePrintInset() {
  const inset = paper.getBoundingClientRect().left - printColumn.getBoundingClientRect().left;
  document.body.style.setProperty('--print-inset', inset + 'px');
}

const layoutObserver = new ResizeObserver(updatePrintInset);
layoutObserver.observe(paper);
layoutObserver.observe(printColumn);

const statusLine = document.querySelector('#status');
const exportButton = document.querySelector('#export');
const freshSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];

let version = 2;

function readSettings() {
  return {version, ...Object.fromEntries(controls.map(control => [control.id,
    control.tagName === 'SELECT' ? control.value : control.valueAsNumber]))};
}

function loadSeed(seed) {
  const values = {...ColorBath.recipe(seed, version), seed};
  controls.forEach(control => { control.value = values[control.id]; });
}

function dimensions(format, shortSide) {
  const longSide = shortSide * 5/4;
  return format === 'portrait' ? [shortSide,longSide] : [longSide,shortSide];
}

function renderPreview(canvas, s, shortSide) {
  const [w,h] = dimensions(s.format,shortSide);
  canvas.width=w; canvas.height=h;
  const ctx=canvas.getContext('2d'), image=ctx.createImageData(w,h);
  ColorBath.renderer(s.seed,s,w,h)(image.data,0,h);
  ctx.putImageData(image,0,0);
}

const proofPanel = document.querySelector('#proof-panel');
const proofAxis = document.querySelector('#proof-axis');
const proofChoices = {dose: [[50,'Low · 50'],[100,'Medium · 100'],[150,'High · 150']], stock: [['glossy','DPII Glossy'],['lustre','DPII Lustre'],['silk','DPII Silk'],['maxima','Maxima'],['velvet','Velvet']], travel: [[0,'Still'],[35,'Short travel'],[85,'Long travel']]};

const proofView = document.querySelector('#proof-view');
const detailX = document.querySelector('#detail-x');
const detailY = document.querySelector('#detail-y');

function detailRegion(recipe) {
  const [width, height] = dimensions(recipe.format, 2400);
  const side = 128;
  const start = (fraction, size) => Math.max(0, Math.min(size - side,
    Math.round(fraction * size / 100 - side / 2)));
  return {width, height, side, x: start(detailX.valueAsNumber, width),
    y: start(detailY.valueAsNumber, height)};
}

function renderDetail(canvas, recipe) {
  const {width, height, side, x, y} = detailRegion(recipe);
  canvas.width = canvas.height = side;
  const ctx = canvas.getContext('2d');
  const patch = ctx.createImageData(side, side);
  ColorBath.renderer(recipe.seed, recipe, width, height)(patch.data,
    y, side, x, side);
  ctx.putImageData(patch, 0, 0);
}

proofView.onchange = () => {
  document.querySelector('#detail-point').hidden = proofView.value !== 'detail';
  drawProofs();
};
let pendingProofFrame = 0;
function scheduleProofs() {
  if (pendingProofFrame) return;
  pendingProofFrame = requestAnimationFrame(() => {
    pendingProofFrame = 0;
    drawProofs();
  });
}
detailX.oninput = detailY.oninput = scheduleProofs;
paper.onclick = event => {
  if (!proofPanel.open || proofView.value !== 'detail') return;
  const bounds = paper.getBoundingClientRect();
  detailX.value = 100 * (event.clientX - bounds.left) / bounds.width;
  detailY.value = 100 * (event.clientY - bounds.top) / bounds.height;
  drawProofs();
};

function drawProofs() {
  const marker = document.querySelector('#detail-marker');
  marker.hidden = !proofPanel.open || proofView.value !== 'detail' || !settings.checkValidity();
  if (!marker.hidden) {
    const {width, height, side, x, y} = detailRegion(readSettings());
    Object.assign(marker.style, {left: 100*x/width+'%', top: 100*y/height+'%',
      width: 100*side/width+'%', height: 100*side/height+'%'});
  }
  if (!proofPanel.open || !settings.checkValidity()) return;
  const s = readSettings();
  const axis = proofAxis.value;
  const container = document.querySelector('#proofs');
  container.replaceChildren();
  for (const [value, label] of proofChoices[axis]) {
    const button = document.createElement('button');
    const canvas = document.createElement('canvas');
    const proof = {...s, [axis]:value};
    if (proofView.value === 'detail') renderDetail(canvas, proof);
    else renderPreview(canvas, proof, 100);
    button.append(canvas, label);
    button.setAttribute('aria-pressed', String(value === s[axis]));
    button.onclick = () => {
      settings.elements[axis].value = value;
      draw();
      container.children[proofChoices[axis].findIndex(choice => choice[0] === value)].focus();
    };
    container.append(button);
  }
}
proofPanel.ontoggle = drawProofs;
proofAxis.onchange = drawProofs;

const sliderValues = controls.filter(control => control.type === 'range').map(control => {
  const value = document.createElement('span');
  control.before(value);
  const update = () => { value.textContent = control.value; };
  control.addEventListener('input', update);
  return update;
});

const shareUrl = document.querySelector('#share-url');
document.querySelector('#copy-link').onclick = async () => {
  const url = new URL(location.href);
  url.searchParams.delete('guide');
  url.searchParams.delete('wiki');
  try {
    await navigator.clipboard.writeText(url.href);
    statusLine.value = 'Print link copied.';
  } catch {
    shareUrl.value = url.href;
    shareUrl.hidden = false;
    shareUrl.focus();
    shareUrl.select();
    statusLine.value = 'Select and copy the print link.';
  }
};

const keepFeedback = document.querySelector('#keep-feedback');

let development;
function draw({develop = false} = {}) {
  development?.cancel();
  keepFeedback.textContent = '';
  for (const update of sliderValues) update();
  shareUrl.hidden = true;
  const s = readSettings();
  renderPreview(paper, s, 600);
  if (develop && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    development = paper.animate(
      [{opacity: 0}, {opacity: 0.25, offset: 0.35}, {opacity: 1}],
      {duration: 540, easing: 'ease-out'}
    );
  }
  drawProofs();
  refreshExport();
  document.querySelector('#edition').textContent='Study '+s.seed;
  document.querySelector('#dimensions').textContent=s.format === 'portrait' ? '8 × 10 in' : '10 × 8 in';
  history.replaceState(null,'','#'+new URLSearchParams(s));
}

const recent = document.querySelector('#recent-prints');

function keepPrint() {
  if (!settings.reportValidity()) return;
  const recipe = readSettings();
  const key = new URLSearchParams(recipe).toString();
  if ([...recent.children].some(button => button.dataset.recipe === key)) return false;
  const button = document.createElement('button');
  button.dataset.recipe = key;
  const thumb = document.createElement('canvas');
  renderPreview(thumb, recipe, 96);
  const previous = [...recent.children]
    .map(item => new URLSearchParams(item.dataset.recipe))
    .find(item => item.get('seed') === String(recipe.seed));
  const differences = previous ? controls
    .filter(control => previous.get(control.id) !== String(recipe[control.id]))
    .map(control => {
      const name = control.labels[0].firstChild.textContent.trim();
      const value = control.selectedOptions?.[0]?.textContent ?? control.value;
      return name + ' ' + value;
    }) : [];
  button.append(thumb, [recipe.palette + ' ' + recipe.seed, ...differences].join(' · '));
  button.onclick = () => {
    version = recipe.version;
    controls.forEach(control => { control.value = recipe[control.id]; });
    draw();
  };
  recent.prepend(button);
  if (recent.children.length > 6) recent.lastElementChild.remove();
  return true;
}
document.querySelector('#keep-proof').onclick = () => {
  const added = keepPrint();
  if (added === undefined) return;
  keepFeedback.textContent = added
    ? 'Proof kept. Its thumbnail is first on the sheet.'
    : 'This proof is already on the sheet.';
};

function randomize() {
  version = 2;
  loadSeed(freshSeed());
  draw({develop: true});
  keepPrint();
}

document.querySelector('#generate').onclick = () => {
  version = 2;
  settings.elements.seed.value = freshSeed();
  draw({develop: true});
  keepPrint();
};
document.querySelector('#randomize').onclick = randomize;
settings.onsubmit=event=>event.preventDefault();
settings.onchange=()=>{
  if (!settings.reportValidity()) return;
  draw();
};

const size = document.querySelector('#export-size');
const border = document.querySelector('#export-border');
const panel = document.querySelector('#export-panel');
const download = document.querySelector('#download');
const exportStatus = document.querySelector('#export-status');
let revision = 0;

function frame(sheet, canvas, width, height, framed, fullSheet) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const pad = framed ? Math.ceil(Math.min(width,height)*0.022) : 0;
  const inset = Math.ceil(Math.min(sheet.width,sheet.height)*0.022)+1;
  if (fullSheet && framed) {
    ctx.drawImage(sheet, 0, 0, width, height);
    return;
  }
  if (framed) {
    // Tile an unexposed corner at the source pixel scale to retain the paper grain.
    const tile = document.createElement('canvas');
    tile.width = tile.height = inset - 1;
    tile.getContext('2d').drawImage(sheet, 0, 0, tile.width, tile.height,
      0, 0, tile.width, tile.height);
    ctx.fillStyle = ctx.createPattern(tile, 'repeat');
    ctx.fillRect(0, 0, width, height);
  }
  const dw = width-2*pad, dh = height-2*pad;
  const scale = Math.min((sheet.width-2*inset)/dw,(sheet.height-2*inset)/dh);
  const sw = dw*scale, sh = dh*scale;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sheet,(sheet.width-sw)/2,(sheet.height-sh)/2,sw,sh,pad,pad,dw,dh);
}

function exportFilename(recipe, width, height, framed) {
  const key = new URLSearchParams(recipe).toString() + [width, height, framed].join('/');
  let hash = 2166136261;
  for (const character of key) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return 'color-baths-' + recipe.seed + '-' + (hash >>> 0).toString(36) + '-' + width + 'x' + height + '.png';
}

function exportDimensions() {
  return size.value === 'print' ? dimensions(readSettings().format,2400) : size.value.split('x').map(Number);
}

function refreshExport() {
  revision++;
  exportStatus.value = '';
  if (download.href) URL.revokeObjectURL(download.href);
  download.removeAttribute('href');
  download.hidden = true;
  if (!panel.open) return;
  const [w,h] = exportDimensions();
  const factor = 250/Math.max(w,h);
  frame(paper,document.querySelector('#crop-preview'),Math.round(w*factor),Math.round(h*factor),border.checked,size.value === 'print');
}
size.onchange = border.onchange = refreshExport;
panel.ontoggle = refreshExport;

exportButton.onclick=async()=>{
  const s=readSettings();
  if (!settings.reportValidity()) return;
  const request = revision;
  const [width,height] = exportDimensions();
  exportButton.disabled=true;
  exportStatus.value='Rendering print…';
  try {
    const [w,h]=dimensions(s.format,2400);
    const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext('2d'), render=ColorBath.renderer(s.seed,s,w,h);
    for(let y=0;y<h;y+=40) {
      if (request !== revision) return;
      const rows=Math.min(40,h-y), strip=ctx.createImageData(w,rows);
      render(strip.data,y,rows);
      ctx.putImageData(strip,0,y);
      await new Promise(resolve=>setTimeout(resolve,0));
    }
    const output = document.createElement('canvas');
    if (request !== revision) return;
    frame(canvas, output, width, height, border.checked, size.value === 'print');
    const blob=await new Promise(resolve=>output.toBlob(resolve,'image/png'));
    if (request !== revision) return;
    if (download.href) URL.revokeObjectURL(download.href);
    download.href=URL.createObjectURL(blob);
    download.download=exportFilename(s, width, height, border.checked);
    download.hidden=false;
    exportStatus.value='PNG ready · '+width+' × '+height+' px';
  } catch { exportStatus.value='Export failed. Try again.'; }
  finally { exportButton.disabled=false; }
};

function loadFromLocation() {
  const saved=new URLSearchParams(location.hash.slice(1));
  const requestedVersion = saved.get('version');
  const unsupported = requestedVersion !== null && !['1', '2'].includes(requestedVersion);
  document.querySelector('#unsupported').hidden = !unsupported;
  document.querySelector('main').hidden = unsupported;
  if (unsupported) {
    document.querySelector('#unsupported-title').focus();
    return;
  }
  const validSeed=/^\d{1,10}$/.test(saved.get('seed')) && Number(saved.get('seed'))<=4294967295;
  version = validSeed && saved.get('version') !== '2' ? 1 : 2;
  loadSeed(validSeed ? Number(saved.get('seed')) : freshSeed());
  if(validSeed) {
    if (!saved.has('response')) settings.elements.response.value = 'classic';
    for(const control of controls) {
      let value=saved.get(control.id);
      if (control.id === 'stock') value = ({fiber:'lustre', smooth:'glossy', backed:'silk'})[value] ?? value;
      if(value===null) continue;
      if(control.tagName==='SELECT' && ![...control.options].some(option=>option.value===value)) continue;
      control.value=value;
    }
  }
  draw({develop: true});
  keepPrint();
}
document.querySelector('#start-fresh').onclick = () => {
  location.hash = 'version=2&seed=' + freshSeed();
};
window.addEventListener('hashchange', loadFromLocation);
loadFromLocation();

const guide = document.querySelector('#guide');
const guideLink = document.querySelector('#guide-link');
guideLink.onclick = event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  guide.showModal();
};
const guideParams = new URLSearchParams(location.search);
if (guideParams.has('guide') || guideParams.has('wiki')) guide.showModal();
guide.onclose = () => {
  const url = new URL(location.href);
  url.searchParams.delete('guide');
  url.searchParams.delete('wiki');
  history.replaceState(null, '', url);
  guideLink.focus();
};
