# Estrela Negra · site · PARTE G (03/12/2026): melhorias pedidas pelo Bruno ("pode fazer tudo, menos sobre o ebook").
# Roda no fim do gera_site.py, sobre o HTML já gerado em docs/:
#  1. "Leia também": 3 páginas relacionadas (matérias, notícias e episódios) no fim de cada uma, por semelhança de texto.
#  2. Glossário nos episódios e nas notícias: primeira ocorrência de cada termo vira link (as matérias já tinham).
#  3. Imagens leves: fotos exibidas acima de 250 KB são reduzidas (lado maior 2000 px, JPEG 80); os originais
#     para download (fc_orig_*) não são tocados. <img> ganha decoding="async".
import math, collections

def _g_paginas():
    pags = []
    for f in sorted(glob.glob(OUT + "materias/*/index.html")): pags.append(("Matéria", f, "../../"))
    for f in sorted(glob.glob(OUT + "jornal/*/index.html")): pags.append(("Notícia", f, "../../"))
    for f in sorted(glob.glob(OUT + "*/index.html")):
        if '<article class="texto">' in open(f, encoding="utf-8").read(): pags.append(("Episódio", f, "../"))
    return pags

_G_STOP = set("""a o e é de do da dos das em no na nos nas um uma uns umas para pra por com sem que se ser são foi era isso essa esse esta este
isto aquilo como mais menos muito muita muitos muitas mas ou ao aos à às já não sim tem têm ter vai vão pode podem sobre entre até depois antes
quando onde porque também então ainda só mesmo mesma cada todo toda todos todas outro outra outros outras ela ele elas eles você vocês gente
nosso nossa seu sua seus suas lá aqui ali agora hoje anos ano vez vezes coisa coisas estrela negra canal vídeo matéria notícia fonte fontes
episódio episódios assista leia site sabe saber fazer feito fica ficar dizer disse diz sendo sido estava estão está estar havia porque quase""".split())

def _g_tokens(txt):
    return [w for w in re.findall(r"[a-zà-ÿ0-9]{4,}", txt.lower()) if w not in _G_STOP]

def _g_info(tipo, f, raiz):
    h = open(f, encoding="utf-8").read()
    t = re.search(r"<h1[^>]*>(.*?)</h1>", h, re.S); og = re.search(r'<meta property="og:title" content="([^"]*)"', h)
    titulo = html.unescape(re.sub(r"<[^>]+>", "", t.group(1)).strip()) if t else (html.unescape(og.group(1)).split(" · ")[0] if og else "")
    a = re.search(r"<article.*?</article>", h, re.S)
    corpo = re.sub(r"<[^>]+>", " ", a.group(0) if a else "")
    rel = os.path.relpath(os.path.dirname(f), OUT).replace(os.sep, "/") + "/"
    return dict(tipo=tipo, f=f, raiz=raiz, rel=rel, titulo=titulo, tok=_g_tokens(titulo) * 4 + _g_tokens(corpo))

def _g_relacionadas(infos, n=3):
    df = collections.Counter(w for x in infos for w in set(x["tok"])); N = len(infos)
    vec = []
    for x in infos:
        c = collections.Counter(x["tok"]); v = {w: (1 + math.log(k)) * math.log(N / df[w]) for w, k in c.items() if df[w] < N * .5}
        nrm = math.sqrt(sum(q * q for q in v.values())) or 1; vec.append({w: q / nrm for w, q in v.items()})
    out = []
    for i, x in enumerate(infos):
        sc = []
        for j, y in enumerate(infos):
            if i == j: continue
            s_ = sum(q * vec[j].get(w, 0) for w, q in vec[i].items())
            if x["titulo"] and y["titulo"] and x["titulo"].lower()[:40] == y["titulo"].lower()[:40]: continue  # mesma história em outro formato
            sc.append((s_, j))
        sc.sort(reverse=True); esc = []; tipos = collections.Counter()
        for s_, j in sc:
            if s_ < .04 or len(esc) == n: break
            if tipos[infos[j]["tipo"]] >= 2: continue  # mistura formatos
            esc.append(j); tipos[infos[j]["tipo"]] += 1
        out.append(esc)
    return out

def _g_bloco(x, rels, infos):
    if not rels: return ""
    its = "".join('<a href="%s%s"><span>%s</span><b>%s</b></a>' % (x["raiz"], infos[j]["rel"], infos[j]["tipo"], e(infos[j]["titulo"])) for j in rels)
    return '<section class="leia" aria-label="Leia também"><h2>Leia também</h2><div class="leia-g">%s</div></section>' % its

def _g_imagens():
    n = ganho = 0
    for f in glob.glob(OUT + "**/*.jpg", recursive=True):
        if "fc_orig" in f or os.path.getsize(f) < 250_000: continue
        try:
            im = Image.open(f); im.load(); im = im.convert("RGB"); antes = os.path.getsize(f)
            if max(im.size) > 2000: im.thumbnail((2000, 2000), Image.LANCZOS)
            tmp = f + ".tmp.jpg"; im.save(tmp, "JPEG", quality=80, optimize=True, progressive=True)
            if os.path.getsize(tmp) < antes * .9: ganho += antes - os.path.getsize(tmp); os.replace(tmp, f); n += 1
            else: os.remove(tmp)
        except Exception as x_: print("imagem não reduzida:", f, x_)
    return n, ganho

def melhorias_final():
    infos = [_g_info(*p) for p in _g_paginas()]
    rels = _g_relacionadas(infos)
    for x, r in zip(infos, rels):
        h = open(x["f"], encoding="utf-8").read()
        if 'class="leia"' in h: continue
        if x["tipo"] != "Matéria":  # glossário só dentro do texto do artigo
            a = re.search(r"(<article[^>]*>)(.*?)(</article>)", h, re.S)
            if a: h = h[:a.start(2)] + glossario_linka(a.group(2), x["raiz"]) + h[a.end(2):]
        b = _g_bloco(x, r, infos)
        if b:
            if '<aside class="autor-box"' in h: h = h.replace('<aside class="autor-box"', b + '<aside class="autor-box"', 1)
            else: h = h.replace("</article>", b + "</article>", 1)
        open(x["f"], "w", encoding="utf-8").write(h)
    for f in glob.glob(OUT + "**/*.html", recursive=True):
        h = open(f, encoding="utf-8").read(); h2 = re.sub(r"<img(?![^>]*decoding=)", '<img decoding="async"', h)
        if h2 != h: open(f, "w", encoding="utf-8").write(h2)
    n, g = _g_imagens()
    print("melhorias: leia também em %d páginas · %d imagens reduzidas (-%d MB)" % (sum(1 for r in rels if r), n, g // 2**20))

melhorias_final()
