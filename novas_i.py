# Estrela Negra · site · PARTE I (04/12/2026): plataforma de cursos, VERSÃO DE TESTE, em /plataforma-teste/ (caminho escondido).
# Pedido do Bruno: "queria só montar a plataforma por enquanto, nada oficial". Tudo de graça: sem Stripe, sem Panda, sem Blaze.
# Compra simulada (grava matriculas_teste no Firestore), vídeo de exemplo do canal via youtube-nocookie.
# Escondida: noindex,nofollow; fora do menu, do rodapé, do sitemap (não entra em NOVAS_URLS) e da busca (roda depois de ux_final()).
# Arquivos de apoio em plataforma_teste/ (pt.css e pt.js). Regras do Firestore: blocos *_teste em comunidade/firestore.rules.
PT_DIR = OUT + "plataforma-teste/"
# 04/12 (tarde): os cursos viraram monitoria para Exatas, do básico ao fim da graduação. O plano completo, com o texto de cada aula,
# os livros e a marcação dos vídeos, fica em plataforma_teste/cursos.py. Aqui só se monta o site a partir dele.
_ns = {}; exec(open(AQUI + "/plataforma_teste/cursos.py", encoding="utf-8").read(), _ns); PT_PLANO = _ns["CURSOS"]

def _pt_pontos(chave, n):
    """Uma estrela por aula, em zigue-zague pelo céu do cartão (200 × 92), sempre igual para o mesmo curso."""
    import random
    r = random.Random(chave); pts = []
    for i in range(n):
        x = 14 + i * (172 / max(1, n - 1)) + r.uniform(-3, 3); y = 46 + 30 * __import__("math").sin(i * 0.9 + r.uniform(0, .8)) * r.uniform(.4, 1)
        pts.append([round(x, 1), round(y, 1), round(r.uniform(2.2, 4.2), 1)])
    return pts

PT_CURSOS = {}  # versão leve (sem os textos) que vai em toda página para o JS
for _c, _x in PT_PLANO.items():
    _aulas = [[a["t"], a["min"], mi, a.get("video", "")] for mi, m in enumerate(_x["modulos"]) for a in m["aulas"]]
    PT_CURSOS[_c] = {"nome": _x["nome"], "area": _x["area"], "prof": _x["prof"], "desc": _x["desc"], "sigla": _x["sigla"],
                     "modulos": [{"t": m["t"], "nivel": m["nivel"], "n": len(m["aulas"])} for m in _x["modulos"]],
                     "aulas": _aulas, "pontos": _pt_pontos(_c, len(_aulas))}

def _pt_marca(c, n):
    """Marcação do vídeo de cada aula, para casar com o arquivo gravado: FIS-M2-A05 = Física, módulo 2, aula 5 do curso."""
    a = PT_CURSOS[c]["aulas"][n - 1]
    return "%s-M%d-A%02d" % (PT_CURSOS[c]["sigla"], a[2] + 1, n)

_PT_HERO = {
    "vitrine": ("Monitoria para Exatas · versão de teste", "Física, matemática", "e astronomia",
                "Do básico ao fim da graduação, com professores. Cada aula concluída vale luz e acende uma estrela da constelação do curso."),
    "aluno": ("Área do aluno", "Seu céu", "de estudos", "Seu brilho, suas noites seguidas, as constelações que você já acendeu e o ranking da turma."),
    "plano": ("Plano de aulas", "Do básico ao fim", "da graduação", "Os três cursos, módulo por módulo, com a marcação de cada vídeo e os livros indicados."),
}

import hashlib
_PT_V = hashlib.md5((open(AQUI + "/plataforma_teste/pt.css", "rb").read() + open(AQUI + "/plataforma_teste/pt.js", "rb").read())).hexdigest()[:8]  # quebra o cache a cada mudança

def _pt_pagina(pg, raiz, site, titulo, hero=None, conteudo='<p class="vazio">Carregando…</p>', extra="", attrs=""):
    """Página da plataforma com a identidade do site: cabeca() (menu e topo escuro com grão), área branca e rodape().
    Tira o que a deixaria encontrável ou contada (canonical, og, analytics, contador de leituras) e põe noindex."""
    rot, l1, l2, lead = hero or _PT_HERO[pg]
    h = cabeca(titulo + " · Plataforma (teste)", lead, URL, URL + "img/og/inicio.jpg", "website", site, "plataforma-teste/")
    h = re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>|<script type="application/ld\+json">.*?</script>', "", h, flags=re.S)
    h = re.sub(r'<script[^>]*(analytics|visitas)\.js[^>]*></script>', "", h)
    h = re.sub(r'<meta name="description"[^>]*>', "", h)
    h = h.replace("</head>", '<meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow"><link rel="stylesheet" href="%spt.css?v=%s"></head>' % (raiz, _PT_V), 1)
    h = re.sub(r"(<body[^>]*>)", r'\1<div class="pt-faixa">Versão de teste · nada aqui é cobrado</div>', h, count=1)
    sub = [("aluno/", "Minha área", pg == "aluno"), ("", "Cursos", pg in ("vitrine", "aula")), ("plano/", "Plano de aulas", pg == "plano"), ("aluno/#ranking", "Ranking", False)]
    return "\n".join([h,
        '<div class="w"><section class="hero pt-hero%s"><div><span class="rot">%s</span><h1 class="marca-h">%s<br><span>%s</span></h1><p class="lead">%s</p></div>'
        '<div id="pt-barra"></div></section></div></div>' % (" pt-hero-aula" if pg == "aula" else "", e(rot), e(l1), e(l2), e(lead)),
        '<div class="subnav-claro"><div class="w"><div class="subnav">%s</div></div></div>' % "".join('<a class="%s" href="%s%s">%s</a>' % ("on" if on else "", raiz, u, n) for u, n, on in sub),
        '<div class="w pt"><div class="pt-grid"><div id="pt">%s</div><aside class="pt-lado" id="pt-lado"></aside></div>%s'
        '<p class="pt-nota">Versão de teste da plataforma de cursos do Estrela Negra. A compra é simulada (R$ 0) e os vídeos das aulas ainda serão gravados com os professores.</p></div>' % (conteudo, extra),
        '<script>window.PT_CURSOS=%s;</script><script src="%sassets/firebase-config.js"></script><script src="%spt.js?v=%s" defer></script>'
        % (json.dumps(PT_CURSOS, ensure_ascii=False), site, raiz, _PT_V),
        rodape(site)]).replace("<body", '<body data-pg="%s" data-raiz="%s" data-site="%s"%s' % (pg, raiz, site, attrs), 1)

def _pt_materia(c, n, a):
    """Texto da aula como matéria. Fica num <template>; o JS só mostra para quem tem a matrícula de teste."""
    ex_q, ex_r = a["exr"]
    return ('<template id="pt-materia"><article class="materia">%s'
            '<div class="box ex"><span class="rot">Exemplo resolvido</span><p>%s</p></div>'
            '<div class="box exr"><span class="rot">Exercício</span><p>%s</p><details><summary>Ver resposta</summary><p>%s</p></details></div>'
            '<div class="box le"><span class="rot">Para ler</span><p>%s</p><a href="../../../plano/#livros-%s">Ver os livros do curso</a></div></article></template>'
            % ("".join("<p>%s</p>" % x for x in a["p"]), a["ex"], ex_q, ex_r, e(a["le"]), c))

def _pt_plano_html(raiz):
    h = ['<div class="pt-topo"><div><h2>Plano de <em>aulas</em></h2><p>%d aulas em %d cursos. Cada aula tem uma marcação (como FIS-M1-A01) para casar com o vídeo gravado.</p></div></div>'
         % (sum(len(x["aulas"]) for x in PT_CURSOS.values()), len(PT_CURSOS)),
         '<div class="plano-idx">%s</div>' % "".join('<a href="#curso-%s"><span class="rot">%s</span><b>%s</b><small>%d módulos · %d aulas</small></a>' % (c, e(x["area"]), e(x["nome"]), len(x["modulos"]), len(x["aulas"])) for c, x in PT_CURSOS.items())]
    for c, x in PT_PLANO.items():
        h.append('<section class="plano-curso" id="curso-%s"><span class="rot">%s</span><h3>%s</h3><p>%s</p>' % (c, e(x["area"]), e(x["nome"]), e(x["desc"])))
        n = 0
        for mi, m in enumerate(x["modulos"]):
            h.append('<div class="plano-mod"><div class="plano-mod-t"><i>Módulo %d</i><b>%s</b><span>%s</span></div><ol>' % (mi + 1, e(m["t"]), e(m["nivel"])))
            for a in m["aulas"]:
                n += 1
                h.append('<li><a href="%saula/%s/%d/"><span class="num">%02d</span><span class="tt">%s</span><code>%s</code><span class="mn">%d min</span></a></li>' % (raiz, c, n, n, e(a["t"]), _pt_marca(c, n), a["min"]))
            h.append("</ol></div>")
        h.append('<div class="plano-livros" id="livros-%s"><h4>Livros indicados</h4><ul>%s</ul></div></section>'
                 % (c, "".join("<li><b>%s</b>, %s (%s). <span>%s</span></li>" % (e(t), e(au), e(ed), e(nt)) for t, au, ed, nt in x["livros"])))
    return "".join(h)

def _pt_plano_md():
    L = ["# Plano de aulas · Plataforma Estrela Negra (versão de teste)", "",
         "Gerado por `site/novas_i.py` a partir de `site/plataforma_teste/cursos.py` (onde ficam os textos). Monitoria para Exatas, do básico ao fim da graduação.",
         "A marcação (ex.: FIS-M1-A01) é o nome a dar ao arquivo do vídeo gravado com o professor. Para publicar o vídeo, preencha `video` da aula em `cursos.py`.", ""]
    for c, x in PT_PLANO.items():
        L += ["## %s" % x["nome"], "", x["desc"], ""]
        n = 0
        for mi, m in enumerate(x["modulos"]):
            L += ["### Módulo %d · %s (%s)" % (mi + 1, m["t"], m["nivel"]), ""]
            for a in m["aulas"]:
                n += 1
                L.append("- **%s** · %s · %d min · leitura: %s" % (_pt_marca(c, n), a["t"], a["min"], a["le"]))
            L.append("")
        L += ["**Livros:**", ""] + ["- %s, %s (%s). %s" % l for l in x["livros"]] + [""]
    return "\n".join(L)

def plataforma_teste():
    for d in ("", "aluno/", "aula/", "plano/"): os.makedirs(PT_DIR + d, exist_ok=True)
    for f in ("pt.css", "pt.js"): shutil.copy(AQUI + "/plataforma_teste/" + f, PT_DIR + f)
    open(PT_DIR + "index.html", "w", encoding="utf-8").write(_pt_pagina("vitrine", "", "../", "Cursos"))
    open(PT_DIR + "aluno/index.html", "w", encoding="utf-8").write(_pt_pagina("aluno", "../", "../../", "Área do aluno"))
    open(PT_DIR + "plano/index.html", "w", encoding="utf-8").write(_pt_pagina("plano", "../", "../../", "Plano de aulas", conteudo=_pt_plano_html("../")))
    # endereço antigo (?c=&a=) continua valendo: o JS redireciona para a página da aula
    open(PT_DIR + "aula/index.html", "w", encoding="utf-8").write(_pt_pagina("aula", "../", "../../", "Aula", hero=("Aula", "Física, matemática", "e astronomia", "")))
    total = 0
    for c, x in PT_PLANO.items():
        n = 0
        for mi, m in enumerate(x["modulos"]):
            for a in m["aulas"]:
                n += 1; total += 1
                d = PT_DIR + "aula/%s/%d/" % (c, n); os.makedirs(d, exist_ok=True)
                hero = ("%s · Módulo %d · %s" % (x["nome"], mi + 1, m["t"]), a["t"], "", "Aula %d de %d · %s · %d min" % (n, len(PT_CURSOS[c]["aulas"]), m["nivel"], a["min"]))
                open(d + "index.html", "w", encoding="utf-8").write(_pt_pagina("aula", "../../../", "../../../../", a["t"], hero=hero, extra=_pt_materia(c, n, a),
                                                                               attrs=' data-curso="%s" data-aula="%d" data-marca="%s"' % (c, n, _pt_marca(c, n))))
    open(AQUI + "/plataforma_teste/PLANO_DE_AULAS.md", "w", encoding="utf-8").write(_pt_plano_md())
    print("plataforma-teste: %d aulas em %d cursos + vitrine, aluno e plano (noindex, fora do menu, do sitemap e da busca)" % (total, len(PT_PLANO)))

plataforma_teste()
