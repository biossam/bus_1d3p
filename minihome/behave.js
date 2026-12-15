// ---------- 품종 성격대로 하는 행동: 숨기·집사 따라다니기·높은 곳·우다다·잠·그루밍·수다·사냥 놀이·물놀이 ----------
const BH_G=[
 [['랙돌','버먼','라가머핀','스핑크스','돈스코이','버미즈','메인쿤','통키니즈','데본','맹크스','밥테일','치즈','스코티시','아메리칸 컬','봄베이','엘프','피터볼드','시베리안'],{follow:5}],
 [['샴','발리니즈','오리엔탈','타이','자바니즈','통키니즈','버미즈','사바나','컬러포인트','메콩'],{talk:4,follow:2}],
 [['러시안 블루','네벨룽','코랏','샤르트뢰','히말라얀','오스트레일리안 미스트','카오 마니'],{hide:5}],
 [['아비시니안','벵골','사바나','소말리','오시캣','치토','세렝게티','차우시','터키시 앙고라','이집션','싱가푸라','코니시','토이거','소코케','노르웨이'],{climb:4}],
 [['벵골','아비시니안','사바나','이집션','오리엔탈','코니시','소말리','세렝게티'],{zoom:3}],
 [['페르시안','엑조틱','히말라얀','브리티시','랙돌','셀커크','스코티시','라가머핀','하이랜드'],{sleep:4}],
 [['터키시 반','벵골','메인쿤','사바나','아메리칸 밥테일','재패니즈'],{water:4}],
 [['벵골','아비시니안','오시캣','재패니즈','픽시밥','먼치킨','소말리','코리안'],{play:3}]];
const BH_E={follow:'💕',hide:'🙈',climb:'😼',zoom:'💨',sleep:'💤',groom:'✨',talk:'🎶',play:'🧶',water:'💦'};
const BH_WHY={follow:'사람을 좋아해서',talk:'수다쟁이라서',hide:'수줍음이 많아서',climb:'높은 곳을 좋아해서',zoom:'에너지가 넘쳐서',sleep:'느긋해서',water:'물을 좋아해서',play:'사냥 본능이 강해서'};
const BH_DO={follow:'집사를 졸졸 따라다녀요',talk:'집사에게 말을 걸어요',hide:'살금살금 숨었어요',climb:'높은 곳에 올라갔어요',zoom:'우다다 달려요',sleep:'새근새근 자요',water:'물가로 갔어요',play:'사냥 놀이를 해요',groom:'그루밍해요'};
const BH={T:0,toast:0};
function catBh(b){const T=catTr(b);const w={follow:1,hide:1,climb:T.tm==='act'?2:1,zoom:T.tm==='act'?1.5:.2,sleep:T.tm==='calm'?3:1,groom:T.long?2:1,talk:.8,play:T.tm==='act'?1.5:.6,water:0};const sig={};
  BH_G.forEach(([ks,o])=>{if(ks.some(k=>(b.n||'').includes(k)))for(const k in o){w[k]+=o[k];sig[k]=1}});return {w,sig}}
function bhPick(w){let s=0;for(const k in w)s+=w[k];let r=Math.random()*s;for(const k in w){r-=w[k];if(r<0)return k}return 'sleep'}
function bhSay(el,e){if(!el.isConnected)return;el.querySelectorAll('.jsbub').forEach(b=>b.remove());const h=document.createElement('i');h.className='jsbub jsmini';h.textContent=e;el.appendChild(h);setTimeout(()=>h.remove(),1800)}
function bhToast(b,k,sig,force){const now=Date.now();if(force?now-BH.toast<8000:(now-BH.toast<25000||!sig[k]))return;BH.toast=now;
  toast(`${sig[k]&&BH_WHY[k]?rmJ(b.n,'은','는')+' '+BH_WHY[k]:rmJ(b.n,'이','가')} ${BH_DO[k]} ${BH_E[k]}${k==='hide'&&force?' 어디 숨었는지 찾아봐요!':''}`)}
function bhBusy(el){return el._bh>Date.now()}
function bhIdle(el){el._bh=0;el._bhFol=0}
// 숨은 가구에서 나오기 (시간이 지나거나 눌러서 찾았을 때)
function bhOut(el,d,found){clearTimeout(el._bhOut);if(d)delete d.dataset.bhcat;if(!el||!el.isConnected)return;if(RM_SEEK||HS.seek){el._bh=0;return}
  if(d)rmOpenItem(d,d.dataset.k||el._bhK,1200);el.classList.remove('rminside');bhIdle(el);
  if(found){const h=document.createElement('i');h.className='rmheart';h.textContent='💗';el.appendChild(h);setTimeout(()=>h.remove(),1600);toast(`찾았다! ${rmJ(BRX[+el.dataset.rmc].n,'이','가')} 여기 숨어 있었어요`)}
  else bhSay(el,'😺')}
function bhTap(d){const sc=d.closest('#rmscene,#hsscene');if(!sc)return;const el=sc.querySelector(`.rmc[data-rmc="${d.dataset.bhcat}"]`);bhOut(el,d,true)}
function bhResetAll(){document.querySelectorAll('#rmscene .rmc,#hsscene .rmc').forEach(el=>{if(!el._bh&&!el._bhOut)return;clearTimeout(el._bhOut);el._bhOut=0;el.classList.remove('rminside');bhIdle(el)});
  document.querySelectorAll('[data-bhcat]').forEach(d=>delete d.dataset.bhcat)}
function bhIntoBox(el,d,k,b,sig){bhSay(el,'🙈');setTimeout(()=>{if(!el.isConnected||RM_SEEK||HS.seek)return;rmOpenItem(d,k,900);el.classList.add('rminside');el._bhK=k;d.dataset.bhcat=el.dataset.rmc;
  bhToast(b,'hide',sig,true);el._bhOut=setTimeout(()=>bhOut(el,d),14000+Math.random()*12000)},600)}
function bhToy(sc,x,y,top){const t=document.createElement('i');t.className='bhtoy';t.textContent=['🧶','🐭','🪶'][Math.floor(Math.random()*3)];t.style.left=x+'%';t.style.top=top+'%';sc.appendChild(t);return t}
// 작은 방(크게 보기)에서
function bhRoom(sc,el,k,b,sig){const R=rmS();const now=Date.now();const js=sc.querySelector('.rmjs');const x0=parseFloat(el.style.left),y0=parseFloat(el.style.top);const items=R.items||[];
  const div=id=>sc.querySelector(`.rmi[data-rmi="${id}"]`);const ar=sc.clientWidth/sc.clientHeight;const cl=v=>Math.max(5,Math.min(95,v));
  if(k==='follow'){if(!js)return false;el._bh=el._bhFol=now+20000;const x=parseFloat(js.style.left),y=parseFloat(js.style.top);rmMove(el,cl(x+(x>50?-7:7)),Math.min(98,y+1),Math.round(y)+2,'sit');setTimeout(()=>bhSay(el,'💕'),2500);return true}
  if(k==='hide'){const box=items.filter(it=>RM_BOX.includes(it.k)&&div(it.id)&&div(it.id).dataset.bhcat==null).sort(()=>Math.random()-.5)[0];
    if(box){const d=div(box.id);d.dataset.k=box.k;el._bh=now+60000;rmMove(el,box.x,Math.min(98,box.y+1),Math.round(box.y)-1,'sit');setTimeout(()=>{if(el.isConnected)bhIntoBox(el,d,box.k,b,sig)},2500);return true}
    const h=items.filter(it=>['sofa','plant','bed','bigplant','basket','box','drawer','piano','shelf','desk','bathtub'].includes(it.k)).sort(()=>Math.random()-.5)[0];if(!h)return false;const I=RM_ITEMS[h.k];
    el._bh=now+16000;rmMove(el,h.x+(Math.random()-.5)*I.w*.4,h.y-I.w*ar*.12,Math.round(h.y)-1,'sit');setTimeout(()=>bhSay(el,'👀'),2500);return true}
  if(k==='climb'){const s=rmAllSpots().filter(rmHighSpot).sort(()=>Math.random()-.5)[0];if(!s)return false;const p=rmSpotPos(s.it,s.sp);el._bh=now+15000;rmMove(el,p.x,p.y,p.z,s.sp[2]);setTimeout(()=>bhSay(el,'😼'),2500);return true}
  if(k==='zoom'){el._bh=now+4500;bhSay(el,'💨');el.classList.add('rmwalk');rmSetPose(el,'sit');el.style.transition='left .6s linear, top .6s linear';let n=0;
    const run=()=>{if(!el.isConnected)return;if(n++>=4){el.style.transition='';el.classList.remove('rmwalk');rmSetPose(el,'sit');return}const x=cl(Math.random()*100),y=70+Math.random()*26;el.classList.toggle('rmflip',x<parseFloat(el.style.left));el.style.left=x+'%';el.style.top=y+'%';el.style.zIndex=Math.round(y)+1;setTimeout(run,650)};run();return true}
  if(k==='water'){const w=items.find(it=>['bathtub','birdbath','fish'].includes(it.k));if(!w)return false;const I=RM_ITEMS[w.k];el._bh=now+12000;rmMove(el,cl(w.x+(x0<w.x?-1:1)*I.w*.55),Math.min(98,w.y+1),Math.round(w.y)+2,'sit');setTimeout(()=>bhSay(el,'💦'),2500);return true}
  if(k==='play'){const tx=cl(x0+(x0>50?-16:16));const t=bhToy(sc,tx,y0,y0);el._bh=now+4500;rmSetPose(el,'stretch');bhSay(el,'⚡');
    setTimeout(()=>{if(!el.isConnected){t.remove();return}el.style.transition='left .5s ease-in, top .5s ease-in';el.classList.toggle('rmflip',tx<x0);el.style.left=tx+'%';rmSetPose(el,'sit');setTimeout(()=>{t.remove();el.style.transition='';bhSay(el,'🧶')},600)},900);return true}
  if(k==='talk'){if(js)el.classList.toggle('rmflip',parseFloat(js.style.left)<x0);rmSetPose(el,'wave');bhSay(el,['🎶','💬','😽','❓'][Math.floor(Math.random()*4)]);el._bh=now+3500;setTimeout(()=>{if(el.isConnected)rmSetPose(el,'sit')},2600);
    if(js&&Math.random()<.6)setTimeout(()=>{try{jsSay(js,'💗')}catch(e){}},1200);return true}
  if(k==='sleep'){rmSetPose(el,'sleep');bhSay(el,'💤');el._bh=now+15000;return true}
  if(k==='groom'){rmSetPose(el,'lie');bhSay(el,'✨');el._bh=now+6000;setTimeout(()=>{if(el.isConnected)rmSetPose(el,'sit')},5500);return true}
  return false}
// 우리 집 전체 보기에서
function bhHouse(sc,el,k,b,sig){const g=HS.g;if(!g)return false;const now=Date.now();const cur=hsPlaceEl(el);if(!cur)return false;const x0=parseFloat(el.style.left),y0=parseFloat(el.style.top)/100*g.T;
  if(k==='follow'){const others=g.places.filter(p=>p!==cur);if(!others.length)return false;el._bh=now+12000;bhSay(el,'❓');hsMove(el,others[Math.floor(Math.random()*others.length)]);
    if(sig.follow&&Date.now()-BH.toast>25000){BH.toast=Date.now();toast(`${rmJ(b.n,'은','는')} 사람을 좋아해서 집사를 찾아다녀요 💕`)}return true}
  if(k==='hide'){const box=cur.r.items.filter(it=>RM_BOX.includes(it.k)).map(it=>({it,d:sc.querySelector(`.hsi[data-hsit="${it.id}"]`),q:hsItemGeo(cur,it)})).filter(o=>o.d&&o.q&&o.d.dataset.bhcat==null).sort(()=>Math.random()-.5)[0];
    if(box){el._bh=now+60000;hsGo(el,[{x:box.q.x,y:cur.y0+(box.it.y+1)/100*cur.h,z:box.q.z-1}],()=>bhIntoBox(el,box.d,box.it.k,b,sig));return true}
    const h=hsHides(cur);if(!h.length)return false;el._bh=now+16000;hsGo(el,[h[Math.floor(Math.random()*h.length)]],()=>{rmSetPose(el,'sit');bhSay(el,'👀')});return true}
  if(k==='climb'){const s=hsSpots(cur).sort((a,b2)=>a.y-b2.y).slice(0,3).sort(()=>Math.random()-.5)[0];if(!s)return false;el._bh=now+15000;hsGo(el,[s],()=>{rmSetPose(el,s.pose);bhSay(el,'😼')});return true}
  if(k==='zoom'){const others=g.places.filter(p=>p!==cur);el._bh=now+9000;bhSay(el,'💨');const sp=el.dataset.spd;el.dataset.spd=2.6;
    const done=()=>{el.dataset.spd=sp;rmSetPose(el,'sit')};if(others.length&&Math.random()<.6){const to=others[Math.floor(Math.random()*others.length)];hsGo(el,hsPath(g,cur,to),()=>{el.dataset.hsp=to.r.id;hsSetLoc(+el.dataset.rmc,to.r.id);hsCount();done()})}
    else hsGo(el,[hsFloorPt(cur),hsFloorPt(cur),hsFloorPt(cur)],done);return true}
  if(k==='water'){const w=cur.r.items.find(it=>['bathtub','birdbath','fish'].includes(it.k));if(!w)return false;const q=hsItemGeo(cur,w);if(!q)return false;el._bh=now+12000;
    hsGo(el,[{x:q.x+q.w*.55,y:cur.y0+Math.min(99,w.y+1)/100*cur.h}],()=>bhSay(el,'💦'));return true}
  if(k==='play'){const p=hsFloorPt(cur);const t=bhToy(sc,p.x,p.y,hsPct(g,p.y));el._bh=now+6000;rmSetPose(el,'stretch');bhSay(el,'⚡');setTimeout(()=>hsGo(el,[p],()=>{t.remove();bhSay(el,'🧶')}),800);return true}
  if(k==='talk'){rmSetPose(el,'wave');bhSay(el,['🎶','💬','😽'][Math.floor(Math.random()*3)]);el._bh=now+3500;setTimeout(()=>{if(el.isConnected)rmSetPose(el,'sit')},2600);return true}
  if(k==='sleep'){rmSetPose(el,'sleep');bhSay(el,'💤');el._bh=now+15000;return true}
  if(k==='groom'){rmSetPose(el,'lie');bhSay(el,'✨');el._bh=now+6000;setTimeout(()=>{if(el.isConnected)rmSetPose(el,'sit')},5500);return true}
  return false}
function bhTick(){if(VIEW!=='room'||RM_TAB!=='room'){clearInterval(BH.T);return}
  if(RM_SEEK||RM_EDIT||HS.seek||(typeof PT!=='undefined'&&PT)||document.querySelector('.rmcam.on'))return;
  const hs=document.getElementById('hsscene'),rs=document.getElementById('rmscene');const sc=hs||rs;if(!sc)return;
  const cats=[...sc.querySelectorAll('.rmc')].filter(el=>!bhBusy(el)&&!el.classList.contains('rmwalk')&&!el.classList.contains('shshy')&&!el.classList.contains('rminside')&&!el.classList.contains('rmhid')&&!el._hug&&
    !(hs?hsShy(el):(typeof shCtl==='function'&&shCtl(el))));
  if(!cats.length||Math.random()<.3)return;const n=cats.length>6?2:1;
  cats.sort(()=>Math.random()-.5).slice(0,n).forEach(el=>{const b=BRX[+el.dataset.rmc];if(!b)return;const {w,sig}=catBh(b);
    for(let t=0;t<3;t++){const k=bhPick(w);let ok=false;try{ok=hs?bhHouse(sc,el,k,b,sig):bhRoom(sc,el,k,b,sig)}catch(e){console.warn('behave',e)}if(ok){if(k!=='hide'&&k!=='follow')bhToast(b,k,sig);break}w[k]=0}})}
// 다른 움직임이 바쁜 고양이를 건드리지 않게
const _bhCtl0=shCtl;shCtl=function(el){if(bhBusy(el))return true;return _bhCtl0.apply(this,arguments)};
const _bhShy0=hsShy;hsShy=function(el){if(bhBusy(el))return true;return _bhShy0.apply(this,arguments)};
// 집사가 움직이면 따라다니는 고양이도 같이
const _bhJsGo0=jsGo;jsGo=function(el,x,y,then,keep){_bhJsGo0.apply(this,arguments);try{if(el&&el.classList&&el.classList.contains('rmjs')){let n=0;
  document.querySelectorAll('#rmscene .rmc').forEach(c=>{if(c._bhFol>Date.now()&&!c.classList.contains('rminside')){const k=++n;setTimeout(()=>{if(!c.isConnected)return;const side=x>50?-1:1;rmMove(c,Math.max(5,Math.min(95,x+side*(6+k*5))),Math.min(98,y+1),Math.round(y)+2,'sit')},350*k)}})}}catch(e){}};
// 숨바꼭질을 시작하면 숨어 있던 고양이를 먼저 꺼내요
const _bhSeek0=rmSeek;rmSeek=function(){bhResetAll();return _bhSeek0.apply(this,arguments)};
const _bhHsSeek0=hsSeek;hsSeek=function(){bhResetAll();return _bhHsSeek0.apply(this,arguments)};
const _bhW0=rmWander;rmWander=function(){const r=_bhW0.apply(this,arguments);clearInterval(BH.T);BH.T=setInterval(bhTick,3500);return r};
