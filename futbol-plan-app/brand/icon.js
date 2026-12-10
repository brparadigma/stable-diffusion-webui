const { chromium } = require('playwright'); const fs=require('fs');
const FD='/home/user/stable-diffusion-webui/futbol-plan-app/assets/fonts/';
const f64=f=>'data:font/ttf;base64,'+fs.readFileSync(FD+f).toString('base64');
const CSS=`@font-face{font-family:IS;src:url(${f64('InstrumentSans.ttf')});font-weight:400 700}@font-face{font-family:BIT;src:url(${f64('BitcountGridSingle.ttf')});font-weight:100 900}
html,body{margin:0;background:transparent}svg text{font-family:IS;font-weight:700}`;
const bub=(x,y,t,c)=>`<text x="${x}" y="${y}" font-size="168" fill="${c}" stroke="${c}" stroke-width="20" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" style="letter-spacing:-.02em">${t}</text>`;
const letters=c=>bub(131,190,'2',c)+bub(268,190,'B',c)+bub(131,336,'2',c)+bub(268,336,'R',c);
// placa de 320 dentro de 400 → la escalo para que ocupe ~62dp de 108dp
const badge=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="432" height="432"><defs><mask id="m"><rect width="400" height="400" fill="#fff"/>${letters('#000')}</mask></defs>
 <g transform="translate(200 200) scale(.775) translate(-200 -200)"><rect x="40" y="40" width="320" height="320" rx="58" fill="#FCF9F2" mask="url(#m)"/>
 <text x="58" y="72" font-family="BIT" font-size="12" fill="#161616" font-weight="700">BR</text><text x="342" y="72" font-family="BIT" font-size="12" fill="#161616" text-anchor="end" font-weight="700">22</text></g></svg>`;
(async()=>{const b=await chromium.launch(); const p=await (await b.newContext({viewport:{width:432,height:432}})).newPage();
 await p.setContent(`<style>${CSS}</style>${badge}`); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(200);
 await p.screenshot({path:'/tmp/claude-0/brand/ic_fg.png',omitBackground:true,clip:{x:0,y:0,width:432,height:432}});
 // vista previa como ícono de Samsung (squircle) con el fondo gradiente
 await p.setViewportSize({width:300,height:300});
 const fg='data:image/png;base64,'+fs.readFileSync('/tmp/claude-0/brand/ic_fg.png').toString('base64');
 await p.setContent(`<style>body{margin:0;background:#161616;display:grid;place-items:center;height:300px}.ic{width:216px;height:216px;border-radius:30%;overflow:hidden;background:linear-gradient(135deg,#D33535,#734398 55%,#0C1437);position:relative}.ic img{position:absolute;inset:-24px;width:264px;height:264px}</style><div class="ic"><img src="${fg}"></div>`);
 await p.screenshot({path:'/tmp/claude-0/brand/icon-preview.png'}); await b.close();})();
