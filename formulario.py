# Estrela Negra · site · /estudos/formulas/ (02/12/2026). Pedido do Bruno: "na aba de estudos, coloque uma parte com as
# principais fórmulas para estudantes de matemática e física".
# As fórmulas são escritas em LaTeX e viram HTML pelo KaTeX na hora de gerar o site (node + _build/node_modules/katex).
# O resultado fica guardado em dados/formulario_katex.json: se o node faltar, o gerador usa essa cópia.
# Fontes: OpenStax (Precalculus 2e, Calculus vol. 1–3, University Physics vol. 1–3, Introductory Statistics 2e) e CODATA (NIST).
import subprocess
FORM = [
 ("matematica", "Matemática", [
  ("algebra", "Álgebra", [
   (r"x=\dfrac{-b\pm\sqrt{\Delta}}{2a},\quad \Delta=b^2-4ac", "Fórmula de Bhaskara", "Raízes de ax² + bx + c = 0, com a ≠ 0. Se Δ < 0, não há raízes reais."),
   (r"(a\pm b)^2=a^2\pm 2ab+b^2", "Quadrado da soma e da diferença", ""),
   (r"a^2-b^2=(a+b)(a-b)", "Diferença de quadrados", ""),
   (r"a^m\cdot a^n=a^{m+n},\quad \dfrac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn}", "Propriedades das potências", "Valem para a ≠ 0. Também: a⁰ = 1 e a⁻ⁿ = 1/aⁿ."),
   (r"\log_b(xy)=\log_b x+\log_b y,\quad \log_b x^n=n\log_b x", "Propriedades do logaritmo", "log_b x = y quer dizer b^y = x (b > 0, b ≠ 1, x > 0)."),
   (r"\log_b x=\dfrac{\log_a x}{\log_a b}", "Mudança de base", ""),
   (r"a_n=a_1+(n-1)r,\quad S_n=\dfrac{n(a_1+a_n)}{2}", "Progressão aritmética (PA)", "r é a razão: a diferença entre termos seguidos."),
   (r"a_n=a_1q^{n-1},\quad S_n=\dfrac{a_1(q^n-1)}{q-1}", "Progressão geométrica (PG)", "q é a razão (q ≠ 1). Se |q| < 1, a soma infinita é a₁/(1 − q)."),
  ]),
  ("geometria", "Geometria e trigonometria", [
   (r"a^2=b^2+c^2", "Teorema de Pitágoras", "No triângulo retângulo, a é a hipotenusa."),
   (r"A=\pi r^2,\quad C=2\pi r", "Círculo: área e comprimento", ""),
   (r"V=\tfrac{4}{3}\pi r^3,\quad A=4\pi r^2", "Esfera: volume e área", ""),
   (r"\sen^2\theta+\cos^2\theta=1", "Relação fundamental", ""),
   (r"\tg\theta=\dfrac{\sen\theta}{\cos\theta}", "Tangente", "Definida para cos θ ≠ 0."),
   (r"\dfrac{a}{\sen A}=\dfrac{b}{\sen B}=\dfrac{c}{\sen C}", "Lei dos senos", "Lados a, b, c opostos aos ângulos A, B, C."),
   (r"a^2=b^2+c^2-2bc\cos A", "Lei dos cossenos", ""),
   (r"\sen(a\pm b)=\sen a\cos b\pm\cos a\sen b", "Seno da soma", ""),
   (r"\cos(a\pm b)=\cos a\cos b\mp\sen a\sen b", "Cosseno da soma", ""),
   (r"\pi\ \text{rad}=180^\circ", "Radianos e graus", "Um radiano é o ângulo cujo arco tem o comprimento do raio."),
  ]),
  ("vetores", "Vetores e geometria analítica", [
   (r"d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}", "Distância entre dois pontos", ""),
   (r"|\vec v|=\sqrt{v_x^2+v_y^2+v_z^2}", "Módulo de um vetor", ""),
   (r"\vec a\cdot\vec b=a_xb_x+a_yb_y+a_zb_z=|\vec a||\vec b|\cos\theta", "Produto escalar", "Dá zero quando os vetores são perpendiculares."),
   (r"|\vec a\times\vec b|=|\vec a||\vec b|\sen\theta", "Produto vetorial (módulo)", "O resultado é perpendicular aos dois vetores (regra da mão direita)."),
   (r"y-y_0=m(x-x_0)", "Equação da reta", "m é a inclinação: m = Δy/Δx."),
  ]),
  ("calculo", "Cálculo", [
   (r"f'(x)=\lim_{h\to 0}\dfrac{f(x+h)-f(x)}{h}", "Definição de derivada", "A taxa de variação instantânea: a inclinação da reta tangente."),
   (r"\dfrac{d}{dx}x^n=nx^{n-1}", "Regra da potência", ""),
   (r"(fg)'=f'g+fg',\quad \left(\dfrac{f}{g}\right)'=\dfrac{f'g-fg'}{g^2}", "Regras do produto e do quociente", ""),
   (r"\dfrac{d}{dx}f(g(x))=f'(g(x))\,g'(x)", "Regra da cadeia", ""),
   (r"(\sen x)'=\cos x,\quad (\cos x)'=-\sen x,\quad (e^x)'=e^x,\quad (\ln x)'=\dfrac{1}{x}", "Derivadas que mais aparecem", ""),
   (r"\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C\quad (n\neq -1),\qquad \int\dfrac{dx}{x}=\ln|x|+C", "Integrais básicas", ""),
   (r"\int_a^b f(x)\,dx=F(b)-F(a)", "Teorema fundamental do cálculo", "F é uma primitiva de f: F′ = f."),
   (r"\int u\,dv=uv-\int v\,du", "Integração por partes", ""),
   (r"e^x=\sum_{n=0}^{\infty}\dfrac{x^n}{n!},\quad \sen x=x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\cdots", "Séries de Taylor", "Perto de x = 0, sen x ≈ x: a aproximação de ângulos pequenos da física."),
   (r"e^{i\theta}=\cos\theta+i\sen\theta", "Fórmula de Euler", "Liga exponencial, trigonometria e números complexos (i² = −1)."),
  ]),
  ("estatistica", "Probabilidade e estatística", [
   (r"\bar x=\dfrac{1}{N}\sum_{i=1}^{N}x_i", "Média", ""),
   (r"s=\sqrt{\dfrac{1}{N-1}\sum_{i=1}^{N}(x_i-\bar x)^2}", "Desvio padrão da amostra", "Mede o quanto os dados se espalham em volta da média."),
   (r"\sigma_{\bar x}=\dfrac{s}{\sqrt N}", "Erro da média", "Medir N vezes reduz a incerteza da média por √N."),
   (r"C(n,k)=\dbinom{n}{k}=\dfrac{n!}{k!\,(n-k)!}", "Combinação", "Quantos grupos de k itens dá para formar com n, sem importar a ordem."),
   (r"P(\bar A)=1-P(A),\quad P(A\cup B)=P(A)+P(B)-P(A\cap B)", "Probabilidade: complemento e união", ""),
  ]),
 ]),
 ("fisica", "Física", [
  ("cinematica", "Cinemática", [
   (r"s=s_0+vt", "Movimento uniforme", "Velocidade constante."),
   (r"s=s_0+v_0t+\tfrac{1}{2}at^2,\quad v=v_0+at", "Movimento uniformemente variado", "Aceleração constante."),
   (r"v^2=v_0^2+2a\,\Delta s", "Equação de Torricelli", "Quando o tempo não importa."),
   (r"R=\dfrac{v_0^2\sen 2\theta}{g}", "Alcance de um lançamento oblíquo", "Saída e chegada na mesma altura, sem resistência do ar. Máximo em θ = 45°."),
   (r"v=\omega r,\quad a_c=\dfrac{v^2}{r}=\omega^2r", "Movimento circular", "ω é a velocidade angular, em rad/s."),
  ]),
  ("dinamica", "Dinâmica", [
   (r"\vec F_{\text{res}}=m\vec a", "Segunda lei de Newton", ""),
   (r"P=mg", "Peso", "g ≈ 9,8 m/s² na superfície da Terra."),
   (r"f_{at}\le\mu N", "Atrito", "N é a força normal. Parado (estático), o atrito vai até μₑN; deslizando (cinético), vale μ_c·N."),
   (r"\vec p=m\vec v,\quad \vec I=\vec F\,\Delta t=\Delta\vec p", "Quantidade de movimento e impulso", "Sem força externa, o momento total se conserva."),
   (r"F_c=\dfrac{mv^2}{r}", "Força centrípeta", "A resultante que aponta para o centro da curva."),
   (r"\tau=rF\sen\theta", "Torque", ""),
  ]),
  ("energia", "Trabalho e energia", [
   (r"W=Fd\cos\theta", "Trabalho de uma força constante", ""),
   (r"E_c=\tfrac{1}{2}mv^2", "Energia cinética", ""),
   (r"E_p=mgh,\quad E_{el}=\tfrac{1}{2}kx^2", "Energia potencial: gravitacional e elástica", "mgh vale perto da superfície, com g constante."),
   (r"W_{\text{res}}=\Delta E_c", "Teorema trabalho-energia", ""),
   (r"P=\dfrac{W}{\Delta t}=Fv", "Potência", "1 W = 1 J/s."),
   (r"E_c+E_p=\text{constante}", "Conservação da energia mecânica", "Sem atrito nem outras forças dissipativas."),
  ]),
  ("gravitacao", "Gravitação", [
   (r"F=\dfrac{GMm}{r^2}", "Lei da gravitação universal", ""),
   (r"g=\dfrac{GM}{R^2}", "Gravidade na superfície", ""),
   (r"v_{\text{órb}}=\sqrt{\dfrac{GM}{r}}", "Velocidade de órbita circular", ""),
   (r"v_{\text{esc}}=\sqrt{\dfrac{2GM}{R}}", "Velocidade de escape", "Na Terra, cerca de 11,2 km/s."),
   (r"T^2=\dfrac{4\pi^2}{GM}\,a^3", "Terceira lei de Kepler", "a é o semieixo maior; M, a massa do corpo central (muito maior que a do que orbita)."),
   (r"E_p=-\dfrac{GMm}{r}", "Energia potencial gravitacional", "Com zero no infinito."),
  ]),
  ("ondas", "Oscilações, ondas e óptica", [
   (r"v=\lambda f,\quad T=\dfrac{1}{f}", "Equação fundamental da onda", ""),
   (r"T=2\pi\sqrt{\dfrac{m}{k}},\quad T=2\pi\sqrt{\dfrac{L}{g}}", "Períodos: massa-mola e pêndulo simples", "O do pêndulo vale para oscilações pequenas."),
   (r"f'=f\,\dfrac{v+v_o}{v-v_s}", "Efeito Doppler (som)", "v é a velocidade do som; v_o e v_s, as do observador e da fonte, positivas quando um vai em direção ao outro."),
   (r"n=\dfrac{c}{v},\quad n_1\sen\theta_1=n_2\sen\theta_2", "Índice de refração e lei de Snell", ""),
   (r"\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{p'}", "Equação das lentes e espelhos (Gauss)", "Distâncias do objeto (p) e da imagem (p′), na convenção de sinais usada no ensino médio."),
  ]),
  ("termo", "Termodinâmica", [
   (r"Q=mc\,\Delta T,\quad Q=mL", "Calor sensível e calor latente", "c é o calor específico; L, o calor da mudança de fase."),
   (r"pV=nRT", "Gás ideal", "Temperatura em kelvin."),
   (r"\Delta U=Q-W", "Primeira lei", "W é o trabalho feito pelo gás."),
   (r"\eta_{\text{Carnot}}=1-\dfrac{T_F}{T_Q}", "Rendimento máximo de uma máquina térmica", "Temperaturas da fonte fria e da quente, em kelvin."),
   (r"P=\sigma AT^4,\quad \lambda_{\text{máx}}T=b", "Corpo negro: Stefan-Boltzmann e Wien", "b ≈ 2,898 × 10⁻³ m·K."),
  ]),
  ("eletro", "Eletricidade e magnetismo", [
   (r"F=k\dfrac{|q_1q_2|}{r^2},\quad k=\dfrac{1}{4\pi\varepsilon_0}", "Lei de Coulomb", "k ≈ 8,99 × 10⁹ N·m²/C²."),
   (r"\vec E=\dfrac{\vec F}{q},\quad V=\dfrac{U}{q}", "Campo e potencial elétrico", ""),
   (r"U=Ri,\quad P=Ui=Ri^2", "Lei de Ohm e potência elétrica", "U é a tensão (ddp); i, a corrente."),
   (r"R_s=R_1+R_2,\quad \dfrac{1}{R_p}=\dfrac{1}{R_1}+\dfrac{1}{R_2}", "Resistores em série e em paralelo", ""),
   (r"C=\dfrac{Q}{U},\quad E=\tfrac{1}{2}CU^2", "Capacitor", ""),
   (r"F=qvB\sen\theta", "Força magnética sobre uma carga", ""),
   (r"B=\dfrac{\mu_0 i}{2\pi r}", "Campo de um fio longo", ""),
   (r"\varepsilon=-\dfrac{d\Phi_B}{dt}", "Lei de Faraday", "A variação do fluxo magnético gera tensão: é como funcionam geradores e transformadores."),
   (r"c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}", "A luz é uma onda eletromagnética", "Maxwell tirou a velocidade da luz das constantes da eletricidade e do magnetismo."),
  ]),
  ("moderna", "Física moderna", [
   (r"E=hf=\dfrac{hc}{\lambda}", "Energia do fóton", ""),
   (r"E_c=hf-\phi", "Efeito fotoelétrico", "φ é a função trabalho do metal."),
   (r"\lambda=\dfrac{h}{p}", "Comprimento de onda de de Broglie", ""),
   (r"\Delta x\,\Delta p\ge\dfrac{\hbar}{2}", "Princípio da incerteza", ""),
   (r"E_n=-\dfrac{13{,}6\ \text{eV}}{n^2}", "Níveis do átomo de hidrogênio (Bohr)", ""),
   (r"\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}},\quad \Delta t=\gamma\,\Delta t_0,\quad L=\dfrac{L_0}{\gamma}", "Relatividade restrita", "Dilatação do tempo e contração do comprimento."),
   (r"E=mc^2,\quad E^2=(pc)^2+(mc^2)^2", "Massa e energia", ""),
   (r"N=N_0e^{-\lambda t},\quad t_{1/2}=\dfrac{\ln 2}{\lambda}", "Decaimento radioativo", "λ aqui é a constante de decaimento."),
  ]),
  ("astro", "Astrofísica", [
   (r"L=4\pi R^2\sigma T^4", "Luminosidade de uma estrela", ""),
   (r"m-M=5\log_{10}\dfrac{d}{10\ \text{pc}}", "Módulo de distância", "Magnitude aparente (m) e absoluta (M); sem extinção pela poeira."),
   (r"z=\dfrac{\lambda_{\text{obs}}-\lambda_0}{\lambda_0},\quad v=H_0d", "Desvio para o vermelho e lei de Hubble-Lemaître", "v = H₀d vale para galáxias próximas (z pequeno)."),
   (r"r_s=\dfrac{2GM}{c^2}", "Raio de Schwarzschild", "O tamanho do horizonte de eventos de um buraco negro sem rotação."),
  ]),
 ]),
]
CONST = [("Velocidade da luz no vácuo", "c", "299 792 458 m/s", "exato"), ("Constante de Planck", "h", "6,626 070 15 × 10⁻³⁴ J·s", "exato"),
         ("Constante de Planck reduzida", "ħ = h/2π", "1,054 571 817 × 10⁻³⁴ J·s", ""), ("Carga elementar", "e", "1,602 176 634 × 10⁻¹⁹ C", "exato"),
         ("Constante de Boltzmann", "k_B", "1,380 649 × 10⁻²³ J/K", "exato"), ("Número de Avogadro", "N_A", "6,022 140 76 × 10²³ mol⁻¹", "exato"),
         ("Constante dos gases", "R", "8,314 462 618 J/(mol·K)", ""), ("Constante gravitacional", "G", "6,674 30 × 10⁻¹¹ m³/(kg·s²)", "medida"),
         ("Massa do elétron", "m_e", "9,109 383 7 × 10⁻³¹ kg", "medida"), ("Permissividade do vácuo", "ε₀", "8,854 187 8 × 10⁻¹² F/m", "medida"),
         ("Constante de Stefan-Boltzmann", "σ", "5,670 374 419 × 10⁻⁸ W/(m²·K⁴)", ""), ("Gravidade padrão", "g_n", "9,806 65 m/s²", "definida")]
MACROS = {"\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}"}

def _katex_todas(latexes):
    """renderiza com o KaTeX do _build; guarda cache em dados/formulario_katex.json"""
    cp = AQUI + "/dados/formulario_katex.json"
    try: cache = json.load(open(cp, encoding="utf-8"))
    except Exception: cache = {}
    falta = [x for x in latexes if x not in cache]
    if falta:
        js = ("const k=require(%s);const m=%s;const L=JSON.parse(require('fs').readFileSync(0,'utf8'));const o={};"
              "for(const x of L){o[x]=k.renderToString(x,{displayMode:true,throwOnError:true,output:'html',macros:Object.assign({},m)})}process.stdout.write(JSON.stringify(o))") % (json.dumps(AQUI + "/_build/node_modules/katex"), json.dumps(MACROS))
        node = next((n for n in (os.path.expanduser("~/.local/node/bin/node"), "/opt/homebrew/bin/node", "/usr/local/bin/node", "node") if n == "node" or os.path.exists(n)), "node")
        try:
            r = subprocess.run([node, "-e", js], input=json.dumps(falta), capture_output=True, text=True, timeout=120)
            if r.returncode: raise RuntimeError(r.stderr[-600:])
            cache.update(json.loads(r.stdout)); json.dump(cache, open(cp, "w", encoding="utf-8"), ensure_ascii=False)
        except Exception as ex_: print("formulario: KaTeX indisponível, usando o que houver no cache:", ex_)
    if set(cache) - set(latexes):  # tira do cache o que não é mais usado
        cache = {k: v for k, v in cache.items() if k in latexes}
        json.dump(cache, open(cp, "w", encoding="utf-8"), ensure_ascii=False)
    return cache

def _empilha(f):
    """várias fórmulas na mesma linha (separadas por ,\\quad) viram linhas empilhadas, alinhadas à esquerda"""
    import re as _re
    partes = _re.split(r",\\q?quad\s*", f)
    if len(partes) < 2 or len(f) < 46: return f
    return r"\begin{aligned}" + r"\\[4pt]".join("&" + x for x in partes) + r"\end{aligned}"
def _form_pagina():
    todas = [_empilha(f) for _, _, secs in FORM for _, _, fs in secs for f, _, _ in fs]
    K = _katex_todas(todas)
    kd = AQUI + "/_build/node_modules/katex/dist/"
    if os.path.isdir(kd):  # KaTeX servido pelo próprio site (CSS + fontes), sem CDN
        os.makedirs(OUT + "assets/katex/fonts", exist_ok=True); shutil.copy(kd + "katex.min.css", OUT + "assets/katex/katex.min.css")
        for f_ in glob.glob(kd + "fonts/*.woff2"): shutil.copy(f_, OUT + "assets/katex/fonts/")
    tex = lambda f: K.get(_empilha(f)) or '<code class="fm-raw">%s</code>' % e(f)
    n_tot = len(todas)
    blocos, idx = [], []
    for ak, an, secs in FORM:
        idx.append('<div class="fm-idx-g"><b>%s</b>%s</div>' % (e(an), "".join('<a href="#%s">%s</a>' % (sk, e(sn)) for sk, sn, _ in secs)))
        sb = []
        for sk, sn, fs in secs:
            itens = "".join('<li class="fm-it" data-t="%s"><div class="fm-tx"><h4>%s</h4>%s</div><div class="fm-eq">%s</div><button type="button" class="fm-cp" data-tex="%s" title="Copiar em LaTeX">LaTeX</button></li>'
                            % (e((nome + " " + obs + " " + sn).lower()), e(nome), '<p>%s</p>' % e(obs) if obs else "", tex(f), e(f.replace("\\sen", "\\sin").replace("\\tg", "\\tan"))) for f, nome, obs in fs)
            sb.append('<section class="fm-sec" id="%s"><h3>%s<small>%d</small></h3><ul class="fm-lista">%s</ul></section>' % (sk, e(sn), len(fs), itens))
        blocos.append('<div class="fm-area" id="%s"><h2 class="fm-h2"><span class="rot">%s</span>%s</h2>%s</div>' % (ak, "Para estudantes", "Fórmulas de " + e(an.lower()), "".join(sb)))
    _sb = lambda s_: re.sub(r"_(\w+)", r"<sub>\1</sub>", e(s_))
    const = '<div class="fm-area" id="constantes"><h2 class="fm-h2"><span class="rot">Valores oficiais</span>Constantes</h2><ul class="fm-const">%s</ul><p class="fm-nota">CODATA (NIST). “Exato” quer dizer que o valor foi fixado na redefinição do Sistema Internacional, em 2019. Para todas as constantes com incerteza e botão de copiar, use a ferramenta <a href="../../ferramentas/constantes/">Constantes físicas</a>.</p></div>' % "".join(
        '<li><span>%s</span><b>%s</b><code>%s</code><i>%s</i></li>' % (e(n), _sb(s_), e(v), e(t)) for n, s_, v, t in CONST)
    head = ('<div class="w"><section class="glh fmh"><span class="rot">Estudos · Formulário · %d fórmulas</span><h1>Formulário</h1>'
            '<div class="glh-pe"><p>As fórmulas que mais aparecem em matemática e física, do ensino médio ao começo da faculdade, com o que cada letra quer dizer. Toque em LaTeX para copiar.</p>'
            '<label class="glh-busca"><input class="fm-busca" type="search" placeholder="Procurar: Bhaskara, Kepler, derivada…" aria-label="Procurar no formulário" autocomplete="off"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></label></div></section></div></div>') % n_tot
    fontes = ('<section class="fm-fontes"><span class="rot">Fontes</span><p>Fórmulas conferidas nos livros abertos da OpenStax: <a href="https://openstax.org/details/books/precalculus-2e" rel="nofollow">Precalculus 2e</a>, <a href="https://openstax.org/details/books/calculus-volume-1" rel="nofollow">Calculus</a>, '
              '<a href="https://openstax.org/details/books/introductory-statistics-2e" rel="nofollow">Introductory Statistics 2e</a> e <a href="https://openstax.org/details/books/university-physics-volume-1" rel="nofollow">University Physics</a> (volumes 1 a 3). Constantes: <a href="https://physics.nist.gov/cuu/Constants/" rel="nofollow">CODATA, NIST</a>. '
              'Para entender de onde cada fórmula vem, siga as trilhas de <a href="../fisica/">Física</a>, <a href="../matematica/">Matemática</a> e <a href="../astronomia/">Astronomia</a>. Achou um erro? <a href="../../contato/">Avise a gente</a>.</p></section>')
    js = ('<script>(function(){var b=document.querySelector(".fm-busca"),N=function(s){return s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"")};'
          'if(b)b.addEventListener("input",function(){var q=N(b.value.trim());document.querySelectorAll(".fm-sec").forEach(function(s){var k=0;s.querySelectorAll(".fm-it").forEach(function(i){var ok=!q||N(i.dataset.t).indexOf(q)>-1;i.hidden=!ok;if(ok)k++});s.hidden=!k});'
          'document.querySelectorAll(".fm-area").forEach(function(a){if(a.id=="constantes")return;a.hidden=!a.querySelector(".fm-sec:not([hidden])")});var v=document.querySelector(".fm-vazio");v.hidden=!!document.querySelector(".fm-it:not([hidden])")});'
          'document.querySelectorAll(".fm-cp").forEach(function(c){c.addEventListener("click",function(){try{navigator.clipboard.writeText(c.dataset.tex).then(function(){c.textContent="Copiado";c.classList.add("ok");setTimeout(function(){c.textContent="LaTeX";c.classList.remove("ok")},1500)})}catch(x){}})})})()</script>')
    corpo = (head + '<div class="w"><div class="fm-pg"><nav class="fm-idx"><span class="rot">Nesta página</span>%s<div class="fm-idx-g"><a href="#constantes">Constantes</a></div></nav><div class="fm-corpo">%s<p class="fm-vazio" hidden>Nenhuma fórmula encontrada.</p>%s%s</div></div></div>' % ("".join(idx), "".join(blocos), const, fontes)
             + '<link rel="stylesheet" href="../../assets/katex/katex.min.css">' + js)
    og_fm = cartao("est_formulas", "Estudos · Formulário", "As principais fórmulas de matemática e física", FC_IMG + "f29_hudf_hubble.jpg")
    pagina("estudos/formulas/", "Formulário de matemática e física · Estudos · Estrela Negra", "As principais fórmulas de matemática e física: álgebra, trigonometria, cálculo, estatística, mecânica, gravitação, ondas, termodinâmica, eletromagnetismo e física moderna, com constantes oficiais.", og_fm, "estudos/formulas/", corpo, "../../")
if _PR("estudos"): _form_pagina()
