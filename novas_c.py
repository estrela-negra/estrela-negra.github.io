# Estrela Negra · site · PARTE C (01/12/2026): /estudos/ — materiais introdutórios de física, astronomia e matemática,
# com mapa mental (SVG gerado aqui) e explicações curtas. Pedido do Bruno: "crie uma aba nova de estudos, tendo materiais
# introdutórios de física, astronomia e matemática, com mapas mentais e explicações".
def mapa_mental(centro, ramos, alt=720, titulo=""):
    """mapa mental horizontal: nó central, ramos à direita e à esquerda, folhas em lista. ramos = [(nome, ancora, [folhas])]"""
    W_, cx, cy = 1360, 680, alt / 2
    n = len(ramos); nd = (n + 1) // 2
    lados = [ramos[:nd], ramos[nd:]]
    s = ['<svg class="mm-svg" viewBox="0 0 %d %d" role="img" aria-label="%s" xmlns="http://www.w3.org/2000/svg">' % (W_, alt, e(titulo or "Mapa mental: " + centro.replace("\n", " ")))]
    for li, lst in enumerate(lados):
        sg = 1 if li == 0 else -1
        k = len(lst)
        for i, (nome, anc, folhas) in enumerate(lst):
            y = alt * (i + 0.5) / k if k > 1 else cy
            wp = max(120, len(nome) * 10.5 + 44)
            bx = cx + sg * (150 + wp / 2)
            x0, x1 = cx + sg * 96, bx - sg * wp / 2
            s.append('<path class="mm-l" d="M%.0f %.0f C%.0f %.0f %.0f %.0f %.0f %.0f"/>' % (x0, cy, x0 + sg * 70, cy, x1 - sg * 70, y, x1, y))
            link = ' href="%s"' % anc if anc else ""
            s.append('<a%s><rect class="mm-r" x="%.0f" y="%.0f" width="%.0f" height="44" rx="22"/><text class="mm-t" x="%.0f" y="%.0f" text-anchor="middle">%s</text></a>' % (link, bx - wp / 2, y - 22, wp, bx, y + 6, e(nome)))
            fx_ = bx + sg * (wp / 2 + 34)
            m = len(folhas)
            for j, f in enumerate(folhas):
                fy = y + (j - (m - 1) / 2) * 26
                s.append('<path class="mm-l2" d="M%.0f %.0f L%.0f %.0f"/>' % (bx + sg * wp / 2, y, fx_ - sg * 10, fy))
                s.append('<circle class="mm-p" cx="%.0f" cy="%.0f" r="3"/><text class="mm-f" x="%.0f" y="%.0f" text-anchor="%s">%s</text>' % (fx_ - sg * 6, fy, fx_ + sg * 4, fy + 5, "start" if sg == 1 else "end", e(f)))
    ls = centro.split("\n")
    s.append('<circle class="mm-c0" cx="%d" cy="%.0f" r="118"/><circle class="mm-c" cx="%d" cy="%.0f" r="96"/>' % (cx, cy, cx, cy))
    for j, l in enumerate(ls):
        s.append('<text class="mm-ct" x="%d" y="%.0f" text-anchor="middle">%s</text>' % (cx, cy + 8 + (j - (len(ls) - 1) / 2) * 30, e(l)))
    s.append("</svg>")
    return '<div class="mm-wrap"><div class="mm-in">%s</div><p class="mm-dica">Toque num ramo para ir direto à explicação. No celular, arraste o mapa para o lado.</p></div><script>document.querySelectorAll(".mm-in").forEach(function(d){d.scrollLeft=(d.scrollWidth-d.clientWidth)/2})</script>' % "".join(s)

FT = "../../ferramentas/"
EST = [
 dict(k="matematica", nome="Matemática", rot="A linguagem", h="Matemática<br><span>para ler o universo</span>",
  lead="O mínimo de matemática para acompanhar física e astronomia sem travar: potências de dez, funções, trigonometria, logaritmos, uma primeira ideia de cálculo e de incerteza.",
  cartao="Potências de dez, funções, trigonometria, logaritmos, cálculo e incerteza: a caixa de ferramentas.",
  topicos=[
   dict(id="potencias", t="Potências de dez e notação científica", folhas=["10ⁿ", "ordem de grandeza", "prefixos do SI"],
    p=["O universo tem números grandes e pequenos demais para escrever por extenso. Na notação científica, todo número vira um valor entre 1 e 10 multiplicado por uma potência de dez: a distância da Terra ao Sol, 149.600.000 km, vira 1,496 × 10⁸ km.",
       "Para multiplicar, somam-se os expoentes; para dividir, subtraem-se. A ordem de grandeza é só o expoente: dizer que a Via Láctea tem \"da ordem de 10¹¹ estrelas\" já informa muito, mesmo sem o número exato."],
    f=[("10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ", "produto de potências"), ("10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ", "quociente de potências"), ("k = 10³ · M = 10⁶ · G = 10⁹ · m = 10⁻³ · μ = 10⁻⁶ · n = 10⁻⁹", "prefixos mais usados")],
    erro="Trocar o sinal do expoente: 10⁻³ é um milésimo (0,001), não \"menos mil\".", links=[(FT + "conversor/", "Conversor de unidades"), (FT + "constantes/", "Constantes físicas")]),
   dict(id="proporcao", t="Álgebra, proporção e unidades", folhas=["isolar a incógnita", "regra de três", "análise dimensional"],
    p=["Quase toda conta de física introdutória é isolar uma letra numa equação: o que se faz de um lado se faz do outro. Se v = d/t, então d = v·t e t = d/v.",
       "Proporção é o raciocínio mais usado: se uma grandeza dobra, o que acontece com a outra? Numa relação direta ela dobra; numa inversa, cai pela metade; numa inversa ao quadrado (como a gravidade e o brilho com a distância), cai para um quarto.",
       "As unidades são a sua conferência grátis: se a resposta de uma velocidade saiu em kg, tem erro na conta. Isso se chama análise dimensional."],
    f=[("y ∝ x", "direta: dobra junto"), ("y ∝ 1/x", "inversa: cai pela metade"), ("y ∝ 1/x²", "inverso do quadrado: cai para ¼")],
    erro="Somar grandezas com unidades diferentes (km com m, horas com segundos) sem converter antes.", links=[(FT + "conversor/", "Conversor de unidades")]),
   dict(id="funcoes", t="Funções e gráficos", folhas=["reta e inclinação", "parábola", "exponencial"],
    p=["Uma função diz como uma grandeza depende de outra. No gráfico de uma reta, y = a·x + b, a inclinação a é a taxa de variação: num gráfico de posição pelo tempo, a inclinação é a velocidade.",
       "Três formatos aparecem o tempo todo: a reta (movimento com velocidade constante), a parábola (queda livre, energia cinética) e a exponencial (decaimento radioativo, crescimento). Reconhecer o formato do gráfico já diz qual é a física por trás."],
    f=[("y = a·x + b", "reta: a é a inclinação, b é onde corta o eixo"), ("y = a·x² + b·x + c", "parábola"), ("N = N₀ · e^(−t/τ)", "decaimento exponencial")],
    erro="Ler a altura do gráfico quando a pergunta é sobre a inclinação (ou o contrário).", links=[]),
   dict(id="trigonometria", t="Trigonometria e ângulos", folhas=["seno, cosseno, tangente", "radianos", "ângulos pequenos"],
    p=["Num triângulo retângulo, seno, cosseno e tangente ligam um ângulo às razões entre os lados. É com isso que se decompõe uma força em duas direções e que se mede a distância de uma estrela.",
       "Em física, ângulos são medidos em radianos: o ângulo em radianos é o comprimento do arco dividido pelo raio. Uma volta inteira tem 2π radianos. No céu usam-se subdivisões do grau: 1 grau tem 60 minutos de arco, e cada minuto, 60 segundos de arco.",
       "Para ângulos pequenos (em radianos), sen θ ≈ tan θ ≈ θ. A astronomia usa isso o tempo todo: tamanho real ≈ distância × ângulo."],
    f=[("sen θ = oposto/hipotenusa · cos θ = adjacente/hipotenusa · tan θ = oposto/adjacente", "triângulo retângulo"), ("θ (rad) = arco / raio · 180° = π rad", "radianos"), ("tamanho ≈ distância × θ (rad)", "ângulos pequenos")],
    erro="Deixar a calculadora em graus quando a fórmula pede radianos.", links=[("../astronomia/#distancias", "Como se mede distância no céu")]),
   dict(id="vetores", t="Vetores", folhas=["módulo e direção", "componentes", "soma de vetores"],
    p=["Algumas grandezas só fazem sentido com direção: velocidade, força, campo. Um vetor tem módulo (o tamanho), direção e sentido.",
       "Para somar vetores, decompõe-se cada um em componentes x e y, somam-se as componentes e se remonta o resultado com o teorema de Pitágoras. Duas forças de 3 N e 4 N em ângulo reto dão 5 N, não 7 N."],
    f=[("vₓ = v·cos θ · v_y = v·sen θ", "componentes"), ("|v| = √(vₓ² + v_y²)", "módulo")],
    erro="Somar os módulos direto, como se os vetores apontassem para o mesmo lado.", links=[("../fisica/#mecanica", "Mecânica: forças e movimento")]),
   dict(id="logaritmos", t="Logaritmos e escalas", folhas=["log₁₀", "escala logarítmica", "magnitudes"],
    p=["O logaritmo responde à pergunta: dez elevado a quanto dá este número? log₁₀(1000) = 3. Ele transforma multiplicações em somas e encolhe faixas enormes de valores numa escala que cabe no papel.",
       "Por isso gráficos de astronomia quase sempre têm eixos logarítmicos, e a escala de brilho das estrelas (a magnitude) é logarítmica: 5 magnitudes de diferença equivalem a um fator 100 em brilho, e quanto menor o número, mais brilhante o astro."],
    f=[("log₁₀(10ⁿ) = n", "definição"), ("log(a·b) = log a + log b", "produto vira soma"), ("m₁ − m₂ = −2,5 · log₁₀(F₁/F₂)", "magnitudes e fluxo")],
    erro="Achar que magnitude maior é mais brilho: é o contrário.", links=[("../astronomia/#luz", "Luz e espectros")]),
   dict(id="calculo", t="Uma primeira ideia de cálculo", folhas=["derivada = taxa", "integral = soma", "área sob a curva"],
    p=["A derivada mede quão rápido algo muda num instante: é a inclinação do gráfico naquele ponto. A velocidade é a derivada da posição; a aceleração é a derivada da velocidade.",
       "A integral faz o caminho de volta: soma muitos pedacinhos. A área embaixo do gráfico de velocidade pelo tempo é a distância percorrida. Com essas duas ideias dá para ler a maior parte das equações da física, mesmo antes de saber calcular todas."],
    f=[("v = dx/dt · a = dv/dt", "derivadas no movimento"), ("Δx = ∫ v dt", "integral: distância é a área sob v(t)"), ("d(xⁿ)/dx = n·xⁿ⁻¹", "regra da potência")],
    erro="Confundir o valor da função com a taxa de variação dela: um carro pode estar longe (x grande) e parado (v = 0).", links=[("../fisica/#mecanica", "Mecânica")]),
   dict(id="incerteza", t="Estatística e incerteza", folhas=["média e desvio padrão", "barra de erro", "o que é sigma"],
    p=["Nenhuma medida é exata. Todo resultado científico vem com uma incerteza, e é ela que diz se dois números concordam ou não.",
       "Quando os erros seguem a curva normal (o sino), cerca de 68% das medidas caem a até 1 desvio padrão (1 sigma) da média, 95% a até 2 sigma e 99,7% a até 3 sigma. Na física de partículas, \"descoberta\" pede 5 sigma: a chance de o acaso sozinho produzir um sinal desses é de cerca de 1 em 3,5 milhões."],
    f=[("média = (x₁ + x₂ + … + xₙ)/n", "média"), ("1σ ≈ 68% · 2σ ≈ 95% · 3σ ≈ 99,7%", "curva normal"), ("5σ ≈ 1 em 3,5 milhões", "limiar de descoberta (cauda de um lado)")],
    erro="Ler \"3 sigma\" como \"99,7% de chance de a hipótese estar certa\". Sigma mede o quanto o acaso explicaria o dado, não a probabilidade de a ideia ser verdadeira.", links=[("../../glossario/", "Glossário: sigma")])],
  fontes=[("OpenStax, Algebra and Trigonometry 2e (livro aberto)", "https://openstax.org/details/books/algebra-and-trigonometry-2e"), ("OpenStax, Calculus Volume 1 (livro aberto)", "https://openstax.org/details/books/calculus-volume-1"),
          ("OpenStax, Introductory Statistics 2e (livro aberto)", "https://openstax.org/details/books/introductory-statistics-2e"), ("BIPM, O Sistema Internacional de Unidades (prefixos)", "https://www.bipm.org/en/measurement-units/si-prefixes"),
          ("Particle Data Group, Review of Particle Physics: Statistics", "https://pdg.lbl.gov/")]),
 dict(k="fisica", nome="Física", rot="As regras", h="Física<br><span>do começo</span>",
  lead="As ideias centrais da física, na ordem em que uma se apoia na outra: movimento, energia, gravidade, ondas, calor, eletricidade e as duas revoluções do século 20.",
  cartao="Movimento, energia, gravidade, ondas, calor, eletromagnetismo, relatividade e quântica, uma ideia por vez.",
  topicos=[
   dict(id="grandezas", t="Grandezas, unidades e medidas", folhas=["SI: m, kg, s", "ordem de grandeza", "algarismos significativos"],
    p=["A física descreve o mundo com grandezas que podem ser medidas. O Sistema Internacional parte de sete unidades de base; em mecânica, três resolvem quase tudo: metro, quilograma e segundo.",
       "Desde 2019, essas unidades são definidas a partir de constantes da natureza: o metro, por exemplo, vem da velocidade da luz, fixada em exatamente 299.792.458 m/s. Antes de fazer conta, vale estimar a ordem de grandeza do resultado: se a conta final ficar muito longe da estimativa, tem erro."],
    f=[("c = 299.792.458 m/s (exato)", "define o metro"), ("1 m/s = 3,6 km/h", "conversão que mais aparece")],
    erro="Dar a resposta com dez casas decimais quando os dados tinham duas: a precisão do resultado não pode ser maior que a dos dados.", links=[(FT + "constantes/", "Constantes físicas"), (FT + "conversor/", "Conversor de unidades"), ("../matematica/#potencias", "Potências de dez")]),
   dict(id="mecanica", t="Mecânica: movimento e forças", folhas=["velocidade e aceleração", "as 3 leis de Newton", "queda livre"],
    p=["Cinemática descreve o movimento: velocidade é quanto a posição muda por unidade de tempo; aceleração é quanto a velocidade muda.",
       "As três leis de Newton explicam por que o movimento muda. Primeira: sem força resultante, um corpo mantém a velocidade (parado ou em linha reta). Segunda: a força resultante é a massa vezes a aceleração. Terceira: toda força vem em par, de mesma intensidade e sentidos opostos, em corpos diferentes.",
       "Perto da superfície da Terra, e sem a resistência do ar, tudo cai com a mesma aceleração, cerca de 9,8 m/s², seja pena ou martelo. Os astronautas da Apollo 15 mostraram isso na Lua."],
    f=[("v = Δx/Δt · a = Δv/Δt", "velocidade e aceleração médias"), ("F = m·a", "segunda lei de Newton"), ("x = x₀ + v₀·t + ½·a·t²", "movimento com aceleração constante")],
    erro="Achar que é preciso força para manter o movimento. Força muda o movimento; quem freia as coisas no dia a dia é o atrito.", links=[(FT + "peso/", "Quanto você pesaria em outros planetas"), ("../matematica/#vetores", "Vetores")]),
   dict(id="energia", t="Energia, trabalho e conservação", folhas=["cinética e potencial", "conservação", "momento linear"],
    p=["Energia é a moeda da física: ela muda de forma, mas a conta total fecha. Energia cinética é a do movimento; energia potencial é a guardada na posição (um corpo no alto, uma mola comprimida).",
       "Num sistema isolado, a energia total se conserva. O mesmo vale para o momento linear (massa vezes velocidade) e para o momento angular, que é o que faz uma patinadora girar mais rápido ao fechar os braços e uma estrela de nêutrons girar centenas de vezes por segundo depois do colapso."],
    f=[("E_c = ½·m·v²", "energia cinética"), ("E_p = m·g·h", "potencial gravitacional perto do solo"), ("p = m·v", "momento linear"), ("P = E/Δt", "potência, em watts")],
    erro="Confundir energia com potência: quilowatt-hora é energia; quilowatt é potência.", links=[(FT + "conversor/", "Conversor: joule, elétron-volt, kWh")]),
   dict(id="gravitacao", t="Gravitação", folhas=["lei de Newton", "órbitas e Kepler", "velocidade de escape"],
    p=["Toda massa atrai toda massa. A força cai com o quadrado da distância: duas vezes mais longe, um quarto da força.",
       "Estar em órbita é cair sem parar e errar o chão: a Estação Espacial está em queda livre em volta da Terra, e é por isso que os astronautas flutuam (a gravidade lá ainda é cerca de 90% da daqui). As leis de Kepler descrevem as órbitas: elas são elipses, e quanto mais distante o planeta, mais demorado o ano dele.",
       "Na relatividade geral de Einstein, a gravidade deixa de ser uma força e passa a ser a curvatura do espaço-tempo. Para o dia a dia e para mandar sondas a outros planetas, Newton ainda dá conta."],
    f=[("F = G·M·m/r²", "gravitação universal"), ("T² = 4π²·a³/(G·M)", "terceira lei de Kepler"), ("v_esc = √(2·G·M/r)", "velocidade de escape")],
    erro="Dizer que no espaço \"não tem gravidade\". Tem; o que não tem é chão empurrando de volta.", links=[(FT + "kepler/", "Órbitas e a lei de Kepler"), (FT + "peso/", "Seu peso em outros planetas"), ("../astronomia/#sistema-solar", "Sistema Solar")]),
   dict(id="ondas", t="Ondas e luz", folhas=["comprimento e frequência", "espectro eletromagnético", "efeito Doppler"],
    p=["Uma onda transporta energia sem transportar matéria. Ela tem comprimento de onda (a distância entre duas cristas) e frequência (quantas cristas passam por segundo); o produto dos dois é a velocidade.",
       "A luz é uma onda eletromagnética. Rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e raios gama são a mesma coisa com comprimentos de onda diferentes, e todos viajam no vácuo à velocidade da luz.",
       "Quando a fonte se afasta, a onda chega esticada (mais grave, mais vermelha); quando se aproxima, comprimida. É o efeito Doppler, e é com ele que se mede a velocidade de estrelas e galáxias."],
    f=[("v = λ·f", "velocidade, comprimento de onda e frequência"), ("c = λ·f", "para a luz no vácuo"), ("E = h·f", "energia de um fóton")],
    erro="Pensar que luz visível é um tipo especial de radiação. É só a faixa estreita que o nosso olho detecta.", links=[(FT + "luz/", "Onde estaria a luz que saiu da Terra agora"), (FT + "corpo-negro/", "Corpo negro"), ("../astronomia/#luz", "Luz e espectros na astronomia")]),
   dict(id="termodinamica", t="Calor e termodinâmica", folhas=["temperatura × calor", "1ª e 2ª leis", "entropia"],
    p=["Temperatura mede a agitação média das partículas; calor é energia passando de um corpo mais quente para um mais frio. A escala da física é o kelvin, que começa no zero absoluto (−273,15 °C).",
       "A primeira lei é a conservação da energia com o calor incluído. A segunda diz que, num sistema isolado, a entropia (grosso modo, o número de maneiras de arrumar as partículas) nunca diminui: o calor flui sozinho do quente para o frio, nunca o contrário. É daí que vem a direção do tempo no dia a dia."],
    f=[("T(K) = T(°C) + 273,15", "kelvin e Celsius"), ("ΔU = Q − W", "primeira lei"), ("P·V = n·R·T", "gás ideal")],
    erro="Usar \"calor\" e \"temperatura\" como sinônimos. Uma faísca tem temperatura altíssima e quase nenhum calor para dar.", links=[(FT + "corpo-negro/", "Corpo negro: temperatura e cor das estrelas")]),
   dict(id="eletromagnetismo", t="Eletricidade e magnetismo", folhas=["carga e campo", "corrente e circuitos", "luz = onda eletromagnética"],
    p=["Cargas elétricas se atraem ou se repelem com uma força que, como a gravidade, cai com o quadrado da distância, só que é absurdamente mais forte. Carga em movimento é corrente, e corrente cria campo magnético.",
       "No século 19, Maxwell juntou eletricidade e magnetismo em quatro equações e descobriu que elas previam ondas viajando a uma velocidade que batia com a da luz. Foi assim que se entendeu o que a luz é."],
    f=[("F = k·q₁·q₂/r²", "lei de Coulomb"), ("V = R·I", "lei de Ohm"), ("P = V·I", "potência elétrica")],
    erro="Confundir tensão (volts) com corrente (ampères): tensão é o \"empurrão\"; corrente é o quanto de carga passa.", links=[(FT + "constantes/", "Constantes físicas")]),
   dict(id="moderna", t="Física moderna: relatividade e quântica", folhas=["relatividade restrita e geral", "quantização", "E = mc²"],
    p=["Relatividade restrita (1905): a velocidade da luz é a mesma para todo observador, e por isso tempo e espaço não são absolutos. Relógios em movimento andam mais devagar, medido e confirmado, por exemplo, nos satélites de GPS. Massa e energia são equivalentes.",
       "Relatividade geral (1915): massa e energia curvam o espaço-tempo, e é isso que chamamos de gravidade. Ela prevê buracos negros, lentes gravitacionais e ondas gravitacionais, todos já observados.",
       "Mecânica quântica: na escala dos átomos, a energia vem em pacotes (quanta) e as partículas se comportam também como ondas. As duas teorias funcionam muito bem, cada uma no seu território; juntá-las numa só ainda é um problema em aberto."],
    f=[("E = m·c²", "equivalência massa-energia"), ("γ = 1/√(1 − v²/c²)", "fator de Lorentz"), ("E = h·f", "energia de um quantum de luz"), ("R_s = 2·G·M/c²", "raio de Schwarzschild")],
    erro="Dizer que \"tudo é relativo\". A teoria diz o oposto: algumas coisas, como a velocidade da luz, são iguais para todo mundo.", links=[(FT + "relatividade/", "Relatividade e buracos negros"), ("../../glossario/", "Glossário")])],
  fontes=[("OpenStax, University Physics, volumes 1 a 3 (livros abertos)", "https://openstax.org/details/books/university-physics-volume-1"), ("OpenStax, College Physics 2e (livro aberto)", "https://openstax.org/details/books/college-physics-2e"),
          ("The Feynman Lectures on Physics (Caltech, leitura gratuita)", "https://www.feynmanlectures.caltech.edu/"), ("NIST, Reference on Constants, Units and Uncertainty", "https://physics.nist.gov/cuu/Constants/"),
          ("BIPM, The International System of Units (SI), 9ª edição", "https://www.bipm.org/en/publications/si-brochure")]),
 dict(k="astronomia", nome="Astronomia", rot="O lugar", h="Astronomia<br><span>para começar</span>",
  lead="Do céu que a gente vê do quintal até o universo inteiro: como o céu se move, como se mede distância, o que a luz conta, como vivem as estrelas e o que a cosmologia sabe (e o que ainda não sabe).",
  cartao="O céu, as distâncias, a luz, o Sistema Solar, as estrelas, as galáxias, a cosmologia e os telescópios.",
  topicos=[
   dict(id="ceu", t="O céu e seus movimentos", folhas=["dia, noite e estações", "fases da Lua", "eclipses"],
    p=["O céu parece girar porque a Terra gira: uma volta a cada 24 horas. As estações do ano não vêm da distância ao Sol, e sim da inclinação do eixo da Terra, de cerca de 23,4 graus: quando o hemisfério sul está inclinado para o Sol, é verão aqui e inverno no norte.",
       "A Lua leva cerca de 29,5 dias para repetir as fases, que são só a parte iluminada que a gente consegue ver daqui. Eclipses acontecem quando Sol, Terra e Lua se alinham; não é todo mês porque a órbita da Lua é inclinada cerca de 5 graus em relação à da Terra."],
    f=[("1 dia sideral ≈ 23 h 56 min", "uma volta da Terra em relação às estrelas"), ("mês das fases ≈ 29,5 dias", "período sinódico da Lua")],
    erro="Explicar o verão dizendo que a Terra está mais perto do Sol. Em janeiro, verão no Brasil, a Terra está de fato no ponto mais próximo, mas é inverno no hemisfério norte na mesma data.", links=[("../../ceu/", "O céu de hoje no Brasil"), ("../../missoes/", "Calendário de eventos do céu")]),
   dict(id="distancias", t="Escalas e distâncias", folhas=["UA, ano-luz, parsec", "paralaxe", "velas-padrão"],
    p=["Quilômetro não dá conta do espaço. Dentro do Sistema Solar usa-se a unidade astronômica (a distância média Terra–Sol); entre as estrelas, o ano-luz (a distância que a luz percorre em um ano) e o parsec.",
       "A distância das estrelas próximas se mede por paralaxe: a estrela parece mudar de posição quando a Terra vai de um lado a outro da órbita, e quanto menor o deslocamento, mais longe ela está. Para mais longe, usam-se velas-padrão, objetos cujo brilho real se conhece, como as estrelas cefeidas e as supernovas do tipo Ia. Cada método calibra o seguinte: é a escada de distâncias."],
    f=[("1 UA = 149.597.870,7 km", "unidade astronômica (IAU 2012)"), ("1 ano-luz ≈ 9,46 trilhões de km", "ano-luz"), ("d (parsec) = 1 / p (segundos de arco)", "paralaxe"), ("1 parsec ≈ 3,26 anos-luz", "parsec")],
    erro="Usar ano-luz como unidade de tempo. É distância.", links=[(FT + "escala/", "O Sistema Solar em escala"), (FT + "viagem/", "Quanto tempo leva para chegar lá"), (FT + "conversor/", "Conversor de unidades"), ("../matematica/#trigonometria", "Trigonometria e ângulos pequenos")]),
   dict(id="luz", t="Luz e espectros", folhas=["espectro e linhas", "temperatura e cor", "brilho e magnitude"],
    p=["Quase tudo o que se sabe do universo chegou em forma de luz. Passando a luz de um astro por um prisma, aparece o espectro, e nele as linhas escuras ou brilhantes que cada elemento químico deixa, como um código de barras. É assim que se sabe do que é feita uma estrela sem nunca ter ido lá.",
       "A cor diz a temperatura: estrelas azuis são mais quentes que as vermelhas. O deslocamento das linhas diz a velocidade (efeito Doppler) e, para galáxias distantes, o quanto o universo se expandiu enquanto a luz viajava: o desvio para o vermelho.",
       "O brilho que a gente vê depende do brilho real e da distância: ele cai com o quadrado da distância."],
    f=[("λ_máx = b/T, com b ≈ 2,898 × 10⁻³ m·K", "lei de Wien: cor e temperatura"), ("L = 4π·R²·σ·T⁴", "luminosidade de uma estrela"), ("F = L/(4π·d²)", "brilho aparente cai com d²"), ("z = Δλ/λ", "desvio para o vermelho")],
    erro="Achar que estrela vermelha é quente e azul é fria, como nas torneiras. No céu é o contrário.", links=[(FT + "corpo-negro/", "Corpo negro: Planck, Wien e Stefan-Boltzmann"), (FT + "redshift/", "Desvio para o vermelho e cosmologia"), ("../fisica/#ondas", "Ondas e luz")]),
   dict(id="sistema-solar", t="O Sistema Solar", folhas=["8 planetas", "rochosos e gigantes", "planetas-anões e cometas"],
    p=["O Sol concentra cerca de 99,8% da massa do Sistema Solar. Em volta dele, quatro planetas rochosos (Mercúrio, Vênus, Terra e Marte), dois gigantes gasosos (Júpiter e Saturno) e dois gigantes de gelo (Urano e Netuno).",
       "Além de Netuno ficam o Cinturão de Kuiper, com planetas-anões como Plutão, e, muito mais longe, a hipotética Nuvem de Oort, de onde viriam os cometas de período longo. Tudo isso se formou há cerca de 4,6 bilhões de anos, da mesma nuvem de gás e poeira."],
    f=[("T² ∝ a³", "quanto mais longe do Sol, mais longo o ano (Kepler)"), ("idade ≈ 4,6 bilhões de anos", "datada pelos meteoritos mais antigos")],
    erro="Imaginar os planetas pertinho uns dos outros, como nos desenhos. Em escala, o Sistema Solar é quase todo vazio.", links=[(FT + "escala/", "O Sistema Solar em escala"), (FT + "idade/", "Sua idade em outros planetas"), (FT + "kepler/", "Órbitas e a lei de Kepler")]),
   dict(id="estrelas", t="Estrelas: nascimento, vida e morte", folhas=["fusão nuclear", "diagrama HR", "anã branca ou buraco negro"],
    p=["Uma estrela é um cabo de guerra entre a gravidade, que aperta, e a pressão da fusão nuclear no centro, que empurra para fora. Ela nasce quando uma nuvem de gás desaba e o centro esquenta o bastante para fundir hidrogênio em hélio.",
       "A massa decide tudo. Estrelas pequenas são frias, vermelhas e vivem dezenas de bilhões de anos ou mais; as muito massivas são quentes, azuis e duram poucos milhões. O diagrama de Hertzsprung-Russell (HR), que põe luminosidade contra temperatura, organiza todas elas.",
       "No fim, estrelas como o Sol incham em gigantes vermelhas e terminam como anãs brancas. As de mais de umas 8 massas solares explodem em supernova e deixam uma estrela de nêutrons ou um buraco negro. Os elementos pesados do nosso corpo foram fabricados nesses processos."],
    f=[("4 ¹H → ⁴He + energia", "fusão do hidrogênio"), ("vida do Sol ≈ 10 bilhões de anos", "ele está mais ou menos na metade")],
    erro="Achar que o Sol vai explodir em supernova. Ele não tem massa para isso.", links=[("../../materias/", "Matérias: como nascem as estrelas, buracos negros"), (FT + "relatividade/", "Relatividade e buracos negros")]),
   dict(id="galaxias", t="Galáxias", folhas=["a Via Láctea", "tipos de galáxia", "matéria escura"],
    p=["O Sol é uma entre pelo menos 100 bilhões de estrelas da Via Láctea, um disco com braços espirais de cerca de 100 mil anos-luz de diâmetro. Estamos a uns 26 mil anos-luz do centro, onde fica o buraco negro Sagitário A*.",
       "Galáxias vêm em espirais, elípticas e irregulares, e se juntam em grupos e aglomerados. As estrelas das bordas giram rápido demais para a massa que se vê: essa e outras medidas indicam uma matéria que não emite luz, a matéria escura. Que ela existe é consenso; do que ela é feita, ninguém sabe ainda."],
    f=[("Via Láctea ≈ 100 mil anos-luz de diâmetro", "disco de estrelas"), ("Andrômeda ≈ 2,5 milhões de anos-luz", "a grande galáxia vizinha")],
    erro="Confundir galáxia com Sistema Solar ou com universo: são três escalas muito diferentes.", links=[("../../fotos/", "Fotos do céu: galáxias"), ("../../glossario/", "Glossário")]),
   dict(id="cosmologia", t="Cosmologia: o universo como um todo", folhas=["expansão e Big Bang", "radiação cósmica de fundo", "energia escura"],
    p=["As galáxias distantes se afastam, e quanto mais longe, mais rápido: é o espaço entre elas que cresce. Voltando o filme, o universo já foi muito mais denso e quente. Esse é o modelo do Big Bang, que não descreve uma explosão num ponto, e sim a expansão do espaço inteiro.",
       "As evidências principais são três: a expansão medida, a radiação cósmica de fundo (a luz mais antiga, de quando o universo tinha cerca de 380 mil anos) e a proporção de hidrogênio e hélio. A idade do universo é de cerca de 13,8 bilhões de anos.",
       "Pelas medidas do satélite Planck, só uns 5% do universo são matéria comum; cerca de 27% são matéria escura e 68% energia escura, a causa da expansão acelerada. O que são essas duas coisas é pergunta em aberto, e o valor exato da taxa de expansão ainda está em debate (a tensão de Hubble)."],
    f=[("v = H₀·d", "lei de Hubble–Lemaître"), ("idade ≈ 13,8 bilhões de anos", "Planck 2018"), ("≈ 5% matéria comum · 27% matéria escura · 68% energia escura", "composição")],
    erro="Perguntar \"onde foi\" o Big Bang. Ele aconteceu em todo lugar: não existe um centro.", links=[(FT + "redshift/", "Desvio para o vermelho e cosmologia"), (FT + "cosmico/", "O calendário cósmico"), ("../../materias/", "Matérias: Big Bang, energia escura, tensão de Hubble")]),
   dict(id="telescopios", t="Telescópios e como observar", folhas=["abertura e resolução", "além da luz visível", "começar a olho nu"],
    p=["Um telescópio é um balde de luz: o que importa é o diâmetro do espelho ou da lente, não o \"aumento\". Mais abertura junta mais luz e separa detalhes menores.",
       "A atmosfera barra boa parte do infravermelho, do ultravioleta e dos raios X, por isso existem telescópios no espaço, como o Hubble e o James Webb. E hoje também se observa sem luz: ondas gravitacionais, neutrinos e raios cósmicos.",
       "Para começar não precisa de equipamento: aprender as constelações a olho nu, depois um binóculo. Lua, Júpiter e Saturno já rendem num telescópio pequeno."],
    f=[("θ ≈ 1,22·λ/D", "menor detalhe que um telescópio separa (em radianos)"), ("luz coletada ∝ D²", "dobrar o diâmetro quadruplica a luz")],
    erro="Escolher telescópio pelo \"aumento de 600 vezes\" da caixa. Sem abertura, aumento só amplia borrão.", links=[("../../ceu/", "O céu de hoje no Brasil"), ("../../fotos/", "Fotos do céu")])],
  fontes=[("OpenStax, Astronomy 2e (livro aberto)", "https://openstax.org/details/books/astronomy-2e"), ("Kepler de Souza Oliveira Filho e Maria de Fátima Saraiva, Astronomia e Astrofísica (UFRGS, em português)", "http://astro.if.ufrgs.br/"),
          ("IAU, Resolução B2 de 2012 (unidade astronômica) e B3 de 2015 (valores nominais)", "https://www.iau.org/administration/resolutions/general_assemblies/"), ("NASA, Planetary Fact Sheets (NSSDCA/GSFC)", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/"),
          ("Planck Collaboration 2020, A&A 641, A6 (parâmetros cosmológicos)", "https://www.aanda.org/articles/aa/full_html/2020/09/aa33910-18/aa33910-18.html"), ("Olimpíada Brasileira de Astronomia e Astronáutica (provas e materiais)", "http://www.oba.org.br/")])]
EST_K = {a["k"]: a for a in EST}
CURTO = {"grandezas": "Grandezas e unidades", "mecanica": "Mecânica", "energia": "Energia", "gravitacao": "Gravitação", "ondas": "Ondas e luz", "termodinamica": "Termodinâmica", "eletromagnetismo": "Eletromagnetismo", "moderna": "Física moderna",
         "potencias": "Potências de dez", "proporcao": "Álgebra e proporção", "funcoes": "Funções e gráficos", "trigonometria": "Trigonometria", "vetores": "Vetores", "logaritmos": "Logaritmos", "calculo": "Cálculo", "incerteza": "Incerteza",
         "ceu": "O céu", "distancias": "Distâncias", "luz": "Luz e espectros", "sistema-solar": "Sistema Solar", "estrelas": "Estrelas", "galaxias": "Galáxias", "cosmologia": "Cosmologia", "telescopios": "Telescópios"}
_sub = lambda s: re.sub(r"_(\w+)", r"<sub>\1</sub>", e(s))
EST_ORD = ["fisica", "astronomia", "matematica"]  # ordem dos cartões e do submenu
if _PR("estudos"):
    og_e = cartao("estudos", "Estudos", "Física, astronomia e matemática do começo, com mapas mentais", FC_IMG + "f29_hudf_hubble.jpg")
    mapa_geral = mapa_mental("Entender\no universo", [
        ("Física", "fisica/", ["movimento e energia", "gravidade e luz", "relatividade e quântica"]),
        ("Astronomia", "astronomia/", ["o céu e as distâncias", "estrelas e galáxias", "cosmologia"]),
        ("Matemática", "matematica/", ["potências de dez", "funções e trigonometria", "cálculo e incerteza"]),
        ("Como estudar", "#como", ["um tópico por vez", "refazer as contas", "explicar em voz alta"])], alt=520, titulo="Mapa mental: como física, astronomia e matemática se ligam")
    _FM_BANNER = ('<a class="fm-banner" href="formulas/"><div><span class="rot">Novo · Formulário</span><h3>As principais fórmulas de <span>matemática e física</span></h3><p>Álgebra, trigonometria, cálculo, estatística, mecânica, gravitação, ondas, termodinâmica, eletromagnetismo, física moderna e as constantes oficiais, numa página só.</p></div><span class="lermais">Abrir o formulário</span></a>')
    cards = "".join('<a class="nv-c" href="%s/"><span class="rot">%s · %d tópicos</span><h3>%s</h3><p>%s</p><span class="lermais">Começar</span></a>' % (k, e(EST_K[k]["rot"]), len(EST_K[k]["topicos"]), e(EST_K[k]["nome"]), e(EST_K[k]["cartao"])) for k in EST_ORD)
    como = ('<section class="secao est-como" id="como"><span class="rot">Como usar</span><h2 class="tit2">Um jeito de <span style="color:var(--rx)">estudar</span></h2><div class="passos">'
            '<div><i>01</i><b>Comece pelo mapa</b><br>Cada área abre com um mapa mental. Olhe o todo antes de entrar nos detalhes: saber onde cada ideia se encaixa ajuda a lembrar depois.</div>'
            '<div><i>02</i><b>Um tópico por vez</b><br>Leia a explicação, copie as fórmulas à mão e confira o \"erro comum\". Se travar na conta, a base costuma estar na página de Matemática.</div>'
            '<div><i>03</i><b>Ponha a mão na massa</b><br>Cada tópico aponta uma ferramenta do site para brincar com os números. Depois tente explicar o assunto em voz alta, sem olhar.</div></div>'
            '<p class="nv-fonte">Estas páginas são um ponto de partida, não um curso completo. No fim de cada uma há livros abertos e gratuitos para continuar. Achou um erro? <a href="../contato/" style="color:var(--rx)">Avise a gente</a>.</p></section>')
    pagina("estudos/", "Estudos · Estrela Negra", "Materiais introdutórios de física, astronomia e matemática, com mapas mentais, explicações curtas, fórmulas e os erros mais comuns.", og_e, "estudos/",
           topo_hero("Estudos", "Aprenda<br><span>do começo</span>", "Física, astronomia e matemática para quem está começando: mapas mentais, explicações curtas, as fórmulas que importam e os erros mais comuns.", "../img/anel_pag.jpg")
           + '<section class="escuro"><div class="w"><div class="secao" style="padding:80px 0"><span class="rot">O mapa geral</span><h2 class="tit">Três áreas, <span>uma história</span></h2><p class="mm-lead">A matemática é a linguagem, a física são as regras e a astronomia é onde essas regras são postas à prova nas maiores escalas que existem.</p>%s</div></div></section>' % mapa_geral
           + '<div class="w"><section class="secao" style="padding-bottom:40px"><span class="rot">Escolha por onde começar</span><h2 class="tit2">As três <span style="color:var(--rx)">trilhas</span></h2><div class="nv-g">%s</div></section>%s</div>' % (cards, _FM_BANNER + como))
    for a in EST:
        og_a = cartao("est_" + a["k"], "Estudos · " + a["nome"], a["nome"] + " do começo, com mapa mental", FC_IMG + "f29_hudf_hubble.jpg")
        mapa = mapa_mental(a["nome"], [(CURTO[t["id"]], "#" + t["id"], t["folhas"]) for t in a["topicos"]], alt=760, titulo="Mapa mental de " + a["nome"])
        idx = "".join('<a href="#%s"><b>%02d</b>%s</a>' % (t["id"], i + 1, e(t["t"])) for i, t in enumerate(a["topicos"]))
        tops = []
        for i, t in enumerate(a["topicos"]):
            fs = "".join('<li><code>%s</code><span>%s</span></li>' % (_sub(f), e(l)) for f, l in t["f"])
            lk = "".join('<a href="%s">%s</a>' % (u, e(n)) for u, n in t["links"])
            tops.append('<article class="est-t" id="%s"><div class="est-n">%02d</div><div class="est-c"><h3>%s</h3>%s<ul class="est-f">%s</ul><p class="est-erro"><b>Erro comum</b>%s</p>%s</div></article>'
                        % (t["id"], i + 1, e(t["t"]), "".join("<p>%s</p>" % e(p) for p in t["p"]), fs, e(t["erro"]), '<div class="est-lk"><span>Pratique e continue</span>%s</div>' % lk if lk else ""))
        outras = "".join('<a class="nv-c" href="../%s/"><span class="rot">%s</span><h3>%s</h3><span class="lermais">Abrir</span></a>' % (k, e(EST_K[k]["rot"]), e(EST_K[k]["nome"])) for k in EST_ORD if k != a["k"])
        fontes = "".join('<li><a href="%s" rel="nofollow">%s</a></li>' % (u, e(n)) for n, u in a["fontes"])
        pagina("estudos/%s/" % a["k"], a["nome"] + " do começo · Estudos · Estrela Negra", a["lead"], og_a, "estudos/%s/" % a["k"],
               topo_hero("Estudos · " + a["rot"], a["h"], a["lead"], "../../img/anel_pag.jpg")
               + '<section class="escuro"><div class="w"><div class="secao" style="padding:80px 0"><span class="rot">Mapa mental</span><h2 class="tit">%s <span>numa página</span></h2>%s</div></div></section>' % (e(a["nome"]), mapa)
               + '<div class="w"><section class="secao est-pg"><nav class="est-idx"><span class="rot">Nesta página</span>%s</nav><div class="est-lista">%s</div></section>'
                 '<section class="secao" style="padding-top:0"><span class="rot">Para ir além</span><h2 class="tit2">Livros e <span style="color:var(--rx)">fontes</span></h2><ol class="fontes" style="margin-top:28px">%s</ol>'
                 '<p class="nv-fonte">Valores numéricos conferidos nas fontes acima. As explicações são introdutórias e simplificam de propósito; os livros indicados trazem o tratamento completo.</p></section>'
                 '<section class="secao" style="padding-top:0"><span class="rot">Outras trilhas</span><div class="nv-g" style="grid-template-columns:repeat(2,minmax(0,1fr))">%s</div></section></div>' % (idx, "".join(tops), fontes, outras), "../../")
exec(open(AQUI + "/formulario.py", encoding="utf-8").read())  # /estudos/formulas/ (02/12/2026)
