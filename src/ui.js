/* ============================================================
   界面与主循环
   ============================================================ */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const S={w:null,run:true,speed:1,acc:0,real:1,tab:'',tool:'',paintB:B.GRASS,follow:false,auto:true,line:'ma',gsp:0,lastLog:0,watch:0,last:0,cost:4,ui:0,mini:0,save:0,big:false};
const SPEEDS=[.5,1,2,5,10,50];
const TABS=[['note','手账'],['obs','观察'],['god','上帝'],['data','数据'],['exp','实验'],['file','更多']];
const TOOLS=[['herb','草鹿'],['carn','赤狼'],['plant','植物'],['river','河流'],['lake','湖泊'],['remove','移除'],['terrain','地形'],['meteor','陨石'],['rabbit','野兔'],['bear','棕熊'],['hawk','苍鹰'],['otter','水獭'],['fire','山火'],['fence','围栏'],['bridge','木桥'],['raze','拆除'],['undo','撤销']];
const TSP={herb:0,carn:1,rabbit:3,bear:4,hawk:5,otter:6};
const TERRS=[[B.GRASS,'草原'],[B.FOREST,'森林'],[B.SHALLOW,'浅水'],[B.DEEP,'深水'],[B.DESERT,'沙漠'],[B.MOUNT,'山地'],[B.SWAMP,'沼泽'],[B.BARREN,'荒地']];

/* ---------- 图标：复用同一套像素画笔 ---------- */
function icon(k){const P=new Px(24,24),wa=[74,154,196],wl=[196,232,240];
  if(k==='herb'||k==='carn'){const c=mk(24,24),x=c.getContext('2d'),q=paintAnimal({sp:k==='carn'?1:0,q:2,c:k==='carn'?coat(1,.35,.45):coat(0,.3,.5),horn:2,juv:0,view:0,pose:0,f:4}).canvas();x.drawImage(q,-7,-8);return c}
  if(k==='rabbit'||k==='bear'){const c=mk(24,24),b=k==='bear';c.getContext('2d').drawImage(paintAnimal({sp:b?4:3,q:b?1:2,c:coat(b?4:3,.45,.5),view:0,pose:0,f:4}).canvas(),b?-8:-8,b?-8:-9);return c}
  if(k==='hawk'||k==='otter'){const c=mk(24,24);c.getContext('2d').drawImage(k==='hawk'?paintHawkFly(-.8,0,coat(5,.45,.45)).canvas():paintOtter({q:1,c:coat(6,.45,.5),view:0,pose:0,f:4}).canvas(),k==='hawk'?-7:-9,k==='hawk'?-5:-11);return c}
  if(k==='feather'){P.l(5,20,18,5,[250,244,230],1);for(let i=0;i<11;i++){const x=7+i*1.05,y=17-i*1.15;P.l(x,y,x-2.6+i*.12,y-2.4,i%3?[150,110,76]:[92,66,50],2);P.l(x+1,y+1,x+3.6-i*.2,y+1.6,i%3?[176,136,98]:[92,66,50],2)}return P.outline(.3).canvas()}
  if(k==='crop'){const c=mk(24,24);c.getContext('2d').drawImage(Home.pic(8),3,3);return c}
  if(k==='can'){P.r(7,10,10,9,[96,150,176]);P.r(7,10,3,9,[134,186,208]);P.l(16,14,21,8,[96,150,176],2);P.r(20,6,3,3,[70,112,136]);P.l(8,9,12,5,[70,112,136],1);P.l(12,5,16,9,[70,112,136],1);return P.outline(.3).canvas()}
  if(k==='hoe'){P.l(5,21,16,6,[166,118,74],2);P.r(14,3,7,3,[160,168,174]);P.r(18,5,3,4,[130,138,146]);P.r(5,20,12,2,[122,82,54]);return P.outline(.3).canvas()}
  if(k==='paw'){P.e(12,15,5,4,[226,150,96]);for(const[a,b]of[[5,9],[10,5],[15,5],[19,9]])P.e(a,b,1.8,2.2,[226,150,96]);return P.outline(.3).canvas()}
  if(k==='pot'){P.r(5,10,14,9,[74,80,88]);P.r(4,9,16,2,[104,112,120]);P.r(2,12,3,2,[74,80,88]);P.r(19,12,3,2,[74,80,88]);for(const a of[8,12,16])P.r(a,3+(a&4?1:0),1,4,[230,236,236]);return P.outline(.3).canvas()}
  if(k==='scare'){const c=mk(24,24),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(Home.scare,2,0,21,24);return c}
  if(k==='fire'||k==='camp'){const c=mk(24,24),x=c.getContext('2d');if(k==='camp')x.drawImage(View.spr.logs,3,14);x.drawImage(View.spr.fire[0],6,k==='camp'?3:4);return c}
  if(k==='fish'){const c=mk(24,24);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(View.spr.fish,3,5,18,14);return c}
  if(k==='heal'){const c=mk(24,24);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(View.heart,3,3,18,18);return c}
  if(k==='talk'){P.r(3,5,18,11,[237,243,234]);P.r(6,16,4,3,[237,243,234]);for(const a of[7,11,15])P.r(a,10,2,2,[60,80,70]);return P.outline(.3).canvas()}
  if(k==='whistle'){P.e(9,14,5,5,[230,190,80]);P.r(11,9,9,4,[230,190,80]);P.e(9,14,2,2,[90,60,30],{flat:1});return P.outline(.3).canvas()}
  if(k==='wood'){const c=mk(24,24);c.getContext('2d').drawImage(View.spr.logs,3,8);return c}
  if(k==='fence'){for(const a of[5,16]){P.r(a,5,3,15,[165,118,74]);P.r(a,5,1,15,[205,160,112])}P.r(2,9,20,2,[185,134,90]);P.r(2,14,20,2,[185,134,90]);return P.outline(.3).canvas()}
  if(k==='bridge'){P.r(1,17,22,4,wa);for(let u=0;u<20;u++){const y=13-Math.sin(u/19*3.14)*5;P.r(2+u,y,1,4,u%3?[185,134,90]:[130,90,54])}return P.outline(.3).canvas()}
  if(k==='raze'){P.l(7,20,15,8,[150,104,64],2);P.r(9,4,10,5,[150,158,164]);P.r(9,4,10,1,[206,212,216]);return P.outline(.3).canvas()}
  if(k==='home'){const c=mk(24,24),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(View.spr.tent,0,2,24,19);return c}
  if(k==='undo'){for(let a=-2.6;a<1.6;a+=.07)P.r(12+Math.cos(a)*6.5,13+Math.sin(a)*6.5,2,2,[237,243,234]);P.r(3,5,2,8,[237,243,234]);P.r(3,11,7,2,[237,243,234]);return P.outline(.3).canvas()}
  if(k==='pick'){const c=mk(24,24);c.getContext('2d').drawImage(Flora.plants[2*32+2*2+1],4,5);return c}
  if(k==='ranger'){const c=mk(24,28);c.getContext('2d').drawImage(View.spr.rg['14'],2,0);return c}
  if(k==='seed'){for(const[a,b]of[[8,9],[14,8],[11,14]])P.e(a,b,2.2,2.8,[196,146,84]);return P.outline(.3).canvas()}
  if(k==='feed'){P.e(12,15,8,4,[166,112,70]);P.e(12,12.6,7,2,[214,62,74],{flat:1});for(const a of[7,11,15])P.p(a,12,[255,170,170]);return P.outline(.3).canvas()}
  if(k==='shot'){P.r(4,8,16,11,[70,82,88]);P.r(9,5,6,3,[70,82,88]);P.e(12,13.5,4,4,[150,206,230],{flat:1});P.e(12,13.5,2,2,[40,70,96],{flat:1});P.p(17,10,[244,211,94]);return P.outline(.3).canvas()}
  if(k==='moon'){for(let y=0;y<24;y++)for(let u=0;u<24;u++)if(Math.hypot(u-11,y-12)<8&&Math.hypot(u-15,y-9)>7)P.p(u,y,[246,226,150]);return P.outline(.3).canvas()}
  if(k==='bug'){P.e(12,12,5,5,[150,200,80]);for(let a=0;a<8;a++)P.r(12+Math.cos(a*.785)*8,12+Math.sin(a*.785)*8,2,2,[150,200,80]);P.p(10,11,[40,60,20]);P.p(14,13,[40,60,20]);return P.outline(.3).canvas()}
  if(k==='plant'){const c=mk(24,24);c.getContext('2d').drawImage(Flora.plants[1*32+1*8+3*2+1],4,4);return c}
  if(k==='river'){for(let y=1;y<23;y++){const m=12+Math.sin(y*.42)*5;P.r(m-3,y,7,1,wa);if(y%5===1)P.r(m-1,y,3,1,wl)}}
  else if(k==='lake'){P.e(12,13,9,6,wa,{flat:1});P.r(7,11,5,1,wl);P.r(13,14,4,1,wl)}
  else if(k==='remove'){for(let i=0;i<14;i++){P.r(5+i,5+i,2,2,[226,92,70]);P.r(18-i,5+i,2,2,[226,92,70])}}
  else if(k==='terrain'){P.e(8,17,7,4,[118,176,82]);P.l(15,4,8,18,[150,148,146],1);for(let y=0;y<13;y++)P.r(15-y*.6,5+y,1+y*1.2,1,y<4?[240,244,248]:[146,142,138])}
  else if(k==='meteor'){P.e(8,16,4.5,4.5,[120,92,78]);for(let i=0;i<9;i++)P.r(11+i,12-i,3-(i>5?1:0),2,i<3?[255,224,130]:i<6?[250,150,62]:[206,80,46])}
  else if(k==='rain'){P.e(12,8,8,4,[176,192,204]);for(const[x,y]of[[7,14],[12,16],[17,14],[9,19],[15,20]])P.r(x,y,1,3,wa)}
  else if(k==='sun'){P.e(12,12,5,5,[246,200,74]);for(let a=0;a<8;a++)P.r(12+Math.cos(a*.785)*9,12+Math.sin(a*.785)*9,2,2,[246,200,74])}
  else if(k==='ice'){for(let a=0;a<6;a++){const u=Math.cos(a*1.047),v=Math.sin(a*1.047);P.l(12,12,12+u*9,12+v*9,[200,228,248]);P.p(12+u*6-v*2,12+v*6+u*2,[200,228,248]);P.p(12+u*6+v*2,12+v*6-u*2,[200,228,248])}}
  else{P.e(12,13,8,8,[92,164,98]);P.r(8,10,5,4,[210,190,120]);P.r(13,14,4,3,[210,190,120]);P.r(6,8,4,1,[180,226,170])}
  return P.outline(.3).canvas()}
const putIcons=root=>root.querySelectorAll('canvas[data-i]').forEach(c=>{const i=icon(c.dataset.i);c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0)});

/* ---------- 世界 ---------- */
function setWorld(w,cam=true){if(FF.on){FF.on=null;$('#ff').hidden=true}S.w=w;w.soil=0;for(let i=W;i<W*H;i++)if(w.build[i]===3&&(i/W&1)&&!(i%W&1))w.soil++;S.acc=0;S.watch=0;View.sel=0;S.follow=false;S.sleep=null;if(Story.q)Story.close();if(Home.isOpen)Home.close();if(w.ranger){w.ranger.np=null;w.ranger.cast=null;w.ranger.mv=0}S.lastLog=w.log.length?w.log[w.log.length-1]:null;View.setWorld(w);Hero.apply();S.gsp=0;
  if(cam){let b=null,bn=-1;for(const a of w.animals){if(a.sp===1)continue;let n=0;for(const o of w.animals)if(o!==a&&Math.hypot(o.x-a.x,o.y-a.y)<90)n+=o.sp===1?2:1;n-=Math.max(0,(w.wd2[(a.y/T|0)*W+(a.x/T|0)]-9))*.5;if(n>bn){bn=n;b=a}}
    const z=View.w<600?2.3:3;Object.assign(View.goal,{x:b?b.x:PW/2,y:b?b.y:PH/2,z});Object.assign(View.cam,View.goal);View.clampCam()}
  Rg.treeCd.clear();Rg.goal=null;Rg.ui();Beast.resume();draw(true)}
const newSeed=()=>1+Math.floor(Math.random()*999999);
function keepPrev(){const s=store.get('auto'),m=store.get('auto-m');if(s){store.set('prev',s);store.set('prev-m',m)}}
function startScene(n,seed){if(S.began&&S.w){saveTo('prev');S.save=performance.now()}const o=JSON.parse(JSON.stringify(SCENES[n-1].o));setWorld(new World(Object.assign({seed:seed||newSeed(),scenario:n},o)));toast('实验开始：'+SCENES[n-1].n)}
function toast(t){const o=$('#toasts').lastElementChild;if(o&&o.dataset.t===t){o.dataset.n=+(o.dataset.n||1)+1;o.textContent=t+'（'+o.dataset.n+' 次）';return}const e=document.createElement('div');e.dataset.t=t;e.className='toast plate';e.textContent=t;$('#toasts').append(e);while($('#toasts').children.length>((Rg.on()||Beast.on)&&innerWidth<600?2:3))$('#toasts').firstChild.remove();setTimeout(()=>e.remove(),4200)}

/* ---------- 顶栏 ---------- */
function drawTop(){const w=S.w,e=w.env,h=w.day%1*24,hh=String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*6)*10).padStart(2,'0');
  const wx=e.droughtTo>w.tick?'大旱':e.iceTo>w.tick||e.ice>.3?'冰河期':e.dust>.3?'尘暴':e.rainNow>.9?(e.temp<6?'暴雪':'暴雨'):e.rainNow>.08?(e.temp<6?'降雪':'降雨'):e.night>.5?'晴夜':'晴';
  $('#clock').textContent=`第 ${Math.floor(w.day)+1} 天 ${SEASON[w.season]}季 ${hh} ${wx} ${w.isle?[0,1].map(k=>(w.isle.t[k]<0?'冷岛':'暖岛')+Math.round(e.air+e.isl[k].dt)+'°').join(' '):Math.round(e.air)+'°C'}`;
  const n=SP.map(()=>0);for(const a of w.animals)n[a.sp]++;const c=$('#counts');
  const ks=[['herb',0],['carn',1],['rabbit',3],['bear',4],['hawk',5],['otter',6]].filter(q=>w.founderMean[q[1]]||n[q[1]]),key=ks.map(q=>q[1]).join();
  if(c.dataset.k!==key){c.dataset.k=key;c.innerHTML=ks.map(q=>`<span title="${SP[q[1]]}"><canvas data-i="${q[0]}"></canvas><b></b></span>`).join('')+'<span title="植物"><canvas data-i="plant"></canvas><b></b></span>';putIcons(c)}
  const b=c.querySelectorAll('b');ks.forEach((q,i)=>b[i].textContent=q[1]===0&&n[2]?n[0]+'+'+n[2]:n[q[1]]);b[ks.length].textContent=w.plants.length;c.classList.toggle('tight',ks.reduce((t,q)=>t+String(n[q[1]]).length,0)>9);const gl=$('#goal'),h0=$('#status').offsetHeight+22,tp=h0+(gl.hidden?0:gl.offsetHeight+10)+'px';if(gl.style.top!==h0+'px')gl.style.top=h0+'px';if($('#toasts').style.top!==tp)$('#toasts').style.top=tp;S.n=n}
function drawMini(){const c=$('#mini'),x=c.getContext('2d'),w=S.w;x.imageSmoothingEnabled=true;if(!S.mc)S.mc=mk(160,120);if(!(S.mk=((S.mk||0)+1)%6)||S.mw!==w){S.mw=w;const q=S.mc.getContext('2d');q.imageSmoothingEnabled=true;Ground.mini(q,160,120)}x.drawImage(S.mc,0,0);
  for(const a of w.animals){x.fillStyle=['#ffffff','#ff8a4a','#c9bfff','#ffe08a','#ff9ac0','#8df08a','#ffb0a0'][a.sp];if(w.meet&&w.meet[a.sp]&&a.line>=0)x.fillStyle=lineC(w,lineOf(a));x.fillRect(a.x/T-.5,a.y/T-.5,a.sp===1?2:1.4,a.sp===1?2:1.4)}
  const k=View.cam,vw=View.w/k.z/T,vh=(View.h-View.inset)/k.z/T;if(w.ranger&&w.ranger.on){x.fillStyle='#f4d35e';x.fillRect(w.ranger.x/T-2,w.ranger.y/T-2,4,4);x.fillStyle='#e9efe2';x.fillRect(w.ranger.cx/T-1.5,w.ranger.cy/T-2.5,3,3);x.fillStyle='#ff4a3a';for(const q of w.traps)x.fillRect(q[0]/T-1,q[1]/T-1,2,2)}if(w.poacher){x.fillStyle=Math.floor(performance.now()/300)&1?'#ff2a1a':'#fff';x.fillRect(w.poacher.x/T-2,w.poacher.y/T-2.5,4,5)}for(const f of w.fires){x.fillStyle='#ff7a2a';x.fillRect(f[0]%W,f[0]/W|0,1.5,1.5)}x.strokeStyle='#fff';x.lineWidth=1.5;x.strokeRect(k.x/T-vw/2,k.y/T-vh/2,vw,vh)}

/* ---------- 观察面板 ---------- */
const ageD=t=>(t/TPD).toFixed(1);
function cur(){return S.w.byId.get(S.watch)}
function select(id,follow,stay){S.watch=id;View.sel=id;S.w.keep.clear();const add=(i,d)=>{const r=S.w.records.get(i);if(!r||d>30)return;S.w.keep.add(i);add(r.ma,d+1);if(d<4)add(r.pa,d+1)};if(id)add(id,0);S.follow=!!(id&&follow!==false&&!Rg.on());S.sig='';if(id&&(follow===false&&!S.tab||stay&&S.tab!=='obs'))return;if(id&&S.tab!=='obs')openTab('obs');else draw(true)}
function living(id,lim=400){const w=S.w,q=[id],seen=new Set(q),out=[];while(q.length&&seen.size<lim*4){const r=w.records.get(q.shift());if(!r)continue;for(const k of r.kids)if(!seen.has(k)){seen.add(k);q.push(k);if(w.byId.has(k)){out.push(k);if(out.length>=lim)return out}}}return out}
function targetText(a){if(a.tid>0){const t=S.w.byId.get(a.tid);if(a.act===A.FLEE)return'远离 #'+a.tid;return t?SP[t.sp]+' #'+t.id:'已丢失'}if(a.act===A.SEEKW||a.act===A.DRINK)return'水源';if(a.act===A.FORAGE||a.act===A.EAT){const k=S.w.plantAt[-a.tid-1];return k>=0?PTYPE[S.w.plants[k].ty]+' '+Math.round(S.w.plants[k].bio)+' 能量':'植物'}if(a.act===A.FISH||a.act===A.DIVEF)return'水里的鱼';if(a.act===A.FROG)return'水边的青蛙';if(a.act===A.PERCH)return'巢';if(a.act===A.HIDE)return'洞穴';if(a.act===A.PAL)return'守林人';if(a.act===A.FEED)return'#'+(-a.tid)+' 的尸体';if(a.gait>0)return`坐标 ${a.tx|0}, ${a.ty|0}`;return'原地'}
const seqOf=g=>{let s='';for(const v of g)s+='ACGT'[v>>6]+'ACGT'[v>>4&3]+'ACGT'[v>>2&3]+'ACGT'[v&3];return s};
function obsStatic(){const w=S.w,r=w.records.get(S.watch),el=$('#sheet');
  if(!S.watch||!r){el.innerHTML=`<h2>点一只动物，看它的一生</h2><p class="mute">也可以从这里挑一个正在发生的故事：</p><div class="g2" id="picks"></div><h3>如何看画面</h3><p>水边的涟漪是动物在喝水，尘土是有动物在冲刺，爱心代表交配，白色烟雾代表死亡。色彩与地面越接近的动物越难被发现。</p>`;
    const P=[['生育最多的母亲',a=>a.sp!==1?a.kids:-1],['最高世代',a=>a.gen],['猎杀最多的赤狼',a=>a.sp===1?a.kills+.01:-1],['跑得最快',a=>a.vmax],['视野最远',a=>a.vis],['正在追猎',a=>a.act===A.DIVE?3:a.act===A.CHASE?2:a.act===A.STALK?1:-1],['刚出生的幼崽',a=>-a.age],['最年长',a=>a.age],['稀有毛色',a=>a.rare?1:-1],['最信任你',a=>a.trust||-1]];
    $('#picks').innerHTML=P.map((p,i)=>`<button class="btn" data-pick="${i}">${p[0]}</button>`).join('');el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{let m=null,s=-1e9;for(const a of w.animals){const v=P[b.dataset.pick][1](a);if(v>s){s=v;m=a}}if(m&&(b.dataset.pick!=='5'||s>0)&&(!['2','8','9'].includes(b.dataset.pick)||s>=0))select(m.id);else toast('此刻没有符合条件的个体')});return}
  const a=w.byId.get(S.watch),col=UIC[r.sp],av=w.meanGenes(r.sp);
  const nd=(id,me)=>{const q=w.records.get(id);if(!id)return`<button class="node" disabled>奠基者<small>无父母</small></button>`;if(!q)return`<button class="node" disabled>#${id}<small>记录已归档</small></button>`;return`<button class="node${me?' me':''}${q.d>=0?' dead':''}" style="border-color:${UIC[q.sp]}" data-go="${id}">#${id}${q.sex?'♂':'♀'}<small>第${q.gen}代 ${q.d>=0?CAUSE[q.c]:'存活'}</small></button>`};
  const p=w.records.get(r.pa),m=w.records.get(r.ma),kids=r.kids.slice(-10).reverse(),mut=r.mut.map(([k,d])=>GENES[k]+(d>0?' +':' −')+Math.abs(Math.round(d/2.55))+'%').join('，');
  el.innerHTML=`<div class="who"><canvas id="face" width="40" height="34"></canvas><div><h2 style="margin:0">${esc(w.names.get(r.id)||SP[r.sp]+' #'+r.id)} ${r.sex?'雄':'雌'}</h2><div class="mute">${r.rare?RAREN[r.rare]+'的':''}${w.names.has(r.id)?SP[r.sp]+' #'+r.id:SP_ROLE[r.sp]}，第 ${r.gen} 代${a&&a.line>=0?'，'+esc(lineOf(a)===2?'混血'+SP[a.sp]:w.lineName(a.sp,lineOf(a))):''}</div><div id="life"></div></div></div>
  <div class="row" style="margin:10px 0"><button class="btn" id="fol" aria-pressed="${S.follow}">${S.follow?'跟随中':'跟随'}</button><button class="btn" id="tr" aria-pressed="${View.showTrail}">轨迹</button><button class="btn" id="se" aria-pressed="${View.showSense}">感知</button><button class="btn" id="un">取消</button>${cur()&&r.sp!==2?'<button class="btn on" id="be">变成它</button>':''}</div>
  <div class="nm"><input id="nm" maxlength="8" placeholder="给它取个名字" aria-label="名字" value="${esc(w.names.get(r.id)||'')}"><button class="btn" id="nmb">${w.names.has(r.id)?'改名':'取名'}</button></div>
  <div id="vit"></div><div id="desc"></div>
  <h3>生平日记</h3><ol class="log" id="dia"></ol>
  <h3>家族树</h3><div class="tree">${r.pa||r.ma?`<div>${[p&&p.pa,p&&p.ma,m&&m.pa,m&&m.ma].map(i=>i===undefined?'':nd(i)).join('')}</div><div>${nd(r.pa)}${nd(r.ma)}</div>`:`<div>${nd(0)}</div>`}<div>${nd(r.id,1)}</div><div>${kids.map(i=>nd(i)).join('')||'<span class="mute">还没有后代</span>'}</div></div>${r.kids.length>10?`<p class="mute">只显示最近 10 个后代，共 ${r.kids.length} 个。</p>`:''}
  <h3>基因属性</h3><p class="mute key" style="font-size:13px"><i style="background:${col}"></i>自身表达值　<i style="background:var(--ink)"></i>种群平均　<i style="background:var(--sun)"></i>两条等位基因</p>
  ${GENES.map((g,k)=>{const x=r.g[k*2]/2.55,y=r.g[k*2+1]/2.55,v=(x+y)/2;return`<div class="gene"><span>${g}</span><div><i style="width:${v}%;background:${col}"></i>${av?`<u style="left:${av[k]*100}%"></u>`:''}<s style="left:${x}%"></s><s style="left:${y}%"></s></div><span class="num">${Math.round(v)}</span></div>`}).join('')}
  <h3>出生时的突变</h3><p>${mut||(r.gen?'这一代没有新突变。':'奠基者，没有突变记录。')}</p>
  <h3>直系谱系的基因变化</h3><div class="row"><button class="btn" data-line="ma" aria-pressed="${S.line==='ma'}">沿母系</button><button class="btn" data-line="pa" aria-pressed="${S.line==='pa'}">沿父系</button></div><canvas id="gm" style="margin-top:8px"></canvas><p class="mute" id="gmt" style="font-size:14px">每列一代，越亮数值越高，黄点是突变。点按格子查看。</p>
  <h3>基因序列</h3><div class="seq">${seqOf(r.g)}</div><p class="mute" style="font-size:13px;margin-top:6px">每 4 个碱基编码一条等位基因，${NG} 个基因共 ${NG*2} 条。</p>`;
  const setN=()=>{const v=$('#nm').value.trim();$('#nm').blur();if(v)w.names.set(r.id,v);else w.names.delete(r.id);toast(v?'从现在起它叫 '+v:'已取消名字');obsStatic()};$('#nmb').onclick=setN;$('#nm').onkeydown=e=>{if(e.key==='Enter')setN()};
  $('#fol').onclick=()=>{S.follow=!S.follow&&!!cur();if(S.follow&&Rg.on())Rg.toggle(false);obsStatic()};$('#tr').onclick=()=>{View.showTrail=!View.showTrail;obsStatic()};$('#se').onclick=()=>{View.showSense=!View.showSense;obsStatic()};$('#un').onclick=()=>select(0);if($('#be'))$('#be').onclick=()=>Beast.start(r.id);
  el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>select(+b.dataset.go));el.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{S.line=b.dataset.line;obsStatic()});
  obsLive();geneMap(r)}
function geneMap(r){const c=$('#gm');if(!c)return;const ch=[];let q=r;while(q&&ch.length<40){ch.unshift(q);q=S.w.records.get(q[S.line])}
  const d=Math.min(2,devicePixelRatio||1),wd=c.clientWidth||320,lab=66,cw=Math.min(30,(wd-lab)/ch.length),rh=17;c.style.height=rh*NG+18+'px';c.width=wd*d;c.height=(rh*NG+18)*d;const x=c.getContext('2d');x.scale(d,d);x.font='13px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';x.textBaseline='middle';
  for(let k=0;k<NG;k++){x.fillStyle='#a3b8ab';x.fillText(GENES[k],0,k*rh+8);ch.forEach((o,i)=>{const v=(o.g[k*2]+o.g[k*2+1])/510,t=mixc([22,46,60],[150,226,232],v);x.fillStyle=`rgb(${t.map(n=>n|0)})`;x.fillRect(lab+i*cw,k*rh,Math.max(1,cw-1),rh-1);if(o.mut.some(m=>m[0]===k)){x.fillStyle='#f4d35e';x.fillRect(lab+i*cw+cw/2-2.5,k*rh+5.5,5,5)}})}
  x.fillStyle='#a3b8ab';x.fillText('第'+ch[0].gen+'代',lab,rh*NG+10);if(ch.length>4){x.textAlign='right';x.fillText('第'+r.gen+'代',lab+cw*ch.length,rh*NG+10)}
  c.onpointerdown=e=>{const b=c.getBoundingClientRect(),i=Math.floor((e.clientX-b.left-lab)/cw),k=Math.floor((e.clientY-b.top)/rh),o=ch[i];if(!o||k<0||k>=NG)return;const m=o.mut.find(m=>m[0]===k);$('#gmt').textContent=`第 ${o.gen} 代 #${o.id} 的${GENES[k]}：${Math.round((o.g[k*2]+o.g[k*2+1])/5.1)}${m?`，出生时突变 ${m[1]>0?'+':'−'}${Math.abs(Math.round(m[1]/2.55))}%`:''}`}}
function obsLive(){const w=S.w,r=w.records.get(S.watch);if(!r||!$('#life'))return;const a=w.byId.get(S.watch);
  const ev=[[r.b,r.gen?'出生，母亲是 #'+r.ma:'作为奠基者来到这里']].concat((r.ev||[]).map(e=>[e[0],DIA[e[1]](e[2])]),r.d>=0?[[r.d,'去世，'+CAUSE[r.c]]]:[]),dk=ev.length+':'+r.d;if($('#dia')&&$('#dia').dataset.k!==dk){$('#dia').dataset.k=dk;$('#dia').innerHTML=ev.reverse().map(e=>`<li><span class="mute num">${e[0]<0?'更早':'第'+(Math.floor(e[0]/TPD)+1)+'天'}</span><span>${esc(e[1])}</span></li>`).join('')}
  if(a){
    const f=$('#face'),x=f.getContext('2d'),s=animalSprite(a,0,a.v>.06?0:a.act===A.HIB||a.act===A.HIDE?2:a.act===A.EAT||a.act===A.DRINK||a.act===A.FEED||a.act===A.FISH?1:0,a.v>.06?Math.floor(View.t*6)&3:4);x.clearRect(0,0,40,34);x.drawImage(s.c,s.x,s.y,CELL_W,CELL_H,0,0,40,34);
    $('#life').innerHTML=`<b>${ACT[a.act]}</b>　${esc(a.why)}<br><span class="mute">目标：${esc(targetText(a))}</span>`;
    const br=(n,v,c)=>`<div class="bar"><span>${n}</span><b><i style="width:${clamp(v,0,1)*100}%;background:${c}"></i></b><span class="num">${Math.round(clamp(v,0,1)*100)}%</span></div>`,cost=(a.basal*(a.age<a.mature?.8:1))*TPD;
    $('#vit').innerHTML=br('生命',a.hp/a.hpM,a.hp<a.hpM*.4?'#e25c46':'#5fb06a')+br('饱食',a.E/a.EM,'#d9a441')+br('水分',1-a.th,'#4aa3c4')+br('体力',a.st,'#b9c7bd')+
     `<dl style="margin-top:8px">${[['年龄',ageD(a.age)+' / '+ageD(a.life)+' 天'],['成长',a.age<a.mature?'幼年':a.age>a.life*.82?'老年':'成年'],['饥饿程度',Math.round((1-a.E/a.EM)*100)+'%'],['口渴程度',Math.round(a.th*100)+'%'],['体重',(a.mass*(.35+.65*w.grow(a))*[44,32,44,13,62,4,30][a.sp]).toFixed(1)+' kg'],['最高速度',(a.vmax*TPS/T).toFixed(1)+' 格/秒'],['视觉范围',(w.sight(a)/T).toFixed(1)+' / '+(a.vis/T).toFixed(1)+' 格'],['攻击力',a.atk.toFixed(1)],['防御力',Math.round(a.def*62)+'% 减伤'],['每日耗能',cost.toFixed(1)],['适温',Math.round(a.tp-a.tw)+'~'+Math.round(a.tp+a.tw)+'°C'],['隐蔽度',Math.round(w.camo(a)*100)+'%'],['繁殖周期',(a.cycle/TPD).toFixed(1)+' 天'],['繁殖状态',a.preg>0?'怀孕，还有 '+ageD(a.preg)+' 天':a.age<a.mature?'未成熟':a.cd>0?'恢复中':'可繁殖'],['记忆容量',a.memN+' 处地点'],...(a.sp===5?[['飞行高度',Math.round(a.alt*40)+' 米']]:[]),['记得',a.mw.length+' 水 '+a.mf.length+' 食 '+a.md.length+' 险'],['父亲',a.pa?'#'+a.pa:'奠基者'],['母亲',a.ma?'#'+a.ma:'奠基者'],['后代',a.kids+' 只'],['所属代数','第 '+a.gen+' 代'],['健康',a.sick>0?'染病，还有 '+ageD(a.sick)+' 天':a.immT>w.tick?'已免疫':a.hp<a.hpM*.6?'受伤':'健康'],['亲近你',a.trust?a.trust+' / 5':'陌生']].concat(a.sp===1||a.sp===4?[['成功猎杀',a.kills+' 次'],['累计进食',Math.round(a.ate)+'']]:[]).map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}</dl>`;
    if($('#desc').innerHTML)$('#desc').innerHTML='';
  }else{
    $('#life').innerHTML=`<b>已死亡</b>，${CAUSE[r.c]||'原因不明'}<br><span class="mute">活了 ${ageD(r.d-r.b)} 天，留下 ${r.kids.length} 个后代</span>`;$('#vit').innerHTML='';
    const f=$('#face'),x=f.getContext('2d');if(!f.dataset.d){f.dataset.d=1;const e=k=>(r.g[k*2]+r.g[k*2+1])/510,s=corpseSprite({sp:r.sp,m:1,m0:1,s:r.sp===3?.5:r.sp===4?1.5:r.sp>4?.62:.65+.85*e(0),rgb:RARE[r.rare]||coat(r.sp,e(G.HUE),e(G.SHADE))});x.clearRect(0,0,40,34);x.drawImage(s.c,s.x,s.y,CELL_W,CELL_H,0,-6,40,34)}
    const L=living(r.id,60),key=L.slice(0,8).join()+S.auto;if($('#desc').dataset.k!==key){$('#desc').dataset.k=key;$('#desc').innerHTML=`<h3>它的血脉${L.length?`：还有 ${L.length>=60?'60+':L.length} 个后代存活`:'已经断绝'}</h3>${L.length?`<div class="row">${L.slice(0,8).map(i=>`<button class="btn" data-go="${i}">#${i} 第${w.records.get(i).gen}代</button>`).join('')}</div>`:''}<div class="row" style="margin-top:8px"><button class="btn" id="auto" aria-pressed="${S.auto}">死亡后自动跟随后代：${S.auto?'开':'关'}</button></div>`;
      $('#desc').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>select(+b.dataset.go));$('#auto').onclick=()=>{S.auto=!S.auto;$('#desc').dataset.k='';obsLive()}}
  }}
function watchDeath(){if(!S.watch||S.w.byId.has(S.watch))return;const r=S.w.records.get(S.watch);if(!r||r.d<0||S.deadSeen===S.watch)return;S.deadSeen=S.watch;const L=living(S.watch,30);
  toast(`${S.w.names.get(r.id)||SP[r.sp]+' #'+r.id} 已死亡（${CAUSE[r.c]}），活了 ${ageD(r.d-r.b)} 天`);if(S.follow&&S.auto&&L.length){const id=L[0],o=S.watch;setTimeout(()=>{if(S.watch===o&&S.w.byId.has(id)){select(id,true,true);toast('继续追踪它的后代 #'+id)}},2200)}S.sig=''}

/* ---------- 上帝面板 ---------- */
function godPanel(){const w=S.w,P=w.params,e=w.env,el=$('#sheet');
  const sl=(k,n,a,b,s,f)=>`<div class="sl"><label for="p-${k}">${n}</label><input type="range" id="p-${k}" min="${a}" max="${b}" step="${s}" value="${P[k]}"><output id="o-${k}">${f(P[k])}</output></div>`;
  const F={rain:v=>Math.round(v*100)+'%',temp:v=>(v>0?'+':'')+v+'°C',regrow:v=>Math.round(v*100)+'%',mut:v=>(v*100).toFixed(v<.1?1:0)+'%'};
  el.innerHTML=`<h2>选一个工具，直接在地图上画</h2><div class="tools">${TOOLS.map(t=>`<button data-tool="${t[0]}" aria-pressed="${S.tool===t[0]}"><canvas data-i="${t[0]}"></canvas>${t[1]}</button>`).join('')}</div>
  <div class="chips" id="terr" ${S.tool==='terrain'?'':'hidden'}>${TERRS.map(t=>`<button data-b="${t[0]}" aria-pressed="${S.paintB===t[0]}"><i style="background:rgb(${GROUND[1][t[0]]})"></i>${t[1]}</button>`).join('')}</div>
  <h3>立即发生</h3><div class="tools" style="grid-template-columns:repeat(5,minmax(0,1fr))">${[['drought','sun','大旱'],['storm','rain','暴雨'],['ice','ice','冰河期'],['plague','bug','瘟疫'],['restore','ok','恢复']].map(b=>`<button data-ev="${b[0]}"><canvas data-i="${b[1]}"></canvas>${b[2]}</button>`).join('')}</div>
  <h3>环境参数</h3>${sl('rain','降雨量',0,2.5,.05,F.rain)}${sl('temp','环境温度',-20,20,1,F.temp)}${sl('regrow','食物再生',0,3,.05,F.regrow)}${sl('mut','突变概率',0,.6,.005,F.mut)}
  <button class="btn" id="mig" aria-pressed="${!!P.migrate}" style="width:100%;margin-top:6px">濒危时允许外来个体迁入：${P.migrate?'开':'关'}</button><p class="mute" style="font-size:14px;margin-top:6px">关掉以后，灭绝就是永久的。</p>
  <h3>当前气候</h3><dl id="clim"></dl>`;putIcons(el);
  el.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>b.dataset.tool==='undo'?undo():setTool(S.tool===b.dataset.tool?'':b.dataset.tool));
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{S.paintB=+b.dataset.b;setTool('terrain')});
  el.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{const k=b.dataset.ev;w.runEvent({k,days:{drought:6,storm:2,ice:15}[k],sp:0});if(k==='plague'&&!w.animals.some(a=>a.sick))toast('没有草鹿可以染病');if(k==='restore')godPanel()});
  $('#mig').onclick=()=>{P.migrate=P.migrate?0:1;const y=el.scrollTop;godPanel();el.scrollTop=y};for(const k in F)$('#p-'+k).oninput=ev=>{P[k]=+ev.target.value;$('#o-'+k).textContent=F[k](P[k])};godLive()}
function godLive(){const e=S.w.env,c=$('#clim');if(!c)return;c.innerHTML=[['日均温',S.w.isle?e.isl.map((q,k)=>(S.w.isle.t[k]<0?'冷':'暖')+(e.temp+q.dt).toFixed(0)+'°').join(' '):e.temp.toFixed(1)+'°C'],['土壤湿度',Math.round(e.moist*100)+'%'],['水位',Math.round(e.level*100)+'%'],['植物生长',Math.round(e.g*100)+'%'],['积雪',Math.round(e.snow*100)+'%'],['水面',e.frozen?'封冻':'流动'],['山火风险',S.w.dryness()>.6?'高':S.w.dryness()>.3?'中':'低'],['燃烧中',S.w.fires.length+' 格']].map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}
function setTool(t){if(t&&Rg.on())Rg.toggle(false);S.tool=t;$('#view').classList.toggle('tool',!!t);$('#toolchip').hidden=!t;$('#hint').hidden=true;View.ring=null;
  if(t){const n=t==='terrain'?'改为'+TERRS.find(q=>q[0]===S.paintB)[1]:{herb:'放草鹿',carn:'放赤狼',plant:'种植物',river:'画河流',lake:'挖湖泊',remove:'移除生物',meteor:'召唤陨石',rabbit:'放野兔',bear:'放棕熊',hawk:'放苍鹰',otter:'放水獭',fire:'点燃山火',fence:'筑围栏',bridge:'架木桥',raze:'拆除建筑'}[t];$('#toolname').textContent=n}
  if(S.tab==='god'){if(t&&innerWidth<860&&t!=='terrain')openTab('');else godPanel()}}

/* ---------- 撤销：记录每一笔之前的地形、建筑、植物与个体名单 ---------- */
S.undo=[];
function mark(){const w=S.w;S.undo.push({w,t:S.tool,b:w.biome.slice(),d:w.depth.slice(),u:w.build.slice(),p:w.plants.map(p=>[p,p.bio]),a:w.animals.slice(),c:w.corpses.slice(),n:w.nextId});if(S.undo.length>12)S.undo.shift()}
function undo(){const s=S.undo.pop(),w=S.w;if(!s||s.w!==w)return toast('没有可以撤销的操作');if(s.t==='meteor'||s.t==='fire')return toast('陨石和山火无法撤销');
  if(s.t in TSP){const L=w.animals.filter(a=>a.id>=s.n&&a.gen===0);for(const a of L){w.byId.delete(a.id);w.records.delete(a.id)}w.animals=w.animals.filter(a=>!L.includes(a))}
  else if(s.t==='remove'){const live=new Set(w.animals);for(const a of s.a)if(a.dead&&!live.has(a)){const r=w.records.get(a.id);if(!r||r.c!==8)continue;a.dead=false;r.d=r.c=-1;w.animals.push(a);w.byId.set(a.id,a);w.died--;w.cause[a.sp][8]--}}
  else if(s.t==='plant'){const old=new Set(s.p.map(q=>q[0]));for(const p of w.plants.slice())if(!old.has(p)&&p.age<TPD)w.delPlant(p)}
  for(let i=0;i<W*H;i++){if(w.biome[i]!==s.b[i]){w.biome[i]=s.b[i];w.dry[i]=0;w.dirty.push(i)}w.depth[i]=s.d[i];w.build[i]=s.u[i]}
  if(s.t!=='plant')for(const[p,bio]of s.p)if(p.bio<0&&w.plantAt[p.i]<0&&w.biome[p.i]>1&&w.build[p.i]!==1){p.bio=bio;w.plantAt[p.i]=w.plants.length;w.plants.push(p);w.pcell[(p.y>>6)*w.CW+(p.x>>6)].push(p)}
  w.updateDry();w.waterField();w.linkBridges();w.nbD=1;toast('已撤销：'+TOOLS.find(q=>q[0]===s.t)[1])}

/* ---------- 进化长廊：用各时期的平均基因画出当时的“平均个体” ---------- */
const TELL=[['体型变大，更难被扑倒，也更费食物','体型变小，吃得少也能活'],['跑得更快，更耗体力','跑得更慢，省下了能量'],['看得更远，眼睛的维持成本更高','视力变弱，省下了能量'],['活得更久，成熟更晚','寿命更短，成熟更早'],['生得更勤，幼崽更弱小','生得更少，幼崽更强壮'],['攻击更强','攻击变弱，省下了能量'],['防御更厚，跑动更慢','防御变薄，换来速度'],['代谢更快，恢复快也饿得快','代谢变慢，更耐饿'],['更适应炎热','更适应寒冷'],['更能忍受冷热变化','对气候更挑剔'],['记得更多地点','记性变差，省下了能量'],['更爱结群','更爱独处'],['更警觉，逃得更早','更大胆，少跑冤枉路'],['毛色偏向青绿','毛色偏向红褐'],['毛色变浅','毛色变深'],['更能抵抗疫病','免疫力下降，省下了能量']];
function meanSprite(sp,m){const e=k=>m[k],s=sp===3?.36+.22*e(0):sp===4?1.3+.5*e(0):sp>4?.5+.26*e(0):.65+.85*e(0),q=sp===3?2:sp>4?(e(0)>.5?2:1):clamp(sp===4?(s-.7)*4.4:(s-.4)*4.6,0,5);return paintAnimal({sp,q,c:coat(sp,e(G.HUE),e(G.SHADE)),horn:sp>2||sp===1?0:clamp(Math.round(.6+e(G.DEF)*3.4),1,3),juv:0,spot:e(G.SHADE)>.6,view:0,pose:0,f:4,lg:clamp(Math.round(e(1)*6-1.6),0,3),fl:e(G.INS)>.56?1:0,ear:e(G.VIS)>.56?1:0}).canvas()}
function gallery(){const w=S.w,sp=S.gsp,f=w.founderMean[sp],el=$('#gal');if(!el||!f)return;const E=w.eras.filter(e=>e.g[sp]),cur=w.meanGenes(sp),key=sp+':'+E.length+':'+w.seed+':'+!!cur+':'+w.eraEvery;if(el.dataset.k===key)return;el.dataset.k=key;
  let L=[{d:0,g:f}].concat(E.map(e=>({d:e.d,g:e.g[sp]})));if(L.length>9){const st=(L.length-1)/8;L=Array.from({length:9},(_,i)=>L[Math.round(i*st)])}
  el.innerHTML=L.map((e,i)=>`<figure><canvas width="40" height="34"></canvas><figcaption>${i?'第'+(e.d+1)+'天':'奠基者'}</figcaption></figure>`).join('');el.querySelectorAll('canvas').forEach((c,i)=>c.getContext('2d').drawImage(meanSprite(sp,L[i].g),0,0));el.scrollLeft=1e5;
  const last=cur||L[L.length-1].g,D=last.map((v,k)=>[(v-f[k])*100,k]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])).filter(q=>Math.abs(q[0])>=3).slice(0,3);
  $('#galt').textContent=L.length<2?'还在第一批个体的时代，运行 4 天后会留下第一张画像。':(cur?'到现在，':'灭绝之前，')+SP[sp]+(D.length?D.map(q=>TELL[q[1]][q[0]>0?0:1]+`（${GENES[q[1]]} ${q[0]>0?'+':'−'}${Math.abs(q[0]).toFixed(0)}）`).join('；')+'。':'和奠基者相比还没有明显变化。')}

/* ---------- 数据面板 ---------- */
const CH=[
 ['pop','种群数量',h=>h.n,SP,0],['plant','植物数量',h=>[h.p],['植物'],0,['#199e70']],
 ['spd','平均移动速度（格/秒）',h=>h.t.map(t=>t[0]),SP,1],['siz','平均体型',h=>h.t.map(t=>t[1]),SP,2],
 ['vis','平均视野（格）',h=>h.t.map(t=>t[2]),SP,1],['div','基因多样性',h=>h.t.map(t=>t[3]),SP,1],
 ['bd','每日出生与死亡',h=>[h.b,h.x],['出生','死亡'],1,['#199e70','#d95926']]];
const hover={};
function dataPanel(){const el=$('#sheet');
  el.innerHTML=`<div class="tiles" id="tiles"></div><h3>进化长廊</h3><div class="row" id="gsq"></div><div class="gal scroll" id="gal"></div><p id="galt"></p><div id="iso"></div><div id="isob"></div>${CH.map(c=>`<figure class="chart"><figcaption id="k-${c[0]}"></figcaption><canvas id="c-${c[0]}"></canvas></figure>`).join('')}
  <figure class="chart"><figcaption><strong>捕食者与猎物的关系</strong><span>横轴猎物，纵轴赤狼</span></figcaption><canvas id="c-phase" style="height:190px"></canvas></figure>
  <h3 id="gst"></h3><div class="row" id="gsp"></div><p class="mute key" id="gsk" style="font-size:13px;margin:8px 0 4px"></p><div id="gs"></div>
  <h3>死亡原因</h3><div id="dc"></div>
  <h3>事件记录</h3><ol class="log" id="log"></ol><details id="tb"><summary>查看采样数据表</summary><div class="scroll"><table id="tbl"></table></div></details>`;
  for(const c of CH){const k=c[0],v=$('#c-'+k),f=e=>{const b=v.getBoundingClientRect();hover[k]=clamp((e.clientX-b.left-36)/(b.width-44),0,1);chart(c)};v.onpointermove=f;v.onpointerdown=f;v.onpointerleave=()=>{delete hover[k];chart(c)}}
  dataLive()}
function prep(c){const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.font='12px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';return[x,w,h]}
const nice=(a,b)=>{const r=(b-a)||1,s=Math.pow(10,Math.floor(Math.log10(r/2))),m=[1,2,2.5,5,10].find(k=>r/(s*k)<=3)||10;return s*m};
function chart(c){const[k,ti,get,nm,dec,cl]=c,cv=$('#c-'+k);if(!cv)return;const H0=S.w.hist,[x,w,h]=prep(cv),col=cl||UIC,L=36,R=8,TP=8,BT=20,n=H0.length;
  let lo=1e9,hi=-1e9;const used=nm.map((_,i)=>H0.some(q=>get(q)[i]));for(const q of H0){const v=get(q);for(let i=0;i<nm.length;i++)if(used[i]&&v[i]!=null){if(v[i]<lo)lo=v[i];if(v[i]>hi)hi=v[i]}}
  if(hi<lo){lo=0;hi=1}if(k==='pop'||k==='plant'||k==='bd')lo=0;const st=nice(lo,Math.max(hi,lo+1e-3));lo=Math.floor(lo/st+1e-6)*st;hi=Math.max(lo+st,Math.ceil(hi/st-1e-6)*st);
  const d0=H0[0].d,d1=Math.max(H0[n-1].d,d0+1),X=d=>L+(d-d0)/(d1-d0)*(w-L-R),Y=v=>TP+(1-(v-lo)/(hi-lo))*(h-TP-BT);
  x.strokeStyle='#2f463d';x.fillStyle='#a3b8ab';x.lineWidth=1;x.textAlign='right';x.textBaseline='middle';for(let v=lo;v<=hi+1e-6;v+=st){const y=Math.round(Y(v))+.5;x.beginPath();x.moveTo(L,y);x.lineTo(w-R,y);x.stroke();x.fillText(+v.toFixed(3)+'',L-5,y)}
  x.textBaseline='alphabetic';x.textAlign='left';x.fillText('第'+Math.floor(d0+1)+'天',L,h-4);x.textAlign='right';x.fillText('第'+Math.floor(d1+1)+'天',w-R,h-4);
  x.lineWidth=2;x.lineJoin=x.lineCap='round';nm.forEach((_,i)=>{if(!used[i])return;x.strokeStyle=col[i];x.beginPath();let pen=false;for(const q of H0){const v=get(q)[i];if(v==null){pen=false;continue}const a=X(q.d),b=Y(v);pen?x.lineTo(a,b):x.moveTo(a,b);pen=true}x.stroke()});
  let j=n-1;if(hover[k]!=null){const d=d0+hover[k]*(d1-d0);let bd=1e9;H0.forEach((q,i)=>{const e=Math.abs(q.d-d);if(e<bd){bd=e;j=i}});x.strokeStyle='#a3b8ab';x.lineWidth=1;x.beginPath();x.moveTo(X(H0[j].d),TP);x.lineTo(X(H0[j].d),h-BT);x.stroke()}
  const v=get(H0[j]);nm.forEach((_,i)=>{if(!used[i]||v[i]==null)return;x.fillStyle='#16241f';x.beginPath();x.arc(X(H0[j].d),Y(v[i]),6,0,6.283);x.fill();x.fillStyle=col[i];x.beginPath();x.arc(X(H0[j].d),Y(v[i]),4,0,6.283);x.fill()});
  $('#k-'+k).innerHTML=`<strong>${ti}</strong>${hover[k]!=null?`<span class="num">第${Math.floor(H0[j].d+1)}天</span>`:''}`+nm.map((q,i)=>used[i]?`<span class="num"><i style="background:${col[i]}"></i>${q} ${v[i]==null?'无':(+v[i]).toFixed(dec)}</span>`:'').join('')}
const pry=q=>q.n[0]+q.n[2]+(q.n[3]||0);
function phase(){const cv=$('#c-phase');if(!cv)return;const[x,w,h]=prep(cv),H0=S.w.hist.slice(-240),L=36,B0=22;let mx=10,my=5;for(const q of H0){mx=Math.max(mx,pry(q));my=Math.max(my,q.n[1])}
  const sx=nice(0,mx),sy=nice(0,my);mx=Math.ceil(mx/sx)*sx;my=Math.ceil(my/sy)*sy;const X=v=>L+v/mx*(w-L-14),Y=v=>8+(1-v/my)*(h-8-B0);x.strokeStyle='#2f463d';x.fillStyle='#a3b8ab';x.lineWidth=1;x.textAlign='right';x.textBaseline='middle';
  for(let v=0;v<=my+.01;v+=sy){const y=Math.round(Y(v))+.5;x.beginPath();x.moveTo(L,y);x.lineTo(w-14,y);x.stroke();x.fillText(+v.toFixed(2)+'',L-5,y)}x.textAlign='center';x.textBaseline='alphabetic';for(let v=sx;v<=mx+.01;v+=sx)x.fillText(+v.toFixed(2)+'',X(v),h-5);
  x.lineWidth=2;x.lineCap='round';for(let i=1;i<H0.length;i++){const a=H0[i-1],b=H0[i];x.globalAlpha=.12+.88*Math.pow(i/H0.length,2);x.strokeStyle='#d95926';x.beginPath();x.moveTo(X(pry(a)),Y(a.n[1]));x.lineTo(X(pry(b)),Y(b.n[1]));x.stroke()}x.globalAlpha=1;
  const q=H0[H0.length-1];x.fillStyle='#16241f';x.beginPath();x.arc(X(pry(q)),Y(q.n[1]),7,0,6.283);x.fill();x.fillStyle='#d95926';x.beginPath();x.arc(X(pry(q)),Y(q.n[1]),5,0,6.283);x.fill()}
const isleName=(w,k)=>w.isle?(w.isle.t[k]<0?'冷岛':'暖岛'):k?'东岛':'西岛';
/* 两岛对照：画像用两边活着的个体的平均基因画出，曲线是每次采样时的真实遗传距离 */
const isleMean=(w,sp)=>w.sides(sp).slice(0,2).map((L,k)=>({n:L.length,m:w.meanOf(L),home:[0,1].map(q=>L.filter(a=>(a.x<PW/2?0:1)===q).length)}));
const sideName=(w,sp,k)=>w.split&&w.split[sp]?w.lineName(sp,k):isleName(w,k);
const pairPic=(w,sp,H,cap)=>`<div class="gal isles">${[0,1].map(k=>`<figure class="${w.isle?w.isle.t[k]<0?'cold':'warm':''}"><canvas width="40" height="34"></canvas><figcaption>${esc(cap(k))}</figcaption></figure>`).join('')}</div>`;
const pairDraw=(el,sp,H)=>el.querySelectorAll('.isles canvas').forEach((c,k)=>{if(H[k].m)c.getContext('2d').drawImage(meanSprite(sp,H[k].m),0,0)});
/* 和另一边比，最不一样的几处 */
const contrast=(a,b,n)=>GENES.map((_,q)=>[Math.round((b[q]-a[q])*100),q]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])).slice(0,n);
/* 新物种诞生：停下来，把两边此刻的平均个体摆在一起，可以当场取名 */
function splitCard(sp){const w=S.w,H=isleMean(w,sp);if(!H[0].m||!H[1].m)return;Kin.sync();const x=w.isoMate(sp),D=contrast(H[0].m,H[1].m,4),old=[0,1].map(k=>w.lineName(sp,k)),br=w.strait();
  Home.open(`<h2>新物种诞生</h2><p>第 ${w.split[sp]+1} 天，两座岛上的${SP[sp]}平均差异超过了交配的极限，已经算两个物种，都收进了图鉴。</p>${pairPic(w,sp,H,k=>isleName(w,k)+' '+H[k].n+' 只')}<div class="two2">${[0,1].map(k=>`<div class="nm1"><input id="kn${k}" maxlength="8" value="${esc(old[k])}" aria-label="给${isleName(w,k)}的物种取名"></div>`).join('')}</div><p>和${isleName(w,0)}相比，${isleName(w,1)}的${SP[sp]}：</p><ul>${D.map(q=>`<li>${TELL[q[1]][q[0]>0?0:1]}（${GENES[q[1]]}差 ${Math.abs(q[0])} 分）</li>`).join('')}</ul><p class="mute">随意各挑一只，有 ${Math.round(x*100)}% 的组合生不出后代。</p>${br?'':'<button class="btn" id="kb">架一座桥，让它们重逢</button>'}`,D=>{pairDraw(D,sp,H);
    for(const k of[0,1])D.querySelector('#kn'+k).onchange=e=>Kin.name(w,sp,k,e.target.value);if(D.querySelector('#kb'))D.querySelector('#kb').onclick=()=>{D.querySelectorAll('input').forEach(i=>i.blur());Home.close();crossStrait()}})}
/* 重逢和结局各弹一次卡，数字都是此刻数出来的 */
function meetCard(sp){const w=S.w,m=w.meet&&w.meet[sp];if(!m)return;Kin.sync();const H=isleMean(w,sp),P=w.sides(sp);
  Home.open(`<h2>${m.end?m.how==='mix'?'两个物种融合了':m.how==='one'?'一个物种消失了':'两个物种都消失了':'重逢'}</h2><p>${esc(Kin.tale(w,sp))}</p>${pairPic(w,sp,H,k=>w.lineName(sp,k)+' '+H[k].n+' 只')}${P[2].length?`<p>还有 ${P[2].length} 只混血。</p>`:''}${m.end?'':'<p class="mute">头顶的小菱形标出它们各是哪个物种。能不能一起活下去，要看它们自己。</p><button class="btn" id="kv">去看看</button>'}`,D=>{pairDraw(D,sp,H);if(D.querySelector('#kv'))D.querySelector('#kv').onclick=()=>{Home.close();lookAt(m.x,m.y)}})}
function lookAt(x,y){if(Rg.on())return;S.follow=false;View.goal.x=x;View.goal.y=y;View.goal.z=Math.max(View.goal.z,2);View.clampCam();if(innerWidth<860)openTab('')}
function crossStrait(){const w=S.w,had=w.strait(),at=w.straitBridge();if(!at)return toast('两座岛离得太远，架不起桥');w.nbD=1;w.nb=1;Snd.play('chop');toast(had?'桥拆掉了，已经过去的留在了对岸':'桥架好了，动物走到桥头才会过去');lookAt(at[0],at[1]);if(S.tab==='data')dataLive()}
/* 新物种图鉴：跨世界保存在本机，记下诞生地、名字、样子和后来的命运 */
const Kin={L:null,key:'',
  all(){if(!this.L)try{this.L=JSON.parse(store.get('kin')||'[]')||[]}catch(e){this.L=[]}return this.L},
  id:(w,q)=>[w.seed,q.s,q.k,q.d].join('-'),
  sync(){const w=S.w;if(!w||!w.nsp)return;const L=this.all();for(const q of w.nsp){const id=this.id(w,q);let e=L.find(e=>e.id===id);if(!e){L.push(e={id,seed:w.seed,s:q.s,k:q.k,d:q.d,cold:q.cold,n:q.n,name:q.name,g:q.g});if(L.length>60)L.shift()}const o=w.nsp.find(o=>o.s===q.s&&o.k!==q.k);e.name=q.name;e.o=o&&o.name;e.og=o&&o.g;if(w.meet&&w.meet[q.s])e.t=this.tale(w,q.s)}
    const s=JSON.stringify(L);if(s!==this.key){this.key=s;store.set('kin',s)}},
  name(w,s,k,v){const q=w.nsp&&w.nsp.find(q=>q.s===s&&q.k===k);v=v.trim();if(!q||!v||v===q.name)return;q.name=v;this.sync();toast('从现在起它们叫 '+v)},
  /* 照实说现在的状况：不替它们下结论 */
  tale(w,s){const m=w.meet&&w.meet[s];if(!m)return'';const a=w.lineName(s,0),b=w.lineName(s,1),P=w.sides(s).map(L=>L.length),t='第 '+(m.d+1)+' 天，'+a+'和'+b+'重逢了。';if(!m.end)return t+(Math.floor(w.day)===m.d?'现在':'到第 '+(Math.floor(w.day)+1)+' 天，')+'两个物种都还在（'+P[0]+' 只和 '+P[1]+' 只'+(P[2]?'，另有混血 '+P[2]+' 只':'')+'）。';
    return t+(m.how==='mix'?'第 '+(m.end+1)+' 天，它们融合成了一个混血种群。':m.how==='none'?'第 '+(m.end+1)+' 天，两个物种都消失了。':'第 '+(m.end+1)+' 天，'+(P[0]?b:P[1]?a:'其中一个物种')+'消失了。')},
  photo(w,b,img){const k=lineOf(b);if(k<0||k>1||!w.nsp)return;this.sync();const q=w.nsp.find(q=>q.s===b.sp&&q.k===k),e=q&&this.all().find(e=>e.id===this.id(w,q));if(e){if(!e.img)toast(e.name+'的照片收进了图鉴');e.img=img;this.sync()}},
  panel(){this.sync();const L=this.all();return`<h3>新物种图鉴 ${L.length}</h3>`+(L.length?`<div class="cards">${L.slice().reverse().map(e=>`<button class="btn card kin ${e.cold>0?'cold':e.cold===0?'warm':''}" data-kin="${e.id}"><canvas width="40" height="34"></canvas><span><b>${esc(e.name)}</b><small>第 ${e.d+1} 天从${SP[e.s]}分化出来</small></span></button>`).join('')}</div>`:'<p class="mute">还没有。选“两岛”世界，等两边的动物分化到无法交配，新物种就会收进这里。</p>')},
  bind(el){el.querySelectorAll('[data-kin]').forEach(b=>{const e=this.all().find(e=>e.id===b.dataset.kin);b.querySelector('canvas').getContext('2d').drawImage(meanSprite(e.s,e.g),0,0);b.onclick=()=>this.card(e)})},
  card(e){const w=S.w,q=w.nsp&&w.nsp.find(q=>this.id(w,q)===e.id),D=e.og?contrast(e.og,e.g,4):[];
    Home.open(`<div class="heroTop pt kin ${e.cold>0?'cold':e.cold===0?'warm':''}"><canvas id="kc" width="40" height="34"></canvas><div><label for="kn">物种名</label><input id="kn" maxlength="8" value="${esc(e.name)}"><span class="mute">第 ${e.d+1} 天，${e.cold<0?e.k?'东岛':'西岛':e.cold?'冷岛':'暖岛'}，诞生时 ${e.n} 只</span></div></div>${e.img?`<img class="kimg" src="${e.img}" alt="${esc(e.name)}的照片">`:''}${D.length?`<p>和对岸的${esc(e.o||SP[e.s])}相比：</p><ul>${D.map(q=>`<li>${TELL[q[1]][q[0]>0?0:1]}（${GENES[q[1]]}差 ${Math.abs(q[0])} 分）</li>`).join('')}</ul>`:''}<p>${esc(e.t||'还没有和对岸的亲戚重逢。')}</p><p class="mute">画像由诞生那天全体的平均基因画成。世界编号 ${e.seed}</p>`,el=>{
      el.querySelector('#kc').getContext('2d').drawImage(meanSprite(e.s,e.g),0,0);el.querySelector('#kn').onchange=v=>{if(q)this.name(w,e.s,e.k,v.target.value);else if(v.target.value.trim()){e.name=v.target.value.trim();this.sync();store.set('kin',JSON.stringify(this.all()))}}})}};
/* 数据面板里的重逢：按钮只在状态变化时重画，不然点到一半会被换掉 */
function reuLive(isl){const el=$('#isob'),w=S.w,sp=S.gsp;if(!isl||!(sp===0||sp===1||sp===3)){if(el.innerHTML)el.innerHTML='',el.dataset.k='';return}
  const born=w.split&&w.split[sp],m=w.meet&&w.meet[sp],br=!!w.strait(),go=FF.goals(w).find(g=>!g.d),k=[sp,!!born,!!m,br,View.lines,w.seed,go&&go.k].join();
  if(el.dataset.k!==k){el.dataset.k=k;el.innerHTML=`<h3>架桥重逢</h3><div id="reuT"></div><div class="row"><button class="btn${born&&!br?' on':''}" id="reuB">${br?'拆掉海峡上的桥':'在海峡最窄处架桥'}</button>${m?`<button class="btn" id="reuL" aria-pressed="${View.lines}">标出物种</button>`:''}${go?`<button class="btn${born?'':' on'}" id="reuF">快进${go.n}</button>`:''}</div>${m?'<figure class="chart"><figcaption><strong>重逢以后</strong><span id="reuK"></span></figcaption><canvas id="reuC" style="height:140px"></canvas></figure>':''}`;
    $('#reuB').onclick=()=>crossStrait();if($('#reuF'))$('#reuF').onclick=()=>FF.start(go);if($('#reuL'))$('#reuL').onclick=()=>{View.lines=!View.lines;dataLive()}}
  if(!born){$('#reuT').innerHTML=`<p class="mute">${br?'桥通着，两边的'+SP[sp]+'会混在一起，差异会慢慢缩小。':'两边还是同一个物种。现在架桥会让它们重新混在一起，分化就前功尽弃了。'}</p>`;return}
  const P=w.sides(sp),at=L=>[0,1].map(q=>L.filter(a=>(a.x<PW/2?0:1)===q).length),N=P.map(at),nm=[w.lineName(sp,0),w.lineName(sp,1),'混血'],tot=[0,1].map(q=>N[0][q]+N[1][q]+N[2][q]),mx=Math.max(1,...tot);
  $('#reuT').innerHTML=`<p>${m?esc(Kin.tale(w,sp)):br?'桥已经架好，两个物种还没有碰面。':'隔着海它们碰不到面。架桥以后，动物走到桥头会自己过去，结局由它们自己决定。'}</p><div class="reu">${[0,1].map(q=>`<div><span>${isleName(w,q)}</span><b>${[0,1,2].map(k=>N[k][q]?`<i style="width:${N[k][q]/mx*100}%;background:${lineC(w,k)}"></i>`:'').join('')}</b><span class="num">${tot[q]} 只</span></div>`).join('')}</div><p class="mute key">${[0,1,2].filter(k=>k<2||P[2].length).map(k=>`<span><i style="background:${lineC(w,k)}"></i>${esc(nm[k])} ${P[k].length}</span>`).join('')}</p>`;
  const c=$('#reuC');if(!c||m.log.length<1)return;$('#reuK').textContent='各物种的数量';const[x,W0,h]=prep(c),L=m.log.concat([[Math.max(m.log[m.log.length-1][0]+.01,w.day),...P.map(L=>L.length)]]),d0=L[0][0],d1=L[L.length-1][0],my=Math.max(10,...L.map(q=>Math.max(q[1],q[2],q[3]))),st=nice(0,my),top=Math.ceil(my/st)*st,X=d=>36+(d-d0)/(d1-d0)*(W0-46),Y=v=>8+(1-v/top)*(h-28);
  x.fillStyle='#a3b8ab';x.strokeStyle='#2f463d';x.lineWidth=1;x.textAlign='right';x.textBaseline='middle';for(let v=0;v<=top+.01;v+=st){const y=Math.round(Y(v))+.5;x.beginPath();x.moveTo(36,y);x.lineTo(W0-10,y);x.stroke();x.fillText(v,31,y)}
  x.textBaseline='alphabetic';x.textAlign='left';x.fillText('第'+(d0+1)+'天',36,h-4);x.textAlign='right';x.fillText('第'+(Math.floor(d1)+1)+'天',W0-10,h-4);x.lineWidth=2;x.lineJoin='round';for(const k of[2,0,1]){if(k===2&&!L.some(q=>q[3]))continue;x.strokeStyle=lineC(w,k);x.beginPath();L.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1+k])):x.moveTo(X(q[0]),Y(q[1+k])));x.stroke()}}
function isoLive(isl){const el=$('#iso'),w=S.w,sp=S.gsp;if(!isl){if(el.innerHTML)el.innerHTML='';return}
  const v=w.isoDist(sp),H=isleMean(w,sp);
  const at=w.split&&w.split[sp],x=v==null?null:w.isoMate(sp),L=(w.isoLog||[]).filter(q=>q[1+sp]!=null);
  el.innerHTML=`<h3>两座岛的${SP[sp]}</h3><div class="gal isles">${[0,1].map(k=>`<figure class="${w.isle?w.isle.t[k]<0?'cold':'warm':''}"><canvas width="40" height="34"></canvas><figcaption>${at?esc(sideName(w,sp,k)):isleName(w,k)+'（'+(k?'东':'西')+'）'} ${H[k].n} 只</figcaption></figure>`).join('')}</div>`+
   (at?`<p class="born">${at>1?'第 '+(at+1)+' 天，':''}两岛的${SP[sp]}分化成了两个物种。${v!=null&&v<ISO?'后来又靠近了一些，部分个体重新能交配。':''}</p>`:'')+
   (v==null?`<p class="mute">${at?'其中一个物种':'至少一座岛上的'+SP[sp]}不足 3 只，没法比较。</p>`:`<div class="quest"><span>遗传距离</span><span class="num mute">${Math.round(v/ISO*100)}%</span><b><i style="width:${clamp(v/ISO,0,1)*100}%"></i></b><small class="mute">到 100% 时两岛平均差异过大，无法再交配，算作新物种。现在随意各挑一只，有 ${Math.round(x*100)}% 的组合已经生不出后代。</small></div>`)+
   (L.length>1?`<figure class="chart"><figcaption><strong>分化曲线</strong><span>虚线是新物种门槛</span></figcaption><canvas id="isoC" style="height:130px"></canvas></figure>`:'');
  el.querySelectorAll('.isles canvas').forEach((c,k)=>{if(H[k].m)c.getContext('2d').drawImage(meanSprite(sp,H[k].m),0,0)});
  if(L.length>1){const[x,W0,h]=prep($('#isoC')),d1=L[L.length-1][0],mx=Math.max(120,...L.map(q=>q[1+sp])),X=d=>40+(d-L[0][0])/(d1-L[0][0])*(W0-48),Y=p=>8+(1-p/mx)*(h-28);x.fillStyle='#a3b8ab';x.textAlign='right';x.textBaseline='middle';
   for(const p of[0,50,100]){x.strokeStyle=p===100?'#f4d35e':'#2f463d';x.setLineDash(p===100?[5,4]:[]);x.beginPath();x.moveTo(40,Y(p));x.lineTo(W0-8,Y(p));x.stroke();x.fillText(p+'%',35,Y(p))}
   x.setLineDash([]);x.textBaseline='alphabetic';x.textAlign='left';x.fillText('第'+(L[0][0]+1)+'天',40,h-4);x.textAlign='right';x.fillText('第'+(d1+1)+'天',W0-8,h-4);x.strokeStyle=UIC[sp];x.lineWidth=2;x.lineJoin='round';x.beginPath();L.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1+sp])):x.moveTo(X(q[0]),Y(q[1+sp])));x.stroke()}}
function dataLive(){const w=S.w;if(!$('#tiles'))return;const n=S.n;
  $('#tiles').innerHTML=[[Math.floor(w.day)+1,'运行天数'],[SEASON[w.season]+'季','当前季节'],[w.animals.length,'动物总数'],[n[0]+n[2]+n[3],'草食动物'],[n[1],'肉食动物'],[n[4],'杂食动物'],[n[5],'苍鹰'],[n[6],'水獭'],[w.plants.length,'植物'],[Math.round(w.fish.reduce((a,b)=>a+b,0)),'鱼群'],[Math.round(w.frog.reduce((a,b)=>a+b,0)),'青蛙'],[w.born,'累计出生'],[w.died,'累计死亡'],[w.lifeLog.length?w.avgLife().toFixed(1)+' 天':'暂无','平均寿命'],[w.maxGen,'最高世代'],[w.plague,'累计染病'],[S.run?(S.real<9.5?S.real.toFixed(1):Math.round(S.real))+'×':'暂停','实际倍速'],[Math.round(View.fps),'帧率']].map(q=>`<div><b>${q[0]}</b><span>${q[1]}</span></div>`).join('');
  CH.forEach(chart);phase();
  const isl=w.mode==='islands',sps=SP.map((_,s)=>s).filter(s=>w.founderMean[s]);if(!sps.includes(S.gsp))S.gsp=sps[0]||0;const gk=sps.join()+S.gsp;if($('#gsp').dataset.k!==gk){$('#gsp').dataset.k=gk;$('#gsp').innerHTML=sps.map(s=>`<button class="btn" data-s="${s}" aria-pressed="${S.gsp===s}">${SP[s]}</button>`).join('');$('#gsq').innerHTML=$('#gsp').innerHTML;for(const q of['#gsp','#gsq'])$(q).querySelectorAll('button').forEach(b=>b.onclick=()=>{S.gsp=+b.dataset.s;dataLive()})}
  gallery();
  const f=w.founderMean[S.gsp],m=w.meanGenes(S.gsp);let a=f,b=m,ka='奠基者平均',kb='当前平均';
  if(isl){const H=isleMean(w,S.gsp);a=H[0].m;b=H[1].m;ka=esc(sideName(w,S.gsp,0))+'平均';kb=esc(sideName(w,S.gsp,1))+'平均'}
  isoLive(isl);reuLive(isl);
  $('#gst').textContent=isl?w.split&&w.split[S.gsp]?'两个物种的基因差异':'两座岛的基因差异':'自然选择把基因推向了哪里';$('#gsk').innerHTML=`<i style="background:var(--mute);height:8px;width:8px"></i>${ka}　<i style="background:${UIC[S.gsp]};height:8px;width:8px"></i>${kb}`;
  $('#gs').innerHTML=a&&b?GENES.map((g,k)=>{const p=a[k]*100,q=b[k]*100,d=q-p;return`<div class="gene"><span>${g}</span><div><i style="left:${Math.min(p,q)}%;width:${Math.abs(d)}%;top:4px;bottom:4px;background:${UIC[S.gsp]}88"></i><s style="left:${p}%;background:var(--mute)"></s><s style="left:${q}%;background:${UIC[S.gsp]};width:8px;height:8px;top:2px"></s></div><span class="num">${d>0?'+':d<0?'−':''}${Math.abs(d).toFixed(0)}</span></div>`}).join(''):`<p class="mute">${isl?'至少一座岛上已没有':'已没有存活的'}${SP[S.gsp]}。</p>`;
  const dc=w.cause.map(q=>q.reduce((a,b)=>a+b,0)),tot=CAUSE.map((_,i)=>w.cause.reduce((n,q)=>n+q[i],0)),mxd=Math.max(1,...tot);
  $('#dc').innerHTML=w.died?tot.map((v,i)=>[v,i]).filter(q=>q[0]).sort((p,q)=>q[0]-p[0]).map(([v,i])=>`<div class="bar" style="grid-template-columns:76px minmax(0,1fr) 44px"><span>${CAUSE[i]}</span><b style="background:none;display:flex;gap:2px">${SP.map((_,s)=>s).map(s=>w.cause[s][i]?`<i style="width:${w.cause[s][i]/mxd*100}%;background:${UIC[s]}"></i>`:'').join('')}</b><span class="num">${v}</span></div>`).join('')+`<p class="mute key" style="font-size:13px;margin-top:4px">${SP.map((_,s)=>s).filter(s=>dc[s]).map(s=>`<i style="background:${UIC[s]};height:8px;width:8px"></i>${SP[s]}`).join('　')}</p>`:'<p class="mute">还没有死亡记录。</p>';
  $('#log').innerHTML=w.log.slice(-30).reverse().map(l=>`<li><span class="mute num">第${Math.floor(l.d)+1}天</span><span>${esc(l.t)}</span></li>`).join('');
  if($('#tb').open)$('#tbl').innerHTML='<tr><th>天</th><th>草食</th><th>肉食</th><th>植物</th><th>出生/天</th><th>死亡/天</th><th>草鹿速度</th><th>草鹿体型</th></tr>'+w.hist.slice(-20).reverse().map(h=>`<tr><td>${h.d.toFixed(1)}</td><td>${pry(h)}</td><td>${h.n[1]}</td><td>${h.p}</td><td>${h.b.toFixed(1)}</td><td>${h.x.toFixed(1)}</td><td>${h.t[0][0]??'无'}</td><td>${h.t[0][1]??'无'}</td></tr>`).join('')}

/* ---------- 实验 / 存档 ---------- */
function expPanel(){const el=$('#sheet'),w=S.w;el.innerHTML=`<h2>十二个实验场景</h2><p class="mute">点一下就会用新地图重新开始。场景只设定起始条件，之后的结局每次都由模拟决定。</p><div class="exp">${SCENES.map((s,i)=>`<button data-n="${i+1}" aria-pressed="${w.scenario===i+1}"><b>${s.n}</b><span>${s.t}</span><span class="mute">${s.w}</span></button>`).join('')}</div>
  <h3>重新生成世界</h3><p class="mute">同一个种子会得到同一片大陆和同一批奠基者。</p><div class="g2"><input id="seed" type="number" min="1" max="999999" value="${w.seed}" aria-label="世界种子"><button class="btn" id="bySeed">按种子生成</button></div><button class="btn on" id="regen" style="width:100%;margin-top:8px">随机生成新世界</button>`;
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{startScene(+b.dataset.n);expPanel();if(innerWidth<860)openTab('')});$('#regen').onclick=()=>{startScene(S.w.scenario);expPanel()};$('#bySeed').onclick=()=>{startScene(S.w.scenario,clamp(Math.floor(+$('#seed').value)||1,1,999999));expPanel()}}
const store={get(k){try{return localStorage.getItem('evo-'+k)||S['m_'+k]||null}catch(e){return S['m_'+k]||null}},set(k,v){S['m_'+k]=v;try{localStorage.setItem('evo-'+k,v);return true}catch(e){return false}}};
const meta=o=>`第 ${Math.floor(o.tick/TPD)+1} 天，${o.animals.length} 只动物，最高第 ${o.maxGen} 代，种子 ${o.seed}`;
/* 存档用浏览器自带的 gzip 压缩（约缩到 1/4），不支持时存原文 */
const b64e=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)},b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pack(s){if(!window.CompressionStream)return s;try{return'gz:'+b64e(new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()))}catch(e){return s}}
async function unpack(s){return s&&s.startsWith('gz:')?await new Response(new Blob([b64d(s.slice(3))]).stream().pipeThrough(new DecompressionStream('gzip'))).text():s}
async function saveTo(k){const o=S.w.save(),m=meta(o),ok=store.set(k,await pack(JSON.stringify(o)));store.set(k+'-m',m);return ok}
async function loadKey(k){let s=null;try{s=await unpack(store.get(k))}catch(e){}if(!s){toast('这份存档打不开了');return false}return loadStr(s)}
function loadStr(s){try{setWorld(World.load(JSON.parse(s)));toast('已载入：第 '+(Math.floor(S.w.day)+1)+' 天');return true}catch(e){toast('载入失败：'+(e instanceof SyntaxError?'内容不是完整的 JSON':e.message));return false}}
let DL=null;try{window.claude&&window.claude.use&&window.claude.use('downloads').then(d=>{DL=d},()=>{})}catch(e){}
function filePanel(){const el=$('#sheet');el.innerHTML=`<h2>存档</h2>${[['1','存档一'],['2','存档二'],['3','存档三'],['auto','自动存档'],['prev','上一个世界']].map(([k,n])=>{const m=store.get(k+'-m');return`<div class="slot"><div><b>${n}</b><br><span class="mute">${m?esc(m):k==='auto'?'每 90 秒和离开时保存':k==='prev'?'开新世界时，会把旧的留在这里':'空'}</span></div>${k==='auto'||k==='prev'?'<span></span>':`<button class="btn" data-s="${k}">保存</button>`}<button class="btn" data-l="${k}" ${m?'':'disabled'}>载入</button></div>`}).join('')}<p class="mute" style="font-size:14px">存档保存在这台设备的浏览器里，清理浏览器数据会一起删除。想长期保留请导出 JSON。</p>
  <h3>JSON 存档</h3><div class="g2"><button class="btn on" id="exp">导出 JSON</button><button class="btn" id="imp">导入文件</button><button class="btn" id="cp">复制存档文本</button><button class="btn" id="ps">导入粘贴文本</button></div><input type="file" id="fi" accept=".json,application/json,text/plain" hidden><textarea id="tx" style="margin-top:8px" aria-label="存档文本" placeholder="把存档 JSON 粘贴到这里，再点“导入粘贴文本”"></textarea>${Opt.html()}`;Opt.bind(el);
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{toast(await saveTo(b.dataset.s)?'已保存':'浏览器空间不足，只保存到本次打开期间，请改用导出');filePanel()});el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>loadKey(b.dataset.l));
  $('#exp').onclick=async()=>{const s=JSON.stringify(S.w.save()),fn=`evolution-seed${S.w.seed}-day${Math.floor(S.w.day)+1}.json`;
    if(DL){try{await DL.save({filename:fn,data:s});toast('已导出 '+fn);return}catch(e){}}
    else if(!(window.claude&&window.claude.use)){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/json'}));a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('已导出 '+fn);return}
    if($('#tx'))$('#tx').value=s;toast('没有下载成功，存档文本已放在下方，可复制保存')};
  $('#cp').onclick=async()=>{const s=JSON.stringify(S.w.save());$('#tx').value=s;try{await navigator.clipboard.writeText(s);toast('已复制，共 '+Math.round(s.length/1024)+' KB')}catch(e){$('#tx').select();toast('已放入文本框，请手动复制')}};
  $('#ps').onclick=()=>{const s=$('#tx').value.trim();if(s)loadStr(s);else toast('先把存档文本粘贴到文本框')};$('#imp').onclick=()=>$('#fi').click();$('#fi').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(loadStr);e.target.value=''}}

/* ---------- 标签页 ---------- */
function openTab(t){S.tab=t;const s=$('#sheet');s.hidden=!t;$('#app').classList.toggle('closed',!t);document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));if(t)s.scrollTop=0;S.sig='';fit();draw(true)}
function draw(full){if(!S.w)return;drawTop();if(S.tab==='obs'){const r=S.w.records.get(S.watch),sig=S.watch+':'+(r?r.kids.length+':'+r.d:'')+':'+S.follow;if(document.activeElement&&document.activeElement.id==='nm'&&!full)obsLive();else if(full||sig!==S.sig){S.sig=sig;const y=$('#sheet').scrollTop;obsStatic();$('#sheet').scrollTop=y}else obsLive()}
  else if(S.tab==='god')full?godPanel():godLive();else if(S.tab==='data')full?dataPanel():dataLive();else if(S.tab==='exp'&&full)expPanel();else if(S.tab==='note'&&full)notePanel();else if(S.tab==='file'&&full)filePanel()}
function fit(){const r=$('#stage').getBoundingClientRect();if(r.width&&r.height)View.resize(r.width,r.height)}
$('#tabs').innerHTML=TABS.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="false">${t[1]}</button>`).join('');document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>openTab(S.tab===b.dataset.t?'':b.dataset.t));
$('#time').insertAdjacentHTML('beforeend',SPEEDS.map(s=>`<button data-v="${s}" aria-pressed="${s===1}">${s===.5?'½':s}×</button>`).join(''));
function setSpeed(v){S.speed=v;S.acc=0;S.run=true;S.real=v;sync()}function sync(){$('#play').classList.toggle('off',!S.run);document.querySelectorAll('#time [data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===S.speed))}
document.querySelectorAll('#time [data-v]').forEach(b=>b.onclick=()=>setSpeed(+b.dataset.v));$('#play').onclick=()=>{S.run=!S.run;sync()};$('#step').onclick=()=>{S.run=false;S.acc=0;S.w.step();sync();draw()};
$('#toolundo').onclick=undo;$('#tooloff').onclick=()=>setTool('');$('#zin').onclick=()=>zoomAt(1.5);$('#zout').onclick=()=>zoomAt(1/1.5);
function zoomAt(f,sx,sy){const g=View.goal,z0=g.z;g.z=clamp(z0*f,View.minZ(),9);if(sx!=null&&!S.follow){const dx=sx-View.w/2,dy=sy-View.h/2;g.x+=dx/z0-dx/g.z;g.y+=dy/z0-dy/g.z}View.clampCam()}

const BK={e:'eat',q:'drink',f:'skill',c:'mate',h:'call',z:'rest'},RK={w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'},AK={e:'pick',q:'plant',f:'feed',h:'heal',c:'camp',g:'fish',p:'shot',z:'sleep'};
addEventListener('keyup',e=>{if(e.key==='Shift')Rg.keys.shift=0;const k=RK[e.key.toLowerCase()];if(k)Rg.keys[k]=0});addEventListener('blur',()=>{Rg.keys={}});
/* ---------- 地图操作：鼠标与触屏 ---------- */
{const cv=$('#view'),ps=new Map();let mode='',mv=0,lp=null,pd=0,lastSpawn=0;
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},R=()=>+$('#brush').value;
 const pan=(dx,dy)=>{const g=View.goal,c=View.cam;g.x-=dx/c.z;g.y-=dy/c.z;c.x-=dx/c.z;c.y-=dy/c.z;View.clampCam()};
 function apply(x,y,first){const w=S.w,t=S.tool,r=R();if(first)mark();if(x<0||y<0||x>=PW||y>=PH)return;const now=performance.now();
   if(t in TSP){if(!first&&now-lastSpawn<140)return;lastSpawn=now;if(TSP[t]<5&&w.biome[(y/T|0)*W+(x/T|0)]===B.DEEP&&!w.env.frozen){if(first)toast('深水里放不了动物');return}const sp=TSP[t],a=w.addAnimal(sp,clamp(x,8,PW-8),clamp(y,8,PH-8));a.age=a.mature+Math.round(TPD*Math.random());if(sp===5){a.alt=1;if(w.biome[(a.y/T|0)*W+(a.x/T|0)]<2)w.nestSite(a,120)}w.records.get(a.id).b=w.tick-a.age;if(!w.founderMean[sp])w.founderMean[sp]=w.meanGenes(sp);w.fxAdd('born',x,y,0)}
   else if(t==='plant'){for(let k=0;k<3+r/8;k++){const a=Math.random()*6.283,q=Math.sqrt(Math.random())*r,px=x+Math.cos(a)*q,py=y+Math.sin(a)*q;if(px>0&&py>0&&px<PW&&py<PH)w.addPlant((py/T|0)*W+(px/T|0),.8,true)}}
   else if(t==='fire'){if(!w.startFire(x,y)&&first)toast('这里没有可烧的草木')}
   else if(t==='remove')w.removeAt(x,y,r);
   else if(t==='fence'||t==='bridge'||t==='raze'){const q=lp&&!first?lp:[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-q[0],y-q[1])/4));for(let k=1;k<=n;k++){const u=(q[0]+(x-q[0])*k/n)/T|0,v=(q[1]+(y-q[1])*k/n)/T|0;if(u<1||v<1||u>=W-1||v>=H-1)continue;if(t==='fence')w.setBuild(v*W+u,1);else if(t==='bridge'){w.setBuild(v*W+u,2);w.setBuild(v*W+u-1,2);w.setBuild((v-1)*W+u,2);w.setBuild((v-1)*W+u-1,2)}else for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)w.setBuild((v+b)*W+u+a,0)}w.nbD=1;w.nb=1}
   else if(t==='meteor'){if(first){const W0=w;View.meteors.push({x,y,r:Math.max(26,r*1.3),t:0,hit(){if(S.w===W0)W0.meteor(x,y,this.r)}})}}
   else{const b=t==='river'?B.SHALLOW:t==='lake'?B.DEEP:S.paintB,rr=t==='river'?Math.max(9,r*.5):r,q=lp&&!first?lp:[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-q[0],y-q[1])/(rr*.8)));for(let k=1;k<=n;k++)w.paint(q[0]+(x-q[0])*k/n,q[1]+(y-q[1])*k/n,rr,b)}
   lp=[x,y]}
 const ringAt=(x,y)=>{View.ring=S.tool&&!(S.tool in TSP)&&!['fire','fence','bridge','raze'].includes(S.tool)?{x,y,r:S.tool==='river'?Math.max(9,R()*.5):S.tool==='meteor'?Math.max(26,R()*1.3):R()}:null};
 cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);ps.set(e.pointerId,p);$('#hint').style.opacity=0;
   if(ps.size===1){mv=0;lp=null;mode=S.tool&&e.button!==2?'wait':'pan';if(mode==='wait'){const[x,y]=View.toWorld(...p);ringAt(x,y);if(e.pointerType==='mouse'){mode='tool';apply(x,y,true)}else{const id=e.pointerId;setTimeout(()=>{if(mode==='wait'&&ps.size===1&&ps.has(id)){mode='tool';apply(...View.toWorld(...ps.get(id)),true)}},70)}}}
   else{mode='pinch';const[a,b]=[...ps.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{const p=pos(e),o=ps.get(e.pointerId);if(!o){if(S.tool)ringAt(...View.toWorld(...p));return}ps.set(e.pointerId,p);mv+=Math.abs(p[0]-o[0])+Math.abs(p[1]-o[1]);
   if(mode==='pan'){if(mv>7&&!Rg.on()&&!Beast.on){if(S.follow){S.follow=false;S.sig=''}pan(p[0]-o[0],p[1]-o[1])}}
   else if(mode==='tool'||mode==='wait'){if(mode==='wait'){mode='tool';apply(...View.toWorld(...o),true)}const[x,y]=View.toWorld(...p);ringAt(x,y);apply(x,y,false)}
   else if(mode==='pinch'&&ps.size>=2){const[a,b]=[...ps.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),f=d/(pd||d);pd=d;zoomAt(f,(a[0]+b[0])/2,(a[1]+b[1])/2);View.cam.z=View.goal.z;if(!S.follow){View.cam.x=View.goal.x;View.cam.y=View.goal.y;pan((p[0]-o[0])/2,(p[1]-o[1])/2)}}});
 const up=e=>{const p=ps.get(e.pointerId);ps.delete(e.pointerId);if(!p)return;if(mode==='wait'&&e.type==='pointerup'){apply(...View.toWorld(...p),true)}
   if(mode==='pan'&&mv<=7&&e.type==='pointerup'){const[x,y]=View.toWorld(...p);if(Beast.on){Beast.tap(x,y);if(e.pointerType!=='mouse')View.ring=null;if(ps.size===0)mode='';return}let b=null,bd=13/View.cam.z+9;for(const a of S.w.animals){const d=Math.hypot(a.x-x,a.y-6-(a._z||0)-y);if(a.hid<=0&&d<bd){bd=d;b=a}}if(Rg.on()&&!Rg.mode&&Ranch.tap(b)){if(ps.size===0)mode='';return}const np=Rg.on()&&Story.here().find(q=>Math.abs(q.x-x)<12&&y>q.y-32&&y<q.y+8);if(np){if(Math.hypot(np.x-S.w.ranger.x,np.y-S.w.ranger.y)<40)Story.talk(np.k);else{Rg.goal=[np.x,np.y+14];toast('走近一点再说话')}}else if(b&&Rg.on())select(b.id,false);else if(b)select(b.id);else if(Rg.on()){Rg.goal=[clamp(x,8,PW-8),clamp(y,12,PH-6)];if(S.watch&&S.tab!=='obs')select(0,false)}else if(S.watch&&S.tab!=='obs')select(0)}
   if(e.pointerType!=='mouse')View.ring=null;if(ps.size===0)mode='';else if(mode==='pinch')mode='pan',mv=99};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(!ps.size)View.ring=null});cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.pow(1.0016,-e.deltaY),...pos(e))},{passive:false});
 const mi=$('#mini'),go=e=>{const r=mi.getBoundingClientRect();S.follow=false;S.sig='';View.goal.x=(e.clientX-r.left)/r.width*PW;View.goal.y=(e.clientY-r.top)/r.height*PH;View.clampCam()};mi.onpointerdown=e=>{mi.setPointerCapture(e.pointerId);go(e)};mi.onpointermove=e=>{if(e.buttons)go(e)};mi.style.touchAction='none';
 addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key;if(FF.on){e.preventDefault();if(k==='Escape'||k===' '||k==='Enter')FF.stop('你按了停下');return}if(Home.isOpen){if(k==='Escape')Home.close();return}if(Story.q){if(k===' '||k==='Enter'||k==='e'){e.preventDefault();if(!$('#talk [data-c]'))Story.next();else if(e.target.dataset&&e.target.dataset.c!==undefined)e.target.click()}return}if(k===' '){e.preventDefault();if(e.target.tagName==='BUTTON')e.target.blur();$('#play').click()}else if(k==='.')$('#step').click();else if(k>='1'&&k<='5')setSpeed(SPEEDS[+k]);else if(k==='+'||k==='=')zoomAt(1.4);else if(k==='-')zoomAt(1/1.4);else if(k==='u'||k==='z'&&(e.ctrlKey||e.metaKey))undo();else if(k==='Escape'){if(S.tool)setTool('');else select(0)}else if(Rg.on()&&RK[k.toLowerCase()]||Beast.on&&RK[k.toLowerCase()]){e.preventDefault();Rg.keys[RK[k.toLowerCase()]]=1}else if(Beast.on&&BK[k.toLowerCase()]&&!e.ctrlKey&&!e.metaKey)Beast.act(BK[k.toLowerCase()]);else if(Beast.on&&k==='Shift')Rg.keys.shift=1;else if(Rg.on()&&AK[k.toLowerCase()]&&!e.ctrlKey&&!e.metaKey)Rg.act(AK[k.toLowerCase()]);else if(k.toLowerCase()==='r')Rg.toggle();else if(k.startsWith('Arrow')){S.follow=false;const s=60/View.cam.z;View.goal.x+=(k==='ArrowRight')*s-(k==='ArrowLeft')*s;View.goal.y+=(k==='ArrowDown')*s-(k==='ArrowUp')*s;View.clampCam()}})}

/* ---------- 快进：几乎全部时间都拿来推演，画面只偶尔更新。走的是同一套 step()，结果和慢慢看完全一样 ---------- */
const FF={on:null,
  goals(w){const G=[],sp=[0,1,3].filter(s=>w.split&&w.split[s]),M=w.meet||{};
    if(w.mode==='islands'){if(!sp.length)G.push({k:'split',n:'直到分化出新物种',t:'常常要几百天，有的地图一直等不到'});
      else if(w.strait()&&sp.some(s=>!M[s]))G.push({k:'meet',n:'直到两个物种重逢',t:'桥已经架好，等它们自己走过去'});
      if(sp.some(s=>M[s]&&!M[s].end))G.push({k:'end',n:'直到重逢有了结局',t:'一方消失或融合时停下，也可能一直共存'})}
    return G.concat([{k:'day',d:DPS,n:'过一个季节',t:DPS+' 天'},{k:'day',d:DPS*4,n:'过一年',t:DPS*4+' 天'},{k:'day',d:DPS*20,n:'过五年',t:DPS*20+' 天'}])},
  open(){if(Rg.on()||Beast.on)return toast('先回到俯瞰，才能快进');if(Story.q||this.on)return;const G=this.goals(S.w);
    Home.open(`<h2>快进</h2><p class="mute">世界照常一步步推演，只是不逐帧画出来。有新物种诞生、重逢或分出结局时会提前停下。</p><div class="cards">${G.map((g,i)=>g.d?'':`<button class="btn og" data-g="${i}"><b>${g.n}</b><small>${g.t}</small></button>`).join('')}</div><div class="ffg">${G.map((g,i)=>g.d?`<button class="btn og" data-g="${i}"><b>${g.n}</b><small>${g.t}</small></button>`:'').join('')}</div>`,D=>D.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{Home.close();this.start(G[b.dataset.g])}))},
  start(g){const w=S.w;setTool('');S.run=true;S.acc=0;this.on={g,w,t:w.tick,b:w.born,d:w.died,n:this.count(w),l:w.log[w.log.length-1]||null,seen:w.log[w.log.length-1],big:this.big(w),draw:0,map:0,rate:0};$('#ff').hidden=false;$('#ff').innerHTML=`<div class="plate" role="dialog" aria-label="快进"><h2>正在快进</h2><p class="mute">${g.n}</p><b id="ffd"></b><span class="mute" id="ffr"></span><canvas id="ffc"></canvas><p class="key mute" id="ffk"></p><div class="ffb" ${g.d?'':'hidden'}><i></i></div><button class="btn on" id="ffx">停下</button></div>`;$('#ffx').onclick=()=>this.stop('你按了停下');$('#ffx').focus()},
  count(w){const n=SP.map(()=>0);for(const a of w.animals)n[a.sp]++;return n},
  big:w=>Object.keys(w.split||{}).length+'|'+Object.values(w.meet||{}).map(m=>m.end?2:1).join(),
  /* 等不到了就早点说，不让人空等 */
  hopeless(w,g){if(g.k==='split'&&[0,3].every(s=>w.sides(s).slice(0,2).some(L=>!L.length)))return'至少一座岛上的动物断了后，这张地图分化不出新物种了';
    if(g.k==='meet'&&[0,1,3].every(s=>!(w.split&&w.split[s])||w.sides(s).slice(0,2).some(L=>!L.length)))return'其中一个物种没等到重逢就消失了';return''},
  frame(now,dt){const f=this.on,w=S.w,g=f.g,t0=performance.now();let n=0,why='';
    while(!why){w.step();n++;const l=w.log[w.log.length-1];if(l!==f.seen){f.seen=l;if(this.big(w)!==f.big)why='big'}if(g.d&&w.tick-f.t>=g.d*TPD)why=why||'done';if(!why&&w.tick%TPD===0)why=this.hopeless(w,g);if((n&3)===0&&performance.now()-t0>30)break}
    w.fx.length=0;const r=n/dt/TPD;f.rate+=(r-f.rate)*(f.rate?.05:1);if(why)return this.stop(why);
    if(now-f.map>700){f.map=now;View.frame(w,1,.1);drawMini();drawTop()}if(now-f.draw>200){f.draw=now;this.paint()}
    if(S.began&&now-S.save>90000){saveTo('auto');S.save=now}},
  paint(){const f=this.on,w=S.w,g=f.g;$('#ffd').textContent='第 '+(Math.floor(w.day)+1)+' 天，'+SEASON[w.season]+'季';$('#ffr').textContent='已经过了 '+Math.floor((w.tick-f.t)/TPD)+' 天，每秒约 '+(f.rate<10?f.rate.toFixed(1):Math.round(f.rate))+' 天';if(g.d)$('.ffb i').style.width=clamp((w.tick-f.t)/(g.d*TPD),0,1)*100+'%';
    let L=[],hl=0;const s=[3,0,1].find(s=>w.meet&&w.meet[s]&&!w.meet[s].end);
    if(g.k==='split'){hl=100;L=[0,3].map(s=>({n:SP[s]+'差异',u:'%',c:UIC[s],p:(w.isoLog||[]).filter(q=>q[1+s]!=null).map(q=>[q[0],q[1+s]])}))}
    else if(g.k==='end'&&s!=null){const m=w.meet[s];L=[0,1,2].map(k=>({n:k<2?w.lineName(s,k):'混血',u:' 只',c:lineC(w,k),p:m.log.map(q=>[q[0],q[1+k]])})).filter((q,k)=>k<2||q.p.some(v=>v[1]))}
    else L=SP.map((n,s)=>({n,u:' 只',c:UIC[s],p:w.hist.map(q=>[q.d,q.n[s]])})).filter(q=>q.p.some(v=>v[1]));
    $('#ffk').innerHTML=L.map(q=>`<span><i style="background:${q.c}"></i>${esc(q.n)} ${q.p.length?Math.round(q.p[q.p.length-1][1])+q.u:'—'}</span>`).join('');lines($('#ffc'),L,hl)},
  stop(why){const f=this.on,w=S.w;if(!f)return;this.on=null;$('#ff').hidden=true;$('#ff').innerHTML='';S.speed=1;S.acc=0;S.real=1;S.run=true;S.last=performance.now();sync();draw(true);
    if(why==='big'){S.lastLog=f.l;return} // 主循环会按日志弹出新物种或重逢的卡片
    const i=w.log.indexOf(f.l),E=w.log.slice(i+1).filter(l=>l.k!=='season').slice(-5),n=this.count(w);S.lastLog=w.log[w.log.length-1]||null;
    Home.open(`<h2>${why==='done'?f.g.n.replace('过','过了'):'快进停下了'}</h2><p>${why==='done'?'':why+'。'}现在是第 ${Math.floor(w.day)+1} 天，过去 ${((w.tick-f.t)/TPD).toFixed(0)} 天里出生 ${w.born-f.b} 只，死去 ${w.died-f.d} 只。</p><div class="ffn">${SP.map((s,k)=>f.n[k]||n[k]?`<div><span>${s}</span><b>${f.n[k]} → ${n[k]}</b></div>`:'').join('')}</div>${E.length?`<h3>这段时间里</h3><ul>${E.map(l=>`<li>第 ${Math.floor(l.d)+1} 天，${esc(l.t)}</li>`).join('')}</ul>`:''}`)}};
/* 小折线图：每条线是 {c 颜色, p:[[天,值]]}，hl 画一条虚线 */
function lines(cv,L,hl){const[x,W0,h]=prep(cv),A=L.flatMap(q=>q.p);if(A.length<2)return;let d0=1e9,d1=-1e9,my=hl?hl*1.2:10;for(const q of A){if(q[0]<d0)d0=q[0];if(q[0]>d1)d1=q[0];if(q[1]>my)my=q[1]}const st=nice(0,my),top=Math.ceil(my/st)*st,X=d=>36+(d-d0)/Math.max(1,d1-d0)*(W0-46),Y=v=>8+(1-v/top)*(h-28);
  x.fillStyle='#a3b8ab';x.strokeStyle='#2f463d';x.lineWidth=1;x.textAlign='right';x.textBaseline='middle';for(let v=0;v<=top+.01;v+=st){const y=Math.round(Y(v))+.5;x.beginPath();x.moveTo(36,y);x.lineTo(W0-10,y);x.stroke();x.fillText(+v.toFixed(1),31,y)}
  if(hl){x.strokeStyle='#f4d35e';x.setLineDash([5,4]);x.beginPath();x.moveTo(36,Y(hl));x.lineTo(W0-10,Y(hl));x.stroke();x.setLineDash([])}
  x.textBaseline='alphabetic';x.textAlign='left';x.fillText('第'+(Math.floor(d0)+1)+'天',36,h-4);x.textAlign='right';x.fillText('第'+(Math.floor(d1)+1)+'天',W0-10,h-4);x.lineWidth=2;x.lineJoin='round';for(const q of L){x.strokeStyle=q.c;x.beginPath();q.p.forEach((v,i)=>i?x.lineTo(X(v[0]),Y(v[1])):x.moveTo(X(v[0]),Y(v[1])));x.stroke()}}
$('#time').insertAdjacentHTML('beforeend','<button id="ffo" aria-label="快进" title="快进"><i></i><i></i></button>');$('#ffo').onclick=()=>FF.open();
/* ---------- 主循环：固定步长 + 时间预算 ---------- */
function loop(now){
  requestAnimationFrame(loop);let dt=Math.min(.1,(now-S.last)/1000);S.last=now;if(!(dt>0))return;if(FF.on)return FF.frame(now,dt);View.fps+=(1/dt-View.fps)*.05;const w=S.w;
  if(S.sleep){const h=w.day%1;if(w.tick-S.sleep.t>60&&h>.26&&h<.6)Rg.wake()}
  Rg.frame(dt);Beast.frame(dt,S.run?clamp(S.acc,0,1):1);
  if(S.run){S.acc+=dt*TPS*S.speed;const t0=performance.now(),bud=S.speed>=50?(S.lag?34:20):View.fps<20?12:S.speed>=10?18:13;let n=0;while(S.acc>=1){w.step();S.acc--;n++;if((n&3)===0&&performance.now()-t0>bud)break}
    if(S.acc>TPS*S.speed*.06+2)S.acc=S.acc%1;S.real+=(n/(dt*TPS)-S.real)*(S.speed<5?.02:.06)}
  const a=S.follow&&w.byId.get(S.watch),al=S.run?clamp(S.acc,0,1):1;if(a){View.goal.x=a.px+(a.x-a.px)*al;View.goal.y=a.py+(a.y-a.py)*al-6-(a._z||0)*.6;View.clampCam()}
  S.lag=S.run&&S.speed>=50&&S.real<44;S.fc=(S.fc||0)+1;Ranch.frame(dt);const t1=performance.now();if(!S.lag||S.fc%2)View.frame(w,al,S.lag?dt*2:dt);const c=performance.now()-t1;S.cost+=(c-S.cost)*.05;const slow=!S.lag&&View.fps<(S.speed>=50?18:27)||S.cost>14;if(set.q!=='high')View.q=clamp(View.q+(slow?-.012:S.cost<8&&View.fps>45?.003:0),.15,View.qMax||1);if(slow&&set.q==='auto')View.qMax=Math.min(View.qMax||1,Math.max(.3,View.q+.15));if((View.q<.33?0:View.q<.62?1:View.q>.7?2:View.tier)!==View.tier&&now-(S.rz||0)>1500){S.rz=now;fit()}
  watchDeath();
  if(w.log.length&&w.log[w.log.length-1]!==S.lastLog){const i=w.log.indexOf(S.lastLog);for(const l of w.log.slice(i+1).slice(-2))if(set.tips?l.k!=='season'||S.speed<10:l.id&&w.names.has(l.id)||l.k==='raid'||l.k==='ranch')toast(l.t);if(w.split&&!S.sleep&&!Story.q&&!Home.isOpen&&!Beast.on){const l=w.log.slice(i+1).find(l=>l.k==='split');if(l)splitCard(SP.findIndex((n,s)=>w.split[s]&&l.t.includes('的'+n+'已')));const q=!l&&w.log.slice(i+1).find(l=>l.k==='meet');if(q)meetCard(SP.findIndex((_,s)=>w.meet&&w.meet[s]&&q.t.includes(w.lineName(s,0))))}S.lastLog=w.log[w.log.length-1]}
  if(now-S.ui>(S.tab==='data'?600:250)){S.ui=now;draw();Beast.tickUI()}if(now-S.mini>400){S.mini=now;drawMini();Snd.tick(w);if(Rg.on())Rg.labels()}if(now-(S.qt||0)>1000){S.qt=now;questCheck();Story.tick();if(S.tab==='note'&&S.run&&now-(S.nt||0)>5000){S.nt=now;const y=$('#sheet').scrollTop;notePanel();$('#sheet').scrollTop=y}}
  if(S.began&&now-S.save>90000){saveTo('auto');S.save=now}}
$('#walk').onclick=()=>Hero.enter(()=>Rg.toggle());$('#snd').onclick=()=>{if(Snd.on){Snd.stop();toast('声音已关闭')}else if(Snd.start())toast('声音已打开');else toast('这个浏览器不支持声音');$('#snd').setAttribute('aria-pressed',Snd.on)};
$('#bpad').onclick=e=>{const b=e.target.closest('[data-q]');if(b&&Beast.on)Beast.act(b.dataset.q)};
$('#pad').onclick=e=>{const b=e.target.closest('[data-a]');if(b&&Rg.on())Rg.act(b.dataset.a)};
{const j=$('#joy'),k=j.firstElementChild,mv=e=>{const r=j.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/(R*.7),y=(e.clientY-r.top-R)/(R*.7);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}Rg.joy={x,y};k.style.transform=`translate(${x*R*.5}px,${y*R*.5}px)`},end=()=>{Rg.joy=null;k.style.transform=''};j.onpointerdown=e=>{j.setPointerCapture(e.pointerId);mv(e)};j.onpointermove=e=>{if(Rg.joy)mv(e)};j.onpointerup=j.onpointercancel=j.onlostpointercapture=end}
addEventListener('visibilitychange',()=>{if(document.hidden&&S.began&&S.w){saveTo('auto');S.save=performance.now()}});
/* 开场：世界已在背后运行，选择怎么进入 */
function intro(){const m=store.get('auto-m'),sv=Hero.saved(),el=$('#start');el.innerHTML=`<h2>${m?'欢迎回来':'一片新的荒野正在苏醒'}</h2>${m?`<button class="btn on big" id="cont">继续上次的世界<small>${esc(m)}</small></button><p class="mute">或者留在眼前这个新世界：</p>`:'<p>80 只草鹿、15 只赤狼、30 只野兔和 6 头棕熊已经开始生活，天上有苍鹰，河里有水獭。你想怎么参与？</p>'}
  <button class="btn big${m?'':' on'}" data-m="walk"><canvas data-i="ranger"></canvas><span>${sv&&sv.n?'以“'+esc(sv.n)+'”的身份走进森林':'创建角色，走进森林'}<small>${sv&&sv.n?'可以先换个样子，再开始八章主线':'取名、捏脸、选出身，开始八章主线'}</small></span></button><button class="btn big" data-m="beast"><canvas data-i="carn"></canvas><span>变成一只动物<small>觅食、逃命、找伴侣，把血脉传下去</small></span></button><button class="btn big" data-m="god"><canvas data-i="terrain"></canvas><span>当造物主<small>改造地形和气候，召唤陨石</small></span></button><button class="btn big" data-m="look"><canvas data-i="herb"></canvas><span>安静观察<small>跟随一只动物，看它的一生</small></span></button>`;
  putIcons(el);el.hidden=false;const go=()=>{el.hidden=true;S.began=true;S.save=performance.now()};
  if(m)$('#cont').onclick=async()=>{if(await loadKey('auto')){go();const g=S.w.ranger;if(g&&g.on&&!g.me&&!g.meAsk)Hero.open()}};
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{keepPrev();go();const k=b.dataset.m;if(k==='walk')Hero.enter(()=>Rg.toggle(true));else if(k==='beast')Beast.pick();else if(k==='god')openTab('god');else{const a=S.w.animals.filter(a=>a.sp===0&&a.act!==A.REST)[0]||S.w.animals[0];if(a)select(a.id)}})}
{const boot=d=>{View.init($('#view'));Story.init();Home.init();Beast.icons();Ranch.init();Opt.load();document.querySelectorAll('#pad canvas,#bpad canvas,#walk canvas').forEach(c=>{const i=icon(c.dataset.i);c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0)});try{DEX=JSON.parse(store.get('dex')||'{}')||{}}catch(e){DEX={}}if(innerWidth>=860)openTab('data');else{openTab('')}fit();let ok=false;if(d&&d.save)try{setWorld(World.load(d.save));ok=true}catch(e){}if(!ok)setWorld(new World({seed:newSeed(),scenario:1,...JSON.parse(JSON.stringify(SCENES[0].o))}));
  new ResizeObserver(()=>{fit()}).observe($('#stage'));setTimeout(()=>$('#hint').style.opacity=0,9000);sync();S.last=performance.now();requestAnimationFrame(loop);if(ok)S.began=true;else intro()};
 const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({save:S.w.save()}));if(h&&h.ready)h.ready(boot);else boot(h&&h.data||{})}
