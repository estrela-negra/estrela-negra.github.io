# Estrela Negra · site · PARTE I (04/12/2026): plataforma de cursos, VERSÃO DE TESTE, em /plataforma-teste/ (caminho escondido).
# Pedidos do Bruno no mesmo dia: "queria só montar a plataforma por enquanto, nada oficial"; monitoria para Exatas, do básico ao fim da graduação;
# "a pessoa precisa logar com o google", "na Home tenha algum catálogo bem estabelecido de matérias", "uma área para Disciplinas",
# "a gamificação na Home", "um botão para a bibliografia", "repense e melhore a navegação para ser bem intuitiva e fácil".
# Tudo de graça: GitHub Pages + Firebase gratuito (login Google e Firestore, coleções *_teste). Sem compra: entrou com o Google, acessa tudo.
# Escondida: noindex,nofollow; fora do menu, do rodapé, do sitemap (não entra em NOVAS_URLS) e da busca (roda depois de ux_final()).
# Conteúdo (textos, livros, marcação dos vídeos) em plataforma_teste/cursos.py; visual e lógica em plataforma_teste/pt.css e pt.js.
import hashlib, math, random
PT_DIR = OUT + "astra/"  # 17/12 (Bruno): endereço novo estrela-negra.github.io/astra; /plataforma-teste/ vira redirecionamento
PT_VELHO = OUT + "plataforma-teste/"
_ns = {}; exec(open(AQUI + "/plataforma_teste/cursos.py", encoding="utf-8").read(), _ns); PT_PLANO = _ns["CURSOS"]
# 04/12 (noite): "melhore muito o conteúdo" — cada disciplina ganhou arquivo próprio em plataforma_teste/conteudo/<slug>.json
# (5 aulas com seções, fórmulas, exemplos, erros comuns, exercícios, questões e flashcards; formato em conteudo/ESPEC.md).
import glob
_PT_CONT = {}
for _f in sorted(glob.glob(AQUI + "/plataforma_teste/conteudo/*.json")):
    _d = json.load(open(_f, encoding="utf-8")); _PT_CONT[_d["slug"]] = _d
for _x in PT_PLANO.values():
    for _m in _x["modulos"]:
        _d = _PT_CONT.get(slug(_m["t"]))
        if _d: _m["aulas"] = _d["aulas"]; _m["resumo"] = _d.get("resumo", "")
    _x["modulos"] = [_m for _m in _x["modulos"] if _m["aulas"]]  # 08/12: disciplina nova só aparece quando o conteúdo existe

# 08/12 (noite): "melhore a diagramação da escrita matemática… como fica no LaTeX". As aulas escrevem a matemática em TeX
# (\( \) inline, \[ \] em destaque) e aqui tudo vira HTML do KaTeX na geração (sem JS no navegador; só o CSS e as fontes em katex/).
import subprocess
_KATEX = os.path.expanduser("~/.local/share/katex-build/node_modules/katex/dist/")
_TEX_RE = re.compile(r"\\\((.+?)\\\)([.,;:!?)]+(?=\s|<|$))?|\\\[(.+?)\\\]([.,;:](?!\d))?", re.S)  # pontuação logo depois de \] entra na fórmula, como no LaTeX
def _tx(m): return (m.group(1), False) if m.group(1) is not None else (m.group(3) + ("\\," + m.group(4) if m.group(4) else ""), True)
def _pt_tex_tudo():
    pend, strs = {}, []
    def anda(x, dono, k):
        if isinstance(x, str):
            if "\\(" in x or "\\[" in x:
                strs.append((dono, k))
                for m in _TEX_RE.finditer(x): pend.setdefault(_tx(m), str(len(pend)))
        elif isinstance(x, dict):
            for kk in list(x): anda(x[kk], x, kk)
        elif isinstance(x, list):
            for i in range(len(x)): anda(x[i], x, i)
    for x in PT_PLANO.values():
        for m in x["modulos"]: anda(m["aulas"], None, None)
    if not pend: return
    r = subprocess.run([os.path.expanduser("~/.local/node/bin/node"), AQUI + "/plataforma_teste/katex_render.js"], input=json.dumps({v: [t, d] for (t, d), v in pend.items()}), capture_output=True, text=True, check=True)
    html_ = json.loads(r.stdout)
    def sub(m):  # V96: a pontuação depois da fórmula entra no último bloco dela, para nunca cair sozinha na linha de baixo
        h, p = html_[pend[_tx(m)]], m.group(2) or ""
        return h if not p else (h[:-21] + p + h[-21:] if h.endswith("</span>" * 3) else h + p)
    for dono, k in strs: dono[k] = _TEX_RE.sub(sub, dono[k])
    print("plataforma-teste: %d fórmulas TeX renderizadas com KaTeX" % len(pend))
import copy
_PT_EX = {}
_PT_TR = {}  # 18/12: treino interativo (estilo Duolingo) das aulas da Educação Básica, com TeX cru (o KaTeX desenha no navegador)
_PT_AK = {}
_PT_CRU = {}  # questões e cards com o TeX cru: o banco.json fica leve e o KaTeX desenha no navegador (Questões e Flashcards)
for _c, _x in PT_PLANO.items():
    _n = 0
    for _m in _x["modulos"]:
        for _a in _m["aulas"]:
            if "id" not in _a: _n += 1  # 16/12: aula nova inserida no meio tem "id" fixo no JSON; as demais mantêm a numeração antiga (chave estável do progresso)
            _PT_AK[id(_a)] = "%s-%d" % (_c, _a.get("id", _n))  # 19/12 (V25): chave estável da aula para os exercícios corrigidos
            if _a.get("treino"): _PT_TR["%s-%d" % (_c, _a.get("id", _n))] = copy.deepcopy(_a["treino"])
            if _a.get("exercicios"): _PT_EX["%s-%d" % (_c, _a.get("id", _n))] = copy.deepcopy(_a["exercicios"])  # 17/12: página Exercícios (blocos por tema)
            if _a.get("questoes") or _a.get("cards"): _PT_CRU["%s-%d" % (_c, _a.get("id", _n))] = copy.deepcopy({"q": _a.get("questoes", []), "cards": _a.get("cards", [])})
# 28/12 (V80): camada didática (plataforma_teste/didatica/<slug>.json): explicação simples, palavras novas, mini exemplos e visuais.
# Aparece antes do texto de cada seção e vira os slides da aula (EN_SLIDES em escola.js).
_PT_DID = {}
for _f in glob.glob(AQUI + "/plataforma_teste/didatica/*.json"):
    _d = json.load(open(_f, encoding="utf-8")); _PT_DID[_d["slug"]] = {x["t"]: x for x in _d["aulas"]}
for _x in PT_PLANO.values():
    for _m in _x["modulos"]:
        for _a in _m["aulas"]:
            _d = _PT_DID.get(slug(_m["t"]), {}).get(_a["t"])
            if not _d or len(_d["secoes"]) != len(_a.get("secoes", [])): continue
            for _s in _d["secoes"]:
                if _s.get("v", {}).get("tipo") == "formula" and not _s["v"]["tex"].startswith("\\["): _s["v"]["tex"] = "\\[" + _s["v"]["tex"] + "\\]"
            _a["did"] = _d
# 29/12 (V95): reforço da aula (plataforma_teste/reforco/<slug>.json): metas, cenas ilustradas, dicas, pergunta rápida por seção,
# método e exemplos em três níveis.
# 29/12 (V97): tira a estampa de fundo (azulejo, listra, tijolo) das cenas prontas; só peças repetidas desenhadas antes do assunto
import re,collections
_IL_SVG=re.compile(r'(<svg[^>]*viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"[^>]*>)(.*?)(</svg>)',re.S)
_IL_EL=re.compile(r'<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" class="([^"]+)"/>')
_IL_FUNDO=set('s1 s2 s3 s4 ni1 ni2 ni3 wo1 wo2 wo3 cr1 cr2 vm1 vm2 vm3 lz ns gv'.split())
def _il_cena(sv):
    x0,_,W,H=map(float,sv.group(2,3,4,5)); d=sv.group(6)
    i=0;L=[]
    while True:
        m=_IL_EL.match(d,i)
        if not m: break
        L.append((m.start(),m.end(),*map(float,m.group(1,2,3,4)),m.group(5))); i=m.end()
    g=collections.defaultdict(list)
    for e in L:
        if e[6] in _IL_FUNDO: g[(e[6],round(e[5]))].append(e)
    fora=[]
    for (k,h),v in g.items():
        if len(v)<5: continue
        esp=max(e[2]+e[4] for e in v)-min(e[2] for e in v)
        grande=max(e[4]*e[5] for e in v)>.2*W*H
        if grande or esp<.7*W: continue
        if len(v)>=10 or h>=.5*H: fora+=v          # azulejo e tijolo, ou listra alta
    if not fora: return sv.group(0),0
    fora.sort(); o='';p=0
    for e in fora: o+=d[p:e[0]];p=e[1]
    return sv.group(1)+o+d[p:]+sv.group(7),len(fora)
def limpa_il(il):
    n=[0]
    def f(m):
        s,k=_il_cena(m);n[0]+=k;return s
    return _IL_SVG.sub(f,il),n[0]
for _f in glob.glob(AQUI + "/plataforma_teste/reforco/*.json"):
    _d = json.load(open(_f, encoding="utf-8"))
    for _x in PT_PLANO.values():
        for _m in _x["modulos"]:
            if slug(_m["t"]) == _d["slug"]:
                for _a in _m["aulas"]:
                    if _a["t"] in _d["aulas"] and len(_d["aulas"][_a["t"]]["secoes"]) == len(_a.get("secoes", [])): _a["rf"] = _d["aulas"][_a["t"]]
                    for _s in (_a.get("rf") or {}).get("secoes", []):
                        if _s.get("il"): _s["il"] = limpa_il(_s["il"])[0]
def _sb_visual(v):
    """Desenha o visual da explicação simples (SVG/HTML nas cores do ano)."""
    t, T, leg = v["tipo"], (lambda x: e(str(x))), v.get("leg", "")
    N = lambda x: ("%g" % x).replace(".", ",").replace("-", "−")
    L = lambda x, y, s, c="", a="middle": '<text x="%.1f" y="%.1f" text-anchor="%s" class="%s">%s</text>' % (x, y, a, c, T(s))
    def svg(w, h, x, k=""): return '<svg class="vz %s" viewBox="0 0 %d %d" role="img" aria-label="%s">%s</svg>' % (k, w, h, T(leg if isinstance(leg, str) else t), x)
    r = ""
    if t == "barra":
        w = 380 / v["partes"]; r = svg(400, 84, "".join('<rect x="%.1f" y="12" width="%.1f" height="60" rx="%d" class="%s"/>' % (10 + i * w + 1.5, w - 3, 6 if w > 16 else 3, "f" if i < v["cheias"] else "v") for i in range(v["partes"])))
    elif t == "grade":
        c = min(44, 300 / v["c"], 220 / v["l"]); W, H = c * v["c"], c * v["l"]
        r = svg(W + 8, H + 8, "".join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="4" class="%s"/>' % (4 + (i % v["c"]) * c + 1.5, 4 + (i // v["c"]) * c + 1.5, c - 3, c - 3, "f" if i < v["cheias"] else "v") for i in range(v["l"] * v["c"])))
    elif t == "reta":
        a, b, p = v["de"], v["ate"], v["passo"]; X = lambda q: 24 + 452 * (q - a) / (b - a); n = int(round((b - a) / p)); x = '<path d="M8 78H492" class="l"/><path d="M484 71l9 7-9 7" class="l"/>'
        for i in range(n + 1): q = a + i * p; x += '<path d="M%.1f 71v14" class="l"/>' % X(q) + L(X(q), 106, N(round(q, 6)))
        ms = sorted(v["marcas"], key=lambda m: m[0]); ult = {0: -99, 1: -99}
        for q, s in ms:
            lar = 4.6 * len(str(s)) + 6; nv = 0 if X(q) - lar > ult[0] else 1; ult[nv] = X(q) + lar
            x += '<path d="M%.1f %dV68" class="p"/><circle cx="%.1f" cy="78" r="8" class="f"/>' % (X(q), 46 if nv == 0 else 24, X(q)) + L(min(max(X(q), lar), 500 - lar), 40 if nv == 0 else 17, s, "b")
        r = svg(500, 114, x)
    elif t == "balanca":
        r = svg(420, 170, '<path d="M210 40v104M150 150h120M70 46h280M70 46l-34 56h68zM350 46l-34 56h68z" class="l"/><path d="M28 102h84a42 26 0 0 1-84 0zM308 102h84a42 26 0 0 1-84 0z" class="f"/><circle cx="210" cy="40" r="9" class="f"/>' + L(70, 30, v["esq"], "g") + L(350, 30, v["dir"], "g") + L(210, 24, "=", "g"))
    elif t == "passos": r = '<ol class="vz-p">%s</ol>' % "".join("<li>%s</li>" % T(x) for x in v["itens"])
    elif t == "compara": r = '<div class="vz-c">%s</div>' % "".join("<div><b>%s</b><span>%s</span></div>" % (T(v[k][0]), T(v[k][1])) for k in "ab")
    elif t == "tabela": r = '<table class="vz-t"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % ("".join("<th>%s</th>" % T(x) for x in v["cab"]), "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % T(x) for x in l) for l in v["lin"]))
    elif t == "setas":
        D = {"cima": (0, -1), "baixo": (0, 1), "esquerda": (-1, 0), "direita": (1, 0), "ne": (.707, -.707), "no": (-.707, -.707), "se": (.707, .707), "so": (-.707, .707)}; x, cont = "", {}
        for nome, d, k in v["itens"]:
            dx, dy = D[d]; j = cont.get(d, 0); cont[d] = j + 1; ox, oy = -dy * 26 * j, dx * 26 * j; b0 = 30 if dx * dy == 0 else 34; tam = 26 + 20 * k
            x1, y1, x2, y2 = 220 + dx * b0 + ox, 150 + dy * b0 + oy, 220 + dx * (b0 + tam) + ox, 150 + dy * (b0 + tam) + oy; px, py = -dy * 7, dx * 7
            x += '<path d="M%.1f %.1fL%.1f %.1f" class="s"/><path d="M%.1f %.1fL%.1f %.1fL%.1f %.1fz" class="t"/>' % (x1, y1, x2, y2, x2 + dx * 12, y2 + dy * 12, x2 + px, y2 + py, x2 - px, y2 - py)
            x += L(x2 + dx * 20 + (0 if dx else (10 if j % 2 == 0 else -10)), y2 + dy * 26 + 5 if dx == 0 else y2 + dy * 20 + 5, nome, "b", "start" if dx > 0 else "end" if dx < 0 else "middle")
        r = svg(440, 300, '<rect x="190" y="120" width="60" height="60" rx="10" class="f"/>' + x)
    elif t == "barras":
        M = max(abs(x[1]) for x in v["itens"]) or 1; n = len(v["itens"]); w = 400 / n
        r = svg(420, 220, "".join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="6" class="f"/>' % (10 + i * w + w * .16, 182 - 140 * q / M, w * .68, max(1, 140 * q / M)) + L(10 + i * w + w / 2, 174 - 140 * q / M, N(q) + (" " + v["un"] if v.get("un") and n < 5 else ""), "b") + L(10 + i * w + w / 2, 204, s) for i, (s, q) in enumerate(v["itens"])) + '<path d="M10 183H410" class="l"/>')
    elif t == "grafico":
        P = v["pts"]; x0, x1, y0, y1 = min(0, min(p[0] for p in P)), max(p[0] for p in P), min(0, min(p[1] for p in P)), max(0, max(p[1] for p in P)); y1 = y1 if y1 > y0 else y0 + 1; x1 = x1 if x1 > x0 else x0 + 1
        X, Y = (lambda q: 56 + 330 * (q - x0) / (x1 - x0)), (lambda q: 196 - 150 * (q - y0) / (y1 - y0))
        x = '<path d="M%.1f 206V30M46 %.1fH404" class="l"/>' % (X(0), Y(0)) + '<path d="M%s" class="s" fill="none"/>' % "L".join("%.1f %.1f" % (X(a), Y(b)) for a, b in P)
        x += "".join('<circle cx="%.1f" cy="%.1f" r="6" class="f"/>' % (X(a), Y(b)) for a, b in P)
        ult = -99
        for a, b in P:
            if X(a) - ult > 30: x += L(X(a), 224, N(a)); ult = X(a)
        vis = []
        for a, b in P:
            if all(abs(Y(b) - q) > 18 for q in vis): vis.append(Y(b)); x += L(40, Y(b) + 5, N(b), "", "end")
        r = svg(420, 246, x + L(X(0), 20, v["y"], "b", "start") + L(404, 243, v["x"], "b", "end"))
    elif t == "formula": return '<div class="vz-f"><div>%s</div><ul>%s</ul></div>' % (v["tex"], "".join("<li>%s</li>" % T(x) for x in v["leg"]))
    return r + ('<p class="vz-l">%s</p>' % T(leg) if leg and isinstance(leg, str) else "")

def _passos(r):
    """V95: resolução escrita como "Passo 1: … Passo 2: …" vira lista numerada."""
    q = re.split(r"(?=\bPasso \d+\b)", r); ini, q = q[0].strip(), q[1:]
    if len(q) < 2 or any(len(re.findall(r"<%s\b" % t, x)) != x.count("</%s>" % t) for x in [ini] + q for t in ("b", "span", "i", "em", "strong", "p", "div")): return "<p>%s</p>" % r
    L = []
    for x in q:
        x = re.sub(r"^Passo \d+(\s*\(([^)<]*)\))?\s*[:.,;–-]?\s*", lambda m: (m.group(2) + ": ") if m.group(2) else "", x).strip(); L.append(x[:1].upper() + x[1:])
    return ("<p>%s</p>" % ini if ini else "") + '<ol class="rf-ps rf-pz">%s</ol>' % "".join("<li>%s</li>" % x for x in L)
def _pt_simples(s, cena=None):
    return ['<div class="sb"><p class="sb-s">%s</p>%s<div class="sb-ex"><b>Exemplo rápido</b><ol>%s</ol></div></div>' % (s["s"], '<div class="sb-v%s">%s</div>' % (" sb-il" if cena else "", cena or _sb_visual(s["v"])) if cena or s.get("v") else "", "".join("<li>%s</li>" % x for x in s["ex"])), '<p class="sb-m">Com mais detalhe</p>']

_pt_tex_tudo()

def _pt_pontos(chave, n):
    """Uma estrela por aula, num traçado ondulado pelo céu do cartão (200 × 92), sempre igual para o mesmo curso."""
    r = random.Random(chave)
    return [[round(14 + i * (172 / max(1, n - 1)) + r.uniform(-3, 3), 1), round(46 + 30 * math.sin(i * 0.9 + r.uniform(0, .8)) * r.uniform(.4, 1), 1), round(r.uniform(2.2, 4.2), 1)] for i in range(n)]

PT_CURSOS = {}  # versão leve (sem os textos das aulas) que vai em toda página para o JS
for _c, _x in PT_PLANO.items():
    _aulas, _mods, _ini, _id = [], [], 1, 0
    for mi, m in enumerate(_x["modulos"]):
        for a in m["aulas"]:
            if "id" not in a: _id += 1
            _aulas.append([a["t"], a["min"], mi, a.get("video", ""), a.get("id", _id), a.get("tema") or _ns["TEMAS"].get(a["t"]) or (m["t"] if m.get("etapa") != "escola" else a["t"]), len(a.get("exercicios", [])), len(a.get("questoes", [])), [sum(1 for x in a.get("exercicios", []) if (x.get("nivel") or "").startswith(n)) for n in ("f", "m", "d")], "".join(((x.get("nivel") or "f")[:1].lower() if (x.get("nivel") or "f")[:1].lower() in "fmd" else "f") for x in a.get("exercicios", []))])  # 17/12: tema (bloco de exercícios), nº de exercícios e de questões
        _mods.append({"t": m["t"], "nivel": m["nivel"], "n": len(m["aulas"]), "ini": _ini, "slug": slug(m["t"]), "resumo": m.get("resumo", ""), "etapa": m.get("etapa", "faculdade"), "seg": m.get("seg", ""), "ord": m.get("ord", 0)})
        _ini += len(m["aulas"])
    PT_CURSOS[_c] = {"nome": _x["nome"], "area": _x["area"], "prof": _x["prof"], "desc": _x["desc"], "sigla": _x["sigla"],
                     "modulos": _mods, "aulas": _aulas, "pontos": _pt_pontos(_c, len(_aulas)), "livros": _x["livros"]}
_slugs = [m["slug"] for x in PT_CURSOS.values() for m in x["modulos"]]
assert len(_slugs) == len(set(_slugs)), "duas disciplinas com o mesmo endereço"

def _pt_marca(c, n):
    """Marcação do vídeo de cada aula, para casar com o arquivo gravado: FIS-M2-A05 = Física, disciplina 2, aula 5 do curso."""
    return "%s-M%d-A%02d" % (PT_CURSOS[c]["sigla"], PT_CURSOS[c]["aulas"][n - 1][2] + 1, n)

_PT_V = hashlib.md5(b"".join(open(AQUI + "/plataforma_teste/" + f, "rb").read() for f in ["pt.css", "pt.js", "jogo.css", "jogo.js", "escola.css", "escola.js", "arcade.js", "jornada.js", "app.css", "app.js", "sw.js", "oficiais.json", "cursos.py"] + sorted("sims/" + os.path.basename(g) for g in glob.glob(AQUI + "/plataforma_teste/sims/*.js")) + sorted("conteudo/" + os.path.basename(g) for g in glob.glob(AQUI + "/plataforma_teste/conteudo/*.json")) + sorted("didatica/" + os.path.basename(g) for g in glob.glob(AQUI + "/plataforma_teste/didatica/*.json")) + sorted("reforco/" + os.path.basename(g) for g in glob.glob(AQUI + "/plataforma_teste/reforco/*.json")) + sorted("marca/" + os.path.basename(g) for g in glob.glob(AQUI + "/plataforma_teste/marca/*.svg")))).hexdigest()[:8]  # quebra o cache a cada mudança
_PT_ICO = {  # ícones de traço (24 × 24)
    "inicio": "M4 11l8-7 8 7v9h-5v-6H9v6H4z", "ranking": "M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0zM6 6H3a3 3 0 0 0 3 4M18 6h3a3 3 0 0 1-3 4",
    "conquistas": "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z", "plano": "M4 5h16v15H4zM4 9h16M9 3v4M15 3v4", "vestibulares": "M3 9l9-5 9 5-9 5zM7 11.2V16c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.8M21 9v6",
    "disciplinas": "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4", "questoes": "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V14M12 18h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    "flashcards": "M3 7h13v13H3zM8 4h13v13", "exercicios": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 16.5h7M16.5 13v7", "jornada": "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3.5 9.5c5 2 12 2 17 0M3.5 14.5c5-2 12-2 17 0M12 3c-3 4-3 14 0 18", "arcade": "M6 9h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 16h-4l-1 .6A4 4 0 0 1 2 14v-1a4 4 0 0 1 4-4zM7 11.5v3M5.5 13h3M16 12.5h.01M18 14.5h.01", "laboratorio": "M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10", "bibliografia": "M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.8-1 3.2 15.4-3.8.9z", "cursos": "M3 7h18l-2 13H5zM8 7a4 4 0 0 1 8 0",
    "trilhas": "M5 18l5-7 4 4 5-9M5 18h.01M10 11h.01M14 15h.01M19 6h.01", "desempenho": "M4 20V10M10 20V4M16 20v-7M22 20H2",
    "oficiais": "M3 10l9-6 9 6zM5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20.5h18", "glossario": "M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM18 20h2V8M8 9h6M8 13h4", "acesso": "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"}  # 16/12: Fórmulas e conceitos
_PT_NAV = (("Início", (("inicio", "", "Resumo"), ("desempenho", "desempenho/", "Meu desempenho"), ("ranking", "ranking/", "Ranking"), ("conquistas", "conquistas/", "Conquistas"))),
           # 23/12 (V68): o grupo "Estudo" tinha 12 itens misturados; agora são quatro grupos pelo que o aluno vai fazer
           ("Estudar", (("disciplinas", "disciplinas/", "Aulas"), ("trilhas", "trilhas/", "Trilhas"), ("plano", "plano/", "Plano de estudos"), ("vestibulares", "vestibulares/", "Vestibulares"))),
           ("Praticar", (("exercicios", "exercicios/", "Exercícios"), ("questoes", "questoes/", "Simulados"), ("flashcards", "flashcards/", "Flashcards"), ("laboratorio", "laboratorio/", "Laboratório"))),
           ("Jogar", (("jornada", "jornada/", "Modo História"), ("arcade", "arcade/", "Arcade"))),
           ("Consulta", (("glossario", "glossario/", "Fórmulas e conceitos"), ("oficiais", "oficiais/", "Materiais oficiais"), ("bibliografia", "bibliografia/", "Bibliografia"))),
           ("Loja", (("cursos", "cursos/", "Cursos"), ("acesso", "acesso/", "Planos e acesso"))))  # 19/12 (V25): página de login + planos

# 17/12 (Bruno): logo oficial da Astra = ASTRA LOGO.ai (Desktop), extraído sem alterar o desenho para plataforma_teste/marca/.
# No HTML vai embutido com fill="currentColor": herda a cor do texto e funciona no tema claro e no escuro.
def _astra_svg(tipo, rot="Astra Academy"):
    x = open(AQUI + "/plataforma_teste/marca/astra_%s_fundo_claro.svg" % tipo, encoding="utf-8").read().strip()
    x = x.replace('fill="#17141F"', 'fill="currentColor"')
    return x.replace("<svg ", '<svg class="astra-logo astra-%s" role="img" aria-label="%s" ' % (tipo, rot), 1)
ASTRA_LOGO = {k: _astra_svg(t) for k, t in (("h", "horizontal"), ("v", "vertical"), ("s", "simbolo"))}
def _astra_icone():
    x = open(AQUI + "/plataforma_teste/marca/astra_simbolo_fundo_claro.svg", encoding="utf-8").read().strip()
    x = x.replace('fill="#17141F"', 'class="f"')
    return x.replace("<svg ", "<svg ", 1).replace(">", '><style>.f{fill:#17141F}@media (prefers-color-scheme:dark){.f{fill:#F2EFF8}}</style>', 1)

_PT_CEDO = ('<script>(function(){try{var b=document.body,h=document.documentElement,m=localStorage.getItem("pt_modo")==="classico"?"classico":"jogo",'
            't=localStorage.getItem("pt_tema_"+m)==="escuro"?"escuro":"claro";if(m==="jogo")b.classList.add("jogo");b.classList.add("tema-"+t);'
            'if(t==="escuro")h.classList.add("tema-escuro");var s=JSON.parse(localStorage.getItem("pt_snap")||"null");if(s&&s.v===1)h.classList.add("pt-ok");'
            'if(/[?&]app=1/.test(location.search))sessionStorage.setItem("pt_app","1");'
            'if(sessionStorage.getItem("pt_app")||(window.matchMedia&&matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches)||navigator.standalone)h.classList.add("app")}catch(e){}})()</script>')
def _pt_pagina(pg, raiz, site, titulo, aba, extra="", attrs="", lado=False):
    """Casca comum: menu do site (cabeca) + barra da plataforma no topo escuro (marca, abas, luz e avatar) + área branca + rodapé do site.
    Tira o que a deixaria encontrável ou contada (canonical, og, analytics, contador de leituras) e põe noindex."""
    h = cabeca(titulo + " · Astra Academy", "", URL, URL + "img/og/inicio.jpg", "website", site, "astra/")
    h = re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>|<script type="application/ld\+json">.*?</script>', "", h, flags=re.S)
    h = re.sub(r'<script[^>]*(analytics|visitas)\.js[^>]*></script>', "", h)
    h = re.sub(r'<meta name="description"[^>]*>', "", h)
    h = re.sub(r'<link rel="icon"[^>]*>', '<link rel="icon" type="image/svg+xml" href="%smarca/astra_icone.svg">' % raiz, h)  # 17/12: favicon da Astra
    h = h.replace("</head>", '<link rel="preconnect" href="https://www.gstatic.com" crossorigin><link rel="preconnect" href="https://firestore.googleapis.com" crossorigin><meta name="robots" content="noindex,nofollow"><meta name="googlebot" content="noindex,nofollow">'
                  '<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&display=swap" rel="stylesheet">'
                  '<link rel="stylesheet" href="%skatex/katex.min.css"><link rel="stylesheet" href="%spt.css?v=%s"><link rel="stylesheet" href="%sjogo.css?v=%s"><link rel="stylesheet" href="%sescola.css?v=%s"><link rel="stylesheet" href="%sapp.css?v=%s">'
                  '<link rel="manifest" href="%smanifest.webmanifest"><meta name="theme-color" content="#14121A"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">'
                  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Astra"><link rel="apple-touch-icon" href="%smarca/app-180.png">'
                  # V86 (29/12): blocking="render" só vale dentro do <head>; no corpo o navegador ignora e mostrava o esqueleto
                  '<script src="%sescola.js?v=%s" defer blocking="render"></script><script src="%spt.js?v=%s" defer blocking="render"></script><script src="%sjogo.js?v=%s" defer blocking="render"></script></head>' % (raiz, raiz, _PT_V, raiz, _PT_V, raiz, _PT_V, raiz, _PT_V, raiz, raiz, raiz, _PT_V, raiz, _PT_V, raiz, _PT_V), 1)
    # V57 (23/12): aplicativo instalável; a tela usa a área inteira do aparelho (entalhe incluído)
    h = re.sub(r'<meta name="viewport"[^>]*>', '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">', h, count=1)
    # 18/12 (Bruno): dentro da plataforma não há topo nem rodapé do Estrela Negra; o topo fixo é o da própria Astra
    i0 = h.find('<div class="w"><nav class="nav"'); i1 = h.rfind("</nav></div>")
    if i0 >= 0 and i1 > i0: h = h[:i0] + h[i1 + len("</nav></div>"):]
    h = h.replace('<div class="topo pt-topo">', '<div class="topo">', 1).replace('<div class="topo">', '<div class="topo ax-bar">', 1)  # 18/12: .pt-topo é o cabeçalho das páginas; a barra é .ax-bar
    nav = "".join('<span class="pt-nav-g">%s</span>' % g + "".join('<a class="%s" href="%s%s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="%s"/></svg>%s</a>' % ("on" if k == aba else "", raiz, u, _PT_ICO[k], n) for k, u, n in itens) for g, itens in _PT_NAV)
    nav += '<div class="pt-orion"><span class="rot">Monitor · em breve</span><b>Pergunte ao <span>Órion</span></b><p>Dúvida no exercício? O monitor explica o passo e encaminha ao professor.</p></div>'
    pagina = "\n".join([h,
        '<div class="w"><div class="pt-app"><a class="pt-marca" href="%s" aria-label="Astra Academy, início">%s<span>Academy</span></a>'
        '<div id="pt-barra"></div></div></div></div>' % (raiz, ASTRA_LOGO["h"]),
        '<div class="w pt"><div class="pt-app2"><nav class="pt-nav" aria-label="Plataforma">' + nav + '</nav><div class="pt-main"><div class="pt-topbar"><label class="busca-g"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="pt-busca-g" placeholder="Buscar disciplinas e conteúdos…" autocomplete="off"><div class="busca-r" id="pt-busca-r" hidden></div></label></div><nav class="pt-trilha" id="pt-trilha" aria-label="Você está em"></nav><div class="pt-grid%s"><div id="pt"><div class="sk" aria-label="Carregando"><i></i><i></i><i></i></div></div><aside class="pt-lado" id="pt-lado"></aside></div>%s'
        '<p class="pt-nota">Astra Academy, plataforma de física, matemática e astronomia. Acesso por convite com a conta Google; os vídeos dos conteúdos ainda serão gravados com os professores.</p></div></div></div>'
        % ("" if lado else " so", extra),
        '<script src="%scursos.js?v=%s"></script><script src="%sassets/firebase-config.js"></script><script src="%sapp.js?v=%s" defer></script>'
        % (raiz, _PT_V, site, raiz, _PT_V),
        '<footer class="pt-rod"><div class="w"><a class="pt-rod-m" href="%s" aria-label="Astra Academy, início">%s</a><span>Astra Academy · acesso por convite</span><span>© 2026</span></div></footer></body></html>' % (raiz, ASTRA_LOGO["h"])]).replace("<body", '<body data-pg="%s" data-raiz="%s" data-site="%s"%s' % (pg, raiz, site, attrs), 1)
    # V45 (22/12): layout e tema aplicados antes do primeiro quadro (antes vinham do jogo.js, depois da página aparecer: piscava)
    pagina = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + _PT_CEDO, pagina, count=1)
    return pagina

def _pt_redir(para):
    return '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=%s"><a href="%s">Continuar</a>' % (para, para)

def _pt_materia(a):
    """Texto da aula como matéria. Fica num <template>; o JS só mostra para quem entrou com o Google."""
    if "secoes" not in a:  # formato antigo (cursos.py)
        ex_q, ex_r = a["exr"]
        return ('<template id="pt-materia"><article class="materia">%s<div class="box ex"><span class="rot">Exemplo resolvido</span><p>%s</p></div>'
                '<div class="box exr"><span class="rot">Exercício</span><p>%s</p><details><summary>Ver resposta</summary><p>%s</p></details></div>'
                '<div class="box le"><span class="rot">Para ler</span><p>%s</p></div></article></template>' % ("".join("<p>%s</p>" % x for x in a["p"]), a["ex"], ex_q, ex_r, e(a["le"])))
    h = ['<template id="pt-materia"><article class="materia">']
    did = a.get("did")
    if did: h.append('<div class="sb-in"><p class="sb-fr">%s</p><p class="sb-ga">%s</p><h3>Palavras novas</h3><dl>%s</dl></div>' % (did["frase"], did["gancho"], "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (p, q) for p, q in did["palavras"])))
    elif a.get("intro"): h.append('<p class="intro">%s</p>' % a["intro"])
    rf = a.get("rf")
    if rf: h.append('<div class="rf-me"><div><h3>Ao terminar, você vai conseguir</h3><ul>%s</ul></div><p><b>Antes de começar, lembre:</b> %s</p></div>' % ("".join("<li>%s</li>" % x for x in rf["metas"]), " · ".join(rf["antes"])))
    for k, sec in enumerate(a["secoes"]):
        rs = rf["secoes"][k] if rf else {}
        h.append('<h2 id="s%d"%s>%s</h2>' % (k + 1, ' data-de="Parte %d de %d"' % (k + 1, len(a["secoes"])) if rf else "", sec["h"])); sb = _pt_simples(did["secoes"][k]) if did else []
        if rf:
            troca = did and rs.get("il") and did["secoes"][k].get("v", {}).get("tipo") in ("setas", "barra", "barras", None)  # a cena entra no lugar do desenho simples
            if troca: sb = _pt_simples(did["secoes"][k], '%s<p class="vz-l">%s</p>' % (rs["il"].replace("{P}", "../../../personagens/"), rs["leg"]))
            h += sb[:1]
            if rs.get("il") and not troca: h.append('<figure class="fig rf-il">%s<figcaption>%s</figcaption></figure>' % (rs["il"].replace("{P}", "../../../personagens/"), rs["leg"]))
            if rs.get("dica"): h.append('<aside class="rf-di"><b>%s</b><p>%s</p></aside>' % tuple(rs["dica"]))
            if rs.get("ch") and not a.get("missao"): h.append('<div class="rf-ch"><b>Confira se entendeu</b><p>%s</p><div class="rf-op">%s</div><p class="rf-rs" role="status" hidden></p></div>' % (rs["ch"][0], "".join('<button type="button" data-rf="%d"><span>%s</span><template>%s</template></button>' % (c, o, x) for o, c, x in rs["ch"][1])))
            h.append('<details class="rf-ap"%s><summary><span>Aprofundar</span><small>explicação completa, com mais detalhes</small></summary>%s</details>' % ("" if did and a.get("missao") else " open", "".join("<p>%s</p>" % p for p in sec["p"]) + ("".join('<figure class="fig">%s<figcaption>%s</figcaption></figure>' % (g["svg"], g.get("leg", "")) for g in a.get("figs", []) if g.get("s", 0) == k and "<script" not in g.get("svg", "")) if rs.get("il") else "")))
        else: h += sb + ["<p>%s</p>" % p for p in sec["p"]]
        for fg in a.get("figs", []):  # 08/12 (noite): ilustrações SVG da aula, depois da seção indicada
            if fg.get("s", 0) == k and not rs.get("il") and "<script" not in fg.get("svg", ""):
                h.append('<figure class="fig">%s<figcaption>%s</figcaption></figure>' % (fg["svg"], fg.get("leg", "")))
    if did: h.append('<div class="sb-re"><h3>Guarde isto</h3><ul>%s</ul></div>' % "".join("<li>%s</li>" % x for x in did["resumo"]))
    if a.get("formulas"):
        h.append('<div class="box fx"><span class="rot">Fórmulas-chave</span><ul>%s</ul></div>' % "".join('<li>%s<small>%s</small></li>' % (('<div class="fx-f">%s</div>' if "katex" in f["f"] else '<span class="f">%s</span>') % f["f"], f.get("d", "")) for f in a["formulas"]))
    if rf:  # exemplos do fácil ao desafio, com o passo e o motivo de cada um
        h.append('<div class="rf-mt"><h3>Como resolver</h3><ol>%s</ol></div>' % "".join("<li>%s</li>" % x for x in rf["metodo"]))
        nv, EX = ["Fácil", "Médio", "Desafio"], a.get("exemplos", [])
        for j in range(3):
            for x in [y for y in rf["exemplos"] if y["nv"] == nv[j]]:
                h.append('<div class="box ex rf-ex" data-n="%d"><span class="rot">%s</span><p>%s</p><details><summary>Ver a resolução</summary><ol class="rf-ps">%s</ol><p class="rf-cf"><b>Confira.</b> %s</p></details></div>' % (j, nv[j], x["q"], "".join("<li><span>%s</span><b>%s</b></li>" % tuple(y) for y in x["p"]), x["c"]))
            for x in (EX[j:j + 1] if j < 2 else EX[2:]):
                h.append('<div class="box ex" data-n="%d"><span class="rot">%s</span><p>%s</p><details><summary>Ver a resolução</summary>%s</details></div>' % (j, nv[j], x["q"], _passos(x["r"])))
    for k, x in enumerate([] if rf else a.get("exemplos", [])):
        h.append('<div class="box ex"><span class="rot">Exemplo resolvido %d</span><p>%s</p><details><summary>Ver a resolução</summary>%s</details></div>' % (k + 1, x["q"], _passos(x["r"])))
    if a.get("erros"):
        h.append('<div class="box er"><span class="rot">Erros comuns</span><ul>%s</ul></div>' % "".join("<li>%s</li>" % x for x in a["erros"]))
    if a.get("exercicios"):
        h.append('<div class="box exr"><span class="rot">Exercícios</span>%s</div>' % "".join('<div class="exq" data-exk="%s-%d" data-exi="%d" data-nv="%s" data-gab="%s"><span class="nv">%s</span><p>%s</p><details><summary>Ver resposta</summary><p>%s</p></details></div>' % (_PT_AK.get(id(a), ""), j, j, (x.get("nivel") or "f")[:1].lower(), e(json.dumps(x.get("gab") or {"t": "aberta"}, ensure_ascii=False)), e(x.get("nivel", "")), x["q"], x["r"]) for j, x in sorted(enumerate(a["exercicios"]), key=lambda t: ("fmd".find((t[1].get("nivel") or "f")[:1].lower()), t[0]))))  # 23/12 (V58): do fácil ao difícil; a chave continua sendo o índice original
    h.append('<div id="pt-quiz"></div><div id="pt-cards"></div>')
    h.append(_pt_refs(a) + '</article></template>')
    h.append('<script type="application/json" id="pt-dados">%s</script>' % json.dumps(dict({"q": a.get("questoes", []), "cards": a.get("cards", [])}, **({"missao": a["missao"]} if a.get("missao") else {})), ensure_ascii=False).replace("</", "<\\/"))
    return "".join(h)

_PT_TIPO = {"livro": "Livro", "aberto": "Aberto", "artigo": "Artigo", "dados": "Dados"}
def _pt_refs(a):
    """08/12: bloco de referências da aula (leitura principal + lista numerada; links abertos conferidos pelos redatores)."""
    li = []
    for r in a.get("refs", []):
        t = r.get("t", "")
        if r.get("url"): t = '<a href="%s" target="_blank" rel="noopener">%s<span class="ext" aria-hidden="true">↗</span></a>' % (e(r["url"]), t)
        li.append('<li><span class="rt rt-%s">%s</span><span>%s</span></li>' % (e(r.get("tipo", "livro")), _PT_TIPO.get(r.get("tipo"), "Livro"), t))
    return ('<section class="box refs" id="referencias"><span class="rot">Referências</span>' + ('<p class="le-p"><b>Leitura principal.</b> %s</p>' % e(a["le"]) if a.get("le") else "")
            + ('<ol>%s</ol>' % "".join(li) if li else "") + '<a class="refs-b" href="../../../bibliografia/">Livros-texto de todas as áreas →</a></section>')

def _pt_plano_md():
    L = ["# Plano de aulas · Astra Academy · Estrela Negra (versão de teste)", "",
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

_PT_CHAVE = {"Cálculo (vols. 1 e 2)": r"Stewart", "Variáveis Complexas": r"Churchill", "Astronomia e Astrofísica": r"Kepler|Saraiva|Oliveira Filho",
             "Astronomia: uma visão": r"Friaça|Fria[cç]a|Dal Pino|Sodré", "Mecânica Clássica": r"Taylor[^.;]*(Mec[aâ]nica Cl[aá]ssica|Classical)|(Mec[aâ]nica Cl[aá]ssica|Classical Mechanics)[^.;]*Taylor",
             "An Introduction to Error Analysis": r"Error Analysis|An[aá]lise de Erros", "Lições de Física": r"Feynman", "A Matemática do Ensino Médio": r"Matem[aá]tica do Ensino M[eé]dio",
             "Fundamentos de Matemática Elementar: geometria": r"Dolce|Pompeo", "Fundamentos de Matemática Elementar": r"Iezzi"}
def _pt_biblio():
    """08/12: bibliografia integrada. Para cada curso: em que aulas cada livro é citado, e os materiais abertos (com link) citados nas aulas."""
    out = {}
    for c, x in PT_PLANO.items():
        aulas = [a for m in x["modulos"] for a in m["aulas"]]
        livs = []
        for l in x["livros"]:
            k = next((v for t, v in _PT_CHAVE.items() if l[0].startswith(t)), None) or re.escape(re.split(r",| e ", l[1])[0].split()[-1])
            livs.append([n + 1 for n, a in enumerate(aulas) if re.search(k, " ".join([a.get("le", "")] + [r.get("t", "") for r in a.get("refs", [])]))])
        ab = {}
        for n, a in enumerate(aulas):
            for r in a.get("refs", []):
                if r.get("url"): ab.setdefault(r["url"], {"t": r["t"], "u": r["url"], "tp": r.get("tipo", "aberto"), "a": []})["a"].append(n + 1)
        out[c] = {"livros": livs, "abertos": sorted(ab.values(), key=lambda z: (z["tp"], z["t"]))}
    return out

def _pt_formulario(m, c, ini):
    """16/12: formulário e lista de exercícios da disciplina. 17/12 (V17): por aula, em cartões, com abas, índice, busca e filtro por nível."""
    def nz(t): return unicodedata.normalize("NFKD", re.sub(r"<[^>]+>", " ", t).lower()).encode("ascii", "ignore").decode()
    def nv(t):
        t = nz(t)
        return "facil" if t.startswith("facil") else "medio" if t.startswith("medio") else "dificil" if t.startswith("dificil") else "outro"
    f, x, n_ex = [], [], 0
    for k, a in enumerate(m["aulas"]):
        n = ini + k
        cab = '<header class="fo-ah"><span class="fo-num">Conteúdo %02d</span><h3>%s</h3><a href="../../../aula/%s/%d/">Abrir o conteúdo →</a></header>' % (k + 1, a["t"], c, n)
        if a.get("formulas"):
            f.append('<section class="fo-a" id="f-%d" data-t="%s">%s<div class="fo-g">%s</div></section>' % (k + 1, e(nz(a["t"])), cab, "".join(
                '<div class="fo-c" data-q="%s">%s<small>%s</small></div>' % (e(nz(q.get("d", ""))), ('<div class="fx-f">%s</div>' if "katex" in q["f"] else '<span class="f">%s</span>') % q["f"], q.get("d", "")) for q in a["formulas"])))
        li = []
        for j, q in enumerate(a.get("exercicios", [])):
            n_ex += 1
            li.append('<li class="exq" data-nv="%s" data-exk="%s-%d" data-gab="%s"><span class="fo-xn">%d</span><div><span class="nv">%s</span><p>%s</p><details><summary>Ver resposta</summary><p>%s</p></details></div></li>' % (nv(q.get("nivel", "")), _PT_AK.get(id(a), ""), j, e(json.dumps(q.get("gab") or {"t": "aberta"}, ensure_ascii=False)), n_ex, e(q.get("nivel", "")), q["q"], q["r"]))
        if li: x.append('<section class="fo-xa" id="x-%d">%s<ol class="fo-l">%s</ol></section>' % (k + 1, cab, "".join(li)))
    return ('<template id="pt-materia"><div class="fo2"><aside class="fo-ind" id="fo-ind"></aside><article class="materia fo">'
            '<section id="formulario" class="fo-sec"><h2 class="fo-imp">Formulário</h2>%s<p class="vazio fo-nada" hidden>Nenhuma fórmula com essa palavra.</p></section>'
            '<section id="lista" class="fo-sec" hidden><h2 class="fo-imp">Lista de exercícios</h2>%s<p class="vazio fo-nada" hidden>Nenhum exercício nesse nível.</p></section>'
            '<section class="fo-gab"><span class="rot">Gabarito</span><h2>Respostas</h2><ol>%s</ol></section></article></div></template>') % ("".join(f), "".join(x), "".join('<li>%s</li>' % q["r"] for a in m["aulas"] for q in a.get("exercicios", [])))

def plataforma_teste():
    if os.path.isdir(PT_DIR): shutil.rmtree(PT_DIR)  # a pasta é só desta parte; limpa páginas de estruturas antigas
    os.makedirs(PT_DIR)
    for f in ("pt.css", "pt.js", "jogo.css", "jogo.js", "escola.css", "escola.js", "arcade.js", "jornada.js", "app.css", "app.js", "sw.js", "oficiais.json", "manifest.webmanifest"): shutil.copy(AQUI + "/plataforma_teste/" + f, PT_DIR + f)
    shutil.copytree(AQUI + "/plataforma_teste/personagens", PT_DIR + "personagens")  # 16/12: camada de jogo (tripulantes) e chave gamificado/clássico
    os.makedirs(PT_DIR + "katex/fonts")  # KaTeX servido daqui (só woff2), sem depender de CDN
    shutil.copy(_KATEX + "katex.min.css", PT_DIR + "katex/katex.min.css")
    shutil.copy(_KATEX + "katex.min.js", PT_DIR + "katex/katex.min.js"); shutil.copy(_KATEX + "contrib/auto-render.min.js", PT_DIR + "katex/auto-render.min.js")
    for g in glob.glob(_KATEX + "fonts/*.woff2"): shutil.copy(g, PT_DIR + "katex/fonts/")
    open(PT_DIR + "cursos.js", "w", encoding="utf-8").write("window.PT_CURSOS=%s;window.PT_LOGO=%s;" % (json.dumps(PT_CURSOS, ensure_ascii=False, separators=(",", ":")), json.dumps(ASTRA_LOGO, ensure_ascii=False)))  # 08/12: uma vez em cache; 17/12: + logo
    shutil.copytree(AQUI + "/plataforma_teste/video", PT_DIR + "video")  # 28/12 (V84): prólogo em vídeo do Modo História
    shutil.copytree(AQUI + "/plataforma_teste/marca", PT_DIR + "marca")  # 17/12: logo oficial (SVG)
    open(PT_DIR + "marca/astra_icone.svg", "w", encoding="utf-8").write(_astra_icone())  # 17/12: favicon (claro/escuro)
    json.dump(_pt_biblio(), open(PT_DIR + "biblio.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    def grava(rel, html_):
        os.makedirs(PT_DIR + rel, exist_ok=True); open(PT_DIR + rel + "index.html", "w", encoding="utf-8").write(html_)
    grava("", _pt_pagina("inicio", "", "../", "Início", "inicio"))
    grava("disciplinas/", _pt_pagina("disciplinas", "../", "../../", "Aulas por ano escolar", "disciplinas"))
    grava("cursos/", _pt_pagina("cursos", "../", "../../", "Cursos", "cursos"))
    grava("acesso/", _pt_pagina("acesso", "../", "../../", "Entrar e planos", "acesso"))  # 19/12 (V25): login com Google + planos e valores
    # 30/12: página de login (nave voando ao fundo, sem som). Laço do vídeo: PROLOGO_ANIMADO/ASSINATURA/laco_login.sh
    grava("entrar/", open(AQUI + "/plataforma_teste/entrar/entrar.html", encoding="utf-8").read().replace("{{LOGO}}", ASTRA_LOGO["h"]))
    for f in ("nave.mp4", "nave.jpg", "nave-m.mp4", "nave-m.jpg"): shutil.copy(AQUI + "/plataforma_teste/entrar/" + f, PT_DIR + "entrar/")
    grava("admin/", _pt_pagina("admin", "../", "../../", "Administração", "admin"))  # 19/12 (V28): liberação de acesso (só os e-mails de administração)
    grava("plano/", _pt_pagina("plano", "../", "../../", "Plano de estudos", "plano"))
    grava("vestibulares/", _pt_pagina("vestibulares", "../", "../../", "Vestibulares", "vestibulares"))  # 22/12 (V44): ENEM, Fuvest, Unicamp, Unesp + plano
    grava("questoes/", _pt_pagina("questoes", "../", "../../", "Simulados", "questoes"))
    grava("flashcards/", _pt_pagina("flashcards", "../", "../../", "Flashcards", "flashcards"))
    grava("ranking/", _pt_pagina("ranking", "../", "../../", "Ranking", "ranking"))
    grava("trilhas/", _pt_pagina("trilhas", "../", "../../", "Trilhas", "trilhas"))
    grava("desempenho/", _pt_pagina("desempenho", "../", "../../", "Meu desempenho", "desempenho"))
    banco = _PT_CRU
    json.dump(banco, open(PT_DIR + "banco.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(_PT_EX, open(PT_DIR + "exercicios.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))  # 17/12
    json.dump(_PT_TR, open(PT_DIR + "treino.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))  # 18/12
    grava("exercicios/", _pt_pagina("exercicios", "../", "../../", "Exercícios por ano escolar", "exercicios"))
    grava("oficiais/", _pt_pagina("oficiais", "../", "../../", "Materiais oficiais", "oficiais"))  # 28/12 (V77): MEC RED, IMPA/OBMEP e Enem, só links
    grava("bibliografia/", _pt_pagina("bibliografia", "../", "../../", "Bibliografia", "bibliografia"))
    shutil.copytree(AQUI + "/plataforma_teste/sims", PT_DIR + "sims")  # 10/12: simuladores próprios (Laboratório)
    grava("laboratorio/", _pt_pagina("laboratorio", "../", "../../", "Laboratório", "laboratorio"))
    grava("jornada/", _pt_pagina("jornada", "../", "../../", "Modo História", "jornada"))  # 22/12 (V48): história em planetas e continentes
    grava("arcade/", _pt_pagina("arcade", "../", "../../", "Arcade", "arcade"))  # 22/12 (V46): jogos de matemática e física em fases
    grava("conquistas/", _pt_pagina("conquistas", "../", "../../", "Conquistas", "conquistas"))
    grava("glossario/", _pt_pagina("glossario", "../", "../../", "Fórmulas e conceitos", "glossario"))  # 16/12: glossário com os cards das aulas
    grava("certificado/", _pt_pagina("certificado", "../", "../../", "Certificado", "conquistas"))  # 16/12: certificado de disciplina (imprimir/PDF)
    n_disc = n_aula = 0
    for c, x in PT_PLANO.items():
        n = 0
        for mi, m in enumerate(x["modulos"]):
            n_disc += 1
            grava("disciplinas/%s/" % PT_CURSOS[c]["modulos"][mi]["slug"], _pt_pagina("disciplina", "../../", "../../../", m["t"], "disciplinas", attrs=' data-curso="%s" data-mod="%d"' % (c, mi)))
            grava("disciplinas/%s/formulario/" % PT_CURSOS[c]["modulos"][mi]["slug"], _pt_pagina("formulario", "../../../", "../../../../", m["t"] + " · formulário e lista", "disciplinas", extra=_pt_formulario(m, c, n + 1), attrs=' data-curso="%s" data-mod="%d"' % (c, mi)))
            for a in m["aulas"]:
                n += 1; n_aula += 1
                grava("aula/%s/%d/" % (c, n), _pt_pagina("aula", "../../../", "../../../../", a["t"], "disciplinas", extra=_pt_materia(a), lado=True,
                                                         attrs=' data-curso="%s" data-aula="%d" data-marca="%s"' % (c, n, _pt_marca(c, n))))
    # endereços antigos continuam valendo
    grava("aluno/", _pt_redir("../"))
    grava("aula/", _pt_pagina("aula", "../", "../../", "Conteúdo de apoio", "disciplinas"))  # ?c=&a= → o JS manda para a página da aula
    open(AQUI + "/plataforma_teste/PLANO_DE_AULAS.md", "w", encoding="utf-8").write(_pt_plano_md())
    print("plataforma-teste: %d disciplinas, %d aulas + início, bibliografia e conquistas (login Google; noindex, fora do menu, do sitemap e da busca)" % (n_disc, n_aula))

plataforma_teste()

def astra_redirecionamentos():
    """17/12: o endereço antigo /plataforma-teste/... continua funcionando e leva para a mesma página em /astra/ (com ?parâmetros e #âncora)."""
    if os.path.isdir(PT_VELHO): shutil.rmtree(PT_VELHO)
    n = 0
    for raiz_, dirs, files in os.walk(PT_DIR):
        if "index.html" not in files: continue
        rel = os.path.relpath(raiz_, PT_DIR).replace(os.sep, "/")
        rel = "" if rel == "." else rel + "/"
        para = "/astra/" + rel
        os.makedirs(PT_VELHO + rel, exist_ok=True)
        open(PT_VELHO + rel + "index.html", "w", encoding="utf-8").write(
            '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Astra Academy</title>'
            '<link rel="canonical" href="%s"><script>location.replace("%s"+location.search+location.hash)</script>'
            '<meta http-equiv="refresh" content="0;url=%s"><p><a href="%s">A Astra Academy mudou de endereço. Continuar</a></p></html>' % (para, para, para, para))
        n += 1
    print("astra: %d redirecionamentos de /plataforma-teste/ para /astra/" % n)

astra_redirecionamentos()
