# Estrela Negra · site · PARTE I (04/12/2026): plataforma de cursos, VERSÃO DE TESTE, em /plataforma-teste/ (caminho escondido).
# Pedidos do Bruno no mesmo dia: "queria só montar a plataforma por enquanto, nada oficial"; monitoria para Exatas, do básico ao fim da graduação;
# "a pessoa precisa logar com o google", "na Home tenha algum catálogo bem estabelecido de matérias", "uma área para Disciplinas",
# "a gamificação na Home", "um botão para a bibliografia", "repense e melhore a navegação para ser bem intuitiva e fácil".
# Tudo de graça: GitHub Pages + Firebase gratuito (login Google e Firestore, coleções *_teste). Sem compra: entrou com o Google, acessa tudo.
# Escondida: noindex,nofollow; fora do menu, do rodapé, do sitemap (não entra em NOVAS_URLS) e da busca (roda depois de ux_final()).
# Conteúdo (textos, livros, marcação dos vídeos) em plataforma_teste/cursos.py; visual e lógica em plataforma_teste/pt.css e pt.js.
import hashlib, math, random
PT_DIR = OUT + "plataforma-teste/"
_ns = {}; exec(open(AQUI + "/plataforma_teste/cursos.py", encoding="utf-8").read(), _ns); PT_PLANO = _ns["CURSOS"]

def _pt_pontos(chave, n):
    """Uma estrela por aula, num traçado ondulado pelo céu do cartão (200 × 92), sempre igual para o mesmo curso."""
    r = random.Random(chave)
    return [[round(14 + i * (172 / max(1, n - 1)) + r.uniform(-3, 3), 1), round(46 + 30 * math.sin(i * 0.9 + r.uniform(0, .8)) * r.uniform(.4, 1), 1), round(r.uniform(2.2, 4.2), 1)] for i in range(n)]

PT_CURSOS = {}  # versão leve (sem os textos das aulas) que vai em toda página para o JS
for _c, _x in PT_PLANO.items():
    _aulas, _mods, _ini = [], [], 1
    for mi, m in enumerate(_x["modulos"]):
        for a in m["aulas"]: _aulas.append([a["t"], a["min"], mi, a.get("video", "")])
        _mods.append({"t": m["t"], "nivel": m["nivel"], "n": len(m["aulas"]), "ini": _ini, "slug": slug(m["t"])})
        _ini += len(m["aulas"])
    PT_CURSOS[_c] = {"nome": _x["nome"], "area": _x["area"], "prof": _x["prof"], "desc": _x["desc"], "sigla": _x["sigla"],
                     "modulos": _mods, "aulas": _aulas, "pontos": _pt_pontos(_c, len(_aulas)), "livros": _x["livros"]}
_slugs = [m["slug"] for x in PT_CURSOS.values() for m in x["modulos"]]
assert len(_slugs) == len(set(_slugs)), "duas disciplinas com o mesmo endereço"

def _pt_marca(c, n):
    """Marcação do vídeo de cada aula, para casar com o arquivo gravado: FIS-M2-A05 = Física, disciplina 2, aula 5 do curso."""
    return "%s-M%d-A%02d" % (PT_CURSOS[c]["sigla"], PT_CURSOS[c]["aulas"][n - 1][2] + 1, n)

_PT_V = hashlib.md5(b"".join(open(AQUI + "/plataforma_teste/" + f, "rb").read() for f in ("pt.css", "pt.js", "cursos.py"))).hexdigest()[:8]  # quebra o cache a cada mudança
_PT_ABAS = (("inicio", "", "Início"), ("disciplinas", "disciplinas/", "Disciplinas"), ("cursos", "cursos/", "Cursos"), ("bibliografia", "bibliografia/", "Bibliografia"), ("conquistas", "conquistas/", "Conquistas"))

def _pt_pagina(pg, raiz, site, titulo, aba, extra="", attrs="", lado=False):
    """Casca comum: menu do site (cabeca) + barra da plataforma no topo escuro (marca, abas, luz e avatar) + área branca + rodapé do site.
    Tira o que a deixaria encontrável ou contada (canonical, og, analytics, contador de leituras) e põe noindex."""
    h = cabeca(titulo + " · Monitoria Exatas (teste)", "", URL, URL + "img/og/inicio.jpg", "website", site, "plataforma-teste/")
    h = re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>|<script type="application/ld\+json">.*?</script>', "", h, flags=re.S)
    h = re.sub(r'<script[^>]*(analytics|visitas)\.js[^>]*></script>', "", h)
    h = re.sub(r'<meta name="description"[^>]*>', "", h)
    h = h.replace("</head>", '<meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow">'
                  '<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&display=swap" rel="stylesheet">'
                  '<link rel="stylesheet" href="%spt.css?v=%s"></head>' % (raiz, _PT_V), 1)
    h = re.sub(r"(<body[^>]*>)", r'\1<div class="pt-faixa">Versão de teste · gratuita · entre com o Google</div>', h, count=1)
    abas = "".join('<a class="%s" href="%s%s">%s</a>' % ("on" if k == aba else "", raiz, u, n) for k, u, n in _PT_ABAS)
    return "\n".join([h,
        '<div class="w"><div class="pt-app"><a class="pt-marca" href="%s"><span>Estrela Negra</span><b>Monitoria <em>Exatas</em></b></a>'
        '<nav class="pt-abas" aria-label="Plataforma">%s</nav><div id="pt-barra"></div></div></div></div>' % (raiz, abas),
        '<div class="w pt"><nav class="pt-trilha" id="pt-trilha" aria-label="Você está em"></nav><div class="pt-grid%s"><div id="pt"><p class="vazio">Carregando…</p></div><aside class="pt-lado" id="pt-lado"></aside></div>%s'
        '<p class="pt-nota">Versão de teste da monitoria do Estrela Negra. Acesso gratuito com a conta Google; os vídeos das aulas ainda serão gravados com os professores.</p></div>'
        % ("" if lado else " so", extra),
        '<script>window.PT_CURSOS=%s;</script><script src="%sassets/firebase-config.js"></script><script src="%spt.js?v=%s" defer></script>'
        % (json.dumps(PT_CURSOS, ensure_ascii=False), site, raiz, _PT_V),
        rodape(site)]).replace("<body", '<body data-pg="%s" data-raiz="%s" data-site="%s"%s' % (pg, raiz, site, attrs), 1)

def _pt_redir(para):
    return '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=%s"><a href="%s">Continuar</a>' % (para, para)

def _pt_materia(a):
    """Texto da aula como matéria. Fica num <template>; o JS só mostra para quem entrou com o Google."""
    ex_q, ex_r = a["exr"]
    return ('<template id="pt-materia"><article class="materia">%s'
            '<div class="box ex"><span class="rot">Exemplo resolvido</span><p>%s</p></div>'
            '<div class="box exr"><span class="rot">Exercício</span><p>%s</p><details><summary>Ver resposta</summary><p>%s</p></details></div>'
            '<div class="box le"><span class="rot">Para ler</span><p>%s</p></div></article></template>'
            % ("".join("<p>%s</p>" % x for x in a["p"]), a["ex"], ex_q, ex_r, e(a["le"])))

def _pt_plano_md():
    L = ["# Plano de aulas · Monitoria Exatas do Estrela Negra (versão de teste)", "",
         "Gerado por `site/novas_i.py` a partir de `site/plataforma_teste/cursos.py` (onde ficam os textos). Do básico ao fim da graduação.",
         "A marcação (ex.: FIS-M1-A01) é o nome a dar ao arquivo do vídeo gravado com o professor. Para publicar o vídeo, preencha `video` da aula em `cursos.py`.", ""]
    for c, x in PT_PLANO.items():
        L += ["## %s" % x["nome"], "", x["desc"], ""]
        n = 0
        for mi, m in enumerate(x["modulos"]):
            L += ["### Disciplina %d · %s (%s)" % (mi + 1, m["t"], m["nivel"]), ""]
            for a in m["aulas"]:
                n += 1
                L.append("- **%s** · %s · %d min · leitura: %s" % (_pt_marca(c, n), a["t"], a["min"], a["le"]))
            L.append("")
        L += ["**Livros:**", ""] + ["- %s, %s (%s). %s" % l for l in x["livros"]] + [""]
    return "\n".join(L)

def plataforma_teste():
    if os.path.isdir(PT_DIR): shutil.rmtree(PT_DIR)  # a pasta é só desta parte; limpa páginas de estruturas antigas
    os.makedirs(PT_DIR)
    for f in ("pt.css", "pt.js"): shutil.copy(AQUI + "/plataforma_teste/" + f, PT_DIR + f)
    def grava(rel, html_):
        os.makedirs(PT_DIR + rel, exist_ok=True); open(PT_DIR + rel + "index.html", "w", encoding="utf-8").write(html_)
    grava("", _pt_pagina("inicio", "", "../", "Início", "inicio"))
    grava("disciplinas/", _pt_pagina("disciplinas", "../", "../../", "Disciplinas", "disciplinas"))
    grava("cursos/", _pt_pagina("cursos", "../", "../../", "Cursos", "cursos"))
    grava("bibliografia/", _pt_pagina("bibliografia", "../", "../../", "Bibliografia", "bibliografia"))
    grava("conquistas/", _pt_pagina("conquistas", "../", "../../", "Conquistas", "conquistas"))
    n_disc = n_aula = 0
    for c, x in PT_PLANO.items():
        n = 0
        for mi, m in enumerate(x["modulos"]):
            n_disc += 1
            grava("disciplinas/%s/" % PT_CURSOS[c]["modulos"][mi]["slug"], _pt_pagina("disciplina", "../../", "../../../", m["t"], "disciplinas", attrs=' data-curso="%s" data-mod="%d"' % (c, mi)))
            for a in m["aulas"]:
                n += 1; n_aula += 1
                grava("aula/%s/%d/" % (c, n), _pt_pagina("aula", "../../../", "../../../../", a["t"], "disciplinas", extra=_pt_materia(a), lado=True,
                                                         attrs=' data-curso="%s" data-aula="%d" data-marca="%s"' % (c, n, _pt_marca(c, n))))
    # endereços antigos continuam valendo
    grava("aluno/", _pt_redir("../")); grava("plano/", _pt_redir("../disciplinas/"))
    grava("aula/", _pt_pagina("aula", "../", "../../", "Aula", "disciplinas"))  # ?c=&a= → o JS manda para a página da aula
    open(AQUI + "/plataforma_teste/PLANO_DE_AULAS.md", "w", encoding="utf-8").write(_pt_plano_md())
    print("plataforma-teste: %d disciplinas, %d aulas + início, bibliografia e conquistas (login Google; noindex, fora do menu, do sitemap e da busca)" % (n_disc, n_aula))

plataforma_teste()
