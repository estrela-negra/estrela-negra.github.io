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


# ---- v4 (21/12, Bruno: "a sessão com imagens e preços está legal, mas o resto está mal organizado e mal diagramado… como uma Landing Page"):
# faixas de largura total alternando lilás / branco / escuro; toda seção tem imagem ou maquete, no idioma das seções aprovadas (herói, modos, planos).
def pagina_astra():
    os.makedirs(OUT + "plataforma", exist_ok=True)
    R = "../"; CT = R + "contato/"; P = R + "astra/personagens/"; F = P + "fundos/"
    ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    li = lambda L: "<ul>" + "".join("<li>%s<span>%s</span></li>" % (ok, t) for t in L) + "</ul>"
    cta = lambda plano, rot, cls="as-pill": '<a class="%s" href="%s?plano=%s#astra" data-axplano="%s">%s %s</a>' % (cls, CT, plano, plano, rot, seta)
    vk = lambda t: '<p class="as-vk"><span>%s</span></p>' % t
    cab = lambda k, t, sub="", cls="": '<header class="as-cab %s">%s<h2>%s</h2>%s</header>' % (cls, vk(k), t, '<p class="as-lead">%s</p>' % sub if sub else "")
    faixa = lambda cls, corpo, id_="": '<section class="as-bd %s"%s><div class="as-w">%s</div></section>' % (cls, ' id="%s"' % id_ if id_ else "", corpo)
    N = _AX_N; EB = _ax_seg_stats(("Fundamental", "Médio")); REFS = _ax_conta("refs"); FIGS = _ax_conta("figs")
    desc = "Astra Academy, a plataforma de estudos do Estrela Negra: matemática e física do 6º ano à faculdade, com %d aulas curtas, %s exercícios com correção na hora, simulados e laboratório. Comece grátis." % (N["aulas"], _AX_FMT(N["ex"]))
    ld = '<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@type": "Course", "name": "Astra Academy · Matemática e Física", "description": desc, "url": URL + "plataforma/", "inLanguage": "pt-BR",
        "provider": {"@type": "Organization", "name": "Estrela Negra", "url": URL}, "offers": {"@type": "Offer", "category": "Assinatura", "price": "23.25", "priceCurrency": "BRL"}}, ensure_ascii=False)
    h = [cabeca("Astra Academy · matemática e física do 6º ano à faculdade", desc, URL + "plataforma/", OG.get("sobre", ""), "website", R, "plataforma/", ld)]
    h.append('</div><main class="as">')  # fecha o .topo do site: daqui para baixo é a Astra
    # ---------- 1. herói (aprovado) + números
    h.append(faixa("as-bd-hero", '<div class="as-hero"><div class="as-hero-t"><span class="as-logo">%s</span>' % _ax_svg("astra_horizontal", True)
             + '<h1>Exatas fazem sentido <em>quando alguém explica direito.</em></h1>'
             '<p class="as-sub">Matemática e física do 6º ano à faculdade, em aulas de 20 minutos com exercício corrigido na hora. Da mesma equipe do Estrela Negra.</p>'
             '<div class="as-cta">' + cta("gratis", "Começar grátis") + '<a class="as-pill lin" href="#planos">Ver planos</a></div>'
             '<ul class="as-garante"><li>%sGrátis para começar</li><li>%sSem senha nova: entra com o Google</li><li>%sPlanos a partir de R$ 11,58/mês</li></ul></div>' % (ok, ok, ok)
             + '<div class="as-hero-a" style="background-image:url(%sf-conves.webp)"><img src="%slyra.webp" alt="Lyra, tripulante da Astra" width="689" height="1100"></div></div>'
             % (F, P) + '<ul class="as-num">%s</ul>' % "".join('<li><b>%s</b><span>%s</span></li>' % (v, r) for v, r in (
                 (N["aulas"], "aulas de matemática e física"), (_AX_FMT(N["ex"]), "exercícios com correção"), (_AX_FMT(N["q"]), "questões de simulado"), (N["disc"], "disciplinas, do 6º ano à faculdade")))))
    # ---------- 2. como começar: três cartões com cena
    PAS = [("f-ponte", "sirius", "Entre com o Google", "Sem formulário e sem senha nova. Em dez segundos você está dentro, no plano grátis."),
           ("f-mirante", "vega", "Escolha o que estudar", "Uma disciplina, uma trilha pronta para o ENEM ou o assunto da prova de sexta."),
           ("f-observatorio", "atlas", "Estude 20 minutos por dia", "Uma aula curta, exercícios corrigidos na hora e o progresso salvo na sua conta.")]
    h.append(faixa("as-bd-br", cab("Como começar", "Três passos e você já está estudando", cls="as-cab-c")
             + '<div class="as-passos">%s</div>' % "".join('<article class="as-pa"><div class="as-pa-a" style="background-image:url(%s%s.webp)"><img src="%s%s.webp" alt="" loading="lazy"><i>%d</i></div><div class="as-pa-t"><h3>%s</h3><p>%s</p></div></article>'
                                                         % (F, f, P, p, k + 1, t, d) for k, (f, p, t, d) in enumerate(PAS))))
    # ---------- 3. por que a Astra: grade (bento) com maquetes
    PASSOS = ["Missão", "Teoria", "Brinque", "Fórmulas", "Exemplos", "Exercícios", "Teste"]
    trilho = '<ol class="as-trilho">%s</ol>' % "".join('<li><i>%d</i><span>%s</span></li>' % (k + 1, t) for k, t in enumerate(PASSOS))
    correcao = ('<div class="as-mk as-mk-cor"><p class="as-mk-q">Um carro anda 150 km em 2 h. Qual a velocidade média, em km/h?</p>'
                '<div class="as-mk-in"><span>75</span><b>%s Correto</b></div><p class="as-mk-s">+10 XP · resolução completa liberada</p></div>' % ok)
    barras = '<div class="as-mk as-mk-bar">%s</div>' % "".join('<div><span>%s</span><i><em style="width:%d%%"></em></i><b>%d%%</b></div>' % (t, v, v) for t, v in (("Frações", 92), ("Equações", 78), ("Geometria", 54), ("Proporção", 31)))
    BENTO = [("as-b-lg as-b-esc", "Entenda", "Uma ideia por aula, sempre no mesmo caminho", "Começa com um desafio, explica com figura e exemplo resolvido, deixa você mexer num simulador e fecha com um teste rápido.", trilho),
             ("", "Pratique", "Correção na hora", "Resolva no papel, digite o resultado e veja se acertou. Errou? A resolução vem passo a passo.", correcao),
             ("", "Evolua", "Você vê onde trava", "O painel mostra seu acerto por assunto e diz o que revisar primeiro.", barras),
             ("as-b-img", "Laboratório", "Simuladores de física", "Órbitas, circuitos, ondas e lançamentos para mexer e ver a fórmula acontecer.", '<div class="as-b-foto" style="background-image:url(%sf-laboratorio.webp)"></div>' % F),
             ("", "Simulados e flashcards", "Treine como na prova", "Monte simulados em três passos, com comentário em cada questão, e revise com flashcards de repetição espaçada.",
              '<div class="as-mk as-mk-fc"><span>Flashcard</span><p>O que indica o denominador?</p><small>Toque para ver a resposta</small></div>')]
    h.append(faixa("as-bd-lil", cab("Por que a Astra", "Tudo o que você precisa para aprender exatas, num lugar só")
             + '<div class="as-bento">%s</div>' % "".join('<article class="as-b %s"><div class="as-b-t"><p class="as-b-k">%s</p><h3>%s</h3><p>%s</p></div>%s</article>' % b for b in BENTO)))
    # ---------- 4. Educação Básica: conteúdo novo, com a missão como vitrine sobre uma cena
    g = _ax_missao(); vit = ""
    if g:
        pa = g["palpite"]
        vit = ('<div class="as-vit"><p class="as-vit-k">Missão · Frações · 6º ano</p><h3>%s</h3><p>%s</p><p class="as-vit-q">%s</p><ul>%s</ul><p class="as-vit-r"><b>Por quê?</b> %s</p></div>'
               % (html.escape(_ax_tex(g["h"])), html.escape(_ax_tex(g["p"])), html.escape(_ax_tex(pa["q"])), "".join('<li class="%s">%s</li>' % ("ok" if k == pa["c"] else "", html.escape(_ax_tex(x))) for k, x in enumerate(pa["alts"])), html.escape(_ax_tex(pa.get("rev", "")))))
    h.append(faixa("as-bd-br", '<div class="as-eb"><div class="as-eb-t">' + vk("Novo · Ensino Fundamental e Médio") + '<h2>Da escola ao vestibular, no padrão dos melhores cursinhos</h2>'
             '<p class="as-lead">As %d disciplinas da Educação Básica foram reescritas do zero, do 6º ano à 3ª série. Cada conteúdo traz:</p>' % EB["disc"]
             + li(["<b>Missão</b>: um desafio do dia a dia para dar o palpite antes da teoria", "<b>Teoria direta</b> e a seção <b>Como cai na prova</b>",
                   "<b>3 exemplos resolvidos</b> passo a passo", "<b>9 exercícios com gabarito</b>: 3 fáceis, 3 médios e 3 difíceis", "<b>Treino interativo</b>: arrastar, ordenar, ligar pares e marcar na reta"])
             + '<ul class="as-eb-n"><li><b>%d</b><span>conteúdos</span></li><li><b>%s</b><span>exercícios em 3 níveis</span></li><li><b>%s</b><span>atividades de treino</span></li></ul></div>' % (EB["aulas"], _AX_FMT(EB["ex"]), _AX_FMT(EB["treino"]))
             + '<div class="as-eb-a" style="background-image:url(%sf-jardim.webp)">%s</div></div>' % (F, vit)))
    # ---------- 5. modos (aprovado)
    TRIP = ["lyra", "aurora", "iris", "orion"]
    h.append(faixa("as-bd-lil", '<div class="as-jeito"><div class="as-jeito-t">' + vk("Do seu jeito") + '<h2>Estude no modo clássico ou jogando</h2>'
             '<p class="as-lead">No <b>modo clássico</b>, a tela fica limpa: só aula, exercício e progresso. No <b>modo gamificado</b>, você escolhe um tripulante que estuda com você, cumpre missões diárias e sobe de nível. As aulas são as mesmas, e dá para trocar quando quiser.</p>'
             '<div class="as-tri">%s<span class="as-tri-n">+%d tripulantes</span></div></div>' % ("".join('<span class="as-tr" title="%s · %s"><img src="%s%s_r.webp" alt="%s" loading="lazy"></span>' % (_AX_PERS[i][0], _AX_PERS[i][3], P, i, _AX_PERS[i][0]) for i in TRIP if i in _AX_PERS), max(0, len(_AX_PERS) - 4))
             + '<div class="as-jeito-a" style="background-image:url(%sf-nebulosa.webp)"><img src="%saurora.webp" alt="Aurora, tripulante de Física" loading="lazy"></div></div>' % (F, P)))
    # ---------- 6. disciplinas: três cartões com cena + astronomia em faixa
    def etapa(seg, tit, sub, fundo, per):
        L = _ax_etapa(seg); n = len(L)
        chips = "".join("<span>%s</span>" % t for _, t, _ in L[:6]) + ('<span class="mais">+%d</span>' % (n - 6) if n > 6 else "")
        return ('<article class="as-et"><div class="as-et-a" style="background-image:url(%s%s.webp)"><img src="%s%s.webp" alt="" loading="lazy"><p>%d disciplinas</p></div>'
                '<div class="as-et-t"><h3>%s</h3><p>%s</p><div class="as-chips">%s</div></div></article>' % (F, fundo, P, per, n, tit, sub, chips))
    h.append(faixa("as-bd-br", cab("O que dá para estudar", "Do 6º ano à faculdade", "Matemática e física organizadas por etapa, na ordem em que você aprende na escola.", "as-cab-c")
             + '<div class="as-ets">%s%s%s</div>' % (etapa("Fundamental", "Ensino Fundamental", "Do 6º ao 9º ano: a base que faz o resto fazer sentido.", "f-ponte", "nova"),
                                                   etapa("Médio", "Ensino Médio e ENEM", "Tudo que cai no ENEM e nos vestibulares, por nível.", "f-mirante", "iris"),
                                                   etapa("Graduação", "Faculdade", "O ciclo básico de engenharia, física e matemática.", "f-observatorio", "orion"))
             + '<article class="as-astro" style="background-image:url(%sf-saturno.webp)"><div><p class="as-b-k">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p>%d aulas, do céu a olho nu à relatividade geral: %s.</p></div>%s</article>'
             % (F, _AX_AULAS_ASTRO, ", ".join(t[0].lower() + t[1:] for t in _AX_ASTRO[:3]) + " e mais", cta("astronomia", "Quero o curso", "as-pill"))))
    # ---------- 7. planos (aprovado)
    h.append(faixa("as-bd-lil", '<div class="as-pl"><div class="as-pl-cab">' + vk("Planos") + '<h2>Comece grátis. Assine quando quiser.</h2>'
             '<div class="as-per" role="radiogroup" aria-label="Período de cobrança"><button type="button" role="radio" aria-checked="false" data-axp="m">Mensal</button><button type="button" role="radio" aria-checked="true" class="on" data-axp="a">Anual <small>−33%</small></button></div></div>'
             '<div class="as-planos">'
             '<article class="as-p"><p class="as-pk">Grátis</p><p class="as-pv"><b>R$ 0</b></p><p class="as-ps">Para conhecer a Astra, sem prazo.</p>' + li(["A 1ª aula de cada disciplina", "Exercícios corrigidos nessas aulas", "Flashcards do dia"]) + cta("gratis", "Começar grátis", "as-pill lin") + '</article>'
             '<article class="as-p as-dest"><span class="as-tag">Mais escolhido</span><p class="as-pk">Estudante</p><p class="as-pv" data-axv="34,90|23,25"><b>R$ <span>23,25</span></b><small>/mês</small></p><p class="as-ps" data-axs="cobrado por mês, cancele quando quiser|R$ 279 por ano, em até 12×">R$ 279 por ano, em até 12×</p>'
             + li(["Todas as %d aulas de matemática e física" % N["aulas"], "Todos os exercícios e simulados", "Laboratório, trilhas e plano de estudos", "Certificado por disciplina"]) + cta("estudante", "Assinar o Estudante") + '</article>'
             '<article class="as-p"><p class="as-pk">Escola pública</p><p class="as-pv" data-axv="17,45|11,58"><b>R$ <span>11,58</span></b><small>/mês</small></p><p class="as-ps" data-axs="metade do preço, cobrado por mês|R$ 139 por ano, metade do preço">R$ 139 por ano, metade do preço</p>'
             + li(["Tudo do plano Estudante", "Escola ou universidade pública, ProUni ou Fies", "Comprovante de matrícula uma vez por ano"]) + cta("escola-publica", "Pedir o desconto", "as-pill lin") + '</article></div>'
             '<div class="as-extras">'
             '<article class="as-x"><div><p class="as-pk">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p class="as-ps">%d aulas para somar a qualquer plano. <span data-axs="R$ 14,90 por mês|R$ 9,92/mês no anual">R$ 9,92/mês no anual</span>.</p></div>%s</article>' % (_AX_AULAS_ASTRO, cta("astronomia", "Quero o curso", "as-link"))
             + '<article class="as-x"><div><p class="as-pk">Escolas e cursinhos</p><h3>Assine para a sua turma</h3><p class="as-ps">A partir de 50 alunos, de R$ 14,90 a R$ 19,90 por aluno/mês, com painel do professor.</p></div>%s</article></div></div>' % cta("escolas", "Falar sobre a minha escola", "as-link"), "planos"))
    # ---------- 8. credibilidade: feito pelo Estrela Negra, com fonte
    h.append(faixa("as-bd-esc", '<div class="as-cred"><div class="as-cred-t">' + vk("Feito pelo Estrela Negra") + '<h2>Conteúdo sério, com fonte em cada aula</h2>'
             '<p class="as-lead">A Astra é feita pela mesma equipe do canal de divulgação científica Estrela Negra. Cada aula cita de onde vem: livros didáticos usados nas escolas, apostilas de cursinho, livros de graduação e agências como NASA e ESA.</p></div>'
             '<ul class="as-cred-n"><li><b>%s</b><span>referências citadas nas aulas</span></li><li><b>%d</b><span>figuras e diagramas feitos para as aulas</span></li><li><b>%s</b><span>flashcards para revisar</span></li><li><b>%d</b><span>missões interativas no Fundamental e Médio</span></li></ul></div>'
             % (_AX_FMT(REFS), FIGS, _AX_FMT(N["cards"]), EB["missao"])))
    # ---------- 9. dúvidas
    FAQ = [("Como eu assino?", "Clique no botão do plano. Ele leva para a nossa página de contato, você manda um e-mail dizendo o plano e o período, e a gente responde com o passo a passo e libera o acesso."),
           ("Preciso pagar para começar?", "Não. O plano Grátis não tem prazo e já dá acesso à 1ª aula de cada disciplina, com exercícios corrigidos."),
           ("Serve para quem está no Fundamental?", "Serve. O Ensino Fundamental começa no 6º ano, com frações, decimais, equações e geometria, sempre com missão, exemplos e treino interativo. É um bom reforço para acompanhar a escola."),
           ("Tem videoaula?", "As aulas já estão completas em texto, figuras, simuladores e exercícios. As videoaulas com os professores estão sendo gravadas e entram nas aulas sem custo extra."),
           ("Posso cancelar quando quiser?", "Pode. No mensal você cancela a qualquer momento; no anual, o acesso continua até o fim do período pago."),
           ("Funciona no celular?", "Funciona no navegador do celular, do tablet e do computador, sem instalar nada. O progresso fica salvo na sua conta Google.")]
    h.append(faixa("as-bd-br", cab("Dúvidas", "Perguntas frequentes", 'Não achou a resposta? <a href="%s#astra">Fale com a gente</a>.' % CT, "as-cab-c")
             + '<div class="as-faq">%s</div>' % "".join("<details><summary>%s</summary><p>%s</p></details>" % q for q in FAQ)))
    # ---------- 10. chamada final (aprovada)
    h.append(faixa("as-bd-lil as-bd-fim", '<div class="as-fim"><div class="as-fim-t"><h2>Sua próxima prova pode ser diferente.</h2><p>Comece grátis hoje. Quando quiser tudo, a gente libera o seu plano por e-mail.</p>'
             '<div class="as-cta">%s<a class="as-pill lin" href="#planos">Ver planos</a></div></div><div class="as-fim-a"><img src="%sorion.webp" alt="" loading="lazy"><img src="%siris.webp" alt="" loading="lazy"></div></div>' % (cta("gratis", "Começar grátis"), P, P)))
    h.append('</main><script>(function(){var r=document.querySelector(".as-pl");if(!r)return;r.addEventListener("click",function(e){var b=e.target.closest("[data-axp]");if(!b)return;var an=b.getAttribute("data-axp")==="a";'
             'r.querySelectorAll("[data-axp]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)});'
             'r.querySelectorAll("[data-axv]").forEach(function(v){v.querySelector("span").textContent=v.getAttribute("data-axv").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axs]").forEach(function(v){v.textContent=v.getAttribute("data-axs").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axplano]").forEach(function(a){var p=a.getAttribute("data-axplano");if(p==="gratis"||p==="escolas")return;a.href=a.href.replace(/\\?plano=[^#]*/,"?plano="+p+(an?"-anual":"-mensal"))})})})()</script>')
    h.append("<style>" + AX_CSS + "</style>")
    h.append(rodape(R)); open(OUT + "plataforma/index.html", "w", encoding="utf-8").write("\n".join(h))
    NOVAS_URLS.append(URL + "plataforma/")

AX_CSS = """
.as{--k:#5B3FD0;--kl:#B9A2FF;--tx:#16141C;--mu:#5E596C;--mu2:#8A8599;--fio:rgba(22,20,28,.1);--pg:#F3F1F8;--pan:#FFFFFF;--rd:20px;--esc:#121019;color:var(--tx);font-family:"Space Grotesk",system-ui,sans-serif}
.as-w{max-width:1180px;margin:0 auto;padding:0 32px}
.as-bd{padding:104px 0}.as-bd-lil{background:var(--pg)}.as-bd-br{background:#fff}.as-bd-esc{background:var(--esc);color:#F1EEE9}
.as-bd-hero{background:var(--pg);padding:24px 0 72px}.as-bd-fim{padding-top:0}
.as h1,.as h2,.as h3{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;letter-spacing:-.03em;color:var(--tx);margin:0}
.as .as-vk{display:flex;align-items:center;gap:9px;margin:0 0 16px;font-size:11px!important;line-height:1.4!important;font-weight:500;letter-spacing:.2em!important;text-transform:uppercase;color:var(--k)}
.as-vk:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg);flex:none}
.as-cab{max-width:760px;margin-bottom:52px}.as-cab-c{margin-left:auto;margin-right:auto;text-align:center}.as-cab-c .as-vk{justify-content:center}.as-cab-c .as-lead{margin-left:auto;margin-right:auto}
.as-cab h2,.as-eb-t h2,.as-jeito-t h2,.as-pl-cab h2,.as-cred-t h2{font-size:clamp(30px,3.4vw,46px);line-height:1.08}
.as-lead{font-size:17px;line-height:1.6;color:var(--mu);max-width:600px;margin:18px 0 0}.as-lead b{color:var(--tx);font-weight:500}.as-lead a{color:var(--k);text-decoration:underline;text-underline-offset:3px}
.as-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:14px 26px;border-radius:999px;background:var(--tx);color:#fff;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;white-space:nowrap;border:1px solid var(--tx);cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}
.as-pill svg,.as-link svg{width:16px;height:16px}
.as-pill:hover{transform:translateY(-1px);box-shadow:0 24px 48px -22px rgba(135,98,243,.7);color:#fff}
.as-pill.lin{background:transparent;color:var(--tx);border-color:rgba(22,20,28,.2)}.as-pill.lin:hover{color:var(--tx);border-color:var(--k);box-shadow:none}
.as-link{display:inline-flex;align-items:center;gap:8px;font-weight:500;font-size:15px;color:var(--tx);text-decoration:none;white-space:nowrap;border-bottom:1px solid currentColor;padding-bottom:3px}.as-link:hover{color:var(--k)}
.as li svg{width:16px;height:16px;flex:none;margin-top:2px;color:var(--k)}
/* herói */
.as-hero{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);border-radius:28px;background:var(--esc);color:#F1EEE9;overflow:hidden;isolation:isolate;min-height:560px}
.as-hero-t{padding:56px 56px 52px;display:flex;flex-direction:column;justify-content:center}
.as-logo{display:block;margin:0 0 40px}.as-logo svg{display:block;height:30px;width:auto}
.as-hero h1{font-size:clamp(36px,4.6vw,60px);line-height:1.04;color:#F1EEE9;max-width:620px}.as-hero h1 em{font-style:normal;color:var(--kl)}
.as-sub{color:#B5B0C5;font-size:18px;line-height:1.55;margin:22px 0 32px;max-width:520px}
.as-cta{display:flex;flex-wrap:wrap;gap:10px}
.as-hero .as-pill,.as-fim .as-pill,.as-astro .as-pill{background:#F1EEE9;border-color:#F1EEE9;color:var(--tx)}
.as-hero .as-pill.lin,.as-fim .as-pill.lin{background:transparent;color:#F1EEE9;border-color:rgba(255,255,255,.25)}.as-hero .as-pill.lin:hover,.as-fim .as-pill.lin:hover{border-color:var(--kl)}
.as-garante{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px;font-size:13.5px;color:#B5B0C5}
.as-garante li{display:flex;align-items:center;gap:7px}.as-garante svg{width:14px;height:14px;color:var(--kl)}
.as-hero-a{position:relative;background:#0A090E center/cover;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.as-hero-a:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--esc),rgba(18,16,25,0) 30%),linear-gradient(0deg,rgba(18,16,25,.7),rgba(18,16,25,0) 35%)}
.as-hero-a img{position:relative;height:96%;max-height:580px;width:auto}
.as-num{list-style:none;margin:16px 0 0;padding:28px 32px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:#fff;border-radius:var(--rd)}
.as-num li{padding:0 24px;border-left:1px solid var(--fio)}.as-num li:first-child{border-left:0;padding-left:0}
.as-num b{display:block;font-weight:500;font-size:38px;line-height:1;letter-spacing:-.03em}
.as-num span{display:block;margin-top:8px;font-size:14px;color:var(--mu);line-height:1.4}
/* como começar */
.as-passos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.as-pa{border-radius:var(--rd);overflow:hidden;background:var(--pg)}
.as-pa-a{position:relative;height:260px;background:#1B1924 center/cover;overflow:hidden}
.as-pa-a:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(18,16,25,.55),rgba(18,16,25,0) 50%)}
.as-pa-a img{position:absolute;left:50%;top:22px;width:230px;height:auto;transform:translateX(-50%)}
.as-pa-a i{position:absolute;z-index:1;left:22px;bottom:18px;font-style:normal;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#F1EEE9;color:var(--tx);font-weight:500;font-size:16px}
.as-pa-t{padding:24px 26px 28px}.as-pa h3{font-size:21px}.as-pa p{margin:10px 0 0;color:var(--mu);font-size:15.5px;line-height:1.55}
/* bento */
.as-bento{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.as-b{display:flex;flex-direction:column;justify-content:space-between;gap:28px;background:#fff;border-radius:var(--rd);padding:30px;overflow:hidden;min-height:320px}
.as-b-lg{grid-column:span 2}
.as-b-k{margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--k)}
.as-b h3{font-size:23px;line-height:1.2}.as-b-t>p:last-child{margin:10px 0 0;color:var(--mu);font-size:15px;line-height:1.55;max-width:460px}
.as-b-esc{background:var(--esc)}.as-b-esc h3{color:#F1EEE9}.as-b-esc .as-b-k{color:var(--kl)}.as-b-esc .as-b-t>p:last-child{color:#B5B0C5}
.as-b-img{padding:0}.as-b-img .as-b-t{padding:30px 30px 0}.as-b-foto{flex:1;min-height:150px;background:center 30%/cover}
.as-trilho{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.as-trilho li{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.as-trilho li:before{content:"";position:absolute;top:19px;left:50%;width:100%;height:1px;background:rgba(255,255,255,.18)}.as-trilho li:last-child:before{display:none}
.as-trilho i{position:relative;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#2A2440;color:var(--kl);font-style:normal;font-weight:500;font-size:14px}
.as-trilho li:first-child i,.as-trilho li:last-child i{background:var(--kl);color:var(--tx)}
.as-trilho span{font-size:12.5px;font-weight:500;color:#E8E4F0}
.as-mk{background:var(--pg);border-radius:14px;padding:18px}
.as-mk-q{margin:0 0 12px;font-size:14px;line-height:1.45}
.as-mk-in{display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid var(--k);border-radius:10px;padding:10px 14px}
.as-mk-in span{font-size:18px;font-weight:500}.as-mk-in b{display:flex;gap:6px;align-items:center;font-weight:500;font-size:13px;color:var(--k)}.as-mk-in svg{width:14px;height:14px}
.as-mk-s{margin:10px 0 0;font-size:12.5px;color:var(--mu)}
.as-mk-bar{display:grid;gap:12px}.as-mk-bar>div{display:grid;grid-template-columns:78px 1fr 36px;align-items:center;gap:10px;font-size:13px}
.as-mk-bar i{height:8px;border-radius:9px;background:#E3DEF2;overflow:hidden}.as-mk-bar em{display:block;height:100%;border-radius:9px;background:var(--k)}
.as-mk-bar>div:nth-child(4) em{background:var(--kl)}.as-mk-bar b{font-weight:500;text-align:right}
.as-mk-fc{text-align:center;background:var(--esc);color:#F1EEE9;padding:24px}.as-mk-fc span{font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--kl)}
.as-mk-fc p{margin:10px 0 8px;font-size:17px;font-weight:500}.as-mk-fc small{color:#8F89A3;font-size:12px}
/* educação básica */
.as-eb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.as-eb ul:not(.as-eb-n){list-style:none;margin:22px 0 0;padding:0}.as-eb ul:not(.as-eb-n) li{display:flex;gap:12px;padding:7px 0;font-size:16px;line-height:1.5;color:var(--mu)}.as-eb li b{color:var(--tx);font-weight:500}
.as-eb-n{list-style:none;margin:28px 0 0;padding:24px 0 0;border-top:1px solid var(--fio);display:flex;gap:40px;flex-wrap:wrap}.as-eb-n b{display:block;font-size:30px;font-weight:500;letter-spacing:-.03em;line-height:1}.as-eb-n span{display:block;margin-top:6px;font-size:13.5px;color:var(--mu)}
.as-eb-a{border-radius:24px;background:#1B1924 center/cover;padding:48px 40px;display:flex;align-items:center;min-height:600px}
.as-vit{background:#fff;border-radius:var(--rd);padding:28px;box-shadow:0 40px 80px -40px rgba(0,0,0,.6);width:100%}
.as-vit-k{margin:0 0 14px;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--k)}
.as-vit h3{font-size:21px;margin:0 0 10px}.as-vit>p{margin:0;color:var(--mu);font-size:14.5px;line-height:1.55}
.as-vit .as-vit-q{margin:18px 0 10px;color:var(--tx);font-weight:500}
.as-vit ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.as-vit li{padding:11px 15px;border:1px solid var(--fio);border-radius:12px;font-size:14px}
.as-vit li.ok{border-color:var(--k);background:#F3EFFE;color:var(--tx);font-weight:500}
.as-vit .as-vit-r{margin-top:14px;padding-top:14px;border-top:1px solid var(--fio);font-size:13.5px}.as-vit-r b{color:var(--tx);font-weight:500}
/* modos */
.as-jeito{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);gap:64px;align-items:center}
.as-tri{display:flex;align-items:center;margin-top:30px}
.as-tr{display:block;width:60px;height:60px;border-radius:50%;overflow:hidden;background:#2E2547;box-shadow:0 0 0 3px var(--pg);margin-left:-12px}.as-tr:first-child{margin-left:0}
.as-tr img{width:100%;height:100%;object-fit:cover}.as-tri-n{margin-left:16px;font-size:14px;color:var(--mu)}
.as-jeito-a{position:relative;height:480px;border-radius:24px;background:#1B1924 center/cover;display:flex;justify-content:center;align-items:flex-end;overflow:hidden}
.as-jeito-a img{height:104%;width:auto;transform:translateY(5%)}
/* disciplinas */
.as-ets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.as-et{border-radius:var(--rd);overflow:hidden;background:var(--pg);display:flex;flex-direction:column}
.as-et-a{position:relative;height:200px;background:#1B1924 center/cover;overflow:hidden}
.as-et-a img{position:absolute;right:16px;top:18px;width:170px;height:auto}
.as-et-a p{position:absolute;left:20px;bottom:16px;margin:0;padding:6px 12px;border-radius:999px;background:rgba(18,16,25,.75);backdrop-filter:blur(6px);color:#F1EEE9;font-size:12.5px;font-weight:500}
.as-et-t{padding:24px 26px 28px}.as-et h3{font-size:21px}.as-et-t>p{margin:8px 0 18px;color:var(--mu);font-size:15px;line-height:1.5}
.as-chips{display:flex;flex-wrap:wrap;gap:6px}.as-chips span{padding:6px 11px;border-radius:999px;background:#fff;font-size:12.5px;color:var(--tx)}.as-chips .mais{background:var(--tx);color:#fff}
.as-astro{position:relative;margin-top:20px;border-radius:var(--rd);background:#0A090E center/cover;padding:40px 44px;display:flex;justify-content:space-between;align-items:center;gap:32px;isolation:isolate;overflow:hidden}
.as-astro:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(18,16,25,.92) 40%,rgba(18,16,25,.2))}
.as-astro .as-b-k{color:var(--kl)}.as-astro h3{color:#F1EEE9;font-size:26px}.as-astro p:last-child{margin:8px 0 0;color:#B5B0C5;font-size:15.5px;max-width:520px;line-height:1.55}
/* planos */
.as-pl-cab{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:24px}.as-pl-cab .as-vk{grid-column:1/-1;margin-bottom:-10px}
.as-per{display:inline-flex;padding:4px;border-radius:999px;background:#fff}
.as-per button{border:0;background:none;font:500 14px "Space Grotesk",sans-serif;padding:11px 20px;border-radius:999px;cursor:pointer;color:var(--tx)}
.as-per button.on{background:var(--tx);color:#fff}.as-per small{color:var(--kl);margin-left:4px}
.as-planos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:40px;align-items:stretch}
.as-p{position:relative;display:flex;flex-direction:column;padding:32px 30px 30px;background:#fff;border-radius:var(--rd)}
.as-dest{background:var(--esc);color:#F1EEE9;box-shadow:0 30px 60px -30px rgba(91,63,208,.6)}
.as-dest .as-pk,.as-dest .as-pv b{color:#F1EEE9}.as-dest .as-ps,.as-dest .as-pv small{color:#B5B0C5}.as-dest li{color:#E8E4F0}.as-dest li svg{color:var(--kl)}.as-dest ul{border-top-color:rgba(255,255,255,.12)!important}
.as-dest .as-pill{background:#F1EEE9;border-color:#F1EEE9;color:var(--tx)}
.as-tag{position:absolute;top:28px;right:26px;padding:5px 11px;border-radius:999px;background:var(--k);color:#fff;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.as-pk{margin:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--tx)}
.as-pv{margin:18px 0 4px;color:var(--tx)}.as-pv b{font-weight:500;font-size:46px;letter-spacing:-.035em}.as-pv small{font-size:15px;color:var(--mu);margin-left:4px}
.as-ps{margin:0 0 22px;font-size:14px;color:var(--mu);line-height:1.5}
.as-p ul{list-style:none;margin:0 0 28px;padding:22px 0 0;border-top:1px solid var(--fio);flex:1}
.as-p li{display:flex;gap:10px;padding:6px 0;font-size:14.5px;line-height:1.45}
.as-p .as-pill{width:100%}
.as-extras{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.as-x{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:26px 28px;border:1px solid var(--fio);border-radius:var(--rd)}
.as-x h3{font-size:19px;margin:8px 0 6px}.as-x .as-ps{margin:0}
/* credibilidade */
.as-cred{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.as-bd-esc h2{color:#F1EEE9}.as-bd-esc .as-vk{color:var(--kl)}.as-bd-esc .as-lead{color:#B5B0C5}
.as-cred-n{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(255,255,255,.1);border-radius:var(--rd);overflow:hidden}
.as-cred-n li{background:var(--esc);padding:30px 28px}.as-cred-n b{display:block;font-size:40px;font-weight:500;letter-spacing:-.03em;line-height:1;color:#F1EEE9}
.as-cred-n span{display:block;margin-top:10px;font-size:14px;color:#B5B0C5;line-height:1.45}
/* dúvidas */
.as-faq{max-width:800px;margin:0 auto}
.as-faq details{border-bottom:1px solid var(--fio);padding:22px 4px}.as-faq details:first-child{border-top:1px solid var(--fio)}
.as-faq summary{cursor:pointer;font-size:17px;font-weight:500;list-style:none;display:flex;justify-content:space-between;gap:20px}
.as-faq summary::-webkit-details-marker{display:none}
.as-faq summary:after{content:"+";font-weight:400;font-size:22px;line-height:1;color:var(--k);transition:transform .2s}.as-faq details[open] summary:after{transform:rotate(45deg)}
.as-faq details p{margin:12px 0 0;color:var(--mu);font-size:15.5px;line-height:1.6}
/* chamada final */
.as-bd-fim{padding-top:104px}
.as-fim{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);border-radius:28px;background:var(--esc) url(../astra/personagens/fundos/f-biblioteca.webp) right center/cover;overflow:hidden;position:relative;isolation:isolate}
.as-fim:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,var(--esc) 45%,rgba(18,16,25,.5))}
.as-fim-t{padding:64px 56px}.as-fim h2{font-size:clamp(30px,3.6vw,46px);line-height:1.08;color:#F1EEE9;max-width:480px}
.as-fim p{color:#B5B0C5;margin:16px 0 30px;font-size:17px;line-height:1.55;max-width:440px}
.as-fim-a{display:flex;justify-content:center;align-items:flex-end;min-height:320px}
.as-fim-a img{height:360px;width:auto;margin:0 -30px -44px}
@media(max-width:1000px){.as-bd{padding:80px 0}.as-hero,.as-eb,.as-jeito,.as-cred,.as-fim{grid-template-columns:minmax(0,1fr)}.as-hero-a{height:400px}.as-eb,.as-jeito,.as-cred{gap:40px}
 .as-num{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 0}.as-num li:nth-child(3){border-left:0;padding-left:0}
 .as-passos,.as-ets,.as-planos{grid-template-columns:minmax(0,1fr)}.as-bento{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.as-b-lg{grid-column:1/-1}
 .as-extras{grid-template-columns:minmax(0,1fr)}.as-eb-a{min-height:0}.as-fim-a{min-height:240px}.as-fim-a img{height:260px}.as-astro{flex-direction:column;align-items:flex-start}}
@media(max-width:640px){.as-bd{padding:64px 0}.as-bd-hero{padding:14px 0 48px}.as-w{padding:0 14px}.as-cab{margin-bottom:36px}.as-hero{border-radius:22px}.as-hero-t{padding:34px 24px 32px}.as-logo{margin-bottom:28px}.as-logo svg{height:24px}.as-sub{font-size:16.5px}.as-hero-a{height:320px}
 .as-num{padding:22px}.as-num b{font-size:30px}.as-num li{padding:0 14px}.as-num li:nth-child(odd){border-left:0;padding-left:0}
 .as-bento{grid-template-columns:minmax(0,1fr)}.as-b{min-height:0;padding:24px}.as-b-img .as-b-t{padding:24px 24px 0}
 .as-trilho{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 0}.as-trilho li:nth-child(4):before{display:none}
 .as-eb-a{padding:20px;border-radius:20px}.as-vit{padding:22px 20px}.as-eb-n{gap:24px}
 .as-jeito-a{height:360px}.as-pl-cab{grid-template-columns:minmax(0,1fr)}.as-per{width:100%}.as-per button{flex:1}.as-x{flex-direction:column;align-items:flex-start}
 .as-astro{padding:30px 24px}.as-cred-n li{padding:22px 18px}.as-cred-n b{font-size:30px}
 .as-cta .as-pill{flex:1 1 100%}.as-fim{border-radius:22px}.as-fim-t{padding:40px 24px 8px}.as-bd-fim{padding-top:64px}}
"""
pagina_astra()
