
// ===== 문제 검토 수정 (2026-11-26) =====
(function(){try{
  const IS='⁣';
  // 1) 다른 문항 번호를 가리키던 문제: 문제를 따로 풀어도 뜻이 통하게
  const R=[
    ['sg2',5,'q','1번 문항의 타원의','타원 {{x^{2}§16}} + {{y^{2}§4}} = 1의'],
    ['sg2',8,'q','4번 문항의 타원 위의 점 P에 대하여','타원 {{x^{2}§36}} + {{y^{2}§20}} = 1의 두 초점을 F, F′이라 할 때, 타원 위의 점 P에 대하여'],
    ['sg2',8,'s','4번의 결과를 그대로 이어 쓰는 문제입니다.','‾{PF} + ‾{PF′} = 2a = 12를 먼저 떠올리면 바로 풀립니다.'],
    ['sg3',5,'q','1번 문항의 쌍곡선의','쌍곡선 {{x^{2}§4}} − {{y^{2}§5}} = 1의'],
    ['sg5',11,'q','5번 문항과 같은 상황에서 ','평면 α 밖의 점 P에서 평면 α에 내린 수선의 발을 O, 점 O에서 평면 α 위의 직선 l에 내린 수선의 발을 H라 하자. '],
    ['sg5',11,'s','5번과 같은 삼수선 장면, 이번에는 다른 변을 구합니다.','삼수선 장면에서 이번에는 빗변이 아닌 다른 변을 구합니다.'],
    ['sg1',10,'s','4번, 6번 문항이 이 방법의 예라는 점을 들면 좋습니다.','"초점까지의 거리가 6인 점의 x좌표" 같은 문제를 예로 들면 좋습니다.'],
    ['sg3',8,'s','1번과 같은 방법입니다.','쌍곡선의 초점 → c^{2} = a^{2} + b^{2}로 구합니다.'],
    ['sg3',12,'s','(예제 4)',''],
    ['sg4',5,'s','1번과 같은 절차, 위로 열린 포물선입니다.','기울기가 주어진 접선 → y = x + n으로 두고 대입 후 D = 0. 위로 열린 포물선입니다.'],
    ['sg4',12,'s','8번과 같은 절차, 타원입니다.','접할 때의 상수 → 대입 후 D = 0. 타원입니다.'],
    ['sg4',13,'s','(공통수학2 유형 1)','(공통수학2 두 직선의 수직 조건)'],
    ['sg6',5,'s','1번과 같은 규칙입니다.','xy평면 위로의 정사영과 같은 규칙입니다.'],
    ['sg7',10,'s','(유형 5)','(한낮의 그림자론)']];
  R.forEach(([cid,i,k,a,b])=>{const p=C[cid]&&C[cid].pr[i];if(p&&typeof p[k]==='string'&&p[k].includes(a))p[k]=p[k].replace(a,b)});
  // 2) 형광펜(==…==)이 수식 때문에 조각조각 끊긴 것을 하나로 잇기
  const glueQ=s=>{if(typeof s!=='string'||(s.match(/==/g)||[]).length<=2)return s;const a=s.indexOf('=='),b=s.lastIndexOf('==');return s.slice(0,a+2)+s.slice(a+2,b).replace(/==/g,'')+s.slice(b)};
  const glueSum=s=>{if(typeof s!=='string'||!s.includes('=='))return s;const t=s.replace(/==/g,'');return t.replace(/"([^"]{1,80})"/g,'=="$1"==')};
  for(const cid in C){const c=C[cid];(c.pr||[]).forEach(p=>{if(typeof p.q==='string'&&p.q.charCodeAt(0)===0x2063)p.q=glueQ(p.q)});
    if(Array.isArray(c.sum))c.sum=c.sum.map(s=>typeof s==='string'&&s.charCodeAt(0)===0x2063?glueSum(s):s)}
}catch(e){console.warn('content fix',e)}})();
// 3) 숫자를 바꿔 만드는 문제의 조사(을/를, 와/과, 으로/로 …)를 앞 글자 소리에 맞게
(function(){try{
  const BAT={'0':1,'1':2,'2':0,'3':1,'4':0,'5':0,'6':1,'7':2,'8':2,'9':0,l:2,m:1,n:1,r:2}; // 0 받침 없음, 1 받침, 2 ㄹ받침
  const kind=ch=>{if(/[가-힣]/.test(ch)){const c=(ch.charCodeAt(0)-0xAC00)%28;return c===0?0:c===8?2:1}return BAT[ch.toLowerCase()]||0};
  const last=w=>{let s=w.replace(/[\s)\]}⟧']+$/,'');return s.slice(-1)};
  const fix=t=>typeof t!=='string'?t:t.replace(/([0-9A-Za-z가-힣)\]}⟧'])(을\(를\)|은\(는\)|이\(가\)|와\(과\)|\(으\)로|을|를|은|는|이|가|와|과|으로|로)(?=[\s,.?!]|$)/g,(m,ch,j,off,str)=>{
    if(/[가-힣]/.test(ch)&&!/\(/.test(j))return m; // 한글 낱말 뒤 조사는 그대로
    let c=ch;if(/[)\]}⟧]/.test(ch)){const pre=str.slice(0,off);let d=0,i=pre.length-1;for(;i>=0;i--){const x=pre[i];if(/[)\]}⟧]/.test(x))d++;else if(/[(\[{⟦]/.test(x)){if(d===0)break;d--}}c=last(pre.slice(0,i))||ch;const inner=pre.slice(i+1);if(/\d$/.test(inner))c=inner.slice(-1)}
    const k=kind(c);const base=j.replace(/[()]/g,'');const P={'을를':['를','을','을'],'은는':['는','은','은'],'이가':['가','이','이'],'와과':['와','과','과'],'으로':['로','으로','로'],'로':['로','으로','로'],'을':['를','을','을'],'를':['를','을','을'],'은':['는','은','은'],'는':['는','은','은'],'이':['가','이','이'],'가':['가','이','이'],'와':['와','과','과'],'과':['와','과','과']};
    const opt=P[base]||P[j];if(!opt)return m;if((j==='이'||j==='가')&&!/[0-9)]/.test(ch))return m;return ch+opt[k]});
  const nfix=t=>t.replace(/(n\([^()]*\))(은|는)(?=[\s,.?!]|$)/g,'$1는').replace(/(n\([^()]*\))(이|가)(?=[\s,.?!]|$)/g,'$1가').replace(/(n\([^()]*\))(을|를)(?=[\s,.?!]|$)/g,'$1를'); // n(A ∪ B)는: 에이·비·씨·유로 읽어 받침 없음
  for(const k in GEN){const g=GEN[k];GEN[k]=function(){const p=g.apply(this,arguments);if(p&&typeof p.q==='string')p.q=nfix(fix(p.q));return p}}
}catch(e){console.warn('josa fix',e)}})();
