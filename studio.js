'use strict';

const settings = document.querySelector('#settings');
const controls = [...settings.elements];
const paper = document.querySelector('#paper');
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

function drawProofs() {
  if (!proofPanel.open || !settings.checkValidity()) return;
  const s = readSettings();
  const axis = proofAxis.value;
  const container = document.querySelector('#proofs');
  container.replaceChildren();
  for (const [value, label] of proofChoices[axis]) {
    const button = document.createElement('button');
    const canvas = document.createElement('canvas');
    renderPreview(canvas, {...s, [axis]:value}, 100);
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

function draw() {
  const s = readSettings();
  renderPreview(paper, s, 600);
  drawProofs();
  document.querySelector('#edition').textContent='Study '+s.seed;
  document.querySelector('#dimensions').textContent=s.format === 'portrait' ? '8 × 10 in' : '10 × 8 in';
  history.replaceState(null,'','#'+new URLSearchParams(s));
}

function randomize() {
  version = 2;
  loadSeed(freshSeed());
  draw();
}

document.querySelector('#generate').onclick = () => {
  version = 2;
  settings.elements.seed.value = freshSeed();
  draw();
};
document.querySelector('#randomize').onclick = randomize;
settings.onsubmit=event=>event.preventDefault();
settings.onchange=()=>{
  if (!settings.reportValidity()) return;
  draw();
};

const outputFormat = document.querySelector('#output-format');
const mobileSize = document.querySelector('#mobile-size');
outputFormat.onchange = () => {
  const mobile = outputFormat.value === 'mobile';
  document.querySelector('#mobile-size-label').hidden = !mobile;
  exportButton.textContent = mobile ? 'Export background · PNG' : 'Export print · PNG';
};

function wallpaper(sheet, width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  // Crop inside the paper margin and scale equally along both axes.
  const inset = Math.ceil(Math.min(sheet.width,sheet.height)*0.022)+1;
  const scale = Math.min((sheet.width-2*inset)/width,(sheet.height-2*inset)/height);
  const sw = width*scale, sh = height*scale;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sheet,(sheet.width-sw)/2,(sheet.height-sh)/2,sw,sh,0,0,width,height);
  return canvas;
}

exportButton.onclick=async()=>{
  const s=readSettings();
  if (!settings.reportValidity()) return;
  const mobile = outputFormat.value === 'mobile';
  const [mw,mh] = mobileSize.value.split('x').map(Number);
  exportButton.disabled=true;
  statusLine.value='Rendering print…';
  try {
    const [w,h]=dimensions(s.format,2400);
    const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext('2d'), render=ColorBath.renderer(s.seed,s,w,h);
    for(let y=0;y<h;y+=40) {
      const rows=Math.min(40,h-y), strip=ctx.createImageData(w,rows);
      render(strip.data,y,rows);
      ctx.putImageData(strip,0,y);
      await new Promise(resolve=>setTimeout(resolve,0));
    }
    const output = mobile ? wallpaper(canvas,mw,mh) : canvas;
    const blob=await new Promise(resolve=>output.toBlob(resolve,'image/png'));
    const url=URL.createObjectURL(blob), link=document.createElement('a');
    link.href=url; link.download='color-baths-'+s.seed+(mobile ? '-wallpaper-'+mw+'x'+mh : '')+'.png'; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    statusLine.value=(mobile ? 'Background exported · ' : 'Print exported · ')+output.width+' × '+output.height+' px';
  } catch { statusLine.value='Export failed. Try again.'; }
  finally { exportButton.disabled=false; }
};

const saved=new URLSearchParams(location.hash.slice(1));
const validSeed=/^\d{1,10}$/.test(saved.get('seed')) && Number(saved.get('seed'))<=4294967295;
if (validSeed && saved.get('version') !== '2') version = 1;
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
draw();

const wiki = document.querySelector('#wiki');
const wikiLink = document.querySelector('#wiki-link');
wikiLink.onclick = event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  wiki.showModal();
};
if (new URLSearchParams(location.search).has('wiki')) wiki.showModal();
wiki.onclose = () => {
  const url = new URL(location.href);
  url.searchParams.delete('wiki');
  history.replaceState(null, '', url);
  wikiLink.focus();
};
