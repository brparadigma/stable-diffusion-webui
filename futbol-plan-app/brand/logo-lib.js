const LG={B:'M0 0H62A30 30 0 0 1 62 60A30 30 0 0 1 62 120H0Z',R:'M0 0H64A30 30 0 0 1 72 59L100 120H54L36 74V120H0Z',T:'M0 0H50A50 50 0 0 1 100 50V60L52 92H100V120H0V90L48 58H0Z'};
const LH={B:[[42,30],[42,90]],R:[[44,30]],T:[[46,29]]};
let _lgN=0;
function logoSvg(layout,fill,cls,attrs){ const id='lg'+(++_lgN), gap=9, W=100, H=120;
  const pos=layout==='h'?[['B',0,0],['R',W+gap,0],['T',2*(W+gap),0],['T',3*(W+gap),0]]:[['B',0,0],['R',W+gap,0],['T',0,H+gap],['T',W+gap,H+gap]];
  const w=layout==='h'?4*W+3*gap:2*W+gap, h=layout==='h'?H:2*H+gap;
  const holes=pos.map(([k,x,y])=>LH[k].map(([hx,hy])=>`<circle cx="${x+hx}" cy="${y+hy}" r="12" fill="#000"/>`).join('')).join('');
  const shapes=pos.map(([k,x,y])=>`<path transform="translate(${x} ${y})" d="${LG[k]}"/>`).join('');
  return `<svg class="${cls||''}" ${attrs||''} viewBox="-4 -4 ${w+8} ${h+8}" aria-label="BR22"><defs><mask id="${id}"><rect x="-10" y="-10" width="${w+20}" height="${h+20}" fill="#fff"/>${holes}</mask></defs><g mask="url(#${id})" fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round">${shapes}</g></svg>`; }
if(typeof module!=='undefined') module.exports={logoSvg,LG,LH};
