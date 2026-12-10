// Letras modulares BR22 sobre una grilla de 100 × 120 (unidad = 10). Bloques, cuartos de círculo, diagonales y perforaciones.
const W=100, H=120;
const G={
  // B: barra + dos panzas semicirculares, con dos perforaciones
  B:`<path d="M0 0H62A30 30 0 0 1 62 60A30 30 0 0 1 62 120H0Z"/>`,
  Bh:[[42,30],[42,90]],
  // R: panza arriba con perforación y pierna en diagonal que llena el cuadrante de abajo
  R:`<path d="M0 0H64A30 30 0 0 1 72 59L100 120H54L36 74V120H0Z"/>`,
  Rh:[[44,30]],
  // 2: gancho superior con esquina redonda, diagonal y base recta
  T:`<path d="M0 0H50A50 50 0 0 1 100 50V60L52 92H100V120H0V90L48 58H0Z"/>`,
  Th:[[46,29]]
};
const hole=(x,y,r=12)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
function glyph(ch,x,y,fill,holeFill){
  const k=ch==='2'?'T':ch;
  const holes=(G[k+'h']||[]).map(([hx,hy])=>hole(hx,hy)).join('');
  return `<g transform="translate(${x} ${y})"><g fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round">${G[k]}</g><g fill="${holeFill}">${holes}</g></g>`;
}
// bloque horizontal y cuadrado; gap = separación entre módulos
function lockH(fill,holeFill,gap=9){ return {w:4*W+3*gap,h:H,svg:['B','R','2','2'].map((c,i)=>glyph(c,i*(W+gap),0,fill,holeFill)).join('')}; }
function lockS(fill,holeFill,gap=9){ return {w:2*W+gap,h:2*H+gap,svg:glyph('B',0,0,fill,holeFill)+glyph('R',W+gap,0,fill,holeFill)+glyph('2',0,H+gap,fill,holeFill)+glyph('2',W+gap,H+gap,fill,holeFill)}; }
module.exports={lockH,lockS,W,H};
