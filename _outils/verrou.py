# Chiffre un dossier de cours entier (page, PDF, jeux, vidéo). Codes et clés restent hors du dépôt, dans coffre.json.
import os,json,base64,hashlib,re,glob,secrets,unicodedata,shutil,sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
IT=600000; ITP=3000000; CJ='/home/claude/verrou/coffre.json'
MOTS='moulin seigle levain banneton fournil epi couche lame pelle miche mitron petrin buee grigne tamis fouet froment tourte cannelle amande noisette vanille cerise praline'.split()
b=lambda x:base64.b64encode(x).decode()
net=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower())).encode()
def ch(k,x): iv=os.urandom(12); return iv+AESGCM(k).encrypt(iv,x,None)
def code(n=1):
    w=[secrets.choice(MOTS)]
    while len(w)<n+1:
        x=secrets.choice(MOTS)
        if x not in w: w.append(x)
    return '-'.join([w[0],str(secrets.randbelow(900)+100)]+w[1:])
der=lambda c,s,i=IT:hashlib.pbkdf2_hmac('sha256',net(c),s,i,32)
import functools
derp=functools.lru_cache(None)(lambda c,s:der(c,bytes.fromhex(s),ITP))
def charge():
    if os.path.exists(CJ): return json.load(open(CJ))
    os.umask(0o077); C=dict(prof=dict(code=code(2),sel=os.urandom(16).hex(),cle=os.urandom(32).hex()),cours={}); json.dump(C,open(CJ,'w')); os.umask(0o022); return C
def verrouille(src,dst,id,titre,change=lambda h:h,mots=None,quoi='Il ouvre le cours, les fiches, la vidéo et le jeu.'):
    C=charge(); c=C['cours'].setdefault(id,dict(code=code(),sel=os.urandom(16).hex(),cle=os.urandom(32).hex(),titre=titre))
    if mots: c['code']=mots
    c['titre']=titre; json.dump(C,open(CJ,'w'),ensure_ascii=False,indent=1); os.chmod(CJ,0o600)
    K,M=bytes.fromhex(c['cle']),bytes.fromhex(C['prof']['cle']); s,sp=bytes.fromhex(c['sel']),bytes.fromhex(C['prof']['sel'])
    os.makedirs(dst+'/f',exist_ok=True); F={}; [os.remove(x) for x in glob.glob(dst+'/*') if os.path.isfile(x)]
    for p in sorted(glob.glob(src+'/*')):
        n=os.path.basename(p)
        if n.endswith('.html'): continue
        x=open(p,'rb').read(); h=hashlib.sha256(K+n.encode()+x).hexdigest()[:20]; q=f'{dst}/f/{h}.bin'; os.path.exists(q) or open(q,'wb').write(ch(K,x)); F[n]=[h,len(x)]
    G={v[0]+'.bin' for v in F.values()}; [os.remove(x) for x in glob.glob(dst+'/f/*') if os.path.basename(x) not in G]
    base=dict(id=id,t=titre,w=quoi,i=IT,ip=ITP,s=b(s),k=b(ch(der(c['code'],s),K)),sp=b(sp),kp=b(ch(derp(C['prof']['code'],C['prof']['sel']),M)),km=b(ch(M,K)),f=b(ch(K,json.dumps(F).encode())))
    for p in glob.glob(src+'/*.html'):
        h=change(open(p).read()); cl=re.search(r'data-classe="(\w+)"',h).group(1)
        h=re.sub(r'(<video[^>]*?) poster="([^"]+)" src="([^"]+)"',r'\1 data-p="\2" data-v="\3"',h)
        assert not re.search(r'(?:src|poster)="(?!\.\./|https?:|data:|#)[^"$]+\.\w{3,4}"',h),p
        h=h.replace('</body>','<script>__coffre()</script></body>')
        v=dict(base,d=b(ch(K,h.encode())))
        open(f'{dst}/{os.path.basename(p)}','w').write(f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{titre}</title><script src="../../assets/acces.js?v=2" data-classe="{cl}"></script></head>
<body><script>window.COFFRE={json.dumps(v)}</script><script src="../../assets/coffre.js?v=2"></script></body></html>
''')
    return c['code']
