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
_PT_ICO = {
    "ini": '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    "cur": '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5"/>',
    "rank": '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 6h3a3 3 0 0 1-3 4M7 6H4a3 3 0 0 0 3 4"/>',
    "site": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
}

def _pt_pagina(pg, raiz, site, titulo):
    ico = lambda k: '<svg viewBox="0 0 24 24">%s</svg>' % _PT_ICO[k]
    lk = lambda k, href, nome, on: '<a class="%s" href="%s" title="%s">%s</a>' % ("on" if on else "", href, nome, ico(k))
    mb = lambda k, href, nome, on: '<a class="%s" href="%s">%s%s</a>' % ("on" if on else "", href, ico(k), nome)
    return """<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow">
<title>%s · Plataforma (teste) · Estrela Negra</title><link rel="icon" href="%simg/icone.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,400&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="%spt.css"></head>
<body data-pg="%s" data-raiz="%s" data-site="%s"><div class="faixa">Versão de teste · nada aqui é cobrado</div>
<div class="app"><aside class="trilho" aria-label="Navegação">
<a href="%s" title="Site do Estrela Negra"><svg class="logo" viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="none" stroke="#F1EEE9" stroke-width="2"/><circle cx="20" cy="20" r="5" fill="#F1EEE9"/><circle cx="31" cy="11" r="2.6" fill="#8762F3"/><circle cx="8" cy="26" r="1.8" fill="#A88BFF"/><circle cx="24" cy="35" r="1.6" fill="#F1EEE9"/></svg></a>
%s%s%s<div class="fim"><div class="av pt-av">?</div></div></aside>
<aside class="lado" id="pt-lado"></aside>
<main><div class="barra" id="pt-barra"></div><div id="pt"><p class="vazio">Carregando…</p></div>
<p class="nota">Versão de teste da plataforma de cursos do Estrela Negra. A compra é simulada (R$ 0), os cursos e aulas são exemplos e o vídeo é do canal no YouTube.</p></main></div>
<nav class="mob-nav">%s%s%s%s</nav>
<script>window.PT_CURSOS=%s;window.PT_VIDEO=%s;</script><script src="%sassets/firebase-config.js"></script><script src="%spt.js" defer></script>
</body></html>""" % (e(titulo), site, raiz, pg, raiz, site, site,
                     lk("ini", raiz + "aluno/", "Área do aluno", pg == "aluno"), lk("cur", raiz, "Vitrine", pg in ("vitrine", "aula")), lk("rank", raiz + "aluno/#ranking", "Ranking", False),
                     mb("ini", raiz + "aluno/", "Início", pg == "aluno"), mb("cur", raiz, "Cursos", pg in ("vitrine", "aula")), mb("rank", raiz + "aluno/#ranking", "Ranking", False), mb("site", site, "Site", False),
                     json.dumps(PT_CURSOS, ensure_ascii=False), json.dumps(PT_VIDEO), site, raiz)

def plataforma_teste():
    for d in ("", "aluno/", "aula/"): os.makedirs(PT_DIR + d, exist_ok=True)
    for f in ("pt.css", "pt.js"): shutil.copy(AQUI + "/plataforma_teste/" + f, PT_DIR + f)
    open(PT_DIR + "index.html", "w", encoding="utf-8").write(_pt_pagina("vitrine", "", "../", "Vitrine de cursos"))
    open(PT_DIR + "aluno/index.html", "w", encoding="utf-8").write(_pt_pagina("aluno", "../", "../../", "Área do aluno"))
    open(PT_DIR + "aula/index.html", "w", encoding="utf-8").write(_pt_pagina("aula", "../", "../../", "Aula"))
    print("plataforma-teste: 3 páginas (noindex, fora do menu, do sitemap e da busca)")

plataforma_teste()
