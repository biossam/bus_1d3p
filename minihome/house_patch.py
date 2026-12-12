# 우리 집 전체 보기(house) + 좋은 가족 찾아 주기(adoptout)를 app.html 끝에 붙여요. 다시 돌려도 같은 결과가 나와요.
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1]
s=open(P,encoding='utf-8').read()
s=re.sub(r'\n?<!-- HOUSE:BEGIN -->.*?<!-- HOUSE:END -->','',s,flags=re.S)
css=open(D+'/house.css',encoding='utf-8').read();js=open(D+'/adoptout.js',encoding='utf-8').read()+'\n'+open(D+'/house.js',encoding='utf-8').read()
js+="\ntry{if(typeof VIEW!=='undefined'&&VIEW==='room')render()}catch(e){}\n"
assert not re.search(r'</script',js,re.I)
blk='\n<!-- HOUSE:BEGIN --><style>'+css+'</style><script>'+js+'</script><!-- HOUSE:END -->'
assert s.rstrip().endswith('</body></html>')
s=s.rstrip()[:-len('</body></html>')]+blk+'</body></html>'
open(P,'w',encoding='utf-8').write(s);print('ok',len(s))
