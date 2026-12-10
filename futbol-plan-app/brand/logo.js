const { chromium } = require('playwright'); const fs=require('fs');
const FD='/home/user/stable-diffusion-webui/futbol-plan-app/assets/fonts/';
const f64=f=>'data:font/ttf;base64,'+fs.readFileSync(FD+f).toString('base64');
const CSS=`@font-face{font-family:IS;src:url(${f64('InstrumentSans.ttf')});font-weight:400 700;font-stretch:75% 100%}
@font-face{font-family:ISI;src:url(${f64('InstrumentSans-Italic.ttf')});font-weight:400 700;font-stretch:75% 100%;font-style:italic}
@font-face{font-family:BIT;src:url(${f64('BitcountGridSingle.ttf')});font-weight:100 900}
@font-face{font-family:SER;src:url(${f64('InstrumentSerif-Italic.ttf')});font-style:italic}
body{margin:0;background:#161616;display:flex;gap:28px;padding:28px;flex-wrap:wrap;width:1100px}
.box{display:flex;flex-direction:column;gap:10px;align-items:center;color:#FCF9F2;font:14px IS}
svg text{font-family:IS;font-weight:700}`;
// letras infladas: trazo grueso redondeado del mismo color que el relleno
const bub=(x,y,t,size,col,sw,anchor='middle',stretch='100%')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${col}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" text-anchor="${anchor}" style="font-stretch:${stretch};letter-spacing:-.02em">${t}</text>`;
const grad=(id)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D33535"/><stop offset=".55" stop-color="#734398"/><stop offset="1" stop-color="#0C1437"/></linearGradient>`;
function A(bg='#161616'){ // badge crema con letras caladas 2B / 2R
  return `<svg viewBox="0 0 400 400" width="300"><defs>${grad('gA')}</defs><rect width="400" height="400" fill="${bg}"/>
  <rect x="40" y="40" width="320" height="320" rx="58" fill="#FCF9F2"/>
  ${bub(131,190,'2',168,bg,20)}${bub(268,190,'B',168,bg,20)}${bub(131,336,'2',168,bg,20)}${bub(268,336,'R',168,bg,20)}
  <text x="58" y="72" font-family="BIT" font-size="12" fill="#D33535" font-weight="700">BR</text><text x="342" y="72" font-family="BIT" font-size="12" fill="#D33535" text-anchor="end" font-weight="700">22</text></svg>`; }
function B(){ // fondo gradiente que se ve a través de las letras
  return `<svg viewBox="0 0 400 400" width="300"><defs>${grad('gB')}<mask id="mB"><rect width="400" height="400" fill="#fff"/>
   ${bub(131,190,'2',168,'#000',20)}${bub(268,190,'B',168,'#000',20)}${bub(131,336,'2',168,'#000',20)}${bub(268,336,'R',168,'#000',20)}</mask></defs>
  <rect width="400" height="400" fill="url(#gB)"/><rect x="40" y="40" width="320" height="320" rx="58" fill="#FCF9F2" mask="url(#mB)"/>
  <text x="58" y="72" font-family="BIT" font-size="12" fill="#161616" font-weight="700">BR</text><text x="342" y="72" font-family="BIT" font-size="12" fill="#161616" text-anchor="end" font-weight="700">22</text></svg>`; }
function C(){ // horizontal 2B2R
  return `<svg viewBox="0 0 520 260" width="390"><defs>${grad('gC')}</defs><rect width="520" height="260" fill="#161616"/>
  <rect x="30" y="40" width="460" height="180" rx="50" fill="url(#gC)"/>
  ${bub(260,190,'2B2R',150,'#FCF9F2',18,'middle','85%')}
  <text x="460" y="70" font-family="BIT" font-size="14" fill="#FCF9F2" text-anchor="end" font-weight="600">22</text></svg>`; }
(async()=>{const b=await chromium.launch(); const p=await (await b.newContext({viewport:{width:1100,height:400}})).newPage();
 await p.setContent(`<style>${CSS}</style><div class="box">${A()}<span>A · placa crema</span></div><div class="box">${B()}<span>B · gradiente por las letras</span></div><div class="box">${C()}<span>C · horizontal</span></div>`);
 await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
 await p.screenshot({path:'/tmp/claude-0/brand/logos-v1.png',fullPage:true}); await b.close();})();
