'use strict';

const ColorBath = (() => {
  // Relative dye densities for cyan, magenta and yellow in each exposure pass.
  const dyes = {
    Marigold: [[0.04,0.32,2.5],[0.24,2.3,1.7],[1.5,2.9,0.22],[1.55,0.12,0.18]],
    Ultramarine: [[2.1,1.65,0.1],[1.8,0.15,0.32],[0.12,1.9,0.64],[0.12,0.32,2.3]],
    Carmine: [[0.12,2.1,1.2],[0.02,0.55,2.4],[1.65,2.0,0.16],[1.55,0.12,0.25]],
    Viridian: [[1.9,0.13,1.25],[2.2,1.5,0.08],[0.02,0.45,2.4],[0.12,2.55,1.05]],
    Mulberry: [[0.94,2.6,0.32],[0.12,1.85,1.5],[1.85,0.22,0.12],[0.05,0.33,2.15]],
  };

  function recipe(seed, version = 2) {
    let state = seed >>> 0;
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
    // Mix nearby seed values before choosing large-scale composition.
    for (let i = 0; i < 6; i++) random();
    const modes = ['veil','bloom','ribbon'];
    const dominant = modes[Math.floor(random() * modes.length)];
    const count = 3 + Math.floor(random() * 3);
    const layers = Array.from({length: count}, (_, i) => {
      const mode = i === 0 || random() < 0.42 ? dominant : modes[Math.floor(random() * 3)];
      const angle = random() * Math.PI * 2;
      return {mode, cos:Math.cos(angle), sin:Math.sin(angle), x:random() * 0.8 - 0.4,
        y:random() * 0.8 - 0.4, bend:random() * 0.36 - 0.18, phase:random() * 6.28,
        width:0.07 + random() * 0.27, length:0.32 + random() * 0.64,
        strength:0.65 + random() * 0.75, dye:i % 4};
    });
    const settings = {layers, format:random() < 0.7 ? 'portrait' : 'landscape',
      stock:random() < 0.65 ? 'fiber' : 'smooth', palette:Object.keys(dyes)[Math.floor(random()*5)],
      dose:70 + Math.floor(random()*55), magenta:Math.round(random()*26-13),
      yellow:Math.round(random()*26-13), softness:22+Math.floor(random()*68), grain:22+Math.floor(random()*52)};
    settings.travel = version >= 2 ? Math.round(random()*100) : 0;
    if (version >= 2 && random() < 0.24) layers.splice(1);
    if (version >= 2 && random() < 0.28) settings.stock = 'backed';
    settings.response = version >= 2 && random() < 0.75 ? 'layered' : 'classic';
    if (version >= 2 && random() < 0.5) settings.stock = random() < 0.5 ? 'maxima' : 'velvet';
    return settings;
  }

  function noise(x, y, seed) {
    let n = Math.imul(x,374761393) + Math.imul(y,668265263) + seed;
    n = Math.imul(n ^ (n >>> 13),1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296 - 0.5;
  }

  function field(layer, x, y, softness) {
    const dx = x-layer.x, dy = y-layer.y;
    const u = dx*layer.cos + dy*layer.sin;
    const v = dy*layer.cos - dx*layer.sin;
    const drift = layer.bend * (Math.sin(5*u+layer.phase) + 0.27*Math.sin(11*u-layer.phase));
    const across = (v-drift) / layer.width;
    const along = u / layer.length;
    let distance;
    if (layer.mode === 'veil') distance = across;
    else if (layer.mode === 'bloom') distance = 1 - Math.sqrt(across*across + along*along);
    else distance = 1 - Math.abs(across) - 0.26*along*along;
    const t = Math.max(0, Math.min(1, 0.5 + distance / softness));
    return layer.strength * t*t*(3-2*t);
  }

  // Follow a direction field. Equal-time poses share one layer's exposure.
  function movingGesture(layer, travel) {
    if (!travel) return [layer];
    const count = 1 + Math.ceil(travel / 8);
    const poses = [];
    let x = layer.x, y = layer.y;
    for (let i = 0; i < count; i++) {
      poses.push({...layer, x, y, strength: layer.strength / count});
      const t = i / (count - 1);
      const speed = (0.15 + 1.7 * t) * travel / (200 * (count - 1));
      const angle = layer.phase + 1.6*Math.sin(4*x + 2*y + layer.phase);
      x += speed * Math.cos(angle);
      y += speed * Math.sin(angle);
    }
    return poses;
  }

  // Work in normalized paper coordinates so exports replay the same exposure.
  function renderer(seed, settings, width, height) {
    const composition = recipe(seed, settings.version).layers;
    const layers = [...movingGesture(composition[0], settings.travel), ...composition.slice(1)];
    const palette = dyes[settings.palette];
    const isFiber = settings.stock === 'fiber';
    const diffusion = 0.48 + settings.softness / 34;
    const strength = settings.dose / 100;
    const greenResponse = Math.exp(-settings.magenta / 85);
    const blueResponse = Math.exp(-settings.yellow / 85);
    const shortest = Math.min(width,height);
    const border = shortest * 0.022;
    return (pixels, row, rows) => {
      for (let y = row; y < row+rows; y++) {
        for (let x = 0; x < width; x++) {
          const px = (x+0.5-width/2)/shortest, py = (y+0.5-height/2)/shortest;
          let cyan=0, magenta=0, yellow=0;
          if (x>=border && y>=border && x<width-border && y<height-border) {
            for (const layer of layers) {
              const amount = field(layer,px,py,diffusion);
              const dye = palette[layer.dye];
              cyan += amount*dye[0]; magenta += amount*dye[1]; yellow += amount*dye[2];
            }
          }
          const paperX=Math.floor(x*2400/shortest), paperY=Math.floor(y*2400/shortest);
          const tooth=noise(Math.floor(paperX/8),Math.floor(paperY/4),seed);
          const grain=(noise(paperX,paperY,seed)*8 + tooth*(isFiber?6:2))*settings.grain/65;
          const i=4*((y-row)*width+x);
          cyan *= strength;
          magenta = magenta * strength * greenResponse;
          yellow = yellow * strength * blueResponse;
          if (settings.response === 'layered') {
            // Smooth monotone shoulders keep the three dye layers distinct at high exposure.
            cyan = cyan * 1.08 / (1 + 0.07*cyan);
            magenta = magenta * 1.18 / (1 + 0.11*magenta);
            yellow = yellow * 0.96 / (1 + 0.045*yellow);
          }
          const r = Math.exp(-cyan), g = Math.exp(-magenta), b = Math.exp(-yellow);
          const bareMargin = x<border || y<border || x>=width-border || y>=height-border;
          if (bareMargin && ['backed','fiber'].includes(settings.stock)) {
            pixels[i]=248+grain; pixels[i+1]=247+grain; pixels[i+2]=245+grain;
            pixels[i+3]=255;
            continue;
          }
          if (settings.stock === 'maxima' || settings.stock === 'velvet') {
            const matte = settings.stock === 'velvet';
            const floor = matte ? 17 : 4;
            const response = matte ? 0.95 : 1.09;
            pixels[i]=floor+(248-floor)*r**response+grain;
            pixels[i+1]=floor+(248-floor)*g**response+grain;
            pixels[i+2]=floor+(247-floor)*b**response+grain;
            pixels[i+3]=255;
            continue;
          }
          if (settings.stock === 'backed') {
            // Light reflected by the backing passes through the image twice.
            const fiber = 0.5 + noise(Math.floor(paperX/23),Math.floor(paperY/5),seed);
            const backing = 0.94 + 0.06*fiber;
            pixels[i]   = 8 + 151*r + 90*backing*r*r + grain;
            pixels[i+1] = 7 + 151*g + 78*backing*g*g + grain;
            pixels[i+2] = 9 + 151*b + 62*backing*b*b + grain;
            pixels[i+3] = 255;
            continue;
          }
          pixels[i]=8 + 241*r + grain;
          pixels[i+1]=7 + (isFiber?237:242)*g + grain;
          pixels[i+2]=9 + (isFiber?226:241)*b + grain;
          pixels[i+3]=255;
        }
      }
    };
  }
  return {recipe, renderer};
})();
