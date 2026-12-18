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

def pagina_astra():
    os.makedirs(OUT + "plataforma", exist_ok=True)
    R = "../"; CT = R + "contato/"; P = R + "astra/personagens/"
    ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    li = lambda L: "<ul>" + "".join("<li>%s<span>%s</span></li>" % (ok, t) for t in L) + "</ul>"
    cta = lambda plano, rot, cls="as-pill": '<a class="%s" href="%s?plano=%s#astra" data-axplano="%s">%s %s</a>' % (cls, CT, plano, plano, rot, seta)
    vk = lambda t: '<p class="as-vk"><span>%s</span></p>' % t
    N = _AX_N
    desc = "Astra Academy, a plataforma de estudos do Estrela Negra: física e matemática do 6º ano ao fim da graduação, com %d aulas, %s exercícios com correção, simulados, laboratório e planos a partir de R$ 0." % (N["aulas"], _AX_FMT(N["ex"]))
    ld = '<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@type": "Course", "name": "Astra Academy · Física e Matemática", "description": desc, "url": URL + "plataforma/", "inLanguage": "pt-BR",
        "provider": {"@type": "Organization", "name": "Estrela Negra", "url": URL}}, ensure_ascii=False)
    h = [cabeca("Astra Academy · a plataforma de estudos do Estrela Negra", desc, URL + "plataforma/", OG.get("sobre", ""), "website", R, "plataforma/", ld)]
    h.append('</div><main class="as"><div class="as-w">')  # fecha o .topo do site: daqui para baixo é a Astra
    # ---------- herói: painel escuro da plataforma, com tripulante e fundo da estação
    h.append('<section class="as-hero"><div class="as-hero-t"><span class="as-logo">%s</span>' % _ax_svg("astra_horizontal", True)
             + vk("A plataforma de estudos do Estrela Negra")
             + '<h1>Física e matemática, <em>do 6º ano ao fim da graduação</em></h1>'
             '<p>Aulas curtas com teoria, exemplo resolvido, exercício com correção na hora e teste rápido. Um laboratório para mexer na física, simulados, flashcards e uma tripulação que estuda junto com você.</p>'
             '<div class="as-cta">' + cta("estudante", "Quero assinar") + '<a class="as-pill lin" href="#planos">Ver planos e valores</a></div>'
             '<p class="as-conv">Já recebeu convite? <a href="%sastra/acesso/">Entre com o Google</a></p></div>' % R
             + '<div class="as-hero-a" style="background-image:url(%sfundos/f-conves.webp)"><img src="%slyra.webp" alt="Lyra, tripulante da Astra" width="689" height="1100"><span class="as-hero-cap"><b>Lyra</b>Astrônoma da torre norte</span></div></section>' % (P, P))
    h.append('<ul class="as-num">%s</ul>' % "".join('<li><b>%s</b><span>%s</span></li>' % (v, r) for v, r in (
        (N["disc"], "disciplinas"), (N["aulas"], "aulas"), (_AX_FMT(N["ex"]), "exercícios com correção"), (_AX_FMT(N["q"]), "questões de simulado"), (_AX_FMT(N["cards"]), "flashcards"))))
    # ---------- dois jeitos de estudar (o mesmo convite da tela de entrada da plataforma)
    h.append('<section class="as-sec">' + vk("Bem-vindo à Astra Academy") + '<h2>Uma plataforma, dois jeitos de estudar</h2>'
             '<p class="as-lead">As aulas, os exercícios e o seu progresso são os mesmos nos dois. Você escolhe o visual quando entra e troca quando quiser.</p>'
             '<div class="as-modos"><article class="as-card as-modo"><div class="as-modo-img" style="background-image:url(%sfundos/f-nebulosa.webp)"><img src="%saurora.webp" alt="" loading="lazy"><span class="as-chip">Nv. 1</span></div>'
             '<div class="as-modo-t"><h3>Gamificado</h3><p>Tripulantes, missões diárias, itens, conquistas e um mapa de níveis. Para quem gosta de jogar enquanto aprende.</p></div></article>'
             '<article class="as-card as-modo"><div class="as-modo-img as-mock"><i class="m1"></i><i class="m2"></i><i class="m3"></i><span class="m4"><i></i><i></i><i></i></span></div>'
             '<div class="as-modo-t"><h3>Clássico</h3><p>Visual limpo e direto, só com as aulas, os exercícios e o seu progresso. Sem distrações.</p></div></article></div></section>' % (P, P))
    # ---------- aula em sete passos
    PASSOS = [("Missão", "Um desafio e o seu palpite. No fim, você descobre se acertou."), ("Teoria", "Texto curto, figuras e fórmulas escritas como num livro."),
              ("Brinque", "Mexa, arraste e teste: a ideia acontecendo na tela."), ("Fórmulas", "O resumo do que usar e as pegadinhas que mais derrubam."),
              ("Exemplos", "Tente no papel antes de abrir a resolução."), ("Exercícios", "Digite o resultado e aperte Conferir: correção na hora."),
              ("Teste rápido", "Múltipla escolha para fechar a aula e somar luz.")]
    h.append('<section class="as-sec">' + vk("Como é uma aula") + '<h2>Sete passos, 15 a 20 minutos</h2>'
             '<p class="as-lead">Toda aula segue o mesmo caminho, então você sempre sabe onde parou e o que vem depois.</p>'
             '<ol class="as-card as-passos">%s</ol></section>' % "".join('<li><i>%d</i><b>%s</b><span>%s</span></li>' % (k + 1, t, d) for k, (t, d) in enumerate(PASSOS)))
    # ---------- recursos
    REC = [("lab", "Laboratório", "Simuladores próprios (lançamento oblíquo, órbitas de Kepler, circuito RC, fenda dupla) e simulações PhET dentro das aulas."),
           ("sim", "Simulados", "Monte o seu em três passos, por disciplina e dificuldade, com comentário em todas as questões."),
           ("tri", "Trilhas", "Caminhos prontos, como o ciclo básico de engenharia, desenhados como uma constelação de pré-requisitos."),
           ("pla", "Plano de estudos", "Diga quanto tempo tem por dia e a Astra monta a sua semana."),
           ("fla", "Flashcards", "Repetição espaçada: o cartão que você erra volta antes; o que você sabe, só depois."),
           ("des", "Meu desempenho", "Acerto por disciplina e por assunto, para saber onde vale a pena insistir."),
           ("for", "Formulário e lista", "Cada disciplina tem formulário e lista para imprimir, com gabarito."),
           ("fon", "Fontes abertas", "Toda aula indica o capítulo do livro e materiais abertos: OpenStax, MIT OpenCourseWare, NASA e ESO."),
           ("jog", "Ranking e conquistas", "Luz por aula concluída, noites seguidas de estudo, medalhas e o ranking da turma.")]
    h.append('<section class="as-sec">' + vk("O que vem junto") + '<h2>Tudo para estudar num lugar só</h2>'
             '<div class="as-rec">%s</div></section>' % "".join('<article class="as-card"><span class="as-ic">%s</span><h3>%s</h3><p>%s</p></article>' % (_ax_ic(k), t, d) for k, t, d in REC))
    # ---------- tripulação
    TRIP = ["lyra", "aurora", "iris", "orion", "sirius", "atlas"]
    h.append('<section class="as-sec as-trip">' + vk("A tripulação") + '<h2>Cada área tem quem estude com você</h2>'
             '<p class="as-lead">No modo gamificado você escolhe um tripulante. Ele comenta as aulas, dá dicas nas questões e sobe de nível junto com você.</p>'
             '<div class="as-tri">%s</div></section>' % "".join(
                 '<article class="as-card as-tr a-%s"><span class="as-tr-f"><img src="%s%s_r.webp" alt="" loading="lazy"></span><b>%s</b><small>%s</small><em>%s · Caminho do %s</em></article>' % (a, P, i, n, t, _AX_AREA[a], cam)
                 for i in TRIP if i in _AX_PERS for n, a, cam, t in [_AX_PERS[i]]))
    # ---------- disciplinas
    def col(seg, tit):
        L = _ax_etapa(seg)
        return '<article class="as-card as-et"><div class="as-et-c"><h3>%s</h3><span>%d disciplinas</span></div><ul>%s</ul></article>' % (tit, len(L), "".join("<li><span>%s</span>%s</li>" % (t, "<em>%s</em>" % n if n and seg != "Graduação" else "") for _, t, n in L))
    h.append('<section class="as-sec">' + vk("Disciplinas") + '<h2>O que dá para estudar</h2>'
             '<p class="as-lead">Matemática e física em três etapas. Astronomia e Astrofísica é um curso à parte, com %d aulas, para somar a qualquer plano.</p>'
             '<div class="as-ets">%s%s%s</div></section>' % (_AX_AULAS_ASTRO, col("Fundamental", "Ensino Fundamental"), col("Médio", "Ensino Médio"), col("Graduação", "Graduação")))
    # ---------- planos (mesmo desenho da tela Planos e acesso)
    h.append('<section class="as-sec as-pl" id="planos"><div class="as-pl-cab"><div>' + vk("Planos") + '<h2>Escolha como estudar</h2>'
             '<p class="as-lead">Preços de lançamento. Para assinar, é só falar com a gente: o botão de cada plano leva para a página de contato, e a resposta chega por e-mail com o passo a passo.</p></div>'
             '<div class="as-per" role="radiogroup" aria-label="Período de cobrança"><button type="button" role="radio" aria-checked="false" data-axp="m">Mensal</button><button type="button" role="radio" aria-checked="true" class="on" data-axp="a">Anual <small>−33%</small></button></div></div>'
             '<div class="as-planos">'
             '<article class="as-card as-p"><p class="as-pk">Grátis</p><p class="as-pv"><b>R$ 0</b></p><p class="as-ps">Para conhecer a plataforma.</p>' + li(["A 1ª aula de cada disciplina", "Exercícios com correção nessas aulas", "Ranking e conquistas", "Flashcards do dia"]) + cta("gratis", "Começar grátis", "as-pill lin") + '</article>'
             '<article class="as-card as-p as-dest"><span class="as-tag">Mais escolhido</span><p class="as-pk">Estudante</p><p class="as-pv" data-axv="34,90|23,25"><b>R$ <span>23,25</span></b><small>/mês</small></p><p class="as-ps" data-axs="cobrado por mês, cancele quando quiser|R$ 279 por ano, à vista ou em até 12×">R$ 279 por ano, à vista ou em até 12×</p>'
             + li(["Todas as %d aulas de matemática e física" % N["aulas"], "Todos os exercícios, com gráfico de desempenho", "Simulados, trilhas e plano de estudos", "Laboratório com simuladores", "Certificado por disciplina"]) + cta("estudante", "Assinar") + '</article>'
             '<article class="as-card as-p"><p class="as-pk">Estudante de escola pública</p><p class="as-pv" data-axv="17,45|11,58"><b>R$ <span>11,58</span></b><small>/mês</small></p><p class="as-ps" data-axs="metade do preço, cobrado por mês|R$ 139 por ano, metade do preço">R$ 139 por ano, metade do preço</p>'
             + li(["Tudo do plano Estudante", "Para quem estuda em escola ou universidade pública, ou tem ProUni ou Fies", "Comprovante de matrícula uma vez por ano"]) + cta("escola-publica", "Pedir o desconto", "as-pill lin") + '</article></div>'
             '<article class="as-card as-extra"><div><p class="as-pk">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p class="as-ps">%d aulas, do céu a olho nu à cosmologia: astronomia de posição, mecânica celeste, estrelas, galáxias e relatividade geral. Soma a qualquer plano.</p></div>' % _AX_AULAS_ASTRO
             + '<div class="as-extra-v"><p class="as-pv" data-axv="14,90|9,92"><b>R$ <span>9,92</span></b><small>/mês</small></p><p class="as-ps" data-axs="cobrado por mês|R$ 119 por ano, à vista ou em até 12×">R$ 119 por ano, à vista ou em até 12×</p>' + cta("astronomia", "Quero o curso", "as-pill lin") + '</div></article>'
             '<article class="as-card as-escolas"><div>' + vk("Escolas e cursinhos") + '<h3>Assine para os seus alunos</h3><p class="as-ps">A escola compra as vagas e cada aluno entra com o Google da escola ou o próprio. O professor acompanha a turma num painel só.</p>'
             + li(["Painel do professor com turmas, progresso e assuntos fracos", "Listas e simulados montados a partir do banco de exercícios", "Relatório mensal por turma para a coordenação", "Acesso de professores incluso, sem custo extra"]) + '</div>'
             '<div><table class="as-tb"><thead><tr><th>Alunos</th><th>Por aluno / mês</th></tr></thead><tbody><tr><td>50 a 149</td><td><b>R$ 19,90</b></td></tr><tr><td>150 a 499</td><td><b>R$ 16,90</b></td></tr><tr><td>500 a 999</td><td><b>R$ 14,90</b></td></tr><tr><td>1.000 ou mais, redes e prefeituras</td><td><b>sob consulta</b></td></tr></tbody></table>'
             '<p class="as-tbn">Contrato anual a partir de 50 alunos, por boleto com nota fiscal. Implantação de R$ 1.500 (turmas, painel e formação dos professores), isenta no pagamento anual à vista. Escolas públicas têm 30% de desconto.</p>' + cta("escolas", "Quero para a minha escola") + '</div></article></section>')
    # ---------- dúvidas
    FAQ = [("Como eu assino?", "Pelo botão do plano, que leva para a página de contato. Você manda um e-mail dizendo o plano e o período, e a gente responde com o passo a passo e libera o seu acesso."),
           ("Por que entrar com o Google?", "É mais rápido e seguro: você não cria senha nova, e o seu progresso (aulas, exercícios, conquistas) fica salvo na sua conta e aparece em qualquer aparelho."),
           ("Tem videoaula?", "As aulas já estão completas em texto, figuras, exemplos e exercícios. As videoaulas com os professores estão sendo gravadas e entram em cada aula assim que ficam prontas, sem custo extra."),
           ("Posso cancelar quando quiser?", "Sim. No mensal você cancela a qualquer momento; no anual, o acesso continua até o fim do período pago."),
           ("Como funciona o desconto de escola pública?", "Você envia o comprovante de matrícula (escola ou universidade pública, ProUni ou Fies) uma vez por ano e paga metade do preço."),
           ("Funciona no celular?", "Funciona. A Astra roda no navegador do celular, do tablet e do computador, sem instalar nada.")]
    h.append('<section class="as-sec">' + vk("Dúvidas") + '<h2>Perguntas frequentes</h2><div class="as-card as-faq">%s</div></section>' % "".join("<details><summary>%s</summary><p>%s</p></details>" % q for q in FAQ))
    # ---------- chamada final
    h.append('<section class="as-fim"><div class="as-fim-t"><span class="as-logo">%s</span><h2>Bora estudar com a <em>Astra?</em></h2><p>Conta pra gente o que você quer estudar e qual plano faz sentido. A resposta chega por e-mail.</p>'
             '<div class="as-cta">%s</div></div><div class="as-fim-a"><img src="%sorion.webp" alt="" loading="lazy"><img src="%siris.webp" alt="" loading="lazy"></div></section></div></main>' % (_ax_svg("astra_horizontal", True), cta("estudante", "Falar com a gente"), P, P))
    h.append('<script>(function(){var r=document.querySelector(".as-pl");if(!r)return;r.addEventListener("click",function(e){var b=e.target.closest("[data-axp]");if(!b)return;var an=b.getAttribute("data-axp")==="a";'
             'r.querySelectorAll("[data-axp]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)});'
             'r.querySelectorAll("[data-axv]").forEach(function(v){v.querySelector("span").textContent=v.getAttribute("data-axv").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axs]").forEach(function(v){v.textContent=v.getAttribute("data-axs").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axplano]").forEach(function(a){var p=a.getAttribute("data-axplano");if(p==="gratis"||p==="escolas")return;a.href=a.href.replace(/\\?plano=[^#]*/,"?plano="+p+(an?"-anual":"-mensal"))})})})()</script>')
    h.append("<style>" + AX_CSS + "</style>")
    h.append(rodape(R)); open(OUT + "plataforma/index.html", "w", encoding="utf-8").write("\n".join(h))
    NOVAS_URLS.append(URL + "plataforma/")

AX_CSS = """
.as{--k:#5B3FD0;--kl:#B9A2FF;--tx:#16141C;--mu:#5E596C;--mu2:#8A8599;--fio:rgba(22,20,28,.11);--pg:#F3F1F8;--pan:#FFFFFF;--rd:16px;--esc:#121019;background:var(--pg);color:var(--tx);font-family:"Space Grotesk",system-ui,sans-serif;padding:28px 0 72px}
.as-w{max-width:1200px;margin:0 auto;padding:0 32px}
.as h1,.as h2,.as h3{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;letter-spacing:-.025em;color:var(--tx)}
.as-vk{display:flex;align-items:center;gap:9px;margin:0 0 10px;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--k)}
.as .as-vk{font-size:11px!important;line-height:1.4!important;letter-spacing:.2em!important}
.as-vk:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg);flex:none}
.as-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:13px 24px;border-radius:999px;background:var(--tx);color:#fff;font:500 14.5px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;white-space:nowrap;border:1px solid var(--tx);cursor:pointer;transition:transform .2s,box-shadow .2s,background .2s}
.as-pill svg{width:16px;height:16px}
.as-pill:hover{transform:translateY(-1px);box-shadow:0 24px 48px -22px rgba(135,98,243,.65);color:#fff}
.as-pill.lin{background:transparent;color:var(--tx)}.as-pill.lin:hover{color:var(--tx);border-color:var(--k)}
.as-card{background:var(--pan);border:1px solid var(--fio);border-radius:var(--rd)}
.as-hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);border-radius:var(--rd);background:var(--esc);color:#F1EEE9;overflow:hidden;isolation:isolate;min-height:520px}
.as-hero-t{padding:48px 48px 44px;display:flex;flex-direction:column;justify-content:center}
.as-logo{display:block;margin:0 0 26px}.as-logo svg{display:block;height:34px;width:auto}
.as-hero .as-vk{color:var(--kl)}
.as-hero h1{margin:4px 0 18px;font-size:clamp(34px,4.2vw,56px);line-height:1.06;color:#F1EEE9}
.as-hero h1 em{font-style:normal;color:var(--kl)}
.as-hero-t>p{color:#B5B0C5;font-size:16.5px;line-height:1.6;margin:0 0 28px;max-width:560px}
.as-cta{display:flex;flex-wrap:wrap;gap:10px}
.as-hero .as-pill,.as-fim .as-pill{background:#F1EEE9;border-color:#F1EEE9;color:var(--tx)}
.as-hero .as-pill.lin{background:transparent;color:#F1EEE9;border-color:rgba(255,255,255,.25)}.as-hero .as-pill.lin:hover{border-color:var(--kl)}
.as-hero .as-conv{margin:20px 0 0;font-size:13.5px;color:#8D8899}.as-conv a{color:var(--kl);text-decoration:underline;text-underline-offset:3px}
.as-hero-a{position:relative;background:#0A090E center/cover;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.as-hero-a:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--esc),rgba(18,16,25,0) 35%),linear-gradient(0deg,rgba(18,16,25,.85),rgba(18,16,25,0) 40%)}
.as-hero-a img{position:relative;height:96%;max-height:560px;width:auto;margin-top:auto}
.as-hero-cap{position:absolute;left:24px;bottom:22px;display:flex;flex-direction:column;gap:2px;font-size:12.5px;color:#B5B0C5}.as-hero-cap b{font-weight:500;font-size:15px;color:#F1EEE9}
.as-num{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.as-num li{background:var(--pan);border:1px solid var(--fio);border-radius:var(--rd);padding:20px 22px}
.as-num b{display:block;font-weight:500;font-size:32px;line-height:1;letter-spacing:-.02em}
.as-num span{display:block;margin-top:8px;font-size:13px;color:var(--mu)}
.as-sec{padding:76px 0 0}
.as-sec>h2,.as-pl-cab h2{font-size:clamp(28px,3vw,38px);line-height:1.1;margin:0}
.as-lead{font-size:16px;line-height:1.6;color:var(--mu);max-width:640px;margin:12px 0 0}
.as-modos{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px}
.as-modo{overflow:hidden;display:flex;flex-direction:column}
.as-modo-img{position:relative;height:240px;background:#1B1924 center/cover;display:flex;justify-content:center;align-items:flex-end;overflow:hidden}
.as-modo-img img{height:115%;width:auto;transform:translateY(16%)}
.as-chip{position:absolute;top:14px;left:14px;padding:5px 10px;border:1px solid rgba(255,255,255,.4);border-radius:999px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(18,16,25,.5)}
.as-mock{background:#F2F0F7;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:12px;padding:30px 36px}
.as-mock i{display:block;height:10px;border-radius:999px;background:#E1DCF0}.as-mock .m1{width:40%;height:16px;background:#B9AAEC}.as-mock .m2{width:80%}.as-mock .m3{width:62%}
.as-mock .m4{display:flex;flex-direction:column;gap:10px;margin-top:8px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--fio)}.as-mock .m4 i:nth-child(1){width:70%}.as-mock .m4 i:nth-child(2){width:90%}.as-mock .m4 i:nth-child(3){width:45%;background:#EDE9FA}
.as-modo-t{padding:22px 24px 24px}.as-modo-t h3{font-size:20px;margin:0 0 6px}.as-modo-t p{margin:0;color:var(--mu);font-size:14.5px;line-height:1.55}
.as-passos{list-style:none;margin:28px 0 0;padding:28px 24px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:0;position:relative}
.as-passos li{position:relative;padding:0 12px}
.as-passos li:before{content:"";position:absolute;top:17px;left:46px;right:-12px;height:1px;background:var(--fio)}.as-passos li:last-child:before{display:none}
.as-passos i{position:relative;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#EDE9FA;color:var(--k);font-style:normal;font-weight:500;font-size:14px}
.as-passos li:first-child i{background:var(--tx);color:#fff}
.as-passos b{display:block;font-weight:500;font-size:15.5px;margin:14px 0 6px}
.as-passos span{display:block;font-size:13px;line-height:1.5;color:var(--mu)}
.as-rec{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:28px}
.as-rec .as-card{padding:24px}
.as-ic{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:12px;background:#EDE9FA;color:var(--k)}
.as-ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.as-rec h3{font-size:17px;margin:16px 0 6px}.as-rec p{margin:0;color:var(--mu);font-size:14.5px;line-height:1.55}
.as-tri{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-top:28px}
.as-tr{padding:18px 16px 18px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px}
.as-tr-f{display:block;width:96px;height:96px;border-radius:50%;overflow:hidden;background:#1B1924;margin-bottom:10px;box-shadow:0 0 0 3px #fff,0 0 0 4px var(--fio)}
.as-tr.a-fisica .as-tr-f{background:#24324A}.as-tr.a-matematica .as-tr-f{background:#2E2547}.as-tr.a-observacao .as-tr-f{background:#1F1B33}
.as-tr-f img{width:100%;height:100%;object-fit:cover}
.as-tr b{font-weight:500;font-size:16px}.as-tr small{font-size:12.5px;color:var(--mu);line-height:1.4}.as-tr em{font-style:normal;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--k);margin-top:6px}
.as-ets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:28px;align-items:start}
.as-et{padding:22px 22px 10px}
.as-et-c{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--fio)}
.as-et-c h3{font-size:18px;margin:0}.as-et-c span{font-size:12px;color:var(--k);font-weight:500}
.as-et ul{list-style:none;margin:0;padding:0}
.as-et li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--fio);font-size:14px}.as-et li:last-child{border-bottom:0}
.as-et li em{font-style:normal;font-size:12px;color:var(--mu2);white-space:nowrap}
.as-pl-cab{display:flex;justify-content:space-between;align-items:flex-end;gap:28px;flex-wrap:wrap}
.as-per{display:inline-flex;padding:4px;border-radius:999px;background:var(--pan);border:1px solid var(--fio)}
.as-per button{border:0;background:none;font:500 13.5px "Space Grotesk",sans-serif;padding:10px 18px;border-radius:999px;cursor:pointer;color:var(--tx)}
.as-per button.on{background:var(--tx);color:#fff}.as-per small{color:var(--kl);margin-left:4px}
.as-planos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:28px}
.as-p{position:relative;display:flex;flex-direction:column;padding:28px 26px 26px}
.as-dest{border:1.5px solid var(--k);box-shadow:0 22px 50px -32px rgba(91,63,208,.7)}
.as-tag{position:absolute;top:-11px;left:24px;padding:4px 12px;border-radius:999px;background:var(--k);color:#fff;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.as-pk{margin:0;font-size:11.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--tx)}
.as-pv{margin:14px 0 2px}.as-pv b{font-weight:500;font-size:40px;letter-spacing:-.03em}.as-pv small{font-size:14px;color:var(--mu);margin-left:4px}
.as-ps{margin:0 0 18px;font-size:13.5px;color:var(--mu);line-height:1.5}
.as-p ul,.as-escolas ul{list-style:none;margin:0 0 24px;padding:18px 0 0;border-top:1px solid var(--fio);flex:1}
.as li svg{width:16px;height:16px;flex:none;margin-top:2px;color:var(--k)}
.as-p li,.as-escolas li{display:flex;gap:10px;padding:6px 0;font-size:14px;line-height:1.45}
.as-p .as-pill{width:100%}
.as-extra{display:flex;justify-content:space-between;align-items:center;gap:32px;padding:26px;margin-top:16px}
.as-extra h3,.as-escolas h3{font-size:22px;margin:8px 0 6px}.as-extra .as-ps{max-width:560px;margin:0}.as-extra-v{flex:none;text-align:right}.as-extra-v .as-ps{margin:0 0 14px}
.as-escolas{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;padding:28px;margin-top:16px}
.as-tb{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:14px}
.as-tb th{text-align:left;font-size:11px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--mu);padding:0 0 10px;border-bottom:1px solid var(--fio)}
.as-tb td{padding:12px 0;border-bottom:1px solid var(--fio)}.as-tb td:last-child,.as-tb th:last-child{text-align:right}
.as-tbn{font-size:13px;line-height:1.55;color:var(--mu);margin:0 0 20px}
.as-faq{margin-top:28px;padding:6px 26px}
.as-faq details{border-bottom:1px solid var(--fio);padding:18px 0}.as-faq details:last-child{border-bottom:0}
.as-faq summary{cursor:pointer;font-size:16.5px;font-weight:500;list-style:none;display:flex;justify-content:space-between;gap:20px}
.as-faq summary::-webkit-details-marker{display:none}
.as-faq summary:after{content:"+";font-weight:400;font-size:22px;line-height:1;color:var(--k)}.as-faq details[open] summary:after{content:"−"}
.as-faq details p{margin:10px 0 0;color:var(--mu);font-size:14.5px;line-height:1.6;max-width:760px}
.as-fim{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);margin-top:76px;border-radius:var(--rd);background:var(--esc) url(../astra/personagens/fundos/f-biblioteca.webp) right center/cover;overflow:hidden;position:relative;isolation:isolate}
.as-fim:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,var(--esc) 40%,rgba(18,16,25,.55))}
.as-fim-t{padding:48px}.as-fim h2{font-size:clamp(28px,3vw,40px);margin:0 0 10px;color:#F1EEE9}.as-fim h2 em{font-style:normal;color:var(--kl)}
.as-fim p{color:#B5B0C5;margin:0 0 24px;font-size:16px;line-height:1.55;max-width:460px}
.as-fim-a{display:flex;justify-content:center;align-items:flex-end;gap:0;height:100%;min-height:300px}
.as-fim-a img{height:340px;width:auto;margin:0 -30px -40px}
@media(max-width:1000px){.as-hero{grid-template-columns:minmax(0,1fr)}.as-hero-a{height:380px}.as-num{grid-template-columns:repeat(3,minmax(0,1fr))}
 .as-passos{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 0}.as-passos li:before{display:none}.as-rec{grid-template-columns:repeat(2,minmax(0,1fr))}.as-tri{grid-template-columns:repeat(3,minmax(0,1fr))}
 .as-ets,.as-planos{grid-template-columns:minmax(0,1fr)}.as-escolas{grid-template-columns:minmax(0,1fr)}.as-fim{grid-template-columns:minmax(0,1fr)}.as-fim-a{min-height:240px}.as-fim-a img{height:260px}}
@media(max-width:640px){.as{padding-top:16px}.as-w{padding:0 14px}.as-hero-t{padding:30px 22px 28px}.as-logo svg{height:26px}.as-hero-a{height:320px}
 .as-num{grid-template-columns:repeat(2,minmax(0,1fr))}.as-num li:last-child{grid-column:1/-1}.as-sec{padding-top:56px}.as-modos,.as-rec{grid-template-columns:minmax(0,1fr)}
 .as-passos{grid-template-columns:minmax(0,1fr);padding:22px 18px}.as-tri{grid-template-columns:repeat(2,minmax(0,1fr))}.as-extra{flex-direction:column;align-items:flex-start}.as-extra-v{text-align:left}
 .as-cta .as-pill,.as-extra .as-pill,.as-escolas .as-pill{width:100%}.as-per{width:100%}.as-per button{flex:1}.as-fim-t{padding:30px 22px}.as-escolas{padding:22px}}
"""
pagina_astra()
