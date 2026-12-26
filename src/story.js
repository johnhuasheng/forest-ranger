/* ============================================================
   主线剧情、人物、季节节日、行商与森林年报
   ============================================================ */
const NPC={
  po:{n:'阿婆',d:'老守林人',pal:{hair:[206,206,210],coat:[128,84,136],cd:[98,62,108],pt:[84,70,88],hd:null,sk:[232,186,150],bun:1,scarf:[222,150,70]}},
  su:{n:'苏禾',d:'生态学博士',pal:{hair:[42,36,46],coat:[236,238,234],cd:[196,202,206],pt:[70,86,116],hd:null,sk:[244,206,170],glass:1,scarf:[78,156,190]}},
  mai:{n:'老麦',d:'行商',pal:{hair:[96,64,40],coat:[182,120,58],cd:[142,90,42],pt:[82,74,60],hd:[70,110,74],hat:[92,142,92],sk:[226,176,136],beard:[96,64,40],pk:[150,64,54],scarf:[230,214,150]}},
  bad:{n:'偷猎者',d:'',pal:{hair:[30,28,34],coat:[78,72,70],cd:[56,50,52],pt:[48,46,50],hd:[44,40,46],hat:[58,54,60],sk:[206,164,132],pk:[88,78,60],scarf:[150,48,44]}}};
/* 从守林人的画法扩展出来的人物画笔 */
function paintFolk(view,f,p){const P=new Px(20,28),cx=10,g=26,bt=[48,40,40],mv=f<4,ph=f&3,A1=mv?[2,0,-2,0][ph]:0,b=mv&&(ph&1)?-1:0;
  if(view===0){P.r(cx-1+A1,g-5,2,4,p.pt);P.r(cx-1+A1,g-1,3,1,bt);P.r(cx-1-A1,g-5,2,4,p.pt.map(v=>v*.8));P.r(cx-1-A1,g-1,3,1,bt);if(p.pk)P.r(cx-6,g-15+b,4,9,p.pk);P.r(cx-3,g-13+b,6,9,p.coat);P.r(cx+A1*.6-1,g-12+b,2,5,p.cd);P.r(cx-2,g-19+b,6,6,p.sk);P.r(cx-3,g-20+b,2,6,p.hair);P.p(cx+2,g-17+b,[36,28,30]);P.r(cx-3,g-13+b,6,1,p.scarf);if(p.beard)P.r(cx,g-15+b,4,2,p.beard)}
  else{const bk=view===2;P.r(cx-3,g-5-(A1>0?1:0),2,4,p.pt);P.r(cx-3,g-1-(A1>0?1:0),2,1,bt);P.r(cx+1,g-5-(A1<0?1:0),2,4,p.pt);P.r(cx+1,g-1-(A1<0?1:0),2,1,bt);if(p.pk&&!bk)P.r(cx-5,g-15+b,10,4,p.pk);P.r(cx-4,g-13+b,8,9,p.coat);P.r(cx-6,g-13+b,2,6,p.cd);P.r(cx+4,g-13+b,2,6,p.cd);P.r(cx-4,g-13+b,8,1,p.scarf);if(bk&&p.pk)P.r(cx-4,g-15+b,8,9,p.pk);
    P.r(cx-3,g-19+b,6,6,bk?p.hair:p.sk);if(!bk){P.p(cx-2,g-16+b,[36,28,30]);P.p(cx+1,g-16+b,[36,28,30]);if(p.glass){P.p(cx-3,g-16+b,[60,70,90]);P.p(cx-1,g-16+b,[60,70,90]);P.p(cx,g-16+b,[60,70,90]);P.p(cx+2,g-16+b,[60,70,90])}if(p.beard)P.r(cx-2,g-14+b,4,2,p.beard)}}
  if(p.hd){P.r(cx-4,g-20+b,view===0?9:8,1,p.hd);P.r(cx-3,g-22+b,6,2,p.hat)}else{P.r(cx-3,g-21+b,6,2,p.hair);if(view===1){P.p(cx-3,g-19+b,p.hair);P.p(cx+2,g-19+b,p.hair)}if(p.bun)P.r(cx-1,g-23+b,3,2,p.hair)}
  return P.outline(.34).canvas()}
function paintCabin(snow){const P=new Px(64,58),lg=[166,116,72],dk=[128,86,52],rf=[168,70,54];
  for(let y=0;y<24;y++)for(let x=0;x<48;x++)P.p(8+x,31+y,y%4===3?dk.map(v=>v*.8):hash2(x>>3,y>>2,3)>.6?lg.map(v=>v*1.08):lg);
  for(let y=0;y<4;y++)for(const x of[6,56]){P.r(x-1,32+y*6,4,4,[190,142,94]);P.p(x,33+y*6,dk)}
  for(let y=0;y<24;y++){const h=8+y*.95;for(let x=-h;x<=h;x++){let c=(y%4===3||(Math.round(x)+(y>>2)*3)%7===0)?rf.map(v=>v*.74):rf;if(x<-h*.2)c=c.map(v=>v*1.12);if(snow&&y<17+hash2(x+60,3,2)*4)c=[236,242,248];P.p(32+x,9+y,c)}}
  P.r(44,4,6,12,[136,130,126]);P.r(43,3,8,2,[108,102,100]);if(snow)P.r(43,2,8,1,[240,244,250]);
  P.r(27,39,10,16,[92,60,40]);P.r(28,40,8,15,[118,78,50]);P.p(34,47,[240,206,110]);P.r(13,39,9,8,[84,58,40]);P.r(42,39,9,8,[84,58,40]);P.r(14,40,7,6,[150,196,214]);P.r(43,40,7,6,[150,196,214]);P.r(17,40,1,6,[84,58,40]);P.r(46,40,1,6,[84,58,40]);
  for(const[x,c]of[[13,[240,120,140]],[16,[250,214,90]],[19,[176,150,236]],[42,[250,214,90]],[45,[240,120,140]],[48,[255,255,255]]])if(!snow){P.p(x,48,c);P.p(x+1,48,[96,160,84])}
  return P.outline(.36).canvas()}
function paintTrap(){const P=new Px(12,8);P.e(6,5,4.4,2,[128,134,140],{flat:1});P.e(6,5,2.6,1,[72,76,82],{flat:1});for(const x of[2,4,6,8,10])P.p(x,3,[214,220,226]);return P.outline(.3).canvas()}

const FEST=[['花朝节','漫山的花都开了。阿婆说，这天种下的种子最容易活。'],['萤火夜','把写着心愿的灯放上水面，萤火虫会替你带去远方。'],['丰收宴','锅里煮着一整个秋天。带上你的收成，分给大家。'],['雪灯节','雪地里点起灯，动物们也敢靠近了。']];
const Story={
  paused:false,q:null,sprites:null,
  init(){this.sp={};for(const k in NPC){this.sp[k]={};for(let v=0;v<3;v++)for(let f=0;f<5;f++)this.sp[k][v+''+f]=paintFolk(v,f,NPC[k].pal)}this.cab=[paintCabin(0),paintCabin(1)];this.trap=paintTrap()},
  get g(){return S.w&&S.w.ranger},
  s(){const g=this.g;return g?(g.story||(g.story={i:0,on:0,base:null,fest:{},rep:0,last:0})):null},
  fest(w){const d=w.day%DPS,h=w.day%1;return d>=3&&d<4?{k:w.season,id:Math.floor(w.day/DPS),eve:h>.6&&h<.98}:null},
  /* 人物站位：绕着营地找最近的陆地 */
  spots(){const g=this.g,w=S.w;if(g.np&&g.npk===(g.cabin?1:0)+':'+w.seed)return g.np;const find=(x,y)=>{let b=[g.cx,g.cy+12],bd=1e9;for(let v=-9;v<=9;v++)for(let u=-9;u<=9;u++){const X=((x/T|0)+u)*T+4,Y=((y/T|0)+v)*T+6;if(X<10||Y<20||X>PW-10||Y>PH-10)continue;const i=(Y/T|0)*W+(X/T|0);if(w.biome[i]<2||Math.abs(X-g.cx)<26&&Y<g.cy+6&&Y>g.cy-30)continue;const d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;b=[X,Y]}}return b};
    g.npk=(g.cabin?1:0)+':'+w.seed;return g.np={po:find(g.cx-40,g.cy+6),su:find(g.cx+44,g.cy+8),mai:find(g.cx+6,g.cy+40)}},
  here(){const w=S.w,g=this.g;if(!g)return[];const s=this.s(),h=w.day%1,f=this.fest(w),day=h>.14&&h<.9,L=[],p=this.spots();
    if(day||f&&f.eve)L.push('po');if(s.i>=3&&(day||f&&f.eve))L.push('su');if(Math.floor(w.day)%4===2&&day||f&&f.eve)L.push('mai');return L.map(k=>({k,x:p[k][0],y:p[k][1]}))},
  /* ---------- 主线。goal 返回 [当前, 目标]，全部来自世界真实状态 ---------- */
  steps:[
   {ch:'第一章　接过帽子',who:'po',t:'种下 3 丛浆果',say:['{名|年轻人}，你总算来了。我守这片林子四十年，今天该换个人了。','守林人不用管太多事。看着它们活，别让它们白白死掉，就够了。','先种下三丛浆果吧。草鹿熬冬天，靠的就是这些。'],goal:(w,g,b)=>[g.st.plant-b.plant,3],ok:['种得不错，根压得很实。这几根树枝你拿着。'],give:{wood:4}},
   {who:'po',t:'在夜里点篝火，再睡到天亮',say:['天一黑，狼就出来找吃的了。别恨它们，它们也有崽要喂。','不过火光能让它们离远些。今晚点一堆篝火，然后好好睡一觉。'],goal:(w,g,b)=>[Math.min(1,g.st.nightcamp-b.nightcamp)+Math.min(1,g.st.sleep-b.sleep),2],ok:['睡得还好吗？夜里森林比白天热闹得多，听久了就习惯了。'],give:{seeds:5}},
   {ch:'第二章　小木屋',who:'po',t:'攒够 18 根树枝盖木屋',say:['帐篷可熬不过冬天。去攒十八根树枝，我教你盖一间小木屋。','树下都能拾到，别砍活的。'],goal:(w,g)=>[g.wood,18],ok:['好，动手吧。','……看，屋顶还是歪了点。没关系，我那间也是歪的。','对了，城里来了位博士，说要研究这片森林。你去见见她。'],end:(w,g)=>{g.wood-=18;g.cabin=1;Home.fix(g).vs+=6;Snd.play('chop');toast('木屋门口能进屋了。阿婆还给了你 6 包菜种')}},
   {who:'su',t:'拍下 3 种不同的动物',say:['{名|你好}！阿婆跟我说起过你。我叫苏禾，研究进化。书上写的都是几百万年的事，可我总想亲眼看一次。','这里的动物寿命短，一代接一代。也许我们真的能看见。','能帮我拍下三种不同的动物吗？我想先认识它们。'],goal:(w,g)=>[Object.keys(g.snap||{}).length,3],ok:['拍得真清楚！我把它们贴在墙上，过一阵子再拍一次，就能比较了。'],give:{herb:3}},
   {who:'su',t:'等到第 6 代动物出生',say:['进化不是哪一只变强了，而是活下来的那些，把基因留给了下一代。','你救了谁，谁的孩子就会多一点。连你也是自然选择的一部分。','我们等等看。等第六代出生，再来找我。时间可以走快一点。'],goal:w=>[w.maxGen,6],ok:()=>Story.evidence(),give:{fish:2}},
   {ch:'第三章　水边的脚印',who:'po',t:'找到并拆除 5 个兽夹',say:['出事了。我今早去打水，看见了兽夹，还不止一个。','是偷猎的又回来了。兽夹都放在水边，动物一低头喝水就会踩上。','去把它们拆掉，五个就能救不少命。小地图上我给你标了红点。'],begin:(w,g)=>{w.placeTraps(7,g.cx,g.cy,170)},keep:(w,g,b)=>{if(w.traps.length<Math.max(0,5-(g.st.trap-b.trap)))w.placeTraps(3,g.cx,g.cy,170)},goal:(w,g,b)=>[g.st.trap-b.trap,5],ok:['五个都在这儿了……这铁齿，看着都疼。','他发现夹子没了，一定会再来。'],give:{wood:4}},
   {who:'po',t:'在夜里找到偷猎者，吹哨赶走他',say:['拿着这个哨子。夜里他一露面，你就靠过去吹响它。','别跟他动手。他怕的是被人看见。','他多半今晚就来，小地图上会有红色的人影。'],keep:(w,g)=>{const h=w.day%1;if(!w.poacher&&(h>.7||h<.12)&&Math.random()<.5)w.callPoacher(clamp(g.x,200,PW-200),clamp(g.y,200,PH-200))},goal:(w,g,b)=>[g.st.whistle-b.whistle,1],ok:['我听见哨声了，整个山谷都听见了。','他还会来的，别的夜里也留点心。不过他现在知道，这里有人守着。'],give:{fish:3,herb:2}},
   {ch:'第四章　漫长的冬天',who:'po',latch:1,t:'让 3 只动物不再怕你（亲近 2 以上）',say:['冬天要来了。雪一盖，能吃的就少了。','你得让它们敢靠近你，这样它们饿的时候，才肯吃你手里的东西。','站着别动，慢慢来。先让三只动物不怕你。'],goal:w=>[w.animals.reduce((n,a)=>n+(a.trust>=2),0),3],ok:['我这辈子，也就让十来只信过我。你学得很快。'],give:{seeds:8}},
   {who:'po',t:'陪森林度过一个冬天',say:['剩下的就是等了。等雪落下来，再等它化掉。','我们守林人一年到头，就是为了看见春天又来一次。'],goal:(w,g)=>{const s=Story.s();if(w.season===3)s.win=1;return[(s.win?1:0)+(s.win&&w.season===0?1:0),2]},ok:['听见了吗？冰在响。','又是春天了。去找苏禾吧，她有东西要给你看。'],give:{herb:4}},
   {ch:'第五章　森林年报',who:'su',t:'和苏禾一起完成森林年报',say:['我把这段时间的记录都整理好了，每一次出生、每一次死亡，一条不差。','这份年报有你一半的功劳。来，一起看看。'],goal:()=>[1,1],instant:1,ok:['以后每年春天，我都会写一份新的。你随时可以来找我看。','阿婆昨天跟我说，她终于可以睡个懒觉了。'],end:(w,g)=>{g.title=1;Story.report()}},
   {ch:'第六章　天空与河',who:'su',t:'拍到苍鹰和水獭',say:['我最近总抬头看。你也发现了吧？天上有影子在转圈。','是苍鹰。河里还有水獭，吃饱了就仰面漂着，像在晒太阳。','地上的故事只讲了一半。帮我各拍一张，好吗？'],goal:(w,g)=>[(g.snap&&g.snap[5]?1:0)+(g.snap&&g.snap[6]?1:0),2],keep:w=>{for(const[s,k]of[[5,2],[6,3]])if(!w.animals.some(a=>a.sp===s)){w.found(s,k);w.note('migrate',k+' 只'+SP[s]+'从远方来到这里')}},ok:['拍到了！你看它的翅膀，羽毛一根一根张开，像手指一样。'],give:{herb:3}},
   {who:'po',t:'在鹰巢下拾 3 根鹰羽',say:['苏禾那丫头天天仰着脖子，也不怕扭了。','鹰巢在高高的松树上，树下常有掉下来的羽毛。去拾三根来。','同一棵树一天只掉一根，多走几处。别爬树，惊了小鹰，亲鸟就不回来了。'],goal:(w,g,b)=>[g.st.feather-b.feather,3],ok:['好羽毛。我年轻时也攒过一把。','这个旧望远镜给你，羽毛我留着，编个挂件送苏禾。'],end:(w,g)=>{g.scope=1;toast('得到望远镜，能拍到更远的动物')}},
   {who:'su',t:'再等 4 代，看野兔有没有变',say:['你想过吗？鹰是用眼睛找兔子的。','皮毛和草地越像，越不容易被看见；越警觉，越来得及跑回洞。','如果这是真的，几代以后，兔子应该会变。我们再等四代看看。'],goal:(w,g,b)=>[w.maxGen-b.gen,4],ok:()=>Story.rabbits(),give:{seeds:8,fish:3}},
   {ch:'第七章　炊烟',who:'po',t:'开垦菜地，种下 6 株菜',say:['守林人守着林子，也得守着自己的锅。','门前那块地荒了好些年了，你把它翻一翻，种点东西吧。“建造”里有开垦。','丑话说在前头：鹿和兔子的鼻子灵得很。围一圈围栏，或者扎个稻草人，不然就是给它们种的。'],begin:(w,g)=>{g.vs+=8;toast('得到 8 包菜种')},goal:(w,g,b)=>[g.st.sow-b.sow,6],ok:['像模像样的。接下来就是浇水，下雨天可以偷懒。'],give:{wood:6}},
   {who:'po',t:'收获 5 株作物',say:['菜跟人一样，急不来。土干了就浇，熟了就收。','要是被偷吃了，也别太生气。它们饿的时候，可不知道那是谁家的。'],goal:(w,g,b)=>[g.st.harvest-b.harvest,5],ok:()=>S.w.raided>0?[`收成不错！虽说被偷吃了 ${S.w.raided} 回。`,'我种了四十年菜，喂饱的鹿比喂饱的人多。这大概也算守林人的活儿。']:['一株都没被偷吃？你这围栏，比我当年强。'],give:{herb:3}},
   {who:'su',t:'做一道菜，送给任何一个人',say:['好香……你们在商量做饭？','我从来不会做饭，实验室里只有泡面。','篝火边、小木屋里都能做。做一道，送给谁都行，看看他会说什么。'],goal:(w,g,b)=>[Math.min(1,g.st.cook-b.cook)+Math.min(1,(g.st.giftd||0)-(b.giftd||0)),2],ok:['我写过那么多动物怎么分享食物，今天才发现，我们也一样。','阿婆说，有炊烟的地方，就有人等你回来。'],give:{seeds:6}}],
  /* 野兔的变化：和最初的一批比，变没变、往哪变，都照实说 */
  rabbits(){const w=S.w,f=w.founderMean[3],m=w.meanGenes(3),n=w.cause[3][2];if(!f||!m)return['兔子……已经一只都不剩了。','我把这一页空着。没有留下来，也是一种结果。'];const d=k=>(m[k]-f[k])*100,L=[G.CAU,G.SHADE,G.HUE,G.SPEED].map(k=>[k,d(k)]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];
    return[`到今天，有 ${n} 只野兔死于捕食。我把活着的 ${S.n[3]} 只和最初那批比了比。`,Math.abs(L[1])>=3?`变得最多的是“${GENES[L[0]]}”，${L[1]>0?'升':'降'}了 ${Math.abs(L[1]).toFixed(0)} 分：它们${TELL[L[0]][L[1]>0?0:1]}。`:'差别还很小。也许鹰还不够多，也许时间还不够长。',Math.abs(L[1])>=3?'我不敢说这全是鹰的功劳，狼也在追它们。但有眼睛在天上看着，兔子就不会停下来。':'没有看到我想看的，也要如实写下来。这才叫记录。']},
  /* 用真实基因数据说话 */
  evidence(){const w=S.w;let b=null;for(const s of[0,3,1,4]){const f=w.founderMean[s],m=w.meanGenes(s);if(!f||!m)continue;for(let k=0;k<NG;k++){const d=(m[k]-f[k])*100;if(!b||Math.abs(d)>Math.abs(b[2]))b=[s,k,d]}}
    const n=w.cause[0][2],h=w.cause[0][0];return['第六代了！我把它们和最初那批比了比。',b&&Math.abs(b[2])>=3?`你看，${SP[b[0]]}的“${GENES[b[1]]}”平均${b[2]>0?'升':'降'}了 ${Math.abs(b[2]).toFixed(0)} 分。也就是说，它们${TELL[b[1]][b[2]>0?0:1]}。`:'变化还很小。这也是答案：没有压力，就没有方向。',`到现在，草鹿有 ${n} 只死于捕食，${h} 只死于饥饿。每一次，都在替下一代做选择。`]},
  base(){return Object.assign({plant:0,nightcamp:0,sleep:0,trap:0,whistle:0,feather:0,sow:0,harvest:0,cook:0,giftd:0,pal:0,order:0,gen:S.w.maxGen},JSON.parse(JSON.stringify(this.g.st)))},
  fix(){const t=this.g.st;for(const k of['trap','whistle','free','trade','fest','feather'])if(t[k]===undefined)t[k]=0;Home.fix(this.g)},
  cur(){const s=this.s();return s&&this.steps[s.i]},
  prog(){const s=this.s(),c=this.cur();if(!c||!s.on)return null;let[a,b]=c.goal(S.w,this.g,s.base);if(c.latch)a=s.pk=Math.max(s.pk||0,a);return[clamp(a,0,b),b]},
  mark(k){const s=this.s(),c=this.cur(),f=this.fest(S.w);if(f&&f.eve&&!s.fest[f.id]&&k==='po')return'!';if(!c||c.who!==k)return'';if(!s.on)return'!';const p=this.prog();return p[0]>=p[1]?'?':''},
  tick(){if(!Rg.on())return;Home.tick();Hero.tick();const w=S.w,g=this.g,s=this.s(),c=this.cur();this.fix();
    if(c&&s.on&&c.keep)c.keep(w,g,s.base);
    if(s.i>6&&!w.poacher&&w.day-(s.last||0)>9&&w.day%1>.8&&Math.random()<.05){s.last=w.day;w.callPoacher(clamp(g.x,200,PW-200),clamp(g.y,200,PH-200))}
    const f=this.fest(w);if(f&&s.said!==f.id){s.said=f.id;toast('今天是'+FEST[f.k][0]+'，傍晚营地会点灯')}
    this.hud()},
  hud(){const el=$('#goal');if(Beast.on)return;el.classList.remove('red');if(!Rg.on()||S.sleep){el.hidden=true;return}const s=this.s(),c=this.cur(),f=this.fest(S.w);let h='';
    if(f&&f.eve&&!s.fest[f.id])h=`<b>${FEST[f.k][0]}</b><span>回营地找阿婆</span>`;else if(c){const p=this.prog();h=!s.on?`<b>主线</b><span>去营地找${NPC[c.who].n}说话</span>`:p[0]>=p[1]?`<b>已完成</b><span>回去告诉${NPC[c.who].n}</span>`:`<b>${c.t}</b><span class="num">${p[0]} / ${p[1]}</span>`}
    el.hidden=!h;if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}},
  /* ---------- 对话框 ---------- */
  say(k,lines,then){const el=$('#talk');if(this.q)return;this.q={k,L:lines.slice(),then};if(S.run){this.paused=true;S.run=false;sync()}Rg.joy=null;Rg.goal=null;Rg.keys={};el.hidden=false;this.next()},
  next(ch){const q=this.q,el=$('#talk');if(!q)return;if(!q.L.length){const t=q.then;this.close();if(t)t();return}const l=q.L.shift(),c=typeof l==='object'?l:null;
    el.innerHTML=`<canvas width="60" height="54"></canvas><div><b>${NPC[q.k].n}<small>${NPC[q.k].d}</small></b><p></p></div>${c?`<div class="row">${c.ch.map((o,i)=>`<button class="btn${o.on?' on':''}" data-c="${i}" ${o.no?'disabled':''}>${esc(o.t)}</button>`).join('')}</div>`:'<span class="mute more">点一下继续</span>'}`;el.querySelector('p').textContent=Hero.fill(c?c.p:l);
    const x=el.querySelector('canvas').getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(this.sp[q.k]['14'],0,1,20,18,0,0,60,54);Snd.play('talk');
    el.onclick=c?null:()=>this.next();if(c)el.querySelectorAll('[data-c]').forEach(b=>b.onclick=e=>{e.stopPropagation();const o=c.ch[b.dataset.c];q.L=[];q.then=o.f;this.next()})},
  close(){this.q=null;$('#talk').hidden=true;if(this.paused){this.paused=false;S.run=true;sync()}},
  talk(k){const w=S.w,g=this.g,s=this.s(),c=this.cur(),f=this.fest(w);this.fix();
    if(f&&f.eve&&!s.fest[f.id]&&k==='po')return this.festival(f,s);
    if(c&&c.who===k){if(!s.on)return this.say(k,(c.ch?['【'+c.ch+'】']:[]).concat(c.say),()=>{s.on=1;s.base=this.base();if(c.begin)c.begin(w,g);if(c.instant)this.finish(k,c,s);else Snd.play('done');this.hud()});
      const p=this.prog();if(p[0]>=p[1])return this.finish(k,c,s);return Home.chat(k,{po:'不急，慢慢来。',su:'我还在整理数据，等你的好消息。'}[k]+`（${c.t}：${p[0]} / ${p[1]}）`)}
    Home.chat(k)},
  finish(k,c,s){const w=S.w,g=this.g,L=typeof c.ok==='function'?c.ok():c.ok;this.say(k,L,()=>{if(c.end)c.end(w,g);for(const i in c.give||{})g[i]+=c.give[i];if(c.give)toast('获得 '+Object.entries(c.give).map(([i,v])=>RN[i]+' '+v).join('、'));s.i++;s.on=0;s.base=null;s.pk=0;Snd.play('done');this.hud();if(S.tab==='note')draw(true)})},
  festival(f,s){const w=S.w,g=this.g,R=[['seeds',8],['fish',3],['wood',6],['herb',5]][f.k];this.say('po',[`【${FEST[f.k][0]}】`,FEST[f.k][1],{p:'要一起过节吗？',ch:[{t:['撒一把花种','放一盏水灯','把食物放进锅里','点亮雪灯'][f.k],on:1,f:()=>{s.fest[f.id]=1;g.st.fest++;g[R[0]]+=R[1];let n=0;
      if(f.k===0){for(let i=0;i<60;i++){const x=g.cx+(Math.random()-.5)*190,y=g.cy+(Math.random()-.5)*150;if(x>0&&y>0&&x<PW&&y<PH&&w.addPlant((y/T|0)*W+(x/T|0),.8,true,2))n++}}
      for(const a of w.animals)if(Math.hypot(a.x-g.cx,a.y-g.cy)<200){if(f.k===2)a.E=Math.min(a.EM,a.E+a.EM*.3);if(f.k===3)a.trust=Math.min(5,a.trust+1);if(f.k>1)n++}
      for(let i=0;i<26;i++)View.part({k:'lamp',x:g.cx+(Math.random()-.5)*120,y:g.cy+20+(Math.random()-.5)*60,vx:(Math.random()-.5)*5,vy:-5-Math.random()*5,l:7+Math.random()*4,m:11,s:Math.random()*6});
      toast([`营地四周开出了 ${n} 丛野花`,'水灯漂向了远处',`${n} 只动物饱餐了一顿`,`附近 ${n} 只动物更亲近你了`][f.k]+`，获得${RN[R[0]]} ${R[1]}`);Snd.play('done');this.hud()}},{t:'再等等',f:()=>0}]}])},
  shop(k0){const g=this.g,has=o=>Object.entries(o).every(([k,v])=>g[k]>=v),cost=o=>Object.entries(o).map(([k,v])=>RN[k]+v).join(' '),buy=(o,f)=>()=>{for(const k in o)g[k]-=o[k];f();g.st.trade++;Snd.play('pick');this.shop()};
    const I=[['换种子 5',{fish:2},()=>g.seeds+=5],['换草药 2',{seeds:3},()=>g.herb+=2],['换树枝 6',{herb:2},()=>g.wood+=6],['换鱼 1',{wood:4},()=>g.fish++]];
    if(k0!=='x')I.push(['换菜种 5',{fish:1,seeds:2},()=>g.vs+=5]);if(!g.boots)I.push(['轻便靴子',{fish:4,herb:3},()=>{g.boots=1;toast('走路更快了')}]);if(!g.rod)I.push(['好鱼竿',{wood:8,seeds:6},()=>{g.rod=1;toast('鱼上钩更快，也更不容易跑')}]);if(!g.lamp)I.push(['提灯',{fish:3,wood:6},()=>{g.lamp=1;toast('夜里看得更远了')}]);
    this.say('mai',[{p:`走南闯北，什么都收。你有种子 ${g.seeds}、草药 ${g.herb}、树枝 ${g.wood}、鱼 ${g.fish}、菜种 ${g.vs}。`,ch:I.map(([t,o,f])=>({t:t+'（'+cost(o)+'）',no:!has(o),f:buy(o,f)})).concat([{t:'不用了',on:1,f:()=>0}])}])},
  /* ---------- 森林年报：每一行都来自当前世界的记录 ---------- */
  report(){const w=S.w,g=this.g,R=[...w.records.values()],n=S.n,mom=R.filter(r=>r.sex===0).sort((a,b)=>b.kids.length-a.kids.length)[0],old=R.filter(r=>r.d>=0&&r.b>=0).sort((a,b)=>(b.d-b.b)-(a.d-a.b))[0],nm=r=>esc(w.names.get(r.id)||SP[r.sp]+' #'+r.id);
    const ev=[0,1,3,4,5,6].map(s=>{const f=w.founderMean[s],m=w.meanGenes(s);if(!f)return'';if(!m)return`<li><b>${SP[s]}</b>已经从这里消失。</li>`;let b=0;for(let k=1;k<NG;k++)if(Math.abs(m[k]-f[k])>Math.abs(m[b]-f[b]))b=k;const d=(m[b]-f[b])*100;return`<li><b>${SP[s]}</b>现有 ${n[s]} 只。${Math.abs(d)>=3?TELL[b][d>0?0:1]+`（${GENES[b]} ${d>0?'+':'−'}${Math.abs(d).toFixed(0)}）`:'和最初相比变化不大'}。</li>`}).join('');
    const c=CAUSE.map((t,i)=>[t,w.cause.reduce((a,q)=>a+(q[i]||0),0)]).sort((a,b)=>b[1]-a[1])[0],D=$('#dawn');
    D.innerHTML=`<h2>森林年报</h2><p class="mute">第 ${Math.floor(w.day)+1} 天，记录人苏禾、${esc(Hero.name())}</p><p>这里先后出生了 ${w.born} 只动物，送走了 ${w.died} 只，最远已经到第 ${w.maxGen} 代。最常见的死因是${c[0]}，共 ${c[1]} 例。</p><ul>${ev}</ul>${mom?`<p>生育最多的母亲是${nm(mom)}，有 ${mom.kids.length} 个孩子。</p>`:''}${old?`<p>最长寿的是${nm(old)}，活了 ${ageD(old.d-old.b)} 天。</p>`:''}<p>守林人种下 ${g.st.plant} 丛浆果，救治 ${g.st.heal} 只动物，拆掉 ${g.st.trap||0} 个兽夹，拍了 ${g.st.photo} 张照片。</p><button class="btn on" id="up">合上年报</button>`;D.hidden=false;$('#up').onclick=()=>{D.hidden=true;if(!this.s().rep){this.s().rep=1;toast('从今天起，你是这片森林正式的守林人')}}},
  panel(){const s=this.s(),c=this.cur(),done=s.i,N=this.steps.length;let ch='';for(let i=0;i<=Math.min(s.i,N-1);i++)if(this.steps[i].ch)ch=this.steps[i].ch;const p=c&&this.prog();
    return`<h3>主线 ${done}/${N}</h3>${c?`<div class="quest"><span><b style="background:none;height:auto;display:block">${ch}</b>${s.on?c.t:'去营地找'+NPC[c.who].n+'说话'}</span><span class="num mute">${p?p[0]+'/'+p[1]:''}</span><b><i style="width:${p?p[0]/p[1]*100:0}%"></i></b><small class="mute">阿婆和苏禾白天都在营地，老麦每四天来一次</small></div>`:'<p>八章全部完成。你可以随时去找苏禾看最新的年报。</p>'}`},
  /* ---------- 绘制 ---------- */
  draw(put,w,t){const S0=this.sp,g=w.ranger;if(!this.sp)return;
    for(const q of w.traps)put(q[0],q[1],x=>{x.drawImage(this.trap,q[0]-6,q[1]-6);if(Math.sin(t*2.6+q[0])>.86){x.fillStyle='#fff';x.fillRect(q[0]+1,q[1]-6,1,3);x.fillRect(q[0],q[1]-5,3,1)}});
    for(const a of w.animals)if(a.trap>0&&a._x!=null)put(a._x,a._y+.5,x=>x.drawImage(this.trap,a._x-6,a._y-5));
    const p=w.poacher;if(p)put(p.x,p.y,x=>this.folk(x,'bad',p.x,p.y,Math.abs(Math.cos(p.h))>.6?0:Math.sin(p.h)>0?1:2,Math.floor(p.walk/5)&3,Math.cos(p.h)<0));
    if(!g)return;if(g.cabin)put(g.cx,g.cy,x=>{x.globalAlpha=.24;x.drawImage(Flora.shadow.m,g.cx-32,g.cy-6,68,12);x.globalAlpha=1;x.drawImage(this.cab[w.env.snow>.45?1:0],g.cx-32,g.cy-55);if(w.env.night>.3){x.fillStyle='#ffd982';x.fillRect(g.cx-18,g.cy-15,7,6);x.fillRect(g.cx+11,g.cy-15,7,6)}if(Math.random()<.05)View.part({k:'d',x:g.cx+15,y:g.cy-54,vx:4,vy:-9,l:2.2,m:2.2,c:'#d8d8d4',s:2})});
    const f=this.fest(w);if(f&&w.day%1>.5)for(let i=0;i<9;i++){const an=-2.9+i*.36+3.14*1,X=g.cx+Math.cos(i/8*6.283)*62,Y=g.cy+10+Math.sin(i/8*6.283)*34,c=['#f4a0bc','#ffe27a','#f2954a','#bfe2ff'][f.k];if(i<8)put(X,Y,x=>{x.fillStyle='#4a3220';x.fillRect(X-1,Y-20,2,20);x.fillStyle='#3a2620';x.fillRect(X-3,Y-26,7,8);x.fillStyle=c;x.fillRect(X-2,Y-25,5,6)})}
    if(g.on)for(const q of this.here()){const near=Math.hypot(q.x-g.x,q.y-g.y)<60;put(q.x,q.y,x=>{const dx=g.x-q.x,dy=g.y-q.y,v=near?(Math.abs(dx)>Math.abs(dy)*1.2?0:dy>0?1:2):1;this.folk(x,q.k,q.x,q.y,v,4,dx<0);const m=this.mark(q.k);if(m){const Y=q.y-36+Math.sin(t*4)*1.5;x.fillStyle='#10201b';x.fillRect(q.x-3,Y-1,6,11);x.fillStyle='#f4d35e';if(m==='!'){x.fillRect(q.x-1.5,Y,3,6);x.fillRect(q.x-1.5,Y+7.5,3,2)}else{x.fillRect(q.x-2,Y,4,2);x.fillRect(q.x,Y+2,2,2);x.fillRect(q.x-1,Y+4,2,2);x.fillRect(q.x-1,Y+7.5,2,2)}}})}},
  folk(x,k,X,Y,v,f,flip){x.globalAlpha=.25;x.drawImage(Flora.shadow.s,X-6,Y-2);x.globalAlpha=1;x.save();x.translate(X,Y);if(v===0&&flip)x.scale(-1,1);x.drawImage(this.sp[k][v+''+f],-10,-26);x.restore()},
  lights(x,w,n,g2,fl){const g=w.ranger;if(!g)return;const f=this.fest(w);if(g.cabin){x.globalAlpha=n*.34;x.drawImage(g2,g.cx-60,g.cy-48,120,84)}if(f&&w.day%1>.5)for(let i=0;i<8;i++){const X=g.cx+Math.cos(i/8*6.283)*62,Y=g.cy-12+Math.sin(i/8*6.283)*34;x.globalAlpha=Math.max(.25,n)*.42;x.drawImage(g2,X-22,Y-20,44,40)}},
};

/* ============================================================
   家园：菜园、做饭、好感度与支线故事、小木屋室内
   ============================================================ */
const CROP={6:{n:'萝卜',s:[0,2],t:'春秋'},7:{n:'番茄',s:[1,2],t:'夏秋'},8:{n:'南瓜',s:[1,2],t:'夏秋'},9:{n:'草莓',s:[0,1],t:'春夏'}};
const ITEM={fish:'鱼',herb:'草药',wood:'树枝',seeds:'种子',6:'萝卜',7:'番茄',8:'南瓜',9:'草莓'};
const DISH={
  fish:{n:'烤鱼',c:[222,150,84],need:{fish:1,wood:1},b:'run',t:'一天之内走得更快'},
  soup:{n:'萝卜汤',c:[238,226,196],need:{6:2,herb:1},b:'soft',t:'一天之内投喂更讨动物喜欢'},
  jam:{n:'草莓酱',c:[214,62,74],need:{9:3},b:'soft',t:'一天之内投喂更讨动物喜欢'},
  stew:{n:'番茄炖鱼',c:[216,92,52],need:{7:2,fish:1},b:'luck',t:'一天之内鱼更快上钩'},
  pie:{n:'南瓜派',c:[236,156,60],need:{8:1,9:1,seeds:2},b:'all',t:'一天之内三种好处都有'}};
/* 每个人喜欢什么、怎么说 */
const FOND={
  po:{love:['soup','pie'],like:['jam','stew','fish','8','6'],say:{love:'这味道……跟我娘做的一样。你坐下，陪我吃完它。',like:'你自己种的？难怪这么香。',meh:'心意我收下了，留着慢慢用。'}},
  su:{love:['jam','pie'],like:['soup','stew','9','7','herb'],say:{love:'这个配面包，我能写一整晚的论文！',like:'谢谢！我中午正好忘了吃饭。',meh:'嗯……我把它做成标本吧。'}},
  mai:{love:['fish','stew'],like:['pie','soup','jam','8','fish_raw'],say:{love:'走了三十里路，就等这一口热的！',like:'好东西，换别人我可要收钱的。',meh:'我走南闯北，还是头一回有人送我这个。'}}};
const GAB={
  po:[()=>'从前没有哨子，我就敲锅。狼听了直跑，鹿听了也直跑。',()=>'鱼要等，动物也要等。你一急，它们就知道了。',()=>S.w.season===2?'落叶别扫，底下睡着好多东西呢。':'菜叶上有牙印？那是有客人来过。',()=>S.w.raided>0?`听说你的菜被偷吃了 ${S.w.raided} 回。围栏要围严实，留一个口子就等于没围。`:'菜地还没遭过贼？要么是围得好，要么是它们还没闻到。'],
  su:[()=>`我数了一下，现在有 ${S.n[0]} 只草鹿、${S.n[1]} 只赤狼。昨晚做梦都在数。`,()=>'它们不知道自己在进化。其实我们也不知道。',()=>'你有没有发现，最好看的那只，往往不是活得最久的那只。',()=>`目前最长的一条血脉，已经传到第 ${S.w.maxGen} 代了。`],
  mai:[()=>'城里的菜，看着红，吃着没味。',()=>'我这包里啥都有，就是没有闲工夫。',()=>'上回路过雪山，看见两只鹰抢一只兔子，兔子跑了。',()=>'你这屋子好，烟囱朝南，不倒烟。']};
/* 支线：好感到 2 颗心和 4 颗心时各有一段 */
const HEART={
  po:[{say:['你来得正好。我翻出一张旧照片，你看，这是我头一年当守林人。','那年冬天雪特别大。有一只瘦狼天天蹲在营地外头，我怕它，它大概也怕我。','后来我把锅里剩下的鱼扔给它。它没有谢我，叼了就走。开春以后，它带着三只小狼从河对岸走过，停下来看了我一眼。','就那一眼，我留下来了，一留四十年。','{名|孩子}，这把水壶跟了我很多年，壶嘴改过，浇得远。你拿去用。'],get:'旧水壶：一次能浇更大一片',end:g=>{g.can=1;g.vs+=8}},
      {say:['有件事，我没跟别人说过。','这片林子里的动物，我都偷偷取过名字。可我从来不当着人叫，怕人笑话。','那只瘦狼叫阿灰。它老了以后，有一天夜里自己走到我帐篷边上，趴下了。天亮的时候，身子已经凉了。','你也给它们取名字吧。名字这东西，是给记得的人用的。','这个铜铃你挂在稻草人身上。风一吹就响，它们不容易听惯。'],get:'铜铃：动物不会再对稻草人习以为常',end:g=>{g.bell=1;S.w.bell=1}}],
  su:[{say:['你问我为什么来这里？……其实是逃出来的。','我在实验室养了六年果蝇。数据很漂亮，可我有一天突然发现，我从没见过它们在野外的样子。','导师说，野外太乱了，什么都控制不了。我说，可是它们本来就活在乱里呀。','来的第一天，我看见一只兔子从狼嘴边溜走。我蹲在地上哭了。它的数据一点都不漂亮，可它是真的。','这几块玻璃是旧温室拆下来的，给你盖在菜上。这样冬天也能种东西。'],get:'玻璃罩：冬天也能种菜，什么季节种什么都行',end:g=>{g.glass=1;S.w.glass=1}},
      {say:['我的论文写完了。题目叫《一片森林的自然选择》。','审稿的人问，样本里有没有人为干扰。我说有，有一个守林人。','他们让我把你剔除掉。我想了一夜，回信说不行。','狼在选择，冬天在选择，你也在选择。你就在这片森林里，不在它外面。','所以作者那一栏，我写了两个名字：苏禾，{名|守林人}。这一份是给你的，挂在墙上吧。'],get:'署着你名字的论文，已经挂进小木屋',end:g=>{g.paper=1;g.seeds+=10;g.vs+=10}}],
  mai:[{say:['嘿，坐坐坐。跟你说个秘密，我这顶绿帽子，是我闺女挑的。','她说，爹你老在山里走，戴个绿的，熊看不见你。我说，那我也看不见我自己了。','她现在在城里念书，念的还是苏博士那一门。我每回进山，都给她记两笔见到了什么。','上个月她来信说，爹，你写的比课本有意思。','这个背篓送你，编得密，装得多。'],get:'背篓：每次收获多得一份',end:g=>{g.basket=1}},
      {say:['{名|朋友}，有个事得求你。路上捡了只橘猫，跟了我三天，赶都赶不走。','我这一年走到头，它跟着我得吃苦。我看你这屋子有炉子，有鱼，还有人。','它不太听话，也不抓兔子，就爱睡觉。','……它要是想我了，你就告诉它，我每四天来一回。'],get:'一只橘猫，从今天起住在你家',end:g=>{g.cat=1}}]};

const Home={paused:false,cat:null,
  init(){const P=new Px(26,30);P.l(12,29,12,6,[118,84,54],2);P.r(3,13,20,2,[134,96,60]);P.r(8,12,10,10,[74,110,146]);P.r(8,12,3,10,[92,132,170]);P.r(12,14,2,7,[60,90,122]);P.r(2,12,4,4,[226,190,110]);P.r(20,12,4,4,[226,190,110]);P.e(13,8,3.6,3.6,[236,206,140]);P.p(12,8,[50,40,36]);P.p(15,8,[50,40,36]);P.r(12,10,3,1,[150,90,60]);P.r(6,5,15,2,[200,150,78]);P.r(9,2,9,3,[214,166,90]);P.r(9,4,9,1,[176,66,54]);P.r(9,22,2,2,[226,190,110]);P.r(15,22,2,3,[226,190,110]);this.scare=P.outline(.34).canvas();
    this.catS=[0,1,2,3].map(f=>{const c=new Px(20,16),o=[232,146,66],d=[196,108,44],w=[250,236,214];if(f===3){c.e(9,11,6,3.2,o,{belly:w});for(const x of[6,9,12])c.p(x,8.4,d);c.e(14,10,2.8,2.4,o);c.p(12,7.6,o);c.p(16,7.6,o);c.l(3,12,7,14,d,2);c.p(13,10,d);c.p(15,10,d)}else{const s=f===2?1:0;c.e(8,9,4.6,2.8,o,{belly:w});for(const x of[5,8,11])c.p(x,6.8,d);const a=[0,1,-1][f];c.r(5+a,11,2,4,o);c.r(11-a,11,2,4,o);c.p(5+a,14,w);c.p(11-a,14,w);c.l(3,8,1,3+s,o,2);c.e(14,6,2.8,2.5,o);c.r(12,2.6,2,2,o);c.r(16,2.6,2,2,o);c.p(15,6,[40,70,40]);c.p(17,7,[230,130,130]);c.p(13,6,[40,70,40])}return c.outline(.36).canvas()});
    this.glass=(()=>{const c=mk(18,18),x=c.getContext('2d');x.fillStyle='rgba(206,236,244,.34)';x.fillRect(3,3,12,13);x.fillRect(4,2,10,1);x.fillStyle='rgba(255,255,255,.75)';x.fillRect(5,4,1,7);x.fillRect(7,4,1,3);x.fillStyle='rgba(150,190,204,.9)';x.fillRect(2,4,1,12);x.fillRect(15,4,1,12);x.fillRect(3,16,12,1);x.fillRect(8,0,2,2);return c})()},
  fix(g){if(g.vs===undefined)g.vs=g.cabin?6:0;if(!g.food)g.food={6:0,7:0,8:0,9:0};if(!g.dish)g.dish={};if(!g.made)g.made={};if(!g.buff)g.buff={};if(!g.fr)g.fr={po:0,su:0,mai:0};if(!g.frd)g.frd={};if(!g.ev)g.ev={};if(!g.known)g.known={};for(const k of['till','sow','water','harvest','cook','gift'])if(g.st[k]===undefined)g.st[k]=0;return g},
  buff(k){const g=S.w&&S.w.ranger;return!!(g&&g.buff&&(g.buff[k]>S.w.tick||g.buff.all>S.w.tick))},
  has(g,k){return(k in g.food?g.food[k]:g[k])||0},use(g,k,n){if(k in g.food)g.food[k]-=n;else g[k]-=n},
  hearts(k){const g=S.w.ranger;return g&&g.fr?Math.min(5,Math.floor(g.fr[k]/4)):0},
  /* ---------- 菜园 ---------- */
  blocks(r){const w=S.w,g=w.ranger,L=[],bx=(g.x/T|0)>>1,by=(g.y/T|0)>>1,n=Math.ceil(r/16);for(let v=-n;v<=n;v++)for(let u=-n;u<=n;u++){const X=bx+u,Y=by+v;if(X<0||Y<0||X*2>=W||Y*2>=H)continue;const i=(Y*2+1)*W+X*2;if(w.build[i]!==3)continue;const d=Math.hypot(X*16+8-g.x,Y*16+10-g.y);if(d<=r){const k=w.plantAt[i];L.push({i,d,p:k>=0?w.plants[k]:null})}}return L.sort((a,b)=>a.d-b.d)},
  ripe:p=>p&&p.ty>5&&p.bio>=p.max*.84,
  dry(p){const w=S.w;return p&&p.ty>5&&!this.ripe(p)&&!(p.wt>w.tick)&&w.env.rainNow<.2},
  find(r){const w=S.w,g=w.ranger;this.fix(g);if(w.camps.some(q=>q.t>0&&Math.hypot(q.x-g.x,q.y-g.y)<26))r.pick={k:'cook',n:'做饭'};
    if(w.soil){const L=this.blocks(21);let b=L.find(q=>this.ripe(q.p));if(b)r.pick={k:'harvest',n:'收获'};else if(b=L.find(q=>this.dry(q.p)))r.pick={k:'water',n:'浇水'};else if(g.vs>0&&(b=L.find(q=>!q.p))&&(w.season<3||g.glass))r.pick={k:'sow',b,n:'种菜 '+g.vs}}
    if(g.cabin&&Math.abs(g.x-g.cx)<13&&g.y-g.cy>-3&&g.y-g.cy<13)r.pick={k:'door',n:'进屋'}},
  act(q){const w=S.w,g=w.ranger,st=g.st;
    if(q.k==='door')return this.room();if(q.k==='cook')return this.kitchen();
    if(q.k==='harvest'){const got={};let n=0;for(const b of this.blocks(26))if(this.ripe(b.p)){const p=b.p,k=p.ty;got[k]=(got[k]||0)+1+(g.basket?1:0)+(Hero.lucky('farm')||Hero.is('farm')&&Math.random()<.25?1:0);if(Math.random()<.75)g.vs++;w.fxAdd('graze',p.x,p.y,k);w.delPlant(p);n++}for(const k in got)g.food[k]+=got[k];st.harvest+=n;Snd.play('done');toast('收获 '+Object.entries(got).map(([k,v])=>CROP[k].n+' '+v).join('、'))}
    else if(q.k==='water'){let n=0;for(const b of this.blocks(g.can?58:26))if(this.dry(b.p)){b.p.wt=w.tick+TPD;n++;for(let i=0;i<4;i++)View.part({k:'g',x:b.p.x+(Math.random()-.5)*8,y:b.p.y-10,vx:(Math.random()-.5)*8,vy:6,l:.4,m:.4,c:'#a8dcf0',s:1})}st.water+=n;Snd.play('cast')}
    else if(q.k==='sow'){const L=this.sorts();if(!L.includes(g.sel)||g.selS!==w.season)return this.choose(L);const p=w.addPlant(q.b.i,.1,true,g.sel);if(!p)return;p.wt=0;g.vs--;st.sow++;Snd.play('plant');w.fxAdd('born',p.x,p.y,0)}
    Rg.labels();if(S.tab==='note')draw(true)},
  sorts(){const w=S.w;return Object.keys(CROP).map(Number).filter(k=>w.ranger.glass||CROP[k].s.includes(w.season))},
  choose(L){const g=S.w.ranger;this.open(`<h2>${SEASON[S.w.season]}季种什么？</h2><div class="cards">${L.map(k=>`<button class="btn card" data-k="${k}"><canvas data-c="${k}" width="18" height="18"></canvas><span><b>${CROP[k].n}</b><small>浇足水约 ${CROP_DAY[k]} 天成熟，${CROP[k].t}适合</small></span></button>`).join('')}</div><p class="mute">之后都会种这一样，换季时再问你。也可以在小木屋里改。</p>`,el=>el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{g.sel=+b.dataset.k;g.selS=S.w.season;this.close();toast('接下来种'+CROP[g.sel].n)}))},
  till(){const w=S.w,g=w.ranger,x=(g.x/T|0)&~1,y=(g.y/T|0)&~1,X=x*T+8,Y=y*T+8;if(this.lastB===y*W+x)return;this.lastB=y*W+x;if(x<1||y<1||x>=W-2||y>=H-2||Math.abs(X-g.cx)<38&&Y>g.cy-34&&Y<g.cy+15)return;let n=0;for(const i of[y*W+x,y*W+x+1,(y+1)*W+x,(y+1)*W+x+1])if(w.build[i]===3)n++;if(n===4)return;
    if((w.soil||0)>=60){Rg.mode='';toast('先照顾好这 60 块地吧');return Rg.labels()}const L=[y*W+x,y*W+x+1,(y+1)*W+x,(y+1)*W+x+1];if(L.some(i=>w.biome[i]<2||w.biome[i]===B.MOUNT||w.build[i]))return;for(const i of L)w.setBuild(i,3);w.soil=(w.soil||0)+1;Scenery.near(w,y);g.st.till++;Snd.play('plant');for(let k=0;k<4;k++)View.part({k:'g',x:X+(Math.random()-.5)*12,y:Y,vx:(Math.random()-.5)*20,vy:-18,l:.4,m:.4,c:'#8a6040',s:2})},
  putScare(){const w=S.w,g=w.ranger;if(g.wood<4)return toast('扎一个稻草人要 4 根树枝，现在有 '+g.wood),Snd.play('no');if(w.scares.length>=6)return toast('已经有 6 个稻草人了');g.wood-=4;w.scares.push([Math.round(g.x+(g.view===0?g.f*14:0)),Math.round(g.y+(g.view===1?12:g.view===2?-8:1)),w.tick]);Snd.play('chop');toast(w.bell?'铜铃响了，动物不敢靠近菜地':'能吓住不太饿的动物，过几天它们会渐渐习惯，记得挪一挪')},
  razeAt(){const w=S.w,g=w.ranger,k=w.scares.findIndex(q=>Math.hypot(q[0]-g.x,q[1]-g.y)<20);if(k>=0){w.scares.splice(k,1);g.wood+=3;toast('收起了稻草人');return true}return false},
  razeSoil(){const w=S.w;let n=0;for(const b of this.blocks(18)){if(b.p)w.delPlant(b.p);for(const i of[b.i,b.i+1,b.i-W,b.i-W+1])w.build[i]=0;w.soil--;Scenery.near(w,(b.i/W|0)-1);n++}if(n)toast('平掉了 '+n+' 块菜地');return n},
  /* ---------- 弹出面板（打开时世界暂停） ---------- */
  open(html,bind){const D=$('#dawn');if(D.hidden||!this.isOpen){this.paused=S.run;if(S.run){S.run=false;sync()}}this.isOpen=true;Rg.joy=null;Rg.goal=null;Rg.keys={};D.innerHTML=html+'<button class="btn on" id="hx">关上</button>';D.classList.add('home');D.hidden=false;D.scrollTop=0;D.querySelectorAll('canvas[data-c]').forEach(c=>{const x=c.getContext('2d'),k=c.dataset.c;x.imageSmoothingEnabled=false;x.drawImage(this.pic(k),0,0)});$('#hx').onclick=()=>this.close();if(bind)bind(D)},
  close(){const D=$('#dawn');D.hidden=true;D.classList.remove('home');this.isOpen=false;clearInterval(this.rt);if(this.paused){this.paused=false;S.run=true;sync()}Rg.labels();if(S.tab==='note')draw(true)},
  pic(k){this.pc=this.pc||{};if(this.pc[k])return this.pc[k];if(DISH[k]){const P=new Px(18,18),c=DISH[k].c;P.e(9,12,7,3.4,[232,236,232]);P.e(9,11,5.6,2.3,c,{flat:1});if(k==='fish'){P.e(8.4,10,4.4,1.8,c);P.r(13,9,2,3,c);P.p(6,9.6,[40,30,30])}else if(k==='pie'){P.e(9,10,5,2.6,c);P.l(5,9,13,9,[200,120,40]);P.l(9,7.6,9,12,[200,120,40])}else{P.p(7,11,[250,250,240]);P.p(11,10.6,[110,170,80]);P.p(9,11.6,[110,170,80])}for(const x of[6,9,12])P.p(x,5-(x&1),[236,240,238]);return this.pc[k]=P.outline(.35).canvas()}
    if(CROP[k]){const P=new Px(18,18);if(k==6){P.e(9,11,3.4,3.6,[236,92,120]);P.r(8,14,2,2,[250,240,240]);P.l(8,7,6,2,[96,170,76],2);P.l(10,7,12,2,[96,170,76],2)}else if(k==7){P.e(9,10,5,4.6,[222,62,50]);P.r(7,5,5,1,[92,150,66]);P.p(9,4,[92,150,66]);P.p(6,8,[255,170,150])}else if(k==8){P.e(9,11,6.6,4.8,[238,142,46]);for(const x of[5,9,13])P.l(x,8,x,14,[202,104,30]);P.r(8,4,2,3,[104,140,66])}else{P.e(9,10,4,4,[224,54,66]);P.r(7,13,5,2,[224,54,66]);P.r(6,5,7,2,[96,170,76]);for(const[a,b]of[[7,9],[11,9],[9,11],[7,12],[11,12]])P.p(a,b,[255,224,140])}return this.pc[k]=P.outline(.35).canvas()}
    const c=mk(18,18),x=c.getContext('2d'),i=icon({wood:'wood',seeds:'seed',herb:'pick',fish:'fish'}[k]||'seed');x.imageSmoothingEnabled=false;x.drawImage(i,0,0,18,18);return this.pc[k]=c},
  /* ---------- 做饭 ---------- */
  kitchen(msg){const w=S.w,g=this.fix(w.ranger),left=k=>Math.max(0,(g.buff[k]||0)-w.tick);
    const on=[['run','走得更快'],['soft','投喂更受欢迎'],['luck','鱼更快上钩'],['all','走得快、受欢迎、鱼上钩快']].filter(q=>left(q[0])).map(q=>q[1]);
    this.open(`<h2>做饭</h2>${msg?`<p><b>${msg}</b></p>`:''}${on.length?`<p class="mute">现在的效果：${on.join('；')}</p>`:''}<div class="cards">${Object.entries(DISH).map(([k,d])=>{const ok=Object.entries(d.need).every(([i,n])=>this.has(g,i)>=n),have=g.dish[k]||0;return`<div class="card"><canvas data-c="${k}" width="18" height="18"></canvas><span><b>${d.n}${have?`　有 ${have} 份`:''}</b><small>${Object.entries(d.need).map(([i,n])=>`${ITEM[i]} ${this.has(g,i)}/${n}`).join('，')}</small><small>吃了${d.t}</small></span><div class="two"><button class="btn${ok?' on':''}" data-m="${k}" ${ok?'':'disabled'}>做</button><button class="btn" data-e="${k}" ${have?'':'disabled'}>吃</button></div></div>`}).join('')}</div>`,el=>{
      el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m,d=DISH[k];for(const i in d.need)this.use(g,i,d.need[i]);g.dish[k]=(g.dish[k]||0)+1;g.made[k]=1;g.st.cook++;Snd.play('done');this.kitchen(d.n+'做好了，可以自己吃，也可以送人')});
      el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const k=b.dataset.e,d=DISH[k];g.dish[k]--;g.buff[d.b]=w.tick+TPD;Snd.play('pick');this.kitchen('吃掉了'+d.n)})})},
  /* ---------- 聊天、送礼、好感 ---------- */
  chat(k,lead){const w=S.w,g=this.fix(w.ranger),s=Story.s(),say=(L,t)=>Story.say(k,L,t);
    const n=S.n,hi=lead||(k==='po'?(w.season===3?'雪地里脚印最好认。小的一跳一跳是兔子，直直一行是狼。':w.env.rainNow>.4?'下雨天别乱跑，坐着听一会儿雨。':n[1]<5?'狼少了，鹿就会多得吃光草。别只心疼鹿。':n[0]>300?'鹿太多了。再这样下去，不是闹饥荒就是闹瘟疫。':g.cabin?'木屋住得惯吗？早上门口的柴是我放的。':'我年轻的时候，这条河还要宽一倍。'):k==='su'?`今天林子里有 ${w.animals.length} 只动物，最高到第 ${w.maxGen} 代了。`:'走南闯北，什么都收。来看看？');
    const C=[];if(k==='mai')C.push({t:'看看货',f:()=>Story.shop()});C.push({t:'聊聊',on:1,f:()=>this.gab(k)},{t:'送东西',f:()=>this.gift(k)});if(k==='su'&&s.i>=10)C.push({t:'看年报',f:()=>Story.report()});C.push({t:'再见',f:()=>0});say([{p:hi,ch:C}])},
  up(k,n){const g=S.w.ranger,a=this.hearts(k);g.fr[k]=Math.min(20,g.fr[k]+n);if(this.hearts(k)>a){toast(NPC[k].n+'和你更熟了，好感 '+this.hearts(k)+' 颗心');Snd.play('love')}},
  gab(k){const w=S.w,g=w.ranger,d=Math.floor(w.day),h=this.hearts(k),e=HEART[k].findIndex((q,i)=>!g.ev[k+i]&&h>=(i+1)*2);
    if(e>=0){const q=HEART[k][e];return Story.say(k,q.say,()=>{g.ev[k+e]=1;q.end(g);Snd.play('done');toast('得到'+q.get);this.up(k,2)})}
    const L=GAB[k],i=(d*7+k.length+(g.gb=(g.gb||0)+1))%L.length;Story.say(k,[L[i]()],()=>{if(g.frd[k]!==d){g.frd[k]=d;this.up(k,1)}})},
  gift(k){const w=S.w,g=w.ranger,d=Math.floor(w.day);if(g.frd['g'+k]===d)return Story.say(k,['今天已经收过你的东西啦，明天再说。']);
    const L=[...Object.keys(DISH).filter(i=>g.dish[i]>0).map(i=>[i,DISH[i].n,()=>g.dish[i]--]),...Object.keys(CROP).filter(i=>g.food[i]>0).map(i=>[i,CROP[i].n,()=>g.food[i]--])];if(g.herb>0)L.push(['herb','草药',()=>g.herb--]);if(g.fish>0)L.push(['fish_raw','生鱼',()=>g.fish--]);
    if(!L.length)return Story.say(k,['两手空空就别客气啦，人来了就好。']);
    Story.say(k,[{p:'要送我什么？',ch:L.slice(0,9).map(([i,n,f])=>({t:n+((g.known[k]||'').includes('|'+i+'|')?'（最爱）':''),f:()=>{f();const F=FOND[k],r=F.love.includes(i)?'love':F.like.includes(i)?'like':'meh';g.frd['g'+k]=d;g.st.gift++;if(DISH[i])g.st.giftd=(g.st.giftd||0)+1;if(r==='love')g.known[k]=(g.known[k]||'')+'|'+i+'|';Story.say(k,[F.say[r]],()=>this.up(k,{love:4,like:2,meh:1}[r]))}})).concat([{t:'算了',f:()=>0}])}])},
  panel(){const g=S.w.ranger;if(!g)return'';this.fix(g);const F=Object.entries(g.food).filter(q=>q[1]>0).map(q=>CROP[q[0]].n+' '+q[1]),D0=Object.entries(g.dish).filter(q=>q[1]>0).map(q=>DISH[q[0]].n+' '+q[1]);
    return`<h3>菜园与厨房</h3><p>菜种 ${g.vs}${F.length?'，'+F.join('，'):''}${D0.length?'；做好的'+D0.join('、'):''}</p><p class="mute">在“建造”里开垦菜地。浇水、种菜、收获和做饭都用左上角那个会变的按钮。</p><h3>朋友</h3>${Object.keys(FOND).map(k=>`<div class="pal"><span>${NPC[k].n}<small class="mute">${NPC[k].d}</small></span><span class="hp" role="img" aria-label="好感 ${this.hearts(k)}，满 5">${[0,1,2,3,4].map(i=>`<i class="${i<this.hearts(k)?'on':''}"></i>`).join('')}</span></div>`).join('')}<p class="mute">每天聊一次、送一样东西都会更熟。2 颗心和 4 颗心时，他们会说起自己的事。</p>`},
  /* ---------- 小木屋室内：摆着的东西都是真的经历过的 ---------- */
  room(){const w=S.w,g=this.fix(w.ranger),h=w.day%1,night=h>.74||h<.2;
    this.open(`<h2>小木屋</h2><canvas id="room" width="200" height="124" role="img" aria-label="小木屋室内"></canvas><p class="mute" id="roomt">${this.things(g)}</p><div class="row"><button class="btn on" id="rk">做饭</button><button class="btn" id="rs" ${night?'':'disabled'}>${night?'睡到天亮':'入夜后可以睡觉'}</button><button class="btn" id="rc">换一种菜</button><button class="btn" id="rw">换衣服</button></div>`,el=>{$('#rk').onclick=()=>this.kitchen();$('#rw').onclick=()=>Hero.open();$('#rs').onclick=()=>{this.close();Rg.sleep()};$('#rc').onclick=()=>{const L=this.sorts();if(L.length)this.choose(L);else toast('冬天露天种不了菜')};
      const ims=Object.values(DEX).sort((a,b)=>b.d-a.d).slice(0,3).map(d=>{const i=new Image();i.src=d.img;return i});clearInterval(this.rt);const go=()=>{const c=$('#room');if(!c||!this.isOpen)return clearInterval(this.rt);this.paint(c.getContext('2d'),g,w,ims,performance.now()/1000)};go();this.rt=setInterval(go,140)})},
  things(g){const L=[];if(Object.keys(DEX).length)L.push('墙上是你最近拍的照片');if((g.st.feather||0)>=1)L.push('梁上插着鹰羽');if(g.title)L.push('守林人的帽子挂在门边');if(g.paper)L.push('框里是署着你名字的论文');if(g.cat)L.push('橘猫睡在毯子上');const n=Object.values(g.food).reduce((a,b)=>a+b,0);if(n)L.push('筐里有 '+n+' 份收成');return L.length?L.join('；')+'。':'屋里还空空的。你经历过的事，会一件件摆进来。'},
  paint(x,g,w,ims,t){const R=(c,a,b,u,v)=>{x.fillStyle=c;x.fillRect(a,b,u,v)},e=w.env,n=e.night;x.imageSmoothingEnabled=false;
    for(let y=0;y<78;y+=6){R(y/6&1?'#a87850':'#b08058',0,y,200,6);R('#8a5f3e',0,y+5,200,1)}for(let y=78;y<124;y+=7){R((y-78)/7&1?'#8a5c3c':'#94643f',0,y,200,7);R('#6f4830',0,y+6,200,1);for(let q=(y*13)%37;q<200;q+=46)R('#6f4830',q,y,1,7)}R('#6b452c',0,75,200,3);R('#5c3a26',0,0,200,4);for(const q of[30,100,170])R('#6b452c',q,0,6,9);
    // 窗：此刻外面的天气与时辰
    const sky=[['#9fd6ee','#1c2850'],['#8ed0f0','#1a2650'],['#e8c890','#241f48'],['#c8dcea','#1b2448']][w.season][n>.5?1:0];R('#5c3a26',82,20,38,32);R(sky,85,23,32,26);R(['#7cc05a','#5aa04c','#c88a3c','#e8f0f6'][w.season],85,41,32,8);if(n>.5)for(const[a,b]of[[88,27],[97,25],[106,30],[113,26]])R('#f6f0c8',a,b,1,1);else R('#fff4c0',106,26,5,5);if(e.rainNow>.2)for(let k=0;k<9;k++){const a=85+(k*11+t*3)%32,b=23+(k*7+t*(e.temp<3?9:40))%26;R(e.temp<3?'#ffffff':'#cfe6f2',a,b,1,e.temp<3?1:3)}R('#5c3a26',100,23,2,26);R('#5c3a26',85,35,32,2);R('#c8584a',79,18,6,34);R('#c8584a',117,18,6,34);R('#a84438',79,18,2,34);R('#a84438',121,18,2,34);
    // 炉子
    R('#4a4642',10,44,34,38);R('#5e5a54',12,46,30,6);R('#2a2624',16,58,22,17);const fl=Math.sin(t*9)*2;R('#d8502a',19,66+fl*.3,16,9);R('#f29a3c',22,64-fl*.4,10,10);R('#ffe08a',25,68+fl*.4,5,6);R('#4a4642',22,4,9,40);R('#2f3438',16,38,20,8);R('#454c52',15,37,22,2);if(Object.values(g.dish).some(v=>v>0))for(let k=0;k<3;k++){x.globalAlpha=.4;R('#f0ece4',20+k*5+Math.sin(t*2+k)*2,30-((t*5+k*4)%10),2,3)}x.globalAlpha=1;
    // 床
    R('#6b452c',142,66,52,34);R('#e8e2d2',144,68,48,28);R('#5b86a8',144,76,48,22);R('#4c7494',144,92,48,6);for(let k=0;k<4;k++)R('#e8c87a',150+k*11,82,5,5);R('#f8f4ea',147,66,14,9);R('#5c3a26',140,58,4,44);R('#5c3a26',192,58,4,44);
    // 地毯、桌子、筐
    x.fillStyle='#a8483c';x.beginPath();x.ellipse(98,106,34,11,0,0,7);x.fill();x.fillStyle='#d8a860';x.beginPath();x.ellipse(98,106,27,8,0,0,7);x.fill();x.fillStyle='#a8483c';x.beginPath();x.ellipse(98,106,20,5.4,0,0,7);x.fill();
    R('#7a5034',56,64,24,4);R('#5c3a26',58,68,3,16);R('#5c3a26',75,68,3,16);const ds=Object.keys(g.dish).filter(k=>g.dish[k]>0);if(ds.length)x.drawImage(this.pic(ds[0]),59,50);else{R('#e8c870',66,58,3,6);R('#ffe9a0',67,55-Math.abs(fl)*.3,1,3)}
    const cr=Object.keys(g.food).filter(k=>g.food[k]>0);if(cr.length){cr.slice(0,3).forEach((k,i)=>x.drawImage(this.pic(k),8+i*9,84));R('#a87a44',6,96,38,14);R('#8a6034',6,99,38,2);R('#8a6034',6,105,38,2)}
    // 照片、鹰羽、帽子、论文、花环、工具
    ims.forEach((im,i)=>{if(!im.complete||!im.naturalWidth)return;const X=[128,150,172][i],Y=[16,22,15][i];R('#fbf8ef',X,Y,20,18);x.drawImage(im,X+1,Y+1,18,13);R('#c8584a',X+9,Y-1,2,2)});
    const f=Math.min(6,g.st.feather||0);for(let i=0;i<f;i++){R('#8a6440',52+i*4,8,2,9);R('#d8c0a0',52+i*4,14,2,3)}
    if(g.title){R('#8a5a34',52,27,12,3);R('#a86c3e',54,23,8,4);R('#c8584a',54,26,8,1)}if(g.paper){R('#d8a850',128,40,18,20);R('#fbf8ef',130,42,14,16);for(let k=0;k<5;k++)R('#8a8a86',132,45+k*2,k===4?5:10,1);R('#c8584a',139,53,3,3)}
    const fe=Object.keys((g.story||{}).fest||{}).length;for(let i=0;i<Math.min(8,fe*2);i++){const X=86+i*4,Y=14+Math.sin(i*.9)*1.5;R(['#f4a0bc','#ffe27a','#f2954a','#bfe2ff'][i%4],X,Y,3,3)}
    if(g.boots){R('#5a3c28',48,90,5,8);R('#5a3c28',54,90,5,8);R('#3c281a',48,97,7,2);R('#3c281a',54,97,7,2)}if(g.rod){x.strokeStyle='#c89a5a';x.lineWidth=1;x.beginPath();x.moveTo(48.5,84);x.lineTo(50.5,28);x.stroke()}if(g.lamp){R('#3a3230',68,28,1,6);R('#3a3230',65,34,7,9);R(n>.3?'#ffe9a0':'#d8b860',66,35,5,7)}
    if(g.cat){x.drawImage(this.catS[3],90,94+(Math.sin(t*1.6)>.6?-.5:0))}
    x.drawImage(View.spr.rg['24']||View.spr.rg['14'],112,82);
    if(n>.2){x.globalAlpha=n*.42;R('#101838',0,0,200,124);x.globalAlpha=1;x.globalCompositeOperation='lighter';const gr=x.createRadialGradient(27,68,4,27,68,96);gr.addColorStop(0,`rgba(255,170,80,${.34*n+.02*fl})`);gr.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=gr;x.fillRect(0,0,200,124);x.globalCompositeOperation='source-over'}},
  /* ---------- 世界里的绘制 ---------- */
  soil(x,w,L,U,R,D){const e=w.env,rain=e.rainNow>.2,sn=e.snow>.35;for(let by=Math.max(0,U>>4);by<=Math.min((H>>1)-1,D>>4);by++)for(let bx=Math.max(0,L>>4);bx<=Math.min((W>>1)-1,R>>4);bx++){const i=(by*2+1)*W+bx*2;if(w.build[i]!==3)continue;const k=w.plantAt[i],p=k>=0?w.plants[k]:null,wet=rain||p&&p.wt>w.tick,X=bx*16,Y=by*16;x.fillStyle='#3a281e';x.fillRect(X,Y,16,16);x.fillStyle=wet?'#5a3c2a':'#86603f';x.fillRect(X+1,Y+1,14,14);x.fillStyle=wet?'#6c4a34':'#9c7450';for(let q=2;q<14;q+=4)x.fillRect(X+2,Y+q,12,1);x.fillStyle=wet?'#472e20':'#6e4c32';for(let q=4;q<15;q+=4)x.fillRect(X+2,Y+q,12,1);if(sn){x.fillStyle='rgba(236,242,248,.8)';for(let q=2;q<14;q+=4)x.fillRect(X+2+(q&4),Y+q,8,1)}}},
  draw(put,w,t){const g=w.ranger;for(const q of w.scares)put(q[0],q[1],x=>{x.globalAlpha=.24;x.drawImage(Flora.shadow.s,q[0]-6,q[1]-3);x.globalAlpha=1;x.save();x.translate(q[0],q[1]);x.rotate(Math.sin(t*1.7+q[0])*.03*(1+w.env.rainNow));x.drawImage(this.scare,-13,-29);x.restore();if(w.bell&&Math.sin(t*3+q[0])>.2){x.fillStyle='#f4c84a';x.fillRect(q[0]-8,q[1]-13,3,3)}});
    if(w.soil&&g&&g.glass&&w.season===3)for(const p of w.plants)if(p.ty>5)put(p.x,p.y+.4,x=>x.drawImage(this.glass,Math.round(p.x)-9,Math.round(p.y)-16));
    if(g&&g.cat&&g.cabin){let c=this.cat;if(!c||c.w!==w)c=this.cat={w,x:g.cx+26,y:g.cy+9,f:1,mv:0,t:0};const dt=Math.min(.05,Math.max(0,t-(c.t||t)));c.t=t;const near=g.on&&Math.hypot(g.x-g.cx,g.y-g.cy)<130&&w.env.night<.6,tx=near?g.x-16*(g.f||1):g.cx+26,ty=near?g.y+3:g.cy+9,d=Math.hypot(tx-c.x,ty-c.y);c.mv=S.run&&d>(c.mv?6:24)?1:0;if(c.mv){const s=Math.min(d,46*dt);c.x+=(tx-c.x)/d*s;c.y+=(ty-c.y)/d*s;c.f=tx>c.x?1:-1;c.still=t}
      put(c.x,c.y,x=>{const im=this.catS[c.mv?1+(Math.floor(t*7)&1):t-(c.still||0)>5?3:0];x.globalAlpha=.22;x.drawImage(Flora.shadow.s,c.x-6,c.y-2);x.globalAlpha=1;x.save();x.translate(Math.round(c.x),Math.round(c.y));if(c.f<0)x.scale(-1,1);x.drawImage(im,-9,-15);x.restore()})}},
  tick(){const w=S.w;if(!w.soil||!Rg.on())return;for(const b of this.blocks(150))if(this.ripe(b.p)&&Math.random()<.35)View.part({k:'g',x:b.p.x+(Math.random()-.5)*8,y:b.p.y-10-Math.random()*4,vx:0,vy:-5,l:.7,m:.7,c:'#fff3b0',s:1})}
};

/* ============================================================
   玩家自己的角色：捏脸、换装、出身、本领与称号
   ============================================================ */
const LOOK={
  skin:['#f6d6b8','#f0c49c','#dca878','#b98256','#8e5c3c','#643f2a'],
  hairC:['#2e2630','#603e2c','#8c5a34','#c88a42','#e8c878','#c8503a','#d8dade','#5b7fc4','#d878a4','#5a9a78'],
  hair:['短发','长发','马尾','双马尾','丸子头','卷发','波波头','寸头'],
  hat:['守林帽','草帽','毛线帽','头巾','花环','熊耳帽','不戴'],
  cloth:['外套','背带裤','连衣裙','毛衣','斗篷'],
  c1:['#3e8468','#3f6ea8','#b8483e','#d8963c','#7a5aa8','#d87a94','#4a4e58','#e6e0d0'],
  c2:['#5c4c42','#34506e','#3c4a3a','#8a4a3a','#6e6480','#c8b48c','#2e3038','#a85a72']};
const LOOK0={skin:1,hairC:1,hair:0,hat:0,cloth:0,c1:0,c2:0};
const ORIGIN={
  wood:{n:'山里长大',t:'走路更快，拾树枝每次多得 1 根',f:()=>0},
  river:{n:'渔家孩子',t:'鱼更快上钩，开局有 3 条鱼',f:g=>{g.fish+=3}},
  farm:{n:'菜农家的',t:'收菜时有机会多得，开局有 6 包菜种',f:g=>{g.vs+=6}},
  vet:{n:'学过兽医',t:'救治后动物更信任你，开局有 3 份草药',f:g=>{g.herb+=3}}};
/* 本领等级由真实累计次数算出，没有单独的经验值 */
const SKILL={
  forage:{n:'采集',v:g=>g.st.pick||0,t:l=>`有 ${l*8}% 机会多采一份`},
  fish:{n:'钓鱼',v:g=>g.st.fish||0,t:l=>`鱼上钩快 ${l*6}%`},
  farm:{n:'种植',v:g=>g.st.harvest||0,t:l=>`有 ${l*8}% 机会多收一份`},
  beast:{n:'亲和',v:g=>(g.st.feed||0)+(g.st.heal||0)*2,t:l=>`动物没那么怕你，惊动距离少 ${l*7}%`},
  walk:{n:'脚力',v:g=>Math.floor((g.walk||0)/500),t:l=>`走路快 ${l*3}%`}};
const SK_AT=[0,5,15,35,70,130];
const rgbOf=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

/* 角色画笔：20×28，侧、正、背三个朝向，0–3 行走，4 站立 */
function paintHero(view,f,m){const P=new Px(20,28),cx=10,g=26,C=(k)=>rgbOf(LOOK[k][m[k]]||LOOK[k][0]),sk=C('skin'),hr=C('hairC'),hl=hr.map(v=>Math.min(255,v*1.25+8)),a=C('c1'),d=a.map(v=>v*.74),pt=C('c2'),bt=[56,44,42],eye=[36,28,30],mv=f<4,ph=f&3,A1=mv?[2,0,-2,0][ph]:0,b=mv&&(ph&1)?-1:0,cl=m.cloth,hs=m.hair,hat=m.hat,side=view===0,bk=view===2,pk=pt.map((v,i)=>v*.6+[150,96,60][i]*.45);
  const lg=cl===2?sk:pt;
  if(side){
    P.r(cx-1+A1,g-5,2,4,lg);P.r(cx-1+A1,g-1,3,1,bt);P.r(cx-1-A1,g-5,2,4,lg.map(v=>v*.82));P.r(cx-1-A1,g-1,3,1,bt);
    if(hs===1)P.r(cx-4,g-16+b,2,6,hr);if(hs===2){P.r(cx-5,g-17+b,2,2,hr);P.r(cx-6,g-16+b,2,5,hr);P.p(cx-6,g-14+b,hl)}if(hs===3)P.r(cx-4,g-14+b,2,5,hr);
    if(cl!==4)P.r(cx-5,g-12+b,2,5,pk);P.r(cx-3,g-13+b,6,8,cl===1?pt:a);
    if(cl===0){P.r(cx-3,g-7+b,6,1,d);P.r(cx+2,g-13+b,1,7,d)}else if(cl===1){P.r(cx-3,g-13+b,6,3,a);P.r(cx,g-13+b,1,4,pt)}else if(cl===2){P.r(cx-4,g-7+b,8,3,a);P.r(cx-4,g-5+b,8,1,d);P.r(cx-3,g-9+b,6,1,d)}else if(cl===3){for(let y=0;y<8;y+=3)P.r(cx-3,g-12+y+b,6,1,d)}else{P.r(cx-4,g-13+b,7,9,a);P.r(cx-5,g-9+b,2,6,d);P.r(cx-4,g-5+b,7,1,d)}
    if(cl!==4){P.r(cx+A1*.6-1,g-12+b,2,5,cl===2?a:d);P.p(cx+A1*.6,g-7+b,sk)}
    P.r(cx-2,g-19+b,6,6,sk);P.p(cx+2,g-17+b,eye);P.p(cx+1,g-15+b,sk.map((v,i)=>v*[1,.8,.8][i]));
    if(hs===7){P.r(cx-3,g-19+b,2,3,hr)}else{P.r(cx-3,g-20+b,3,5,hr);P.r(cx-1,g-20+b,4,1,hr);if(hs===5){P.r(cx-4,g-19+b,2,5,hr);P.p(cx-4,g-17+b,hl);P.p(cx-3,g-15+b,hl)}if(hs===6)P.r(cx-3,g-17+b,3,4,hr);if(hs===1)P.r(cx-3,g-16+b,2,3,hr)}
  }else{
    P.r(cx-3,g-5-(A1>0?1:0),2,4,lg);P.r(cx-3,g-1-(A1>0?1:0),2,1,bt);P.r(cx+1,g-5-(A1<0?1:0),2,4,lg);P.r(cx+1,g-1-(A1<0?1:0),2,1,bt);
    if(!bk&&hs===1){P.r(cx-4,g-17+b,1,6,hr);P.r(cx+3,g-17+b,1,6,hr)}
    P.r(cx-4,g-13+b,8,8,cl===1?pt:a);
    if(cl===0){P.r(cx-4,g-7+b,8,1,d);if(!bk){P.r(cx,g-13+b,1,7,d);P.r(cx-1,g-13+b,2,1,[236,216,160])}}else if(cl===1){P.r(cx-4,g-13+b,8,3,a);P.r(cx-3,g-13+b,1,3,pt);P.r(cx+2,g-13+b,1,3,pt);if(!bk)P.r(cx-1,g-9+b,2,2,pt.map(v=>v*.75))}else if(cl===2){P.r(cx-5,g-7+b,10,3,a);P.r(cx-5,g-5+b,10,1,d);P.r(cx-4,g-9+b,8,1,d);if(!bk)P.r(cx-1,g-13+b,2,1,[250,244,230])}else if(cl===3){for(let y=0;y<8;y+=3)P.r(cx-4,g-12+y+b,8,1,d);P.r(cx-2,g-13+b,4,1,a.map(v=>Math.min(255,v*1.2)))}
    if(cl===4){P.r(cx-5,g-13+b,10,9,a);P.r(cx-6,g-9+b,12,5,a);P.r(cx-6,g-5+b,12,1,d);if(!bk){P.r(cx,g-12+b,1,8,d);P.p(cx,g-12+b,[240,206,110])}}else{P.r(cx-6,g-13+b,2,5+(A1>0?1:0),cl===2||cl===1?a:d);P.r(cx+4,g-13+b,2,5+(A1<0?1:0),cl===2||cl===1?a:d);if(!bk){P.p(cx-6,g-8+b,sk);P.p(cx+5,g-8+b,sk)}else{P.r(cx-3,g-12+b,6,5,pk);P.r(cx-3,g-10+b,6,1,pk.map(v=>v*.7))}}
    P.r(cx-3,g-19+b,6,6,bk&&hs!==7?hr:sk);
    if(!bk){P.p(cx-2,g-16+b,eye);P.p(cx+1,g-16+b,eye);P.p(cx-3,g-15+b,sk.map((v,i)=>v*[1,.84,.82][i]));P.p(cx+2,g-15+b,sk.map((v,i)=>v*[1,.84,.82][i]))}
    P.r(cx-3,g-20+b,6,hs===7?1:2,hr);if(hs===7&&bk)P.r(cx-3,g-19+b,6,4,hr.map((v,i)=>v*.75+sk[i]*.25));
    if(hs!==7){P.p(cx-3,g-18+b,hr);P.p(cx+2,g-18+b,hr);P.p(cx-1,g-20+b,hl)}
    if(hs===6){P.r(cx-4,g-19+b,1,6,hr);P.r(cx+3,g-19+b,1,6,hr);if(!bk)P.r(cx-3,g-18+b,6,1,hr)}
    if(hs===5){P.r(cx-4,g-20+b,1,6,hr);P.r(cx+3,g-20+b,1,6,hr);P.p(cx-5,g-18+b,hr);P.p(cx+4,g-18+b,hr);P.p(cx-5,g-16+b,hl);P.p(cx+4,g-16+b,hl)}
    if(hs===3){P.r(cx-5,g-17+b,2,2,hr);P.r(cx+3,g-17+b,2,2,hr);P.r(cx-6,g-16+b,2,5,hr);P.r(cx+4,g-16+b,2,5,hr)}
    if(bk&&hs===1)P.r(cx-3,g-14+b,6,5,hr);if(bk&&hs===2){P.r(cx-1,g-17+b,2,8,hr);P.p(cx-1,g-14+b,hl)}if(!bk&&hs===2)P.r(cx+3,g-18+b,2,4,hr);
  }
  if(hs===4)P.r(side?cx-4:cx-1,(hat===6||hat===4?g-23:side?g-17:g-23)+b,3,3,hr);
  const x0=side?cx-3:cx-3,w=side?7:6,R=(x,y,w,h,c)=>P.r(x,y+b,w,h,c),wl=[214,84,60];
  if(hat===0){R(side?cx-5:cx-6,g-20,side?11:12,1,[152,112,62]);R(x0,g-23,w,3,[196,154,88]);R(x0,g-21,w,1,wl)}
  else if(hat===1){R(side?cx-6:cx-7,g-20,side?13:14,1,[214,176,92]);R(x0,g-22,w,2,[236,204,124]);R(x0+1,g-23,w-2,1,[236,204,124]);R(x0,g-21,w,1,a)}
  else if(hat===2){R(x0,g-22,w,2,a);R(x0+1,g-23,w-2,1,a);R(x0-(side?0:1),g-20,w+(side?0:2),1,[240,236,226]);R(side?cx-1:cx-1,g-25,2,2,[240,236,226])}
  else if(hat===3){R(x0,g-21,w,2,a);R(x0,g-19,1,2,a);if(!side)R(cx+2,g-19,1,2,a);if(side){R(cx-5,g-19,2,3,d)}P.p(cx-1,g-21+b,[250,240,220]);P.p(cx+1,g-20+b,[250,240,220])}
  else if(hat===4){for(let i=0;i<w;i++)P.p(x0+i,g-20+b-(i%2?0:1),[[240,130,164],[250,214,90],[255,255,255],[110,170,84]][i%4]);P.p(x0-1,g-19+b,[110,170,84]);P.p(x0+w,g-19+b,[110,170,84])}
  else if(hat===5){const c=[142,96,62];R(x0,g-22,w,3,c);R(x0,g-19,1,3,c);if(!side)R(cx+2,g-19,1,3,c);R(side?cx-2:cx-4,g-24,2,2,c);if(!side)R(cx+2,g-24,2,2,c);P.p(side?cx-1:cx-3,g-23+b,[222,170,130]);if(!side)P.p(cx+2,g-23+b,[222,170,130])}
  return P.outline(.34).canvas()}

const Hero={lv:null,
  get me(){const g=S.w&&S.w.ranger;return g&&g.me},
  look(){return Object.assign({},LOOK0,this.me||{})},
  name(f='守林人'){const m=this.me;return m&&m.n?m.n:f},
  fill(t){return t.replace(/\{名\|([^}]*)\}/g,(_,f)=>this.name(f))},
  is(o){const m=this.me;return!!m&&m.o===o},
  apply(){const m=this.look(),R=View.spr.rg;for(let v=0;v<3;v++)for(let f=0;f<5;f++)R[v+''+f]=this.me?paintHero(v,f,m):View.paintRanger(v,f);document.querySelectorAll('#walk canvas').forEach(c=>{const i=icon('ranger');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0)});this.lv=null},
  saved(){try{return JSON.parse(store.get('me')||'null')}catch(e){return null}},
  /* ---------- 本领 ---------- */
  level(k){const g=S.w.ranger;if(!g)return 1;const v=SKILL[k].v(g);let l=1;while(l<6&&v>=SK_AT[l])l++;return l},
  lucky(k){return Math.random()<(this.level(k)-1)*.08},
  speed(){return(1+(this.level('walk')-1)*.03)*(this.is('wood')?1.1:1)},
  bite(){return(1-(this.level('fish')-1)*.06)*(this.is('river')?.8:1)},
  total(){return Object.keys(SKILL).reduce((n,k)=>n+this.level(k),0)},
  title(){const t=this.total();return t>=28?'山林传说':t>=23?'森林的老朋友':t>=18?'老练的守林人':t>=13?'称职的守林人':t>=8?'见习守林人':'新来的守林人'},
  tick(){const g=S.w.ranger;if(!g)return;g.calm=(this.level('beast')-1)*.07;const L={};for(const k in SKILL)L[k]=this.level(k);if(this.lv)for(const k in L)if(L[k]>this.lv[k]){toast(SKILL[k].n+'升到 '+L[k]+' 级，'+SKILL[k].t(L[k]-1));Snd.play('done');if(S.tab==='note')draw(true)}this.lv=L},
  /* ---------- 手账里的“我” ---------- */
  card(){const g=S.w.ranger;if(!g)return'';const m=this.me;return`<div class="mecard"><canvas data-me width="20" height="28"></canvas><div><b>${esc(this.name('还没有名字'))}</b><span>${this.title()}</span><small class="mute">${m&&ORIGIN[m.o]?ORIGIN[m.o].n+'，':''}来到森林第 ${Math.floor(S.w.day)+1} 天</small></div><button class="btn${m?'':' on'}" id="mebtn">${m?'换装':'创建角色'}</button></div>
    <h3>本领</h3>${Object.entries(SKILL).map(([k,s])=>{const l=this.level(k),v=s.v(g),a=SK_AT[l-1],b=SK_AT[l];return`<div class="sk"><span>${s.n}</span><b>${l} 级</b><i><u style="width:${l>=6?100:clamp((v-a)/(b-a)*100,0,100)}%"></u></i><small class="mute">${l>1?s.t(l-1):'多做几次就会升级'}</small></div>`}).join('')}`},
  bind(el){const c=el.querySelector('[data-me]');if(!c)return;c.getContext('2d').drawImage(View.spr.rg['14'],0,0);$('#mebtn').onclick=()=>this.open()},
  /* 第一次走进森林前先建角色；已经建过，或选过“先不建”，就直接进去 */
  enter(go){const g=S.w.ranger;if(Rg.on()||g&&(g.me||g.meAsk))return go();this.open(go)},
  /* ---------- 捏脸 ---------- */
  open(then){const g=Home.fix(Rg.ensure()),first=!g.me,sv=this.saved(),m=Object.assign({},LOOK0,{n:'',o:'wood'},first?sv||{}:g.me);let t0=performance.now();g.meAsk=1;
    const sw=(k,n)=>`<div class="op"><span>${n}</span><div class="sws">${LOOK[k].map((c,i)=>`<button data-s="${k}" data-v="${i}" style="background:${c}" aria-label="${n} ${i+1}"></button>`).join('')}</div></div>`,st=(k,n)=>`<div class="op"><span>${n}</span><div class="stp"><button class="btn" data-p="${k}" data-d="-1" aria-label="上一种${n}">‹</button><b data-l="${k}"></b><button class="btn" data-p="${k}" data-d="1" aria-label="下一种${n}">›</button></div></div>`;
    Home.open(`<h2>${first?'创建你的角色':'换装'}</h2><div class="heroTop"><canvas id="hv" width="44" height="40" role="img" aria-label="角色预览"></canvas><div><label for="hn">名字</label><input id="hn" maxlength="8" placeholder="大家怎么叫你" autocomplete="off"><button class="btn" id="hr">随机一个样子</button></div></div>
      ${st('hair','发型')}${sw('hairC','发色')}${sw('skin','肤色')}${st('hat','帽子')}${st('cloth','衣服')}${sw('c1','主色')}${sw('c2','配色')}
      ${first?`<h3>你从哪里来</h3><div class="cards">${Object.entries(ORIGIN).map(([k,o])=>`<button class="btn og" data-o="${k}"><b>${o.n}</b><small>${o.t}</small></button>`).join('')}</div>`:''}<button class="btn on" id="hok">${first?'就是我了，走进森林':'换好了'}</button>`,el=>{
      const hx=$('#hx');hx.textContent=first?'先不建，用默认样子':'不换了';hx.classList.remove('on');$('#hn').value=m.n;
      const show=()=>{el.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',m[b.dataset.s]===+b.dataset.v));el.querySelectorAll('[data-l]').forEach(b=>b.textContent=LOOK[b.dataset.l][m[b.dataset.l]]);el.querySelectorAll('[data-o]').forEach(b=>b.setAttribute('aria-pressed',m.o===b.dataset.o));this.cache={}};
      const paint=()=>{const c=$('#hv');if(!c||!Home.isOpen)return clearInterval(Home.rt);const x=c.getContext('2d'),t=(performance.now()-t0)/1000,v=[1,0,2,0][Math.floor(t/1.8)&3],fl=(Math.floor(t/1.8)&3)===3,f=View.calm?4:Math.floor(t*6)&3,k=v+''+f,im=this.cache[k]||(this.cache[k]=paintHero(v,f,m));x.imageSmoothingEnabled=false;x.fillStyle='#8fcbe2';x.fillRect(0,0,44,24);x.fillStyle='#6fa85a';x.fillRect(0,22,44,18);x.fillStyle='#5a9148';for(let i=0;i<9;i++)x.fillRect((i*13+4)%44,25+(i*7)%13,2,1);x.fillStyle='rgba(13,26,46,.25)';x.fillRect(16,35,12,3);x.save();x.translate(22,37);if(fl)x.scale(-1,1);x.drawImage(im,-10,-27);x.restore()};
      show();paint();clearInterval(Home.rt);Home.rt=setInterval(paint,90);
      el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{m[b.dataset.s]=+b.dataset.v;show();paint()});el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p,n=LOOK[k].length;m[k]=(m[k]+ +b.dataset.d+n)%n;show();paint()});el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{m.o=b.dataset.o;show()});
      $('#hr').onclick=()=>{for(const k in LOOK)m[k]=Math.floor(Math.random()*LOOK[k].length);show();paint()};
      const end=()=>{Home.close();if(then)then()};hx.onclick=end;
      $('#hok').onclick=()=>{m.n=$('#hn').value.trim();if(!m.n){$('#hn').focus();$('#hn').placeholder='先取个名字吧';return}g.me=m;if(first)ORIGIN[m.o].f(g);store.set('me',JSON.stringify(m));this.apply();Snd.play('done');end();toast(first?m.n+'，欢迎来到这片森林':'换好了')}})}
};

/* ============================================================
   变成一只动物：操控、感知、一生与血脉传承
   ============================================================ */
const BEAST=[
  {sp:0,n:'草鹿',lv:'容易',t:'到处是吃的，但要时刻提防狼',food:'青草、浆果和你种的菜',tip:'吃草时多抬头看看红色标记'},
  {sp:3,n:'野兔',lv:'有点难',t:'狼、熊、鹰都想吃你，好在有洞可躲',food:'青草和浆果',tip:'听到动静就按“回洞”'},
  {sp:1,n:'赤狼',lv:'有点难',t:'要靠自己捕猎，能呼唤同伴一起上',food:'鹿、野兔和尸体',tip:'轻推摇杆压低身子靠近，再扑出去'},
  {sp:4,n:'棕熊',lv:'容易',t:'什么都吃，没有天敌，冬天可以睡大觉',food:'浆果、草、鱼和尸体',tip:'站在水边按“吃”就会捕鱼'},
  {sp:5,n:'苍鹰',lv:'难',t:'在天上飞，看准野兔俯冲下去',food:'野兔、小鹿和青蛙',tip:'毛色和草地越像的兔子，越难发现'},
  {sp:6,n:'水獭',lv:'容易',t:'在河里捉鱼，吃饱了仰面漂着',food:'鱼和青蛙',tip:'在水里几乎没有危险'}];
const Beast={on:false,near:{},nt:0,ear:0,goal:null,hist:0,
  get s(){return S.w&&S.w.soul},
  me(){const s=this.s;return s?S.w.byId.get(s.id):null},
  nm(id){const r=S.w.records.get(id);return S.w.names.get(id)||(r?SP[r.sp]:'动物')+' #'+id},
  kind(a){return BEAST.find(b=>b.sp===a.sp)||BEAST[0]},
  hunter:a=>a.sp===1||a.sp===4||a.sp===5,
  stat(){const w=S.w;return w.soulSt||(w.soulSt={kids:0,heirs:0,hunts:0,best:0})},
  icons(){const M=(c,L)=>{const P=new Px(11,11);L.forEach((r,y)=>[...r].forEach((q,x)=>{if(q==='#')P.p(x+2,y+2,c);else if(q==='o')P.p(x+2,y+2,[255,255,255])}));return P.outline(.25).canvas()};
    this.ic={danger:M([240,80,66],['...#...','..###..','..#o#..','.##o##.','.#####.','###o###','#######']),food:M([246,196,70],['....##.','..####.','.#####.','######.','#####..','.###...','.#.....']),water:M([86,176,226],['...#...','...#...','..###..','.#o###.','.#o###.','.#####.','..###..']),mate:M([244,120,160],['.##.##.','#######','#######','.#####.','..###..','...#...','.......']),home:M([222,186,130],['...#...','..###..','.#####.','#######','.##.##.','.##.##.','.......'])}},
  /* ---------- 选一种动物 ---------- */
  pick(sex){sex=sex===undefined?this.sx||0:sex;this.sx=sex;const w=S.w,c=SP.map((_,s)=>w.animals.filter(a=>a.sp===s&&a.sex===sex&&a.age>=a.mature&&a.age<a.life*.6&&a.sick<=0&&!a.trap).length);
    Home.open(`<h2>你想变成谁？</h2><div class="row two2"><button class="btn${sex?'':' on'}" data-x="0">雌性，能生下幼崽</button><button class="btn${sex?' on':''}" data-x="1">雄性</button></div><div class="cards">${BEAST.map(b=>`<button class="btn card" data-b="${b.sp}" ${c[b.sp]?'':'disabled'}><canvas data-sp="${b.sp}" width="40" height="34"></canvas><span><b>${b.n}　<small style="display:inline">${b.lv}</small></b><small>${c[b.sp]?b.t:'现在没有合适的成年个体'}</small><small>吃${b.food}</small></span></button>`).join('')}</div><p class="mute">你会接管森林里一只真实的动物，带着它自己的基因。它会饿、会渴、会累，也会老。死后可以接着当它的孩子。</p>`,el=>{
      el.querySelectorAll('[data-sp]').forEach(k=>{const s=+k.dataset.sp;k.getContext('2d').drawImage(paintAnimal({sp:s,q:s===3?2:1,c:coat(s,.4,.48),horn:sex&&s<3?2:0,juv:0,view:0,pose:0,f:4}).canvas(),0,s===5?2:0)});
      el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>this.pick(+b.dataset.x));
      el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const L=w.animals.filter(a=>a.sp===+b.dataset.b&&a.sex===sex&&a.age>=a.mature&&a.age<a.life*.6&&a.sick<=0&&!a.trap);const v=a=>a.E/a.EM+a.hp/a.hpM-a.th-a.age/a.life-(a.preg>0?.5:0)-(a.cd>0?.6:0);const a=L.sort((p,q)=>v(q)-v(p))[0];Home.close();if(a)this.start(a.id)})})},
  start(id,heir){const w=S.w,a=w.byId.get(id);if(!a)return toast('它已经不在了');if(Rg.on())Rg.toggle(false);if(S.tool)setTool('');const c=heir&&w.soul?w.soul.chain.concat(id):[id];w.soul={id,vx:0,vy:0,run:0,want:'',msg:'',callT:-1,mt:0,chain:c};a.hid=0;a.turn=0;w.keep.add(id);S.follow=false;S.watch=0;View.sel=0;this.st0={k:a.kids,h:a.kills};this.goal=null;this.dead=0;
    View.goal.z=Math.max(View.goal.z,a.sp===5?2.2:View.w<600?2.8:3.3);if(!heir||S.speed>2||S.speed<1)setSpeed(2);S.run=true;sync();if(innerWidth<860&&S.tab)openTab('');$('#hint').hidden=true;this.show(true);const k=this.kind(a);
    toast(heir?`你现在是第 ${c.length} 任，${this.nm(id)}`:`你变成了${k.n}。${k.tip}`);if(!heir)setTimeout(()=>this.on&&toast('身边的标记：红是危险，黄是食物，蓝是水，粉是伴侣'),2600)},
  show(v){this.on=v;$('#bpad').hidden=!v;$('#joy').hidden=!v&&!Rg.on();$('#bhud').hidden=!v;$('#stage').classList.toggle('walk',v||Rg.on());$('#stage').classList.toggle('beast',v);$('#walk').hidden=v;if(v){this.tickUI(true)}else Story.hud()},
  leave(){const w=S.w;if(w)w.soul=null;this.show(false);setSpeed(1);toast('你回到了天上，它会继续自己的生活')},
  /* 换世界、读档时接上 */
  resume(){this.goal=null;this.dead=0;const w=S.w;if(w.soul&&w.byId.has(w.soul.id)){const a=w.byId.get(w.soul.id);this.st0={k:a.kids,h:a.kills};w.keep.add(a.id);this.show(true)}else{w.soul=null;if(this.on)this.show(false)}},
  /* ---------- 操作 ---------- */
  act(k){const s=this.s,a=this.me(),w=S.w;if(!s||!a)return;const say=t=>{toast(t);Snd.play('no')};this.goal=null;
    if(k==='leave')return this.leave();if(k==='run'){this.sprint=!this.sprint;this.labels();return}
    if(k==='eat'){if(a.E>=a.EM*.97)return say('已经很饱了');s.want='eat'}
    else if(k==='drink'){if(a.sp>4)return say(a.sp===5?'苍鹰从猎物里就能得到水分':'水獭整天泡在水里，不会渴');if(a.th<.04)return say('还不渴');s.want='drink'}
    else if(k==='skill'){if(this.hunter(a)){const t=this.prey(a);if(!t)return say(a.sp===5?'下面还没看到野兔，再飞一圈':'附近没有能扑的猎物，先靠近一些');if(a.st<.18||a.tired>0)return say('喘口气再扑');s.want='hunt';s.tid=t.id}else if(a.sp===3){s.want='hide'}else if(a.sp===6)s.want='rest';else{this.ear=performance.now()+6000;s.want='rest';toast('你竖起耳朵，听得更远了');this.scan(true)}}
    else if(k==='mate'){const e=this.mateMsg(a);if(e)return say(e);s.want='mate'}
    else if(k==='call'){s.callT=w.tick+TPD*.5;if(a.sp===1)Snd.on&&Snd.howl();else Snd.on&&Snd.tone(a.sp===3?1500:a.sp===4?120:a.sp===5?2600:520,0,.4,.09,'triangle');w.fxAdd('love',a.x,a.y-6,0);const n=w.animals.filter(b=>b!==a&&b.sp===a.sp&&Math.hypot(b.x-a.x,b.y-a.y)<340).length;toast(n?`${n} 只同伴听见了你的呼唤`:'没有同伴回应')}
    else if(k==='rest')s.want='rest';this.labels()},
  mateMsg(a){const w=S.w;return a.age<a.mature?'你还没长大':a.preg>0?'你已经怀孕了':a.cd>0?`身体还在恢复，要再等 ${(a.cd/TPD).toFixed(1)} 天`:a.E<a.EM*.45?'太饿了，先吃饱再找伴侣':!this.mates(a).length?'附近没有合适的伴侣，走远些找找，或者呼唤同伴':''},
  mates(a){const w=S.w;return w.animals.filter(b=>b!==a&&!b.dead&&w.fitMate(a,b)).sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y))},
  prey(a,x,y){const w=S.w,R=a.sp===5?w.sight(a)*.85:a.sp===1?92:60;let b=null,bd=1e9;for(const o of w.animals){if(o===a||!w.canHunt(a,o))continue;const d=Math.hypot(o.x-a.x,o.y-a.y);if(d>R)continue;const v=x===undefined?d*(o.sp===3||o.age<o.mature*.5?.75:1):Math.hypot(o.x-x,o.y-6-y);if(v<bd){bd=v;b=o}}return b},
  tap(x,y){const a=this.me(),s=this.s;if(!a)return;if(this.hunter(a)){const t=this.prey(a,x,y);if(t&&Math.hypot(t.x-x,t.y-6-y)<16){if(a.st<.18||a.tired>0)return toast('喘口气再扑');s.want='hunt';s.tid=t.id;return}}s.want='';this.goal=[clamp(x,8,PW-8),clamp(y,10,PH-8)]},
  frame(dt,al){if(!this.on)return;const s=this.s,a=this.me();if(!s)return;if(!a){this.over_();return}let x=0,y=0;const K=Rg.keys;if(Rg.joy){x=Rg.joy.x;y=Rg.joy.y}else{x=(K.d||0)-(K.a||0);y=(K.s||0)-(K.w||0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}}
    if(Math.hypot(x,y)>.15)this.goal=null;else if(this.goal){const q=Path.next(S.w,this.goal,a.x,a.y,a),dx=q[0]-a.x,dy=q[1]-a.y,d=Math.hypot(dx,dy)||1;if(Math.hypot(this.goal[0]-a.x,this.goal[1]-a.y)<7)this.goal=null;else{x=dx/d*.9;y=dy/d*.9}}
    if(Home.isOpen){x=y=0}s.vx=x;s.vy=y;s.run=this.sprint||K.shift?1:0;if(this.sprint&&a.st<.06){this.sprint=false;this.labels()}
    View.goal.x=a.px+(a.x-a.px)*al;View.goal.y=a.py+(a.y-a.py)*al-6-(a._z||0)*.7;View.clampCam();
    if(s.msg){toast(s.msg);s.msg=''}},
  /* ---------- 感知：只标出它自己能察觉的东西 ---------- */
  scan(now){const t=performance.now();if(!now&&t-this.nt<350)return;this.nt=t;const w=S.w,a=this.me();if(!a)return;const V=w.sight(a)*(this.ear>t?2.4:1.15),N=this.near={},best=(k,o,x,y,z)=>{const d=Math.hypot(x-a.x,y-a.y);if(!N[k]||d<N[k].d)N[k]={d,x,y,z:z||0,id:o}};
    for(const b of w.animals){if(b===a||b.dead||b.hid>0)continue;const d=Math.hypot(b.x-a.x,b.y-a.y);if(d<V&&w.canHunt(b,a)&&!(b.sp===4&&b.act===A.HIB))best('danger',b.id,b.x,b.y,b.sp===5?b.alt*40:0);if(this.hunter(a)&&a.sp!==4&&d<V&&w.canHunt(a,b)&&(a.sp!==5||d<V*(1-.8*w.camo(b))))best('food',b.id,b.x,b.y)}
    const p=w.poacher;if(p&&Math.hypot(p.x-a.x,p.y-a.y)<V)best('danger',0,p.x,p.y);
    if(a.sp!==5&&a.sp!==6)for(const c of w.corpses)if((a.sp===1||a.sp===4)&&c.m>3&&Math.hypot(c.x-a.x,c.y-a.y)<V*1.4)best('food',0,c.x,c.y);
    if(a.sp<5&&a.sp!==1){let q=null,qs=0;const r=Math.ceil(V/64);for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const X=(a.x>>6)+u,Y=(a.y>>6)+v;if(X<0||Y<0||X>=w.CW||Y>=w.CH)continue;for(const p of w.pcell[Y*w.CW+X]){if(p.bio<14)continue;const d=Math.hypot(p.x-a.x,p.y-a.y);if(d>V)continue;const z=Math.min(p.bio,50)/(d+22);if(z>qs){qs=z;q=p}}}if(q)best('food',0,q.x,q.y)}
    if(a.sp===6){let q=-1,qs=1.4;for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){const X=(a.x>>6)+u,Y=(a.y>>6)+v;if(X<0||Y<0||X>=w.CW||Y>=w.CH)continue;const f=w.fish[Y*w.CW+X]-Math.hypot(u,v)*1.6;if(f>qs){qs=f;q=Y*w.CW+X}}if(q>=0){let g=null;for(let k=0;k<64&&!g;k++){const x=q%w.CW*8+(k*5%8),y=(q/w.CW|0)*8+(k*3+(k>>3))%8;if(x<W&&y<H&&w.isWet(y*W+x))g=[x*T+4,y*T+4]}if(g)best('food',0,g[0],g[1])}}
    if(a.sp<5&&a.th>.25){const i=w.wn[(a.y/T|0)*W+(a.x/T|0)];if(i>=0)best('water',0,i%W*T+4,(i/W|0)*T+4)}
    if(a.age>=a.mature&&a.cd<=0&&a.preg<=0){const m=this.mates(a)[0];if(m&&Math.hypot(m.x-a.x,m.y-a.y)<V*2.6)best('mate',m.id,m.x,m.y)}
    if((a.sp===3||a.sp===5)&&(N.danger||a.sp===5&&w.env.night>.4))best('home',0,a.hx,a.hy)},
  over(x,w,t){if(!this.on||w!==S.w)return;const a=this.me();if(!a||a._x==null)return;const z=a._z||0,X=a._x,Y=a._y-z;x.globalAlpha=1;const by=Y-18-a.s*12+Math.sin(t*4)*1.2;x.fillStyle='#10201b';x.fillRect(X-4,by-1,8,3);x.fillRect(X-3,by+2,6,2);x.fillRect(X-1.5,by+4,3,2);x.fillStyle='#f4d35e';x.fillRect(X-3,by,6,1.4);x.fillRect(X-2,by+1.4,4,1.4);x.fillRect(X-.8,by+2.8,1.6,1.4);
    for(const k of['home','water','food','mate','danger']){const q=this.near[k];if(!q)continue;let tx=q.x,ty=q.y;if(q.id){const o=w.byId.get(q.id);if(!o)continue;tx=o._x??o.x;ty=(o._y??o.y)-(o._z||0)}const dx=tx-X,dy=ty-(Y),d=Math.hypot(dx,dy),R=Math.min(View.w,View.h*.8)/View.cam.z*.36,im=this.ic[k],pu=k==='danger'?1+Math.sin(t*9)*.12:1;let px,py;if(d<R){px=tx;py=ty-(q.id?20:12)-Math.abs(Math.sin(t*3))*1.5}else{px=X+dx/d*R;py=Y+dy/d*R*.9;x.fillStyle={danger:'#f05042',food:'#f6c446',water:'#56b0e2',mate:'#f478a0',home:'#deba82'}[k];x.save();x.translate(X+dx/d*(R+8),Y+dy/d*(R*.9+8));x.rotate(Math.atan2(dy,dx));x.beginPath();x.moveTo(3,0);x.lineTo(-2,-3);x.lineTo(-2,3);x.fill();x.restore()}
      x.drawImage(im,px-5.5*pu,py-5.5*pu,11*pu,11*pu)}},
  /* ---------- 状态条与按钮 ---------- */
  aim(a){const w=S.w,N=this.near,hun=1-a.E/a.EM;if(a.trap>0)return['被兽夹夹住了',(a.trap/TPD).toFixed(1)+' 天后挣脱'];if(N.danger&&a.sp!==4)return['危险就在附近',a.sp===3?'快回洞':a.sp===6?'躲进水里':'往反方向跑'];if(a.hp<a.hpM*.35)return['伤得很重','吃饱喝足慢慢养'];if(a.th>.6)return['口渴了','跟着蓝色标记找水'];if(hun>.62)return['肚子饿了','跟着黄色标记找吃的'];
    if(a.age<a.mature)return['正在长大',`还要 ${((a.mature-a.age)/TPD).toFixed(1)} 天成年`];if(a.preg>0)return['怀孕了，多吃一点',`${(a.preg/TPD).toFixed(1)} 天后生产`];if(a.age>a.life*.82)return['你老了',a.kids?'孩子们会记得你':'趁还来得及，留下后代'];if(a.cd<=0)return['可以找伴侣了',a.E<a.EM*.45?'先吃饱':N.mate?'跟着粉色标记':'走远些找找'];return[a.kids?`你有 ${a.kids} 个孩子`:'活下去',`恢复还要 ${(a.cd/TPD).toFixed(1)} 天`]},
  labels(){const a=this.me();if(!a)return;const w=S.w,N=this.near,L={eat:'吃',drink:'喝水',skill:this.hunter(a)?(a.sp===5?'俯冲':'扑击'):a.sp===3?'回洞':a.sp===6?'漂着':'竖耳听',run:this.sprint?'停下冲刺':'冲刺',mate:'求偶',call:a.sp===1?'嚎叫':'呼唤',rest:'休息',leave:'离开'},s=this.s,D={eat:a.E>=a.EM*.97,drink:a.sp>4||a.th<.04,skill:this.hunter(a)&&!this.prey(a),mate:!!this.mateMsg(a)};
    $('#bpad').querySelectorAll('[data-q]').forEach(b=>{const k=b.dataset.q,sp=b.lastChild;if(sp.textContent!==L[k])sp.textContent=L[k];b.classList.toggle('dim',!!D[k]);b.classList.toggle('hot',k==='run'&&!!this.sprint||k==='skill'&&this.hunter(a)&&!D.skill||s.want===({eat:'eat',drink:'drink',mate:'mate',rest:'rest'}[k]||'-'))})},
  tickUI(f){if(!this.on)return;const a=this.me();if(!a)return;this.scan(f);const w=S.w,h=$('#bhud'),g=this.aim(a),n=w.soul.chain.length,bar=(k,v,c)=>`<div><span>${k}</span><i><u style="width:${clamp(v,0,1)*100}%;background:${v<.25?'#ef5a48':c}"></u></i></div>`;
    h.innerHTML=`${bar('生命',a.hp/a.hpM,'#5fb06a')}${bar('饱食',a.E/a.EM,'#d9a441')}${a.sp>4?'':bar('水分',1-a.th,'#4aa3c4')}${bar('体力',a.st,'#b9c7bd')}<small>${(a.age/TPD).toFixed(0)} / ${(a.life/TPD).toFixed(0)} 天${n>1?'，第 '+n+' 任':''}</small>`;
    const el=$('#goal'),q=`<b>${g[0]}</b><span>${g[1]}</span>`;el.hidden=false;if(el.dataset.h!==q){el.dataset.h=q;el.innerHTML=q}el.classList.toggle('red',g[0]==='危险就在附近');this.labels();
    const hp=a.hp/a.hpM;if(this.hp0&&this.hp0.i===a.id&&hp<this.hp0.v-.05){Opt.buzz(120);View.flash=0;const e=$('#bhud');e.classList.remove('hurt');void e.offsetWidth;e.classList.add('hurt')}this.hp0={i:a.id,v:hp};const s=this.stat(),z=this.st0;if(a.kids>z.k){s.kids+=a.kids-z.k;toast(`${a.sex?'你的伴侣生下了':'你生下了'} ${a.kids-z.k} 个幼崽`);Snd.play('done');z.k=a.kids}if(a.kills>z.h){s.hunts+=a.kills-z.h;z.h=a.kills;Snd.play('done')}},
  /* ---------- 死后：把血脉交给谁 ---------- */
  diff(r,q){const L=[];for(let k=0;k<NG;k++){const d=((q.g[k*2]+q.g[k*2+1])-(r.g[k*2]+r.g[k*2+1]))/5.1;L.push([k,d])}return L.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,2).filter(q=>Math.abs(q[1])>=3).map(([k,d])=>`${GENES[k]} ${d>0?'+':'−'}${Math.abs(d).toFixed(0)}`).join('，')||'和你几乎一样'},
  heirs(r){const w=S.w,al=i=>w.byId.has(i),K=r.kids.filter(al).map(i=>[i,'你的孩子']);if(K.length<4)for(const i of living(r.id,12))if(!K.some(q=>q[0]===i))K.push([i,'你的后代']);if(!K.length){const m=w.records.get(r.ma),p=w.records.get(r.pa);for(const q of[m,p])if(q)for(const i of q.kids)if(i!==r.id&&al(i)&&!K.some(z=>z[0]===i))K.push([i,'你的手足'])}return K.slice(0,5)},
  over_(){if(this.dead)return;this.dead=1;const w=S.w,s=w.soul,r=w.records.get(s.id);this.sprint=false;Snd.play('hit');const K=r?this.heirs(r):[],n=s.chain.length,all=this.stat();all.best=Math.max(all.best,n);const old=r&&r.c===3;
    const total=s.chain.reduce((q,i)=>{const z=w.records.get(i);return q+(z&&z.d>=0?z.d-Math.max(0,z.b):0)},0);
    Home.open(`<h2>${old?'你安详地老去了':'你死了'}</h2><p>${r?`死因是${CAUSE[r.c]}。${this.nm(r.id)} 活了 ${ageD(r.d-r.b)} 天，留下 ${r.kids.length} 个孩子${r.k?`，捕到过 ${r.k} 只猎物`:''}。`:''}</p>${n>1?`<p class="mute">这条血脉由你走过了 ${n} 任，一共 ${ageD(total)} 天。</p>`:''}${K.length?`<h3>${K[0][1]==='你的手足'?'你没有活着的后代，但手足还在':'接下来，你想成为谁？'}</h3><div class="cards">${K.map(([i,t])=>{const q=w.records.get(i),b=w.byId.get(i);return`<button class="btn card" data-h="${i}"><canvas data-an="${i}" width="40" height="34"></canvas><span><b>${esc(this.nm(i))} ${q.sex?'雄':'雌'}</b><small>${t}，第 ${q.gen} 代，${b.age<b.mature?'还没长大':'已成年'}</small><small>和你相比：${this.diff(r,q)}</small></span></button>`}).join('')}</div>`:'<h3>你的血脉到这里断了</h3><p>没有留下来，也是自然选择的一部分。再试一次，也许会不一样。</p>'}<div class="row"><button class="btn" id="hn2">换一种动物</button></div>`,el=>{
      $('#hx').textContent='回到天上';$('#hx').onclick=()=>{Home.close();this.leave()};$('#hn2').onclick=()=>{Home.close();w.soul=null;this.show(false);this.pick()};
      el.querySelectorAll('[data-an]').forEach(c=>{const b=w.byId.get(+c.dataset.an);if(!b)return;const s=animalSprite(b,0,0,4);c.getContext('2d').drawImage(s.c,s.x,s.y,CELL_W,CELL_H,0,0,40,34)});
      el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const i=+b.dataset.h;Home.close();all.heirs++;this.start(i,true)})})}
};

/* ============================================================
   引导与手感：指路箭头、目标高亮、点地寻路、设置、玩法说明
   ============================================================ */
/* 点地面走路：直线走得通就直走，走不通就绕路。格子地图上做广度优先搜索，再把路线拉直 */
const Path={
  pass(w,a){const sp=a?a.sp:-1;return i=>{if(sp===5)return true;const b=w.biome[i];if(sp>=0&&w.build[i]===1)return false;return sp===6||b!==B.DEEP||w.env.frozen||w.dry[i]>0||w.build[i]===2}},
  clear(ok,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/3));for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(!ok((y/T|0)*W+(x/T|0)))return false}return true},
  find(w,x0,y0,x1,y1,ok){const s=clamp(y0/T|0,0,H-1)*W+clamp(x0/T|0,0,W-1),e=clamp(y1/T|0,0,H-1)*W+clamp(x1/T|0,0,W-1),from=this.f||(this.f=new Int32Array(W*H)),q=this.q||(this.q=new Int32Array(W*H));from.fill(-1);from[s]=s;let h=0,n=0,best=s,bd=1e9;q[n++]=s;const ex=e%W,ey=e/W|0;
    while(h<n){const c=q[h++],x=c%W,y=c/W|0,d=Math.hypot(x-ex,y-ey);if(d<bd){bd=d;best=c;if(c===e)break}for(let k=0;k<8;k++){const u=[1,-1,0,0,1,1,-1,-1][k],v=[0,0,1,-1,1,-1,1,-1][k],X=x+u,Y=y+v;if(X<1||Y<2||X>=W-1||Y>=H-1)continue;const j=Y*W+X;if(from[j]>=0||!ok(j))continue;if(k>3&&(!ok(y*W+X)||!ok(Y*W+x)))continue;from[j]=c;q[n++]=j}}
    const L=[];for(let c=best;c!==s;c=from[c])L.push([c%W*T+4,(c/W|0)*T+4]);L.reverse();return{L,far:bd>2}},
  /* 返回此刻该朝哪走。goal 是 [x,y]，路线缓存在它身上 */
  next(w,goal,x,y,a){const ok=this.pass(w,a);if(!goal.r){if(this.clear(ok,x,y,goal[0],goal[1]))goal.r=[];else{const p=this.find(w,x,y,goal[0],goal[1],ok);goal.r=p.L;if(p.far){const z=p.L[p.L.length-1];if(z){goal[0]=z[0];goal[1]=z[1]}else{goal[0]=x;goal[1]=y}toast('那边过不去，先走到最近的地方')}}}
    const r=goal.r;while(r.length&&Math.hypot(r[0][0]-x,r[0][1]-y)<6)r.shift();for(let k=Math.min(r.length-1,14);k>0;k--)if(this.clear(ok,x,y,r[k][0],r[k][1])){r.splice(0,k);break}return r.length?r[0]:goal}};

const Guide={t:0,to:null,hi:null,
  /* 主线现在该去哪：人物、兽夹、鹰巢、树、菜地……都是真实位置 */
  target(){const w=S.w,g=w.ranger,s=Story.s(),c=Story.cur(),f=Story.fest(w),npc=k=>{const h=Story.here().find(q=>q.k===k);return h?{x:h.x,y:h.y,n:NPC[k].n}:{x:g.cx,y:g.cy+10,n:'营地，天亮后再来'}},near=(L,n)=>{let b=null,bd=1e9;for(const q of L){const d=Math.hypot(q.x-g.x,q.y-g.y);if(d<bd){bd=d;b=q}}return b&&{x:b.x,y:b.y,n}};
    if(f&&f.eve&&!s.fest[f.id])return npc('po');if(!c)return null;if(!s.on)return npc(c.who);const p=Story.prog();if(p[0]>=p[1])return npc(c.who);
    if(s.i===2)return near(this.trees(),'树枝');if(s.i===0&&g.seeds<1)return near(w.plants.filter(q=>q.ty===1&&q.bio>14),'浆果丛');
    if(s.i===5)return near(w.traps.map(q=>({x:q[0],y:q[1]})),'兽夹');if(s.i===6&&w.poacher)return{x:w.poacher.x,y:w.poacher.y,n:'偷猎者'};
    if(s.i===10){const L=[5,6].filter(k=>!(g.snap&&g.snap[k]));return near(w.animals.filter(a=>L.includes(a.sp)),L.length===1?SP[L[0]]:'苍鹰或水獭')}
    if(s.i===11)return near(w.hawks.filter(a=>!a.dead&&a.age>=a.mature&&(Rg.treeCd.get(-(a.hx*4096+a.hy))||-1e9)<w.tick).map(a=>({x:a.hx,y:a.hy})),'鹰巢');
    if((s.i===13||s.i===14)&&w.soil)return near(Home.blocks(900).map(b=>({x:b.i%W*T+8,y:(b.i/W|0)*T+4})),'菜地');if(s.i===16||s.i===17&&!w.ranch)return near(w.animals.filter(a=>a.trust>=4&&a.own!==2),'信任你的动物');if(s.i>16&&s.i<20&&w.ranch)return{x:w.ranch.x,y:w.ranch.y+8,n:'牧场'};return null},
  trees(){const w=S.w,g=w.ranger,L=[],r=26,y0=clamp((g.y>>3)-r,0,H-1),y1=clamp((g.y>>3)+r,0,H-1);for(let y=y0;y<=y1;y++)for(const s of Scenery.rows[y])if(s.t!=='m'&&s.t!=='r'&&(Rg.treeCd.get(s.x*4096+s.y)||-1e9)<w.tick&&!(Math.abs(s.x-g.cx)<66&&s.y>g.cy-26&&s.y<g.cy+62))L.push(s);return L},
  /* 那个会变的按钮，此刻会作用到哪里 */
  spot(q){const w=S.w,g=w.ranger;if(!q)return null;if(q.p)return[q.p.x,q.p.y,10];if(q.s)return[q.s.x+4,q.s.y,16];if(q.a)return[q.a.x,q.a.y,16];if(q.k==='trap')return[q.q[0],q.q[1],9];if(q.k==='talk'){const n=Story.here().find(z=>z.k===q.who);return n&&[n.x,n.y,14]}if(q.k==='door')return[g.cx,g.cy+2,10];if(q.k==='ranch')return[w.ranch.x,w.ranch.y-4,16];if(q.k==='feather'){const k=-q.key;return[Math.floor(k/4096),k%4096,14]}
    if(q.k==='harvest'||q.k==='water'||q.k==='sow'){const L=Home.blocks(26),b=q.k==='sow'?q.b:L.find(z=>q.k==='harvest'?Home.ripe(z.p):Home.dry(z.p));return b&&[b.i%W*T+8,(b.i/W|0)*T+6,10]}if(q.k==='cook'){const c=w.camps.find(z=>Math.hypot(z.x-g.x,z.y-g.y)<27);return c&&[c.x,c.y,11]}return null},
  scan(n){if(!Rg.on())return;this.hi=n&&n.pick?this.spot(n.pick):null;const t=performance.now();if(t-this.t<700)return;this.t=t;this.to=set.guide?this.target():null},
  over(x,w,t){if(!Rg.on()||w!==S.w||Story.q||Home.isOpen||S.sleep)return;const g=w.ranger,Z=View.cam.z;
    if(this.hi){const[X,Y,r]=this.hi,k=r*.62+Math.sin(t*5)*.8,h=r*.9;x.fillStyle='#fff3b0';for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const px=X+a*k,py=Y-h*.55+b*h*.62;x.fillRect(a<0?px:px-3,py-.6,3.6,1.2);x.fillRect(px-.6,b<0?py:py-3,1.2,3.6)}}
    const q=this.to;if(!q)return;const dx=q.x-g.x,dy=q.y-g.y+8,d=Math.hypot(dx,dy);if(d<54)return;const R=Math.min(View.w,View.h*.8)/Z*.33,a=Math.atan2(dy,dx),r=Math.min(R,d-26)+Math.sin(t*4)*1.5,X=g.x+Math.cos(a)*r,Y=g.y-8+Math.sin(a)*r*.86;
    x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#10201b';x.beginPath();x.moveTo(8,0);x.lineTo(-5,-6.4);x.lineTo(-2.4,0);x.lineTo(-5,6.4);x.fill();x.fillStyle='#f4d35e';x.beginPath();x.moveTo(6,0);x.lineTo(-3.4,-4.4);x.lineTo(-1.2,0);x.lineTo(-3.4,4.4);x.fill();x.restore();
    const fs=clamp(13/Z,2.5,9);x.font=`600 ${fs}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=fs*.3;x.strokeStyle='#10201b';const s=q.n+(q.n.length<8?' '+Math.round(d/T)+' 步':''),ty=Y+(Math.sin(a)>.3?-fs*1.1-3:fs*1.1+3);x.strokeText(s,X,ty);x.fillStyle='#fff6d8';x.fillText(s,X,ty)},
  /* 点了哪里就在哪里留个记号 */
  mark(x,w,t){const q=Rg.on()?Rg.goal:Beast.on?Beast.goal:null;if(!q)return;const k=(t*1.6)%1;x.globalAlpha=1-k*.8;x.strokeStyle='#fff6d8';x.lineWidth=1.2;x.beginPath();x.ellipse(q[0],q[1],3+k*6,1.6+k*3,0,0,7);x.stroke();x.globalAlpha=1}
};

/* ---------- 设置：存在这台设备上，对所有世界生效 ---------- */
const set={vol:.55,q:'auto',calm:0,guide:1,tips:1,buzz:1};
const Opt={
  load(){try{Object.assign(set,JSON.parse(store.get('set')||'{}'))}catch(e){}this.apply()},
  apply(){if(Snd.c&&Snd.on)Snd.m.gain.setTargetAtTime(set.vol,Snd.c.currentTime,.1);View.calm=!!set.calm||matchMedia('(prefers-reduced-motion:reduce)').matches;View.qMax=set.q==='low'?.32:1;if(set.q==='high')View.q=1;else if(set.q==='low')View.q=.3},
  save(){store.set('set',JSON.stringify(set));this.apply()},
  buzz(ms){if(set.buzz)try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}},
  html(){const tg=(k,n,d)=>`<div class="opt"><span>${n}<small class="mute">${d}</small></span><button class="btn${set[k]?' on':''}" data-t="${k}" aria-pressed="${!!set[k]}">${set[k]?'开':'关'}</button></div>`;
    return`<h2 style="margin-top:22px">设置</h2><div class="opt"><label for="ovol">音量<small class="mute">先点地图旁的喇叭打开声音</small></label><input type="range" id="ovol" min="0" max="1" step=".05" value="${set.vol}"></div>
    <div class="opt"><span>画质<small class="mute">自动会按手机快慢调整</small></span><div class="seg">${[['auto','自动'],['high','清晰'],['low','省电']].map(([k,n])=>`<button class="btn${set.q===k?' on':''}" data-oq="${k}" aria-pressed="${set.q===k}">${n}</button>`).join('')}</div></div>
    ${tg('guide','主线指路箭头','当守林人时，指向下一个目标')}${tg('tips','消息提示','关掉后只提示和你有关的事')}${tg('buzz','震动','鱼上钩、受伤时震一下，部分手机支持')}${tg('calm','减少动态效果','少一些飘落、闪光和飞鸟')}
    <h2 style="margin-top:22px">怎么玩</h2>${[['当守林人',['左下摇杆走路，也可以点地面，会自己绕路','右下第一个按钮会随身边的东西变：采集、交谈、浇水、进屋，会作用到被框住的那个','跟着黄色箭头走就能推进主线','围栏、开垦、稻草人在“建造”里']],['变成动物',['跟着标记走：红是危险，黄是食物，蓝是水，粉是伴侣','猎手轻推摇杆会压低身子，更不容易被发现','死后可以接着当自己的孩子']],['伙伴与牧场',['一次次投喂或救治，动物有四颗心后点它，就能结伴，最多三只','每种动物有自己的本事，比如狼能护卫，兔子能听见危险','立一块牧场木牌，住进来的动物只和你选的对象配对，一代代挑下去']],['当造物主',['在“上帝”里选工具，直接在地图上画；双指缩放','画错了按“撤销”']],['看进化',['“数据”里的进化长廊，能看到一代代长相的变化','“实验”里有十二种开局，比如没有天敌、两座孤岛','想快点看结果，用 10× 或 50×']]].map(([t,L],i)=>`<details${i?'':' open'}><summary>${t}</summary><ul>${L.map(l=>`<li>${l}</li>`).join('')}</ul></details>`).join('')}
    <p class="mute" style="font-size:14px;margin-top:12px">电脑快捷键：WASD 走动，E 采集或吃，空格暂停，1 到 5 调速度，加减号缩放。</p>`},
  bind(el){$('#ovol').oninput=e=>{set.vol=+e.target.value;this.save()};el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;set[k]=set[k]?0:1;this.save();b.classList.toggle('on',!!set[k]);b.setAttribute('aria-pressed',!!set[k]);b.textContent=set[k]?'开':'关';if(k==='guide')Guide.t=0});
    el.querySelectorAll('[data-oq]').forEach(b=>b.onclick=()=>{set.q=b.dataset.oq;this.save();el.querySelectorAll('[data-oq]').forEach(c=>{const o=c===b;c.classList.toggle('on',o);c.setAttribute('aria-pressed',o)})})}
};

/* ============================================================
   伙伴与牧场：结伴同行、住进牧场、配对育种、委托、放归
   动物的基因、怀孕、死亡全部由 sim.js 决定，这里只负责操作和展示
   ============================================================ */
const PERK={
  0:['找吃的','会指出附近的浆果丛和草药'],1:['护卫','野狼和野熊不敢靠近，还能闻出兽夹'],2:['找吃的','会指出附近的浆果丛和草药'],
  3:['听风声','会指出附近的狼、熊和偷猎者'],4:['护卫','野狼和野熊不敢靠近，拾树枝每次多得 2 根'],
  5:['看得远','会指出远处稀有毛色的动物'],6:['赶鱼','鱼更快上钩，还会指出鱼多的水面']};
const ORDER_K=[[G.SPEED,1,'跑得快'],[G.SIZE,1,'个头大'],[G.SIZE,-1,'个头小'],[G.VIS,1,'看得远'],[G.CAU,1,'警觉'],[G.SHADE,1,'毛色浅'],[G.SHADE,-1,'毛色深'],[G.IMM,1,'不容易生病'],[G.LIFE,1,'长寿']];
const pct=(a,k)=>Math.round((a.g[k*2]+a.g[k*2+1])/5.1);
const Ranch={tr:[],w:null,go:new Map(),near:{},nt:0,
  init(){const P=new Px(34,30),a=[150,104,64],b=[112,74,46],c=[190,142,92];P.r(8,12,3,17,b);P.r(23,12,3,17,b);P.r(4,6,26,12,a);P.r(4,6,26,2,c);P.r(4,16,26,2,b);P.e(17,13,4,2.6,[246,236,208],{flat:1});for(const[x,y]of[[12,10],[15,8],[19,8],[22,10]])P.r(x,y,2,2,[246,236,208]);this.sign=P.outline(.34).canvas();
    const t=(f)=>{const Q=new Px(24,14);Q.r(2,5,20,7,[122,82,52]);Q.r(2,5,20,1,[176,128,82]);Q.r(4,6,16,3,f);Q.r(4,12,2,2,[84,56,36]);Q.r(18,12,2,2,[84,56,36]);return Q.outline(.3).canvas()};this.trough=[t([96,168,206]),t([92,68,50]),t([222,186,96])]},
  g(){return S.w&&S.w.ranger},
  fix(g){for(const k of['pal','bred','order','freed'])if(g.st[k]===undefined)g.st[k]=0;return g},
  mine(){return S.w.animals.filter(a=>a.own)},pals(){return S.w.animals.filter(a=>a.own===2)},
  can:a=>a.own||a.trust>=4,
  perk(sp){return Rg.on()&&this.lead&&this.lead.some(a=>a.sp===sp&&!a.dead)},
  title:a=>S.w.title(a),
  /* ---------- 带着走：沿着守林人刚走过的路排成一队 ---------- */
  frame(dt){const w=S.w,g=this.g();if(this.w!==w){this.w=w;this.tr=[];this.go.clear();this.lead=[];this.near={}}if(!g||!Rg.on()||S.sleep||!w.herd){this.lead=[];return}
    const T0=this.tr,l=T0[0],d=l?Math.hypot(l[0]-g.x,l[1]-g.y):0,P=this.pals().filter(a=>a.trap<=0&&a.act===A.PAL);
    if(!l||d>70){if(l)for(const a of this.lead||[])if(!a.dead&&P.includes(a)){a.x=a.px=clamp(g.x-10,8,PW-8);a.y=a.py=g.y}this.tr=[[g.x,g.y]]}else if(d>3){T0.unshift([g.x,g.y]);if(T0.length>40)T0.pop()}
    this.lead=P;P.forEach((a,i)=>{const Q=this.tr,s=5*(i+1);let q=Q[Math.min(s,Q.length-1)],tx=q[0],ty=q[1];if(Q.length<=s){const D=Math.hypot(g.x-a.x,g.y-a.y);if(D<18+i*13){tx=a.x;ty=a.y}else{tx=g.x;ty=g.y}}
      let D=Math.hypot(tx-a.x,ty-a.y);const far=Math.hypot(g.x-a.x,g.y-a.y);
      if(D>70&&a.sp!==5){let r=this.go.get(a.id);const n=performance.now();if(!r||n-r.t>1500){r={t:n,L:Path.find(w,a.x,a.y,tx,ty,Path.pass(w,a)).L};this.go.set(a.id,r)}while(r.L.length&&Math.hypot(r.L[0][0]-a.x,r.L[0][1]-a.y)<7)r.L.shift();if(r.L.length){tx=r.L[0][0];ty=r.L[0][1];D=Math.max(8,Math.hypot(tx-a.x,ty-a.y))}}
      a.led=4;a.px=a.x;a.py=a.y;if(D<2.5||dt<=0){a.v=0;return}const m=Math.min(D,(far>60?112:D>12?92:58)*Math.min(dt,.05)),X=a.x+(tx-a.x)/D*m,Y=a.y+(ty-a.y)/D*m,i1=(Y/T|0)*W+(X/T|0);
      if(a.sp!==5&&a.sp!==6&&w.biome[i1]===B.DEEP&&!w.env.frozen&&!w.dry[i1]&&w.build[i1]!==2&&w.biome[(a.y/T|0)*W+(a.x/T|0)]!==B.DEEP){a.v=0;return}
      a.h=Math.atan2(Y-a.y,X-a.x);a.x=a.px=X;a.y=a.py=Y;a.v=far>60||D>12?1:.6;a.walk+=m*.8;a.E-=a.mvc*m*.5});
    this.scan()},
  /* 每种伙伴察觉到的东西，都是真实存在的目标 */
  scan(){const t=performance.now();if(t-this.nt<450)return;this.nt=t;const w=S.w,g=this.g(),N=this.near={},best=(k,x,y,id)=>{const d=Math.hypot(x-g.x,y-g.y);if(!N[k]||d<N[k].d)N[k]={d,x,y,id:id||0}};
    for(const a of this.lead){if(a.sp===0||a.sp===2)for(const c of this.cells(g,2))for(const p of w.pcell[c])if((p.ty===1||p.ty===2)&&p.bio>14&&Math.hypot(p.x-g.x,p.y-g.y)<150)best('food',p.x,p.y);
      if(a.sp===3){for(const b of w.animals)if((b.sp===1||b.sp===4)&&!b.own&&b.act!==A.HIB&&Math.hypot(b.x-g.x,b.y-g.y)<210)best('danger',b.x,b.y,b.id);if(w.poacher)best('danger',w.poacher.x,w.poacher.y)}
      if(a.sp===1)for(const q of w.traps)if(Math.hypot(q[0]-g.x,q[1]-g.y)<260)best('danger',q[0],q[1]);
      if(a.sp===5)for(const b of w.animals)if(b.rare&&!b.own&&Math.hypot(b.x-g.x,b.y-g.y)<560)best('mate',b.x,b.y,b.id);
      if(a.sp===6){let bs=3,bi=-1;for(const c of this.cells(g,3))if(w.fish[c]>bs){bs=w.fish[c];bi=c}if(bi>=0)for(let k=0;k<64;k++){const x=bi%w.CW*8+(k*5%8),y=(bi/w.CW|0)*8+(k*3+(k>>3))%8;if(x<W&&y<H&&w.isWet(y*W+x)){best('water',x*T+4,y*T+4);break}}}}},
  cells(g,r){const w=S.w,L=[];for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const X=(g.x>>6)+u,Y=(g.y>>6)+v;if(X>=0&&Y>=0&&X<w.CW&&Y<w.CH)L.push(Y*w.CW+X)}return L},
  over(x,w,t){if(!Rg.on()||w!==S.w||!w.herd)return;const g=w.ranger;
    for(const a of w.animals){if(!a.own||a._x==null||a.hid>0||w.names.has(a.id)&&a.own!==2)continue;const y=a._y-13-a.s*10-(a._z||0);x.fillStyle='#10201b';x.fillRect(a._x-2.5,y-.8,5,4.6);x.fillStyle=a.preg>0?'#f4a0bc':a.own===2?'#f4d35e':'#8fd0e8';x.fillRect(a._x-1.5,y+.2,3,2.6)}
    if(S.w!==w||Story.q||Home.isOpen)return;for(const k in this.near){const q=this.near[k];let X=q.x,Y=q.y;if(q.id){const b=w.byId.get(q.id);if(!b)continue;X=b.x;Y=b.y}const dx=X-g.x,dy=Y-g.y,d=Math.hypot(dx,dy);if(d<16)continue;const R=Math.min(View.w,View.h*.8)/View.cam.z*.27,im=Beast.ic[k];if(d<R+14)x.drawImage(im,X-5.5,Y-(q.id?26:16)-Math.abs(Math.sin(t*3))*1.5,11,11);else{x.globalAlpha=.9;x.drawImage(im,g.x+dx/d*R-5.5,g.y-8+dy/d*R*.86-5.5,11,11);x.globalAlpha=1}}},
  draw(put,w){const r=w.ranch;if(!r)return;put(r.x,r.y,x=>{x.globalAlpha=.24;x.drawImage(Flora.shadow.s,r.x-9,r.y-3,18,6);x.globalAlpha=1;x.drawImage(this.sign,r.x-17,r.y-28)});put(r.x+20,r.y+2,x=>x.drawImage(this.trough[0],r.x+8,r.y-10));put(r.x+20,r.y+13,x=>x.drawImage(this.trough[r.food+r.meat>1?2:1],r.x+8,r.y+1))},
  /* ---------- 靠近时那个会变的按钮 ---------- */
  find(r){const w=S.w,g=this.g(),q=w.ranch;if(q&&Math.hypot(q.x-g.x,q.y-g.y)<20&&(!r.pick||!['trap','whistle','free','talk'].includes(r.pick.k))){r.pick={k:'ranch',n:'牧场'};return}
    if(r.pick)return;let b=null,bd=24;for(const a of w.animals)if(a.trust>=4&&a.own!==2&&a.hid<=0){const d=Math.hypot(a.x-g.x,a.y-g.y);if(d<bd){bd=d;b=a}}if(b)r.pick={k:'pal',a:b,n:b.own?'看看它':'结伴'}},
  act(q){if(q.k==='ranch')this.open();else this.card(q.a.id)},
  tap(b){const g=this.g();if(!b||!this.can(b)||Math.hypot(b.x-g.x,b.y-g.y)>80)return false;this.card(b.id);return true},
  /* ---------- 画像与说明 ---------- */
  look(a){const k=lookOf(a);return paintAnimal({sp:a.sp,q:k.q,c:RARE[a.rare]||coat(a.sp,a.hue,a.shade),horn:k.horn,fang:k.horn&&a.sp===1,juv:k.juv,spot:k.l>4,view:0,pose:0,f:4,lg:k.lg,fl:k.fl,ear:k.ear}).canvas()},
  paintAll(el,M){el.querySelectorAll('[data-an]').forEach(c=>{const a=M?M[c.dataset.an]:S.w.byId.get(+c.dataset.an);if(!a)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const z=a.sp===3?1.75:a.sp>4?1.35:1;x.drawImage(this.look(a),20-20*z,33-31*z+(a.sp===5?2:0),40*z,34*z)})},
  wild(sp){const w=S.w,m=new Array(NG).fill(0);let n=0;for(const a of w.animals)if(a.sp===sp&&!a.own){n++;for(let k=0;k<NG;k++)m[k]+=(a.g[k*2]+a.g[k*2+1])/5.1}if(!n)return(w.founderMean[sp]||FOUND[sp]).map(v=>v*100);return m.map(v=>v/n)},
  best2(a,W0){const m=W0||this.wild(a.sp),L=[];for(let k=0;k<NG;k++)L.push([k,pct(a,k)-m[k]]);return L.sort((p,q)=>Math.abs(q[1])-Math.abs(p[1])).slice(0,2).map(([k,d])=>`${GENES[k]} ${d>=0?'+':'−'}${Math.abs(d).toFixed(0)}`).join('，')},
  state(a){const d=v=>(v/TPD).toFixed(1);return a.preg>0?`怀孕，${d(a.preg)} 天后生产`:a.wed?'正在相处':a.age<a.mature?`还小，${d(a.mature-a.age)} 天后成年`:a.cd>0?`休养，还要 ${d(a.cd)} 天`:a.E<a.EM*.42?'太饿，先喂饱':'可以配对'},
  row(a,W0,btn){return`<div class="card"><canvas data-an="${a.id}" width="40" height="34"></canvas><span><b>${esc(this.title(a))} ${a.sex?'雄':'雌'}${a.own===2?'　同行':''}</b><small>${this.state(a)}</small><small>${this.best2(a,W0)}</small></span><div class="two">${btn}</div></div>`},
  /* ---------- 一只动物的卡片 ---------- */
  card(id,msg){const w=S.w,g=this.fix(this.g()),a=w.byId.get(id);if(!a)return toast('它已经不在了');const m=this.wild(a.sp),q=w.ranch,nr=q&&Math.hypot(q.x-a.x,q.y-a.y)<170,P=PERK[a.sp];
    Home.open(`<div class="heroTop pt"><canvas data-an="${id}" width="40" height="34"></canvas><div><b style="font-size:18px">${esc(this.title(a))}</b><br><span class="mute">${SP[a.sp]}，${a.sex?'雄':'雌'}，第 ${a.gen} 代<br>${(a.age/TPD).toFixed(0)} / ${(a.life/TPD).toFixed(0)} 天<br>${this.state(a)}</span></div></div>${msg?`<p><b>${msg}</b></p>`:''}
      <div class="row nm"><input id="pn" maxlength="12" placeholder="给它取个名字" value="${esc(w.names.get(id)||'')}" aria-label="名字"><button class="btn" id="pnb">取名</button></div>
      <p><b>${P[0]}</b>　<span class="mute">同行时${P[1]}</span></p>
      <div class="row">${a.own===2?'':'<button class="btn on" data-o="pal">一起走</button>'}${a.own===1?'':q?`<button class="btn${a.own===2&&nr?' on':''}" data-o="stay" ${nr?'':'disabled'}>${nr?'住进牧场':'带到牧场才能留下'}</button>`:`<button class="btn" data-o="found">在这里立牧场木牌</button>`}${a.own?'<button class="btn" data-o="free">放归野外</button>':''}</div>
      <h3>基因　<span class="mute" style="font-weight:400">细线是野外平均</span></h3>${this.bars(a,m)}`,el=>{this.paintAll(el);
      $('#pnb').onclick=()=>{const v=$('#pn').value.trim();if(v)w.names.set(id,v);else w.names.delete(id);this.card(id,v?'从现在起它叫 '+esc(v):'')};
      el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>this.do(b.dataset.o,a))})},
  bars(a,m){return`<div class="gb">${GENES.map((n,k)=>`<div><span>${n}</span><i><u style="width:${pct(a,k)}%"></u><s style="left:${m[k].toFixed(0)}%"></s></i><b>${pct(a,k)}</b></div>`).join('')}</div>`},
  do(o,a){const w=S.w,g=this.g();
    if(o==='pal'){if(this.pals().length>=3)return this.card(a.id,'最多三只一起走，先把别的留在牧场或放归');this.join(a);Home.close();toast(this.title(a)+' 和你结伴了，'+PERK[a.sp][1])}
    else if(o==='found'){if(g.wood<4)return this.card(a.id,'立木牌要 4 根树枝，现在有 '+g.wood);const e=this.found();if(e)return this.card(a.id,e);this.settle(a);Home.close();toast('牧场立起来了，走到木牌旁可以管理')}
    else if(o==='stay'){this.settle(a);Home.close();toast(this.title(a)+' 住进了牧场')}
    else if(o==='free'){this.release(a);Home.close();toast(this.title(a)+' 回到了野外，它的后代会留在森林里')}},
  join(a){const w=S.w;w.herd=1;if(!a.own)this.fix(this.g()).st.pal++;a.own=2;a.wed=0;a.hid=0;a.trust=5;w.dia(a,9);w.fxAdd('love',a.x,a.y,0);Snd.play('love')},
  settle(a){const w=S.w,q=w.ranch;w.herd=1;if(!a.own)this.fix(this.g()).st.pal++;a.own=1;a.trust=5;a.rx=q.x;a.ry=q.y;Snd.play('done')},
  release(a){const w=S.w,b=a.wed&&w.byId.get(a.wed);if(b)b.wed=0;a.own=0;a.wed=0;a.trust=2;a.fr=Math.max(1,a.fr);a.hx=a.x;a.hy=a.y;this.fix(this.g()).st.freed++;w.fxAdd('love',a.x,a.y,0);Snd.play('done')},
  found(){const w=S.w,g=this.g(),x=Math.round(g.x)+(g.f<0?-14:14),y=Math.round(g.y)+2,i=(y/T|0)*W+(x/T|0);if(x<30||y<34||x>PW-40||y>PH-20||w.biome[i]<2||w.biome[i]===B.MOUNT)return'这里立不住，换一块平地';const o=w.ranch;w.ranch={x,y,food:o?o.food:0,meat:o?o.meat:0};w.herd=1;if(!o)g.wood-=4;for(const a of w.animals)if(a.own===1){a.rx=x;a.ry=y}Snd.play('chop');return''},
  /* ---------- 牧场面板 ---------- */
  open(msg){const w=S.w,g=this.fix(this.g()),q=w.ranch;if(!q)return Home.open('<h2>牧场</h2><p>先让一只动物信任你：一次次投喂或救治，直到它有四颗心。然后点它，就能结伴或立一块牧场木牌。</p>');
    this.order();const L=this.mine().sort((a,b)=>a.sp-b.sp||a.sex-b.sex||b.age-a.age),M={},n=w.animals.filter(a=>a.fr>1&&!a.own).length,crop=Object.values(g.food||{}).reduce((a,b)=>a+b,0);for(const a of L)M[a.sp]=M[a.sp]||this.wild(a.sp);
    Home.open(`<h2>牧场</h2>${msg?`<p><b>${msg}</b></p>`:''}${this.orderHtml()}
      <h3>食槽</h3><p>草料 ${Math.round(q.food)}，鱼肉 ${Math.round(q.meat)}。<span class="mute">水槽一直有水。食槽空了，它们会自己出去找吃的。</span></p><div class="row"><button class="btn" data-f="seeds" ${g.seeds>4?'':'disabled'}>放 5 粒种子</button><button class="btn" data-f="crop" ${crop?'':'disabled'}>放一份收成</button><button class="btn" data-f="fish" ${g.fish?'':'disabled'}>放一条鱼</button></div>
      <h3>住在这里的 ${L.length} 只</h3><div class="cards">${L.map(a=>this.row(a,M[a.sp],`<button class="btn${this.state(a)==='可以配对'?' on':''}" data-w="${a.id}" ${this.state(a)==='可以配对'?'':'disabled'}>配对</button><button class="btn" data-v="${a.id}">查看</button>`)).join('')||'<p class="mute">还没有动物。带一只信任你的动物过来，点它，选“住进牧场”。</p>'}</div>
      <p class="mute">牧场里的动物只和你选的对象配对。野狼饿极了还是会来，围栏或一只狼、熊伙伴能护住它们。</p>
      ${g.st.freed?`<h3>放归</h3><p>你放归过 ${g.st.freed} 只，它们在野外有 ${n} 个活着的后代。</p>`:''}<div class="row"><button class="btn" id="mv">把牧场搬到我脚下</button></div>`,el=>{this.paintAll(el);
      el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>this.card(+b.dataset.v));el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>this.match(+b.dataset.w));$('#mv').onclick=()=>this.open(this.found()||'牧场搬过来了，动物会自己走来');
      el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const k=b.dataset.f;if(k==='seeds'){g.seeds-=5;q.food+=60}else if(k==='fish'){g.fish--;q.meat+=60}else{const c=Object.keys(g.food).find(i=>g.food[i]>0);g.food[c]--;q.food+=70}Snd.play('plant');this.open('添好了')});
      el.querySelectorAll('[data-ord]').forEach(b=>b.onclick=()=>b.dataset.ord==='go'?this.deliver():this.swap())})},
  /* ---------- 配对：按真实的遗传规则预测 ---------- */
  mates(a){return this.mine().filter(b=>b.sex!==a.sex&&b.sp===a.sp)},
  why(a,b){const w=S.w;return b.id===a.pa||b.id===a.ma||a.id===b.pa||a.id===b.ma?'亲子不能配对':w.relate(a,b)>=ISO?'差异太大，无法生育':this.state(b)!=='可以配对'?this.state(b):''},
  match(id){const w=S.w,a=w.byId.get(id);if(!a)return this.open();const L=this.mates(a),m=this.wild(a.sp);Home.open(`<h2>给${esc(this.title(a))}选一个伴侣</h2><div class="cards">${L.map(b=>{const e=this.why(a,b);return this.row(b,m,`<button class="btn${e?'':' on'}" data-w="${b.id}" ${e?'disabled':''}>选它</button>`)}).join('')||`<p>牧场里还没有${a.sex?'雌':'雄'}性${SP[a.sp]}。去野外找一只，喂到它信任你，再带回来。</p>`}</div><button class="btn" id="bk">返回牧场</button>`,el=>{this.paintAll(el);$('#bk').onclick=()=>this.open();el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>this.preview(a,w.byId.get(+b.dataset.w)))})},
  kid(a,b){const w=S.w,R={rnd:Math.random,gauss:World.prototype.gauss,params:w.params},k=World.blank();k.sp=a.sp;k.g=World.prototype.meiosis.call(R,a.g,b.g,[]);World.prototype.express.call(R,k);k.age=k.mature;k.sex=Math.random()<.5?0:1;return k},
  preview(a,b){const w=S.w,g=this.g(),o=g.ord,K=[0,1,2,3].map(()=>this.kid(a,b)),al=(p,k)=>[p.g[k*2],p.g[k*2+1]],sib=a.ma&&a.ma===b.ma||a.pa&&a.pa===b.pa;
    const rows=GENES.map((n,k)=>{const A1=al(a,k),B1=al(b,k),lo=(Math.min(...A1)+Math.min(...B1))/5.1,hi=(Math.max(...A1)+Math.max(...B1))/5.1,mid=(A1[0]+A1[1]+B1[0]+B1[1])/10.2;return{n,k,lo,hi,mid}}),need=o&&o.sp===a.sp?o.k:-1;
    Home.open(`<h2>${esc(this.title(a))} 和 ${esc(this.title(b))}</h2><p class="mute">孩子可能长成这样（每次都不同）</p><div class="kids">${K.map((_,i)=>`<canvas data-an="${i}" width="40" height="34"></canvas>`).join('')}</div><div class="row"><button class="btn on" id="yes">就这样配对</button><button class="btn" id="bk">换一个</button></div>
      <h3>孩子的基因范围　<span class="mute" style="font-weight:400">黄条是可能的区间，细线是平均</span></h3><div class="gb">${rows.map(r=>`<div${r.k===need?' class="need"':''}><span>${r.n}</span><i><u class="r" style="left:${r.lo.toFixed(0)}%;width:${Math.max(1,r.hi-r.lo).toFixed(0)}%"></u><s style="left:${r.mid.toFixed(0)}%"></s></i><b>${r.lo.toFixed(0)}–${r.hi.toFixed(0)}</b></div>`).join('')}</div>
      <p class="mute">父母的每个基因都有两份，孩子从双方各随机拿一份，偶尔还会突变。${sib?'它们是兄弟姐妹，孩子的变化会比较少。':''}</p>`,el=>{this.paintAll(el,K);$('#bk').onclick=()=>this.match(a.id);$('#yes').onclick=()=>{a.wed=b.id;b.wed=a.id;for(const q of[a,b])if(q.own===2){q.own=1;q.rx=w.ranch.x;q.ry=w.ranch.y}Home.close();Snd.play('love');toast('它们会自己走到一起，怀上了会告诉你')}})},
  /* ---------- 育种委托 ---------- */
  order(){const w=S.w,g=this.fix(this.g());if(g.ord||!w.ranch)return g.ord;const c=SP.map(()=>0);for(const a of this.mine())c[a.sp]++;let sp=c.indexOf(Math.max(...c));if(!c[sp])sp=3;const n=g.st.order,i=(n*4+(g.oi||0)*5+w.seed%9)%ORDER_K.length,[k,d,t]=ORDER_K[i],m=this.wild(sp)[k];let v=Math.round(m+d*(9+Math.min(12,n*1.5)));v=clamp(v,8,92);return g.ord={sp,k,d,v,m:Math.round(m),t,who:n%3===2?'mai':'su'}},
  fits:(a,o)=>a.sp===o.sp&&(pct(a,o.k)-o.v)*o.d>=0,
  topFor(o){let b=null;for(const a of this.mine())if(a.sp===o.sp&&a.bred&&(!b||(pct(a,o.k)-pct(b,o.k))*o.d>0))b=a;return b},
  orderHtml(){const g=this.g(),o=g.ord;if(!o)return'';const b=this.topFor(o),ok=b&&this.fits(b,o);return`<div class="ord"><b>${NPC[o.who].n}的委托　第 ${g.st.order+1} 份</b><p>想看一只${o.t}的${SP[o.sp]}：${GENES[o.k]}${o.d>0?'至少':'最多'} <b>${o.v}</b>，要在牧场出生。</p><small class="mute">接下时野外平均 ${o.m}。${b?`你培育的最好一只是 ${esc(this.title(b))}，${pct(b,o.k)}。`:`你还没有培育出${SP[o.sp]}。`}</small><div class="row"><button class="btn${ok?' on':''}" data-ord="go" ${ok?'':'disabled'}>带给${NPC[o.who].n}看</button><button class="btn" data-ord="swap" ${g.od===Math.floor(S.w.day)?'disabled':''}>换一份</button></div></div>`},
  swap(){const g=this.g();g.od=Math.floor(S.w.day);g.oi=(g.oi||0)+1;g.ord=null;this.open('换了一份委托，每天能换一次')},
  deliver(){const w=S.w,g=this.g(),o=g.ord,b=this.topFor(o);if(!b||!this.fits(b,o))return;const n=++g.st.order,R=n%2?{seeds:10,herb:3}:{fish:4,wood:8};for(const k in R)g[k]+=R[k];g.vs=(g.vs||0)+4;w.dia(b,9);g.ord=null;g.oi=0;if(FOND[o.who])Home.up(o.who,2);Snd.play('done');
    const s=[`${SP[o.sp]}的${GENES[o.k]}，野外平均 ${o.m}，它有 ${pct(b,o.k)}。第 ${b.gen} 代，全靠你一对一对地挑。`,n===1?'你选谁生孩子，它们就往哪边变。达尔文当年也是先看养鸽子的人，才想通了野外的事。':n===3?'我现在分得清了：狼挑的是跑得慢的，你挑的是你喜欢的。':'它不会知道自己是冠军。它只会觉得，今天的草挺好吃。'];
    const rw=Object.entries(R).map(([k,v])=>RN[k]+' '+v).join('、')+'、菜种 4';Home.close();Story.say(o.who,s,()=>toast('委托完成，获得'+rw))},
  panel(){const w=S.w,g=this.g();if(!g)return'';this.fix(g);const P=this.pals(),R=this.mine().length;return`<h3>伙伴与牧场</h3>${P.length?`<p>同行的有 ${P.map(a=>esc(this.title(a))).join('、')}</p>`:''}<p class="mute">${w.ranch?`牧场住着 ${R-P.length} 只，完成过 ${g.st.order} 份委托。`:'把动物喂到四颗心，点它就能结伴同行，或带回牧场育种。'}</p>${w.ranch?'<button class="btn" id="rch" style="width:100%">打开牧场</button>':''}`}
};
/* 第八章：挑选 */
Story.steps.push(
 {ch:'第八章　挑选',who:'su',t:'和一只动物结伴',say:['我最近在想一个问题。狼在挑，冬天在挑。那如果是人来挑呢？','几千年前，有人把一只不怕人的狼留在火边，后来就有了狗。','你先找一只信得过你的动物吧。多喂它几次，喂到四颗心，再点它，它就肯跟你走。'],goal:(w,g,b)=>[Math.max(w.animals.some(a=>a.own)?1:0,(g.st.pal||0)-(b.pal||0)),1],ok:['它真的跟着你！走在后面，还踩你的脚印。','我查了一下，每种动物都有自己的本事。狼能吓退别的狼，兔子耳朵最灵。'],give:{seeds:8,fish:2}},
 {who:'po',t:'立起牧场，住进同种的一公一母',say:['养动物跟守林子不一样。守林子是不管，养动物是样样都得管。','挑块离水近的平地，点一只信你的动物，立个木牌。再带一公一母回来。','狼饿急了可不认木牌。围栏要围上，或者留只狼看家。'],goal:w=>[(w.ranch?1:0)+(w.ranch&&[0,1,2,3,4,5,6].some(s=>w.animals.some(a=>a.own&&a.sp===s&&a.sex===0)&&w.animals.some(a=>a.own&&a.sp===s&&a.sex===1))?1:0),2],ok:['像个样子了。食槽别忘了添，菜地里吃不完的，正好给它们。'],give:{wood:12,seeds:6}},
 {who:'su',t:'亲手配对，等第一只幼崽在牧场出生',say:['现在轮到你当“自然”了。','走到木牌那里，选两只配对。我把孩子可能的样子都算好了，你可以先看看。','记住，每个基因都有两份。看不见的那一份，也会传下去。'],goal:w=>[w.bredN||0,1],ok:()=>{const b=S.w.animals.filter(a=>a.bred).sort((p,q)=>q.gen-p.gen)[0];return b?[`就是它？${SP[b.sp]}，第 ${b.gen} 代。`,`我量了一下，${GENES.map((n,k)=>[n,pct(b,k)-Ranch.wild(b.sp)[k]]).sort((p,q)=>Math.abs(q[1])-Math.abs(p[1]))[0].map((v,i)=>i?(v>0?'比野外平均高 ':'比野外平均低 ')+Math.abs(v).toFixed(0):'它的'+v).join('')}。这就是你挑出来的。`]:['它没能活下来……可它来过，我记下了。']},give:{herb:4,fish:3}},
 {who:'su',t:'完成一份育种委托',say:['我列了张单子，都是我想亲眼看看的。牌子上贴着呢。','一代不够就两代。挑最接近的留下，再让它们生。人就是这么种出玉米的。'],goal:(w,g,b)=>[(g.st.order||0)-(b.order||0),1],ok:['自然要走一百代的路，你几代就走完了。','可是你想过没有，它离开你的食槽，还活得下去吗？'],give:{seeds:12}},
 {who:'po',t:'放归一只，等它在野外留下 3 个后代',say:['苏禾那丫头问得好。养得再好，关着就不算这片林子的。','挑一只你最放心的，打开围栏，让它走。','别回头。它要是有本事，过些日子你会在林子里看见它的孩子。'],goal:(w,g,b)=>[Math.min(3,w.animals.reduce((n,a)=>n+(a.fr>1&&!a.own),0)),3],ok:()=>[`我在溪边看见了。那几只小的，走路的样子跟你养的那只一模一样。`,`现在野外有 ${S.w.animals.reduce((n,a)=>n+(a.fr>1&&!a.own),0)} 只带着它的血。往后哪只能留下，就不归你管了。`,'这样最好。'],give:{herb:8,fish:6}});
QUEST.push(['pal3','带着三只动物一起走',w=>[w.animals.reduce((n,a)=>n+(a.own===2),0),3],{seeds:10}],['ord5','完成 5 份育种委托',w=>[st(w).order||0,5],{fish:6}],['line10','放归动物的后代在野外达到 10 只',w=>[w.animals.reduce((n,a)=>n+(a.fr>1&&!a.own),0),10],{herb:8}]);
