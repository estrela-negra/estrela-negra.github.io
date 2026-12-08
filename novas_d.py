# Estrela Negra · site · PARTE D (01/12/2026): camada de UX do site todo (pedido do Bruno: "melhore muito a UX e o design do site todo").
# Executado logo depois de novas_a.py: põe ux.css/ux.js em todas as páginas e troca o rodapé por um com mapa do site.
# ux_final() roda no fim (depois de novas_c.py): índice da busca (assets/busca.json) e página 404.
_cab_base = cabeca
# AdSense (03/12/2026): pronto, mas so liga com dados/adsense.json {"ativo": true, "cliente": "ca-pub-..."}.
_ADS = json.load(open(AQUI + "/dados/adsense.json", encoding="utf-8"))
ADS_ON = bool(_ADS.get("ativo")) and str(_ADS.get("cliente", "")).startswith("ca-pub-")
ADS_PUB = _ADS.get("cliente", "") if ADS_ON else ""
def cabeca(t, d, u, img, tipo, raiz, ativo, ld=""):
    h = _cab_base(t, d, u, img, tipo, raiz, ativo, ld)
    ads = ""
    if ADS_ON:
        h = h.replace("data-en-analytics ", 'data-en-analytics data-ads="1" ', 1)
        ads = '<meta name="google-adsense-account" content="%s"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=%s" crossorigin="anonymous"></script>' % (ADS_PUB, ADS_PUB)
    return h.replace("</head>", '<meta name="theme-color" content="#0A090E"><link rel="stylesheet" href="%sassets/ux.css"><script src="%sassets/ux.js" defer data-raiz="%s"></script><script src="%sassets/visitas.js" defer></script><script src="%sassets/paginacao.js" defer></script><script src="%sassets/idioma.js"></script>%s</head>' % (raiz, raiz, raiz, raiz, raiz, raiz, ads), 1)
def rodape(raiz):
    lk = lambda lst: "".join('<a href="%s%s">%s</a>' % (raiz, k, n) for k, n in lst)
    c1 = ([("noticias/", "Notícias")] if (JORNAL or MATERIAS) else []) + ([("jornal/", "Jornal diário")] if JORNAL else []) + ([("materias/", "Matérias")] if MATERIAS else []) + [("episodios/", "Episódios"), ("podcast/", "Podcast"), ("fotos/", "Fotos do céu")]
    c2 = [(k, n) for k, n in (("ceu/", "O céu de hoje"), ("ferramentas/", "Ferramentas"), ("estudos/", "Estudos"), ("glossario/", "Glossário"), ("missoes/", "Missões e eventos"), ("perguntas/", "Pergunte ao Estrela Negra"), ("repositorio/", "Repositório acadêmico")) if _MENU(k.rstrip("/"))]
    c3 = [("sobre/", "Sobre"), ("discussoes/", "Discussões")] + ([("equipamentos/", "Equipamentos")] if COM_LOJA else []) + [("contato/", "Contato"), ("privacidade/", "Privacidade")]
    return """<footer class="rod"><div class="w"><div class="rod2"><div><img src="%simg/logo.png" alt="Estrela Negra"><p>Astronomia com fonte: o que é certo, o que é debate e de onde vem cada número.</p><a class="rod-selo" href="%ssobre/#selo-sab" title="Conteúdo certificado pela Sociedade Astronômica Brasileira"><img src="%simg/selo_sab_claro.webp" alt="Selo Conteúdo Certificado SAB" width="72" height="72" loading="lazy"><span>Conteúdo certificado pela<br>Sociedade Astronômica Brasileira</span></a>%s<a class="rod-mail" href="mailto:estrelanegra.p@gmail.com">estrelanegra.p@gmail.com</a><a class="bt" href="%s?sub_confirmation=1">Inscreva-se no canal</a></div>
<div><h4>Conteúdo</h4><nav>%s</nav></div><div><h4>Explorar</h4><nav>%s<a href="#" data-ux-busca>Buscar no site</a></nav></div><div><h4>Canal</h4><nav>%s</nav></div></div></div>
<div class="w2"><div class="w"><span>Estrela Negra © 2026 · feito por Bruno Porciúncula · site produzido com auxílio da Inteligência da Anthropic</span><span>Imagens: NASA · ESA · ESO e créditos em cada página</span><span class="sim"></span></div></div></footer></body></html>""" % (raiz, raiz, raiz, SOC, YT, lk(c1), lk(c2), lk(c3))
def ux_final():
    if ADS_ON: open(OUT + "ads.txt", "w").write("google.com, %s, DIRECT, f08c47fec0942fa0\n" % ADS_PUB.replace("ca-", "", 1))
    elif os.path.exists(OUT + "ads.txt"): os.remove(OUT + "ads.txt")
    os.makedirs(OUT + "assets", exist_ok=True)
    for f in ("ux.css", "ux.js", "visitas.js", "idioma.js", "paginacao.js"): shutil.copy(AQUI + "/comunidade/" + f, OUT + "assets/" + f)
    # ---- índice da busca: lê as páginas geradas (título + descrição) e classifica pelo caminho
    CAT = (("jornal/", "Notícia", 3), ("materias/", "Matéria", 4), ("fotos/", "Foto do céu", 1), ("ferramentas/", "Ferramenta", 3), ("estudos/", "Estudos", 3), ("glossario/", "Glossário", 2), ("missoes/", "Missões", 2), ("ceu/", "Céu", 3))
    FORA = ("links/", "privacidade/", "404")
    idx = []
    for p in sorted(glob.glob(OUT + "**/index.html", recursive=True)):
        rel = p[len(OUT):-len("index.html")]
        if any(rel.startswith(x) for x in FORA): continue
        h_ = open(p, encoding="utf-8").read(6000)
        mt = re.search(r"<title>(.*?)</title>", h_, re.S); md = re.search(r'<meta name="description" content="(.*?)"', h_, re.S)
        if not mt: continue
        tit = html.unescape(mt.group(1)).split(" · ")[0].strip(); desc = html.unescape(md.group(1)).strip() if md else ""
        cat, peso = "Página", 2
        for pre, nome, w_ in CAT:
            if rel.startswith(pre): cat, peso = nome, w_; break
        else:
            if rel.count("/") == 1 and rel not in ("", "episodios/", "noticias/", "sobre/", "contato/", "discussoes/", "equipamentos/", "perguntas/"): cat, peso = "Episódio", 5
        if rel == "": tit, peso = "Início", 1
        idx.append({"u": rel, "t": tit, "d": desc[:170], "c": cat, "p": peso})
    try:  # tópicos das trilhas de estudo e termos do glossário entram como resultados próprios
        for a in EST:
            for t in a["topicos"]: idx.append({"u": "estudos/%s/#%s" % (a["k"], t["id"]), "t": t["t"], "d": t["p"][0][:170], "c": "Estudos · " + a["nome"], "p": 3, "k": " ".join(t["folhas"])})
    except Exception as ex_: print("busca: sem estudos", ex_)
    try:
        _gids = set(re.findall(r'class="gl-it" id="([^"]+)"', open(OUT + "glossario/index.html", encoding="utf-8").read()))
        _gs = lambda s: re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", s.lower()).encode("ascii", "ignore").decode()).strip("-")
        for g_ in GLOSS: idx.append({"u": "glossario/" + ("#" + _gs(g_[0]) if _gs(g_[0]) in _gids else ""), "t": g_[0], "d": re.sub(r"<[^>]+>", "", str(g_[3]))[:170], "c": "Glossário", "p": 2})
    except Exception as ex_: print("busca: sem glossário", ex_)
    json.dump(idx, open(OUT + "assets/busca.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # ---- 404 (o GitHub Pages serve docs/404.html; caminhos absolutos porque a URL errada pode ter qualquer profundidade)
    cards = "".join('<a class="nv-c" href="/%s"><span class="rot">%s</span><h3>%s</h3><span class="lermais">Abrir</span></a>' % (k, r, n) for k, r, n in (("noticias/", "Todo dia", "Notícias"), ("episodios/", "Vídeos", "Episódios"), ("estudos/", "Do começo", "Estudos")))
    h4 = [cabeca("Página não encontrada · Estrela Negra", "Esta página não existe ou mudou de endereço.", URL + "404.html", OG["inicio"], "website", "/", "x").replace("</head>", '<meta name="robots" content="noindex"></head>', 1), "</div>",
          '<div class="w"><section class="ux-404"><div class="n">404</div><h1>Esta página se perdeu no espaço</h1><p>O endereço não existe ou mudou. Tente a busca ou volte para um dos caminhos abaixo.</p><p><a class="bt" href="#" data-ux-busca>Buscar no site</a></p><div class="nv-g">%s</div></section></div>' % cards, rodape("/")]
    open(OUT + "404.html", "w", encoding="utf-8").write("\n".join(h4))
    print("ux: busca com %d itens + 404" % len(idx))
