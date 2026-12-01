const $=i=>document.getElementById(i),cv=$('g'),c=cv.getContext('2d'),T=32,W=640,H=384,FN='"Courier New",monospace';
let city=0,xp=0,done=[0,0,0,0],mode='walk',now=0,fade=null,B=0,toastT=0,parts=[],held=[],run=0;
const P={x:4,y:8,px:4,py:8,sx:4,sy:8,dir:'down',mv:0,e:0,du:.13,alt:0},PR={x:10,y:7,f:0};
const cities=[
{n:'Office City',i:'🏙️',g:'#66b957',r:'#c8aa78',b:'#e7bd70',o:'#c65d45',a:'#56c8e8',d:'HQ',tag:'OFFICE',f:'Bug Docx',k:'#b03a5a',tr:[[1,1],[5,1],[8,1],[12,1],[17,1],[1,4],[5,5],[14,5],[18,3],[2,10],[6,10],[14,10],[18,10]],bl:[{x:2,y:2,w:3,h:2},{x:14,y:2,w:3,h:2}],qs:[
['Qual programa é usado para criar documentos de texto?',['Word','Excel','PowerPoint'],0],['Qual programa é usado para criar planilhas?',['Paint','Excel','Word'],1],['Qual programa é usado para apresentações?',['PowerPoint','Bloco de Notas','Calculadora'],0],['Qual extensão é comum em documentos do Word?',['.docx','.mp3','.png'],0],['O que é um atalho de teclado?',['Uma combinação de teclas','Um cabo','Um tipo de monitor'],0]]},
{n:'Hardware City',i:'🔧',g:'#65aa66',r:'#b5a58d',b:'#8ba3ae',o:'#425b76',a:'#53bfe0',d:'CHIP LAB',tag:'HARDWARE',f:'Bug Chip',k:'#d9822b',tr:[[1,2],[4,1],[8,2],[12,1],[18,1],[2,5],[6,4],[13,5],[17,4],[1,10],[7,10],[12,10],[18,9]],bl:[{x:2,y:3,w:3,h:2},{x:14,y:2,w:4,h:3}],qs:[
['Qual componente é conhecido como cérebro do computador?',['Monitor','Processador','Mouse'],1],['Qual componente armazena dados temporariamente?',['Memória RAM','Fonte','Gabinete'],0],['Qual componente conecta as peças do computador?',['Teclado','Placa-mãe','Caixa de som'],1],['Qual peça fornece energia ao computador?',['Fonte','SSD','Cooler'],0],['Qual dispositivo mostra as imagens?',['Monitor','Microfone','Roteador'],0]]},
{n:'Software City',i:'💿',g:'#70b8a1',r:'#c2b68b',b:'#a5c5d6',o:'#465e9a',a:'#50c7d9',d:'{ CODE }',tag:'SOFTWARE',f:'Bug Kernel',k:'#7a4fc9',tr:[[2,1],[6,1],[10,1],[16,1],[18,4],[1,5],[5,4],[12,5],[16,7],[2,10],[8,10],[13,10],[18,10]],bl:[{x:2,y:2,w:4,h:2},{x:14,y:2,w:3,h:2}],qs:[
['Qual destes é um sistema operacional?',['Excel','Linux','PowerPoint'],1],['Qual é a função de um antivírus?',['Proteger contra ameaças','Aumentar o monitor','Imprimir documentos'],0],['O que é necessário para instalar um programa?',['Um teclado novo','Um instalador','Uma caixa de som'],1],['Um navegador serve para…',['Acessar sites','Montar o computador','Carregar a bateria'],0],['O que é um aplicativo?',['Um programa que realiza tarefas','Uma peça física','Um cabo de rede'],0]]},
{n:'Network City',i:'🌐',g:'#65a6b9',r:'#b5b5a0',b:'#a3c6d8',o:'#32677e',a:'#48e2e8',d:'SERVER HUB',tag:'NETWORK',f:'Bug de Rede',k:'#2a9d8f',tr:[[1,1],[4,2],[9,1],[13,1],[18,2],[2,4],[6,5],[11,4],[16,5],[1,10],[5,10],[13,10],[18,9]],bl:[{x:2,y:2,w:3,h:2},{x:14,y:2,w:4,h:2}],qs:[
['O que é um endereço IP?',['Identificação de dispositivo na rede','Um tipo de monitor','Um programa de texto'],0],['Qual equipamento distribui conexões de rede?',['Impressora','Roteador','Teclado'],1],['Qual serviço traduz nomes de domínio?',['USB','HDMI','DNS'],2],['O que a internet conecta?',['Redes e dispositivos','Somente impressoras','Apenas teclados'],0],['Qual cabo é muito usado em redes Ethernet?',['Cabo de par trançado','Cabo de energia','Cabo de áudio'],0]]}];
const npcs=[
[{x:7,y:8,name:'Ana',sh:'#e85d75',line:'Oi! No escritório usamos editores de texto e planilhas.'},{x:15,y:8,name:'Caio',sh:'#f0a43c',line:'Dica: atalhos de teclado agilizam o trabalho!'}],
[{x:6,y:8,name:'Beto',sh:'#8b6de0',line:'O processador executa instruções do computador.'},{x:16,y:7,name:'Lia',sh:'#ed6b32',line:'A memória RAM guarda dados temporários.'}],
[{x:7,y:7,name:'Nina',sh:'#dc65c5',line:'Software é a parte lógica do computador.'},{x:15,y:8,name:'Ivo',sh:'#3c9bdb',line:'Atualize seus programas para corrigir falhas.'}],
[{x:6,y:7,name:'Ravi',sh:'#46c5b0',line:'O roteador ajuda a conectar dispositivos.'},{x:16,y:8,name:'Mia',sh:'#d8b84a',line:'DNS traduz nomes de domínio em endereços IP.'}]];
/* ---------- util ---------- */
const R=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
let SC=.8;const FS=z=>Math.max(z,(8+z*.35)*SC);const tx=(s,x,y,k='#383838',a='left',z=18)=>{c.font='bold '+FS(z)+'px '+FN;c.textAlign=a;c.fillStyle='#0003';c.fillText(s,x+1,y+1);c.fillStyle=k;c.fillText(s,x,y)};
const oval=(x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
let AC;function snd(f,d=.08,t='square',v=.05,s=0){if(mute)return;try{AC=AC||new AudioContext();if(AC.state=='suspended')AC.resume();let o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+s;o.type=t;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const jingle=a=>a.forEach((f,i)=>snd(f,.14,'square',.05,i*.1));
function burst(x,y,k,n,v=60){for(let i=0;i<n;i++){let a=Math.random()*6.28,s=Math.random()*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,l:1,k})}}
function box(x,y,w,h){R(x,y,w,h,'#38405a');R(x+3,y+3,w-6,h-6,'#f8f8f8');R(x+5,y+5,w-10,h-10,'#6a7fb8');R(x+7,y+7,w-14,h-14,'#fbfbfb')}
const lvl=()=>1+Math.floor(xp/150);
function hud(){let p=cities[city];$('ct').textContent=p.i+' '+p.n;$('lv').textContent='⭐ Nv.'+lvl()+' · '+xp+' XP';$('rg').textContent='📍 Região '+(city+1)+'/4';$('xb').style.width=(xp%150)/1.5+'%'}
function addXp(n){let o=lvl();xp+=n;hud();if(lvl()>o){jingle([523,659,784,1047]);toast('⭐ NÍVEL '+lvl()+'!')}}
const toast=s=>toastT={s,t:0};
/* ---------- mundo ---------- */
function ground(p){R(0,0,W,H,p.g);for(let i=0;i<20;i++)for(let j=0;j<12;j++){if((i+j)%2)R(i*T,j*T,T,T,'#ffffff0f');if(!((i*7+j*11)%13)){R(i*T+8,j*T+8,3,3,'#b5df79');R(i*T+11,j*T+6,2,5,'#b5df79')}if(!((i*5+j*3)%17)){let f=Math.floor(now/600+i)%2;R(i*T+20,j*T+24-f,2,4,'#3b8f3b');R(i*T+19,j*T+20-f,4,4,i%2?'#fff':'#ffd84a')}}
R(0,192,W,40,p.r);R(0,192,W,3,'#0002');R(0,229,W,3,'#0002');R(288,0,40,H,p.r);R(288,0,3,H,'#0002');R(325,0,3,H,'#0002');for(let i=0;i<W;i+=64)R(i,210,25,3,'#f4e3a8')}
function tree(x,y){let px=x*T,py=y*T,s=Math.sin(now/800+x*2)*1.2;c.fillStyle='#0003';oval(px+16,py+31,13,4);R(px+12,py+17,9,15,'#70452c');R(px+12,py+17,3,15,'#8a5a38');R(px+2+s,py+4,28,22,'#1f6b32');R(px+6+s,py-2,20,20,'#2f9244');R(px+8+s,py+3,8,6,'#72d76a');R(px+18+s,py+12,7,5,'#237c36')}
function bld(b,p){let x=b.x*T,y=b.y*T,w=b.w*T,h=b.h*T;R(x-4,y+14,w+8,h+8,'#0004');R(x,y,w,h,p.b);for(let j=16;j<h;j+=12)R(x,y+j,w,1,'#0001');R(x-5,y-10,w+10,15,p.o);R(x-5,y-10,w+10,4,'#fff3');R(x-5,y+3,w+10,2,'#0003');
for(let wx=8;wx<w-8;wx+=30){let lit=Math.sin(now/900+wx+x)>.2;R(x+wx,y+12,18,19,lit?'#ffe9a0':'#538eae');R(x+wx,y+12,18,3,'#d9f0ff');R(x+wx+8,y+12,2,19,'#0003');R(x+wx-1,y+31,20,3,'#0004')}
R(x+w/2-8,y+h-28,16,28,'#80563c');R(x+w/2-6,y+h-26,12,24,'#9a6b48');R(x+w/2+3,y+h-14,3,3,'#ffd84a');tx(p.tag,x+w/2,y-16,'#fff','center',10)}
function decor(p){[[3,4],[15,4]].forEach(([i,j],k)=>{let x=i*T,y=j*T,on=Math.floor(now/400+k)%2;R(x,y+12,k?44:76,9,'#80502d');R(x+5,y+21,5,9,'#573b29');R(x+30,y+21,5,9,'#573b29');R(x+9,y,23,15,'#293b50');R(x+12,y+3,17,9,p.a);R(x+14,y+5+on*3,10,2,'#fff9');R(x+2,y+14,3,3,on?'#6f6':'#f66')});tx(p.d,320,45,'#fff','center',11)}
function spr(x,y,d,f,o){let s=d=='left'||d=='right',l=f==1?-2:0,r=f==2?-2:0,K='#26384b';c.fillStyle='#0003';oval(x+16,y+31,10,4);y+=o.b||0;
R(x+9,y+26+l,6,5,o.p);R(x+17,y+26+r,6,5,o.p);R(x+9,y+30+l,6,2,'#222');R(x+17,y+30+r,6,2,'#222');R(s?x+10:x+8,y+14,s?12:16,12,o.s);
if(s){let a=f==1?-3:f==2?3:0;R(x+14+a,y+15,5,9,o.s);R(x+14+a,y+23,5,3,o.k)}else{R(x+4,y+15,4,9,o.s);R(x+24,y+15,4,9,o.s);R(x+4,y+23,4,3,o.k);R(x+24,y+23,4,3,o.k)}
if(o.t&&!s)R(x+15,y+15,3,8,o.t);R(x+9,y+3,14,12,o.k);
if(d=='up')R(x+8,y+2,16,13,o.h);else{R(x+8,y+2,16,5,o.h);if(d=='down'){R(x+8,y+2,2,9,o.h);R(x+22,y+2,2,9,o.h)}else R(d=='left'?x+16:x+8,y+2,8,11,o.h)}
if(o.c){R(x+8,y+1,16,5,o.c);if(d=='down')R(x+8,y+5,16,2,o.v);if(d=='left')R(x+3,y+5,10,2,o.v);if(d=='right')R(x+19,y+5,10,2,o.v)}
if(d=='down'){R(x+12,y+9,2,3,K);R(x+19,y+9,2,3,K);if(o.g){R(x+10,y+8,6,1,'#222');R(x+17,y+8,6,1,'#222')}}else if(s)R(d=='left'?x+11:x+20,y+9,2,3,K)}
const look=n=>['down','down','left','down','right','down'][Math.floor(now/2000+n.x)%6],dirTo=(a,b)=>{let dx=b.x-a.x,dy=b.y-a.y;return Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up'};
const PL={p:'#34445c',s:'#2474b9',k:'#edbd8c',h:'#533522',c:'#d83a3a',v:'#a11'};
function portal(){let x=18*T+16,y=6*T+16,o=done[city];c.save();c.translate(x,y);R(-16,-16,32,32,'#514b78');R(-12,-12,24,24,o?'#0a2a3a':'#2c2f40');
if(o){for(let k=0;k<3;k++){c.save();c.rotate(now/400*(k%2?-1:1)+k);c.strokeStyle=['#52e9f5','#a0fff0','#fff'][k];c.lineWidth=2;c.strokeRect(-10+k*3,-10+k*3,20-k*6,20-k*6);c.restore()}if(Math.random()<.2)parts.push({x:18*T+8+Math.random()*16,y:6*T+24,vx:0,vy:-35,l:1,k:'#7ff'})}else{R(-4,-2,8,7,'#999');R(-3,-7,2,5,'#999');R(1,-7,2,5,'#999')}
c.restore();tx('SAÍDA',x,6*T-5,'#fff','center',9)}
function world(p){ground(p);p.tr.forEach(t=>tree(...t));p.bl.forEach(b=>bld(b,p));decor(p);portal();
let pb=P.mv?-Math.abs(Math.sin(P.e/P.du*Math.PI))*2:Math.sin(now/450)*.6;
[...npcs[city].map(n=>({n,y:n.y*T})),{n:PR,y:PR.y*T,pr:1},{n:P,y:P.py*T,pl:1}].sort((a,b)=>a.y-b.y).forEach(e=>{let n=e.n;
if(e.pl)spr(P.px*T,P.py*T,P.dir,P.mv?(P.alt?1:2):0,{...PL,b:pb});
else if(e.pr){spr(PR.x*T,PR.y*T,PR.f||'down',0,{p:'#27364c',s:'#e6e9ec',k:'#e8bb91',h:'#c8ccd0',t:'#c33',g:1,b:Math.sin(now/400)*1.1});tx('PROF.',PR.x*T+16,PR.y*T-5,'#fff','center',9);if(!done[city])tx('!',PR.x*T+16,PR.y*T-16-Math.abs(Math.sin(now/250))*5,'#ffd84a','center',20)}
else{spr(n.x*T,n.y*T,n.f||look(n),0,{p:'#34445c',s:n.sh,k:'#e8bb91',h:'#46352b',b:Math.sin(now/350+n.x)*1.2});if(Math.abs(P.x-n.x)+Math.abs(P.y-n.y)<=3)tx(n.name,n.x*T+16,n.y*T-5,'#fff','center',9)}});
c.fillStyle='#0000000c';for(let i=0;i<3;i++)oval(((now/60+i*260)%900)-130,80+i*110,90,38);
if(!D.on)tx(done[city]?'VÁ ATÉ A SAÍDA ▶':'ENCONTRE O PROFESSOR',320,370,'#fff','center',12)}
/* ---------- batalha (chamado) ---------- */
function bug(x,y,s,k,v){if(v==2)return bug0(x,y,s,k);c.save();c.translate(x,y);c.scale(s,s);let b=Math.sin(now/280)*2,E=(a,e)=>{R(a-4,e+b,8,8,'#fff');R(a-2,e+2+b,4,4,'#c00')};
if(v==0){R(-18,-24+b,36,46,'#f4f4f4');R(-18,-24+b,36,4,k);c.fillStyle='#ccc';c.beginPath();c.moveTo(8,-24+b);c.lineTo(18,-24+b);c.lineTo(18,-14+b);c.fill();for(let i=0;i<3;i++)R(-12,8+i*5+b,24-i*6,2,'#999');E(-8,-10);E(4,-10);R(-28,-2+b+Math.sin(now/150)*3,10,3,k);R(18,-2+b-Math.sin(now/150)*3,10,3,k)}
else if(v==1){for(let i=0;i<5;i++){R(-14+i*7,-26+b,3,7,'#d8b84a');R(-14+i*7,19+b,3,7,'#d8b84a');R(-26,-14+i*7+b,7,3,'#d8b84a');R(19,-14+i*7+b,7,3,'#d8b84a')}R(-20,-20+b,40,40,'#2a2f3a');R(-15,-15+b,30,30,k);E(-9,-8);E(3,-8);R(-8,8+b,16,3,'#222')}
else{R(-26,-2+b,52,22,'#2c3e50');R(-26,-6+b,52,5,k);R(-20,-30+b,3,24,'#222');R(17,-30+b,3,24,'#222');E(-12,3);E(4,3);for(let i=0;i<4;i++){R(-18+i*12,17+b,4,10+Math.sin(now/200+i)*4,k);R(-16+i*12,13+b,3,3,Math.floor(now/250+i)%2?'#6f6':'#f66')}}
c.restore()}
function bug0(x,y,s,k){c.save();c.translate(x,y);c.scale(s,s);let b=Math.sin(now/280)*2;for(let i=-1;i<2;i++){R(-24,i*8+2+b,9,3,'#222');R(15,i*8+2+b,9,3,'#222')}
c.fillStyle=k;oval(0,b,18,15);R(-1,-14+b,2,28,'#0005');R(-10,-6+b,5,5,'#0004');R(6,2+b,5,5,'#0004');c.fillStyle='#222';c.beginPath();c.arc(0,-14+b,9,0,7);c.fill();
R(-5,-17+b,4,4,'#fff');R(2,-17+b,4,4,'#fff');R(-4,-16+b,2,2,'#c00');R(3,-16+b,2,2,'#c00');c.strokeStyle='#222';c.beginPath();c.moveTo(-4,-22+b);c.lineTo(-10,-30+b);c.moveTo(4,-22+b);c.lineTo(10,-30+b);c.stroke();c.restore()}
function battleScr(p){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe6f7');g.addColorStop(.55,p.g);g.addColorStop(1,'#2a5a3a');c.fillStyle=g;c.fillRect(0,0,W,H);
c.fillStyle='#0003';oval(500,158,110,20);oval(110,278,90,18);
let sh=B.sh>0?(Math.random()-.5)*12:0,vis=B.dead?Math.max(0,1-B.dead*1.2):1;if(vis>0&&!(B.fl>0&&Math.floor(now/60)%2)){c.globalAlpha=vis;bug(500+sh,118,2.4*vis,p.k,city);c.globalAlpha=1}
c.save();c.translate(46,150);c.scale(4,4);spr(0,0,'up',0,{...PL,b:Math.sin(now/450)*.5});c.restore();
box(16,16,340,70);tx(p.f.toUpperCase()+'  Nv.'+(5+city*5),34,46,'#383838','left',16);tx('HP',34,74,'#e08a1a','left',13);let q=B.hd/5;R(76,62,260,12,'#383838');R(78,64,256,8,'#ddd');R(78,64,256*q,8,q>.5?'#3c3':q>.2?'#eb3':'#e33')}
function endScr(){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1330');g.addColorStop(1,'#27406e');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<40;i++)R((i*97)%W,(i*53)%250,2,2,Math.floor(now/300+i)%3?'#fff':'#789');
tx('🏆 VOCÊ VENCEU!',320,130,'#ffd86b','center',34);tx('Mestre da Tecnologia da Informação',320,170,'#fff','center',16);tx('⭐ '+xp+' XP · Nível '+lvl(),320,215,'#9ff','center',22);tx('As quatro regiões foram conquistadas!',320,250,'#fff','center',14);if(Math.floor(now/500)%2)tx('Aperte A para jogar de novo',320,330,'#ffd86b','center',14)}
/* ---------- diálogo e menu ---------- */
const D={on:0,pg:[],i:0,ch:0,cb:0,ask:0},M={on:0,o:[],s:0,cb:0,x:232,y:0};
function wrap(s,w){c.font='bold '+FS(18)+'px '+FN;let o=[],l='';s.split(' ').forEach(x=>{let t=l?l+' '+x:x;if(c.measureText(t).width>w&&l){o.push(l);l=x}else l=t});o.push(l);return o}
function say(a,cb){D.pg=[];[].concat(a).forEach(s=>{let l=wrap(s,570);for(let i=0;i<l.length;i+=2)D.pg.push(l.slice(i,i+2))});D.i=0;D.ch=0;D.cb=cb;D.on=1;D.ask=0}
function ask(t,o,cb){say(t);D.ask={o,cb}}
const tot=()=>D.pg[D.i].join('').length;
function adv(){if(D.ch<tot()){D.ch=tot();return}if(D.i<D.pg.length-1){D.i++;D.ch=0;snd(600,.03);return}if(D.ask)return;D.on=0;let f=D.cb;D.cb=0;f&&f()}
function pick(){let a=D.ask,i=M.s;M.on=0;D.on=0;D.ask=0;snd(784,.08);a.cb(i)}
let lh=1,bh=1,by=1;function drawUI(){lh=Math.max(30,FS(18)*1.3);bh=lh*2+30;by=H-4-bh;if(D.on){box(8,by,624,bh);let r=Math.floor(D.ch);D.pg[D.i].forEach((s,i)=>{tx(s.slice(0,Math.max(0,r)),28,by+18+FS(18)+i*lh);r-=s.length});if(D.ch>=tot()&&!D.ask&&Math.floor(now/350)%2)tx('▼',600,by+bh-14,'#d33','center',16)}
if(M.on){let mz=FS(16),n=M.o.length,rh=Math.max(30,mz*1.45),h=n*rh+24,y=by-8-h,w=70;c.font='bold '+mz+'px '+FN;M.o.forEach(o=>w=Math.max(w,c.measureText(o).width+76));M.x=Math.max(8,632-w);M.y=y;M.rh=rh;box(M.x,y,w,h);M.o.forEach((o,i)=>{tx(o,M.x+44,y+18+mz+i*rh,'#383838','left',16);if(i==M.s&&Math.floor(now/300)%3)tx('▶',M.x+18,y+18+mz+i*rh,'#d33','left',16)})}}
/* ---------- transições ---------- */
function trans(mid,fl){fade={t:0,mid,fl,m:0};snd(300,.3,'sawtooth',.04)}
const fq=()=>{let p=fade.t/(fade.fl?1.1:.8),s=fade.fl?.3:0;return(p-s)/(1-s)};
function drawFade(){let q=fq();if(q<0){if(Math.floor(fade.t*14)%2)R(0,0,W,H,'#fff');return}c.fillStyle='#000';c.beginPath();c.rect(0,0,W,H);c.arc(mode=='walk'?P.px*T+16:320,mode=='walk'?P.py*T+16:150,Math.abs(1-2*Math.min(1,q))*460,0,7);c.fill('evenodd')}
/* ---------- regras ---------- */
function blocked(x,y){let p=cities[city];return x<0||y<0||x>=20||y>=12||p.tr.some(t=>t[0]==x&&t[1]==y)||p.bl.some(b=>x>=b.x-1&&x<=b.x+b.w&&y>=b.y-1&&y<=b.y+b.h)||(x==PR.x&&y==PR.y)||npcs[city].some(n=>n.x==x&&n.y==y)}
function tryMove(k){if(P.mv||D.on||M.on||fade||mode!='walk')return;let dx=k=='l'?-1:k=='r'?1:0,dy=k=='u'?-1:k=='d'?1:0,nx=P.x+dx,ny=P.y+dy;P.dir=k=='l'?'left':k=='r'?'right':k=='u'?'up':'down';
if(nx==18&&ny==6){if(done[city])next();else say('Complete as missões desta cidade antes de avançar!');return}
if(blocked(nx,ny))return;P.sx=P.px;P.sy=P.py;P.e=0;P.x=nx;P.y=ny;P.mv=1;P.alt=!P.alt;P.du=run?.075:.13;snd(P.alt?200:240,.04,'triangle',.04);burst(P.sx*T+16,P.sy*T+30,'#d8c9a0',3,25)}
function interact(){let p=cities[city],n=npcs[city].find(n=>Math.abs(P.x-n.x)+Math.abs(P.y-n.y)<=1),d=Math.abs(P.x-PR.x)+Math.abs(P.y-PR.y),pd=Math.abs(P.x-18)+Math.abs(P.y-6),clr=()=>npcs[city].forEach(n=>n.f=0);
if(n){n.f=dirTo(n,P);return say(n.name+': '+n.line,clr)}
if(d<=2){PR.f=dirTo(PR,P);if(done[city])return say('Professor: Parabéns! Você já dominou esta região. Siga para o portal!',()=>PR.f=0);return ask('Professor: Bem-vindo a '+p.n+'! Há um chamado urgente aqui. Vamos resolver?',['Sim, vamos!','Agora não'],i=>{PR.f=0;i?say('Professor: Volte quando estiver pronto!'):battle()})}
say(pd<=2?(done[city]?'O portal está aberto! Entre nele para seguir sua aventura.':'O portal está bloqueado. Você precisa concluir as missões!'):'Explore a cidade e procure o professor!')}
function battle(){trans(()=>{mode='battle';B={hp:5,hd:5,q:0,sh:0,fl:0,dead:0};say(['Um '+cities[city].f+' selvagem apareceu!','Responda as 5 missões para resolver o chamado!'],nextQ)},1)}
function nextQ(){let p=cities[city];if(B.q>=5)return win();let Q=p.qs[B.q];ask('Missão '+(B.q+1)+'/5: '+Q[0],Q[1],i=>{if(i==Q[2]){addXp(50);B.hp--;B.fl=.5;burst(500,118,'#ffe14a',26,130);jingle([784,988,1175]);say('Resposta correta! O bug perdeu energia! +50 XP',()=>{B.q++;nextQ()})}else{B.sh=.5;snd(110,.35,'sawtooth',.06);say('Ops! A resposta certa era: '+Q[1][Q[2]]+'. Estude e continue!',()=>{B.q++;nextQ()})}})}
function win(){B.hp=0;B.dead=.01;jingle([523,659,784,1047,1319]);say(['O '+cities[city].f+' foi derrotado!','Chamado resolvido! +100 XP'],()=>{addXp(100);done[city]=1;trans(()=>{mode='walk';B=0;say('Missões concluídas! O portal foi desbloqueado. Encontre a saída!')},0)})}
function next(){if(city==3)return startBoss();jingle([392,523,659]);trans(()=>{city++;P.x=P.px=4;P.y=P.py=8;P.mv=0;PR.x=10;PR.y=7;hud();toast(cities[city].i+' '+cities[city].n.toUpperCase());say('Você chegou a '+cities[city].n+'! Encontre o professor e complete as 5 missões.')},0)}
function reset(){city=0;xp=0;done=[0,0,0,0];P.x=P.px=4;P.y=P.py=8;hud();startCut()}
/* ---------- entrada ---------- */
const KM={arrowup:'u',w:'u',arrowdown:'d',s:'d',arrowleft:'l',a:'l',arrowright:'r',d:'r',' ':'a',enter:'a',z:'a',shift:'b',x:'b'};
function act(){snd(660,.04);if(fade)return;if(M.on)return pick();if(D.on)return adv();if(mode=='title')return startCut();if(mode=='cut'){if(Cu.t>1){Cu.t=Math.max(Cu.t,6.6);Cu.n=Math.max(Cu.n,2)}return}if(mode=='boss')return swing();if(mode=='end')return reset();if(mode=='walk')interact()}
function down(k){if(!held.includes(k))held.push(k);if(k=='a')act();else if(M.on&&(k=='u'||k=='d')){M.s=(M.s+(k=='d'?1:-1)+M.o.length)%M.o.length;snd(500,.03)}else tryMove(k)}
const up=k=>held=held.filter(x=>x!=k);
addEventListener('keydown',e=>{if(e.key=='m'||e.key=='M')return $('mt').click();let k=KM[e.key.toLowerCase()];if(!k)return;e.preventDefault();if(!e.repeat)down(k)});
addEventListener('keyup',e=>{let k=KM[e.key.toLowerCase()];k&&up(k)});
document.querySelectorAll('[data-k]').forEach(b=>{let k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();down(k)});['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>up(k)))});
cv.addEventListener('pointerdown',e=>{let r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(M.on){let i=Math.floor((y-M.y-12)/M.rh);if(x>M.x&&i>=0&&i<M.o.length){M.s=i;act()}}else if(D.on||mode=='end'||mode=='cut'||mode=='title')act()});
/* ---------- chefe final ---------- */
let Bo=0;const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const newBoss=()=>({x:304,y:300,dir:'up',hp:4,inv:0,hits:0,ph:'atk',t:0,at:11,heat:0,tm:1.5,L:[],S:[],sw:0,cd:0,dash:0,dcd:0,stun:0,shk:0,on:1,dead:0,hot:4,db:0});
function startBoss(){jingle([392,330,262]);trans(()=>{mode='boss';Bo=newBoss();Bo.on=0;$('ct').textContent='💻 Sala do Servidor';$('rg').textContent='📍 Chefe final';say(['MEGA PC: SISTEMA INVADIDO! VOCÊ SERÁ DELETADO!','Desvie dos lasers com as setas (B dá um impulso). Quando ele SUPERAQUECER, corra até ele e use A para dar uma martelada!','São necessárias 5 marteladas. Boa sorte!'],()=>Bo.on=1)},1)}
function pattern(){let b=Bo,h=b.hits,n=2+(h>>1),k=Math.floor(Math.random()*(h>1?5:h?4:3)),w=Math.max(.5,.9-h*.08);
if(k==0)for(let i=0;i<n;i++)b.L.push({k:'h',p:rnd(190,360),t:0,w});
else if(k==1){b.L.push({k:'v',p:b.x+16,t:0,w});for(let i=1;i<n;i++)b.L.push({k:'v',p:rnd(30,610),t:0,w})}
else if(k==2)for(let i=0;i<3+h;i++)b.S.push({x:320,y:120,vx:0,vy:0,d:i*.25,aim:1,sp:190+h*25});
else if(k==3){if(!b.L.some(l=>l.k=='r'))b.L.push({k:'r',t:0,s:1.3+h*.1,w:.9,dur:5})}
else{let g=Math.floor(Math.random()*4);[200,248,296,344].forEach((y,i)=>i!=g&&b.L.push({k:'h',p:y,t:0,w:w+.15}))}}
function hurt(){let b=Bo;if(b.inv>0)return;b.hp--;b.inv=1.4;b.shk=.3;snd(100,.3,'sawtooth',.07);burst(b.x+16,b.y+20,'#f55',14,100);if(b.hp<=0){b.on=0;b.L=[];b.S=[];say('Seu sistema travou! Mas você pode tentar de novo.',()=>trans(()=>{Bo=newBoss()},1))}}
function swing(){let b=Bo;if(!b||!b.on||b.cd>0)return;b.sw=.28;b.cd=.55;snd(260,.12,'sawtooth',.05);let cx=b.x+16,cy=b.y+20;
if(b.ph=='hot'&&cx>205&&cx<435&&cy<196){b.hits++;b.hp=Math.min(4,b.hp+1);b.L=[];b.S=[];b.stun=.8;b.shk=.5;burst(320,100,'#ffe14a',40,160);jingle([392,523,784]);if(b.hits>=5){b.on=0;b.dead=.01;b.ph='dead';return}toast('🔨 MARTELADA '+b.hits+'/5!');b.ph='atk';b.t=0;b.tm=1.7;b.heat=0;b.at=Math.max(6,11-b.hits*1.2)}}
function bossUp(dt){let b=Bo,K=k=>held.includes(k),dx=K('r')-K('l'),dy=K('d')-K('u');['inv','sw','cd','dcd','stun','shk'].forEach(k=>b[k]=Math.max(0,b[k]-dt));
if(K('b')&&b.dcd<=0&&(dx||dy)){b.dash=.15;b.dcd=.9;snd(500,.1,'triangle',.05)}
let sp=(b.dash>0?430:150)*(dx&&dy?.707:1);b.dash-=dt;b.x=clamp(b.x+dx*sp*dt,8,600);b.y=clamp(b.y+dy*sp*dt,152,348);b.mvg=dx||dy;if(dx)b.dir=dx>0?'right':'left';else if(dy)b.dir=dy>0?'down':'up';
let cx=b.x+16,cy=b.y+20;
if(b.ph=='atk'){b.t+=dt;b.heat=Math.min(1,b.t/b.at);if((b.tm-=dt)<=0&&b.t<b.at-1){pattern();b.tm=Math.max(.95,1.9-b.hits*.2)}if(b.t>=b.at&&!b.L.length){b.ph='hot';b.t=0;b.hot=Math.max(2.3,4.3-b.hits*.45);b.db=0;jingle([880,660,880,660])}}
else if(b.ph=='hot'){b.t+=dt;if((b.db-=dt)<=0){b.db=.45;b.S.push({x:rnd(30,610),y:150,vx:0,vy:150+b.hits*20,d:0})}if(Math.random()<.3)parts.push({x:rnd(230,410),y:20,vx:rnd(-15,15),vy:-40,l:1,k:'#bbb'});if(b.t>=b.hot){b.ph='atk';b.t=0;b.tm=1.2;b.heat=0;b.at=Math.max(6,11-b.hits*1.2)}}
b.L=b.L.filter(l=>{l.t+=dt;if(l.k=='r'){if(l.t>l.dur)return 0;if(l.t>l.w){let a=1.5708+Math.sin(l.t*l.s)*.85,ux=cx-320,uy=cy-128;if(ux*Math.cos(a)+uy*Math.sin(a)>20&&Math.abs(-ux*Math.sin(a)+uy*Math.cos(a))<16)hurt()}return 1}
if(l.t>l.w&&l.t<l.w+.4&&Math.abs(l.k=='h'?cy-l.p:cx-l.p)<17)hurt();return l.t<l.w+.4});
b.S=b.S.filter(s=>{if(s.d>0){s.d-=dt;if(s.d<=0&&s.aim){let a=Math.atan2(cy-s.y,cx-s.x);s.vx=Math.cos(a)*s.sp;s.vy=Math.sin(a)*s.sp}return 1}s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.hypot(s.x-cx,s.y-cy)<11)hurt();return s.y<400&&s.x>-20&&s.x<660&&s.y>0})}
function bossScr(){let b=Bo,hot=b.ph=='hot',fl=Math.floor(now/90)%2,sx=b.shk>0?rnd(-4,4):0,al=b.dead?Math.max(0,1-(b.dead-.4)/1.6):1;
R(0,0,W,H,'#161e33');R(0,0,W,150,'#0f1526');for(let i=0;i<10;i++){R(i*64+8,8,48,138,'#1c2540');for(let j=0;j<6;j++){R(i*64+14,16+j*22,36,12,'#2b3a5e');R(i*64+18,20+j*22,4,4,Math.floor(now/300+i+j)%3?'#6f6':'#f66')}}
for(let i=0;i<20;i++)for(let j=5;j<12;j++)if((i+j)%2)R(i*T,j*T,T,T,'#1d2740');
c.save();c.globalAlpha=al;c.translate(sx,0);if(hot){c.fillStyle='#ff400040';oval(320,90,190,95)}
R(186,56,14,34,'#59647a');R(440,56,14,34,'#59647a');R(200,18,240,110,'#cfd3d8');R(200,18,240,5,'#fff');R(200,122,240,6,'#8d939c');R(300,128,40,16,'#8d939c');R(264,144,112,12,'#59647a');
R(214,30,212,86,hot?(fl?'#ff6a2a':'#ffd0a0'):b.stun>0?'#fff':'#0c2b3a');
if(hot){tx('SUPERAQUECEU',320,66,'#7a1000','center',20);tx('ERR 0x0F0F',320,92,'#7a1000','center',14)}
else{c.fillStyle='#10202a';c.beginPath();c.moveTo(250,46);c.lineTo(296,46);c.lineTo(296,60);c.moveTo(390,46);c.lineTo(344,46);c.lineTo(344,60);c.fill();R(256,60,38,16,'#f33');R(346,60,38,16,'#f33');R(270,92,100,10,'#f33');for(let i=0;i<5;i++)R(282+i*18,92,6,10,'#0c2b3a');for(let i=0;i<86;i+=4)R(214,30+i,212,1,'#0003')}
c.restore();
b.L.forEach(l=>{let wr=l.t<=l.w;if(l.k=='r'){c.save();c.translate(320,128);c.rotate(1.5708+Math.sin(l.t*l.s)*.85);if(wr){c.globalAlpha=.4+.4*Math.abs(Math.sin(l.t*20));R(0,-1,560,2,'#f33')}else{R(0,-10,560,20,'#ff3b3b');R(0,-3,560,6,'#fff')}c.restore();return}
let h=l.k=='h';if(wr){c.globalAlpha=.35+.4*Math.abs(Math.sin(l.t*20));h?R(0,l.p-1,W,2,'#f33'):R(l.p-1,128,2,H,'#f33');c.globalAlpha=1}else if(h){R(0,l.p-20,W,40,'#ff3b3b55');R(0,l.p-14,W,28,'#ff3b3b');R(0,l.p-5,W,10,'#fff')}else{R(l.p-20,128,40,H,'#ff3b3b55');R(l.p-14,128,28,H,'#ff3b3b');R(l.p-5,128,10,H,'#fff')}});
if(!(b.inv>0&&Math.floor(now/70)%2))spr(b.x,b.y,b.dir,b.mvg?(Math.floor(now/110)%2?1:2):0,{...PL,b:0});
if(b.sw>0){c.save();c.translate(b.x+16,b.y+14);c.rotate(-1.3+(1-b.sw/.28)*2.2);R(-2,-30,4,30,'#8a5a38');R(-10,-42,20,14,'#9aa3ad');R(-10,-42,20,3,'#fff6');c.restore()}
b.S.forEach(s=>{if(s.d>0)return;c.fillStyle='#ffb62e';oval(s.x,s.y,7,7);c.fillStyle='#fff';oval(s.x,s.y,3,3)});
box(6,6,188,62);tx('MEGA PC',22,30,'#383838','left',14);for(let i=0;i<5;i++)R(22+i*22,36,18,10,i<5-b.hits?'#e33':'#bbb');R(22,52,106,6,'#ccc');R(22,52,106*(hot?1:b.heat),6,hot?(fl?'#f33':'#fa0'):'#f90');
box(446,6,188,62);for(let i=0;i<4;i++)tx('♥',466+i*34,42,i<b.hp?'#e33':'#bbb','left',28);tx(b.dcd>0?'recarga':'B: impulso',466,60,'#668','left',12);
if(hot&&fl)tx('CORRA ATÉ ELE E MARTELE (A)!',320,175,'#ffd84a','center',16)}
/* ---------- música ---------- */
let mute=0,started=0;
$('mt').addEventListener('click',()=>{mute=!mute;$('mt').textContent=mute?'🔇':'🔊'});['pointerdown','keydown'].forEach(v=>addEventListener(v,()=>started=1));
const fm=n=>440*2**((n-69)/12),MU={i:0,t:0,tr:-1},
TRK=[{s:.19,w:'square',bs:2,l:[72,0,76,0,79,0,76,0,74,0,77,0,81,0,77,0,72,0,76,79,84,0,79,76,74,0,71,0,67,0,0,0],b:[48,48,53,53,48,48,43,43]},
{s:.13,w:'square',bs:2,l:[69,0,72,0,76,72,69,0,68,0,71,0,76,71,68,0,69,72,76,81,79,76,72,69,67,0,71,74,79,0,74,71],b:[45,45,44,44,45,45,43,43]},
{s:.11,w:'sawtooth',bs:2,l:[64,64,0,64,67,0,66,0,64,64,0,64,71,0,70,0,62,62,0,62,66,0,65,0,60,60,0,63,64,0,63,0],b:[40,40,40,40,38,38,36,37]}];
function music(dt){let k=mode=='boss'?2:mode=='battle'?1:mode=='cut'||mode=='title'?-1:0;if(k<0||mute||!started){MU.tr=-1;return}
if(k!=MU.tr){MU.tr=k;MU.i=0;MU.t=0}let q=TRK[k];MU.t-=dt;if(MU.t<=0){MU.t+=q.s*(k==2&&Bo?1-Bo.hits*.05:1);let i=MU.i++%q.l.length,n=q.l[i];if(n)snd(fm(n),q.s*1.6,q.w,.016);if(i%q.bs==0)snd(fm(q.b[(i/q.bs|0)%q.b.length]),q.s*q.bs*.9,'triangle',.035)}}
function sweep(a,b,d,t='sawtooth',v=.04){if(mute||!started)return;try{AC=AC||new AudioContext();if(AC.state=='suspended')AC.resume();let o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
/* ---------- título e cutscene ---------- */
let Cu={t:0,n:0,go:0};const SW=[[2.2,200,900,1],[3.2,120,1400,3.2],[6.5,1400,100,.8]];
function titleScr(){let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1330');g.addColorStop(1,'#27406e');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<40;i++)R((i*97)%W,(i*53)%300,2,2,Math.floor(now/300+i)%3?'#fff':'#789');tx('⚡ TECH QUEST 2.0 ⚡',320,150,'#ffd86b','center',38);tx('O MUNDO DA TECNOLOGIA',320,190,'#9cc3e0','center',16);if(Math.floor(now/500)%2)tx('Aperte A, ESPAÇO ou toque para começar',320,300,'#fff','center',15)}
function startCut(){mode='cut';Cu={t:0,n:0,go:0};D.on=0;M.on=0;toastT=0}
function cutUp(dt){Cu.t+=dt;let e=SW[Cu.n];if(e&&Cu.t>=e[0]){sweep(e[1],e[2],e[3]);Cu.n++}
if(Cu.t>=6.6&&!Cu.go){Cu.go=1;trans(()=>{mode='walk';P.dir='down';toast(cities[city].i+' '+cities[city].n.toUpperCase());say('Você foi sugado para dentro do computador! Explore a cidade e encontre o professor.')},1)}}
function cutScr(){let t=Cu.t,tS=t-3.2,u=clamp(tS/3,0,1),k=tS>0?Math.min(1,tS):0,cx=320,cy=102;
R(0,0,W,H,'#1a2240');R(0,200,W,184,'#4a3550');for(let j=0;j<8;j++)R(0,200+j*24,W,2,'#0003');R(180,230,280,110,'#5a2a45');R(188,238,264,94,'#6e3556');
c.save();c.translate(rnd(-3,3)*k,rnd(-2,2)*k);
R(40,40,110,90,'#5b4a63');R(46,46,98,78,'#0b1330');c.fillStyle='#fff8c8';oval(120,70,12,12);c.fillStyle='#0b1330';oval(126,66,10,10);for(let i=0;i<8;i++)R(54+i*11,52+(i*17)%60,2,2,'#fff');
R(210,140,220,22,'#7a5230');R(210,140,220,4,'#9a6b3c');R(216,162,10,42,'#573b29');R(414,162,10,42,'#573b29');R(226,112,6,30,'#888');R(220,106,18,8,'#e8c050');
R(262,66,116,74,'#cfd3d8');R(262,66,116,4,'#fff');R(310,140,20,6,'#8d939c');R(290,150,60,8,'#59647a');
R(270,74,100,56,t>3.2?'#bff6ff':t>2.2&&Math.floor(now/70)%2?'#4fe3ff':'#0c2b3a');if(t<2.2&&Math.floor(now/400)%2)tx('C:>_',282,98,'#6f6','left',12);
if(t>2.2){let a=Math.min(1,(t-2.2)/1.2),g=c.createRadialGradient(cx,cy,4,cx,cy,60+u*190);g.addColorStop(0,'rgba(150,240,255,'+.8*a+')');g.addColorStop(1,'rgba(150,240,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
if(tS>0){let gr=Math.min(1,tS/1.2);for(let i=0;i<70;i++){let an=i*.45+now/140,rr=i*3.2*gr;c.fillStyle=i%3?'#7ff':'#c8f';c.fillRect(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr*.75,4,4)}
c.strokeStyle='#bff';c.lineWidth=2;c.globalAlpha=.6*gr;for(let i=0;i<22;i++){let an=i*.286+now/600,r0=300*(1-((now/260+i*.37)%1))+20;c.beginPath();c.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0*.75);c.lineTo(cx+Math.cos(an)*(r0+26),cy+Math.sin(an)*(r0+26)*.75);c.stroke()}c.globalAlpha=1}
let px=304,py=236,dir='up',f=0;if(t<1.8){px=40+264*Math.min(1,t/1.2);py=t<1.2?300:300-64*(t-1.2)/.6;dir=t<1.2?'right':'up';f=Math.floor(t*8)%2?1:2}
if(tS>0){let an=u*9,rr=(1-u)*42;px=304+(cx-16-304)*u*u+Math.cos(an)*rr*u;py=236+(cy-16-236)*u*u+Math.sin(an)*rr*.5*u;f=Math.floor(now/80)%3}
c.save();c.translate(px+16,py+16);if(tS>0){let sc=Math.max(.02,1-u*.97);c.rotate(u*u*14);c.scale(sc,sc)}spr(-16,-16,dir,f,PL);c.restore();c.restore();
let cap=t<2.2?'Mais uma noite estudando TI...':t<3.6?'Ei... o computador ligou sozinho?!':t<6.6?'AAAAH! Ele está me sugando!!!':'',t0=t<2.2?0:t<3.6?2.2:3.6;
if(cap){box(8,290,624,90);tx(cap.slice(0,Math.floor((t-t0)*28)),28,340)}
if(t>1.5&&!Cu.go&&Math.floor(now/400)%2)tx('A: pular',628,18,'#ccc','right',12);
if(t<.8){c.globalAlpha=1-t/.8;R(0,0,W,H,'#000');c.globalAlpha=1}}
/* ---------- loop ---------- */
let last=0;function loop(t){let dt=Math.min((t-last)/1000||0,.05);last=t;now=t;
if(fade){fade.t+=dt;let q=fq();if(q>=.5&&!fade.m){fade.m=1;fade.mid()}if(q>=1)fade=null}
run=held.includes('b');SC=W/(cv.clientWidth||W);
if(P.mv){P.e+=dt;let k=Math.min(1,P.e/P.du);P.px=P.sx+(P.x-P.sx)*k;P.py=P.sy+(P.y-P.sy)*k;if(k>=1){P.mv=0;P.px=P.x;P.py=P.y}}
else{let d=held.filter(k=>'udlr'.includes(k)).pop();if(d)tryMove(d)}
if(B){B.hd+=(B.hp-B.hd)*Math.min(1,dt*6);B.sh=Math.max(0,B.sh-dt);B.fl=Math.max(0,B.fl-dt);if(B.dead)B.dead+=dt}
if(toastT){toastT.t+=dt;if(toastT.t>2.6)toastT=0}
if(D.on){let o=D.ch,n=tot();D.ch=Math.min(n,D.ch+dt*45);if(Math.floor(D.ch/3)>Math.floor(o/3)&&D.ch<n)snd(900,.02,'square',.012);if(D.ch>=n&&D.ask&&D.i==D.pg.length-1&&!M.on){M.on=1;M.o=D.ask.o;M.s=0;M.cb=D.ask.cb}}
if(mode=='cut')cutUp(dt);music(dt);if(Bo){if(Bo.on&&!D.on&&!fade)bossUp(dt);if(Bo.dead){Bo.dead+=dt;if(Math.random()<.6)burst(rnd(200,440),rnd(30,120),['#ff6','#f84','#fff'][Math.floor(Math.random()*3)],8,130);if(Bo.dead>2.2&&!Bo.fin){Bo.fin=1;jingle([523,659,784,1047,1319]);say(['MEGA PC: Sistema... desligando... bip... bop...','Você derrotou o Computador Gigante e salvou o mundo da tecnologia!'],()=>{addXp(300);trans(()=>{mode='end';Bo=0},0)})}}}
parts=parts.filter(p=>(p.l-=dt)>0);parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt});
if(mode=='end'&&Math.random()<.06)burst(80+Math.random()*480,60+Math.random()*150,['#ff6','#6ff','#f6f','#6f6'][Math.floor(Math.random()*4)],28,110);
let p=cities[city];mode=='battle'?battleScr(p):mode=='end'?endScr():mode=='boss'?bossScr():mode=='cut'?cutScr():mode=='title'?titleScr():world(p);
parts.forEach(q=>{c.globalAlpha=Math.min(1,q.l*2);R(q.x,q.y,3,3,q.k)});c.globalAlpha=1;
if(toastT){let u=toastT.t,o=u<.3?u/.3:u>2.3?(2.6-u)/.3:1,y=-48+o*56;box(12,y,330,46);tx(toastT.s,177,y+32,'#383838','center',16)}
drawUI();if(fade)drawFade();requestAnimationFrame(loop)}
hud();toast('🏙️ OFFICE CITY');mode='title';requestAnimationFrame(loop);
