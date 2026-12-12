// ===== ADOPT-OUT: 2단계 '좋은 가족 찾아 주기' =====
// 보호소 6마리가 모두 가족이 되면 새 고양이가 와요. 공부로 마음을 열어 준 뒤, 그 고양이에게 꼭 맞는 입양 가족을 찾아 보내요.
const SH_CATS2=[
 {i:156,n:'보리',b:'#D8B48A',d:'#9A6B3E',e:'g',p:'t',ear:'n',f:'',need:'company',fam:'remote',bad:['busy','nabi'],t:'편의점 앞에서 매일 밥을 얻어먹던 길고양이예요. 사람을 좋아해서 혼자 있으면 외로워해요.'},
 {i:157,n:'하늘이',b:'#C9CED6',d:'#7D8593',e:'y',p:'s',ear:'n',f:'',need:'quiet',fam:'grandma',bad:['kids','move'],t:'나이가 많은 할머니 고양이예요. 시끄러운 소리를 싫어하고 하루 대부분을 창가에서 자요.'},
 {i:158,n:'모모',b:'#F2C9A0',d:'#E08A3C',e:'g',p:'t',ear:'n',f:'',need:'active',fam:'kids',bad:['busy','grandma'],t:'호기심이 많아서 커튼을 타고 올라가요. 마음껏 뛰어놀 공간과 놀아 줄 사람이 필요해요.'},
 {i:159,n:'단비',b:'#6B5A4E',d:'#3E322A',e:'y',p:'s',ear:'n',f:'',need:'steady',fam:'uncle',bad:['move','kids'],t:'한쪽 눈이 잘 안 보이지만 소리와 냄새로 길을 다 외워요. 가구 자리가 자주 바뀌지 않는 집이 좋아요.'},
 {i:160,n:'쿠키',b:'#FFFFFF',d:'#C98A55',e:'g',p:'w',ear:'n',f:'',need:'friend',fam:'nabi',bad:['busy','grandma'],t:'아기 고양이 남매 중 막내예요. 다른 고양이와 함께 지내면 더 편안해해요.'},
 {i:161,n:'라떼',b:'#E8D5BE',d:'#A07A58',e:'g',p:'d',ear:'n',f:'',need:'gentle',fam:'teacher',bad:['kids','move'],t:'사람 손을 무서워했지만, 천천히 기다려 주면 먼저 다가와요.'}];
const AO_NEED={company:'사람이 오래 같이 있어 주는 집',quiet:'조용하고 차분한 집',active:'넓게 뛰어놀고 자주 놀아 주는 집',steady:'가구 자리와 생활이 자주 바뀌지 않는 집',friend:'다른 순한 고양이가 있는 집',gentle:'서두르지 않고 기다려 주는 집'};
const AO_FAM=[
 {k:'grandma',n:'마당 있는 할머니 댁',e:'👵',d:'조용한 단독주택에서 혼자 사세요. 하루 종일 집에 계시고, 손님이 거의 오지 않아요.',look:{skin:1,hair:'bun',hc:6,top:'tee',tc:3,pc:2,acc:'glasses',face:'smile',hold:'none'}},
 {k:'remote',n:'집에서 일하는 부부',e:'💻',d:'두 사람 모두 집에서 일해서 하루 종일 고양이 곁에 있어요.',look:{skin:0,hair:'short',hc:0,top:'tee',tc:1,pc:0,acc:'none',face:'smile',hold:'none'}},
 {k:'kids',n:'초등학생 남매네',e:'🧒',d:'넓은 거실에 캣타워가 있고, 남매가 매일 낚싯대로 놀아 줘요. 친구들이 자주 놀러 와서 시끌벅적하고 장난감이 바닥에 자주 흩어져 있어요.',look:{skin:2,hair:'pony',hc:1,top:'hoodie',tc:4,pc:1,acc:'none',face:'happy',hold:'none'}},
 {k:'nabi',n:'고양이 나비와 사는 언니',e:'🐈',d:'순하고 나이 많은 고양이 \'나비\'가 함께 살아요. 언니는 낮에 회사에 가요.',look:{skin:0,hair:'long',hc:2,top:'dress',tc:5,pc:0,acc:'ribbon',face:'smile',hold:'none'}},
 {k:'teacher',n:'은퇴한 선생님 부부',e:'📚',d:'겁 많은 고양이를 키워 본 적이 있어서, 고양이가 먼저 다가올 때까지 느긋하게 기다려 줘요.',look:{skin:1,hair:'side',hc:6,top:'suit',tc:2,pc:2,acc:'glasses',face:'smile',hold:'none'}},
 {k:'uncle',n:'같은 집에 20년째 사는 아저씨',e:'🏠',d:'이사 계획이 없고, 가구 자리를 거의 바꾸지 않아요. 집이 늘 깔끔하게 정돈돼 있어요.',look:{skin:3,hair:'buzz',hc:0,top:'tee',tc:7,pc:1,acc:'none',face:'smile',hold:'none'}},
 {k:'busy',n:'바쁜 회사원 삼촌',e:'💼',d:'고양이를 정말 좋아하지만, 아침 일찍 나가서 밤늦게 들어와요. 고양이가 혼자 있는 시간이 길어요.',look:{skin:1,hair:'short',hc:0,top:'suit',tc:7,pc:1,acc:'none',face:'smile',hold:'none'}},
 {k:'move',n:'자주 이사하는 대학생 형',e:'🎒',d:'1년마다 다른 동네로 이사하고, 방 구조도 자주 바꿔요. 친구들이 자주 놀러 와요.',look:{skin:2,hair:'spiky',hc:0,top:'hoodie',tc:2,pc:1,acc:'none',face:'happy',hold:'none'}}];
const AO_CHIPS=['애교쟁이','겁쟁이','장난꾸러기','잠꾸러기','먹보','수다쟁이','얌전이','호기심쟁이','무릎냥이','깔끔쟁이'];
const AO_WHY={company:'혼자 있으면 외로워하니까, 하루 종일 곁에 있어 줄 수 있는 가족이 좋아요.',quiet:'시끄러운 소리를 싫어하는 나이 많은 고양이라, 조용한 집이 맞아요.',active:'에너지가 넘쳐서, 넓은 공간에서 매일 놀아 주는 가족이 맞아요.',steady:'눈이 잘 안 보여서 길을 외워 다녀요. 이사나 가구 바꾸기가 없는 집이 안전해요.',friend:'다른 고양이와 있을 때 편안해하니, 순한 고양이 친구가 있는 집이 좋아요. 언니가 회사에 가도 나비 언니가 곁에 있어요.',gentle:'사람 손을 무서워하니, 서두르지 않고 기다려 주는 가족이 좋아요.'};
const AO_LETTER={
 grandma:n=>`${rmJ(n,'은','는')} 요즘 마루 방석에서 낮잠을 자요. 마당에 참새가 오면 꼬리를 살랑살랑 흔들며 구경해요. 조용한 집이 마음에 드는지 골골 소리가 끊이지 않는단다. 좋은 인연을 이어 줘서 고마워요.`,
 remote:n=>`${rmJ(n,'이','가')} 우리가 일할 때 책상 위에 올라와서 키보드 옆에 꼭 붙어 있어요. 회의 중에 화면에 나와서 모두가 웃었어요. 외롭지 않게 잘 지내고 있어요!`,
 kids:n=>`${rmJ(n,'이','가')} 캣타워 꼭대기까지 한 번에 뛰어올라요! 학교 끝나고 낚싯대를 꺼내면 먼저 달려와요. 매일 같이 놀아서 우리도 ${n}도 행복해요.`,
 teacher:n=>`${rmJ(n,'은','는')} 처음 일주일 동안 소파 밑에서 나오지 않았어요. 우리는 매일 옆에서 책만 읽으며 기다렸지요. 오늘 아침, ${rmJ(n,'이','가')} 처음으로 무릎에 올라와 잠들었어요. 기다린 보람이 있네요.`,
 uncle:n=>`${rmJ(n,'은','는')} 벌써 집 안 길을 다 외웠어요. 밥그릇까지 한 번도 안 부딪히고 걸어가요. 가구는 앞으로도 그 자리에 둘게요. 걱정 말아요!`,
 nabi:n=>`처음 며칠은 방을 따로 쓰며 냄새부터 익혔어요. 지금은 ${rmJ(n,'이','가')} 나비 언니 옆에 붙어서 같이 그루밍을 해요. 둘이 꼭 진짜 자매 같아요.`};
let AO_STEP=null;
function aoBase(i){return SH_CATS2.find(c=>c.i===i)}
const _aoShBase0=shBase;shBase=function(i){return _aoShBase0(i)||aoBase(i)};
function aoS(){const H=shS();H.sent=H.sent||{};return H}
function aoStage2(){const H=shS();return SH_CATS.every(c=>H.adopted[c.i])}
function aoFam(k){return AO_FAM.find(f=>f.k===k)}
function aoBest(c){return aoFam(c.fam)}
function aoApplicants(c){const all=[c.fam,...c.bad].map(aoFam);const r=c.i%3;return all.slice(r).concat(all.slice(0,r))}
function aoReadyLetters(){const H=aoS();const t=today();return Object.entries(H.sent).filter(([i,s])=>t>s.d&&!s.read).map(([i])=>+i)}
function aoLetterHTML(){const ls=aoReadyLetters();if(!ls.length)return '';const b=shBreed(ls[0]);const s=aoS().sent[ls[0]];const F=aoFam(s.fam);
  return `<div class="shev aolet"><span class="shevi">💌</span><span><b>${esc(b.n)}</b>의 새 가족(${esc(F.n)})에게서 편지가 왔어요!</span><button class="cambig" data-aoletter="${ls[0]}">편지 읽기</button></div>`}
function aoLetterScene(b,F){const fam=jsSvg(F.look,0,'wave');return `<div class="aoscene aos-${F.k}"><div class="aoroom"></div><div class="aofam">${fam}</div><div class="aocat">${rmCat(b)}</div>${F.k==='nabi'?`<div class="aocat aonabi">${rmCat({b:'#F5EFE6',d:'#9A9488',e:'y',p:'k',ear:'n',f:''})}</div>`:''}<i class="aoh">💗</i><i class="aoh h2">💗</i></div>`}
function aoOpenLetter(i){const H=aoS();const s=H.sent[i];if(!s)return;const b=shBreed(i);const F=aoFam(s.fam);s.read=1;save();
  ask(aoLetterScene(b,F),`💌 ${esc(F.n)}에서 온 편지`,`<p class="aotxt">${esc(AO_LETTER[F.k](b.n))}</p><small>${esc(b.n)}의 졸업 앨범에 저장했어요.</small>`,[],'닫기');setTimeout(()=>{if(VIEW==='room')render()},50)}
function aoCardHTML(b,chips){return `<div class="aocard"><div class="aocardh">🏡 가족을 찾아요</div>${shFace(b,84)}<b>${esc(b.n)}</b><div class="aochips">${chips.map(c=>`<i>#${esc(c)}</i>`).join('')}</div><p>${esc(b.t)}</p><small>💡 ${esc(AO_NEED[b.need])}이 좋아요</small></div>`}
function aoBuilderHTML(){const H=aoS();const c=H.cur;const b=Object.assign({},shBreed(c.i),{need:aoBase(c.i).need});AO_STEP=AO_STEP||{step:1,chips:[],pick:null,msg:''};const S2=AO_STEP;
  if(S2.step===1)return `<div class="shcard sharp"><h3 class="shh">💌 ${esc(b.n)}의 입양 홍보 카드 만들기 <small>1/2</small></h3><p class="rmhint">${esc(b.n)}와 지낸 며칠을 떠올리며 성격을 2개 골라 주세요. 카드를 본 가족들이 입양 신청을 보내요.</p>
    <div class="aochipsel">${AO_CHIPS.map(t=>`<button class="${S2.chips.includes(t)?'on':''}" data-aochip="${t}">#${t}</button>`).join('')}</div>${aoCardHTML(b,S2.chips)}
    <div class="cambtns"><button class="cambig" data-aonext ${S2.chips.length===2?'':'disabled'}>입양 신청 받기 →</button><button class="cambtn" data-aoback>나중에 할게요</button></div></div>`;
  const apps=aoApplicants(b);
  return `<div class="shcard sharp"><h3 class="shh">💌 입양 신청이 왔어요 <small>2/2</small></h3><p class="rmhint">세 가족 모두 좋은 분들이에요. 그중에서 <b>${esc(b.n)}</b>에게 가장 잘 맞는 가족을 골라 주세요. 힌트: ${esc(b.n)}에게는 <b>${esc(AO_NEED[b.need])}</b>이 필요해요.</p>
    <div class="aoapps">${apps.map(F=>`<button class="aoapp ${S2.pick===F.k?'on':''}" data-aopick="${F.k}"><span class="aofimg">${jsSvg(F.look,0,'stand')}</span><span><b>${F.e} ${esc(F.n)}</b><small>${esc(F.d)}</small></span></button>`).join('')}</div>
    ${S2.msg?`<div class="aomsg ${S2.ok?'ok':''}">${S2.msg}</div>`:''}
    <div class="cambtns">${S2.ok?`<button class="cambig" data-aosend>🏡 ${esc(aoFam(S2.pick).n)}에 보내기</button>`:''}<button class="cambtn" data-aoprev>← 카드 다시 보기</button></div></div>`}
function aoStage2HTML(){const H=aoS();const c=H.cur;const R=rmS();const nS=Object.keys(H.sent).length;
  const list=SH_CATS2.map(b0=>{const s=H.sent[b0.i];const b=shBreed(b0.i);const now=c&&c.i===b0.i;const F=s&&aoFam(s.fam);
    return `<div class="shit ${s?'done':''} ${now?'now':''}">${shFace(b,54)}<b>${esc(b.n)}</b><small>${s?`💌 ${esc(F.n)}에서 새 삶을 시작했어요`:esc(b0.t)}</small>${s?(s.read?`<button class="rmbtn" data-aoreread="${b0.i}">편지 다시 보기</button>`:'<em>편지를 기다려요</em>'):now?'<em>임시보호 중</em>':c?'<em class="off">다음 차례</em>':`<button class="rmbtn" data-shfoster="${b0.i}">임시보호 하기</button>`}</div>`}).join('');
  return `<div class="shcard ao2"><b>🌱 2단계: 좋은 가족 찾아 주기</b><p>보호소 고양이 6마리가 모두 ${esc(R.name||'나')}네 가족이 됐어요! 이번에 오는 고양이들은 우리 집에 데려오는 게 아니라, 돌보면서 <b>꼭 맞는 입양 가족</b>을 찾아 줘요. 한 집이 모든 동물을 데려올 수는 없지만, 좋은 가족과 이어 주는 것도 큰 도움이에요.</p><small>보낸 다음 날 새 가족에게서 편지가 와요 · ${nS}/${SH_CATS2.length}마리 졸업</small></div>
   <h3 class="shh">🌱 새로 온 보호소 고양이들 <small>${nS===SH_CATS2.length?'모두 좋은 가족을 찾았어요! 정말 고마워요 💗':'한 번에 한 마리씩 임시보호해요'}</small></h3><div class="shlist">${list}</div>`}
function aoAlbumHTML(){const H=aoS();const done=Object.entries(H.sent).filter(([i,s])=>s.read);if(!done.length)return '';
  return `<h3 class="shh">📸 졸업 앨범</h3><div class="aoalbum">${done.map(([i,s])=>{const b=shBreed(+i);const F=aoFam(s.fam);return `<button class="aopol" data-aoreread="${i}">${shFace(b,56)}<b>${esc(b.n)}</b><small>${F.e} ${esc(F.n)}</small><em>${esc(s.ds||'')}</em></button>`}).join('')}</div>`}
const _aoShTab0=shTabHTML;
shTabHTML=function(){const H=aoS();const c=H.cur;const out=c&&aoBase(c.i);if(out&&AO_STEP&&shReady(c))return aoBuilderHTML();let s=_aoShTab0.apply(this,arguments);if(SH_ADOPT)return s;
  if(out){s=s.replace('data-shadopt>🏡 입양하기','data-aostart>💌 좋은 가족 찾아 주기').replace('되면 입양할 수 있어요.','되면 꼭 맞는 입양 가족을 찾아 줄 수 있어요.')}
  if(aoStage2())s=s.replace('<h3 class="shh">🐾 보호소의 고양이들','<div class="aopre">'+aoLetterHTML()+'</div>'+aoStage2HTML()+'<h3 class="shh">🏡 가족이 된 보호소 고양이들');
  return s+aoAlbumHTML()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-aostart],[data-aochip],[data-aonext],[data-aoback],[data-aoprev],[data-aopick],[data-aosend],[data-aoletter],[data-aoreread]');if(!t)return;e.preventDefault();e.stopPropagation();const H=aoS();
  if(t.dataset.aoletter){aoOpenLetter(+t.dataset.aoletter);return}
  if(t.dataset.aoreread){const i=+t.dataset.aoreread;const s=H.sent[i];if(s){s.read=0;aoOpenLetter(i)}return}
  if(t.dataset.aostart!=null){AO_STEP={step:1,chips:[],pick:null,msg:''};return rmRender()}
  if(t.dataset.aoback!=null){AO_STEP=null;return rmRender()}
  if(!AO_STEP)return;
  if(t.dataset.aochip){const k=t.dataset.aochip;const a=AO_STEP.chips;if(a.includes(k))a.splice(a.indexOf(k),1);else{if(a.length>=2)a.shift();a.push(k)}return rmRender()}
  if(t.dataset.aonext!=null){if(AO_STEP.chips.length===2){AO_STEP.step=2;rmRender()}return}
  if(t.dataset.aoprev!=null){AO_STEP.step=1;AO_STEP.msg='';AO_STEP.ok=false;AO_STEP.pick=null;return rmRender()}
  if(t.dataset.aopick){const c=H.cur;const b=shBreed(c.i);const base=aoBase(c.i);const F=aoFam(t.dataset.aopick);AO_STEP.pick=F.k;const ok=aoBest(base)===F;AO_STEP.ok=ok;
    AO_STEP.msg=ok?`✅ 딱 맞는 가족이에요! ${AO_WHY[base.need]}`:`🤔 좋은 분들이지만 ${esc(b.n)}에게는 조금 힘들 수 있어요. ${esc(b.n)}에게 필요한 건 <b>${esc(AO_NEED[base.need])}</b>이에요. 가족 소개를 다시 읽고 골라 볼까요?`;return rmRender()}
  if(t.dataset.aosend!=null){const c=H.cur;if(!c||!AO_STEP.ok)return;const b=shBreed(c.i);const F=aoFam(AO_STEP.pick);H.sent[c.i]={fam:F.k,d:today(),ds:new Date().toLocaleDateString('ko-KR'),chips:AO_STEP.chips.slice()};
    try{if(H.follow===c.i)H.follow=null;if(H.ev&&H.ev.i===c.i)H.ev=null;shLog(`🏡 ${b.n} → ${F.n}로 입양`)}catch(x){}
    H.cur=null;AO_STEP=null;save();ask(shFace(b,96),`${esc(b.n)}, 잘 가! 🏡`,`${esc(F.n)}에서 새 삶을 시작해요. 내일 새 가족에게서 편지가 올 거예요.<br><small>지금까지 ${Object.keys(H.sent).length}마리에게 좋은 가족을 찾아 줬어요.</small>`,[],'닫기');rmRender();return}},true);
