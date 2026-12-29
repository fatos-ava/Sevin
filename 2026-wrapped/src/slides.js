const W=1080,H=1350,DUR=6,N=7,INK='#26120D',CORAL='#FF7855',CREAM='#FFF1EE',LIME='#DFFF5C',VIOLET='#5B2EE5',PINK='#FF9CCB';
const clamp=x=>Math.max(0,Math.min(1,x));
const p=(t,a,d)=>clamp((t-a)/d);
const out=x=>1-Math.pow(1-x,3);
const back=x=>x<=0?0:x>=1?1:1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const lerp=(a,b,k)=>a+(b-a)*k;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const tl=n=>'₺'+Math.round(n).toLocaleString('tr-TR');
const stage=document.getElementById('stage');
let ups=[],root;
function el(css,html='',cls='a',parent=root){const e=document.createElement('div');e.className=cls;e.style.cssText=css;e.innerHTML=html;parent.appendChild(e);return e}
const on=f=>ups.push(f);
function tf(e,{x=0,y=0,s=1,r=0,o=1,sx=1,sy=1}){e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s*sx},${s*sy})`;e.style.opacity=o}
const pop=(e,at,{r=0,float=0,ph=0}={})=>on(t=>{const k=back(p(t,at,.55));tf(e,{s:k,r:r+(1-k)*-12,y:float*Math.sin(t*2.4+ph)*p(t,at+.5,.5),o:p(t,at,.12)})});
const rise=(e,at,dy=80)=>on(t=>{const k=out(p(t,at,.6));tf(e,{y:(1-k)*dy,o:k})});
function svg(css,vb,inner,parent=root){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',vb);s.style.cssText=css;s.innerHTML=inner;parent.appendChild(s);return s}
const star=(cx,cy,R,r,n)=>Array.from({length:n*2},(_,i)=>{const a=Math.PI*i/n,q=i%2?r:R;return `${cx+q*Math.cos(a)},${cy+q*Math.sin(a)}`}).join(' ');

function rays(cx,cy,color,op,speed){let d='';for(let i=0;i<18;i++){const a=i*Math.PI/9,b=a+Math.PI/18;d+=`M0 0L${1600*Math.cos(a)} ${1600*Math.sin(a)}L${1600*Math.cos(b)} ${1600*Math.sin(b)}Z`}
 const s=svg(`left:${cx}px;top:${cy}px;width:1px;height:1px;opacity:${op}`,'0 0 1 1',`<path d="${d}" fill="${color}"/>`);on(t=>s.style.transform=`rotate(${t*speed}deg)`)}
function sparkles(color,n,seed){for(let i=0;i<n;i++){const x=rnd(seed+i)*1000+30,y=rnd(seed+i+40)*1100+120,sz=24+rnd(seed+i+80)*44;
 const s=svg(`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px`,'-50 -50 100 100',`<polygon points="${star(0,0,50,12,4)}" fill="${color}"/>`);
 on(t=>tf(s,{s:.6+.4*Math.sin(t*3+i*1.7),r:t*30+i*20,y:Math.sin(t+i)*14,o:p(t,.1+i*.05,.3)}))}}
function ribbon(y,rot,bg,fg,text,speed){const b=el(`left:-200px;top:${y}px;width:1480px;height:74px;background:${bg};color:${fg};transform:rotate(${rot}deg);overflow:hidden;font-weight:800;font-size:34px;line-height:74px`);
 const m=el('left:0;top:0',(text+' ✦ ').repeat(8),'a',b);on(t=>m.style.transform=`translateX(${speed>0?-t*speed:-900-t*speed}px)`)}
function header(i,dark){const l=document.createElement('img');l.src=`../assets/logo-${dark?'light':'dark'}.svg`;l.className='a';l.style.cssText='left:64px;top:74px;height:54px';root.appendChild(l);
 el(`right:64px;top:70px;font-size:28px;line-height:44px`,'2026 ÖZETİ','pill');
 for(let k=0;k<N;k++){const w=(952-(N-1)*10)/N;const b=el(`left:${64+k*(w+10)}px;top:36px;width:${w}px;height:10px;border-radius:5px;overflow:hidden;background:${dark?'#ffffff40':'#26120D30'}`);
  const f=el(`left:0;top:0;height:10px;background:${dark?'#fff':INK};width:${k<i?w:0}px`,'','a',b);if(k==i)on(t=>f.style.width=w*p(t,.7,DUR)+'px')}}
function headline(lines,size,top,at){const h=el(`top:${top}px;font-size:${size}px;font-weight:800;line-height:1.16;letter-spacing:-2px`,'','a c');
 lines.forEach((s,i)=>{const l=el('',s+'<i></i>','line',h);const bar=l.querySelector('i');on(t=>{const k=out(p(t,at+i*.12,.55));tf(l,{y:(1-k)*90,o:k});bar.style.width=`calc((100% + 24px) * ${io(p(t,2.9+i*.3,.35))})`})})}
function stamp(x,y){const s=svg(`left:${x}px;top:${y}px;width:220px;height:220px`,'-110 -110 220 220',`<circle r="100" fill="#F5232F" stroke="#fff" stroke-width="14"/><path d="M-42-42L42 42M42-42L-42 42" stroke="#fff" stroke-width="28" stroke-linecap="round"/>`);
 const at=3.55;on(t=>{const k=p(t,at,.22);tf(s,{s:lerp(3.2,1,k*k)+(t>at+.22?.12*Math.exp(-(t-at-.22)*8)*Math.sin((t-at)*30):0),r:-10+(1-k)*40,o:p(t,at,.08)})});
 for(let i=0;i<14;i++){const a=i/14*6.283,c=el(`left:${x+100}px;top:${y+100}px;width:20px;height:34px;border-radius:6px;background:${[LIME,'#fff',INK,PINK][i%4]}`);
  on(t=>{const u=t-at-.2;if(u<0)return c.style.opacity=0;const d=260*out(clamp(u/.7));tf(c,{x:Math.cos(a)*d,y:Math.sin(a)*d+260*u*u,r:u*400+i*30,o:1-p(u,.6,.6)})})}
 on(t=>{const u=t-at-.22;root.style.transform=u>0&&u<.35?`translate(${Math.sin(u*90)*14*(1-u/.35)}px,${Math.cos(u*70)*10*(1-u/.35)}px)`:''})}
function habit(i,{bg,fg,strike,dark,ray,lines,size,visual,rib}){stage.style.setProperty('--bg',bg);stage.style.setProperty('--fg',fg);stage.style.setProperty('--strike',strike);
 rays(540,540,ray,.13,8);sparkles(ray,8,i*13);header(i,dark);
 const n=el(`top:150px;font-size:190px;font-weight:900;line-height:1;color:transparent;-webkit-text-stroke:4px ${fg};left:58px`,'0'+i);on(t=>tf(n,{x:(out(p(t,0,.6))-1)*300,o:.55}));
 el(`right:64px;top:196px;font-size:34px;font-weight:700;text-align:right;line-height:1.3`,'2026’da<br>geride kaldı');
 visual();headline(lines,size,890,.35);stamp(810,660);ribbon(1196,rib,dark?'#fff':INK,dark?INK:'#fff','GERİDE BIRAKIYORUZ',120)}

const slides=[
()=>{stage.style.setProperty('--bg',INK);stage.style.setProperty('--fg','#fff');
 rays(540,560,CORAL,.22,10);sparkles(LIME,12,3);header(0,true);
 const cols=[VIOLET,PINK,LIME,CORAL];cols.forEach((c,i)=>{const sz=900-i*130;const s=svg(`left:${540-sz/2}px;top:${540-sz/2}px;width:${sz}px;height:${sz}px`,'-100 -100 200 200',`<polygon points="${star(0,0,100,84,14+i*2)}" fill="${c}"/>`);
  on(t=>tf(s,{s:.55+.45*back(p(t,i*.08,.8)),r:t*(i%2?14:-14)}))});
 '2026'.split('').forEach((d,i)=>{const e=el(`left:${140+i*202}px;top:370px;width:200px;text-align:center;font-size:290px;font-weight:900;line-height:1.1;color:${INK};-webkit-text-stroke:14px #fff;paint-order:stroke fill`,d);
  on(t=>tf(e,{y:-46*Math.max(0,Math.sin((t-i*.14)*3.4))*p(t,.6,.4),s:.8+.2*back(p(t,i*.07,.5)),r:Math.sin(t*2+i)*4}))});
 const a=el(`left:300px;top:322px;font-size:46px;background:${LIME}`,'WRAPPED','pill');on(t=>tf(a,{r:-7+Math.sin(t*3)*3,s:.8+.2*back(p(t,.3,.5))}));
 ['’da geride','bıraktıklarımız'].forEach((s,i)=>{const e=el(`top:${960+i*108}px;font-size:${i?100:96}px;font-weight:900;line-height:1.1;letter-spacing:-2px;color:${i?CORAL:'#fff'}`,i?s:'2026’da geride','a c');on(t=>tf(e,{y:(1-out(p(t,.1+i*.15,.6)))*60,o:.35+.65*p(t,i*.15,.4)}))});
 const k=el(`right:64px;top:1224px;font-size:34px;line-height:52px`,'kaydır →','pill');on(t=>tf(k,{x:Math.abs(Math.sin(t*3.5))*-22}))},

()=>habit(1,{bg:CORAL,fg:INK,strike:'#fff',ray:'#fff',rib:-3,size:82,lines:['Excel’de saatlerce','kâr hesabı yapmak'],visual:()=>{
 const c=el('left:130px;top:390px;width:820px;height:440px;overflow:hidden','','card');rise(c,.15,200);
 el('left:0;top:0;width:810px;height:70px;background:#1F9D55;color:#fff;font-weight:700;font-size:30px;line-height:70px;padding-left:28px','kar_hesabi_SON_v7_gercekson.xlsx','a',c);
 const vals=['SKU-01','₺1.249','%21,5','#REF!','SKU-02','₺389','?','#DIV/0!','SKU-03','#DEĞER!','%18','₺74','SKU-04','₺2.110','#REF!','???','SKU-05','₺560','%12','#REF!'];
 vals.forEach((v,j)=>{const err=/[#?]/.test(v);const e=el(`left:${(j%4)*202}px;top:${70+Math.floor(j/4)*72}px;width:203px;height:73px;border:2px solid #d9d2cf;font-size:30px;line-height:68px;text-align:center;font-weight:${err?800:500};color:${err?'#E11D2E':INK};background:${err?'#FFE1E1':'#fff'}`,v,'a',c);
  on(t=>{e.style.opacity=p(t,.4+j*.08,.1);if(err)e.style.background=Math.sin(t*8+j)>0?'#FFB9B9':'#FFE9E9'})});
 const k=el('left:80px;top:700px;width:190px;height:190px','','a');const s=svg('left:0;top:0;width:190px;height:190px','-100 -100 200 200',`<circle r="90" fill="${LIME}" stroke="${INK}" stroke-width="10"/><line y2="-60" stroke="${INK}" stroke-width="12" stroke-linecap="round" id="m"/><line y2="-40" stroke="${INK}" stroke-width="14" stroke-linecap="round" id="h"/>`,k);
 pop(k,.6,{r:-8,float:8});on(t=>{s.querySelector('#m').setAttribute('transform',`rotate(${t*t*190})`);s.querySelector('#h').setAttribute('transform',`rotate(${t*t*30+60})`)});
}}),

()=>habit(2,{bg:LIME,fg:INK,strike:VIOLET,ray:VIOLET,rib:3,size:96,lines:['Ciroyu','kâr sanmak'],visual:()=>{
 const c=el('left:130px;top:390px;width:820px;height:440px','','card');rise(c,.15,200);
 const lab=el('left:50px;top:28px;font-size:36px;font-weight:700','','a',c);const num=el('left:50px;top:74px;font-size:116px;font-weight:900;line-height:1.2;font-variant-numeric:tabular-nums','','a',c);
 const bar=el(`left:50px;top:240px;height:54px;border-radius:27px;background:${VIOLET}`,'','a',c);
 const cuts=[['Komisyon',21000],['Ürün maliyeti',42000],['Kargo',11000],['KDV + stopaj',9000],['İade + reklam',8000]];
 cuts.forEach(([n,v],j)=>{const e=el(`left:${[50,300,40,190,430][j]}px;top:${j<2?304:370}px;font-size:25px;line-height:36px;padding:4px 18px;border-width:4px;background:#FFE1E1`,'− '+n,'pill',c);pop(e,1.1+j*.34,{r:j%2?2:-2})});
 on(t=>{let v=100000*out(p(t,.3,.7));cuts.forEach(([,x],j)=>v-=x*out(p(t,1.1+j*.34,.3)));num.textContent=tl(v);bar.style.width=710*v/100000+'px';const k=t>2.55;lab.textContent=k?'Kâr (örnek)':'Ciro (örnek)';num.style.color=k?'#E11D2E':INK});
}}),

()=>habit(3,{bg:VIOLET,fg:'#fff',strike:LIME,dark:true,ray:PINK,rib:-3,size:76,lines:['Kargo faturasını','ay sonunda görmek'],visual:()=>{
 const c=el('left:130px;top:390px;width:600px;height:450px;overflow:hidden','','card');rise(c,.15,200);
 el(`left:0;top:0;width:590px;height:80px;background:${CORAL};text-align:center;font-weight:800;font-size:38px;line-height:80px`,'ARALIK','a',c);
 for(let d=1;d<=31;d++){const x=22+((d-1)%7)*79,y=98+Math.floor((d-1)/7)*68;const e=el(`left:${x}px;top:${y}px;width:70px;height:58px;border-radius:14px;text-align:center;font-size:28px;line-height:58px;font-weight:600`,d,'a',c);
  on(t=>{const k=t>.5+d*.05;e.style.background=d==31&&k?'#F5232F':k?'#EDE7FF':'transparent';e.style.color=d==31&&k?'#fff':INK;e.style.transform=`scale(${d==31?1+.2*Math.max(0,Math.sin(t*9))*p(t,2.1,.1):1})`})}
 const f=el('left:600px;top:420px;width:350px;height:430px;border-radius:14px','','card');
 el('left:0;top:24px;width:340px;text-align:center;font-weight:900;font-size:42px;line-height:1.2','KARGO<br>FATURASI','a',f);
 [260,200,240,170].forEach((w,j)=>el(`left:40px;top:${160+j*42}px;width:${w}px;height:18px;border-radius:9px;background:#ddd5d2`,'','a',f));
 el('left:0;top:330px;width:340px;text-align:center;font-weight:900;font-size:64px;color:#E11D2E;line-height:1.2','₺?!','a',f);
 on(t=>{const k=back(p(t,2.05,.55));tf(f,{y:(1-k)*-900,x:-30,r:8+Math.sin(t*3)*1.5,o:p(t,2.05,.1)})});
}}),

()=>habit(4,{bg:PINK,fg:INK,strike:'#fff',ray:'#fff',rib:3,size:76,lines:['Kampanyaya','hesaplamadan girmek'],visual:()=>{
 const c=el('left:130px;top:390px;width:820px;height:440px','','card');rise(c,.15,200);
 el('left:44px;top:24px;font-size:34px;font-weight:700','Satış 📈','a',c);el('left:300px;top:24px;font-size:34px;font-weight:700;color:#E11D2E','Kâr ???','a',c);
 const s=svg('left:40px;top:90px;width:730px;height:310px','0 0 730 310',`<path d="M0 155H730" stroke="#ccc" stroke-width="4" stroke-dasharray="12 12"/><path id="u" pathLength="1" d="M10 200L130 170L230 185L350 110L470 130L580 50L710 20" fill="none" stroke="${VIOLET}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path id="d" pathLength="1" d="M10 110L130 130L230 120L350 190L470 185L580 260L710 300" fill="none" stroke="#F5232F" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,c);
 on(t=>['u','d'].forEach((id,j)=>{const q=s.querySelector('#'+id);q.style.strokeDasharray='1 1';q.style.strokeDashoffset=1-io(p(t,.7+j*.5,1.5));q.style.opacity=t>.7+j*.5?1:0}));
 [['%30',80,760,LIME,-10,1.0],['SEPETTE<br>İNDİRİM',640,320,VIOLET,8,1.4],['FLAŞ!',350,268,CORAL,-7,1.8]].forEach(([tx,x,y,col,r,at],j)=>{const e=el(`left:${x}px;top:${y}px;width:${j==1?330:250}px;height:${j==1?150:120}px;background:${col};color:${col==VIOLET?'#fff':INK};border:5px solid ${INK};border-radius:24px;box-shadow:8px 10px 0 ${INK};text-align:center;font-weight:900;font-size:${j==1?44:64}px;line-height:${j==1?'1.2':'110px'};padding-top:${j==1?18:0}px`,tx);pop(e,at,{r,float:12,ph:j*2})});
}}),

()=>habit(5,{bg:CREAM,fg:INK,strike:CORAL,ray:CORAL,rib:-3,size:82,lines:['İadeleri','hesaba katmamak'],visual:()=>{
 const c=el('left:130px;top:390px;width:820px;height:440px','','card');rise(c,.15,200);
 el('left:44px;top:28px;font-size:36px;font-weight:700','Geri dönen paketler','a',c);
 const num=el(`left:600px;top:4px;width:170px;text-align:right;font-size:84px;font-weight:900;color:#E11D2E`,'','a',c);
 const box=(g)=>`<g stroke="${INK}" stroke-width="7" stroke-linejoin="round"><rect x="0" y="0" width="150" height="120" rx="12" fill="#F0A584"/><rect x="58" y="0" width="34" height="48" fill="${LIME}"/></g>`;
 const spots=[[60,270],[240,270],[420,270],[600,270],[150,150],[330,150],[510,150]];
 spots.forEach(([x,y],j)=>{const s=svg(`left:${x}px;top:${y}px;width:150px;height:120px`,'0 0 150 120',box(),c);const at=.55+j*.3;
  on(t=>{const k=p(t,at,.55);tf(s,{x:(1-out(k))*(900-x),y:-Math.sin(k*3.1416)*220,r:(1-out(k))*220,o:p(t,at,.06)})})});
 on(t=>{let n=0;for(let j=0;j<7;j++)if(t>.55+j*.3+.4)n++;num.textContent='↩'+n});
}}),

()=>{stage.style.setProperty('--bg',CORAL);stage.style.setProperty('--fg',INK);
 rays(540,560,'#fff',.16,10);sparkles('#fff',12,91);header(6,false);
 const c=el('left:90px;top:230px;width:900px;height:650px','','card');on(t=>tf(c,{s:.85+.15*back(p(t,0,.6)),r:-2+Math.sin(t*1.6)*1.2,o:p(t,0,.15)}));
 ['Sen 2026’da','neyi','bırakıyorsun?'].forEach((s,i)=>{const e=el(`left:0;top:${[75,200,395][i]}px;width:890px;text-align:center;font-weight:900;font-size:${[88,170,96][i]}px;line-height:1.2;letter-spacing:-2px;color:${i==1?VIOLET:INK}`,s,'a',c);pop(e,.25+i*.3)});
 [['Excel’i 👋',60,860,LIME,-9],['“Ay sonu bakarız”',560,880,'#fff',7],['Göz kararı fiyat',300,800,PINK,-3]].forEach(([s,x,y,col,r],j)=>{const e=el(`left:${x}px;top:${y}px;font-size:34px;line-height:52px;background:${col}`,s,'pill');pop(e,1.5+j*.4,{r,float:10,ph:j*2})});
 const y=el(`left:240px;top:1010px;width:600px;text-align:center;font-size:52px;line-height:100px;background:${INK};color:#fff;border-color:#fff`,'Yorumlara yaz.','pill');on(t=>tf(y,{s:back(p(t,2.7,.6))*(1+.05*Math.sin(t*7)*p(t,3.3,.3)),o:p(t,2.7,.1)}));
 const a=el('left:0;top:1135px;font-size:80px;font-weight:900','↓','a c');on(t=>tf(a,{y:Math.abs(Math.sin(t*4))*24,o:p(t,3.1,.3)}));
 for(let i=0;i<70;i++){const x=rnd(i)*1080,e=el(`left:${x}px;top:-50px;width:18px;height:32px;border-radius:5px;background:${[LIME,'#fff',VIOLET,PINK,INK][i%5]}`);
  on(t=>{const u=t-2.7-rnd(i+9)*.8;if(u<0)return e.style.opacity=0;tf(e,{y:u*(420+rnd(i+5)*400),x:Math.sin(u*4+i)*40,r:u*300+i*40})})}
 ribbon(1238,-2,INK,'#fff','2027’YE KÂRINI BİLEREK GİR',110)}
];
window.load=async i=>{stage.innerHTML='';stage.style.cssText='';ups=[];root=el('left:0;top:0;width:1080px;height:1350px','','a',stage);slides[i]();await document.fonts.ready;await Promise.all([...document.images].map(m=>m.decode()))};
// Animasyon 0,7 sn ileriden başlar: ilk kare (küçük resim) boş görünmesin.
window.seek=t=>ups.forEach(f=>f(t+.7));
