import html,sys
from verrou import *
from codes import MOTS
OUT=sys.argv[1]; SRC='/home/claude/source_techno'
S=json.load(open(OUT+'/_outils/dossiers.json')); assert len(set(map(lambda m:net(m),MOTS.values())))==len(MOTS)
for c,d in [*S.items(),('CCF1','ccf1')]:
    t=html.unescape(re.search(r'<title>(.*?)</title>',open(f'{SRC}/{d}/index.html').read()).group(1)); t=re.sub(r'^S[\d.]+ ','',t)
    if c=='CCF1': t='Livret de révision du CCF 1'
    verrouille(f'{SRC}/{d}',f'{OUT}/techno/{d}',d,t,mots=MOTS[c],**(dict(quoi='Il ouvre le livret et la liste des cours à réviser.') if c=='CCF1' else {}))
print(len(S)+1,'dossiers fermés')
