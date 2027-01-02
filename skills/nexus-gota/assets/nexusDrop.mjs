// Curva temporal cubic-bezier(.36, 0, .18, 1), invertida no eixo do tempo.
export function ease(x) {
  if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
  let lo = 0, hi = 1;
  for (let i = 0; i < 16; i++) {
    const u = (lo + hi) / 2;
    const time = u * (1.08 + u * (-1.62 + u * 1.54));
    if (time < x) lo = u;
    else hi = u;
  }
  const u = (lo + hi) / 2;
  return u * u * (3 - 2 * u);
}

// Coordenadas locais, com o eixo horizontal no centro da lente.
export function geometry(width, height, distance, t) {
  const r = Math.min(height, width) / 2;
  const m = t === 0 || t === 1 ? 0 : Math.sin(Math.PI * t);
  const start = -Math.min(.87 * distance * t, .27 * width * m);
  const end = width + Math.min(.64 * distance * (1 - t), .1 * width * m);
  const tail = r * (1 - .88 * m);
  const neck = r * (1 - .96 * m);
  const a = start + tail;
  const b = end - r;
  const shoulder = b - (width - 2 * r) * (1 - m);
  const c = a + (shoulder - a) * .48;
  const k = shoulder - r * 1.45 * m;
  const round = start + tail * .44;
  const path = [
    'M', start, 0, 'C', start, -.56*tail, round, -tail, a, -tail,
    'C', c, -neck, k, -r, shoulder, -r, 'H', b,
    'A', r,r, 0,0,1, b,r, 'H', shoulder,
    'C', k,r, c,neck, a,tail,
    'C', round,tail, start,.56*tail, start,0, 'Z'
  ].join(' ');
  const glint = ['M',b-r*.14,2-r,'Q',b+r*.56,2-r,end-4,-r*.43].join(' ');
  return { start, end, tail, path, glint };
}

// Lente em repouso. A origem é uma textura decorativa fornecida pelo app.
export function refract(src, out, w, h, pressed = false) {
  const r = Math.min(w,h)/2, edge = Math.min(10,r*.6);
  out.set(src);
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const px=x+.5-w/2, py=y+.5-h/2;
    const nx=Math.sign(px)*Math.max(0,Math.abs(px)-w/2+r);
    const ny=Math.sign(py)*Math.max(0,Math.abs(py)-h/2+r);
    const len=Math.hypot(nx,ny), d=len-r;
    const i=4*(y*w+x);
    if (d>0) { out[i+3]=0; continue; }
    if (!len || d<=-edge) continue;
    const u=1+d/edge;
    const shift=edge*u*u*(pressed ? .95 : .72);
    for (let c=0; c<4; c++) {
      const s=shift*(c===0?1.09:c===2 ? .91 : 1)/len;
      const sx=Math.max(0,Math.min(w-1,Math.round(x-nx*s)));
      const sy=Math.max(0,Math.min(h-1,Math.round(y-ny*s)));
      out[i+c]=src[4*(sy*w+sx)+c];
    }
  }
}

let serial = 0;

// Os botões conservam o foco, os eventos e o estado semântico.
export function mountDrop(track, initial, {backdrop} = {}) {
  const id = 'nexus-drop-' + ++serial;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible';
  svg.innerHTML = `<defs><linearGradient id="${id}" x2="0" y2="1">
    <stop stop-color="var(--drop-light,#84ffd3)" stop-opacity=".62"/>
    <stop offset=".54" stop-color="var(--drop-body,#0f9970)" stop-opacity=".48"/>
    <stop offset="1" stop-color="var(--drop-rim,#45e9b2)" stop-opacity=".5"/>
  </linearGradient></defs>
  <g><path fill="url(#${id})" stroke="var(--drop-light,#9effdf)" stroke-opacity=".74"/>
  <path fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".8"/></g>`;
  const group = svg.querySelector('g');
  const [shape, shine] = group.children;
  const still = matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (forced-colors: active)');
  track.prepend(svg);
  const opaque = matchMedia('(forced-colors: active), (prefers-reduced-transparency: reduce)');
  const layer = backdrop && document.createElement('canvas');
  if (layer) {
    layer.dataset.lens = '';
    layer.setAttribute('aria-hidden','true');
    layer.style.cssText='position:absolute;pointer-events:none;border-radius:999px';
    track.prepend(layer);
  }
  let pressed=false, moving=false, disposed=false;
  function paint({x,y,w,h}) {
    if (!layer) return;
    layer.hidden=true;
    const tw=track.clientWidth, th=track.clientHeight;
    if (moving || opaque.matches || !tw || !th || !w || !h || w*h>65536) return;
    try {
      layer.width=w; layer.height=h;
      layer.style.left=x+'px'; layer.style.top=y+'px';
      const ctx=layer.getContext('2d',{willReadFrequently:true});
      const sx=backdrop.width/tw, sy=backdrop.height/th;
      ctx.drawImage(backdrop,x*sx,y*sy,w*sx,h*sy,0,0,w,h);
      const pixels=ctx.getImageData(0,0,w,h);
      const result=ctx.createImageData(w,h);
      refract(pixels.data,result.data,w,h,pressed);
      ctx.putImageData(result,0,0);
      layer.hidden=false;
    } catch { /* Textura indisponível ou sem CORS. O SVG continua ativo. */ }
  }
  function pressure(value) {
    if (pressed===value || moving || !current) return;
    pressed=value;
    draw(current,0,1,1);
  }
  function down(event) {
    if (!still.matches && event.isPrimary && event.button===0 && target?.contains(event.target)) pressure(true);
  }
  const release=()=>pressure(false);
  const sync=()=>select(target,true);
  const events=[[track,'pointerdown',down],[window,'pointerup',release],
    [window,'pointercancel',release],[window,'blur',release],
    [opaque,'change',sync],[still,'change',sync]];
  for (const [node,type,fn] of events) node.addEventListener?.(type,fn);
  let target, current, frame;
  function draw(box, distance, t, direction) {
    current = box;
    moving=t<1;
    svg.style.visibility=opaque.matches?'hidden':'visible';
    paint(box);
    const { x,y,w,h } = box;
    const { path, glint } = geometry(w, h, distance, t);
    group.setAttribute('transform',`translate(${x + (direction < 0 ? w : 0)} ${y + h/2}) scale(${direction} ${pressed?1.04:1})`);
    shape.setAttribute('d',path);
    shine.setAttribute('d',glint);
  }
  function select(button, instant = false) {
    if (disposed || !button || (button === target && !instant)) return;
    cancelAnimationFrame(frame);
    pressed=false;
    target = button;
    const to = { x:button.offsetLeft, y:button.offsetTop, w:button.offsetWidth, h:button.offsetHeight };
    const from = current || to;
    const dx = to.x - from.x;
    if (instant || !dx || still.matches || !to.w || !to.h) {
      draw(to,0,1,1);
      return;
    }
    const start = performance.now();
    function tick(now) {
      if (!track.isConnected) return;
      const t = still.matches || document.hidden ? 1 : ease((now - start) / 750);
      const box = {};
      for (const key of ['x','y','w','h']) box[key] = from[key] + (to[key]-from[key])*t;
      draw(box, Math.abs(dx), t, Math.sign(dx));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  select(initial, true);
  const observer = window.ResizeObserver && new ResizeObserver(() => select(target, true));
  observer?.observe(track);
  return {
    select,
    destroy() {
      disposed=true;
      for (const [node,type,fn] of events) node.removeEventListener?.(type,fn);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      layer?.remove();
      svg.remove();
    }
  };
}
