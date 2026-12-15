# 고양이 하우스(house) + 장식(decor) + 품종 몸(catbody) + 좋은 가족 찾아 주기(adoptout)를 app.html에 붙여요. 여러 번 돌려도 같은 결과.
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1]
s=open(P,encoding='utf-8').read()
s=re.sub(r'\n?<!-- HOUSE:BEGIN -->.*?<!-- HOUSE:END -->','',s,flags=re.S)
# 본체 문자열 고치기 (이미 고쳤으면 건너뜀)
NR="R.rooms.filter(r=>r.t!=='yard'&&r.t!=='attic')"
REP=[("const RM_MAXROOM=8;","const RM_MAXROOM=10;"),
 ("const cost=R.rooms.length<2?0:3;","const cost="+NR+".length<2?0:3;"),
 ("${R.rooms.length>1?'<button class=\"rmbtn\" data-rmdelroom>","${"+NR+".length>1?'<button class=\"rmbtn\" data-rmdelroom>"),
 ("const PT_TOYS=['🪶','🔴','🫧','🐭','⚽','🦋'],PT_SNACKS=['🍡','🥫','🍗','🥛'];","const PT_TOYS=['🪶','🔴','🫧','🐭','⚽','🦋'],PT_SNACKS=['🥣','🐟','🐔','💧'];"),
 ("snack:['🍰 간식 시간','나는 고양이 간식, 집사는 딸기 우유'","snack:['🐟 간식 시간','나는 고양이 간식, 집사는 딸기 우유'"),
 ("PT_SNACKS=['🐟','🥫','🐔','🥛'];","PT_SNACKS=['🥣','🐟','🐔','💧'];"),
 ("'🍡 간식 줄게!'","'🐟 간식 줄게!'"),
 ("treat:['🍗 칭찬 간식 주기'","treat:['🐟 칭찬 간식 주기'"),
 ("if(fx==='treat'){shFx('🍗'","if(fx==='treat'){shFx('🐟'"),
 ("ask(catBig(b),esc(b.n),esc(b.t)+`<br><b>💗 친밀도 ${lv}</b>`","ask(catBig(b),esc(b.n),esc(b.t)+(typeof catTraitText==='function'?`<span class=\"cttrait\"><i class=\"ctbody\">${rmCat(b)}</i>${catTraitText(b)||'보통 몸집의 고양이'}</span>`:'')+`<b>💗 친밀도 ${lv}</b>`"),
 ("만들었어요! 이 방에서 살 고양이를 골라 주세요","만들었어요! 고양이들이 곧 놀러 갈 거예요"),
 ("['box','plant','sofa','shelf','lamp','tower','bed','fish','desk','bathtub','washer','basket'].includes(it.k)","['box','plant','sofa','shelf','lamp','tower','bed','fish','desk','bathtub','washer','basket','tower2','tower3','tower4','tunnel','fireplace','piano','drawer','bigplant','tree','bench','oldchair','flowerbed'].includes(it.k)"),
]
for a,b in REP:
    if b in s: continue
    n=s.count(a)
    if n==0: print('WARN not found:',a[:60]); continue
    s=s.replace(a,b)
# 상점에 마당·다락방 전용 벽지·바닥(c:9)은 안 보이게
s=s.replace("${Object.entries(RM_WALL).map(","${Object.entries(RM_WALL).filter(([k,o])=>o.c<9).map(").replace("${Object.entries(RM_FLOOR).map(","${Object.entries(RM_FLOOR).filter(([k,o])=>o.c<9).map(")
css=open(D+'/house.css',encoding='utf-8').read()
js='\n'.join(open(D+'/'+f,encoding='utf-8').read() for f in ['decor.js','catbody.js','adoptout.js','house.js','behave.js'])
js+="\ntry{if(typeof VIEW!=='undefined'&&VIEW==='room')render()}catch(e){}\n"
assert not re.search(r'</script',js,re.I)
blk='\n<!-- HOUSE:BEGIN --><style>'+css+'</style><script>'+js+'</script><!-- HOUSE:END -->'
assert s.rstrip().endswith('</body></html>')
s=s.rstrip()[:-len('</body></html>')]+blk+'</body></html>'
open(P,'w',encoding='utf-8').write(s);print('ok',len(s))
