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
_AX_ASTRO = [m["t"] for m in _AXC["observacao"]["modulos"]]; _AX_SLA = {_ax_slug(t) for t in _AX_ASTRO}
def _ax_conta(k): return sum(len(a.get(k) or []) for sl, L in _AXJ.items() if sl not in _AX_SLA for a in L)  # só matemática e física: astronomia é curso à parte
_AX_AULAS = sum(len(L) for L in _AXJ.values())
_AX_AULAS_ASTRO = sum(len(_AXJ.get(_ax_slug(t), [])) for t in _AX_ASTRO)
_AX_N = {"disc": len(_AXJ) - len(_AX_ASTRO), "aulas": _AX_AULAS - _AX_AULAS_ASTRO, "ex": _ax_conta("exercicios"), "q": _ax_conta("questoes"), "cards": _ax_conta("cards")}
def _ax_ilustr():
    """cenas ilustradas das aulas de matemática e física (reforço V96 em diante)"""
    n = 0
    for f in glob.glob(AQUI + "/plataforma_teste/reforco/*.json"):
        d = json.load(open(f, encoding="utf-8"))
        if d["slug"] in _AX_SLA: continue
        A = d["aulas"]; A = A.values() if isinstance(A, dict) else A
        n += sum(1 for a in A for x in (a.get("secoes") or []) if isinstance(x, dict) and x.get("il"))
    return n
_AX_VID = len(glob.glob(AQUI + "/plataforma_teste/video/abaco-*-720.mp4"))  # fases do Modo História que já abrem com vídeo
_AX_FASES = 48 + 24 + 19  # capítulos 1, 2 e 3 (conferido na tela do Modo História em 30/12/2026)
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
# ---- v7 (21/12, Bruno: "matérias em lista/tabelinha; resuma, deixe mais objetiva; melhore o design e a diagramação;
# formulário que envia para estrelanegra.p@gmail.com, também na aba Contato").
# Página em 8 blocos: herói, barra, plataforma, gamificado, Educação Básica, matérias (tabela por etapa), planos, formulário + dúvidas.
# Personagens: no máximo 3 (Lyra, Aurora e, no formulário, nenhum). Sem cenários atrás: preto com gradiente roxo ou branco.
_AX_IC.update({
    "rel": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    "ok": "M20 6L9 17l-5-5",
    "usr": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    "mail": "M3 6h18v12H3zM3 7l9 6 9-6",
})
_AX_IC.update({"fam": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16.5 4.3a3.3 3.3 0 0 1 0 6.4M18 14.6a5.6 5.6 0 0 1 3.5 5.4",
                "prof": "M3 4h18v12H3zM12 16v4M8 20h8M7 8.5h7M7 12h4",
                "pred": "M3 21h18M5 21V9l7-5 7 5v12M10 21v-5h4v5M9 11h.01M15 11h.01"})
_AX_EMAIL = "estrelanegra.p@gmail.com"
_AX_PLANOS = [("estudante-anual", "Estudante · anual (R$ 279/ano)"), ("estudante-mensal", "Estudante · mensal (R$ 34,90/mês)"),
              ("escola-publica-anual", "Escola pública · anual (R$ 139/ano)"), ("escola-publica-mensal", "Escola pública · mensal (R$ 17,45/mês)"),
              ("astronomia-anual", "Astronomia e Astrofísica · anual (R$ 119/ano)"), ("astronomia-mensal", "Astronomia e Astrofísica · mensal (R$ 14,90/mês)"),
              ("escolas", "Escolas e cursinhos (a partir de 50 alunos)"), ("nao-sei", "Ainda não sei, quero ajuda")]

def _ax_form(origem):
    """Formulário de orçamento da Astra (30/12: criar conta não passa mais por aqui, é em /astra/entrar/?criar=1). Abre o e-mail da pessoa com o pedido já escrito.
    Usado em /plataforma/ (#assinar) e no Contato (#astra). Lê ?plano= da URL e aceita cliques em [data-axplano] da página."""
    opt = "".join('<option value="%s">%s</option>' % (v, html.escape(t)) for v, t in _AX_PLANOS)
    perfis = "".join("<option>%s</option>" % t for t in ("Estudante", "Mãe, pai ou responsável", "Professor(a)", "Escola ou cursinho"))
    return ('<form class="axf" data-axf novalidate>'
            '<div class="axf-g"><label><span>Nome</span><input name="nome" required autocomplete="name" placeholder="Seu nome"></label>'
            '<label><span>E-mail</span><input name="email" type="email" required autocomplete="email" placeholder="voce@email.com"></label></div>'
            '<div class="axf-g"><label><span>WhatsApp <small>(opcional)</small></span><input name="whatsapp" type="tel" autocomplete="tel" placeholder="(11) 90000-0000"></label>'
            '<label><span>Eu sou</span><select name="perfil" required>%s</select></label></div>'
            '<label><span>Plano de interesse</span><select name="plano" required>%s</select></label>'
            '<label><span>O que você estuda <small>(opcional)</small></span><input name="estuda" placeholder="Ex.: 8º ano, 3ª série e ENEM, Engenharia"></label>'
            '<label><span>Mensagem <small>(opcional)</small></span><textarea name="mensagem" rows="3" placeholder="Conte o que você precisa"></textarea></label>'
            '<input type="text" name="_honey" tabindex="-1" autocomplete="off" class="axf-h" aria-hidden="true">'
            '<input type="hidden" name="origem" value="%s">'
            '<button type="submit" class="axf-bt">Pedir orçamento <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
            '<p class="axf-msg" role="status" aria-live="polite"></p>'
            '<p class="axf-pv">Seus dados vão só para a equipe da Astra e servem apenas para responder ao seu pedido.</p></form>'
            % (perfis, opt, html.escape(origem))
            + "<style>" + _AX_FORM_CSS + "</style><script>" + _AX_FORM_JS.replace("__EMAIL__", _AX_EMAIL) + "</script>")

_AX_FORM_CSS = """
.axf{display:grid;gap:14px;font-family:"Space Grotesk",system-ui,sans-serif;color:#16141C}
.axf-g{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.axf label{display:grid;gap:7px;align-content:start;font-size:13px;font-weight:500;color:#16141C}.axf label small{font-weight:400;color:#8A8599}
.axf input,.axf select,.axf textarea{width:100%;box-sizing:border-box;font:400 15px/1.4 "Space Grotesk",system-ui,sans-serif;color:#16141C;background:#F5F3FA;border:1px solid rgba(22,20,28,.1);border-radius:12px;padding:13px 14px;transition:border-color .2s,box-shadow .2s,background .2s;-webkit-appearance:none;appearance:none}
.axf select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' fill='none' stroke='%235B3FD0' stroke-width='2'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:16px;padding-right:38px}
.axf textarea{resize:vertical;min-height:84px}
.axf input:focus,.axf select:focus,.axf textarea:focus{outline:0;background:#fff;border-color:#5B3FD0;box-shadow:0 0 0 4px rgba(91,63,208,.14)}
.axf .axf-er{border-color:#C2410C!important}
.axf-h{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}
.axf-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;margin-top:4px;border:0;border-radius:999px;background:#5B3FD0;color:#fff;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;cursor:pointer;transition:transform .2s,box-shadow .2s,opacity .2s}
.axf-bt svg{width:16px;height:16px}.axf-bt:hover{transform:translateY(-1px);box-shadow:0 24px 48px -20px rgba(135,98,243,.8)}.axf-bt[disabled]{opacity:.6;cursor:wait;transform:none}
.axf-msg{margin:0;font-size:14px;line-height:1.5;min-height:0}.axf-msg:empty{display:none}.axf-msg.ok{color:#2F7A4B}.axf-msg.er{color:#B4441B}.axf-msg a{color:#5B3FD0;text-decoration:underline}
.axf-pv{margin:0;font-size:12px;color:#8A8599;line-height:1.5}
.axf.enviado>*:not(.axf-fim){display:none}.axf-fim{text-align:center;padding:24px 8px}.axf-fim b{display:block;font-size:22px;font-weight:500;letter-spacing:-.02em;margin:14px 0 8px}.axf-fim p{margin:0;color:#5E596C;font-size:15px;line-height:1.55}
.axf-fim .axf-nao{margin-top:14px;font-size:14px}.axf-nao strong{font-weight:500;color:#16141C;overflow-wrap:anywhere}.axf-ac{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 20px;margin-top:20px}.axf-ac .axf-bt{padding:0 28px;margin:0}.axf-v{border:0;background:none;padding:12px 4px;color:#5B3FD0;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.axf-fim i{display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#EDE9FA;color:#5B3FD0;font-style:normal;font-size:24px}
@media(max-width:560px){.axf-g{grid-template-columns:1fr}}
"""
_AX_FORM_JS = r"""(function(){document.querySelectorAll("[data-axf]").forEach(function(f){if(f._ax)return;f._ax=1;var sel=f.querySelector("[name=plano]"),msg=f.querySelector(".axf-msg"),bt=f.querySelector(".axf-bt");
var q=(location.search.match(/[?&]plano=([a-z-]+)/)||[])[1];function pl(v){if(!v)return;if(!sel.querySelector('option[value="'+v+'"]')){v=v.replace(/-(anual|mensal)$/,"");v=sel.querySelector('option[value="'+v+'-anual"]')?v+"-anual":v}if(sel.querySelector('option[value="'+v+'"]'))sel.value=v}pl(q);
window.axPlano=pl;
f.addEventListener("submit",function(e){e.preventDefault();var ok=true;f.querySelectorAll("[required]").forEach(function(i){var b=!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value));i.classList.toggle("axf-er",b);if(b)ok=false});
if(!ok){msg.className="axf-msg er";msg.textContent="Preencha nome e um e-mail válido.";return}
if(f._honey&&f._honey.value)return;var d={};new FormData(f).forEach(function(v,k){if(k!=="_honey")d[k]=v});var nome=d.nome,pt=sel.options[sel.selectedIndex].text;
var corpo={"Nome":d.nome,"E-mail":d.email,"WhatsApp":d.whatsapp||"-","Perfil":d.perfil,"Plano":pt,"Estuda":d.estuda||"-","Mensagem":d.mensagem||"-","Página":d.origem,_subject:"[Astra] "+pt+" · "+nome,_replyto:d.email,_template:"table",_captcha:"false"};
var mt="mailto:__EMAIL__?subject="+encodeURIComponent("[Astra] "+pt+" · "+nome)+"&body="+encodeURIComponent(Object.keys(corpo).filter(function(k){return k[0]!=="_"}).map(function(k){return k+": "+corpo[k]}).join("\n"));
var txt=decodeURIComponent(mt.split("&body=")[1]);
// 30/12: o FormSubmit saiu do ar (domínio não existe mais) e não volta para cá: o pedido sai pelo e-mail da própria pessoa, já escrito
var fim=f.querySelector(".axf-fim")||f.appendChild(document.createElement("div"));fim.className="axf-fim";
fim.innerHTML='<i>✉</i><b>Falta só enviar.</b><p>Abrimos o seu e-mail com o pedido já escrito. Confira e toque em enviar.</p><p class="axf-nao">Não abriu? Copie o pedido e mande para <strong>__EMAIL__</strong>.</p><div class="axf-ac"><button type="button" class="axf-bt" data-axc>Copiar pedido</button><button type="button" class="axf-v" data-axv2>Voltar ao formulário</button></div>';
f.classList.add("enviado");msg.textContent="";
fim.querySelector("[data-axc]").onclick=function(){var b=this,ok=function(){b.textContent="Copiado"};if(navigator.clipboard)navigator.clipboard.writeText(txt).then(ok,function(){prompt("Copie o pedido:",txt)});else prompt("Copie o pedido:",txt)};
fim.querySelector("[data-axv2]").onclick=function(){f.classList.remove("enviado");fim.remove()};
location.href=mt})})})()"""

def pagina_astra():
    os.makedirs(OUT + "plataforma", exist_ok=True)
    R = "../"; P = R + "astra/personagens/"
    ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    li = lambda L: "<ul>" + "".join("<li>%s<span>%s</span></li>" % (ok, t) for t in L) + "</ul>"
    cta = lambda plano, rot, cls="as-pill", pf="": '<a class="%s" href="#assinar" data-axplano="%s"%s>%s %s</a>' % (cls, plano, ' data-axperfil="%s"' % pf if pf else "", rot, seta)
    conta = lambda rot, cls="as-pill": '<a class="%s" href="../astra/entrar/?criar=1">%s %s</a>' % (cls, rot, seta)  # 30/12: criar conta direto, sem formulário
    vk = lambda t: '<p class="as-vk"><span>%s</span></p>' % t
    ic = lambda k: '<span class="as-ic">%s</span>' % _ax_ic(k)
    cena = lambda tom, per="", extra="", cls="": '<div class="as-cena as-palco-%s %s">%s%s</div>' % (tom, cls, '<img src="%s%s.webp" alt="" loading="lazy">' % (P, per) if per else "", extra)
    split = lambda cls, img, txt, lado="e", id_="": '<section class="as-split as-split-%s %s"%s>%s<div class="as-split-t"><div>%s</div></div></section>' % (lado, cls, ' id="%s"' % id_ if id_ else "", img, txt)
    N = _AX_N; IL = _ax_ilustr(); IL_T = "mais de " + _AX_FMT(IL // 100 * 100); EB = _ax_seg_stats(("Fundamental", "Médio"))
    desc = "Astra Academy, a plataforma de matemática do Estrela Negra, com física incluída: do 6º ano à faculdade, %d aulas ilustradas, %s exercícios corrigidos na hora, slides, laboratório virtual e uma história em vídeo. Comece grátis." % (N["aulas"], _AX_FMT(N["ex"]))
    ld = '<script type="application/ld+json">%s</script>' % json.dumps({"@context": "https://schema.org", "@type": "Course", "name": "Astra Academy · Matemática e Física", "description": desc, "url": URL + "plataforma/", "inLanguage": "pt-BR",
        "provider": {"@type": "Organization", "name": "Estrela Negra", "url": URL}, "offers": {"@type": "Offer", "category": "Assinatura", "price": "23.25", "priceCurrency": "BRL"}}, ensure_ascii=False)
    h = [cabeca("Astra Academy · plataforma de matemática e física, do 6º ano à faculdade", desc, URL + "plataforma/", OG.get("sobre", ""), "website", R, "plataforma/", ld)]
    h.append('</div><main class="as">')  # fecha o .topo do site
    # 1. herói
    h.append('<section class="as-hero"><div class="as-hero-a"><img class="as-hero-mk" src="img/mk-hero.webp?v=4" srcset="img/mk-hero-m.webp?v=4 900w, img/mk-hero.webp?v=4 1800w" sizes="(max-width:1000px) 100vw, 52vw" alt="Tela inicial da Astra Academy num notebook: escolha do ano, aulas, exercícios e jogo" width="1800" height="1497" fetchpriority="high"></div>' 
             + '<div class="as-w"><div class="as-hero-t"><span class="as-logo">%s</span>' % _ax_svg("astra_horizontal", True)
             + vk("A plataforma de matemática do Estrela Negra") + '<h1>Matemática explicada <em>até fazer sentido.</em></h1>'
             '<p class="as-sub">Escolha o seu ano e comece: aulas ilustradas, conta sem passagem pulada e exercícios corrigidos na hora, do 6º ano à faculdade. E, como uma puxa a outra, <b>a física também está aqui</b>, com o mesmo cuidado.</p>'
             '<div class="as-cta">' + conta("Criar conta grátis") + '<a class="as-pill as-aluno" href="../astra/entrar/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Sou aluno</a><a class="as-lk" href="#planos">Ver planos</a></div>'
             '<p class="as-garante">%s Grátis para começar, sem prazo: a 1ª aula de cada disciplina é aberta</p></div></div></section>' % ok)
    h.append('<div class="as-barra"><div class="as-w"><ul>%s</ul></div></div>' % "".join('<li><b>%s</b><span>%s</span></li>' % (v, t) for v, t in (
        (N["aulas"], "aulas ilustradas"), (_AX_FMT(N["ex"]), "exercícios corrigidos"), (_AX_FMT(N["q"]), "questões de simulado"), (_AX_FMT(IL), "ilustrações nas aulas"), (N["disc"], "disciplinas, do 6º ano à faculdade"))))
    # imagens reais da plataforma (21/12, Bruno: mockups no topo, em "Como é estudar" e no gamificado); fonte em astra_lp/
    shutil.copytree(AQUI + "/astra_lp", OUT + "plataforma/img", dirs_exist_ok=True)
    foto = lambda n, alt: ('<div class="as-cena as-cena-foto"><img src="img/%s.webp?v=4" srcset="img/%s-m.webp?v=4 1000w, img/%s.webp?v=4 2000w" sizes="(max-width:1000px) 100vw, 52vw" alt="%s" loading="lazy" width="2000" height="1500"></div>' % (n, n, n, alt))
    # 1b. as duas matérias (28/12, Bruno: "2 personagens ilustrados"; "é uma plataforma de matemática, mas deixe claro que também tem física")
    def _mat_n(c):
        M = [m for m in _AXC[c]["modulos"] if m.get("seg") != "Astronomia"]
        return len(M), sum(len(_AXJ.get(_ax_slug(m["t"]), [])) for m in M)
    def duo(cls, per, kick, tit, txt, chips, c):
        nd, na = _mat_n(c)
        return ('<article class="as-duo-p as-duo-%s"><div class="as-duo-t"><p class="as-pk">%s</p><h3>%s</h3><p>%s</p><ul class="as-duo-n"><li><b>%d</b><span>disciplinas</span></li><li><b>%d</b><span>aulas</span></li></ul>'
                '<ul class="as-duo-c">%s</ul></div><img src="%straco/%s.webp" alt="%s, %s, em ilustração" width="702" height="1100" loading="lazy"></article>'
                % (cls, kick, tit, txt, nd, na, "".join("<li>%s</li>" % x for x in chips), P, per, _AX_PERS[per][0], _AX_PERS[per][3].lower()))
    h.append('<section class="as-bd as-branco as-duo-s" id="o-que-tem"><div class="as-w"><header class="as-cab">' + vk("O que você aprende aqui")
             + '<h2>A casa é da matemática. <em>A física mora junto.</em></h2>'
             '<p class="as-lead">Boa parte da física que se estuda na escola e na faculdade é escrita em matemática. Fazia pouco sentido separar as duas, então a gente não separou.</p></header><div class="as-duo">'
             + duo("mat", "iris", "Matemática", "Das frações ao cálculo", "Quem recebe você é a Íris, geômetra do observatório. Antes de pedir que use uma fórmula, ela faz questão de mostrar de onde a fórmula veio.",
                   ["Frações", "Equações", "Funções", "Geometria", "Trigonometria", "Cálculo"], "matematica")
             + duo("fis", "lyra", "E também física", "Do movimento à física moderna", "A Lyra, astrônoma da torre norte, prefere ver a conta funcionando. Por isso leva você ao laboratório virtual sempre que pode.",
                   ["Mecânica", "Energia", "Óptica", "Eletricidade"], "fisica")
             + '</div></div></section>')
    # 1c. para quem decide (21/12, Bruno: "atrativa para pais, professores e diretores de escola"); os recursos de escola são os do plano Escolas da própria plataforma (pt.js)
    PUB = [("fam", "Pais e responsáveis", "Você não precisa lembrar de Bhaskara <em>para ajudar.</em>",
            "A Astra explica, corrige e indica o próximo passo. A família acompanha tudo de perto, sem precisar virar professora particular depois do jantar.",
            ["Correção na hora, com o caminho certo ao lado do erro", "<b>Meu desempenho</b> mostra o acerto por assunto e o que revisar", "Missões diárias ajudam o estudo a virar hábito", "Certificado ao concluir cada disciplina"],
            cta("estudante", "Quero para o meu filho", "as-link", "Mãe, pai ou responsável"), ""),
           ("prof", "Professores", "Menos pilha de correção. <em>Mais tempo de aula.</em>",
            "A plataforma corrige os exercícios e mostra em que assunto a turma travou. Você entra em sala já sabendo por onde começar.",
            ["Painel do professor com turmas, progresso e assuntos fracos", "Slides prontos em todas as aulas, para projetar na sala", "Listas e simulados montados a partir de %s exercícios" % _AX_FMT(N["ex"]), "Conteúdo na ordem da escola, do 6º ano ao Ensino Médio", "Acesso de professores incluso, sem custo extra"],
            cta("escolas", "Quero usar com a minha turma", "as-link", "Professor(a)"), ""),
           ("pred", "Diretores e coordenadores", "A matemática da escola inteira, <em>bem acompanhada.</em>",
            "Matemática e física no mesmo lugar, com relatórios que a coordenação lê em poucos minutos e consegue usar na reunião seguinte.",
            ["Relatório mensal por turma para a coordenação", "Implantação com formação dos professores", "Contrato anual com nota fiscal, a partir de 50 alunos", "Pode entrar no material didático da mensalidade"],
            cta("escolas", "Quero para a minha escola", "as-pill", "Escola ou cursinho"), " as-pub-d")]
    # 2. a plataforma: maquete + 4 recursos
    REC = [("lab", "Laboratório virtual", "Mude o ângulo, a massa ou a velocidade e veja o que acontece com a conta."),
           ("sim", "Simulados comentados", "Questões no estilo das provas, com a resolução inteira, sem “é fácil ver que”."),
           ("tri", "Trilhas prontas", "A trilha mostra o que vem antes de quê, para ninguém chegar ao cálculo sem passar pelas funções."),
           ("des", "Seu desempenho", "O que você já domina e qual assunto merece mais uma visita.")]
    h.append(split("as-claro", foto("mk-conteudos", "Aula de números racionais da Astra Academy aberta num notebook"), vk("Como é estudar na Astra") + '<h2>Primeiro você tenta. <em>Depois a gente conversa.</em></h2>'
             '<p>Toda aula abre com um desafio, e errar nessa hora faz parte do combinado. Depois vêm os slides, a teoria ilustrada com todas as passagens da conta e os exercícios corrigidos na hora. As fontes ficam citadas, como em tudo que o Estrela Negra publica.</p>'
             '<div class="as-rec">%s</div>' % "".join('<div>%s<div><h3>%s</h3><p>%s</p></div></div>' % (ic(k), t, d) for k, t, d in REC), id_="plataforma"))
    # 2b. por dentro da aula (30/12, Bruno: "atualize prints e layout"): os 8 passos e recortes reais das telas; fonte em plataforma/divulgacao/MOCKUP_FRENTE/telas_3012
    PAS = [("Missão", "Um problema de abertura e o seu palpite, antes de qualquer teoria.", 1090, "Missão da aula: qual é o número racional logo depois de 0,5?"),
           ("Slides", "Uma ideia por tela, com letra grande. Serve para o projetor e para o celular.", 1060, "Primeiro slide da aula de números racionais"),
           ("Teoria", "Texto curto e uma cena que mostra a ideia antes da definição.", 1000, "Ilustração da teoria: naturais dentro dos inteiros, dentro dos racionais"),
           ("Brinque", "Arraste, mexa e veja o que muda. Aqui o ponto anda na reta.", 912, "Atividade: levar o ponto até menos cinco quartos na reta numérica"),
           ("Fórmulas", "O que vale guardar, com uma linha dizendo para que serve.", 1006, "Quadro de fórmulas dos números racionais"),
           ("Exemplos", "O método em etapas e problemas resolvidos sem pular passagem.", 1110, "Como resolver, em cinco etapas, e um exemplo"),
           ("Exercícios", "Três níveis e correção na hora. Errou, você vê por quê.", 1024, "Treino rápido e exercícios com correção na hora"),
           ("Desafio", "Seis perguntas seguidas para saber se a aula ficou.", 966, "Desafio relâmpago com seis perguntas")]
    h.append('<section class="as-bd as-branco" id="por-dentro"><div class="as-w"><header class="as-cab">' + vk("Por dentro da aula") + '<h2>Oito passos curtos. <em>Você sempre sabe qual é o próximo.</em></h2>'
             '<p class="as-lead">Toda aula segue o mesmo caminho. Aqui está uma inteira, a de números racionais, do 7º ano. Escolha um passo para ver a tela.</p></header>'
             + '<div class="as-pd"><div class="as-pd-l" role="tablist" aria-label="Os 8 passos da aula">%s</div>' % "".join(
                 '<button type="button" role="tab" id="pd-t%d" aria-controls="pd-p%d" aria-selected="%s"%s><b>%d</b><span><strong>%s</strong><small>%s</small></span></button>' % (k, k, "true" if k == 1 else "false", "" if k == 1 else ' tabindex="-1"', k, t, d) for k, (t, d, ht, alt) in enumerate(PAS, 1))
             + '<div class="as-pd-v">%s</div></div></div></section>' % "".join(
                 '<figure class="as-pd-p%s" id="pd-p%d" role="tabpanel" aria-labelledby="pd-t%d"><picture><source media="(max-width:640px)" srcset="img/passo-%d-m.webp?v=1"><img src="img/passo-%d.webp?v=1" alt="%s" width="1456" height="%d" loading="lazy"></picture><figcaption>%s</figcaption></figure>' % (" on" if k == 1 else "", k, k, k, k, alt, ht, d) for k, (t, d, ht, alt) in enumerate(PAS, 1))
             + """<script>(function(){var r=document.querySelector(".as-pd");if(!r)return;var T=[].slice.call(r.querySelectorAll("[role=tab]")),P=[].slice.call(r.querySelectorAll("[role=tabpanel]")),L=r.querySelector(".as-pd-l");
function vai(k,foco){T.forEach(function(t,i){t.setAttribute("aria-selected",i===k);t.tabIndex=i===k?0:-1;P[i].classList.toggle("on",i===k)});if(foco)T[k].focus({preventScroll:true});if(L.scrollWidth>L.clientWidth)L.scrollTo({left:T[k].offsetLeft-L.offsetLeft-(L.clientWidth-T[k].offsetWidth)/2,behavior:"smooth"})}
if(window.IntersectionObserver){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();r.querySelectorAll("img").forEach(function(i){i.loading="eager"})}},{rootMargin:"900px"});o.observe(r)}
T.forEach(function(t,i){t.addEventListener("click",function(){vai(i)});t.addEventListener("keydown",function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();vai((i+d+T.length)%T.length,1)}})})})()</script>""")
    # 3. gamificado
    JOGO = [("usr", "Escolha seu tripulante", "São %d companheiros de estudo, cada um com voz, história e um jeito próprio de explicar." % len(_AX_PERS)),
            ("jog", "Modo História", "São 3 capítulos e %d fases. Cada planeta guarda uma área da matéria." % _AX_FASES),
            ("tri", "Missões, medalhas e ranking", "Metas diárias com XP, medalhas de bronze a estelar e a sua posição na tripulação."),
            ("fla", "Arcade, loja e relíquias", "Minijogos para revisar e uma coleção de insígnias, molduras e roupas para conquistar.")]
    MED = ["md-bronze", "md-prata", "md-ouro", "md-platina", "md-estelar"]
    h.append(split("as-escuro as-split-jogo", foto("mk-ranking", "Mapa do planeta Ábaco, do Modo História, num notebook"),
             vk("Modo gamificado") + '<h2>Matemática com mapa, <em>fases e tripulação.</em></h2>'
             '<p>Cada conteúdo concluído vale XP, e com ele você sobe de nível, ganha medalhas e avança na história. É um bom motivo para abrir o caderno numa terça-feira à noite. Se preferir silêncio e foco, o <b>modo clássico</b> tem os mesmos conteúdos, sem o jogo.</p>'
             '<div class="as-rec as-rec-esc">%s</div>' % "".join('<div>%s<div><h3>%s</h3><p>%s</p></div></div>' % (ic(k), t, d) for k, t, d in JOGO), "d"))
    # 3a. vídeo promocional (30/12, Bruno: segundo vídeo ao falar do modo gamificado): ASTRA_PROMO_1MIN_v02; legenda por promo_1min/v02/legenda.py
    h.append('<section class="as-bd as-escuro as-promo" id="video"><div class="as-w"><header class="as-cab">' + vk("Cenas do Modo História") + '<h2>Um passeio rápido <em>pelos primeiros planetas.</em></h2>'
             '<p class="as-lead">Uma maçã despenca da torre, um pão vira fração e alguém tenta convencer o universo de que π vale 3. Tudo isso em pouco mais de um minuto.</p></header>'
             '<figure class="as-vid"><div class="as-vp"><video controls playsinline preload="none" poster="img/promo.webp?v=1" width="1280" height="720" aria-label="Vídeo com cenas do Modo História da Astra"><source src="img/promo-720.mp4?v=2" type="video/mp4" media="(min-width:700px)"><source src="img/promo-480.mp4?v=2" type="video/mp4"><track kind="captions" src="img/promo.vtt?v=2" srclang="pt-BR" label="Português"></video><button type="button" class="as-play" aria-label="Assistir às cenas do Modo História" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></button></div>'
             '<figcaption>1 min 38 s, com som e legendas.</figcaption></figure></div></section>')
    # 3b. a história em vídeo (30/12): abertura do Modo História, o mesmo arquivo da plataforma
    h.append('<section class="as-bd as-escuro as-hist" id="historia"><div class="as-w as-hist-g"><div class="as-hist-t">' + vk("Modo História") + '<h2>Alguém resolveu arredondar <em>o universo.</em></h2>'
             '<p>Ludovico Entropius, Auditor-Chefe da Entropia, acha que o cosmos tem casas decimais demais. Por ele, π vale 3 e assunto encerrado. A tripulação da Astra discorda, e para consertar o estrago precisa entender cada número que ele carimbou.</p>'
             '<p>As fases abrem respondendo a perguntas da matéria. As %d primeiras do planeta Ábaco já começam com um vídeo animado, dublado e com legendas.</p></div>' % _AX_VID
             + '<figure class="as-vid"><div class="as-vp"><video controls playsinline preload="none" poster="img/abertura.webp?v=4" width="1280" height="720"><source src="../astra/video/prologo-720.mp4?v=10" type="video/mp4" media="(min-width:700px)"><source src="../astra/video/prologo-480.mp4?v=10" type="video/mp4"><track kind="captions" src="../astra/video/prologo.vtt" srclang="pt-BR" label="Português"></video><button type="button" class="as-play" aria-label="Assistir à abertura do capítulo 1" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></button></div>'
             '<figcaption>Abertura do capítulo 1, O Arredondamento Universal. 2 min 14 s, com som.</figcaption></figure></div></section>')
    h.append('''<script>(function(){document.querySelectorAll(".as-vp").forEach(function(c){var v=c.querySelector("video"),b=c.querySelector("button");v.controls=false;b.hidden=false;
function toca(){b.hidden=true;v.controls=true;document.querySelectorAll(".as-vp video").forEach(function(o){if(o!==v)o.pause()});var p=v.play();if(p)p.catch(function(){});v.focus({preventScroll:true})}
b.addEventListener("click",toca);v.addEventListener("click",function(e){if(!b.hidden){e.preventDefault();toca()}});
v.addEventListener("ended",function(){if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen();v.controls=false;b.hidden=false;v.load()})})})()</script>''')
    # 1c. para quem decide: a lista PUB está acima
    h.append('<section class="as-bd as-branco" id="para-quem"><div class="as-w"><header class="as-cab">' + vk("Para quem é") + '<h2>Para quem estuda <em>e para quem torce por quem estuda.</em></h2>'
             '<p class="as-lead">O aluno encontra uma explicação que respeita o tempo dele. Família, professores e escola conseguem ver o que ele já entendeu e onde ainda precisa de uma mão.</p></header>'
             '<div class="as-pubs">%s</div></div></section>' % "".join(
                 '<article class="as-pub%s">%s<p class="as-pk">%s</p><h3>%s</h3><p class="as-pub-p">%s</p>%s%s</article>' % (cls, ic(k), r, t, d, li(L), c) for k, r, t, d, L, c, cls in PUB))
    # 4. Educação Básica
    # 30/12 (Bruno: tirar a caixa da pizza): o caminho do 6º ano ao 3º do Médio, com o que se aprende em cada ano (assuntos dos módulos da plataforma)
    ANO = [("6º", "ano", "Quatro operações, frações, decimais"), ("7º", "ano", "Negativos, proporção, primeiras equações"), ("8º", "ano", "Sistemas, áreas e volumes, energia"), ("9º", "ano", "2º grau, Pitágoras, luz e som"),
           ("1º", "médio", "Funções, logaritmo, leis de Newton"), ("2º", "médio", "Trigonometria, probabilidade, ondas"), ("3º", "médio", "Geometria analítica, eletricidade")]
    anos = '<ol class="as-anos">%s</ol>' % "".join('<li><b>%s</b><i>%s</i><span>%s</span></li>' % x for x in ANO)
    h.append(split("as-claro", '<div class="as-cena as-palco-esc as-cena-anos">%s</div>' % anos, vk("Ensino Fundamental e Médio") + '<h2>Uma boa base começa <em>com uma boa pergunta.</em></h2>'
             '<p>Você entra pelo seu ano e segue a mesma ordem da escola. Se faltar alguma coisa lá de trás, é só voltar um degrau. São %d disciplinas de matemática e física e, em cada conteúdo, você:</p>' % EB["disc"]
             + li(["Dá o seu palpite numa missão antes de ver a teoria", "Entende a matéria e descobre <b>como ela cai na prova</b>", "Acompanha 6 exemplos resolvidos e pratica com 12 exercícios em 3 níveis", "Fixa com treinos interativos: arrastar, ordenar e ligar pares"])
             + '<ul class="as-eb-n"><li><b>%d</b><span>conteúdos</span></li><li><b>%s</b><span>exercícios</span></li><li><b>%s</b><span>atividades de treino</span></li></ul>' % (EB["aulas"], _AX_FMT(EB["ex"]), _AX_FMT(EB["treino"]))))
    # 4b. graduação (21/12, Bruno: "uma parte destinada a alunos de graduação, fazendo ele se interessar em um suporte pra universidade")
    GR = _ax_seg_stats(("Graduação",))
    grl = lambda c: "".join('<li><span>%s</span><small>%s</small></li>' % (html.escape(m["t"]), html.escape(m.get("nivel") or "")) for m in sorted((m for m in _AXC[c]["modulos"] if m.get("seg") == "Graduação"), key=lambda m: m.get("ord", 999)))
    h.append('<section class="as-bd as-escuro as-grad" id="graduacao"><div class="as-w as-grad-g"><div class="as-grad-t">' + vk("Para quem está na faculdade")
             + '<h2>Cálculo I assusta. <em>Acompanhado, assusta bem menos.</em></h2>'
             '<p>Do Pré-cálculo às Equações Diferenciais, da Física I à Física Moderna: são %d disciplinas de matemática e física da graduação, explicadas com aquelas passagens que o livro costuma deixar “a cargo do leitor”.</p>' % GR["disc"]
             + li(["<b>Pré-cálculo</b> para recuperar a base que ficou do Ensino Médio", "Aulas ilustradas e exemplos resolvidos passo a passo, como numa monitoria", "Exercícios corrigidos na hora, para o susto não ficar para a prova", "Formulário e lista de cada disciplina, para aquela revisão da véspera"])
             + '<ul class="as-eb-n"><li><b>%d</b><span>disciplinas</span></li><li><b>%d</b><span>conteúdos</span></li><li><b>%s</b><span>exercícios</span></li></ul>' % (GR["disc"], GR["aulas"], _AX_FMT(GR["ex"]))
             + '<div class="as-cta">' + cta("estudante", "Quero suporte na faculdade", "as-pill", "Estudante") + '</div></div>'
             '<div class="as-grad-c"><div><p class="as-pk">Matemática</p><ul>%s</ul></div><div><p class="as-pk">Física</p><ul>%s</ul></div></div></div></section>' % (grl("matematica"), grl("fisica")))
    # 5. matérias: tabela por etapa, com abas
    AREA = {"matematica": "Matemática", "fisica": "Física", "observacao": "Astronomia"}
    def linhas(seg):
        L = []
        for c in ("matematica", "fisica", "observacao"):
            L += sorted(((m.get("ord", 999), m["t"], AREA[c], len(_AXJ.get(_ax_slug(m["t"]), [])) or len(m.get("aulas") or [])) for m in _AXC[c]["modulos"] if m.get("seg") == seg))
        return L
    ETP = [("fund", "Fundamental", "Ensino Fundamental", "6º ao 9º ano"), ("med", "Médio", "Ensino Médio e ENEM", "1ª à 3ª série"),
           ("fac", "Graduação", "Faculdade", "ciclo básico"), ("ast", "Astronomia", "Astronomia", "curso à parte")]
    abas = "".join('<button type="button" role="tab" aria-selected="%s" data-axt="%s"%s>%s <small>%d</small></button>' % ("true" if k == 0 else "false", e, ' class="on"' if k == 0 else "", t, len(linhas(s))) for k, (e, s, t, _) in enumerate(ETP))
    tabs = ""
    for k, (e, s, t, sub) in enumerate(ETP):
        L = linhas(s)
        tabs += ('<div class="as-tab" data-axp-t="%s"%s><table><thead><tr><th>Disciplina</th><th>Área</th><th>Conteúdos</th></tr></thead><tbody>%s</tbody></table></div>'
                 % (e, "" if k == 0 else " hidden", "".join('<tr><td>%s</td><td><span class="as-ar as-ar-%s">%s</span></td><td>%d</td></tr>' % (html.escape(n), _ax_slug(a)[:3], a, q) for _, n, a, q in L)))
    h.append('<section class="as-bd as-branco" id="materias"><div class="as-w as-mat"><header class="as-cab">' + vk("Matérias") + '<h2>Escolha por onde <em>começar.</em></h2>'
             '<p class="as-lead">A matemática vem primeiro na lista e a física logo em seguida, na ordem em que aparecem na escola. Voltar algumas casas para rever a base também vale, e costuma ser uma ótima ideia. Astronomia e Astrofísica é um curso à parte.</p></header>'
             '<div><div class="as-abas" role="tablist" aria-label="Etapas">%s</div>%s</div></div></section>' % (abas, tabs))
    # 6. planos (21/12, Bruno: escola pública sai do destaque; o terceiro cartão é o plano para escolas em geral, com as faixas da própria plataforma)
    FAIXAS = [("50 a 149 alunos", "R$ 19,90"), ("150 a 499 alunos", "R$ 16,90"), ("500 a 999 alunos", "R$ 14,90"), ("1.000 ou mais", "sob consulta")]
    h.append('<section class="as-bd as-claro" id="planos"><div class="as-w"><div class="as-pl"><div class="as-pl-cab">' + vk("Planos") + '<h2>Para estudar em casa <em>ou levar para a escola inteira.</em></h2>'
             '<div class="as-per" role="radiogroup" aria-label="Período de cobrança"><button type="button" role="radio" aria-checked="false" data-axp="m">Mensal</button><button type="button" role="radio" aria-checked="true" class="on" data-axp="a">Anual <small>−33%</small></button></div></div>'
             '<div class="as-planos">'
             '<article class="as-p"><p class="as-pk">Grátis</p><p class="as-pv"><b>R$ 0</b></p><p class="as-ps">Para conhecer, sem prazo.</p>' + li(["A 1ª aula de cada disciplina", "Exercícios corrigidos nessas aulas", "Flashcards do dia"]) + conta("Criar conta grátis", "as-pill lin") + '</article>'
             '<article class="as-p as-dest"><span class="as-tag">Para estudar em casa</span><p class="as-pk">Estudante</p><p class="as-pv" data-axv="34,90|23,25"><b>R$ <span>23,25</span></b><small>/mês</small></p><p class="as-ps" data-axs="cobrado por mês, cancele quando quiser|R$ 279 por ano, em até 12×">R$ 279 por ano, em até 12×</p>'
             + li(["Todas as %d aulas de matemática e física" % N["aulas"], "Slides, exercícios e simulados", "Laboratório, trilhas e plano de estudos", "Modo História, Arcade e todo o jogo", "Certificado por disciplina"]) + cta("estudante", "Assinar o Estudante") + '</article>'
             '<article class="as-p as-p-esc"><span class="as-tag as-tag-l">Para a turma toda</span><p class="as-pk">Escolas e cursinhos</p><p class="as-pv"><small class="as-de">a partir de</small><b>R$ 14,90</b><small>/aluno por mês</small></p><p class="as-ps">Contrato anual, a partir de 50 alunos.</p>'
             '<dl class="as-faixas">%s</dl>' % "".join("<div><dt>%s</dt><dd>%s</dd></div>" % f for f in FAIXAS)
             + li(["Painel do professor com turmas e progresso", "Relatório mensal para a coordenação", "Acesso de professores incluso"]) + cta("escolas", "Quero para a minha escola", "as-pill lin", "Escola ou cursinho") + '</article></div>'
             '<div class="as-extras">'
             '<article class="as-x"><div><p class="as-pk">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p class="as-ps">%d aulas para somar a qualquer plano. <span data-axs="R$ 14,90 por mês|R$ 9,92/mês no anual">R$ 9,92/mês no anual</span>.</p></div>%s</article>' % (_AX_AULAS_ASTRO, cta("astronomia", "Quero o curso", "as-link"))
             + '<article class="as-x"><div><p class="as-pk">Desconto</p><h3>Estuda em escola pública? Pague a metade.</h3><p class="as-ps">Tudo do plano Estudante por <span data-axs="R$ 17,45 por mês|R$ 11,58/mês no anual">R$ 11,58/mês no anual</span>. Vale para escola ou universidade pública, ProUni e Fies.</p></div>%s</article></div>' % cta("escola-publica", "Pedir o desconto", "as-link")
             + '<p class="as-pl-n">Escolas: cobrança por boleto com nota fiscal. Implantação de R$ 1.500 (turmas, painel e formação dos professores), isenta no pagamento anual à vista. Escolas públicas têm 30% de desconto.</p></div></div></section>')
    # 7. formulário (faixa roxa) + dúvidas
    FAQ = [("É só matemática?", "A matemática é o coração da Astra, mas a física também faz parte de todos os planos, do Ensino Fundamental à graduação. Astronomia e Astrofísica é um curso à parte."),
           ("Como funciona para escolas?", "A escola contrata as vagas por um ano, a partir de 50 alunos, e cada aluno entra com a conta Google da escola ou a própria. Os professores recebem o painel com turmas, progresso e relatórios, sem custo extra. Muitas escolas incluem a plataforma no material didático da mensalidade."),
           ("Como os pais acompanham?", "A tela Meu desempenho mostra o acerto por assunto e o que vale revisar, e o progresso fica salvo na conta do aluno. Dá para acompanhar junto, em qualquer aparelho."),
           ("Para quem é a Astra?", "Para quem está no 6º ano e quer firmar a base, para quem se prepara para o ENEM e para quem encontrou Cálculo ou Física no primeiro semestre da faculdade. Quem parou de estudar há anos e quer fazer as pazes com a matemática também é muito bem-vindo."),
           ("Como eu assino?", "Preencha o formulário acima com o plano que você quer. A gente responde no seu e-mail com o passo a passo e libera o acesso."),
           ("Como crio a minha conta?", "Toque em Criar conta e entre com o Google ou com e-mail e senha. Não precisa preencher formulário. Nesta fase de testes, a equipe libera cada conta nova antes do primeiro acesso."),
           ("Preciso pagar para começar?", "Não. O plano Grátis não tem prazo e já dá acesso à 1ª aula de cada disciplina."),
           ("Tem videoaula?", "As aulas já estão completas em texto, slides, ilustrações e exercícios, e as primeiras fases do Modo História têm vídeo animado. As videoaulas com professor estão sendo gravadas e entram sem custo extra."),
           ("Preciso jogar para estudar?", "Não. O modo clássico tem as mesmas aulas e os mesmos exercícios, sem missões nem personagens. Dá para trocar de modo quando quiser, com um toque."),
           ("Funciona no celular?", "Funciona no navegador do celular, do tablet e do computador, sem instalar nada.")]
    h.append('<section class="as-bd as-roxo" id="assinar"><div class="as-w as-form"><div class="as-form-t">' + vk("Orçamento") + '<h2>Peça um orçamento <em>para você ou sua escola.</em></h2>'
             '<p class="as-lead">Conte qual plano faz sentido, ou quantos alunos a sua escola tem. A gente responde por e-mail com valores e próximos passos.</p>'
             '<ol class="as-passos3"><li><b>1</b>Você preenche o formulário</li><li><b>2</b>Envia o e-mail que a gente deixa escrito</li><li><b>3</b>A resposta chega na sua caixa de entrada</li></ol><p class="as-so-conta">Quer só criar a sua conta? Não precisa de formulário. <a href="../astra/entrar/?criar=1">Criar conta grátis</a></p></div>'
             '<div class="as-form-c">%s</div></div></section>' % _ax_form("Página da Astra (/plataforma/)"))
    h.append('<section class="as-bd as-branco as-faq-sec"><div class="as-w"><header class="as-cab">' + vk("Dúvidas") + '<h2>Perguntas frequentes</h2></header><div class="as-faq">%s</div></div></section></main>'
             % "".join("<details><summary>%s</summary><p>%s</p></details>" % q for q in FAQ))
    h.append('<script>(function(){var per="a";document.addEventListener("click",function(e){var b=e.target.closest("[data-axp]");if(b){per=b.getAttribute("data-axp");var r=b.closest(".as-pl"),an=per==="a";'
             'r.querySelectorAll("[data-axp]").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-checked",x===b)});'
             'r.querySelectorAll("[data-axv]").forEach(function(v){v.querySelector("span").textContent=v.getAttribute("data-axv").split("|")[an?1:0]});'
             'r.querySelectorAll("[data-axs]").forEach(function(v){v.textContent=v.getAttribute("data-axs").split("|")[an?1:0]});return}'
             'var c=e.target.closest("[data-axplano]");if(c&&c.getAttribute("data-axperfil")){var sp=document.querySelector("#assinar [name=perfil]");if(sp)sp.value=c.getAttribute("data-axperfil")}if(c&&window.axPlano){var p=c.getAttribute("data-axplano");window.axPlano(/^(estudante|escola-publica|astronomia)$/.test(p)?p+(per==="a"?"-anual":"-mensal"):p)}'
             'var t=e.target.closest("[data-axt]");if(t){var k=t.getAttribute("data-axt");document.querySelectorAll("[data-axt]").forEach(function(x){var on=x===t;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});'
             'document.querySelectorAll("[data-axp-t]").forEach(function(x){x.hidden=x.getAttribute("data-axp-t")!==k})}})})()</script>')
    h.append("<style>" + AX_CSS + "</style>")
    h.append(rodape(R)); open(OUT + "plataforma/index.html", "w", encoding="utf-8").write("\n".join(h))
    NOVAS_URLS.append(URL + "plataforma/")

AX_CSS = """
.as{--k:#5B3FD0;--kl:#B9A2FF;--tx:#16141C;--mu:#5E596C;--fio:rgba(22,20,28,.1);--pg:#F3F1F8;--esc:#121019;--rd:18px;--lat:max(32px,calc((100vw - 1200px)/2));color:var(--tx);font-family:"Space Grotesk",system-ui,sans-serif;overflow-x:clip}
.as-w{max-width:1264px;margin:0 auto;padding:0 32px}
.as h1,.as h2,.as h3,.as h4{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;letter-spacing:-.03em;color:inherit;margin:0}
.as h1 em,.as h2 em{font-style:normal;color:var(--k)}
.as-escuro,.as-roxo,.as-hero{color:#F1EEE9}.as-escuro h2 em,.as-hero h1 em{color:var(--kl)}.as-roxo h2 em{color:#DCD0FF}
.as .as-vk{display:flex;align-items:center;gap:10px;margin:0 0 18px;font-size:11px!important;line-height:1.4!important;font-weight:500;letter-spacing:.2em!important;text-transform:uppercase;color:var(--k)}
.as-vk:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg);flex:none}
.as-escuro .as-vk,.as-hero .as-vk{color:var(--kl)}.as-roxo .as-vk{color:#DCD0FF}
.as-bd{padding:128px 0}.as-claro{background:var(--pg)}.as-branco{background:#fff}.as-escuro{background:var(--esc)}
.as-roxo{background:radial-gradient(120% 90% at 15% 0%,#7A5CF0 0%,#5B3FD0 45%,#3D2896 100%)}
.as-cab{max-width:720px;margin-bottom:48px}
.as-cab h2,.as-split-t h2,.as-pl-cab h2,.as-form-t h2{font-size:clamp(32px,3.5vw,48px);line-height:1.06}
.as-lead{font-size:17px;line-height:1.6;color:var(--mu);max-width:560px;margin:18px 0 0}.as-roxo .as-lead{color:#E2DAFF}
.as-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:15px 28px;border-radius:999px;background:var(--k);color:#fff;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;white-space:nowrap;border:1px solid var(--k);cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}
.as-pill svg,.as-link svg{width:16px;height:16px}
.as-pill:hover{transform:translateY(-1px);box-shadow:0 24px 48px -20px rgba(135,98,243,.8);color:#fff}
.as-pill.lin{background:transparent;color:var(--tx);border-color:rgba(22,20,28,.22)}.as-pill.lin:hover{color:var(--tx);border-color:var(--k);box-shadow:none}
.as-hero .as-pill.lin{color:#F1EEE9;border-color:rgba(255,255,255,.25)}.as-hero .as-pill.lin:hover{color:#fff;border-color:var(--kl)}
.as-link{display:inline-flex;align-items:center;gap:8px;font-weight:500;font-size:15px;color:var(--tx);text-decoration:none;white-space:nowrap;border-bottom:1px solid currentColor;padding-bottom:3px}.as-link:hover{color:var(--k)}
.as-cta{display:flex;flex-wrap:wrap;gap:10px}
.as li svg{width:16px;height:16px;flex:none;margin-top:3px;color:var(--k)}
.as-ic{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:12px;background:rgba(91,63,208,.1);color:var(--k);flex:none}
.as-ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.as-escuro .as-ic{background:rgba(185,162,255,.12);color:var(--kl)}
/* herói */
.as-hero{position:relative;background:var(--esc);min-height:min(780px,calc(100vh - 60px));display:flex;align-items:center;overflow:hidden;isolation:isolate}
.as-hero>.as-w{width:100%}
.as-hero-a{position:absolute;z-index:-1;top:0;right:0;bottom:0;width:52%;background:radial-gradient(60% 55% at 50% 52%,rgba(122,92,240,.55),rgba(91,63,208,.14) 55%,rgba(18,16,25,0) 78%);display:flex;align-items:flex-end;justify-content:center}
.as-hero-a img{position:relative;height:94%;width:auto;max-height:760px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))}
.as-hero-t{max-width:580px;padding:96px 0}
.as-logo{display:block;margin:0 0 40px}.as-logo svg{display:block;height:30px;width:auto}
.as-hero h1{font-size:clamp(40px,5.2vw,72px);line-height:1.02;letter-spacing:-.035em}
.as-sub{color:#B5B0C5;font-size:19px;line-height:1.55;margin:24px 0 36px;max-width:500px}
.as-garante{display:flex;align-items:center;gap:8px;margin:24px 0 0;font-size:13.5px;color:#8F89A3}.as-garante svg{width:14px;height:14px;color:var(--kl);flex:none}
.as-barra{background:#0B0A10;border-top:1px solid rgba(255,255,255,.07)}
.as-barra ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.as-barra li{padding:30px 24px;border-left:1px solid rgba(255,255,255,.07)}.as-barra li:first-child{border-left:0;padding-left:0}
.as-barra b{display:block;font-size:30px;font-weight:500;letter-spacing:-.03em;color:#F1EEE9;line-height:1}.as-barra span{display:block;margin-top:8px;font-size:13.5px;color:#8F89A3}
/* metades */
.as-split{display:grid;grid-template-columns:1fr 1fr;min-height:720px}
.as-split-d .as-cena{order:2}
.as-split-t{display:flex;align-items:center;padding:112px var(--lat) 112px 88px}
.as-split-d .as-split-t{padding:112px 88px 112px var(--lat)}
.as-split-t>div{max-width:540px}
.as-split-t p{font-size:16.5px;line-height:1.65;color:var(--mu);margin:20px 0 0}.as-split-t p b{color:var(--tx);font-weight:500}
.as-escuro .as-split-t p{color:#B5B0C5}.as-escuro .as-split-t p b{color:#F1EEE9}
.as-cena{position:relative;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.as-cena img{position:relative;z-index:1;height:90%;max-height:780px;width:auto;filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))}
.as-palco-esc{background:radial-gradient(60% 55% at 50% 60%,rgba(122,92,240,.6),rgba(91,63,208,.16) 52%,rgba(11,10,16,0) 78%),#0B0A10}
.as-rec{display:grid;grid-template-columns:1fr 1fr;gap:24px 28px;margin-top:34px;padding-top:30px;border-top:1px solid var(--fio)}
.as-rec>div{display:flex;gap:14px;align-items:flex-start}
.as-rec h3{font-size:16px;margin:2px 0 5px}.as-split-t .as-rec p{margin:0;font-size:14px;line-height:1.5}
.as-rec-esc{border-top-color:rgba(255,255,255,.1)}.as-rec-esc h3{color:#F1EEE9}
.as-split ul:not(.as-eb-n){list-style:none;margin:18px 0 0;padding:0}.as-split ul:not(.as-eb-n) li{display:flex;gap:12px;padding:6px 0;font-size:16px;line-height:1.5;color:var(--mu)}.as-split li b{color:var(--tx);font-weight:500}
.as-eb-n{list-style:none;margin:28px 0 0;padding:26px 0 0;border-top:1px solid var(--fio);display:flex;gap:44px;flex-wrap:wrap}.as-eb-n b{display:block;font-size:32px;font-weight:500;letter-spacing:-.03em;line-height:1}.as-eb-n span{display:block;margin-top:6px;font-size:13.5px;color:var(--mu)}
.as-app{position:relative;z-index:1;width:100%;max-width:460px;background:#fff;color:var(--tx);border-radius:18px;box-shadow:0 50px 90px -40px rgba(0,0,0,.8)}
.as-app{overflow:hidden}
.as-app-top{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:14px 18px;border-bottom:1px solid var(--fio)}
.as-app-av{width:40px;height:40px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 30%,#8E73F5,#3D2896)}.as .as-app-av img{width:100%;height:auto;max-height:none;transform:scale(2.3) translateY(26%);filter:none}
.as-app-top b{display:block;font-size:15px;font-weight:500}.as-app-top small{display:block;font-size:12px;color:var(--mu);margin-top:2px}
.as-app-xp{padding:6px 11px;border-radius:999px;background:#EDE9FA;color:var(--k);font-size:12px;font-weight:600}
.as-app-c{padding:20px 22px 22px}.as-app-pass{display:grid;grid-template-columns:repeat(9,1fr);gap:4px}.as-app-pass i{height:4px;border-radius:4px;background:#E3DEF2}.as-app-pass i.on{background:var(--k)}
.as-app-q{margin:18px 0 14px;font-size:15.5px;line-height:1.45;font-weight:500}
.as-app-barra{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:8px;border-radius:12px;background:#4A2E1E}
.as-app-barra i{height:26px;border-radius:5px;background:linear-gradient(180deg,#8B5A3C,#6E4329);box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}.as-app-barra i.com{background:transparent;border:1.5px dashed rgba(255,255,255,.35);box-shadow:none}
.as-app-alt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px}
.as-app-alt>span{display:grid;place-items:center;padding:8px 0;border:1px solid var(--fio);border-radius:12px}.as-app-alt>span.ok{border-color:var(--k);background:#F3EFFE;box-shadow:0 0 0 3px rgba(91,63,208,.12)}
.as-fr{display:inline-grid;justify-items:center;font-size:15px;font-weight:500;line-height:1.15}.as-fr i{width:18px;height:1.5px;background:currentColor;margin:2px 0}.as-app-alt .ok .as-fr{color:var(--k)}
.as-app-fb{display:flex;gap:12px;align-items:flex-start;margin-top:16px;padding:12px 14px;border-radius:12px;background:#EEF8F1}
.as-app-ok{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#2F7A4B;color:#fff;flex:none}.as .as-app-ok svg{width:14px;height:14px;margin:0;color:#fff}
.as-app-fb b{display:block;font-size:14px;font-weight:600;color:#2F7A4B}.as-app-fb span{display:block;font-size:13px;color:#3F5A48;margin-top:2px;line-height:1.4}
.as-cena-anos{align-items:stretch;padding:88px 64px}
.as-anos{list-style:none;position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:6px;width:100%;max-width:520px;margin:auto;padding:0;min-height:min(560px,100%)}
.as-anos:before{content:"";position:absolute;left:5px;top:30px;bottom:30px;width:1px;background:linear-gradient(180deg,rgba(185,162,255,.25),#B9A2FF)}
.as-anos li{position:relative;display:grid;grid-template-columns:72px 58px minmax(0,1fr);align-items:baseline;padding:8px 0 8px 40px;color:#F1EEE9}
.as-anos li:before{content:"";position:absolute;left:0;top:50%;width:11px;height:11px;border-radius:50%;background:#B9A2FF;transform:translateY(-50%);box-shadow:0 0 0 6px #17122B}
.as-split .as-anos li b{color:#fff;font-size:42px;font-weight:500;letter-spacing:-.04em;line-height:1}.as-anos i{font-style:normal;font-size:15px;color:#B9A2FF}.as-anos span{font-size:17px;line-height:1.4;color:#DAD4E8}
.as-split-jogo .as-cena{flex-direction:column;justify-content:flex-end;align-items:center}.as-split-jogo .as-cena>img{height:80%}
.as-premios{position:relative;z-index:2;display:flex;gap:10px;margin:-40px 0 44px;padding:12px 18px;border-radius:999px;background:rgba(18,16,25,.6);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px)}.as-premios img{width:46px;height:46px;filter:none}
.as-dentro .as-cab{max-width:760px}
.as-mk{margin:0}.as-mk img{display:block;width:100%;height:auto;border-radius:22px;background:#EEE}
.as-mk figcaption{margin:16px 4px 0;font-size:15px;line-height:1.55;color:var(--mu);max-width:560px}.as-mk figcaption b{color:var(--tx);font-weight:500}
.as-mk2{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}
@media(max-width:900px){.as-mk2{grid-template-columns:minmax(0,1fr);gap:32px}.as-mk img{border-radius:16px}}
.as-cena-foto{background:#E9E9EC}.as .as-cena-foto img{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover;filter:none}
.as-hero-a{align-items:center!important}.as .as-hero-a img.as-hero-mk{width:98%;max-width:860px;height:auto;max-height:none;margin:0;filter:drop-shadow(0 40px 60px rgba(0,0,0,.45))}
@media(min-width:1001px){.as-hero-t{max-width:min(580px,43vw)}}
@media(max-width:1000px){.as-split .as-cena-foto{height:auto!important;aspect-ratio:4/3}.as-hero-a{height:auto!important;padding:0 18px 40px}.as .as-hero-a img.as-hero-mk{width:100%;margin:0}}
.as-hero .as-pill.as-aluno{background:#fff;border-color:#fff;color:#121019;font-weight:500}.as-hero .as-pill.as-aluno:hover{background:#E6DEFF;border-color:#E6DEFF;color:#121019;box-shadow:none}
.as-hero .as-lk{align-self:center;padding:10px 6px;color:#CFC8E2;font-size:15.5px;text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(185,162,255,.5)}.as-hero .as-lk:hover{color:#fff;text-decoration-color:#fff}
.as-sub b{color:#F1EEE9;font-weight:500}
/* as duas matérias, com Íris e Aurora */
.as-duo-s{padding-bottom:56px}.as-duo-s .as-cab{margin-bottom:96px}
.as-duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.as-duo-p{position:relative;display:flex;min-height:520px;border-radius:26px;color:#F1EEE9;isolation:isolate}
.as-duo-mat{background:radial-gradient(70% 80% at 80% 45%,#A48BFF 0%,#7A5CF0 42%,#5B3FD0 100%)}
.as-duo-fis{background:radial-gradient(65% 65% at 82% 52%,#6A4FD6 0%,#2E2257 48%,#121019 100%)}
.as-duo-t{position:relative;z-index:2;display:flex;flex-direction:column;padding:38px 0 36px 36px;width:calc(100% - 292px);box-sizing:border-box}
.as-duo .as-pk{color:#E2DAFF}.as-duo h3{font-size:32px;line-height:1.06;margin:14px 0 16px;color:#fff}
.as-duo-t>p:not(.as-pk){margin:0;font-size:15.5px;line-height:1.6;color:#EFEAFF}.as-duo-fis .as-duo-t>p:not(.as-pk){color:#CFC8E2}
.as-duo ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap}
.as-duo-n{gap:30px;margin-top:auto!important;padding-top:28px!important}.as-duo-n b{display:block;font-size:34px;font-weight:500;letter-spacing:-.03em;line-height:1;color:#fff}.as-duo-n span{display:block;margin-top:6px;font-size:13px;color:#E2DAFF}
.as-duo-c{gap:6px;margin-top:22px!important}.as-duo-c li{padding:6px 12px;border-radius:999px;background:rgba(18,16,25,.28);font-size:13px;color:#fff}.as-duo-fis .as-duo-c li{background:rgba(185,162,255,.16)}
.as-duo img{position:absolute;z-index:1;right:-28px;bottom:0;height:556px;width:auto;max-width:none;filter:none}
@media(max-width:1140px){.as-duo{grid-template-columns:minmax(0,1fr);gap:76px}.as-duo img{right:3%}}
@media(max-width:600px){.as-duo{gap:20px}.as-duo-s .as-cab{margin-bottom:32px}.as-duo-p{flex-direction:column;min-height:0;overflow:hidden}.as-duo-t{width:auto;padding:28px 22px 0}.as-duo img{position:relative;right:auto;align-self:center;height:auto;width:78%;margin:18px 0 -52%}.as-duo-n{padding-top:22px!important}}
/* por dentro da aula */
.as-pd{display:grid;grid-template-columns:minmax(0,350px) minmax(0,1fr);gap:48px;align-items:stretch}
.as-pd-l{display:flex;flex-direction:column;justify-content:space-between}
.as-pd-l button{display:grid;grid-template-columns:36px minmax(0,1fr);gap:14px;align-items:center;width:100%;margin:0;padding:11px 16px 11px 12px;border:0;border-radius:18px;background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer;transition:background .2s}
.as-pd-l button:hover{background:#F6F4FB}.as-pd-l b{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#F0ECFB;color:var(--k);font-size:15px;font-weight:500}
.as-pd-l strong{display:block;font-size:18px;font-weight:500;letter-spacing:-.02em;line-height:1.3}.as-pd-l small{display:none;margin-top:4px;font-size:14.5px;line-height:1.5;color:var(--mu)}
.as-pd-l [aria-selected=true]{background:#F0ECFB;align-items:start;padding-top:16px;padding-bottom:16px}.as-pd-l [aria-selected=true] b{background:var(--k);color:#fff}.as-pd-l [aria-selected=true] strong{line-height:36px}.as-pd-l [aria-selected=true] small{display:block;margin-top:0}
.as-pd-l button:focus-visible{outline:3px solid var(--k);outline-offset:2px}
.as-pd-v{display:grid;border-radius:26px;background:radial-gradient(90% 90% at 78% 12%,#7A5CF0 0%,#4A32B0 48%,#241A4A 100%);padding:clamp(18px,4vw,56px)}
.as-pd-p{grid-area:1/1;margin:0;display:flex;flex-direction:column;justify-content:center;visibility:hidden;opacity:0;transition:opacity .3s}.as-pd-p.on{visibility:visible;opacity:1}
.as .as-pd-p img{display:block;box-sizing:border-box;width:100%;height:auto;aspect-ratio:1456/1110;object-fit:contain;padding:2.4% 0;background:#fff;border-radius:16px;box-shadow:0 40px 70px -34px rgba(10,6,30,.75)}
.as-pd-p figcaption{display:none}
@media(prefers-reduced-motion:reduce){.as-pd-p{transition:none}}
#por-dentro,#video,#historia{scroll-margin-top:70px}
/* a história em vídeo */
.as-promo{border-top:1px solid rgba(255,255,255,.07)}.as-promo .as-lead{color:#B5B0C5}
.as-hist{border-top:1px solid rgba(255,255,255,.07)}
.as-hist-g{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:center}
.as-hist h2{font-size:clamp(32px,3.5vw,48px);line-height:1.06}.as-hist-t>p:not(.as-vk){margin:20px 0 0;font-size:16.5px;line-height:1.65;color:#B5B0C5}
.as-vp{position:relative}.as-vp [hidden]{display:none}
.as-play{position:absolute;inset:0;margin:auto;display:grid;place-items:center;width:112px;height:112px;padding:0;border:0;border-radius:50%;background:#fff;color:#5B3FD0;cursor:pointer;box-shadow:0 0 0 12px rgba(18,16,25,.28),0 18px 44px rgba(18,16,25,.45);transition:transform .2s,background .2s,color .2s}
.as-play svg{width:46px;height:46px;margin-left:7px;fill:currentColor;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}
.as-vp:hover .as-play,.as-play:hover{transform:scale(1.07);background:#5B3FD0;color:#fff}.as-play:focus-visible{outline:4px solid #B9A2FF;outline-offset:14px}
.as-hist .as-play{width:88px;height:88px}.as-hist .as-play svg{width:36px;height:36px;margin-left:5px}
@media(max-width:640px){.as-play,.as-hist .as-play{width:64px;height:64px}.as-play svg,.as-hist .as-play svg{width:27px;height:27px;margin-left:4px}.as-play{box-shadow:0 0 0 8px rgba(18,16,25,.28),0 12px 30px rgba(18,16,25,.4)}}
@media(prefers-reduced-motion:reduce){.as-play{transition:none}}
.as-vid{margin:0}.as-vid video{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:var(--rd);background:#0B0A10}.as-vid figcaption{margin:14px 2px 0;font-size:13.5px;color:#8F89A3}
@media(max-width:1000px){.as-pd{grid-template-columns:minmax(0,1fr);gap:20px}.as-pd-l{flex-direction:row;justify-content:flex-start;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(50% - 50vw);padding:4px calc(50vw - 50%)}.as-pd-l::-webkit-scrollbar{display:none}
 .as-pd-l button,.as-pd-l [aria-selected=true]{display:flex;width:auto;flex:none;gap:8px;align-items:center;padding:6px 18px 6px 6px;border-radius:999px;background:#F6F4FB}.as-pd-l [aria-selected=true]{background:var(--k);color:#fff}.as-pd-l [aria-selected=true] b{background:rgba(255,255,255,.2)}.as-pd-l b{width:34px;height:34px;background:#fff}.as-pd-l strong,.as-pd-l [aria-selected=true] strong{font-size:16px;line-height:1.3}.as-pd-l [aria-selected=true] small{display:none}
 .as-pd-p{justify-content:flex-start}.as-pd-p figcaption{display:block;margin:16px 2px 0;font-size:15.5px;line-height:1.5;color:#EFEAFF}}
@media(max-width:1000px){.as-hist-g{grid-template-columns:minmax(0,1fr);gap:36px}}
@media(max-width:640px){.as-pd-v{border-radius:20px;padding:14px}.as .as-pd-p img{border-radius:12px;aspect-ratio:346/430;padding:0}}
/* públicos */
.as-pubs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.as-pub{display:flex;flex-direction:column;padding:34px 30px 30px;border-radius:var(--rd);background:var(--pg)}
.as-pub .as-ic{width:48px;height:48px;border-radius:14px;margin-bottom:22px;background:#fff}.as-pub .as-ic svg{width:23px;height:23px}
.as-pub h3{font-size:25px;line-height:1.14;margin:12px 0 12px}.as-pub h3 em{font-style:normal;color:var(--k)}
.as-pub-p{margin:0;font-size:15px;line-height:1.6;color:var(--mu)}
.as-pub ul{list-style:none;margin:22px 0 28px;padding:20px 0 0;border-top:1px solid var(--fio);flex:1}.as-pub li{display:flex;gap:10px;padding:6px 0;font-size:14.5px;line-height:1.45}.as-pub li b{font-weight:500}
.as-pub .as-link{align-self:flex-start}.as-pub .as-pill{align-self:stretch}
.as-pub-d{background:radial-gradient(120% 90% at 15% 0%,#7A5CF0 0%,#5B3FD0 45%,#3D2896 100%);color:#F1EEE9}
.as-pub-d .as-pk,.as-pub-d h3{color:#fff}.as-pub-d h3 em{color:#DCD0FF}.as-pub-d .as-pub-p{color:#E2DAFF}.as-pub-d ul{border-top-color:rgba(255,255,255,.2)}.as-pub-d li{color:#F1EEE9}.as-pub-d li svg{color:#DCD0FF}
.as-pub-d .as-ic{background:rgba(255,255,255,.16);color:#fff}.as-pub-d .as-pill{background:#fff;border-color:#fff;color:#3D2896}.as-pub-d .as-pill:hover{color:#3D2896;box-shadow:0 24px 48px -20px rgba(0,0,0,.5)}
#para-quem{scroll-margin-top:70px}
/* planos: escolas */
.as-tag-l{background:#EDE9FA;color:var(--k)}
.as-pv .as-de{display:block;margin:0 0 2px;font-size:12px;letter-spacing:.04em;color:var(--mu)}
.as-faixas{margin:0 0 4px;padding:6px 14px;border-radius:12px;background:var(--pg)}
.as-faixas div{display:flex;justify-content:space-between;gap:12px;padding:8px 0;font-size:13.5px;border-bottom:1px solid var(--fio)}.as-faixas div:last-child{border-bottom:0}
.as-faixas dt{color:var(--mu)}.as-faixas dd{margin:0;font-weight:500}
.as-p-esc ul{border-top:0!important;padding-top:14px!important}
.as-pl-n{margin:22px 4px 0;font-size:13px;line-height:1.55;color:var(--mu);max-width:820px}
@media(max-width:1000px){.as-pubs{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.as-p .as-tag{position:static;align-self:flex-start;margin:0 0 14px}.as-p-esc .as-pv{white-space:nowrap}.as-p-esc .as-pv b{font-size:38px}}
/* graduação */
.as-grad-g{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:72px;align-items:center}
.as-grad-t h2{font-size:clamp(32px,3.5vw,48px);line-height:1.06}
.as-grad-t>p{font-size:16.5px;line-height:1.65;color:#B5B0C5;margin:20px 0 0;max-width:540px}
.as-grad-t>ul:not(.as-eb-n){list-style:none;margin:18px 0 0;padding:0}.as-grad-t>ul:not(.as-eb-n) li{display:flex;gap:12px;padding:6px 0;font-size:16px;line-height:1.5;color:#B5B0C5}.as-grad-t li b{color:#F1EEE9;font-weight:500}.as-grad-t li svg{color:var(--kl)}
.as-grad .as-eb-n{border-top-color:rgba(255,255,255,.1)}.as-grad .as-eb-n b{color:#F1EEE9}.as-grad .as-eb-n span{color:#8F89A3}
.as-grad .as-cta{margin-top:32px}
.as-grad-c{display:grid;grid-template-columns:1fr 1fr;gap:0;border-radius:22px;border:1px solid rgba(255,255,255,.1);background:radial-gradient(90% 70% at 80% 0%,rgba(122,92,240,.35),rgba(18,16,25,0) 70%),#17141F;overflow:hidden}
.as-grad-c>div{padding:30px 28px}.as-grad-c>div+div{border-left:1px solid rgba(255,255,255,.1)}
.as-grad-c .as-pk{color:var(--kl);margin-bottom:14px}
.as-grad-c ul{list-style:none;margin:0;padding:0}.as-grad-c li{display:block;padding:12px 0;border-top:1px solid rgba(255,255,255,.08)}
.as-grad-c li span{display:block;font-size:15px;line-height:1.35;color:#F1EEE9}.as-grad-c li small{display:block;margin-top:3px;font-size:12px;color:#8F89A3}
#graduacao{scroll-margin-top:70px}
@media(max-width:1000px){.as-grad-g{grid-template-columns:minmax(0,1fr);gap:40px}}
@media(max-width:560px){.as-grad-c{grid-template-columns:minmax(0,1fr)}.as-grad-c>div{padding:24px 20px}.as-grad-c>div+div{border-left:0;border-top:1px solid rgba(255,255,255,.1)}}
/* matérias */
.as-mat{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}.as-mat .as-cab{position:sticky;top:100px;margin:0}
.as-abas{display:flex;flex-wrap:wrap;gap:6px;padding:5px;background:var(--pg);border-radius:999px;margin-bottom:20px;width:max-content;max-width:100%}
.as-abas button{border:0;background:none;font:500 14px "Space Grotesk",sans-serif;padding:10px 16px;border-radius:999px;cursor:pointer;color:var(--tx)}.as-abas button small{color:var(--mu);margin-left:3px}
.as-abas button.on{background:var(--tx);color:#fff}.as-abas button.on small{color:var(--kl)}
.as-tab table{width:100%;border-collapse:collapse;font-size:15px}
.as-tab th{text-align:left;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--mu);padding:0 12px 12px;border-bottom:1px solid var(--tx)}
.as-tab td{padding:13px 12px;border-bottom:1px solid var(--fio)}.as-tab tr:hover td{background:var(--pg)}
.as-tab th:last-child,.as-tab td:last-child{text-align:right;width:90px;color:var(--mu)}.as-tab th:nth-child(2),.as-tab td:nth-child(2){width:130px}
.as-ar{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:500}.as-ar-mat{background:#EDE9FA;color:var(--k)}.as-ar-fis{background:#16141C;color:#fff}.as-ar-ast{background:#F3EFFE;color:#7A5CF0}
/* planos */
.as-pl-cab{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:24px}.as-pl-cab .as-vk{grid-column:1/-1;margin-bottom:-6px}
.as-per{display:inline-flex;padding:4px;border-radius:999px;background:#fff}
.as-per button{border:0;background:none;font:500 14px "Space Grotesk",sans-serif;padding:11px 20px;border-radius:999px;cursor:pointer;color:var(--tx)}
.as-per button.on{background:var(--tx);color:#fff}.as-per small{color:var(--kl);margin-left:4px}
.as-planos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px;align-items:stretch}
.as-p{position:relative;display:flex;flex-direction:column;padding:32px 30px 30px;background:#fff;border-radius:var(--rd)}
.as-dest{background:var(--esc);color:#F1EEE9;box-shadow:0 30px 60px -30px rgba(91,63,208,.6)}
.as-dest .as-pk,.as-dest .as-pv b{color:#F1EEE9}.as-dest .as-ps,.as-dest .as-pv small{color:#B5B0C5}.as-dest li{color:#E8E4F0}.as-dest li svg{color:var(--kl)}.as-dest ul{border-top-color:rgba(255,255,255,.12)!important}
.as-tag{position:absolute;top:28px;right:26px;padding:5px 11px;border-radius:999px;background:var(--k);color:#fff;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.as-pk{margin:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--tx)}
.as-pv{margin:18px 0 4px;color:var(--tx)}.as-pv b{font-weight:500;font-size:46px;letter-spacing:-.035em}.as-pv small{font-size:15px;color:var(--mu);margin-left:4px}
.as-ps{margin:0 0 22px;font-size:14px;color:var(--mu);line-height:1.5}
.as-p ul{list-style:none;margin:0 0 28px;padding:22px 0 0;border-top:1px solid var(--fio);flex:1}
.as-p li{display:flex;gap:10px;padding:6px 0;font-size:14.5px;line-height:1.45}
.as-p .as-pill{width:100%}
.as-extras{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.as-x{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:26px 28px;background:#fff;border-radius:var(--rd)}
.as-x h3{font-size:19px;margin:8px 0 6px}.as-x .as-ps{margin:0}
/* formulário */
.as-form{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:72px;align-items:center}
.as-so-conta{margin:28px 0 0;font-size:16px;line-height:1.6;color:#E2DAFF}.as-so-conta a{color:#fff;font-weight:500;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
.as-form-c{background:#fff;border-radius:22px;padding:36px;box-shadow:0 50px 100px -50px rgba(20,10,60,.7)}
.as-passos3{list-style:none;margin:36px 0 0;padding:0;display:grid;gap:14px}
.as-passos3 li{display:flex;align-items:center;gap:14px;font-size:15.5px;color:#F1EEE9}
.as-passos3 b{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.14);font-weight:500;font-size:14px;flex:none}
#assinar,#planos,#materias{scroll-margin-top:70px}
/* dúvidas */
.as-faq-sec .as-w{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}.as-faq-sec .as-cab{margin:0}
.as-faq details{border-bottom:1px solid var(--fio);padding:22px 4px}.as-faq details:first-child{border-top:1px solid var(--fio)}
.as-faq summary{cursor:pointer;font-size:17px;font-weight:500;list-style:none;display:flex;justify-content:space-between;gap:20px}
.as-faq summary::-webkit-details-marker{display:none}
.as-faq summary:after{content:"+";font-weight:400;font-size:22px;line-height:1;color:var(--k);transition:transform .2s}.as-faq details[open] summary:after{transform:rotate(45deg)}
.as-faq details p{margin:12px 0 0;color:var(--mu);font-size:15.5px;line-height:1.6}
@media(max-width:1000px){.as-bd{padding:88px 0}.as-hero{min-height:0;flex-direction:column;align-items:stretch}.as-hero-a{position:relative;width:100%;height:420px;order:2}.as-hero-t{padding:60px 0 36px}
 .as-barra ul{grid-template-columns:repeat(3,minmax(0,1fr))}.as-barra li:nth-child(4){border-left:0;padding-left:0}.as-barra li:nth-child(n+4){border-top:1px solid rgba(255,255,255,.07)}
 .as-split{grid-template-columns:minmax(0,1fr);min-height:0}.as-split .as-cena{order:0;height:440px}.as-split .as-cena-anos{height:auto;padding:64px 32px}.as-split-t,.as-split-d .as-split-t{padding:64px 32px 80px}
 .as-mat,.as-form,.as-faq-sec .as-w{grid-template-columns:minmax(0,1fr);gap:36px}.as-mat .as-cab{position:static}
 .as-planos,.as-extras{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.as-bd{padding:68px 0}.as-w{padding:0 18px}.as-cab{margin-bottom:32px}.as-hero-t{padding:44px 0 28px}.as-logo{margin-bottom:28px}.as-logo svg{height:24px}.as-sub{font-size:16.5px}.as-hero-a{height:340px}
 .as-barra ul{grid-template-columns:repeat(2,minmax(0,1fr))}.as-barra li{padding:20px 12px;border-left:0!important;border-top:1px solid rgba(255,255,255,.07)}.as-barra li:nth-child(odd){padding-left:0}.as-barra li:nth-child(-n+2){border-top:0}.as-barra li:last-child{grid-column:1/-1}.as-barra b{font-size:24px}
 .as-split .as-cena{height:360px}.as-split .as-cena-anos{height:auto;padding:44px 18px}.as-anos li{grid-template-columns:62px minmax(0,1fr);padding:10px 0 10px 34px}.as-split .as-anos li b{grid-row:1/3;font-size:36px;align-self:center}.as-anos span{font-size:16px}.as-anos i{font-size:14px}.as-split-t,.as-split-d .as-split-t{padding:52px 18px 64px}.as-rec{grid-template-columns:minmax(0,1fr)}.as-eb-n{gap:24px}.as-eb-n b{font-size:26px}
 .as-premios img{width:34px;height:34px}.as-abas{width:100%;border-radius:16px}.as-abas button{flex:1 1 40%}.as-tab td,.as-tab th{padding-left:6px;padding-right:6px}.as-tab th:nth-child(2),.as-tab td:nth-child(2){width:96px}.as-tab th:last-child,.as-tab td:last-child{width:56px}
 .as-pl-cab{grid-template-columns:minmax(0,1fr)}.as-per{width:100%}.as-per button{flex:1}.as-x{flex-direction:column;align-items:flex-start}.as-form-c{padding:24px 18px}
 .as-cta .as-pill{flex:1 1 100%}.as-hero .as-lk{margin:0 auto}}
"""
pagina_astra()
