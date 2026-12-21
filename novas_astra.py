# Estrela Negra · site · /plataforma/ = página pública da Astra Academy (18/12/2026, pedido do Bruno:
# "faça a página ser dedicada a Astra… explique sobre a plataforma e depois coloque os planos… o CTA direciona pra página de contato").
# Executado por gera_site.py (exec), depois de novas_g.py e antes do sitemap. A plataforma em si (login, aulas) continua em /astra/ (novas_i.py).
# Os números saem do conteúdo de verdade (plataforma_teste/conteudo e cursos.py); os preços são os mesmos da tela Planos e acesso (pt.js, acesso()).
import unicodedata as _ud
def _ax_slug(t): return re.sub(r"[^a-z0-9]+", "-", _ud.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()).strip("-")
_ax_ns = {}; exec(open(AQUI + "/plataforma_teste/cursos.py", encoding="utf-8").read(), _ax_ns); _AXC = _ax_ns["CURSOS"]
_AXJ = {}
for _f in glob.glob(AQUI + "/plataforma_teste/conteudo/*.json"):
    _d = json.load(open(_f, encoding="utf-8")); _AXJ[_d["slug"]] = _d["aulas"]
def _ax_conta(k): return sum(len(a.get(k) or []) for L in _AXJ.values() for a in L)
_AX_ASTRO = [m["t"] for m in _AXC["observacao"]["modulos"]]
_AX_AULAS = sum(len(L) for L in _AXJ.values())
_AX_AULAS_ASTRO = sum(len(_AXJ.get(_ax_slug(t), [])) for t in _AX_ASTRO)
_AX_N = {"disc": len(_AXJ) - len(_AX_ASTRO), "aulas": _AX_AULAS - _AX_AULAS_ASTRO, "ex": _ax_conta("exercicios"), "q": _ax_conta("questoes"), "cards": _ax_conta("cards")}
def _ax_etapa(seg):
    L = []
    for c in ("matematica", "fisica"):
        L += sorted((m.get("ord", 999), m["t"], m.get("nivel", "")) for m in _AXC[c]["modulos"] if m.get("seg") == seg)  # matemática primeiro, depois física
    return L
_AX_FMT = lambda n: "{:,}".format(n).replace(",", ".")
def _ax_svg(nome, escuro=False):
    """logo oficial (ASTRA LOGO.ai do Bruno), embutido em linha; versões escuras vêm de DA/ASTRA_LOGO/oficial"""
    for p in ([AQUI + "/../DA/ASTRA_LOGO/oficial/%s_fundo_escuro.svg" % nome] if escuro else []) + [AQUI + "/plataforma_teste/marca/%s_fundo_claro.svg" % nome]:
        if os.path.exists(p): return re.sub(r"<\?xml[^>]*\?>", "", open(p, encoding="utf-8").read()).replace("<svg ", '<svg role="img" aria-label="Astra Academy" ', 1)
    return "<b>astra</b>"


# ---- v2 (18/12, Bruno: "não tem identidade nem da Astra nem do Estrela Negra, preciso que tenha a identidade da Astra"):
# a página segue a linguagem da própria plataforma /astra/ (jogo.css + pt.css): Space Grotesk 500, fundo #F3F1F8, cartões brancos com raio 16,
# fio rgba(22,20,28,.11), rótulo ◆ em #5B3FD0, pílulas pretas/contorno, painel escuro #121019 com lilás #B9A2FF, logo oficial e os tripulantes.
_AX_JS = open(AQUI + "/plataforma_teste/jogo.js", encoding="utf-8").read()
_AX_PERS = {m.group(1): (m.group(2), m.group(3), m.group(4), m.group(5)) for m in re.finditer(r'\{ id: "(\w+)", n: "([^"]+)", area: "(\w+)", cam: "([^"]+)", t: "([^"]+)"', _AX_JS)}
_AX_AREA = {"fisica": "Física", "matematica": "Matemática", "observacao": "Astronomia"}
_AX_IC = {  # ícones de linha (24×24), no traço dos ícones do menu da plataforma
    "lab": "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9",
    "sim": "M4 5h16v14H4zM8 9h8M8 13h5",
    "tri": "M5 19l5-7 4 3 5-9M5 19h.01M10 12h.01M14 15h.01M19 6h.01",
    "pla": "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
    "fla": "M6 4h10a2 2 0 0 1 2 2v12H8a2 2 0 0 1-2-2zM18 8h2v12H10",
    "des": "M4 20V10M10 20V4M16 20v-7M22 20H2",
    "for": "M6 4h12v16H6zM9 8h6M9 12h6M9 16h3",
    "fon": "M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2zM8 7h6",
    "jog": "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z",
}
def _ax_ic(k): return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="%s"/></svg>' % _AX_IC[k]

def _ax_seg_stats(segs):
    """números reais de uma ou mais etapas (Fundamental, Médio…): disciplinas, aulas, exercícios, treinos e missões"""
    o = {"disc": 0, "aulas": 0, "ex": 0, "treino": 0, "missao": 0}
    for c in ("matematica", "fisica"):
        for m in _AXC[c]["modulos"]:
            if m.get("seg") not in segs: continue
            o["disc"] += 1
            for a in _AXJ.get(_ax_slug(m["t"]), []):
                o["aulas"] += 1; o["ex"] += len(a.get("exercicios") or []); o["treino"] += len(a.get("treino") or []); o["missao"] += 1 if a.get("missao") else 0
    return o
def _ax_tex(t):
    """TeX simples para texto corrido (\\frac{a}{b} → a/b), só para a vitrine da missão"""
    t = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"\1/\2", t); t = t.replace("\\div", "÷").replace("\\times", "×")
    return re.sub(r"\\[()\[\]]", "", t).replace("  ", " ").strip()
def _ax_missao():
    for a in _AXJ.get("fracoes-e-numeros-decimais", []):
        g = (a.get("missao") or {}).get("gancho")
        if isinstance(g, dict) and g.get("palpite"): return g
    return None


# ---- v5 (21/12, Bruno: "mantenha a identidade da Astra, mas use a LP do RD ONE (Figma) como referência de divisão de seção e organização"):
# seções de ponta a ponta; metades com imagem sangrando até a borda alternadas com texto; faixas clara / escura / roxa;
# barra de recursos logo abaixo do herói; colunas com fio de destaque; grade de vidro na faixa roxa; chamada final centralizada.
_AX_IC.update({
    "rel": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    "ok": "M20 6L9 17l-5-5",
    "usr": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    "map": "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    "esc": "M3 10l9-5 9 5-9 5-9-5zM7 12.5V17c3 2 7 2 10 0v-4.5",
})
def pagina_astra():
    os.makedirs(OUT + "plataforma", exist_ok=True)
    R = "../"; CT = R + "contato/"; P = R + "astra/personagens/"; F = P + "fundos/"
    ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    li = lambda L: "<ul>" + "".join("<li>%s<span>%s</span></li>" % (ok, t) for t in L) + "</ul>"
    cta = lambda plano, rot, cls="as-pill": '<a class="%s" href="%s?plano=%s#astra" data-axplano="%s">%s %s</a>' % (cls, CT, plano, plano, rot, seta)
    vk = lambda t: '<p class="as-vk"><span>%s</span></p>' % t
    ic = lambda k: '<span class="as-ic">%s</span>' % _ax_ic(k)
    # metade com imagem: cena de fundo + tripulante (ou outro conteúdo) sangrando até a borda
    cena = lambda tom, per="", extra="", cls="": '<div class="as-cena as-palco-%s %s">%s%s</div>' % (tom, cls, '<img src="%s%s.webp" alt="" loading="lazy">' % (P, per) if per else "", extra)
    split = lambda cls, img, txt, lado="e": '<section class="as-split as-split-%s %s">%s<div class="as-split-t"><div>%s</div></div></section>' % (lado, cls, img, txt)
    N = _AX_N; EB = _ax_seg_stats(("Fundamental", "Médio")); REFS = _ax_conta("refs"); FIGS = _ax_conta("figs")
    desc = "Astra Academy, a plataforma de estudos do Estrela Negra: matemática e física do 6º ano à faculdade, com %d aulas curtas, %s exercícios com correção na hora, simulados e laboratório. Comece grátis." % (N["aulas"], _AX_FMT(N["ex"]))
    ld = '<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@type": "Course", "name": "Astra Academy · Matemática e Física", "description": desc, "url": URL + "plataforma/", "inLanguage": "pt-BR",
        "provider": {"@type": "Organization", "name": "Estrela Negra", "url": URL}, "offers": {"@type": "Offer", "category": "Assinatura", "price": "23.25", "priceCurrency": "BRL"}}, ensure_ascii=False)
    h = [cabeca("Astra Academy · matemática e física do 6º ano à faculdade", desc, URL + "plataforma/", OG.get("sobre", ""), "website", R, "plataforma/", ld)]
    h.append('</div><main class="as">')  # fecha o .topo do site: daqui para baixo é a Astra
    # ---------- 1. herói de ponta a ponta + barra de recursos
    h.append('<section class="as-hero"><div class="as-hero-a"><img src="%slyra.webp" alt="Lyra, tripulante da Astra" width="689" height="1100"></div>' % P
             + '<div class="as-w as-hero-w"><div class="as-hero-t"><span class="as-logo">%s</span>' % _ax_svg("astra_horizontal", True)
             + vk("A plataforma de estudos do Estrela Negra") + '<h1>Exatas fazem sentido <em>quando alguém explica direito.</em></h1>'
             '<p class="as-sub">Matemática e física do 6º ano à faculdade, com aulas diretas, exercício corrigido na hora e um modo gamificado com missões, XP e níveis.</p>'
             '<div class="as-cta">' + cta("gratis", "Começar grátis") + '<a class="as-pill lin" href="#como">Ver como funciona</a></div>'
             '<p class="as-garante">%s Grátis para começar. Entra com o Google. Planos a partir de R$ 11,58/mês.</p></div></div></section>' % ok)
    BARRA = [("tri", "Trilhas prontas"), ("ok", "Correção na hora"), ("lab", "Laboratório virtual"), ("sim", "Simulados comentados"), ("fla", "Flashcards"), ("jog", "Modo gamificado")]
    h.append('<div class="as-barra"><div class="as-w"><ul>%s</ul></div></div>' % "".join('<li>%s<span>%s</span></li>' % (_ax_ic(k), t) for k, t in BARRA))
    # ---------- 2. a plataforma (maquete da aula à esquerda)
    app = ('<div class="as-app"><div class="as-app-top"><i></i><i></i><i></i><b>Frações · conteúdo 1</b></div><div class="as-app-c">'
           '<div class="as-app-pass">%s</div><p class="as-app-k">Teoria · passo 2 de 7</p><h4>Fração como parte de um todo</h4>'
           '<div class="as-app-f"><span>a</span><em></em><span>b</span><small>partes tomadas ÷ partes iguais do inteiro</small></div>'
           '<div class="as-app-ex"><p>Uma barra tem 12 quadradinhos e você comeu 5. Que fração sobrou?</p><div><span>7/12</span><b>%s Correto</b></div></div>'
           '<div class="as-app-rod"><span>Progresso da disciplina</span><i><em style="width:34%%"></em></i><b>34%%</b></div></div></div>'
           % ("".join('<i class="%s"></i>' % ("on" if k < 2 else "") for k in range(7)), ok))
    h.append(split("as-claro", cena("esc", "", app, "as-cena-vit"), vk("A plataforma") + '<h2>Um cursinho inteiro de exatas, <em>no seu ritmo.</em></h2>'
             '<p>A Astra reúne, num lugar só, tudo o que um estudante de exatas precisa: aula curta e direta, exercício com correção na hora, simulado, laboratório e um plano de estudos que se ajusta ao seu tempo.</p>'
             '<p>São %d aulas de matemática e física, do 6º ano à faculdade, feitas pela mesma equipe do Estrela Negra, com %s exercícios e %s questões de simulado.</p>' % (N["aulas"], _AX_FMT(N["ex"]), _AX_FMT(N["q"]))
             + '<p class="as-forte">Você estuda o que precisa, quando pode, e vê o quanto evoluiu.</p>'))
    # ---------- 3. como funciona (faixa escura, 4 colunas com fio de destaque)
    COMO = [("usr", "Entre com o Google", "Sem formulário e sem senha nova. Em dez segundos você está dentro, no plano grátis."),
            ("map", "Escolha o que estudar", "Uma disciplina, uma trilha pronta para o ENEM ou o assunto da prova de sexta."),
            ("rel", "Estude no seu ritmo", "Missão, teoria, simulador, exemplos resolvidos, exercícios e um teste rápido."),
            ("des", "Acompanhe a evolução", "O painel mostra seu acerto por assunto e diz o que revisar primeiro.")]
    h.append('<section class="as-bd as-escuro" id="como"><div class="as-w"><header class="as-cab">' + vk("Como funciona") + '<h2>Do primeiro acesso à primeira nota boa.</h2>'
             '<p class="as-lead">Uma rotina simples, que cabe no seu dia: entrar, escolher e estudar um pouco todo dia.</p></header>'
             '<div class="as-cols">%s</div></div></section>' % "".join('<div class="as-col">%s<h3>%s</h3><p>%s</p></div>' % (ic(k), t, d) for k, t, d in COMO))
    # ---------- 4. o que vem na plataforma (faixa roxa, grade de vidro 3×2)
    REC = [("lab", "Laboratório virtual", "Simuladores de órbitas, circuitos, ondas e lançamentos para ver a fórmula acontecer."),
           ("sim", "Simulados", "Monte em três passos, com comentário em cada questão."),
           ("tri", "Trilhas prontas", "Do reforço do 6º ano ao ENEM e ao ciclo básico de engenharia."),
           ("fla", "Flashcards", "Repetição espaçada para guardar fórmulas e definições de vez."),
           ("des", "Meu desempenho", "Acerto por assunto, horas estudadas e o que revisar primeiro."),
           ("for", "Formulário e lista", "Para imprimir, com gabarito, em cada disciplina.")]
    h.append('<section class="as-bd as-roxo"><div class="as-w"><header class="as-cab">' + vk("O que vem na plataforma") + '<h2>Tudo o que você precisa para estudar</h2></header>'
             '<div class="as-vidro">%s</div></div></section>' % "".join('<div>%s<i>0%d</i><h3>%s</h3><p>%s</p></div>' % (ic(k), n + 1, t, d) for n, (k, t, d) in enumerate(REC)))
    # ---------- 5. Educação Básica (imagem à esquerda, com a missão sobre a cena)
    g = _ax_missao(); vit = ""
    if g:
        pa = g["palpite"]
        vit = ('<div class="as-vit"><p class="as-vit-k">Missão · Frações · 6º ano</p><h3>%s</h3><p>%s</p><p class="as-vit-q">%s</p><ul>%s</ul><p class="as-vit-r"><b>Por quê?</b> %s</p></div>'
               % (html.escape(_ax_tex(g["h"])), html.escape(_ax_tex(g["p"])), html.escape(_ax_tex(pa["q"])), "".join('<li class="%s">%s</li>' % ("ok" if k == pa["c"] else "", html.escape(_ax_tex(x))) for k, x in enumerate(pa["alts"])), html.escape(_ax_tex(pa.get("rev", "")))))
    h.append(split("as-claro as-split-eb", cena("esc", "", vit, "as-cena-vit"), vk("Novo · Ensino Fundamental e Médio") + '<h2>Não é só uma apostila. <em>É um cursinho.</em></h2>'
             '<p>As %d disciplinas da Educação Básica foram reescritas do zero, do 6º ano à 3ª série, no padrão dos melhores cursinhos. Cada conteúdo traz:</p>' % EB["disc"]
             + li(["<b>Missão</b>: um desafio do dia a dia para dar o palpite antes da teoria", "<b>Teoria direta</b> e a seção <b>Como cai na prova</b>",
                   "<b>3 exemplos resolvidos</b> passo a passo", "<b>9 exercícios com gabarito</b>: 3 fáceis, 3 médios e 3 difíceis", "<b>Treino interativo</b>: arrastar, ordenar, ligar pares e marcar na reta"])
             + '<ul class="as-eb-n"><li><b>%d</b><span>conteúdos</span></li><li><b>%s</b><span>exercícios</span></li><li><b>%s</b><span>atividades de treino</span></li></ul>' % (EB["aulas"], _AX_FMT(EB["ex"]), _AX_FMT(EB["treino"]))))
    # ---------- 6. cursinho gamificado (faixa escura: Aurora + recursos do jogo; depois medalhas e insígnias de verdade)
    JOGO = [("usr", "Um tripulante estuda com você", "Escolha entre %d tripulantes. Cada um tem voz, personalidade e comenta o seu progresso." % len(_AX_PERS)),
            ("ok", "Missões diárias", "Pequenos desafios todo dia, que contam como estudo de verdade."),
            ("des", "XP e níveis", "Cada conteúdo concluído vale XP. Você sobe de nível e avança no mapa."),
            ("tri", "Ranking da tripulação", "Medalhas de bronze a estelar conforme você estuda."),
            ("jog", "Conquistas e insígnias", "Primeira luz, maratona, supernova: marcos que você desbloqueia."),
            ("fla", "Loja de itens", "Troque o que ganhou por roupas, molduras e relíquias.")]
    MED = ["md-bronze", "md-prata", "md-ouro", "md-platina", "md-estelar"]
    INS = ["primeira-luz", "tres-noites", "maratona", "supernova"]
    h.append(split("as-escuro as-split-jogo", cena("esc", "aurora", '<div class="as-premios">%s</div>' % "".join('<img src="%smedalhas/%s.webp" alt="" loading="lazy">' % (P, m) for m in MED)),
             vk("Cursinho gamificado") + '<h2>Estudar exatas <em>pode ser um jogo.</em></h2>'
             '<p>No modo gamificado, o cursinho vira uma jornada: você cumpre missões, ganha XP, sobe de nível e coleciona conquistas enquanto aprende matemática e física de verdade.</p>'
             '<div class="as-jogo">%s</div>' % "".join('<div>%s<div><h3>%s</h3><p>%s</p></div></div>' % (ic(k), t, d) for k, t, d in JOGO)
             + '<p class="as-mini2">Prefere sem jogo? No <b>modo clássico</b> a tela fica limpa, só aula, exercício e progresso. Os conteúdos são os mesmos e dá para trocar quando quiser.</p>', "d"))
    # ---------- 7. para quem é (imagem à esquerda) + as etapas
    def etapa(seg, tit, sub):
        L = _ax_etapa(seg); n = len(L)
        return '<div class="as-et"><div class="as-et-c"><span>%s</span><b>%d disciplinas</b></div><h3>%s</h3><p>%s</p><div class="as-chips">%s%s</div></div>' % (["Etapa 1", "Etapa 2", "Etapa 3"][["Fundamental", "Médio", "Graduação"].index(seg)], n, tit, sub, "".join("<span>%s</span>" % t for _, t, _ in L[:6]), '<span class="mais">+%d</span>' % (n - 6) if n > 6 else "")
    h.append('<section class="as-bd as-branco"><div class="as-w"><header class="as-cab as-cab-2"><div>' + vk("Para quem é") + '<h2>Para quem estuda exatas, <em>do 6º ano à faculdade.</em></h2></div>'
             '<p class="as-lead">Reforço para acompanhar a escola, preparação para o ENEM e os vestibulares e o ciclo básico de engenharia, física e matemática.</p></header>'
             '<div class="as-ets">' + etapa("Fundamental", "Ensino Fundamental", "Do 6º ao 9º ano: a base que faz o resto fazer sentido.")
             + etapa("Médio", "Ensino Médio e ENEM", "Tudo que cai no ENEM e nos vestibulares, por nível de dificuldade.")
             + etapa("Graduação", "Faculdade", "Cálculo, álgebra linear, física básica e mais.") + '</div>'
             '<p class="as-nota">E ainda: o curso de <b>Astronomia e Astrofísica</b>, com %d aulas, para somar a qualquer plano.</p></div></section>' % _AX_AULAS_ASTRO)
    # ---------- 8. por que confiar (faixa roxa, 3 colunas)
    POR = [("fon", "Fonte em cada aula", "Cada aula cita de onde vem: livros didáticos, apostilas de cursinho, livros de graduação e agências como NASA e ESA. São %s referências." % _AX_FMT(REFS)),
           ("esc", "Feito por quem divulga ciência", "A Astra é da mesma equipe do Estrela Negra, canal de divulgação científica no YouTube, no TikTok e no Instagram."),
           ("ok", "Visual que ensina", "%d figuras e diagramas desenhados para as aulas, %s flashcards e %d missões interativas na Educação Básica." % (FIGS, _AX_FMT(N["cards"]), EB["missao"]))]
    h.append('<section class="as-bd as-roxo"><div class="as-w"><header class="as-cab">' + vk("Por que confiar") + '<h2>Conteúdo sério, com fonte em cada aula</h2></header>'
             '<div class="as-cols as-cols-3">%s</div></div></section>' % "".join('<div class="as-col">%s<h3>%s</h3><p>%s</p></div>' % (ic(k), t, d) for k, t, d in POR))
    # ---------- 9. planos (aprovado)
    h.append('<section class="as-bd as-claro" id="planos"><div class="as-w"><div class="as-pl"><div class="as-pl-cab">' + vk("Planos") + '<h2>Comece grátis. Assine quando quiser.</h2>'
             '<div class="as-per" role="radiogroup" aria-label="Período de cobrança"><button type="button" role="radio" aria-checked="false" data-axp="m">Mensal</button><button type="button" role="radio" aria-checked="true" class="on" data-axp="a">Anual <small>−33%</small></button></div></div>'
             '<div class="as-planos">'
             '<article class="as-p"><p class="as-pk">Grátis</p><p class="as-pv"><b>R$ 0</b></p><p class="as-ps">Para conhecer a Astra, sem prazo.</p>' + li(["A 1ª aula de cada disciplina", "Exercícios corrigidos nessas aulas", "Flashcards do dia"]) + cta("gratis", "Começar grátis", "as-pill lin") + '</article>'
             '<article class="as-p as-dest"><span class="as-tag">Mais escolhido</span><p class="as-pk">Estudante</p><p class="as-pv" data-axv="34,90|23,25"><b>R$ <span>23,25</span></b><small>/mês</small></p><p class="as-ps" data-axs="cobrado por mês, cancele quando quiser|R$ 279 por ano, em até 12×">R$ 279 por ano, em até 12×</p>'
             + li(["Todas as %d aulas de matemática e física" % N["aulas"], "Todos os exercícios e simulados", "Laboratório, trilhas e plano de estudos", "Certificado por disciplina"]) + cta("estudante", "Assinar o Estudante") + '</article>'
             '<article class="as-p"><p class="as-pk">Escola pública</p><p class="as-pv" data-axv="17,45|11,58"><b>R$ <span>11,58</span></b><small>/mês</small></p><p class="as-ps" data-axs="metade do preço, cobrado por mês|R$ 139 por ano, metade do preço">R$ 139 por ano, metade do preço</p>'
             + li(["Tudo do plano Estudante", "Escola ou universidade pública, ProUni ou Fies", "Comprovante de matrícula uma vez por ano"]) + cta("escola-publica", "Pedir o desconto", "as-pill lin") + '</article></div>'
             '<div class="as-extras">'
             '<article class="as-x"><div><p class="as-pk">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p class="as-ps">%d aulas para somar a qualquer plano. <span data-axs="R$ 14,90 por mês|R$ 9,92/mês no anual">R$ 9,92/mês no anual</span>.</p></div>%s</article>' % (_AX_AULAS_ASTRO, cta("astronomia", "Quero o curso", "as-link"))
             + '<article class="as-x"><div><p class="as-pk">Escolas e cursinhos</p><h3>Assine para a sua turma</h3><p class="as-ps">A partir de 50 alunos, de R$ 14,90 a R$ 19,90 por aluno/mês, com painel do professor.</p></div>%s</article></div>' % cta("escolas", "Falar sobre a minha escola", "as-pill")
             + '<p class="as-nota">Para assinar, o botão leva à nossa página de contato: você manda um e-mail com o plano e a gente libera o acesso.</p></div></div></section>')
    # ---------- 10. comece grátis (faixa escura, retrato à direita)
    CHIPS = ["Entra com o Google", "Sem cartão de crédito", "1ª aula de cada disciplina", "Exercícios corrigidos", "Flashcards do dia", "Modo clássico ou gamificado"]
    h.append(split("as-escuro", cena("cl", "iris"), vk("Sem barreira de entrada") + '<h2>Comece grátis, <em>hoje mesmo.</em></h2>'
             '<p>O plano Grátis não tem prazo. Você entra com a sua conta Google e já pode estudar a primeira aula de cada disciplina, com exercícios corrigidos na hora.</p>'
             '<p>Quando quiser tudo, escolha um plano e a gente libera o acesso por e-mail.</p>'
             '<div class="as-chips as-chips-esc">%s</div><div class="as-cta">%s</div>' % ("".join("<span>%s %s</span>" % (ok, c) for c in CHIPS), cta("gratis", "Começar grátis")), "d"))
    # ---------- 11. dúvidas
    FAQ = [("Como eu assino?", "Clique no botão do plano. Ele leva para a nossa página de contato, você manda um e-mail dizendo o plano e o período, e a gente responde com o passo a passo e libera o acesso."),
           ("Preciso pagar para começar?", "Não. O plano Grátis não tem prazo e já dá acesso à 1ª aula de cada disciplina, com exercícios corrigidos."),
           ("Serve para quem está no Fundamental?", "Serve. O Ensino Fundamental começa no 6º ano, com frações, decimais, equações e geometria, sempre com missão, exemplos e treino interativo. É um bom reforço para acompanhar a escola."),
           ("Tem videoaula?", "As aulas já estão completas em texto, figuras, simuladores e exercícios. As videoaulas com os professores estão sendo gravadas e entram nas aulas sem custo extra."),
           ("Posso cancelar quando quiser?", "Pode. No mensal você cancela a qualquer momento; no anual, o acesso continua até o fim do período pago."),
           ("Funciona no celular?", "Funciona no navegador do celular, do tablet e do computador, sem instalar nada. O progresso fica salvo na sua conta Google.")]
    h.append('<section class="as-bd as-claro as-faq-sec"><div class="as-w"><div><header class="as-cab">' + vk("Dúvidas") + '<h2>Perguntas frequentes</h2><p class="as-lead">Não achou a resposta? <a href="%s#astra">Fale com a gente</a>.</p></header></div><div class="as-faq">%s</div></div></section>'
             % (CT, "".join("<details><summary>%s</summary><p>%s</p></details>" % q for q in FAQ)))
    # ---------- 12. chamada final centralizada
    h.append('<section class="as-bd as-escuro as-fim"><div class="as-w">' + vk("Pronto para começar?") + '<h2>Sua próxima prova <em>pode ser diferente.</em></h2>'
             '<p class="as-lead">Entre com o Google, escolha a disciplina e faça a primeira aula agora. É grátis.</p><div class="as-cta">%s<a class="as-pill lin" href="#planos">Ver planos</a></div>'
             '<p class="as-mini">Depois, quando quiser tudo, a gente libera o seu plano por e-mail.</p></div></section></main>' % cta("gratis", "Começar grátis"))
    h.append('<script>(function(){var r=document.querySelector(".as-pl");if(!r)return;r.addEventListener("click",function(e){var b=e.target.closest("[data-axp]");if(!b)return;var an=b.getAttribute("data-axp")==="a";'
             'r.querySelectorAll("[data-axp]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)});'
             'r.querySelectorAll("[data-axv]").forEach(function(v){v.querySelector("span").textContent=v.getAttribute("data-axv").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axs]").forEach(function(v){v.textContent=v.getAttribute("data-axs").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axplano]").forEach(function(a){var p=a.getAttribute("data-axplano");if(p==="gratis"||p==="escolas")return;a.href=a.href.replace(/\\?plano=[^#]*/,"?plano="+p+(an?"-anual":"-mensal"))})})})()</script>')
    h.append("<style>" + AX_CSS + "</style>")
    h.append(rodape(R)); open(OUT + "plataforma/index.html", "w", encoding="utf-8").write("\n".join(h))
    NOVAS_URLS.append(URL + "plataforma/")

AX_CSS = """
.as{--k:#5B3FD0;--kl:#B9A2FF;--tx:#16141C;--mu:#5E596C;--fio:rgba(22,20,28,.1);--pg:#F3F1F8;--esc:#121019;--rd:18px;--lat:max(32px,calc((100vw - 1200px)/2));color:var(--tx);font-family:"Space Grotesk",system-ui,sans-serif;overflow-x:clip}
.as-w{max-width:1264px;margin:0 auto;padding:0 32px}
.as h1,.as h2,.as h3{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;letter-spacing:-.03em;color:inherit;margin:0}
.as h2 em,.as h1 em{font-style:normal;color:var(--k)}
.as-escuro,.as-roxo,.as-hero{color:#F1EEE9}.as-escuro h2 em,.as-hero h1 em{color:var(--kl)}.as-roxo h2 em{color:#fff}
.as .as-vk{display:flex;align-items:center;gap:10px;margin:0 0 18px;font-size:11px!important;line-height:1.4!important;font-weight:500;letter-spacing:.2em!important;text-transform:uppercase;color:var(--k)}
.as-vk:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg);flex:none}
.as-escuro .as-vk,.as-hero .as-vk{color:var(--kl)}.as-roxo .as-vk{color:#DCD0FF}
.as-bd{padding:140px 0}.as-claro{background:var(--pg)}.as-escuro{background:var(--esc)}
.as-roxo{background:radial-gradient(120% 90% at 15% 0%,#7A5CF0 0%,#5B3FD0 45%,#3D2896 100%)}
.as-cab{max-width:760px;margin-bottom:64px}
.as-cab h2,.as-split-t h2{font-size:clamp(32px,3.6vw,50px);line-height:1.06}
.as-lead{font-size:17px;line-height:1.6;color:var(--mu);max-width:600px;margin:20px 0 0}.as-lead a{color:var(--k);text-decoration:underline;text-underline-offset:3px}
.as-escuro .as-lead,.as-roxo .as-lead{color:#B5B0C5}
.as-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:15px 28px;border-radius:999px;background:var(--k);color:#fff;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;white-space:nowrap;border:1px solid var(--k);cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s,background .2s}
.as-pill svg,.as-link svg{width:16px;height:16px}
.as-pill:hover{transform:translateY(-1px);box-shadow:0 24px 48px -20px rgba(135,98,243,.8);color:#fff}
.as-pill.lin{background:transparent;color:var(--tx);border-color:rgba(22,20,28,.22)}.as-pill.lin:hover{color:var(--tx);border-color:var(--k);box-shadow:none}
.as-escuro .as-pill.lin,.as-hero .as-pill.lin{color:#F1EEE9;border-color:rgba(255,255,255,.25)}.as-escuro .as-pill.lin:hover,.as-hero .as-pill.lin:hover{color:#fff;border-color:var(--kl)}
.as-link{display:inline-flex;align-items:center;gap:8px;font-weight:500;font-size:15px;color:var(--tx);text-decoration:none;white-space:nowrap;border-bottom:1px solid currentColor;padding-bottom:3px}.as-link:hover{color:var(--k)}
.as-cta{display:flex;flex-wrap:wrap;gap:10px}
.as li svg{width:16px;height:16px;flex:none;margin-top:3px;color:var(--k)}
.as-ic{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(91,63,208,.1);color:var(--k);flex:none}
.as-ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.as-escuro .as-ic{background:rgba(185,162,255,.12);color:var(--kl)}.as-roxo .as-ic{background:rgba(255,255,255,.14);color:#fff}
/* herói de ponta a ponta */
.as-hero{position:relative;background:var(--esc);min-height:min(820px,calc(100vh - 60px));display:flex;align-items:center;overflow:hidden;isolation:isolate}
.as-hero-a{position:absolute;z-index:-1;top:0;right:0;bottom:0;width:52%;background:radial-gradient(55% 55% at 55% 62%,rgba(122,92,240,.55),rgba(91,63,208,.14) 55%,rgba(18,16,25,0) 78%);display:flex;align-items:flex-end;justify-content:center}

.as-hero-a img{position:relative;height:94%;width:auto;max-height:780px}
.as-hero-w{width:100%}.as-hero-t{max-width:600px;padding:100px 0}
.as-logo{display:block;margin:0 0 44px}.as-logo svg{display:block;height:30px;width:auto}
.as-hero h1{font-size:clamp(40px,5.4vw,74px);line-height:1.02;letter-spacing:-.035em}
.as-sub{color:#B5B0C5;font-size:19px;line-height:1.55;margin:24px 0 36px;max-width:500px}
.as-garante{display:flex;align-items:center;gap:8px;margin:26px 0 0;font-size:13.5px;color:#8F89A3}.as-garante svg{width:14px;height:14px;color:var(--kl);flex:none}
.as-barra{background:#0B0A10;border-top:1px solid rgba(255,255,255,.07)}
.as-barra ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
.as-barra li{display:flex;align-items:center;gap:12px;padding:26px 20px;border-left:1px solid rgba(255,255,255,.07);color:#D8D3E4;font-size:13.5px;line-height:1.3}.as-barra li:first-child{border-left:0;padding-left:0}
.as-barra svg{width:20px;height:20px;flex:none;fill:none;stroke:var(--kl);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
/* metades com imagem */
.as-split{display:grid;grid-template-columns:1fr 1fr;min-height:760px}
.as-split-d .as-cena{order:2}
.as-split-t{display:flex;align-items:center;padding:120px var(--lat) 120px 88px}
.as-split-d .as-split-t{padding:120px 88px 120px var(--lat)}
.as-split-t>div{max-width:540px}
.as-split-t p{font-size:16.5px;line-height:1.65;color:var(--mu);margin:20px 0 0}.as-split-t p b{color:var(--tx);font-weight:500}
.as-escuro .as-split-t p{color:#B5B0C5}.as-escuro .as-split-t p b{color:#F1EEE9}
.as-split-t .as-forte{color:var(--k);font-weight:500}.as-escuro .as-split-t .as-forte{color:var(--kl)}
.as-split-t .as-cta{margin-top:34px}
.as-cena{position:relative;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}

.as-cena img{position:relative;z-index:1;height:92%;max-height:820px;width:auto}
.as-cena-vit{align-items:center;padding:64px}
.as-split ul:not(.as-eb-n){list-style:none;margin:20px 0 0;padding:0}.as-split ul:not(.as-eb-n) li{display:flex;gap:12px;padding:7px 0;font-size:16px;line-height:1.5;color:var(--mu)}.as-split li b{color:var(--tx);font-weight:500}
.as-eb-n{list-style:none;margin:30px 0 0;padding:26px 0 0;border-top:1px solid var(--fio);display:flex;gap:44px;flex-wrap:wrap}.as-eb-n b{display:block;font-size:34px;font-weight:500;letter-spacing:-.03em;line-height:1}.as-eb-n span{display:block;margin-top:6px;font-size:13.5px;color:var(--mu)}
.as-vit{position:relative;z-index:1;background:#fff;color:var(--tx);border-radius:var(--rd);padding:28px;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);width:100%;max-width:440px}
.as-vit-k{margin:0 0 14px;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--k)}
.as-vit h3{font-size:21px;margin:0 0 10px}.as-vit>p{margin:0;color:var(--mu);font-size:14.5px;line-height:1.55}
.as-vit .as-vit-q{margin:18px 0 10px;color:var(--tx);font-weight:500}
.as-vit ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.as-vit li{padding:11px 15px;border:1px solid var(--fio);border-radius:12px;font-size:14px}
.as-vit li.ok{border-color:var(--k);background:#F3EFFE;font-weight:500}
.as-vit .as-vit-r{margin-top:14px;padding-top:14px;border-top:1px solid var(--fio);font-size:13.5px}.as-vit-r b{color:var(--tx);font-weight:500}
.as-palco-esc{background:radial-gradient(60% 55% at 50% 62%,rgba(122,92,240,.6),rgba(91,63,208,.16) 52%,rgba(11,10,16,0) 78%),#0B0A10}
.as-palco-cl{background:radial-gradient(55% 50% at 50% 60%,rgba(185,162,255,.55),rgba(185,162,255,.12) 55%,rgba(255,255,255,0) 80%),#fff}
.as-palco-esc img,.as-palco-cl img,.as-hero-a img{filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))}
.as-app{position:relative;z-index:1;width:100%;max-width:480px;background:#fff;color:var(--tx);border-radius:18px;overflow:hidden;box-shadow:0 50px 90px -40px rgba(0,0,0,.8)}
.as-app-top{display:flex;align-items:center;gap:6px;padding:14px 18px;border-bottom:1px solid var(--fio)}.as-app-top i{width:9px;height:9px;border-radius:50%;background:#E3DEF2}.as-app-top b{margin-left:10px;font-size:13px;font-weight:500}
.as-app-c{padding:24px 24px 22px}.as-app-pass{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.as-app-pass i{height:4px;border-radius:4px;background:#E3DEF2}.as-app-pass i.on{background:var(--k)}
.as-app-k{margin:18px 0 6px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--k);font-weight:500}.as-app h4{margin:0;font:500 20px/1.25 "Space Grotesk",sans-serif;letter-spacing:-.02em}
.as-app-f{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto auto;column-gap:14px;align-items:center;margin:18px 0;padding:16px 18px;background:var(--pg);border-radius:12px}
.as-app-f span{grid-column:1;text-align:center;font:500 18px "Space Grotesk",serif;font-style:italic}.as-app-f em{grid-column:1;height:1.5px;background:var(--tx);width:22px;margin:3px auto}.as-app-f small{grid-column:2;grid-row:1/4;font-size:13px;color:var(--mu)}
.as-app-ex{border:1px solid var(--fio);border-radius:12px;padding:14px 16px}.as-app-ex p{margin:0 0 10px;font-size:13.5px;line-height:1.45}.as-app-ex div{display:flex;justify-content:space-between;align-items:center;border:1px solid var(--k);border-radius:9px;padding:8px 12px}
.as-app-ex span{font-weight:500}.as-app-ex b{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:500;color:var(--k)}.as-app-ex svg{width:13px;height:13px}
.as-app-rod{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;margin-top:18px;font-size:12.5px;color:var(--mu)}.as-app-rod i{height:6px;border-radius:6px;background:#E3DEF2;overflow:hidden}.as-app-rod em{display:block;height:100%;background:var(--k)}.as-app-rod b{color:var(--tx);font-weight:500}
.as-branco{background:#fff}.as-cab-2{max-width:none;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:64px;align-items:end}.as-cab-2 .as-lead{margin:0}
.as-ets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.as-jogo{display:grid;grid-template-columns:1fr 1fr;gap:22px 28px;margin-top:30px}
.as-jogo>div{display:flex;gap:14px;align-items:flex-start}.as-jogo .as-ic{width:40px;height:40px;border-radius:11px}.as-jogo .as-ic svg{width:19px;height:19px}
.as-jogo h3{font-size:16px;margin:2px 0 5px;color:#F1EEE9}.as-split-t .as-jogo p{margin:0;font-size:14px;line-height:1.5;color:#B5B0C5}
.as-split-t .as-mini2{margin-top:30px;padding-top:22px;border-top:1px solid rgba(255,255,255,.1);font-size:14px}
.as-split-jogo .as-cena{flex-direction:column;justify-content:flex-end;align-items:center}.as-split-jogo .as-cena>img{height:80%}
.as-premios{position:relative;z-index:2;display:flex;gap:10px;margin:-40px 0 44px;padding:12px 18px;border-radius:999px;background:rgba(18,16,25,.6);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px)}
.as-premios img{width:46px;height:46px;filter:none}
@media(max-width:640px){.as-jogo{grid-template-columns:minmax(0,1fr)}.as-premios img{width:36px;height:36px}}
.as-tri{display:flex;align-items:center;margin-top:30px}
.as-tr{display:block;width:58px;height:58px;border-radius:50%;overflow:hidden;background:#2E2547;box-shadow:0 0 0 3px var(--esc);margin-left:-12px}.as-tr:first-child{margin-left:0}
.as-tr img{width:100%;height:100%;object-fit:cover}.as-tri-n{margin-left:16px;font-size:14px;color:#B5B0C5}
/* colunas com fio de destaque */
.as-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.as-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.as-col{position:relative;padding:34px 30px 8px 0;border-top:1px solid rgba(255,255,255,.12)}
.as-col:before{content:"";position:absolute;top:-1px;left:0;width:44px;height:2px;background:var(--kl)}
.as-col+.as-col{padding-left:30px;border-left:1px solid rgba(255,255,255,.07)}.as-col+.as-col:before{left:30px}
.as-roxo .as-col{border-top-color:rgba(255,255,255,.22)}.as-roxo .as-col:before{background:#fff}.as-roxo .as-col+.as-col{border-left-color:rgba(255,255,255,.14)}
.as-col h3{font-size:19px;margin:22px 0 10px}.as-col p{margin:0;color:#B5B0C5;font-size:15px;line-height:1.6}.as-roxo .as-col p{color:#E2DAFF}
/* grade de vidro */
.as-vidro{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid rgba(255,255,255,.18);border-radius:var(--rd);background:rgba(255,255,255,.06);overflow:hidden}
.as-vidro>div{position:relative;padding:34px 32px 38px;border-right:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12)}
.as-vidro>div:nth-child(3n){border-right:0}.as-vidro>div:nth-child(n+4){border-bottom:0}
.as-vidro i{position:absolute;top:36px;right:32px;font-style:normal;font-size:12px;color:#DCD0FF;letter-spacing:.1em}
.as-vidro h3{font-size:19px;margin:22px 0 10px}.as-vidro p{margin:0;color:#E2DAFF;font-size:15px;line-height:1.6}
/* para quem é: etapas */
.as-et{padding:30px 28px 32px;background:var(--pg);border-radius:var(--rd);display:flex;flex-direction:column}
.as-et-c{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:20px;margin-bottom:22px;border-bottom:1px solid var(--fio)}.as-et-c span{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--mu)}.as-et-c b{font-size:12.5px;font-weight:500;color:var(--k)}.as-et h3{font-size:23px}
.as-et>p{margin:10px 0 22px;font-size:15px;line-height:1.55;color:var(--mu);flex:1}.as-et .as-chips span{background:#fff}.as-et .as-chips .mais{background:var(--tx);color:#fff}.as-nota b{color:var(--tx);font-weight:500}
.as-chips{display:flex;flex-wrap:wrap;gap:6px}.as-chips span{display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;background:var(--pg);font-size:12.5px;color:var(--tx)}.as-chips .mais{background:var(--tx);color:#fff}
.as-chips-esc{margin-top:28px;gap:8px}.as-chips-esc span{background:transparent;border:1px solid rgba(255,255,255,.16);color:#E8E4F0;padding:8px 14px;font-size:13px}.as-chips-esc svg{width:13px;height:13px;color:var(--kl)}
/* planos */
.as-pl-cab{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:24px}.as-pl-cab .as-vk{grid-column:1/-1;margin-bottom:-6px}.as-pl-cab h2{font-size:clamp(32px,3.6vw,50px);line-height:1.06}
.as-per{display:inline-flex;padding:4px;border-radius:999px;background:#fff}
.as-per button{border:0;background:none;font:500 14px "Space Grotesk",sans-serif;padding:11px 20px;border-radius:999px;cursor:pointer;color:var(--tx)}
.as-per button.on{background:var(--tx);color:#fff}.as-per small{color:var(--kl);margin-left:4px}
.as-planos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:48px;align-items:stretch}
.as-p{position:relative;display:flex;flex-direction:column;padding:32px 30px 30px;background:#fff;border-radius:var(--rd)}
.as-dest{background:var(--esc);color:#F1EEE9;box-shadow:0 30px 60px -30px rgba(91,63,208,.6)}
.as-dest .as-pk,.as-dest .as-pv b{color:#F1EEE9}.as-dest .as-ps,.as-dest .as-pv small{color:#B5B0C5}.as-dest li{color:#E8E4F0}.as-dest li svg{color:var(--kl)}.as-dest ul{border-top-color:rgba(255,255,255,.12)!important}
.as-tag{position:absolute;top:28px;right:26px;padding:5px 11px;border-radius:999px;background:var(--k);color:#fff;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.as-pk{margin:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--tx)}
.as-pv{margin:18px 0 4px;color:var(--tx)}.as-pv b{font-weight:500;font-size:46px;letter-spacing:-.035em}.as-pv small{font-size:15px;color:var(--mu);margin-left:4px}
.as-ps{margin:0 0 22px;font-size:14px;color:var(--mu);line-height:1.5}
.as-p ul{list-style:none;margin:0 0 28px;padding:22px 0 0;border-top:1px solid var(--fio);flex:1}
.as-p li{display:flex;gap:10px;padding:6px 0;font-size:14.5px;line-height:1.45}
.as-p .as-pill{width:100%}.as-p .as-pill.lin{border-color:rgba(22,20,28,.22)}
.as-extras{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.as-x{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:26px 28px;background:#fff;border-radius:var(--rd)}
.as-x h3{font-size:19px;margin:8px 0 6px}.as-x .as-ps{margin:0}
.as-nota{margin:22px 0 0;font-size:13px;color:var(--mu)}
/* dúvidas */
@media(max-width:1000px){.as-cab-2{grid-template-columns:minmax(0,1fr);gap:20px}.as-ets{grid-template-columns:minmax(0,1fr)}}
.as-faq-sec .as-w{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}
.as-faq details{border-bottom:1px solid var(--fio);padding:22px 4px}.as-faq details:first-child{border-top:1px solid var(--fio)}
.as-faq summary{cursor:pointer;font-size:17px;font-weight:500;list-style:none;display:flex;justify-content:space-between;gap:20px}
.as-faq summary::-webkit-details-marker{display:none}
.as-faq summary:after{content:"+";font-weight:400;font-size:22px;line-height:1;color:var(--k);transition:transform .2s}.as-faq details[open] summary:after{transform:rotate(45deg)}
.as-faq details p{margin:12px 0 0;color:var(--mu);font-size:15.5px;line-height:1.6}
/* chamada final */
.as-fim{text-align:center;padding:170px 0;background:radial-gradient(60% 70% at 50% 100%,rgba(91,63,208,.35),rgba(18,16,25,0)),var(--esc)}
.as-fim .as-vk{justify-content:center}.as-fim h2{font-size:clamp(38px,5vw,68px);line-height:1.03;max-width:820px;margin:0 auto}
.as-fim .as-lead{margin:24px auto 36px;font-size:18px}.as-fim .as-cta{justify-content:center}.as-mini{margin:22px 0 0;font-size:13px;color:#8F89A3}
@media(max-width:1100px){.as-barra ul{grid-template-columns:repeat(3,minmax(0,1fr))}.as-barra li:nth-child(4){border-left:0;padding-left:0}.as-barra li:nth-child(n+4){border-top:1px solid rgba(255,255,255,.07)}}
@media(max-width:1000px){.as-bd{padding:96px 0}.as-hero{min-height:0;flex-direction:column;align-items:stretch}.as-hero-a{position:relative;width:100%;height:440px;order:2}.as-hero-t{padding:64px 0 40px}
 .as-split{grid-template-columns:minmax(0,1fr);min-height:0}.as-split .as-cena{order:0;height:460px}.as-split-t,.as-split-d .as-split-t{padding:72px 32px 88px}
 .as-cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 0}.as-col:nth-child(3){padding-left:0;border-left:0}.as-col:nth-child(3):before{left:0}.as-cols-3{grid-template-columns:minmax(0,1fr)}.as-cols-3 .as-col{padding-left:0!important;border-left:0!important}.as-cols-3 .as-col:before{left:0!important}
 .as-vidro{grid-template-columns:repeat(2,minmax(0,1fr))}.as-vidro>div{border-right:1px solid rgba(255,255,255,.12)!important;border-bottom:1px solid rgba(255,255,255,.12)!important}.as-vidro>div:nth-child(2n){border-right:0!important}.as-vidro>div:nth-child(n+5){border-bottom:0!important}
 .as-planos,.as-extras{grid-template-columns:minmax(0,1fr)}.as-faq-sec .as-w{grid-template-columns:minmax(0,1fr);gap:0}.as-cena-vit{height:auto!important;padding:40px 24px}}
@media(max-width:640px){.as-bd{padding:72px 0}.as-w{padding:0 18px}.as-cab{margin-bottom:40px}.as-hero-t{padding:48px 0 32px}.as-logo{margin-bottom:30px}.as-logo svg{height:24px}.as-sub{font-size:16.5px}.as-hero-a{height:360px}.as-garante{align-items:flex-start}
 .as-barra ul{grid-template-columns:repeat(2,minmax(0,1fr))}.as-barra li{padding:18px 12px;font-size:12.5px;border-left:0!important;border-top:1px solid rgba(255,255,255,.07)}.as-barra li:nth-child(odd){padding-left:0}.as-barra li:nth-child(-n+2){border-top:0}
 .as-split .as-cena{height:380px}.as-split-t,.as-split-d .as-split-t{padding:56px 18px 72px}.as-eb-n{gap:24px}.as-eb-n b{font-size:28px}
 .as-cols{grid-template-columns:minmax(0,1fr)}.as-col,.as-col+.as-col{padding:28px 0 12px!important;border-left:0!important}.as-col:before{left:0!important}
 .as-vidro{grid-template-columns:minmax(0,1fr)}.as-vidro>div{border-right:0!important;border-bottom:1px solid rgba(255,255,255,.12)!important;padding:28px 24px 30px}.as-vidro>div:last-child{border-bottom:0!important}.as-vidro i{top:30px;right:24px}
 .as-pl-cab{grid-template-columns:minmax(0,1fr)}.as-per{width:100%}.as-per button{flex:1}.as-x{flex-direction:column;align-items:flex-start}
 .as-cta .as-pill{flex:1 1 100%}.as-fim{padding:110px 0}}
"""
pagina_astra()
