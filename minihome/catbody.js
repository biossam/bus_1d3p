// ===== CATBODY: 품종마다 몸집·체형·다리·꼬리·털·무늬·성격이 달라요 =====
// sz 크기, bd 체형(chub 통통 / slim 날씬 / big 크고 듬직), lg 다리(short/long), tl 꼬리(bushy 풍성 / thin 가는 / stub 짧은 / none 없음 / ring 고리무늬 / curl 곱슬), tm 성격(act 활발 / calm 느긋)
const CAT_KEY=[
 ['셀커크',{bd:'chub',tm:'calm',tl:'curl'}],['라펌',{tl:'curl'}],['데본',{sz:.9,bd:'slim',tl:'curl',tm:'act'}],['코니시',{sz:.92,bd:'slim',lg:'long',tl:'curl',tm:'act'}],
 ['메인쿤',{sz:1.3,bd:'big',tl:'ring'}],['노르웨이',{sz:1.2,bd:'big',tl:'ring'}],['시베리안',{sz:1.18,bd:'big'}],['랙돌',{sz:1.2,bd:'big',tm:'calm'}],['라가머핀',{sz:1.18,bd:'big',tm:'calm'}],
 ['히말라얀',{bd:'chub',tm:'calm'}],['페르시안',{bd:'chub',tm:'calm'}],['엑조틱',{bd:'chub',tm:'calm'}],['브리티시',{sz:1.08,bd:'chub',tm:'calm'}],['샤르트뢰',{sz:1.1,bd:'chub',tm:'calm'}],
 ['스코티시',{bd:'chub',tm:'calm'}],['하이랜드 폴드',{bd:'chub',tm:'calm'}],['버먼',{bd:'big',tm:'calm'}],['네벨룽',{bd:'slim',tm:'calm'}],
 ['오리엔탈',{bd:'slim',lg:'long',tl:'thin',tm:'act'}],['컬러포인트',{bd:'slim',lg:'long',tl:'thin',tm:'act'}],['발리니즈',{bd:'slim',lg:'long',tm:'act'}],['자바니즈',{bd:'slim',lg:'long',tm:'act'}],['샴',{bd:'slim',lg:'long',tl:'thin',tm:'act'}],['타이',{bd:'slim',tm:'act'}],
 ['아비시니안',{bd:'slim',lg:'long',tm:'act'}],['소말리',{bd:'slim',tm:'act'}],['싱가푸라',{sz:.8,bd:'slim'}],['벵골',{sz:1.05,lg:'long',tm:'act'}],['오시캣',{sz:1.05,lg:'long',tm:'act'}],['이집션',{bd:'slim',lg:'long',tm:'act'}],
 ['사바나',{sz:1.15,bd:'slim',lg:'long',tm:'act'}],['세렝게티',{bd:'slim',lg:'long',tm:'act'}],['차우시',{sz:1.18,bd:'slim',lg:'long',tm:'act'}],['치토',{sz:1.2,tm:'act'}],['토이거',{tm:'act'}],
 ['밤비노',{sz:.85,bd:'slim',lg:'short',tl:'thin',tm:'act'}],['스핑크스',{bd:'slim',tl:'thin',tm:'act'}],['돈스코이',{bd:'slim',tl:'thin',tm:'act'}],['피터볼드',{bd:'slim',lg:'long',tl:'thin',tm:'act'}],['레브코이',{bd:'slim',lg:'long',tl:'thin'}],['엘프',{bd:'slim',tl:'thin',tm:'act'}],
 ['먼치킨',{sz:.9,lg:'short'}],['민우엣',{sz:.88,lg:'short'}],['스쿠컴',{sz:.82,lg:'short',tl:'curl'}],['맹크스',{bd:'chub',tl:'none'}],['킴릭',{bd:'chub',tl:'none'}],['밥테일',{sz:1.05,tl:'stub'}],['픽시밥',{sz:1.12,tl:'stub'}],
 ['터키시 반',{sz:1.1,tm:'act'}],['터키시 앙고라',{bd:'slim',tm:'act'}],['라이코이',{bd:'slim',tl:'thin',tm:'act'}],['버미즈',{bd:'chub',tm:'act'}],['봄베이',{bd:'chub'}],['통키니즈',{tm:'act'}],['러시안 블루',{bd:'slim'}],['하바나',{bd:'slim'}],['아메리칸 숏헤어',{bd:'chub'}]];
// 품종별 크기: 실제 몸무게(보통 4~5kg = 1)에 맞춰 눈에 띄게
const CAT_SZ=[['메인쿤',1.5],['사바나',1.42],['랙돌',1.4],['노르웨이',1.36],['라가머핀',1.34],['시베리안',1.32],['차우시',1.34],['치토',1.34],['터키시 반',1.26],['픽시밥',1.26],
 ['브리티시',1.22],['샤르트뢰',1.22],['아메리칸 밥테일',1.2],['쿠릴리안',1.18],['하이랜드',1.12],['셀커크',1.12],['버먼',1.12],['스노우슈',1.1],['벵골',1.14],['세렝게티',1.1],['오시캣',1.1],['네벨룽',1.08],['아메리칸 숏헤어',1.08],['페르시안',1.06],['히말라얀',1.06],['토이거',1.04],
 ['싱가푸라',.66],['스쿠컴',.68],['밤비노',.7],['민우엣',.78],['먼치킨',.8],['데본',.82],['코니시',.86],['코랏',.88],['라펌',.88],['하바나',.9],['발리니즈',.9],['자바니즈',.9],['오리엔탈',.92],['컬러포인트',.9],['재패니즈',.9],['아메리칸 컬',.9],['소코케',.9],['라이코이',.9],['피터볼드',.9],
 ['샴',.92],['카오 마니',.92],['레브코이',.92],['아비시니안',.92],['통키니즈',.92],['소말리',.94],['러시안 블루',.94],['봄베이',.94],['버미즈',.94],['타이',.94],['스핑크스',.94],['엘프',.96],['이집션',.96],['맹크스',.96]];
function catSty(T){return T.sz===1?'':` style="scale:${T.sz};transform-origin:50% 100%"`}
function catTr(b){const f=b.f||'';const t=Object.assign({sz:1,bd:'mid',lg:'mid',tl:'mid',tm:'mid'},((CAT_KEY.find(([k])=>(b.n||'').includes(k))||[])[1])||{});
  if(t.tl==='mid'){if(f.includes('H'))t.tl='thin';else if(f.includes('S'))t.tl='stub';else if(f.includes('L'))t.tl='bushy';else if(f.includes('C'))t.tl='curl'}
  if(t.tl==='ring'&&!f.includes('L'))t.tl='mid';if(t.tl==='ring'||(t.tl==='mid'&&b.p==='t'&&f.includes('L')))t.tl=f.includes('L')?'ring':t.tl;
  {const z=CAT_SZ.find(([k])=>(b.n||'').includes(k));if(z)t.sz=z[1]}t.long=f.includes('L');t.curly=f.includes('C');t.bald=f.includes('H');t.wpaw=f.includes('W');return t}
function catTemper(b){return b?catTr(b).tm:'mid'}
// 꼬리
function catTail(b,T,d){const O=RM_OL;const tc=(b.p==='p'||b.p==='v')?b.d:b.b;
  if(T.tl==='none')return '';
  if(T.tl==='stub'){const m=d.match(/^M([\d.-]+) ([\d.-]+)/);const x=+m[1],y=+m[2];return `<circle cx="${x+1}" cy="${y-1}" r="3.4" fill="${tc}" stroke="${O}" stroke-width="1.4"/>`}
  const w=T.tl==='bushy'||T.tl==='ring'?7.4:T.tl==='thin'?2:3.4;let s=`<g class="rmtail"><path d="${d}" stroke="${O}" stroke-width="${w+2}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${tc}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  if(T.tl==='ring')s+=`<path d="${d}" stroke="${b.d}" stroke-width="${w}" fill="none" stroke-dasharray="2.2 3.2" stroke-linecap="butt" opacity=".75"/>`;
  else if(b.p==='t'||b.p==='d')s+=`<path d="${d}" stroke="${b.d}" stroke-width="${w*.9}" fill="none" stroke-dasharray="1.6 3.4" opacity=".55"/>`;
  return s+'</g>'}
// 몸통 무늬·털
function catMarks(b,T,cx,cy,rx,ry){const d=b.d;let s='';const id='cb'+Math.random().toString(36).slice(2,8);
  if(b.p==='t')s+=[-.45,-.05,.35].map(k=>`<path d="M${cx+rx*k} ${cy-ry*.95}q${rx*.12} ${ry*.6} 0 ${ry*1.05}" stroke="${d}" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>`).join('');
  if(b.p==='d')s+=[[-.5,-.3],[.05,-.5],[.45,-.15],[-.15,.2],[.35,.35]].map(([a,c])=>`<ellipse cx="${cx+rx*a}" cy="${cy+ry*c}" rx="1.7" ry="1.3" fill="${d}" opacity=".8"/>`).join('');
  if(b.p==='b'||b.p==='v'||T.wpaw||b.p==='x')s+=`<ellipse cx="${cx-rx*.35}" cy="${cy+ry*.25}" rx="${rx*.45}" ry="${ry*.6}" fill="#fff" opacity="${b.p==='x'?.35:.9}"/>`;
  if(T.bald)s+=`<path d="M${cx-rx*.5} ${cy-ry*.3}q3 -2 6 0M${cx-rx*.3} ${cy+ry*.1}q3 -2 6 0" stroke="${d}" stroke-width=".9" fill="none" opacity=".7"/>`;
  if(T.curly)s+=`<path d="M${cx-rx*.6} ${cy-ry*.2}q1.5-2 3 0t3 0t3 0t3 0M${cx-rx*.4} ${cy+ry*.3}q1.5-2 3 0t3 0t3 0" stroke="${d}" stroke-width=".9" fill="none" opacity=".7"/>`;
  return s?`<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">${s}</g>`:''}
function catFluff(b,cx,cy,rx,ry){const O=RM_OL;let s='';for(let k=0;k<7;k++){const a=Math.PI*(.15+k*.7/6);const x=cx+Math.cos(a)*rx*.98,y=cy+Math.sin(a)*ry*.98;s+=`<circle cx="${x}" cy="${y}" r="2.4" fill="${b.b}" stroke="${O}" stroke-width="1.2"/>`}
  return s+`<ellipse cx="${cx}" cy="${cy}" rx="${rx-1}" ry="${ry-1}" fill="${b.b}"/>`}
function catScale(T,inner){return inner}
rmCat=function(b){const O=RM_OL;const T=catTr(b);
  const bd={chub:[13.5,10],slim:[10.3,8.2],big:[13,9.6],mid:[12,9]}[T.bd];const lift=T.lg==='long'?3.4:T.lg==='short'?-1.6:0;
  const cx=20,cy=40-lift,rx=bd[0]+(T.lg==='short'?1.6:0),ry=bd[1]-(T.lg==='short'?.8:0);const legTop=cy+ry*.55;const pawC=b.p==='p'?b.d:T.wpaw?'#fff':null;
  const legs=`<path d="M${cx-7} ${legTop}V48M${cx+7} ${legTop}V48" stroke="${O}" stroke-width="4.6" stroke-linecap="round"/><path d="M${cx-7} ${legTop}V48M${cx+7} ${legTop}V48" stroke="${b.b}" stroke-width="2.8" stroke-linecap="round"/>${pawC?`<path d="M${cx-7} 47.4v.6M${cx+7} 47.4v.6" stroke="${pawC}" stroke-width="2.8" stroke-linecap="round"/>`:''}`;
  const tail=catTail(b,T,`M${cx+rx-2} ${cy+2}c9 0 10-10 5-13`);
  const body=(T.long?catFluff(b,cx,cy,rx,ry):`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${b.b}" stroke="${O}" stroke-width="1.6"/>`)+catMarks(b,T,cx,cy,rx,ry);
  const ruff=T.long?`<g fill="#fff" opacity=".55"><circle cx="${cx-3}" cy="${cy-ry+5}" r="3.4"/><circle cx="${cx+2}" cy="${cy-ry+5.5}" r="3.2"/><circle cx="${cx-.5}" cy="${cy-ry+8.5}" r="3"/></g>`:'';
  const head=`<g transform="translate(1,${-1-lift}) scale(.95)">${bFace(b)}</g>`;
  return `<svg viewBox="-2 -2 44 54" class="ct-${T.tm}"${catSty(T)}>${catScale(T,tail+legs+body+ruff+head,20,48)}</svg>`};
const _cbPose0=rmPose;
rmPose=function(b,pose){if(pose==='wave'||pose==='sit'||!['sleep','lie','stretch'].includes(pose))return _cbPose0(b,pose);const O=RM_OL;const T=catTr(b);
  const bd={chub:1.12,slim:.88,big:1.08,mid:1}[T.bd];const tl=d=>catTail(b,T,d);let inner;
  if(pose==='sleep'){const rx=16*bd,ry=7.5*(T.bd==='chub'?1.1:1);inner=`${tl('M6 46c-6 2-8-4-2-6')}${T.long?catFluff(b,22,44,rx,ry):`<ellipse cx="22" cy="44" rx="${rx}" ry="${ry}" fill="${b.b}" stroke="${O}" stroke-width="1.6"/>`}${catMarks(b,T,22,44,rx,ry)}<g transform="translate(5,15) scale(.72)">${bFace(b,true)}</g><text x="34" y="18" class="rmz">z</text><text x="38" y="11" class="rmz z2">z</text>`}
  else if(pose==='lie'){const rx=15*bd,ry=6.5*(T.bd==='chub'?1.12:1);inner=`${tl('M38 44c6 0 7-6 3-8')}${T.long?catFluff(b,24,44,rx,ry):`<ellipse cx="24" cy="44" rx="${rx}" ry="${ry}" fill="${b.b}" stroke="${O}" stroke-width="1.6"/>`}${catMarks(b,T,24,44,rx,ry)}<path d="M6 49h8M12 49h8" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(-3,13) scale(.78)">${bFace(b)}</g>`}
  else{inner=`${tl('M34 30c6-6 8-12 4-16')}<path d="M6 44c4-6 22-14 30-12 3 1 2 6-1 8-6 3-20 6-29 6z" fill="${b.b}" stroke="${O}" stroke-width="1.6"/>${catMarks(b,T,20,40,12,5)}<path d="M4 48h9M30 46v4" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(-6,20) scale(.68)">${bFace(b)}</g>`}
  return `<svg viewBox="-2 -2 44 54" class="ct-${T.tm}"${catSty(T)}>${catScale(T,inner,20,48)}</svg>`};
// 품종 특징 한 줄 (고양이 정보 창에 보여 줘요)
function catTraitText(b){const T=catTr(b);const a=[];if(T.sz>=1.3)a.push('몸집이 아주 커요');else if(T.sz>=1.1)a.push('몸집이 큰 편');else if(T.sz<=.82)a.push('아주 작은 고양이');else if(T.sz<.95)a.push('작은 편');
  if(T.lg==='short')a.push('다리가 짧아요');if(T.lg==='long')a.push('다리가 길고 늘씬해요');if(T.bd==='chub')a.push('통통하고 동글동글');if(T.bd==='slim'&&T.lg!=='long')a.push('날씬해요');
  if(T.tl==='none')a.push('꼬리가 없어요');if(T.tl==='stub')a.push('꼬리가 짧고 뭉툭해요');if(T.tl==='ring')a.push('풍성한 꼬리에 고리 무늬');else if(T.tl==='bushy')a.push('꼬리가 풍성해요');if(T.tl==='thin')a.push('꼬리가 가늘고 길어요');if(T.tl==='curl')a.push('곱슬 털');
  if(T.tm==='act')a.push('활발해서 자주 돌아다녀요');if(T.tm==='calm')a.push('느긋해서 잘 누워 있어요');return a.join(' · ')}
