# Estrela Negra · site · PARTE I (04/12/2026): plataforma de cursos, VERSÃO DE TESTE, em /plataforma-teste/ (caminho escondido).
# Pedido do Bruno: "queria só montar a plataforma por enquanto, nada oficial". Tudo de graça: sem Stripe, sem Panda, sem Blaze.
# Compra simulada (grava matriculas_teste no Firestore), vídeo de exemplo do canal via youtube-nocookie.
# Escondida: noindex,nofollow; fora do menu, do rodapé, do sitemap (não entra em NOVAS_URLS) e da busca (roda depois de ux_final()).
# Arquivos de apoio em plataforma_teste/ (pt.css e pt.js). Regras do Firestore: blocos *_teste em comunidade/firestore.rules.
PT_DIR = OUT + "plataforma-teste/"
PT_VIDEO = "yPL-Up9xJhc"  # vídeo de exemplo do próprio canal
PT_CURSOS = {
    "fisica": {"nome": "Física para astronomia", "area": "Física", "prof": "Prof. a definir",
               "desc": "As leis que movem planetas e acendem estrelas, do zero, com as contas que realmente importam.",
               "aulas": [["Medidas, unidades e ordens de grandeza", 14], ["Movimento e as leis de Newton", 18], ["Gravitação universal", 16],
                         ["Leis de Kepler", 15], ["Luz e o espectro eletromagnético", 17], ["De onde vem a energia das estrelas", 19]],
               "pontos": [[20, 70, 3.2], [55, 50, 3.8], [90, 58, 3], [120, 30, 4.2], [160, 22, 3.4], [182, 58, 3.2]]},
    "matematica": {"nome": "Matemática do universo", "area": "Matemática", "prof": "Prof. a definir",
                   "desc": "A matemática que a astronomia usa todo dia: potências de 10, ângulos, trigonometria e logaritmos.",
                   "aulas": [["Notação científica e potências de 10", 12], ["Ângulos e a esfera celeste", 15], ["Trigonometria e paralaxe", 18],
                             ["Logaritmos e a escala de magnitudes", 16], ["Escalas e distâncias cósmicas", 14]],
                   "pontos": [[30, 30, 3.6], [70, 40, 3], [100, 20, 4], [140, 46, 3.2], [175, 36, 3]]},
    "observacao": {"nome": "Astronomia de observação", "area": "Astronomia", "prof": "Prof. a definir",
                   "desc": "Sair de casa e reconhecer o céu: constelações, planetas, Lua e as primeiras fotos com o celular.",
                   "aulas": [["Como o céu se move", 13], ["Encontrando as constelações", 16], ["Binóculo ou telescópio?", 14],
                             ["Observando a Lua e os planetas", 17], ["Fotografando o céu com o celular", 15]],
                   "pontos": [[25, 60, 3.4], [60, 25, 3.8], [100, 45, 3], [140, 18, 4.2], [178, 52, 3]]},
}
_PT_HERO = {
    "vitrine": ("Cursos · versão de teste", "Física, matemática", "e astronomia",
                "Cursos com professores, do começo. Cada aula concluída vale luz e acende uma estrela da constelação do curso."),
    "aluno": ("Área do aluno", "Seu céu", "de estudos", "Seu brilho, suas noites seguidas, as constelações que você já acendeu e o ranking da turma."),
    "aula": ("Aula", "Física, matemática", "e astronomia", "Assista, marque como concluída e ganhe luz."),
}

import hashlib
_PT_V = hashlib.md5((open(AQUI + "/plataforma_teste/pt.css", "rb").read() + open(AQUI + "/plataforma_teste/pt.js", "rb").read())).hexdigest()[:8]  # quebra o cache a cada mudança

def _pt_pagina(pg, raiz, site, titulo):
    """Página da plataforma com a identidade do site: cabeca() (menu e topo escuro com grão), área branca e rodape().
    Tira o que a deixaria encontrável ou contada (canonical, og, analytics, contador de leituras) e põe noindex."""
    rot, l1, l2, lead = _PT_HERO[pg]
    h = cabeca(titulo + " · Plataforma (teste)", lead, URL, URL + "img/og/inicio.jpg", "website", site, "plataforma-teste/")
    h = re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>|<script type="application/ld\+json">.*?</script>', "", h, flags=re.S)
    h = re.sub(r'<script[^>]*(analytics|visitas)\.js[^>]*></script>', "", h)
    h = re.sub(r'<meta name="description"[^>]*>', "", h)
    h = h.replace("</head>", '<meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow"><link rel="stylesheet" href="%spt.css?v=%s"></head>' % (raiz, _PT_V), 1)
    h = re.sub(r"(<body[^>]*>)", r'\1<div class="pt-faixa">Versão de teste · nada aqui é cobrado</div>', h, count=1)
    sub = [("aluno/", "Minha área", pg == "aluno"), ("", "Vitrine", pg in ("vitrine", "aula")), ("aluno/#ranking", "Ranking", False)]
    return "\n".join([h,
        '<div class="w"><section class="hero pt-hero"><div><span class="rot">%s</span><h1 class="marca-h">%s<br><span>%s</span></h1><p class="lead">%s</p></div>'
        '<div id="pt-barra"></div></section></div></div>' % (e(rot), e(l1), e(l2), e(lead)),
        '<div class="subnav-claro"><div class="w"><div class="subnav">%s</div></div></div>' % "".join('<a class="%s" href="%s%s">%s</a>' % ("on" if on else "", raiz, u, n) for u, n, on in sub),
        '<div class="w pt"><div class="pt-grid"><div id="pt"><p class="vazio">Carregando…</p></div><aside class="pt-lado" id="pt-lado"></aside></div>'
        '<p class="pt-nota">Versão de teste da plataforma de cursos do Estrela Negra. A compra é simulada (R$ 0), os cursos e as aulas são exemplos e o vídeo é do canal no YouTube.</p></div>',
        '<script>window.PT_CURSOS=%s;window.PT_VIDEO=%s;</script><script src="%sassets/firebase-config.js"></script><script src="%spt.js?v=%s" defer></script>'
        % (json.dumps(PT_CURSOS, ensure_ascii=False), json.dumps(PT_VIDEO), site, raiz, _PT_V),
        rodape(site)]).replace("<body", '<body data-pg="%s" data-raiz="%s" data-site="%s"' % (pg, raiz, site), 1)

def plataforma_teste():
    for d in ("", "aluno/", "aula/"): os.makedirs(PT_DIR + d, exist_ok=True)
    for f in ("pt.css", "pt.js"): shutil.copy(AQUI + "/plataforma_teste/" + f, PT_DIR + f)
    open(PT_DIR + "index.html", "w", encoding="utf-8").write(_pt_pagina("vitrine", "", "../", "Vitrine de cursos"))
    open(PT_DIR + "aluno/index.html", "w", encoding="utf-8").write(_pt_pagina("aluno", "../", "../../", "Área do aluno"))
    open(PT_DIR + "aula/index.html", "w", encoding="utf-8").write(_pt_pagina("aula", "../", "../../", "Aula"))
    print("plataforma-teste: 3 páginas (noindex, fora do menu, do sitemap e da busca)")

plataforma_teste()
