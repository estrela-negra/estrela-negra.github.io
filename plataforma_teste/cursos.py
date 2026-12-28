# Plataforma de cursos Estrela Negra · VERSÃO DE TESTE · plano de aulas (04/12/2026)
# Pedido do Bruno: cursos de monitoria e suporte para estudantes de Exatas em geral, do básico ao fim da graduação,
# com texto de cada aula como matéria, indicação de livros e marcação para os vídeos que ele vai gravar com os professores.
# Cada aula: t (título), min (duração prevista do vídeo), p (parágrafos), ex (exemplo resolvido), exr (exercício, resposta), le (leitura).
# Para pôr o vídeo gravado: preencha "video" da aula com o ID (YouTube por enquanto; Panda na versão oficial).

def A(t, mi, p, ex, exr, le, video=""):
    return {"t": t, "min": mi, "p": p, "ex": ex, "exr": exr, "le": le, "video": video}

F = lambda s: '<span class="f">%s</span>' % s

CURSOS = {}

# ======================================================================================= FÍSICA
CURSOS["fisica"] = {
    "nome": "Física para Exatas", "area": "Física", "sigla": "FIS", "prof": "Prof. a definir",
    "desc": "Monitoria de física do básico ao fim da graduação: mecânica, ondas, termodinâmica, eletromagnetismo, física moderna, mecânica analítica, quântica e estatística.",
    "livros": [
        ("Fundamentos de Física (vols. 1 a 4)", "Halliday, Resnick e Walker", "LTC", "O livro-texto padrão da Física I a IV, com muitos exercícios."),
        ("Curso de Física Básica (vols. 1 a 4)", "H. Moysés Nussenzveig", "Blucher", "Mais conceitual e rigoroso; ótimo para entender o porquê."),
        ("Física Moderna", "Paul A. Tipler e Ralph A. Llewellyn", "LTC", "Relatividade, origens da quântica, átomos e núcleos."),
        ("Física Quântica", "Robert Eisberg e Robert Resnick", "Elsevier", "Clássico da transição para a mecânica quântica."),
        ("Mecânica Clássica", "John R. Taylor", "Bookman", "Lagrange e Hamilton com didática excelente."),
        ("Mecânica Quântica", "David J. Griffiths", "Pearson", "O texto de graduação mais usado em quântica."),
        ("Introdução à Física Estatística", "Sílvio R. A. Salinas", "Edusp", "Referência brasileira de física estatística."),
        ("Lições de Física de Feynman", "Richard P. Feynman, Robert Leighton e Matthew Sands", "Bookman", "Para ler junto com tudo e ganhar intuição."),
    ],
    "modulos": [
        {"t": "Fundamentos de física", "nivel": "Pré-universitário", "aulas": [
            A("Medidas, unidades e análise dimensional", 14, [
                "Toda medida é um número com unidade. O Sistema Internacional tem sete unidades de base (metro, quilograma, segundo, ampere, kelvin, mol e candela) e, desde 2019, todas são definidas a partir de constantes da natureza com valor fixo, como a velocidade da luz e a constante de Planck.",
                "A análise dimensional é a ferramenta mais barata da física: os dois lados de uma equação precisam ter as mesmas dimensões. Se a conta dá metros de um lado e segundos do outro, há erro. Ela também ajuda a adivinhar a forma de uma lei antes de deduzi-la.",
                "Nenhum resultado é mais preciso que a medida que o gerou. Por isso a gente carrega algarismos significativos e incertezas, e aprende a propagá-las quando soma, multiplica ou eleva medidas."],
                "O período de um pêndulo pode depender do comprimento L e de g. A única combinação com dimensão de tempo é " + F("√(L/g)") + ". A dedução completa dá " + F("T = 2π√(L/g)") + " para pequenas amplitudes: a análise dimensional acertou tudo menos o 2π.",
                ("Confira que " + F("E = mc²") + " tem dimensão de energia.", "kg·(m/s)² = kg·m²/s² = N·m = J."),
                "Halliday, vol. 1, capítulo de medição; Nussenzveig, vol. 1, introdução."),
            A("Cinemática", 16, [
                "Cinemática descreve o movimento sem perguntar a causa. Posição, velocidade " + F("v = dx/dt") + " e aceleração " + F("a = dv/dt") + " são ligadas por derivadas e integrais: quem domina cálculo resolve cinemática por qualquer caminho.",
                "Com aceleração constante valem " + F("x = x₀ + v₀t + at²/2") + " e " + F("v² = v₀² + 2aΔx") + ". Em duas dimensões, o movimento se separa em componentes independentes: no lançamento oblíquo sem ar, horizontal uniforme e vertical acelerado.",
                "Gráficos contam a história: a inclinação do gráfico x × t é a velocidade, e a área sob o gráfico v × t é o deslocamento."],
                "Lançamento a 20 m/s e 45°, com g = 9,8 m/s²: alcance " + F("R = v₀² sen 2θ / g = 400/9,8 ≈ 40,8 m") + ".",
                ("Uma pedra é solta de 45 m de altura (g = 10 m/s²). Quanto tempo leva até o chão?", "45 = 10t²/2 → t = 3 s."),
                "Halliday, vol. 1, movimento em uma e em duas dimensões."),
            A("Leis de Newton", 18, [
                "Primeira lei: sem força resultante, o corpo mantém a velocidade. Segunda: " + F("F_res = ma") + " (na forma geral, " + F("F = dp/dt") + "). Terceira: forças vêm em pares iguais e opostos, sempre em corpos diferentes.",
                "O passo que mais evita erro é o diagrama de corpo livre: isole o corpo, desenhe todas as forças (peso, normal, atrito, tração), escolha eixos convenientes e só então escreva as equações.",
                "O atrito estático vale até " + F("μₑN") + "; o cinético vale " + F("μ꜀N") + ". Em referenciais acelerados, como um carro na curva, aparecem forças fictícias."],
                "Bloco num plano inclinado sem atrito, θ = 30°: a componente do peso ao longo do plano dá " + F("a = g sen θ = 4,9 m/s²") + ".",
                ("Máquina de Atwood com 3 kg e 2 kg, g = 10 m/s². Qual a aceleração?", "a = (3 − 2)·10 / (3 + 2) = 2 m/s²."),
                "Halliday, vol. 1, força e movimento; Hewitt, Física Conceitual, para a intuição."),
        ]},
        {"t": "Mecânica · Física I", "nivel": "1º ano", "aulas": [
            A("Trabalho e energia", 18, [
                "Trabalho é " + F("W = ∫F·dr") + ". O teorema trabalho-energia diz que o trabalho total sobre um corpo é igual à variação da energia cinética " + F("K = mv²/2") + ".",
                "Forças conservativas têm energia potencial associada, com " + F("F = −dU/dx") + ": gravitacional perto da superfície " + F("mgh") + " e elástica " + F("kx²/2") + ". Sem atrito, " + F("K + U") + " se conserva, e muito problema de dinâmica vira uma linha de álgebra.",
                "Potência é a taxa de trabalho, " + F("P = dW/dt = F·v") + ". É o que separa um motor de 1 cv de um de 100 cv fazendo o mesmo trabalho."],
                "Queda livre de 20 m: " + F("mgh = mv²/2 → v = √(2gh) ≈ 19,8 m/s") + ", sem precisar do tempo de queda.",
                ("Uma mola de k = 200 N/m, comprimida 0,1 m, lança um bloco de 0,5 kg. Qual a velocidade de saída?", "kx²/2 = 1 J = mv²/2 → v = 2 m/s."),
                "Halliday, vol. 1, energia cinética, trabalho e conservação da energia."),
            A("Momento linear e colisões", 16, [
                "Momento linear é " + F("p = mv") + ", e o impulso de uma força é " + F("J = ∫F dt = Δp") + ". Num sistema isolado, o momento total se conserva, não importa o que aconteça lá dentro.",
                "Colisões elásticas conservam a energia cinética; inelásticas perdem parte dela; nas perfeitamente inelásticas os corpos saem grudados. O centro de massa se move como uma partícula sujeita só às forças externas.",
                "Foguetes funcionam por conservação de momento: a equação de Tsiolkovsky " + F("Δv = vₑ ln(m₀/m_f)") + " mostra por que é tão caro chegar à órbita."],
                "Carro de 1 000 kg a 20 m/s bate num carro parado de mesma massa e os dois saem juntos: " + F("v = 10 m/s") + ". Metade da energia cinética vira deformação e calor.",
                ("Bola de 0,15 kg chega a 40 m/s e volta a 40 m/s após 1 ms de contato. Força média?", "Δp = 0,15 × 80 = 12 kg·m/s → F = 12/0,001 = 12 000 N."),
                "Halliday, vol. 1, centro de massa e momento linear."),
            A("Rotação e momento angular", 20, [
                "Rotação tem suas versões de tudo: ângulo θ, velocidade angular ω, aceleração angular α, com " + F("v = ωr") + ". Torque " + F("τ = r × F") + " faz o papel da força e " + F("τ = Iα") + " o da segunda lei, com o momento de inércia " + F("I = Σmr²") + ".",
                "A energia de rotação é " + F("Iω²/2") + ". Rolar sem deslizar impõe " + F("v = ωR") + ", e o teorema dos eixos paralelos " + F("I = I_cm + Md²") + " poupa integrais.",
                "Momento angular " + F("L = r × p") + " se conserva sem torque externo. É a patinadora que encolhe os braços, a estrela de nêutrons que gira centenas de vezes por segundo e a segunda lei de Kepler."],
                "Esfera maciça rolando num plano inclinado: com " + F("I = 2MR²/5") + ", a aceleração fica " + F("a = (5/7) g sen θ") + ", menor que a de um bloco deslizando sem atrito.",
                ("Uma patinadora reduz o momento de inércia à metade. O que acontece com ω e com a energia cinética?", "L se conserva: ω dobra. K = L²/2I também dobra; a energia extra vem do trabalho dos braços."),
                "Halliday, vol. 1, rotação e rolamento; Nussenzveig, vol. 1."),
        ]},
        {"t": "Oscilações, ondas e calor · Física II", "nivel": "1º e 2º ano", "aulas": [
            A("Oscilações", 18, [
                "O movimento harmônico simples obedece " + F("x'' = −ω²x") + ", com solução " + F("x = A cos(ωt + φ)") + ". Massa-mola: " + F("ω = √(k/m)") + ". Pêndulo simples com ângulo pequeno: " + F("ω ≈ √(g/L)") + ".",
                "A energia passa de cinética para potencial e volta, com total " + F("kA²/2") + ". Com amortecimento a amplitude decai; com força externa periódica aparece a ressonância.",
                "O motivo de o MHS estar em todo lugar: perto de qualquer mínimo de energia potencial, a expansão de Taylor de U é uma parábola. Átomos numa rede cristalina, circuitos LC e pontes oscilam da mesma forma."],
                "Massa de 0,5 kg numa mola de 50 N/m: " + F("ω = 10 rad/s") + ", período " + F("T = 2π/ω ≈ 0,63 s") + ".",
                ("Se o comprimento do pêndulo quadruplica, o que acontece com o período?", "T ∝ √L: o período dobra."),
                "Nussenzveig, vol. 2, oscilador harmônico; Halliday, vol. 2."),
            A("Ondas e som", 18, [
                "Uma onda transporta energia sem transportar matéria. Vale " + F("v = λf") + ", e a equação de onda é " + F("∂²y/∂t² = v² ∂²y/∂x²") + ". Numa corda, " + F("v = √(T/μ)") + ".",
                "Ondas se somam (superposição): interferência construtiva e destrutiva, batimentos e ondas estacionárias, com " + F("λₙ = 2L/n") + " numa corda presa nas pontas.",
                "O som é onda longitudinal de pressão, a cerca de 343 m/s no ar a 20 °C. A intensidade em decibéis é " + F("10 log(I/I₀)") + ", e o efeito Doppler muda a frequência percebida quando fonte ou ouvinte se movem."],
                "Corda de violão de 0,65 m com fundamental de 110 Hz: " + F("v = 2Lf = 143 m/s") + ".",
                ("Qual o comprimento de onda do lá de 440 Hz no ar?", "λ = 343/440 ≈ 0,78 m."),
                "Nussenzveig, vol. 2, ondas e som; Halliday, vol. 2."),
            A("Termodinâmica", 20, [
                "Primeira lei: " + F("ΔU = Q − W") + ", com W o trabalho feito pelo sistema. Para o gás ideal, " + F("pV = nRT") + ", e o trabalho num processo é a área sob a curva no diagrama p × V.",
                "Processos típicos: isotérmico, isobárico, isocórico e adiabático (" + F("pV^γ") + " constante). Cada um muda Q, W e ΔU de um jeito, e a maior parte das questões é saber qual deles está acontecendo.",
                "Segunda lei: a entropia de um sistema isolado não diminui. Daí sai o limite de qualquer máquina térmica, o rendimento de Carnot " + F("η = 1 − T_f/T_q") + ", com temperaturas em kelvin."],
                "Máquina de Carnot entre 500 K e 300 K: " + F("η = 1 − 300/500 = 40%") + ". Nenhuma máquina real entre essas temperaturas faz melhor.",
                ("2 mol de gás ideal se expandem isotermicamente a 300 K até dobrar o volume. Qual o trabalho?", "W = nRT ln 2 ≈ 2 × 8,314 × 300 × 0,693 ≈ 3,46 kJ."),
                "Nussenzveig, vol. 2, termodinâmica; Halliday, vol. 2."),
        ]},
        {"t": "Eletromagnetismo · Física III", "nivel": "2º ano", "aulas": [
            A("Campo elétrico e lei de Gauss", 20, [
                "A lei de Coulomb, " + F("F = kq₁q₂/r²") + " com " + F("k ≈ 8,99 × 10⁹ N·m²/C²") + ", define o campo elétrico " + F("E = F/q") + ": o que uma carga de prova sentiria em cada ponto.",
                "Lei de Gauss: " + F("∮E·dA = Q_int/ε₀") + ". Com simetria esférica, cilíndrica ou plana, ela dá o campo em uma linha. O potencial V liga-se ao campo por " + F("E = −∇V") + ", e um capacitor de placas tem " + F("C = ε₀A/d") + ".",
                "Num condutor em equilíbrio o campo interno é zero e a carga fica na superfície. É a gaiola de Faraday que protege quem está dentro do avião atingido por um raio."],
                "Fio infinito com densidade λ: uma superfície gaussiana cilíndrica dá " + F("E · 2πrL = λL/ε₀ → E = λ/(2πε₀r)") + ".",
                ("Qual o campo dentro de uma esfera de raio R com carga Q distribuída uniformemente?", "E = Qr/(4πε₀R³), crescendo linearmente com r."),
                "Halliday, vol. 3, lei de Gauss e potencial; Nussenzveig, vol. 3."),
            A("Circuitos, magnetismo e indução", 18, [
                "Corrente é " + F("I = dq/dt") + "; num resistor ôhmico, " + F("V = RI") + " e a potência dissipada é " + F("P = VI") + ". As leis de Kirchhoff (nós e malhas) resolvem qualquer circuito; no RC, a constante de tempo é " + F("τ = RC") + ".",
                "Carga em movimento sente " + F("F = qv × B") + ", e um fio com corrente sente " + F("F = IL × B") + ". A lei de Ampère " + F("∮B·dl = μ₀I") + " dá o campo de um fio longo, " + F("B = μ₀I/(2πr)") + ".",
                "Lei de Faraday: " + F("ε = −dΦ/dt") + ". Variar o fluxo magnético gera tensão, e o sinal (lei de Lenz) diz que a corrente induzida se opõe à variação. Geradores, transformadores e freios magnéticos vivem disso."],
                "Resistores de 2 Ω e 3 Ω com 10 V: em série, " + F("I = 2 A") + "; em paralelo, " + F("R_eq = 1,2 Ω") + " e " + F("I ≈ 8,3 A") + ".",
                ("Elétron a 10⁶ m/s perpendicular a um campo de 10⁻³ T. Raio da órbita?", "r = mv/(qB) = 9,11×10⁻³¹ × 10⁶ / (1,6×10⁻¹⁹ × 10⁻³) ≈ 5,7 mm."),
                "Halliday, vol. 3, circuitos, campos magnéticos e indução."),
            A("Equações de Maxwell e ótica", 20, [
                "Quatro equações resumem o eletromagnetismo: Gauss para E, Gauss para B (não há monopolo magnético), Faraday e Ampère-Maxwell, que inclui a corrente de deslocamento " + F("ε₀ dΦ_E/dt") + ".",
                "No vácuo elas preveem ondas que viajam a " + F("1/√(μ₀ε₀) = c") + ". A luz é uma onda eletromagnética, e o espectro vai das ondas de rádio aos raios gama.",
                "Ótica: reflexão, refração pela lei de Snell " + F("n₁ sen θ₁ = n₂ sen θ₂") + ", reflexão total, lentes " + F("1/f = 1/p + 1/p'") + ", interferência na fenda dupla " + F("d sen θ = mλ") + " e difração."],
                "Vidro com n = 1,5 para o ar: ângulo crítico " + F("arcsen(1/1,5) ≈ 41,8°") + ". É o princípio da fibra ótica.",
                ("Fenda dupla com d = 0,1 mm, λ = 600 nm e tela a 1 m. Distância entre franjas?", "Δy = λL/d = 6 mm."),
                "Halliday, vol. 4; Nussenzveig, vols. 3 e 4."),
        ]},
        {"t": "Física moderna · Física IV", "nivel": "2º e 3º ano", "aulas": [
            A("Relatividade restrita", 20, [
                "Dois postulados: as leis da física são as mesmas em todos os referenciais inerciais, e a velocidade da luz no vácuo é a mesma para todos eles. O resto é consequência.",
                "Simultaneidade deixa de ser absoluta, relógios em movimento atrasam " + F("Δt = γΔt₀") + " e comprimentos encolhem " + F("L = L₀/γ") + ", com " + F("γ = 1/√(1 − v²/c²)") + ". As transformações de Lorentz organizam tudo, e o intervalo espaço-tempo é o mesmo para qualquer observador.",
                "Energia e momento se ligam por " + F("E² = (pc)² + (mc²)²") + ". Múons criados na alta atmosfera chegam ao solo graças à dilatação do tempo, e o GPS precisa corrigir efeitos relativísticos para funcionar."],
                "A 0,8c: " + F("γ = 1/√(1 − 0,64) = 5/3") + ". Um relógio a bordo marca 3 s enquanto o de fora marca 5 s.",
                ("Qual a energia de repouso de 1 g de matéria?", "E = 10⁻³ × (3×10⁸)² = 9×10¹³ J."),
                "Tipler e Llewellyn, Física Moderna, relatividade; Nussenzveig, vol. 4."),
            A("Origens da física quântica", 20, [
                "Em 1900 Planck explicou o espectro do corpo negro supondo energia trocada em pacotes " + F("E = hf") + ". Em 1905 Einstein explicou o efeito fotoelétrico com fótons: " + F("K_max = hf − φ") + ".",
                "Bohr (1913) quantizou o átomo de hidrogênio, " + F("Eₙ = −13,6 eV/n²") + ", explicando as linhas espectrais. De Broglie propôs que partículas também são ondas, com " + F("λ = h/p") + ", e a difração de elétrons confirmou em 1927.",
                "O princípio da incerteza, " + F("ΔxΔp ≥ ħ/2") + ", não é defeito de instrumento: é propriedade de qualquer onda, e a matéria é onda."],
                "Transição de n = 3 para n = 2 no hidrogênio: " + F("ΔE = 13,6(1/4 − 1/9) ≈ 1,89 eV") + ", " + F("λ = hc/ΔE ≈ 656 nm") + ". É a linha vermelha H-alfa, vista em nebulosas.",
                ("Comprimento de onda de De Broglie de um elétron acelerado por 100 V?", "λ ≈ 1,226/√100 nm ≈ 0,12 nm, da ordem do espaçamento atômico."),
                "Eisberg e Resnick, Física Quântica; Tipler e Llewellyn."),
            A("Átomos, núcleos e partículas", 18, [
                "No átomo quântico cada elétron tem números quânticos n, l, m_l e m_s. O princípio de exclusão de Pauli, que proíbe dois elétrons no mesmo estado, explica a tabela periódica.",
                "No núcleo, prótons e nêutrons se ligam pela força forte. A energia de ligação por núcleon explica por que núcleos pesados liberam energia na fissão e os leves na fusão. Decaimentos α, β e γ seguem a lei exponencial com meia-vida.",
                "O modelo padrão organiza tudo em quarks, léptons e bósons mediadores, completado em 2012 com a detecção do bóson de Higgs no LHC."],
                "Fundir quatro núcleos de hidrogênio em um de hélio libera cerca de 26,7 MeV, uns 0,7% da massa inicial. É a fonte de energia do Sol.",
                ("1 g de iodo-131 (meia-vida de 8 dias). Quanto sobra após 24 dias?", "Três meias-vidas: 1/8 g = 0,125 g."),
                "Tipler e Llewellyn, Física Moderna; Eisberg e Resnick."),
        ]},
        {"t": "Física avançada: analítica, quântica e estatística", "nivel": "3º e 4º ano", "aulas": [
            A("Mecânica analítica: Lagrange e Hamilton", 22, [
                "A lagrangiana é " + F("L = T − V") + ". O princípio de Hamilton diz que a trajetória real torna a ação estacionária, o que leva às equações de Euler-Lagrange " + F("d/dt(∂L/∂q̇) − ∂L/∂q = 0") + ". Coordenadas generalizadas eliminam as forças de vínculo.",
                "A hamiltoniana " + F("H = Σpq̇ − L") + " gera as equações " + F("q̇ = ∂H/∂p") + " e " + F("ṗ = −∂H/∂q") + ", que descrevem o movimento no espaço de fase.",
                "Teorema de Noether: cada simetria contínua dá uma lei de conservação. Invariância no tempo dá energia, na translação dá momento, na rotação dá momento angular. É a ponte para a mecânica quântica e para a física estatística."],
                "Pêndulo: " + F("L = mℓ²θ̇²/2 + mgℓ cos θ") + " leva direto a " + F("θ̈ = −(g/ℓ) sen θ") + ", sem desenhar nenhuma força de tração.",
                ("Escreva L de uma partícula livre no plano em coordenadas polares. O que se conserva?", "L = m(ṙ² + r²θ̇²)/2. θ não aparece, então p_θ = mr²θ̇ (momento angular) se conserva."),
                "Taylor, Mecânica Clássica; Marion e Thornton, Dinâmica Clássica de Partículas e Sistemas."),
            A("Mecânica quântica", 22, [
                "O estado é uma função de onda ψ, e " + F("|ψ|²") + " é densidade de probabilidade. A evolução segue a equação de Schrödinger " + F("iħ ∂ψ/∂t = Ĥψ") + "; os estados estacionários resolvem " + F("Ĥψ = Eψ") + ".",
                "Casos que todo mundo precisa saber: poço infinito, " + F("Eₙ = n²π²ħ²/(2mL²)") + "; oscilador harmônico, " + F("Eₙ = ħω(n + 1/2)") + "; tunelamento através de barreiras.",
                "Observáveis são operadores hermitianos, medidas dão autovalores, e posição e momento não comutam: " + F("[x, p] = iħ") + ". Daí saem o átomo de hidrogênio, o spin e a notação de Dirac."],
                "Elétron num poço infinito de 1 nm: " + F("E₁ = h²/(8mL²) ≈ 0,38 eV") + ". Pontos quânticos usam esse efeito para escolher a cor da luz emitida.",
                ("Qual a razão E₂/E₁ no poço infinito?", "Eₙ ∝ n²: a razão é 4."),
                "Griffiths, Mecânica Quântica; Eisberg e Resnick para revisar a base."),
            A("Física estatística", 20, [
                "A física estatística liga o mundo microscópico ao macroscópico. Boltzmann definiu a entropia como " + F("S = k_B ln Ω") + ", com Ω o número de microestados compatíveis com o estado macroscópico.",
                "Em contato com um reservatório à temperatura T, a probabilidade de um estado de energia E é proporcional a " + F("e^(−E/k_BT)") + ". Tudo sai da função de partição Z. Equipartição: cada termo quadrático na energia contribui com " + F("k_BT/2") + ".",
                "Partículas quânticas idênticas seguem Fermi-Dirac (elétrons em metais, anãs brancas) ou Bose-Einstein (laser, condensado de Bose-Einstein, radiação de corpo negro)."],
                "Sistema de dois níveis, 0 e ε: a fração no nível de cima é " + F("e^(−ε/kT)/(1 + e^(−ε/kT))") + ", que vai de 0 (frio) a 1/2 (muito quente).",
                ("Quanto vale k_BT à temperatura ambiente (300 K), em eV?", "≈ 0,0259 eV, mais ou menos 1/40 eV."),
                "Salinas, Introdução à Física Estatística."),
        ]},
    ],
}

# ======================================================================================= MATEMÁTICA
CURSOS["matematica"] = {
    "nome": "Matemática para Exatas", "area": "Matemática", "sigla": "MAT", "prof": "Prof. a definir",
    "desc": "Monitoria de matemática do pré-cálculo ao fim da graduação: cálculo, álgebra linear, equações diferenciais e métodos matemáticos.",
    "livros": [
        ("Fundamentos de Matemática Elementar", "Gelson Iezzi e outros", "Atual", "Coleção para firmar a base: funções, trigonometria, logaritmos."),
        ("Cálculo (vols. 1 e 2)", "James Stewart", "Cengage", "O livro de cálculo mais adotado nas universidades."),
        ("Um Curso de Cálculo (vols. 1 a 4)", "Hamilton L. Guidorizzi", "LTC", "Brasileiro, com teoria cuidadosa e muitos exercícios."),
        ("Álgebra Linear", "José Luiz Boldrini e outros", "Harbra", "Texto clássico das disciplinas de álgebra linear no Brasil."),
        ("Introduction to Linear Algebra", "Gilbert Strang", "Wellesley-Cambridge", "Em inglês; ótimo para intuição geométrica."),
        ("Equações Diferenciais Elementares e Problemas de Valores de Contorno", "William Boyce e Richard DiPrima", "LTC", "O padrão de EDO e introdução a EDP."),
        ("Física Matemática", "Eugene Butkov", "LTC", "Fourier, EDPs e funções especiais para física e engenharia."),
        ("Variáveis Complexas e Aplicações", "James W. Brown e Ruel V. Churchill", "AMGH", "Funções analíticas, resíduos e aplicações."),
    ],
    "modulos": [
        {"t": "Pré-cálculo", "nivel": "Pré-universitário", "aulas": [
            A("Funções e gráficos", 14, [
                "Uma função associa a cada elemento do domínio exatamente um valor. Quase todo problema de Exatas é uma função escondida: posição em função do tempo, custo em função da quantidade, temperatura em função da altura.",
                "As famílias que mais aparecem são afim, quadrática, exponencial, logarítmica e trigonométricas. Transformações movem os gráficos: " + F("f(x) + k") + " sobe, " + F("f(x − h)") + " vai para a direita, " + F("c·f(x)") + " estica na vertical.",
                "Composição " + F("(f∘g)(x) = f(g(x))") + " e inversa (que desfaz a função e só existe se ela for injetora no domínio usado) são a base da regra da cadeia e das funções trigonométricas inversas."],
                F("f(x) = x² − 4x + 3") + " tem raízes 1 e 3 e vértice em " + F("x = −b/2a = 2") + ", com " + F("f(2) = −1") + ": parábola para cima com mínimo −1.",
                ("Encontre a inversa de f(x) = (2x + 1)/(x − 3).", "f⁻¹(x) = (3x + 1)/(x − 2), definida para x ≠ 2."),
                "Iezzi, Fundamentos de Matemática Elementar, vol. 1."),
            A("Trigonometria", 16, [
                "No círculo de raio 1, o ângulo θ marca o ponto " + F("(cos θ, sen θ)") + ". Daí sai a identidade fundamental " + F("sen²θ + cos²θ = 1") + ".",
                "Em Exatas o ângulo é medido em radianos, o arco dividido pelo raio, com " + F("π rad = 180°") + ". As derivadas de seno e cosseno só ficam simples em radianos.",
                "Fórmulas de soma, " + F("sen(a + b) = sen a cos b + sen b cos a") + " e " + F("cos(a + b) = cos a cos b − sen a sen b") + ", e as de arco duplo aparecem o tempo todo em integrais e em física de ondas."],
                F("cos 75° = cos(45° + 30°) = (√6 − √2)/4 ≈ 0,259") + ".",
                ("Resolva sen 2x = cos x para 0 ≤ x < 2π.", "cos x (2 sen x − 1) = 0 → x = π/6, π/2, 5π/6, 3π/2."),
                "Iezzi, Fundamentos de Matemática Elementar, vol. 3."),
            A("Exponenciais e logaritmos", 15, [
                "A exponencial descreve crescimento proporcional ao que já existe: juros compostos, populações, decaimento radioativo. A base natural " + F("e ≈ 2,718") + " é a única cuja função tem derivada igual a ela mesma.",
                "O logaritmo é a inversa: " + F("logₐ y = x ⇔ aˣ = y") + ". Propriedades: " + F("log(xy) = log x + log y") + ", " + F("log(xⁿ) = n log x") + " e a mudança de base " + F("logₐ x = ln x / ln a") + ".",
                "Logaritmos transformam produtos em somas. Por isso decibéis, pH e magnitudes de estrelas são escalas logarítmicas, e gráficos log-log revelam leis de potência em dados experimentais."],
                "Meia-vida: " + F("N(t) = N₀ (1/2)^(t/T)") + ". Para o carbono-14, T = 5 730 anos; restar 25% leva duas meias-vidas, 11 460 anos.",
                ("Resolva 3e^(2x) = 12.", "e^(2x) = 4 → x = ln 4 / 2 = ln 2 ≈ 0,693."),
                "Iezzi, Fundamentos de Matemática Elementar, vol. 2."),
        ]},
        {"t": "Cálculo I", "nivel": "1º ano", "aulas": [
            A("Limites e continuidade", 18, [
                F("lim f(x) = L") + " quando x → a significa que f(x) fica tão perto de L quanto se queira, desde que x fique perto o suficiente de a, sem precisar ser igual. A definição com ε e δ formaliza esse \"perto o suficiente\".",
                "Ferramentas: propriedades algébricas, fatoração para eliminar 0/0, limites laterais, teorema do confronto e o limite fundamental " + F("lim sen x / x = 1") + " (x em radianos).",
                "f é contínua em a se o limite existe e vale f(a). O teorema do valor intermediário garante que uma função contínua que muda de sinal tem uma raiz no caminho: é a base dos métodos numéricos de bissecção."],
                F("lim (x² − 4)/(x − 2)") + " com x → 2 vale " + F("lim (x + 2) = 4") + ".",
                ("Calcule o limite de (1 − cos x)/x² quando x → 0.", "1/2 (multiplique por 1 + cos x ou use Taylor)."),
                "Guidorizzi, vol. 1; Stewart, vol. 1."),
            A("Derivadas", 20, [
                "A derivada é a taxa de variação instantânea e a inclinação da reta tangente: " + F("f′(x) = lim [f(x + h) − f(x)]/h") + ". Na física, velocidade é a derivada da posição e aceleração, a da velocidade.",
                "Regras: potência " + F("(xⁿ)′ = nxⁿ⁻¹") + ", produto " + F("(fg)′ = f′g + fg′") + ", quociente e cadeia " + F("[f(g(x))]′ = f′(g(x))·g′(x)") + ". Tabela básica: " + F("(sen x)′ = cos x") + ", " + F("(eˣ)′ = eˣ") + ", " + F("(ln x)′ = 1/x") + ".",
                "Aplicações: máximos e mínimos (f′ = 0 e teste da segunda derivada), taxas relacionadas, aproximação linear " + F("f(x) ≈ f(a) + f′(a)(x − a)") + " e a regra de L'Hôpital para formas indeterminadas."],
                "Retângulo de perímetro 20 com área máxima: " + F("A = x(10 − x)") + ", " + F("A′ = 10 − 2x = 0 → x = 5") + ". É o quadrado, com área 25.",
                ("Derive y = e^(x²) sen 3x.", "y′ = e^(x²)(2x sen 3x + 3 cos 3x)."),
                "Stewart, vol. 1; Guidorizzi, vol. 1."),
            A("Integrais", 20, [
                "A integral definida é o limite das somas de Riemann, a área com sinal sob a curva. O Teorema Fundamental do Cálculo diz que, se " + F("F′ = f") + ", então " + F("∫ₐᵇ f(x) dx = F(b) − F(a)") + ": derivar e integrar são operações inversas.",
                "Técnicas: substituição (a regra da cadeia ao contrário), por partes " + F("∫u dv = uv − ∫v du") + ", frações parciais para funções racionais e substituição trigonométrica para raízes como " + F("√(a² − x²)") + ".",
                "Aplicações: áreas, volumes de sólidos de revolução, comprimento de arco, trabalho de uma força variável, centro de massa e valor médio de uma função."],
                F("∫x eˣ dx") + ": com u = x e dv = eˣ dx, fica " + F("x eˣ − eˣ + C") + ".",
                ("Calcule a integral de sen x de 0 a π.", "[−cos x] de 0 a π = 1 + 1 = 2."),
                "Stewart, vol. 1; Guidorizzi, vol. 1."),
        ]},
        {"t": "Cálculo II e III", "nivel": "1º e 2º ano", "aulas": [
            A("Sequências e séries", 18, [
                "Uma série " + F("Σaₙ") + " converge se a sequência das somas parciais tem limite. A geométrica dá " + F("Σrⁿ = 1/(1 − r)") + " para |r| < 1. A harmônica " + F("Σ1/n") + " diverge, mesmo com os termos indo a zero.",
                "Testes de convergência: termo geral, comparação, integral, razão e raiz; para séries alternadas, o critério de Leibniz.",
                "Série de Taylor: " + F("f(x) = Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n!") + ". " + F("eˣ = 1 + x + x²/2! + …") + " e " + F("sen x = x − x³/3! + …") + ". A física vive de truncar Taylor: o pêndulo de ângulo pequeno usa " + F("sen θ ≈ θ") + "."],
                F("Σ(1/3)ⁿ") + " de n = 0 ao infinito vale " + F("1/(1 − 1/3) = 3/2") + ".",
                ("Qual o raio de convergência de Σ xⁿ/n?", "R = 1 (teste da razão)."),
                "Stewart, vol. 2; Guidorizzi, vol. 4."),
            A("Funções de várias variáveis", 20, [
                "Uma função f(x, y) é uma superfície, e suas curvas de nível funcionam como um mapa topográfico. As derivadas parciais variam uma variável por vez, mantendo as outras fixas.",
                "O gradiente " + F("∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)") + " aponta para onde f cresce mais rápido e é perpendicular às curvas de nível. A derivada direcional é " + F("∇f · u") + ".",
                "Extremos: pontos críticos com " + F("∇f = 0") + ", classificados pela hessiana; com vínculo, multiplicadores de Lagrange " + F("∇f = λ∇g") + ". Integrais duplas e triplas mudam para polares, cilíndricas ou esféricas com o jacobiano certo (r, r e r² sen θ)."],
                "Área do disco de raio R em coordenadas polares: " + F("∫₀^2π ∫₀^R r dr dθ = πR²") + ".",
                ("Maximize f = xy com x + y = 10 usando Lagrange.", "y = λ e x = λ → x = y = 5, máximo 25."),
                "Stewart, vol. 2; Guidorizzi, vols. 2 e 3."),
            A("Cálculo vetorial", 20, [
                "Campos vetoriais descrevem velocidade de fluidos, forças e campos elétricos. A integral de linha " + F("∫F·dr") + " mede trabalho ao longo de um caminho; se " + F("F = ∇φ") + " (campo conservativo), ela só depende das pontas.",
                "O divergente " + F("∇·F") + " mede quanto o campo \"brota\" de um ponto; o rotacional " + F("∇×F") + " mede quanto ele gira em volta dele.",
                "Os teoremas de Green, Stokes e Gauss trocam uma integral numa região por outra na fronteira, como " + F("∯F·dA = ∭∇·F dV") + ". São a linguagem das equações de Maxwell e da mecânica dos fluidos."],
                "Para " + F("F = (x, y, z)") + ", o divergente é 3 e o fluxo pela esfera de raio R é " + F("3 × (4/3)πR³ = 4πR³") + ".",
                ("F = (2xy, x²) é conservativo? Se for, ache o potencial.", "Sim: ∂(x²)/∂x = 2x = ∂(2xy)/∂y. φ = x²y."),
                "Stewart, vol. 2."),
        ]},
        {"t": "Álgebra linear", "nivel": "1º e 2º ano", "aulas": [
            A("Matrizes e sistemas lineares", 18, [
                "Um sistema linear se escreve " + F("Ax = b") + ". A eliminação de Gauss leva à forma escalonada, e o número de pivôs (o posto) diz se há solução única, infinitas ou nenhuma.",
                "O determinante é diferente de zero se e somente se A é invertível e o sistema tem solução única para todo b. Geometricamente, é o fator pelo qual A multiplica áreas e volumes.",
                "Multiplicar matrizes é compor transformações, e a ordem importa: em geral " + F("AB ≠ BA") + "."],
                F("x + y = 3") + " e " + F("x − y = 1") + " dão " + F("x = 2, y = 1") + ". O determinante é −2, então a solução é única.",
                ("Para que valores de k o sistema x + ky = 1, kx + y = 1 não tem solução única?", "det = 1 − k² = 0 → k = ±1. Com k = 1 há infinitas soluções; com k = −1, nenhuma."),
                "Boldrini, Álgebra Linear; Strang, Introduction to Linear Algebra."),
            A("Espaços vetoriais e transformações lineares", 18, [
                "Espaço vetorial é qualquer conjunto em que somar e multiplicar por número faz sentido: setas, polinômios, funções, matrizes. Combinações lineares, subespaços e conjuntos geradores são o vocabulário.",
                "Uma base é um conjunto linearmente independente que gera o espaço; a dimensão é o número de vetores da base. As coordenadas de um vetor dependem da base escolhida.",
                "Transformação linear respeita soma e multiplicação por escalar, e em dimensão finita é sempre uma matriz. Vale " + F("dim V = dim núcleo + dim imagem") + ". Produto interno traz ortogonalidade e o processo de Gram-Schmidt."],
                "A derivada nos polinômios de grau até 2, na base {1, x, x²}, tem matriz com linhas (0 1 0), (0 0 2), (0 0 0). O núcleo são as constantes (dimensão 1), a imagem são os polinômios de grau até 1 (dimensão 2): 1 + 2 = 3.",
                ("{(1, 2), (2, 4)} é base do R²?", "Não: (2, 4) = 2·(1, 2), o conjunto é linearmente dependente."),
                "Boldrini, Álgebra Linear; Strang."),
            A("Autovalores e autovetores", 20, [
                F("Av = λv") + ": autovetores são as direções que A só estica (ou inverte), e λ é o fator. Encontram-se resolvendo " + F("det(A − λI) = 0") + ".",
                "Com uma base de autovetores, " + F("A = PDP⁻¹") + " e potências ficam fáceis: " + F("Aⁿ = PDⁿP⁻¹") + ". Matrizes simétricas reais têm autovalores reais e autovetores ortogonais (teorema espectral).",
                "Aparecem nos modos normais de vibração, nos eixos principais de inércia, nos sistemas de EDOs, na mecânica quântica (medidas são autovalores) e em análise de dados (PCA)."],
                F("A = [[2, 1], [1, 2]]") + " tem λ = 3 com v = (1, 1) e λ = 1 com v = (1, −1).",
                ("Quais os autovalores de [[0, 1], [−1, 0]]?", "λ = ±i. É uma rotação de 90°: nenhuma direção real fica parada."),
                "Boldrini; Strang."),
        ]},
        {"t": "Equações diferenciais", "nivel": "2º ano", "aulas": [
            A("EDOs de primeira ordem", 18, [
                "Uma equação diferencial relaciona uma função com suas derivadas; a ordem é a da maior derivada. Com uma condição inicial, o problema costuma ter solução única.",
                "Métodos: separáveis " + F("dy/dx = g(x)h(y)") + "; lineares " + F("y′ + p(x)y = q(x)") + " com fator integrante " + F("μ = e^(∫p dx)") + "; e exatas.",
                "Modelos: decaimento radioativo, resfriamento de Newton " + F("dT/dt = −k(T − T_amb)") + ", circuito RC e crescimento logístico."],
                F("dy/dt = −ky") + " com " + F("y(0) = y₀") + " dá " + F("y = y₀e^(−kt)") + ".",
                ("Resolva y′ + 2y = 4 com y(0) = 0.", "y = 2(1 − e^(−2t))."),
                "Boyce e DiPrima."),
            A("EDOs lineares de segunda ordem", 20, [
                "Para " + F("ay″ + by′ + cy = 0") + ", tente " + F("y = e^(rt)") + ": sai " + F("ar² + br + c = 0") + ". Raízes reais distintas, repetidas ou complexas " + F("α ± iβ") + ", que dão " + F("e^(αt)(C₁ cos βt + C₂ sen βt)") + ".",
                "O oscilador " + F("mx″ + γx′ + kx = F(t)") + " pode ser sub, super ou criticamente amortecido. A solução geral da não homogênea é a da homogênea mais uma particular (coeficientes a determinar ou variação de parâmetros).",
                "Ressonância: forçar perto de " + F("ω₀ = √(k/m)") + " com pouco amortecimento gera amplitudes enormes. O circuito RLC obedece à mesma equação."],
                F("x″ + 4x = 0") + " dá " + F("x = A cos 2t + B sen 2t") + ", com período π.",
                ("Resolva y″ − 3y′ + 2y = 0 com y(0) = 0 e y′(0) = 1.", "r = 1 e 2: y = e^(2t) − e^t."),
                "Boyce e DiPrima."),
            A("Transformada de Laplace e sistemas", 18, [
                F("L{f}(s) = ∫₀^∞ e^(−st) f(t) dt") + " troca derivadas por multiplicação por s: " + F("L{y′} = sY − y(0)") + ". A EDO vira uma equação algébrica.",
                "Laplace brilha com forçamentos descontínuos (degrau de Heaviside) e impulsos (delta de Dirac), comuns em circuitos e controle.",
                "Sistemas " + F("x′ = Ax") + " se resolvem com os autovalores de A. A parte real deles decide a estabilidade, e o retrato de fase mostra o comportamento de todas as soluções de uma vez."],
                F("y′ + y = 0") + " com " + F("y(0) = 1") + ": " + F("sY − 1 + Y = 0 → Y = 1/(s + 1) → y = e^(−t)") + ".",
                ("Quanto vale L{sen at}?", "a/(s² + a²)."),
                "Boyce e DiPrima."),
        ]},
        {"t": "Métodos matemáticos", "nivel": "3º e 4º ano", "aulas": [
            A("Séries e transformada de Fourier", 20, [
                "Toda função periódica razoável é uma soma de senos e cossenos: " + F("f(x) = a₀/2 + Σ(aₙ cos nx + bₙ sen nx)") + ". Os coeficientes saem de integrais, graças à ortogonalidade.",
                "A transformada de Fourier dá o espectro de frequências de um sinal não periódico. Quanto mais concentrado no tempo, mais espalhado na frequência: é o princípio da incerteza em versão matemática.",
                "Aplicações: processamento de sinais e imagens, difração em ótica, posição e momento em mecânica quântica e solução de equações diferenciais parciais."],
                "Onda quadrada: " + F("(4/π)(sen x + sen 3x/3 + sen 5x/5 + …)") + ". Perto dos saltos a soma passa do ponto em cerca de 9%: é o fenômeno de Gibbs.",
                ("Calcule os coeficientes de Fourier de f(x) = x em (−π, π).", "aₙ = 0 (função ímpar) e bₙ = 2(−1)ⁿ⁺¹/n."),
                "Butkov, Física Matemática."),
            A("Equações diferenciais parciais", 20, [
                "Três equações clássicas: do calor " + F("u_t = αu_xx") + " (difusão), da onda " + F("u_tt = c²u_xx") + " e de Laplace " + F("∇²u = 0") + " (equilíbrio e potenciais).",
                "Separação de variáveis, " + F("u = X(x)T(t)") + ", com as condições de contorno, transforma a EDP em problemas de autovalores, e a solução vira uma série de Fourier.",
                "Em coordenadas esféricas e cilíndricas aparecem funções especiais: polinômios de Legendre, funções de Bessel e harmônicos esféricos, que descrevem do átomo de hidrogênio às membranas de tambor."],
                "Barra de comprimento L com pontas a 0 °C: " + F("u = Σbₙ e^(−α(nπ/L)²t) sen(nπx/L)") + ". Os modos mais altos somem mais rápido, e o perfil fica suave.",
                ("Quais os modos normais de uma corda presa nas pontas?", "sen(nπx/L), com frequências fₙ = nc/(2L)."),
                "Butkov; Boyce e DiPrima, capítulos de EDP."),
            A("Variáveis complexas", 20, [
                F("z = x + iy = re^(iθ)") + ", com a fórmula de Euler " + F("e^(iθ) = cos θ + i sen θ") + ". Uma função é analítica quando satisfaz as equações de Cauchy-Riemann, " + F("u_x = v_y") + " e " + F("u_y = −v_x") + ".",
                "Teorema de Cauchy: a integral de uma função analítica numa curva fechada é zero. O teorema dos resíduos generaliza: " + F("∮f dz = 2πi Σ resíduos") + ".",
                "Resíduos calculam integrais reais difíceis e aparecem em funções de Green, teoria de controle, escoamento de fluidos e eletrostática no plano."],
                F("∫ dx/(1 + x²)") + " na reta toda: o resíduo em z = i é 1/(2i), e a integral vale " + F("2πi · 1/(2i) = π") + ".",
                ("Mostre que e^(iπ) + 1 = 0.", "Pela fórmula de Euler, e^(iπ) = cos π + i sen π = −1."),
                "Brown e Churchill, Variáveis Complexas e Aplicações."),
        ]},
    ],
}

# ======================================================================================= ASTRONOMIA (chave "observacao" mantida por causa das regras do Firestore)
CURSOS["observacao"] = {
    "nome": "Astronomia e Astrofísica", "area": "Astronomia", "sigla": "AST", "prof": "Prof. a definir",
    "desc": "Para quem faz Exatas: astronomia de posição, mecânica celeste, radiação, estrelas, galáxias e cosmologia, com as contas de verdade.",
    "livros": [
        ("Astronomia e Astrofísica", "Kepler de Souza Oliveira Filho e Maria de Fátima Saraiva", "Livraria da Física", "A referência em português; também disponível no site do Departamento de Astronomia da UFRGS."),
        ("Astronomia: uma visão geral do universo", "Amâncio Friaça, Elisabete Dal Pino, Laerte Sodré Jr. e Vera Jatenco-Pereira (orgs.)", "Edusp", "Panorama escrito por pesquisadores do IAG-USP."),
        ("An Introduction to Modern Astrophysics", "Bradley Carroll e Dale Ostlie", "Cambridge", "Em inglês; o livro-texto de astrofísica da graduação."),
        ("Introduction to Cosmology", "Barbara Ryden", "Cambridge", "Em inglês; cosmologia com a matemática no nível certo."),
    ],
    "modulos": [
        {"t": "Astronomia de posição", "nivel": "Básico", "aulas": [
            A("Esfera celeste e coordenadas", 16, [
                "Para localizar um astro, imaginamos o céu como uma esfera em volta da Terra. Nas coordenadas horizontais (altura e azimute) a posição depende de onde e quando se observa; nas equatoriais (ascensão reta e declinação) ela é praticamente fixa.",
                "A Terra gira 360° em cerca de 23 h 56 min (o dia sideral), então o céu parece girar 15° por hora. Por isso as estrelas nascem uns 4 minutos mais cedo a cada noite.",
                "A altura do polo celeste acima do horizonte é igual à latitude do observador. No hemisfério sul, o polo sul celeste pode ser encontrado prolongando o braço maior do Cruzeiro do Sul."],
                "Em São Paulo, latitude ≈ −23,5°, o polo sul celeste fica a 23,5° de altura, na direção sul.",
                ("Uma estrela de declinação −60° é circumpolar (nunca se põe) em São Paulo?", "Não: seria preciso δ < −(90° − 23,5°) = −66,5°."),
                "Kepler e Saraiva, Astronomia e Astrofísica, sistemas de coordenadas."),
            A("Tempo, estações e calendário", 14, [
                "O dia solar (24 h) é mais longo que o sideral porque, enquanto gira, a Terra avança na órbita e precisa girar um pouco mais para o Sol voltar à mesma posição.",
                "As estações vêm da inclinação de 23,4° do eixo da Terra, não da distância ao Sol: a Terra passa mais perto do Sol no começo de janeiro, que é verão no hemisfério sul e inverno no norte.",
                "O ano trópico tem cerca de 365,2422 dias. O calendário gregoriano compensa com anos bissextos, pulando três deles a cada 400 anos."],
                "No solstício de dezembro, o Sol do meio-dia fica no zênite no Trópico de Capricórnio (latitude −23,4°).",
                ("Qual a altura máxima do Sol no solstício de junho para quem está a −23,5° de latitude?", "90° − 23,5° − 23,4° ≈ 43°."),
                "Kepler e Saraiva, movimento anual do Sol e estações."),
            A("Lua, eclipses e marés", 16, [
                "A Lua leva 27,3 dias para dar uma volta em relação às estrelas (mês sideral), mas 29,5 dias entre duas luas iguais (mês sinódico), porque a Terra também se move em volta do Sol.",
                "Eclipses solares acontecem na lua nova e lunares na lua cheia, mas não todo mês: a órbita da Lua é inclinada cerca de 5° em relação à da Terra.",
                "Maré é efeito diferencial: a gravidade da Lua puxa mais o lado da Terra mais próximo que o centro, e mais o centro que o lado oposto. O efeito cai com " + F("M/d³") + ", e por isso a Lua ganha do Sol."],
                "Razão entre as marés da Lua e do Sol: " + F("(M_L/M_S)(d_S/d_L)³ ≈ 2,2") + ".",
                ("Por que há duas marés altas por dia, e não uma?", "A Terra é esticada nos dois lados: o voltado para a Lua e o oposto."),
                "Kepler e Saraiva, fases da Lua, eclipses e marés."),
        ]},
        {"t": "Mecânica celeste", "nivel": "Intermediário", "aulas": [
            A("Leis de Kepler e gravitação", 18, [
                "Kepler descobriu nos dados de Tycho Brahe que as órbitas são elipses com o Sol num foco, que a linha Sol-planeta varre áreas iguais em tempos iguais e que o quadrado do período cresce com o cubo do semieixo.",
                "Newton mostrou que as três leis saem da gravitação. A terceira lei completa é " + F("T² = 4π²a³ / [G(M + m)]") + ". Com T em anos e a em unidades astronômicas, para o Sistema Solar, fica " + F("T² = a³") + ".",
                "A segunda lei é conservação de momento angular: o planeta corre mais perto do Sol e anda devagar longe dele."],
                "Marte tem a = 1,52 UA: " + F("T = 1,52^1,5 ≈ 1,88 anos") + ".",
                ("Estime a massa do Sol a partir da órbita da Terra.", "M = 4π²a³/(GT²) com a = 1,5×10¹¹ m e T = 3,16×10⁷ s ≈ 2×10³⁰ kg."),
                "Kepler e Saraiva, leis de Kepler e gravitação; Carroll e Ostlie, capítulo de mecânica celeste."),
            A("Órbitas, energia e manobras", 18, [
                "A energia de uma órbita depende só do semieixo: " + F("E = −GMm/(2a)") + ". Daí sai a equação vis-viva " + F("v² = GM(2/r − 1/a)") + ", que dá a velocidade em qualquer ponto.",
                "A velocidade de escape é " + F("√(2GM/r)") + ", cerca de 11,2 km/s na superfície da Terra, √2 vezes a velocidade de órbita circular rasante (7,9 km/s).",
                "Para ir de uma órbita circular a outra, a transferência de Hohmann usa dois impulsos e uma meia elipse. É o caminho mais econômico em combustível, e por isso as janelas para Marte se repetem a cada 26 meses."],
                "Estação Espacial a 400 km de altitude (r ≈ 6 771 km): " + F("v = √(GM/r) ≈ 7,7 km/s") + ", uma volta a cada 92 minutos.",
                ("Qual a velocidade de escape da Lua (GM = 4,9×10¹² m³/s², R = 1 737 km)?", "√(2 × 4,9×10¹² / 1,737×10⁶) ≈ 2,4 km/s."),
                "Carroll e Ostlie, mecânica celeste; Taylor, Mecânica Clássica, forças centrais."),
            A("Exoplanetas e como encontrá-los", 16, [
                "Já são mais de 5 mil exoplanetas confirmados. A maioria nunca foi vista diretamente: aparece pelo efeito que causa na estrela.",
                "No método de trânsito, o planeta passa na frente da estrela e o brilho cai " + F("(R_p/R_*)²") + ". Na velocidade radial, o planeta faz a estrela balançar, e o efeito Doppler denuncia o movimento.",
                "Há ainda o imageamento direto, a microlente gravitacional e a astrometria. Cada método favorece um tipo de planeta, e comparar resultados exige cuidado com esse viés de seleção."],
                "Júpiter passando na frente do Sol: " + F("(0,10)² ≈ 1%") + " de queda no brilho.",
                ("E a Terra passando na frente do Sol?", "(6 371/695 700)² ≈ 8,4×10⁻⁵, cerca de 84 partes por milhão."),
                "Carroll e Ostlie, sistemas planetários extrassolares."),
        ]},
        {"t": "Radiação e estrelas", "nivel": "Intermediário", "aulas": [
            A("Radiação e espectros", 18, [
                "Quase tudo o que sabemos das estrelas vem da luz. Um corpo negro a temperatura T tem pico em " + F("λ_max = 2,898×10⁻³ m·K / T") + " (lei de Wien) e emite por área " + F("σT⁴") + ", então uma estrela tem luminosidade " + F("L = 4πR²σT⁴") + ".",
                "As leis de Kirchhoff explicam os três tipos de espectro: contínuo (corpo denso e quente), de emissão (gás quente e rarefeito) e de absorção (gás mais frio na frente de uma fonte quente). As linhas identificam elementos.",
                "O deslocamento Doppler das linhas mede velocidades na linha de visada, de estrelas binárias a galáxias inteiras."],
                "Sol com 5 772 K: " + F("λ_max ≈ 2,898×10⁻³ / 5 772 ≈ 502 nm") + ", no verde-azulado; vemos branco porque ele emite em todo o visível.",
                ("Uma estrela com o dobro do raio do Sol e a mesma temperatura tem que luminosidade?", "L ∝ R²: quatro vezes a do Sol."),
                "Kepler e Saraiva, radiação; Carroll e Ostlie, espectros estelares."),
            A("Estrutura e evolução das estrelas", 20, [
                "Uma estrela é um equilíbrio: a pressão do gás quente segura o peso das camadas de cima, " + F("dP/dr = −Gm(r)ρ/r²") + ". A energia vem da fusão nuclear no núcleo, pela cadeia próton-próton ou pelo ciclo CNO.",
                "O diagrama de Hertzsprung-Russell, luminosidade × temperatura, organiza as estrelas. A sequência principal é onde elas passam a maior parte da vida fundindo hidrogênio.",
                "O tempo na sequência principal cai muito com a massa, aproximadamente " + F("t ∝ M^(−2,5)") + ". O Sol tem uns 10 bilhões de anos de sequência principal e já usou cerca de 4,6 bilhões."],
                "Estrela de 10 massas solares: " + F("t ≈ 10¹⁰ × 10^(−2,5) ≈ 3×10⁷ anos") + ", poucas dezenas de milhões de anos.",
                ("Uma estrela com magnitude absoluta 0 aparece com magnitude 10. A que distância está?", "m − M = 5 log(d/10 pc) → 10 = 5 log(d/10) → d = 1 000 pc."),
                "Carroll e Ostlie, interiores e evolução estelar; Kepler e Saraiva."),
            A("Anãs brancas, estrelas de nêutrons e buracos negros", 18, [
                "Estrelas como o Sol terminam como anãs brancas: cerca de uma massa solar do tamanho da Terra, sustentadas pela pressão de degenerescência dos elétrons, até o limite de Chandrasekhar, perto de 1,4 massa solar.",
                "Estrelas de mais de cerca de 8 massas solares explodem como supernovas. O núcleo vira estrela de nêutrons, com umas duas massas solares em cerca de 20 km, ou um buraco negro.",
                "O horizonte de eventos de um buraco negro sem rotação tem o raio de Schwarzschild " + F("R_s = 2GM/c²") + ". Desde 2015 detectamos ondas gravitacionais da fusão desses objetos."],
                "Para o Sol, " + F("R_s = 2GM/c² ≈ 3 km") + ".",
                ("Qual seria o raio de Schwarzschild da Terra?", "2 × 3,986×10¹⁴ / (3×10⁸)² ≈ 9 mm."),
                "Carroll e Ostlie, objetos compactos; Kepler e Saraiva."),
        ]},
        {"t": "Galáxias e cosmologia", "nivel": "Avançado", "aulas": [
            A("A Via Láctea e as galáxias", 18, [
                "A Via Láctea é uma espiral barrada com disco de cerca de 100 mil anos-luz. O Sol fica a uns 26 mil anos-luz do centro, onde há um buraco negro de cerca de 4 milhões de massas solares, Sagitário A*.",
                "As curvas de rotação das galáxias continuam planas longe do centro, onde quase não há estrelas. Pela gravitação, isso exige muito mais massa do que se vê: é a principal evidência da matéria escura.",
                "Hubble classificou as galáxias em elípticas, espirais e irregulares, e em 1924 mostrou, com estrelas Cefeidas, que Andrômeda está muito além da Via Láctea."],
                "Massa dentro da órbita do Sol, com v ≈ 230 km/s e R ≈ 8 kpc: " + F("M = v²R/G ≈ 2×10⁴¹ kg") + ", cerca de 10¹¹ massas solares.",
                ("Se a curva de rotação é plana (v constante), como a massa interna cresce com o raio?", "M(R) = v²R/G cresce linearmente com R."),
                "Carroll e Ostlie, a Via Láctea e a natureza das galáxias."),
            A("A expansão do universo", 18, [
                "Henrietta Leavitt descobriu que o período das Cefeidas revela sua luminosidade, o que permitiu medir distâncias a outras galáxias. Lemaître (1927) e Hubble (1929) mostraram que quanto mais longe a galáxia, mais rápido ela se afasta: " + F("v = H₀d") + ".",
                "O desvio para o vermelho z mede quanto o universo se expandiu desde que a luz saiu. Não é uma explosão num espaço vazio: é o próprio espaço se expandindo.",
                "H₀ vale entre cerca de 67 e 73 km/s/Mpc, conforme o método. Essa diferença, a tensão de Hubble, é um dos grandes debates atuais da cosmologia."],
                "Galáxia a 100 Mpc, com H₀ = 70 km/s/Mpc: " + F("v ≈ 7 000 km/s") + ".",
                ("Quanto vale 1/H₀ em anos, para H₀ = 70 km/s/Mpc?", "1 Mpc = 3,086×10¹⁹ km → 1/H₀ ≈ 4,4×10¹⁷ s ≈ 14 bilhões de anos."),
                "Ryden, Introduction to Cosmology; Kepler e Saraiva, cosmologia."),
            A("Big Bang e radiação cósmica de fundo", 20, [
                "As equações de Friedmann, da relatividade geral, descrevem como a expansão depende do conteúdo do universo. As medidas indicam cerca de 5% de matéria comum, 27% de matéria escura e 68% de energia escura, e uma idade de 13,8 bilhões de anos.",
                "Cerca de 380 mil anos após o início, o universo esfriou o bastante para formar átomos neutros e ficou transparente. Essa luz chega hoje como radiação de micro-ondas a 2,725 K, descoberta por Penzias e Wilson em 1965.",
                "Nos primeiros minutos se formaram os núcleos leves: cerca de 75% de hidrogênio e 25% de hélio em massa, exatamente o que se observa nas estrelas mais velhas e nas nuvens de gás mais primitivas."],
                "Pela lei de Wien, a radiação de fundo tem pico em " + F("2,898×10⁻³ / 2,725 ≈ 1,06 mm") + ": micro-ondas.",
                ("Qual era a temperatura da radiação de fundo em z = 1 100?", "T = 2,725(1 + z) ≈ 3 000 K."),
                "Ryden, Introduction to Cosmology; Friaça e outros, Astronomia: uma visão geral do universo."),
        ]},
    ],
}

# ======================================================================================= 08/12: disciplinas novas e livros
# Pedido: cursos completos (8 aulas por disciplina), referências por aula e bibliografia integrada; trilha de Engenharia e do médio.
# O texto das aulas fica em conteudo/<slug>.json; aqui só a posição da disciplina no curso. Sem arquivo de conteúdo, a disciplina não aparece.
def _ins(c, antes_de, t, nivel):
    ms = CURSOS[c]["modulos"]; i = [m["t"] for m in ms].index(antes_de) if antes_de else len(ms)
    ms.insert(i, {"t": t, "nivel": nivel, "aulas": []})
_ins("matematica", "Cálculo I", "Geometria plana e espacial", "Ensino médio")
_ins("matematica", "Cálculo I", "Combinatória, probabilidade e sequências", "Ensino médio")
_ins("matematica", "Métodos matemáticos", "Probabilidade e estatística", "2º ano")
_ins("matematica", "Métodos matemáticos", "Cálculo numérico", "2º ano")
_ins("fisica", "Física moderna · Física IV", "Óptica", "Médio ao 2º ano")
_ins("fisica", "Física moderna · Física IV", "Física experimental", "1º e 2º ano")
CURSOS["fisica"]["livros"] += [
    ("Óptica", "Eugene Hecht", "Fundação Calouste Gulbenkian / Pearson", "Referência de óptica geométrica e ondulatória, com ótimas figuras."),
    ("Fundamentos da Teoria de Erros", "José Henrique Vuolo", "Blucher", "Incertezas, propagação e ajuste: a base dos laboratórios."),
    ("An Introduction to Error Analysis", "John R. Taylor", "University Science Books", "O guia mais claro de análise de erros para laboratório."),
    ("Tratamento Estatístico de Dados em Física Experimental", "Otaviano Helene e Vito Vanin", "Blucher", "Clássico brasileiro de tratamento de dados."),
]
CURSOS["matematica"]["livros"] += [
    ("A Matemática do Ensino Médio (vols. 1 a 3)", "Elon Lages Lima, Paulo Cezar Carvalho, Eduardo Wagner e Augusto Morgado", "SBM", "Matemática do médio com rigor e boas ideias."),
    ("Fundamentos de Matemática Elementar: geometria plana e espacial (vols. 9 e 10)", "Osvaldo Dolce e José Nicolau Pompeo", "Atual", "Geometria com teoria completa e muitos exercícios."),
    ("Estatística Aplicada e Probabilidade para Engenheiros", "Douglas C. Montgomery e George C. Runger", "LTC", "O texto de probabilidade e estatística das engenharias."),
    ("Estatística Básica", "Wilton O. Bussab e Pedro A. Morettin", "Saraiva", "Referência brasileira de estatística."),
    ("Cálculo Numérico: aspectos teóricos e computacionais", "Márcia A. G. Ruggiero e Vera L. R. Lopes", "Pearson", "O livro de cálculo numérico mais usado no Brasil."),
    ("Análise Numérica", "Richard L. Burden e J. Douglas Faires", "Cengage", "Métodos numéricos com algoritmos e análise de erro."),
]
# 08/12 (noite): mais disciplinas (Engenharia e Astronomia avançada)
_ins("fisica", "Física moderna · Física IV", "Circuitos elétricos", "2º e 3º ano")
_ins("fisica", "Física moderna · Física IV", "Termodinâmica", "2º ano")
_ins("fisica", "Física moderna · Física IV", "Mecânica dos fluidos", "3º ano")
_ins("observacao", None, "Relatividade geral e ondas gravitacionais", "Avançado")
CURSOS["fisica"]["livros"] += [
    ("Fundamentos de Circuitos Elétricos", "Charles K. Alexander e Matthew N. O. Sadiku", "AMGH", "O livro de circuitos das engenharias, com muitos exemplos."),
    ("Termodinâmica", "Yunus A. Çengel e Michael A. Boles", "AMGH", "Termodinâmica para engenharia, com tabelas e ciclos."),
    ("Introdução à Mecânica dos Fluidos", "Robert W. Fox, Alan T. McDonald e Philip J. Pritchard", "LTC", "Mecânica dos fluidos clássica das engenharias."),
]
CURSOS["observacao"]["livros"] += [
    ("Gravity: an introduction to Einstein's general relativity", "James B. Hartle", "Addison-Wesley", "Relatividade geral com a física primeiro e a matemática na medida."),
    ("A First Course in General Relativity", "Bernard Schutz", "Cambridge", "Introdução clássica, de tensores a ondas gravitacionais."),
]

# ======================================================================================= 17/12 (V16): Escola e Faculdade
# Pedido: "deixe claro que tem sessão pra quem está no Ensino Médio e fundamental e outra pra quem está na faculdade… aulas do básico
# do fundamental até o final do Ensino Médio… exercícios fáceis de achar, em blocos (Multiplicação, Frações, Funções)… Matemática e
# Física são as principais; Astronomia é uma segmentação extra."
# As disciplinas novas entram NO FIM de cada curso (endereços /aula/<curso>/<n>/ das antigas não mudam); a ordem de exibição vem de
# "ord". Cada aula nova tem "id" fixo (101 em diante) e "tema" no JSON (o bloco de exercícios).
_ESCOLA = [  # (curso, título, série) na ordem de exibição
    ("matematica", "Números naturais e as quatro operações", "6º ano"),
    ("matematica", "Múltiplos, divisores e números primos", "6º ano"),
    ("matematica", "Frações e números decimais", "6º e 7º ano"),
    ("matematica", "Números inteiros, razão e proporção", "7º ano"),
    ("matematica", "Álgebra: expressões e equações", "7º e 8º ano"),
    ("matematica", "Geometria do Ensino Fundamental", "6º ao 9º ano"),
    ("matematica", "Potências, raízes e equação do 2º grau", "8º e 9º ano"),
    ("matematica", "Funções", "1ª série"),
    ("matematica", "Exponencial e logaritmo", "1ª série"),
    ("matematica", "Trigonometria", "1ª e 2ª série"),
    ("matematica", "Matrizes, determinantes e sistemas lineares", "2ª série"),
    ("matematica", "Geometria analítica", "3ª série"),
    ("matematica", "Números complexos e polinômios", "3ª série"),
    ("fisica", "Ciências: primeiros passos na física", "8º e 9º ano"),
    ("fisica", "Cinemática", "1ª série"),
    ("fisica", "Dinâmica: as leis de Newton", "1ª série"),
    ("fisica", "Energia e quantidade de movimento", "1ª série"),
    ("fisica", "Estática e hidrostática", "1ª série"),
    ("fisica", "Termologia", "2ª série"),
    ("fisica", "Óptica e ondas", "2ª série"),
    ("fisica", "Eletricidade e magnetismo", "3ª série"),
    ("fisica", "Física moderna no Ensino Médio", "3ª série"),
]
for _c, _t, _s in _ESCOLA: _ins(_c, None, _t, _s)
# 28/12 (V80): 18 aulas novas do Fundamental, em três disciplinas no fim de cada curso (os endereços antigos não mudam)
for _c, _t, _s in [("matematica", "Medidas, figuras e espaço", "6º ao 9º ano"), ("matematica", "Dados, gráficos e chance", "6º ao 9º ano"), ("fisica", "Terra, céu e máquinas", "6º ao 9º ano")]: _ins(_c, None, _t, _s)
for _m in CURSOS["matematica"]["modulos"]:
    if _m["t"] == "Geometria plana e espacial": _m["nivel"] = "2ª série"
    if _m["t"] == "Combinatória, probabilidade e sequências": _m["nivel"] = "2ª e 3ª série"
    if _m["t"] == "Pré-cálculo": _m["nivel"] = "Ponte para a faculdade"
for _m in CURSOS["fisica"]["modulos"]:
    if _m["t"] == "Fundamentos de física": _m["nivel"] = "Revisão do Médio"
# etapa e segmento de cada disciplina + ordem de exibição (o que não está listado é Faculdade, na ordem do curso)
_ORDEM_ESCOLA = {
    "matematica": [t for c, t, s in _ESCOLA if c == "matematica" and s.endswith("ano")] + ["Funções", "Exponencial e logaritmo", "Trigonometria", "Geometria plana e espacial",
                   "Matrizes, determinantes e sistemas lineares", "Combinatória, probabilidade e sequências", "Geometria analítica", "Números complexos e polinômios"],
    "fisica": ["Terra, céu e máquinas", "Ciências: primeiros passos na física", "Cinemática", "Dinâmica: as leis de Newton", "Energia e quantidade de movimento", "Estática e hidrostática",
               "Termologia", "Óptica e ondas", "Eletricidade e magnetismo", "Física moderna no Ensino Médio", "Fundamentos de física"],
    "observacao": [],
}
_i = _ORDEM_ESCOLA["matematica"].index("Geometria do Ensino Fundamental") + 1; _ORDEM_ESCOLA["matematica"][_i:_i] = ["Medidas, figuras e espaço", "Dados, gráficos e chance"]
for _c, _x in CURSOS.items():
    _oe, _k = _ORDEM_ESCOLA[_c], 0
    for _m in _x["modulos"]:
        if _c == "observacao": _m["etapa"], _m["seg"] = "astronomia", "Astronomia"
        elif _m["t"] in _oe: _m["etapa"], _m["seg"] = "escola", ("Fundamental" if _m["nivel"].endswith("ano") else "Médio")
        else: _m["etapa"], _m["seg"] = "faculdade", "Graduação"
    _fac = [m for m in _x["modulos"] if m["etapa"] != "escola"]
    for _m in _x["modulos"]: _m["ord"] = _oe.index(_m["t"]) if _m["t"] in _oe else 100 + _fac.index(_m)
# blocos de exercícios das disciplinas da Escola que já existiam (as novas trazem "tema" no JSON)
TEMAS = {
    "Ângulos, triângulos, Tales e Pitágoras": "Triângulos", "Semelhança e trigonometria no triângulo retângulo": "Trigonometria",
    "Polígonos, áreas e circunferência": "Áreas e perímetros", "Prismas e cilindros": "Geometria espacial", "Pirâmides e cones": "Geometria espacial",
    "Esfera e sólidos inscritos": "Geometria espacial", "Geometria analítica: ponto, reta e distâncias": "Geometria analítica",
    "Circunferência e cônicas: elipse, hipérbole e parábola": "Cônicas",
    "Progressões aritméticas e geométricas": "Progressões", "Princípio fundamental da contagem e permutações": "Análise combinatória",
    "Arranjos, combinações e binômio de Newton": "Análise combinatória", "Probabilidade": "Probabilidade",
    "Estatística básica: médias, mediana, moda, desvio padrão e gráficos": "Estatística", "Matemática financeira: porcentagem, juros simples e compostos": "Porcentagem",
    "Indução matemática, somatórios e recorrências": "Progressões", "Probabilidade condicional, teorema de Bayes e distribuição binomial": "Probabilidade",
    "Medidas, unidades e análise dimensional": "Grandezas e unidades", "Vetores": "Vetores", "Cinemática": "Cinemática", "Leis de Newton": "Leis de Newton",
    "Trabalho e energia": "Trabalho e energia", "Hidrostática: pressão, Stevin, Pascal e Arquimedes": "Hidrostática",
    "Termologia e calorimetria: escalas, calor e dilatação": "Calorimetria", "Eletricidade básica: carga, corrente, lei de Ohm e circuitos": "Eletrodinâmica",
}
