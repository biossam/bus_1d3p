// ===== HOUSE: 고양이 하우스 (층마다 방 2개 + 가운데 계단 + 다락방 + 마당) =====
// 고양이는 방이 정해져 있지 않아요. 집 안을 자유롭게 돌아다니고, 지금 있는 곳은 R.loc[고양이]에 적어 둬요.
// 방(다락방·마당 포함)을 누르면 그 방이 크게 열리고, 지금 그 방에 있는 고양이들이 보여요.
const HG={L:4,CW:38,SW:16,CH:28.5,SL:2.2,ROOF:27,YH:31.5};
const HS_SP=['yard','attic'];
const HS_HIDE=['box','plant','sofa','shelf','tower','bed','desk','bathtub','washer','basket','tower2','tower3','tower4','tunnel','fireplace','piano','drawer','bigplant','tree','bench','oldchair','flowerbed'];
let HS={T:null,seek:null,g:null,dirty:0,zt:null};
const hsNorm=R=>R.rooms.filter(r=>!HS_SP.includes(r.t));
const hsSpRoom=(R,t)=>R.rooms.find(r=>r.t===t);
// 마당·다락방을 방 목록 끝에 한 번만 만들어 둬요 (R.cur는 건드리지 않아요)
function hsEnsure(R){if(!R||!R.rooms||R._hsOk)return;HS_SP.forEach(t=>{if(hsSpRoom(R,t))return;const T=RM_RT[t];const r={id:R.rid++,t,name:T.n,wall:T.wall,floor:T.floor,items:[]};
  T.it.forEach(([k,x,y])=>{r.items.push({id:R.nid++,k,x,y,f:0});if(!R.own.includes(k))R.own.push(k)});R.rooms.push(r)});
  if(!R.loc){R.loc={};for(const i in (R.home||{}))R.loc[i]=R.home[i]}Object.defineProperty(R,'_hsOk',{value:1,enumerable:false,configurable:true})}
const _hsRmS0=rmS;rmS=function(){const R=_hsRmS0.apply(this,arguments);try{hsEnsure(R)}catch(e){}return R};
// 고양이가 지금 있는 곳 (없으면 아무 방이나 골라 줘요)
rmHomeOf=function(i){const R=rmS();R.loc=R.loc||{};const v=R.loc[i];if(R.rooms.some(r=>r.id===v))return v;const n=hsNorm(R);const r=n.length?n[(i*7)%n.length]:R.rooms[0];R.loc[i]=r.id;return r.id};
function hsSetLoc(i,id){const R=rmS();R.loc=R.loc||{};if(R.loc[i]!==id){R.loc[i]=id;HS.dirty=1}}
setInterval(()=>{if(HS.dirty){HS.dirty=0;try{save()}catch(e){}}},8000);
// ---------- 집 모양 계산 ----------
function hsGeo(){const R=rmS();const rooms=hsNorm(R);const n=rooms.length;const N=Math.max(1,Math.ceil(n/2));const P=HG.CH+HG.SL;const G=HG.ROOF+N*P+HG.SL;const T=G+HG.YH;
  const cells=[];for(let k=0;k<N*2;k++){const f=Math.floor(k/2),side=k%2;const x0=side?HG.L+HG.CW+HG.SW:HG.L;const y0=HG.ROOF+(N-1-f)*P+HG.SL;cells.push({k,f,side,x0,y0,w:HG.CW,h:HG.CH,r:rooms[k]||null,kind:'room'})}
  const yard={kind:'yard',f:-1,x0:0,w:100,h:75,y0:G-.58*75,r:hsSpRoom(R,'yard')};const attic={kind:'attic',f:N,x0:25,w:50,h:37.5,y0:HG.ROOF-.97*37.5,r:hsSpRoom(R,'attic')};
  const g={N,P,T,G,cells,yard,attic,yb:f=>HG.ROOF+(N-1-f)*P+HG.SL+HG.CH};g.places=[...cells.filter(c=>c.r),yard,attic].filter(p=>p.r);return HS.g=g}
const hsPct=(g,y)=>(y/g.T*100);
const HX=()=>HG.L+HG.CW+HG.SW/2;
function hsPlaceOf(g,id){return g.places.find(p=>p.r.id===id)||g.places[0]}
function hsStairStart(g,f){return {x:f%2?HG.L+HG.CW+HG.SW-1.6:HG.L+HG.CW+1.6,y:g.yb(f)}}
function hsStairEnd(g,f){return {x:f%2?HG.L+HG.CW+1.6:HG.L+HG.CW+HG.SW-1.6,y:g.yb(f+1)}}
function hsItemGeo(p,it){const I=RM_ITEMS[it.k];if(!I)return null;if(p.kind!=='room'&&(I.p==='wall'||it.y<60||it.k==='fence'))return null;const x=p.x0+it.x/100*p.w,y=p.y0+it.y/100*p.h,w=I.w/100*p.w;
  const z=I.z===-1?Math.round((p.kind==='room'?p.y0:y-6)*4)+2:I.p==='wall'?Math.round(p.y0*4)+1:Math.round(y*4);return {I,x,y,w,z}}
function hsFloorPt(p){if(p.kind==='attic')return {x:p.x0+p.w*(.12+Math.random()*.76),y:p.y0+p.h*(.9+Math.random()*.07)};return {x:p.x0+p.w*(.08+Math.random()*.84),y:p.y0+p.h*(.86+Math.random()*.11)}}
// ---------- 그리기 ----------
function hsSvg(g){const {N,T,G}=g;const R0=HG.ROOF,OL='#4A3B34';const top=HG.ROOF,bot=g.yb(0);const X=HX();
  let s=`<svg class="hssvg" viewBox="0 0 100 ${T}" preserveAspectRatio="none" aria-hidden="true">`;
  s+=`<path d="M-2 ${G} H102" stroke="${OL}" stroke-width=".5"/>`;
  s+=`<path d="M1 ${R0} L50 2 L99 ${R0}Z" fill="#FFF0DE" stroke="${OL}" stroke-width=".7" stroke-linejoin="round"/>`;
  s+=`<path d="M-1.5 ${R0+.8} L50 .2 L101.5 ${R0+.8}" fill="none" stroke="#F39A86" stroke-width="3.2" stroke-linejoin="round"/><path d="M-1.5 ${R0+2.5} L50 1.9 L101.5 ${R0+2.5}" fill="none" stroke="${OL}" stroke-width=".5" stroke-linejoin="round"/>`;
  s+=`<path d="M26 ${R0} L50 8 L74 ${R0}" fill="none" stroke="#E2C6A4" stroke-width=".6"/>`;
  s+=`<circle cx="50" cy="${R0*0.38}" r="3.6" fill="#BDE7FF" stroke="${OL}" stroke-width=".6"/><path d="M46.4 ${R0*0.38} H53.6 M50 ${R0*0.38-3.6} V${R0*0.38+3.6}" stroke="#fff" stroke-width=".7"/>`;
  s+=`<rect x="72" y="3" width="7" height="${R0*0.42}" fill="#E7A27E" stroke="${OL}" stroke-width=".6"/><rect x="71" y="2" width="9" height="2.4" rx=".6" fill="#C98463" stroke="${OL}" stroke-width=".5"/>`;
  s+=`<rect x="${HG.L-1.4}" y="${top}" width="${100-2*HG.L+2.8}" height="${bot-top+HG.SL}" fill="none" stroke="${OL}" stroke-width=".7"/>`;
  for(let f=0;f<=N;f++){const y=f===N?top:g.yb(f);s+=`<rect x="${HG.L-1.4}" y="${y}" width="${100-2*HG.L+2.8}" height="${HG.SL}" fill="#D69A62" stroke="${OL}" stroke-width=".4"/>`}
  s+=`<rect x="${HG.L+HG.CW}" y="${top+HG.SL}" width="${HG.SW}" height="${bot-top-HG.SL}" fill="#FFE9D2"/>`;
  for(let f=0;f<N;f++){const y=g.yb(f)-HG.CH;s+=`<path d="M${HG.L+HG.CW} ${y} V${g.yb(f)} M${HG.L+HG.CW+HG.SW} ${y} V${g.yb(f)}" stroke="${OL}" stroke-width=".5"/>`}
  s+=`<path d="M${X-3.2} ${bot} V${bot-8} a3.2 3.2 0 0 1 6.4 0 V${bot}Z" fill="#C98A55" stroke="${OL}" stroke-width=".5"/><circle cx="${X+1.8}" cy="${bot-4}" r=".5" fill="#FFE07A"/>`;
  for(let f=0;f<N-1;f++){const a=hsStairStart(g,f),b=hsStairEnd(g,f);const n=7;let p=`M${a.x} ${a.y}`;for(let k=1;k<=n;k++){const x=a.x+(b.x-a.x)*k/n,y=a.y+(b.y-a.y)*k/n;p+=` V${y} H${x}`}
    s+=`<path d="${p} V${a.y}Z" fill="#E9B98B" stroke="${OL}" stroke-width=".45" stroke-linejoin="round"/><path d="M${a.x} ${a.y-7} L${b.x} ${b.y-7}" stroke="#B9774A" stroke-width=".7" stroke-linecap="round"/>`}
  {const y1=g.yb(N-1),y0=top;s+=`<path d="M${X-2.4} ${y1} V${y0-1} M${X+2.4} ${y1} V${y0-1}" stroke="#B9774A" stroke-width=".7"/>`;for(let y=y1-3;y>y0;y-=3.2)s+=`<path d="M${X-2.4} ${y} H${X+2.4}" stroke="#B9774A" stroke-width=".6"/>`;
    s+=`<rect x="${X-3.6}" y="${y0}" width="7.2" height="${HG.SL}" fill="#FFE9D2" stroke="${OL}" stroke-width=".3"/>`}
  s+=`<path d="M${X-3} ${bot+HG.SL} L${X-5} ${T} H${X+5} L${X+3} ${bot+HG.SL}Z" fill="#F3DDB8" stroke="${OL}" stroke-width=".3"/>`;
  return s+'</svg>'}
function hsRoomBg(g,p){const r=p.r;const st=`left:${p.x0}%;top:${hsPct(g,p.y0)}%;width:${p.w}%;height:${hsPct(g,p.h)}%`;
  return `<div class="hscell" style="${st}" data-hsroom="${r.id}"><div class="hswall" style="background:${RM_WALL[r.wall].css}"></div><div class="hsfloor" style="background:${RM_FLOOR[r.floor].css}"></div></div>`}
function hsLabel(g,p,n){const r=p.r;const x=p.kind==='room'?p.x0+1.2:p.kind==='yard'?3:40;const y=p.kind==='room'?p.y0+1.2:p.kind==='yard'?g.G+1.4:HG.ROOF-15;
  return `<span class="hslab ${p.kind}" data-hsroom="${r.id}" style="left:${x}%;top:${hsPct(g,y)}%">${RM_RT[r.t].e} ${esc(r.name)}${n?` · 🐱${n}`:''}</span>`}
function hsItemsHTML(g){let s='';g.places.forEach(p=>{p.r.items.forEach(it=>{const q=hsItemGeo(p,it);if(!q)return;
  s+=`<div class="hsi" data-hsroom="${p.r.id}" data-hsit="${it.id}" data-k="${it.k}" style="left:${q.x}%;top:${hsPct(g,q.y)}%;width:${q.w}%;z-index:${q.z};transform:translate(-50%,-100%) scaleX(${it.f?-1:1})"><svg viewBox="0 0 60 60" width="100%">${q.I.s}</svg></div>`})});return s}
function hsSceneHTML(){const g=hsGeo();const cats=rmAll().slice(0,30);const cnt={};
  const catH=cats.map(i=>{const b=BRX[i];if(!b)return '';const id=rmHomeOf(i);cnt[id]=(cnt[id]||0)+1;const p=hsPlaceOf(g,id);const q=hsFloorPt(p);
    return `<div class="hsc rmc" data-rmc="${i}" data-hsp="${p.r.id}" style="left:${q.x}%;top:${hsPct(g,q.y)}%;z-index:${Math.round(q.y*4)+1}">${rmCat(b)}</div>`}).join('');
  const empty=g.cells.filter(c=>!c.r).map(c=>`<button class="hscell hsadd" style="left:${c.x0}%;top:${hsPct(g,c.y0)}%;width:${c.w}%;height:${hsPct(g,c.h)}%" data-rmnew><b>＋</b><span>방 만들기</span></button>`).join('');
  const yardHit=g.yard.r?`<div class="hsyard" data-hsroom="${g.yard.r.id}" style="top:${hsPct(g,g.G)}%"></div>`:'';
  const atticHit=g.attic.r?`<div class="hsattic" data-hsroom="${g.attic.r.id}" style="height:${hsPct(g,HG.ROOF)}%"></div>`:'';
  return `<div class="hshouse" id="hsscene" style="aspect-ratio:100/${g.T.toFixed(2)}"><div class="hssky"></div><i class="hssmoke"></i><i class="hssmoke s2"></i>${yardHit}${atticHit}${g.cells.filter(c=>c.r).map(c=>hsRoomBg(g,c)).join('')}${empty}${hsSvg(g)}${g.places.map(p=>hsLabel(g,p,cnt[p.r.id]||0)).join('')}${hsItemsHTML(g)}${catH}${!cats.length?'<div class="rmempty">아직 함께 사는 고양이가 없어요.<br>문제 세트를 풀고 숨은 고양이를 찾아 보세요!</div>':''}</div>`}
function hsBodyHTML(){const R=rmS();const n=rmAll().length;let ev='';try{ev=shEvHTML()}catch(e){}let lt='';try{lt=aoLetterHTML()}catch(e){}
  return `${lt}${ev}${hsSceneHTML()}
  <div class="rmbar">${n?`<button class="rmbtn seek" data-hsseek>🔍 집 전체 숨바꼭질</button>`:''}${hsNorm(R).length<RM_MAXROOM-2?`<button class="rmbtn" data-rmnew>＋ 방 만들기</button>`:''}</div>
  <p class="rmhint">🐾 고양이들은 계단을 오르내리며 방, 다락방, 마당을 자유롭게 돌아다녀요. 방을 누르면 크게 열려서 지금 그 방에 있는 고양이들을 볼 수 있어요.</p>`}
// ---------- 집 안 움직임 ----------
function hsPlaceEl(el){return hsPlaceOf(HS.g,+el.dataset.hsp)}
function hsSpots(p){if(!p)return [];const o=[];const ar=4/3;p.r.items.forEach(it=>{const I=RM_ITEMS[it.k];const q=hsItemGeo(p,it);if(!I||!q)return;(RM_SPOTS[it.k]||[]).forEach(sp=>{const fx=it.f?(60-sp[0])/60:sp[0]/60;const cx=it.x+(fx-.5)*I.w,cy=it.y-(1-sp[1]/60)*I.w*ar;
  o.push({x:p.x0+cx/100*p.w,y:p.y0+cy/100*p.h,z:q.z+sp[3],pose:sp[2]})})});return o}
function hsHides(p){if(!p)return [];const ar=4/3;return p.r.items.filter(it=>HS_HIDE.includes(it.k)).map(it=>{const I=RM_ITEMS[it.k];const q=hsItemGeo(p,it);if(!q)return null;
  const peek=it.k==='box'?.18:.12;return {x:q.x+(Math.random()-.5)*q.w*.35,y:p.y0+(it.y-I.w*ar*peek)/100*p.h,z:q.z-1}}).filter(Boolean)}
function hsPlace(el,p,dur){const g=HS.g;el.style.transition=dur?`left ${dur}s linear, top ${dur}s linear`:'none';el.style.left=p.x+'%';el.style.top=hsPct(g,p.y)+'%';if(p.z!=null)el.style.zIndex=p.z}
function hsGo(el,pts,then){const g=HS.g;let k=0;el.classList.add('rmwalk');rmSetPose(el,'sit');clearTimeout(el._t);const sp=+(el.dataset.spd||1);
  const step=()=>{if(!el.isConnected)return;if(k>=pts.length){el.classList.remove('rmwalk');then&&then();return}const p=pts[k++];const x0=parseFloat(el.style.left),y0=parseFloat(el.style.top)/100*g.T;
    const d=Math.hypot(p.x-x0,p.y-y0);const dur=Math.max(.3,d*.11/sp);el.classList.toggle('rmflip',p.x<x0);hsPlace(el,{x:p.x,y:p.y,z:p.z!=null?p.z:Math.round(p.y*4)+1},dur);el._t=setTimeout(step,dur*1000+40)};step()}
// 길 찾기: 계단(층 사이), 사다리(다락방), 현관(마당)
function hsPath(g,A,B){const X=HX(),pts=[];let f;
  if(A.kind==='yard'){pts.push({x:X,y:g.G+4},{x:X,y:g.yb(0)});f=0}else if(A.kind==='attic'){pts.push({x:X,y:HG.ROOF},{x:X,y:g.yb(g.N-1)-.4});f=g.N-1}else f=A.f;
  const tf=B.kind==='yard'?0:B.kind==='attic'?g.N-1:B.f;
  if(f<tf){for(let k=f;k<tf;k++)pts.push(hsStairStart(g,k),hsStairEnd(g,k))}else if(f>tf){for(let k=f-1;k>=tf;k--)pts.push(hsStairEnd(g,k),hsStairStart(g,k))}
  else if(B.kind!=='room'||A.kind!=='room'||A.side!==B.side)pts.push({x:X,y:g.yb(tf)-.6});
  if(B.kind==='yard')pts.push({x:X,y:g.yb(0)},{x:X,y:g.G+4});if(B.kind==='attic')pts.push({x:X,y:g.yb(g.N-1)-.4},{x:X,y:HG.ROOF});
  pts.push(hsFloorPt(B));return pts}
function hsShy(el){const i=+el.dataset.rmc;if(i<150)return false;let st=2;try{st=shStage(i)}catch(e){}if(st>=2)return false;const p=hsPlaceEl(el);
  if(!el._shy){el._shy=1;const h=hsHides(p);const q=h[0]||{x:p.x0+2.5,y:p.y0+p.h*.97,z:Math.round(p.y0*4)+3};hsPlace(el,q,0);rmSetPose(el,'sit');el.classList.add('shshy')}return true}
function hsMove(el,to){const g=HS.g;const from=hsPlaceEl(el);hsGo(el,hsPath(g,from,to),()=>{el.dataset.hsp=to.r.id;hsSetLoc(+el.dataset.rmc,to.r.id);rmSetPose(el,'sit');hsCount()})}
function hsCount(){const sc=document.getElementById('hsscene');if(!sc)return;const c={};sc.querySelectorAll('.hsc').forEach(el=>{c[el.dataset.hsp]=(c[el.dataset.hsp]||0)+1});
  sc.querySelectorAll('.hslab').forEach(l=>{const n=c[l.dataset.hsroom]||0;l.textContent=l.textContent.replace(/ · 🐱\d+$/,'')+(n?` · 🐱${n}`:'')})}
// 고양이 성격(종 특징)에 따라 움직임이 달라요: act 활발함, calm 느긋함
function hsTemper(i){try{return catTemper(BRX[i])}catch(e){return 'mid'}}
function hsStart(){clearInterval(HS.T);const sc=document.getElementById('hsscene');if(!sc)return;hsGeo();sc.querySelectorAll('.hsc').forEach(el=>{hsShy(el);const t=hsTemper(+el.dataset.rmc);el.dataset.spd=t==='act'?1.5:t==='calm'?.8:1});
  HS.T=setInterval(()=>{const sc=document.getElementById('hsscene');if(!sc||VIEW!=='room'){clearInterval(HS.T);return}if(HS.seek)return;const g=HS.g;
    sc.querySelectorAll('.hsc').forEach(el=>{if(hsShy(el)||el.classList.contains('rmwalk'))return;const tp=hsTemper(+el.dataset.rmc);const rest=el._pose==='sleep'?.75:tp==='calm'?.62:tp==='act'?.25:.45;if(Math.random()<rest)return;
      const r=Math.random();const cur=hsPlaceEl(el);const others=g.places.filter(p=>p!==cur);const go=tp==='act'?.32:tp==='calm'?.1:.2;
      if(r<go&&others.length){hsMove(el,others[Math.floor(Math.random()*others.length)]);return}
      if(r<go+.25){const s=hsSpots(cur);if(s.length){const p=s[Math.floor(Math.random()*s.length)];hsGo(el,[p],()=>rmSetPose(el,tp==='calm'&&p.pose==='sit'?'lie':p.pose));return}}
      if(r<go+.38){const h=hsHides(cur);if(h.length){const p=h[Math.floor(Math.random()*h.length)];hsGo(el,[p],()=>rmSetPose(el,'sit'));return}}
      if(r<go+.5){rmSetPose(el,tp==='act'?'stretch':'sleep');return}if(r<go+.58){rmSetPose(el,'lie');return}
      hsGo(el,[hsFloorPt(cur)],()=>rmSetPose(el,Math.random()<.3?'stretch':'sit'))})},2600)}
// ---------- 숨바꼭질: 가구 뒤 + 열리는 가구(옷장·텐트·트렁크…) 안 ----------
function hsSeek(){const sc=document.getElementById('hsscene');if(!sc)return;const cats=[...sc.querySelectorAll('.hsc')].sort(()=>Math.random()-.5);if(!cats.length)return;const g=HS.g;
  const boxes=[...sc.querySelectorAll('.hsi')].filter(d=>RM_BOX.includes(d.dataset.k)).sort(()=>Math.random()-.5);
  let pool=[];g.places.forEach(p=>pool.push(...hsHides(p)));for(let f=0;f<g.N-1;f++){const a=hsStairStart(g,f),b=hsStairEnd(g,f);pool.push({x:a.x+(b.x-a.x)*.15,y:a.y,z:0})}pool=pool.sort(()=>Math.random()-.5);
  HS.seek={n:cats.length,f:0};sc.classList.add('rmseeking');const cover=document.createElement('div');cover.className='rmcover';cover.innerHTML='<b>🙈 눈 감아요!</b><span>하나, 둘, 셋…</span>';sc.appendChild(cover);
  cats.forEach(el=>{clearTimeout(el._t);el.classList.remove('rmwalk','shshy')});
  setTimeout(()=>{let bi=0,pi=0;cats.forEach(el=>{rmSetPose(el,'sit');el.classList.add('rmhid');
      const useBox=bi<boxes.length&&(Math.random()<.45||pi>=pool.length);
      if(useBox){const d=boxes[bi++];d.dataset.cat=el.dataset.rmc;el.classList.add('rminside');hsPlace(el,{x:parseFloat(d.style.left),y:parseFloat(d.style.top)/100*g.T,z:+d.style.zIndex+1},0);return}
      const p=pool[pi%Math.max(1,pool.length)]||{x:50,y:g.G+20,z:1};const q=pi<pool.length?p:{x:p.x+((pi/pool.length)|0)*3,y:p.y,z:p.z};pi++;hsPlace(el,q,0)});
    cover.innerHTML=`<b>🔍 집 안에 숨은 고양이 ${cats.length}마리를 찾아 보세요!</b><span>가구 뒤도 보고, 옷장·텐트·상자는 눌러서 열어 봐요</span>`;hsBadge();setTimeout(()=>cover.classList.add('rmfade'),1900);setTimeout(()=>cover.remove(),2600)},1500)}
function hsBadge(){const sc=document.getElementById('hsscene');if(!sc||!HS.seek)return;let b=sc.querySelector('.rmsbadge');if(!b){b=document.createElement('div');b.className='rmsbadge';sc.appendChild(b)}b.textContent=`🔍 ${HS.seek.f} / ${HS.seek.n}`}
function hsFound(el){if(!el.classList.contains('rmhid'))return;el.classList.remove('rmhid','rminside');HS.seek.f++;const h=document.createElement('i');h.className='rmheart';h.textContent='💗';el.appendChild(h);
  el.classList.add('rmfoundpop');setTimeout(()=>el.classList.add('gone'),800);
  if(HS.seek.f>=HS.seek.n){const R=rmS(),d=today();let msg=`🎉 ${HS.seek.n}마리를 모두 찾았어요!`;if(R.seekDay!==d){R.seekDay=d;if(rmEarn(1))msg+=' 오늘의 숨바꼭질 보너스 ⭐1'}
    HS.seek=null;toast(msg);setTimeout(()=>{if(VIEW==='room')render()},1800)}else hsBadge()}
// ---------- 방 크게 보기: 고양이가 드나들어요 ----------
function hsZoomTick(){const sc=document.getElementById('rmscene');const R=rmS();if(!sc||VIEW!=='room'||RM_TAB!=='room'||!R.zoom){clearInterval(HS.zt);return}
  if(RM_SEEK||RM_EDIT||(typeof PT!=='undefined'&&PT)||document.querySelector('.camwrap,.camov,#camov'))return;const cur=R.cur;
  const here=[...sc.querySelectorAll('.rmc')].filter(el=>!el.classList.contains('rmwalk')&&!el.classList.contains('shshy')&&!el._hug&&!(el._bh>Date.now()));
  const r=Math.random();
  if(r<.25&&here.length){const el=here[Math.floor(Math.random()*here.length)];const i=+el.dataset.rmc;try{if(shS().follow===i)return}catch(e){}
    const others=R.rooms.filter(x=>x.id!==cur);if(!others.length)return;const to=others[Math.floor(Math.random()*others.length)];const side=parseFloat(el.style.left)<50?-8:108;
    el.classList.add('rmwalk');el.classList.toggle('rmflip',side<0);el.style.transition='left 2.2s linear, top 2.2s linear';el.style.left=side+'%';el.style.top='92%';
    setTimeout(()=>{el.remove();hsSetLoc(i,to.id);toast(`${rmJ(BRX[i].n,'이','가')} ${rmJ(to.name,'으로')} 놀러 갔어요`)},2300);return}
  if(r<.5){const shyOf=i=>{if(i<150)return false;try{return shStage(i)<2}catch(e){return false}};const away=rmAll().filter(i=>rmHomeOf(i)!==cur&&!sc.querySelector(`.rmc[data-rmc="${i}"]`)&&!shyOf(i));if(!away.length||sc.querySelectorAll('.rmc').length>=16)return;
    const i=away[Math.floor(Math.random()*away.length)];const from=R.rooms.find(x=>x.id===rmHomeOf(i));const side=Math.random()<.5?-8:108;
    const el=document.createElement('div');el.className='rmc rmwalk';el.dataset.rmc=i;el.style.cssText=`left:${side}%;top:92%;z-index:93`;el.innerHTML=rmCat(BRX[i]);el.classList.toggle('rmflip',side>50);sc.appendChild(el);
    hsSetLoc(i,cur);requestAnimationFrame(()=>requestAnimationFrame(()=>{const x=12+Math.random()*76,y=74+Math.random()*20;el.style.transition='left 2.4s linear, top 2.4s linear';el.style.left=x+'%';el.style.top=y+'%';el.style.zIndex=Math.round(y)+1;
      setTimeout(()=>{el.classList.remove('rmwalk');el.style.transition='';try{rmSetPose(el,'sit')}catch(e){}},2500)}));
    toast(`${rmJ(BRX[i].n,'이','가')} ${from?from.name+'에서 ':''}놀러 왔어요`)}}
// 방 숨바꼭질에도 열리는 가구 안에 숨기
const _hsRmSeek0=rmSeek;rmSeek=function(){_hsRmSeek0.apply(this,arguments);setTimeout(()=>{const sc=document.getElementById('rmscene');if(!sc||!RM_SEEK)return;const R=rmS();
  const boxes=R.items.filter(it=>RM_BOX.includes(it.k)).sort(()=>Math.random()-.5);const cats=[...sc.querySelectorAll('.rmc.rmhid')].sort(()=>Math.random()-.5);
  boxes.forEach((it,k)=>{const el=cats[k];if(!el||Math.random()<.25)return;const d=sc.querySelector(`.rmi[data-rmi="${it.id}"]`);if(!d)return;d.dataset.cat=el.dataset.rmc;el.classList.add('rminside');el.style.left=it.x+'%';el.style.top=(it.y+1)+'%'});
  const cv=sc.querySelector('.rmcover');if(cv&&boxes.length)cv.insertAdjacentHTML('beforeend','<span>옷장·텐트·상자는 눌러서 열어 봐요</span>')},1560)};
// ---------- 클릭 ----------
window.addEventListener('click',e=>{
  const ri=e.target.closest('#rmscene .rmi');if(ri&&!RM_EDIT){const R=rmS();const it=R.items.find(x=>x.id===+ri.dataset.rmi);if(it&&RM_BOX.includes(it.k)){e.preventDefault();e.stopImmediatePropagation();rmOpenItem(ri,it.k,1700);
    const ci=ri.dataset.cat;if(ci!=null&&RM_SEEK){delete ri.dataset.cat;const el=document.querySelector(`#rmscene .rmc[data-rmc="${ci}"]`);if(el){el.classList.remove('rminside');setTimeout(()=>rmFound(el),250)}}
    else if(RM_SEEK)toast('여기는 비어 있어요');else if(ri.dataset.bhcat!=null&&typeof bhTap==='function')bhTap(ri);return}}
  const sc=e.target.closest('#hsscene');if(!sc)return;
  if(HS.seek){e.preventDefault();e.stopImmediatePropagation();const bi=e.target.closest('.hsi');if(bi&&RM_BOX.includes(bi.dataset.k)){rmOpenItem(bi,bi.dataset.k,1700);const ci=bi.dataset.cat;
      if(ci!=null){delete bi.dataset.cat;const el=sc.querySelector(`.hsc[data-rmc="${ci}"]`);if(el){el.style.zIndex=+bi.style.zIndex+2;setTimeout(()=>hsFound(el),250)}}else toast('여기는 비어 있어요');return}
    const hit=[...sc.querySelectorAll('.hsc.rmhid:not(.rminside)')].find(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left-8&&e.clientX<=r.right+8&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8});if(hit)hsFound(hit);return}
  {const bi=e.target.closest('.hsi');if(bi&&bi.dataset.bhcat!=null&&typeof bhTap==='function'){e.preventDefault();e.stopImmediatePropagation();bhTap(bi);return}}
  const t=e.target.closest('.hsc.shshy,[data-hsroom]');if(!t)return;e.preventDefault();e.stopImmediatePropagation();
  if(t.classList.contains('hsc')){const i=+t.dataset.rmc;const b=BRX[i];const bub=document.createElement('i');bub.className='jsbub jsmini';bub.textContent='💦';t.appendChild(bub);setTimeout(()=>bub.remove(),1600);toast(`${rmJ(b.n,'은','는')} 아직 낯설어해요. 공부하면 마음이 열려요`);return}
  const R=rmS();R.cur=+t.dataset.hsroom;R.zoom=true;HS.zoomAnim=1;RM_EDIT=false;save();render()},true);
window.addEventListener('click',e=>{const t=e.target.closest('[data-hsback],[data-hsseek],[data-rmtab="room"]');if(!t)return;const R=rmS();
  if(t.dataset.hsseek!=null){e.preventDefault();e.stopImmediatePropagation();hsSeek();return}
  if(t.dataset.hsback!=null){e.preventDefault();e.stopImmediatePropagation();R.zoom=false;RM_EDIT=false;RM_NEW=false;RM_SEEK=null;save();render();return}
  R.zoom=false;RM_NEW=false},true);
// 방을 만든 뒤에는 '고양이 고르기' 대신 집으로
window.addEventListener('click',e=>{const t=e.target.closest('[data-rmmk]');if(!t)return;setTimeout(()=>{if(RM_TAB==='cats'){RM_TAB='room';const R=rmS();R.zoom=false;render();toast('새 방이 생겼어요! 고양이들이 곧 놀러 갈 거예요')}},0)},true);
// ---------- 화면 붙이기 ----------
const _hsRoomHTML0=roomHTML;
roomHTML=function(){if(RM_TAB==='cats')RM_TAB='room';const R=rmS();let s=_hsRoomHTML0.apply(this,arguments);try{
  s=s.replace(/<button class="[^"]*" data-rmtab="cats">[^<]*<\/button>/,'');
  const i=s.indexOf('<div class="rmrooms">');if(RM_TAB!=='room'||i<0)return s;const j=s.indexOf('</div>',i)+6;
  s=s.slice(0,i)+s.slice(j);
  if(RM_NEW){s=s.replace(/<button class="rmshop" data-rmmk="(yard|attic)">.*?<\/button>/g,'');return s.replace('<div class="rmcoin">','<div class="hsback"><button data-hsback>← 우리 집으로</button><b>＋ 새 방</b></div><div class="rmcoin">')}
  if(!R.zoom){const k=s.lastIndexOf('</section>');s=s.slice(0,i)+hsBodyHTML()+s.slice(k);return s}
  const cur=rmCur(R);const n=rmLive().length;
  s=s.replace('<button class="rmbtn" data-rmtab="cats">🐱 식구 고르기</button>','');
  if(HS_SP.includes(cur.t))s=s.replace('<button class="rmbtn" data-rmdelroom>🗑 이 방 없애기</button>','');
  if(HS.zoomAnim){s=s.replace('<div class="rmscene" id="rmscene"','<div class="rmscene hszoomin" id="rmscene"');HS.zoomAnim=0}
  if(rmAll().length)s=s.replace('<div class="rmempty">아직 함께 사는 고양이가 없어요.<br>문제 세트를 풀고 숨은 고양이를 찾아 보세요!</div>','<div class="rmempty">지금은 이곳에 고양이가 없어요.<br>조금 기다리면 놀러 올 거예요 🐾</div>');
  if(cur.t==='attic')s=s.replace(/(<div class="rmscene[^"]*" id="rmscene">)/,'$1<i class="hsroof"></i>');
  return s.slice(0,i)+`<div class="hsback"><button data-hsback>← 우리 집으로</button><b>${RM_RT[cur.t].e} ${esc(cur.name)}</b><span>${n?`지금 고양이 ${n}마리가 있어요`:'지금은 아무도 없어요'}</span></div>`+s.slice(i)}catch(e){console.warn('house',e);return s}};
const _hsWander0=rmWander;
rmWander=function(){clearInterval(HS.zt);clearInterval(HS.T);if(RM_TAB==='room'&&document.getElementById('hsscene')){clearInterval(RM_T);hsStart();return}
  const r=_hsWander0.apply(this,arguments);if(RM_TAB==='room'&&rmS().zoom&&document.getElementById('rmscene'))HS.zt=setInterval(hsZoomTick,7000);return r};
