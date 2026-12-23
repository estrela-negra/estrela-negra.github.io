/* Astra Academy · Jornada (22/12, V48): mapa da galáxia, planetas por área, continentes = disciplinas; cada fase se vence lendo as aulas e fazendo os exercícios. */
(function () {
  // ---------- História: "O Arredondamento Universal" (22/12, V48). Fala = [quem, pose, texto]. quem: id de personagem, "pi" (sonda), "ent" (Entropius), "nar" (Enciclopédia de Bordo)
  var PROLOGO = [
    ["nar", "", "Nota da Enciclopédia de Bordo: o universo funciona graças a umas poucas dezenas de números muito teimosos, as constantes. Ninguém sabe por que elas têm o valor que têm. Isso deixa os burocratas profundamente irritados."],
    ["atlas", "fala", "Bom dia, tripulação da Astra! Café passado, rota traçada, nenhum desastre à vista."],
    ["pi", "", "Probabilidade de nenhum desastre hoje: 97%. Atualizando... 3%. Atualizando... ah, não."],
    ["ent", "", "Saudações, contribuintes do universo. Sou Ludovico Entropius, Auditor-Chefe da Entropia. Após 13,8 bilhões de anos de auditoria, concluí: o cosmos tem casas decimais demais."],
    ["ent", "", "A partir de hoje, π vale 3, g vale 10 e o resto vale 1. Depois disso, o universo será arquivado. Em triplicata."],
    ["lyra", "pensa", "Se ele arredondar as constantes, as estrelas param de brilhar do jeito certo. E as órbitas... desmancham."],
    ["ent", "", "Escondi os seis Cristais de Constante em seis planetas, para ninguém atrapalhar a papelada. Boa sorte. Ninguém lê o regulamento até o fim."],
    ["iris", "aponta", "Ele cometeu um erro: cada cristal só obedece a quem entende o número que ele guarda. Não dá para roubar compreensão."],
    ["atlas", "comemora", "Então a gente aprende tudo. Planeta por planeta, continente por continente. Pi, abre o mapa!"], ["nar", "", "Nota da Enciclopédia de Bordo: a capa deste volume traz, em letras grandes e simpáticas, o conselho \"Não entre em pânico\". É o melhor conselho do livro. Os outros 4 milhões de verbetes são detalhes."], ["hadar", "fala", "E todo mundo com a sua toalha. Navegante que sabe onde está a própria toalha sabe onde está o resto."],
    ["pi", "", "Abrindo o mapa. Aviso legal: esta tripulação não tem seguro contra arredondamento."]
  ];
  var PLANETAS = [
    { id: "abaco", n: "Ábaco", sub: "Matemática · Ensino Fundamental", cr: "Cristal dos Números", cor: "#E9A54B", gx: 12, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: Ábaco é o planeta mais organizado da galáxia. Seus habitantes, os Contáveis, têm quatro braços e nenhuma paciência para troco errado."],
        ["iris", "fala", "Entropius escondeu o primeiro cristal aqui. Faz sentido: antes de arredondar o universo, ele quer bagunçar a contagem."],
        ["spica", "estudo", "Os Contáveis desligaram os ábacos públicos. Sem eles, ninguém sabe quanto custa nada. Ontem um pão foi vendido por \"uns tantos\"."],
        ["pi", "", "Probabilidade de a economia do planeta entrar em colapso até o jantar: alta. Probabilidade de a gente ter dinheiro para o jantar: nenhuma."],
        ["mira", "comemora", "Então a gente conserta a conta deles primeiro e janta depois. Aposto em nós."]],
      fim: [["iris", "comemora", "O Cristal dos Números voltou a brilhar. Cada continente recontado, cada fração no lugar."],
        ["ent", "", "Hum. Vocês aprenderam a contar. Encantador. Saibam que protocolei uma reclamação: \"tripulação excessivamente competente\"."],
        ["pi", "", "Ele mandou a reclamação para a nossa própria caixa de mensagens."],
        ["atlas", "fala", "Próximo planeta. E alguém tira o carimbo dele da minha poltrona."]],
      cont: [
        { c: "matematica", mi: 10, n: "Torre do Ábaco", x: 53.1, y: 85.4,
          ab: [["spica", "fala", "A Torre do Ábaco conta tudo o que existe no planeta. Entropius trancou as contas no zero."], ["iris", "aponta", "Para destrancar, a gente precisa dominar o sistema decimal e as quatro operações. Do jeito certo, não do jeito \"mais ou menos\"."], ["pi", "", "Eu sei contar até 2⁶⁴. Mas só em binário, e só quando ninguém está olhando."]],
          fe: [["spica", "comemora", "A torre voltou a girar! As contas dos Contáveis fecham de novo."], ["nar", "", "Nota da Enciclopédia: estima-se que boa parte das brigas de Ábaco começa com \"eu fiz de cabeça\". O resto termina com essa frase."]] },
        { c: "matematica", mi: 11, n: "Mercado das Moedas", x: 18.5, y: 78,
          ab: [["mira", "fala", "No Mercado das Moedas, cada barraca só aceita pagamentos divisíveis pelo número dela. Entropius misturou todas as placas."], ["iris", "pensa", "Múltiplos, divisores, primos, MDC e MMC. É uma feira inteira esperando a gente fatorar."], ["pi", "", "Tentei pagar com 7 moedas na barraca 6. Fui expulso com educação."]],
          fe: [["mira", "comemora", "Placas no lugar! E descobri que a barraca 1 aceita tudo. Desconfiei dela desde o começo."], ["iris", "fala", "Os primos são os tijolos: todo inteiro maior que 1 se escreve como produto de primos de um jeito só, tirando a ordem."]] },
        { c: "matematica", mi: 12, n: "Zigurate dos Decimais", x: 79.2, y: 69.4,
          ab: [["spica", "aponta", "O Zigurate guarda as frações do planeta. Cada degrau é um pedaço do degrau de baixo."], ["pi", "", "Entropius arredondou todas as pizzas para \"uma pizza\". A população está revoltada e com fome."], ["iris", "fala", "Frações equivalentes, decimais, comparação. Vamos devolver os pedaços certos."]],
          fe: [["iris", "comemora", "Meio é 0,5, um quarto é 0,25, e as pizzas voltaram a ter fatias."], ["pi", "", "Comi três oitavos de uma pizza. Foi uma decisão racional. Literalmente."]] },
        { c: "matematica", mi: 13, n: "Cidade da Balança", x: 40, y: 55.8,
          ab: [["mira", "pensa", "Na Cidade da Balança tudo é proporcional: o salário, o tamanho das casas, até as fofocas."], ["spica", "fala", "Entropius espalhou números negativos pela cidade. Metade dos moradores acha que deve para a outra metade."], ["iris", "aponta", "Inteiros, razão e proporção. Regra de três salva vidas."]],
          fe: [["mira", "comemora", "Uma dívida de −3 somada a um crédito de +3 dá zero. Todo mundo quite, balança equilibrada."], ["nar", "", "Nota da Enciclopédia: na Cidade da Balança, porcentagem é considerada linguagem amorosa."]] },
        { c: "matematica", mi: 14, n: "Farol da Incógnita", x: 19.2, y: 29.3,
          ab: [["spica", "estudo", "O farol só acende se alguém descobrir quanto vale x. Entropius escondeu o x dentro de uma equação e jogou a chave fora."], ["iris", "fala", "Expressões, equações do 1º grau, sistemas simples. O que você faz de um lado, faz do outro."], ["pi", "", "Sugiro x = 42. É a resposta para a vida, o universo e tudo mais. Só nunca me disseram qual era a pergunta."], ["iris", "pensa", "Não é, Pi."]],
          fe: [["spica", "comemora", "O farol acendeu. A luz dele aponta exatamente para a solução."], ["pi", "", "x era 7. Ninguém me pede desculpas."]] },
        { c: "matematica", mi: 15, n: "Jardim Geométrico", x: 73.8, y: 37.4,
          ab: [["iris", "comemora", "Meu lugar favorito do planeta. Cada canteiro é um polígono, cada fonte é um círculo perfeito."], ["mira", "fala", "Era. Entropius trocou todos os ângulos por \"ângulos aproximados\". Os jardineiros estão andando em círculos. Literalmente."], ["iris", "aponta", "Ângulos, perímetros, áreas, Pitágoras. Vamos replantar com régua e compasso."]],
          fe: [["iris", "comemora", "A soma dos ângulos internos de cada triângulo voltou a dar 180°. Eu poderia chorar."], ["pi", "", "Ela está chorando. Probabilidade: 100%."]] },
        { c: "matematica", mi: 16, n: "Monte da Raiz", x: 50, y: 23,
          ab: [["spica", "aponta", "O cristal está no topo do Monte da Raiz. A trilha sobe em potências e desce em raízes."], ["mira", "pensa", "E no meio tem uma ponte que só abre para quem resolve equação do 2º grau. Dois caminhos possíveis, às vezes um só, às vezes nenhum."], ["pi", "", "Eu prefiro quando o discriminante é negativo. Aí ninguém precisa subir."]],
          fe: [["spica", "comemora", "Cristal dos Números recuperado! Ábaco volta a contar direito."], ["iris", "fala", "Fórmula de Bhaskara, potências, raízes: tudo o que vem depois começa aqui."]] }
      ] },
    { id: "inercia", n: "Inércia", sub: "Física · Educação Básica", cr: "Cristal do g", cor: "#3FB7B0", gx: 27, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: em Inércia, nada para sem um bom motivo. Os habitantes, os Rolantes, passam a vida inteira tentando frear."],
        ["orion", "fala", "Entropius arredondou a gravidade daqui para \"mais ou menos\". Agora metade das coisas cai devagar e a outra metade cai para o lado."],
        ["aurora", "acao", "Física se resolve com medida, diagrama e conta honesta. Bora."],
        ["pi", "", "Atenção: segundo o meu manual, se eu me soltar aqui, só paro em outra galáxia."],
        ["orion", "aponta", "Então segura firme. A primeira lei de Newton não perdoa ninguém."]],
      fim: [["orion", "comemora", "Cristal do g recuperado. As maçãs voltaram a cair para baixo, numa taxa decente."],
        ["ent", "", "Interessante. Vocês insistem em medir tudo. Eu prefiro estimar: dá menos trabalho e mais formulários."],
        ["aurora", "pensa", "Ele não parece mau. Parece... cansado."],
        ["pi", "", "Cansado ou não, ele carimbou a minha antena."], ["nar", "", "Nota da Enciclopédia: a poesia dos auditores cósmicos é a terceira pior do universo. Entropius ameaçou recitar. A tripulação decolou em tempo recorde."]],
      cont: [
        { c: "fisica", mi: 11, n: "Penhasco da Gangorra", x: 20, y: 49.5,
          ab: [["rigel", "fala", "Primeira parada: o Penhasco da Gangorra. Os Rolantes construíram tudo aqui com alavancas, sombras e lupas."], ["aurora", "aponta", "Ciência de primeiros passos: observar, medir, perguntar. Sem isso, nada do resto funciona."], ["pi", "", "Eu observei que estou com medo. Isso conta como dado?"]],
          fe: [["rigel", "comemora", "A gangorra voltou a equilibrar! Peso de um lado, braço comprido do outro."], ["aurora", "fala", "Ciência é isso: uma pergunta, um teste e a coragem de aceitar o resultado."]] },
        { c: "fisica", mi: 0, n: "Ponte da Régua", x: 48.3, y: 87.5,
          ab: [["antares", "fala", "A Ponte da Régua liga as duas metades do continente. Entropius trocou os metros por \"passinhos\"."], ["orion", "pensa", "Sem unidade, nenhum número significa nada. Precisamos de medidas, notação científica, vetores e gráficos."], ["pi", "", "Minha altura é 3 passinhos. Ou 40 centímetros. Ou meio Órion."]],
          fe: [["antares", "comemora", "Ponte medida, ponte firme. Cada viga em metro, cada carga em newton."], ["nar", "", "Nota da Enciclopédia: a análise dimensional é o jeito mais barato de descobrir que você errou a conta antes de o professor descobrir."]] },
        { c: "fisica", mi: 12, n: "Vale do Autódromo", x: 78.3, y: 57.8,
          ab: [["orion", "comemora", "O Vale do Autódromo! Corrida toda tarde, e agora ninguém sabe mais quem chegou primeiro."], ["aurora", "aponta", "Posição, velocidade, aceleração e os gráficos de cada uma. Cinemática pura."], ["pi", "", "Proponho que eu cronometre. Tenho um relógio interno de altíssima precisão e baixíssima autoestima."]],
          fe: [["orion", "comemora", "Velocidade média calculada, gráfico lido. A área sob o gráfico v × t deu o deslocamento certinho."], ["pi", "", "Cheguei em último. Mas com aceleração constante."]] },
        { c: "fisica", mi: 13, n: "Monte da Rampa", x: 49, y: 31.3,
          ab: [["aurora", "fala", "No Monte da Rampa, os Rolantes sobem caixas o dia todo. Desde que Entropius chegou, as caixas sobem sozinhas."], ["orion", "pensa", "Isso não acontece sem uma força. Diagrama de corpo livre: peso, normal, atrito. Newton nos três atos."]],
          fe: [["aurora", "comemora", "Achei a força escondida: Entropius tinha posto um ventilador atrás da rampa."], ["orion", "fala", "Força resultante é massa vezes aceleração. Não existe atalho, nem para auditor cósmico."]] },
        { c: "fisica", mi: 14, n: "Forte do Canhão", x: 75.3, y: 35.4,
          ab: [["castor", "acao", "O Forte do Canhão defende o planeta dos meteoros. O problema: o canhão recua tanto que derruba o próprio forte."], ["aurora", "fala", "Energia, trabalho, potência, impulso e quantidade de movimento. Quando o projétil vai para um lado, o canhão vai para o outro."], ["pi", "", "Eu me voluntario para não ficar atrás do canhão."]],
          fe: [["castor", "comemora", "Canhão recalibrado! A quantidade de movimento total se conservou, e o forte também."], ["nar", "", "Nota da Enciclopédia: a energia não se cria nem se perde. A paciência dos Rolantes, sim."]] },
        { c: "fisica", mi: 15, n: "Represa das Comportas", x: 20, y: 77.8,
          ab: [["rigel", "fala", "A Represa segura o maior lago de Inércia. Entropius arredondou a densidade da água para \"molhada\"."], ["orion", "aponta", "Equilíbrio, torque, pressão, Stevin, Pascal e Arquimedes. Se errar a conta, a represa vira cachoeira."], ["pi", "", "Eu boio? Pergunta séria."]],
          fe: [["rigel", "comemora", "Comportas no lugar, e a pressão no fundo do lago bate com ρ·g·h."], ["aurora", "fala", "E sim, Pi, você boia: o empuxo é maior que o seu peso."]] },
        { c: "fisica", mi: 16, n: "Vulcão Fornalha", x: 54, y: 70.8,
          ab: [["antares", "comemora", "Lar doce lar: o Vulcão Fornalha. Aqui a gente forja metal e mede calor."], ["antares", "pensa", "Entropius confundiu calor com temperatura em todos os termômetros da ilha. Agora tudo ferve a \"quentinho\"."], ["rigel", "fala", "Calorimetria, dilatação, gases e máquinas térmicas. Hora de separar uma coisa da outra."]],
          fe: [["antares", "comemora", "Termômetros consertados! Temperatura mede a agitação das partículas; calor é energia passando de um corpo para outro."], ["pi", "", "Eu derreti um pouquinho. Mas já esfriei. Equilíbrio térmico."]] },
        { c: "fisica", mi: 17, n: "Farol dos Prismas", x: 19.3, y: 29,
          ab: [["rigel", "fala", "O Farol dos Prismas manda luz e som para o planeta inteiro. Entropius desafinou tudo."], ["aurora", "aponta", "Reflexão, refração, lentes, ondas e som. Frequência, comprimento de onda e a velocidade que liga os dois."], ["pi", "", "Eu cantava em lá 440. Antes de ele mexer na minha frequência."]],
          fe: [["rigel", "comemora", "Arco-íris de volta! A luz branca se separa de novo nas cores."], ["nar", "", "Nota da Enciclopédia: v = λ·f é a equação mais cantada de Inércia. Virou hino."]] },
        { c: "fisica", mi: 18, n: "Campo das Torres", x: 42, y: 49,
          ab: [["castor", "fala", "O Campo das Torres gera a eletricidade de Inércia. Entropius ligou tudo em série com tudo: uma lâmpada queima, o planeta apaga."], ["aurora", "acao", "Carga, campo, corrente, resistência, potência e ímã. Minha especialidade. Cuidado com os fios."]],
          fe: [["castor", "comemora", "Luz de novo em cada casa! Resistores no lugar, consumo calculado em kWh."], ["aurora", "fala", "E ninguém levou choque. Quase ninguém."], ["pi", "", "Eu levei. Agora eu vejo cheiros."]] },
        { c: "fisica", mi: 19, n: "Observatório do Átomo", x: 80, y: 81.4,
          ab: [["orion", "pensa", "O último continente é o Observatório do Átomo. Aqui a física clássica para de funcionar do jeito que você espera."], ["aurora", "fala", "Física moderna do Ensino Médio: fóton, efeito fotoelétrico, radioatividade. A porta para tudo o que vem depois."], ["pi", "", "Se a física clássica pode parar de funcionar, eu também posso?"]],
          fe: [["orion", "comemora", "Cristal do g recuperado. E com ele, a certeza de que a gente aguenta coisa ainda mais estranha."], ["aurora", "fala", "Inércia está salva. Próximo planeta, tripulação."]] }
      ] },
    { id: "parabola", n: "Parábola Prime", sub: "Matemática · Ensino Médio", cr: "Cristal do π", cor: "#B57BF2", gx: 42, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: em Parábola Prime as cidades são construídas sobre gráficos. Quem mora no vértice paga mais imposto."],
        ["selene", "fala", "Entropius arredondou π para 3 aqui. Agora toda roda do planeta é um pouco quadrada."],
        ["iris", "pensa", "Funções, trigonometria, geometria, contagem... Este planeta é o Ensino Médio inteiro em forma de mapa."],
        ["pi", "", "Ele arredondou o meu nome. Agora eu me chamo 3. É humilhante."],
        ["mira", "comemora", "Então a gente devolve as casas decimais. As do planeta e as da sonda."]],
      fim: [["selene", "comemora", "Cristal do π de volta! 3,14159... e contando."],
        ["ent", "", "Vocês sabem que π tem infinitas casas, certo? Eu só queria economizar tinta."],
        ["iris", "fala", "Ninguém precisa escrever todas. Precisa entender de onde elas vêm."],
        ["ent", "", "...Anotado. Para fins de auditoria, claro."]],
      cont: [
        { c: "matematica", mi: 17, n: "Arcos das Funções", x: 20, y: 32,
          ab: [["selene", "aponta", "Os Arcos das Funções sustentam a capital. Cada arco é o gráfico de uma função: cada entrada, uma saída só."], ["iris", "fala", "Domínio, imagem, função afim e quadrática. Entropius trocou as leis dos arcos e eles começaram a se cruzar."], ["pi", "", "Um arco me deu duas saídas diferentes para a mesma entrada. Isso é permitido?"], ["iris", "aponta", "Se dá duas saídas para a mesma entrada, não é função. É crime matemático."]],
          fe: [["selene", "comemora", "Arcos no lugar! O vértice da parábola central voltou para o ponto mais alto."], ["pi", "", "Tenho um processador capaz de calcular a órbita de uma galáxia e me pedem para olhar um arco. Tudo bem. Agora eu entendo gráfico. Sou praticamente uma função crescente."]] },
        { c: "matematica", mi: 18, n: "Cânion Exponencial", x: 50.7, y: 29.5,
          ab: [["mira", "fala", "O Cânion Exponencial fica duas vezes mais fundo a cada passo. Quem cai lá dentro demora para voltar."], ["iris", "aponta", "Exponencial e logaritmo. O log é a pergunta: \"a que expoente eu elevo para chegar aqui?\""], ["pi", "", "Quanto tempo eu levaria para cair até o fundo? Resposta que eu quero: nenhum."]],
          fe: [["mira", "comemora", "Escada logarítmica instalada! Cada degrau agora vale uma potência de 10."], ["nar", "", "Nota da Enciclopédia: juros compostos também são exponenciais. Os parabolenses aprenderam isso da pior maneira."]] },
        { c: "matematica", mi: 19, n: "Templo do Relógio de Sol", x: 75.3, y: 33.6,
          ab: [["iris", "fala", "O Templo do Relógio de Sol mede o tempo pelas sombras. Com π valendo 3, o relógio atrasa todo dia."], ["selene", "pensa", "Seno, cosseno, tangente, o ciclo trigonométrico, as leis dos senos e dos cossenos. Triângulo em todo canto."]],
          fe: [["iris", "comemora", "Sombras certas de novo. O ciclo trigonométrico fecha em 2π radianos."], ["pi", "", "Gostei do seno. Ele sobe, desce e volta. Igual ao meu humor."]] },
        { c: "matematica", mi: 1, n: "Ilha da Pirâmide e da Esfera", x: 23.3, y: 56.6,
          ab: [["selene", "fala", "Nesta ilha moram os sólidos geométricos mais antigos do planeta. Entropius encolheu a esfera e esticou a pirâmide."], ["iris", "aponta", "Geometria plana e espacial: áreas, volumes, semelhança. A esfera tem volume 4πr³/3, com o π de verdade."]],
          fe: [["selene", "comemora", "Volumes restaurados! A esfera cabe exatamente onde deveria."], ["pi", "", "Medi a pirâmide: um terço do volume do prisma de mesma base e altura. Estou impressionado e um pouco intimidado."]] },
        { c: "matematica", mi: 2, n: "Jardim dos Dados", x: 46.7, y: 60,
          ab: [["mira", "comemora", "O Jardim dos Dados! Minha casa. Tudo aqui é sorteio, sequência ou contagem."], ["mira", "pensa", "O problema: Entropius viciou os dados. Agora sai sempre 3."], ["iris", "fala", "Princípio da contagem, arranjos, combinações, probabilidade, PA e PG."]],
          fe: [["mira", "comemora", "Dados honestos de novo! A chance de cada face voltou a ser 1/6."], ["pi", "", "Calculei a probabilidade de a Mira ganhar de mim nos dados: alta. A de eu jogar de novo: zero."]] },
        { c: "matematica", mi: 20, n: "Cidade das Matrizes", x: 78, y: 63,
          ab: [["selene", "comemora", "A Cidade das Matrizes. Eu desenhei metade destas quadras."], ["selene", "pensa", "Entropius trocou as linhas pelas colunas em todas as ruas. Os moradores entram em casa e saem no vizinho."], ["iris", "aponta", "Matrizes, determinantes e sistemas lineares. Cada endereço é uma entrada da tabela."]],
          fe: [["selene", "comemora", "Ruas no lugar e determinante diferente de zero: o sistema tem solução única. Todo mundo achou a própria casa."], ["nar", "", "Nota da Enciclopédia: a Cidade das Matrizes é a única do universo em que \"Transposta\" é nome de bairro."]] },
        { c: "matematica", mi: 21, n: "Lagoa Circular", x: 21.3, y: 75.5,
          ab: [["iris", "fala", "A Lagoa Circular é perfeita: todos os pontos da margem ficam à mesma distância do centro."], ["mira", "fala", "Ficavam. Agora a margem é \"redondinha\". E os píeres, que eram retas, estão tortos."], ["selene", "aponta", "Geometria analítica: ponto, reta, distância e circunferência no plano cartesiano."]],
          fe: [["iris", "comemora", "(x − a)² + (y − b)² = r². A lagoa é um círculo de novo."], ["pi", "", "Dei uma volta inteira na margem: 2πr. Com o π certo, finalmente."]] },
        { c: "matematica", mi: 22, n: "Ilha Espiral", x: 75.3, y: 81.4,
          ab: [["selene", "fala", "O cristal está na Ilha Espiral, onde girar é multiplicar."], ["iris", "pensa", "Números complexos e polinômios. Multiplicar por i é girar 90° no plano. Entropius vai odiar: não dá para arredondar uma rotação."], ["pi", "", "i ao quadrado dá −1. Achei isso bonito e assustador ao mesmo tempo."]],
          fe: [["selene", "comemora", "Cristal do π recuperado! E o Pi voltou a se chamar Pi."], ["pi", "", "3,14159... Pi. Podem me chamar pelo nome completo. Vai demorar um pouco."]] }
      ] },
    { id: "limes", n: "Limes", sub: "Matemática · Graduação", cr: "Cristal do e", cor: "#6F7BFF", gx: 57, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: Limes é o planeta em que você chega cada vez mais perto e nunca termina de chegar. Os turistas odeiam. Os matemáticos amam."],
        ["sirius", "fala", "Aqui o Entropius fez algo pior: está cortando o infinito. Disse que \"nenhum processo precisa de tantos passos\"."],
        ["deneb", "pensa", "Sem limite, não tem derivada. Sem derivada, ninguém sabe como nada muda. O planeta ficou congelado no mesmo instante."],
        ["pi", "", "Estou parado há três horas no mesmo instante. Ou foi um instante só? Não sei mais."],
        ["sirius", "aponta", "Calma. O infinito não tem pressa. A gente tem."]],
      fim: [["sirius", "comemora", "Cristal do e recuperado. Tudo voltou a variar: rios correm, relógios andam."],
        ["ent", "", "Posso fazer uma confissão? Eu não arredondo por maldade. O Arquivo Central me mandou simplificar o universo até ele caber numa pasta."],
        ["deneb", "pensa", "Arquivo Central?"],
        ["ent", "", "Uma máquina antiquíssima. Se o universo não estiver \"simples\" no fim da auditoria, ele é apagado. Eu só quis ajudar do jeito que sei: com borracha."],
        ["atlas", "pensa", "Então o problema não é você. É a pasta."],
        ["pi", "", "Eu sempre desconfiei de pastas."]],
      cont: [
        { c: "matematica", mi: 0, n: "Portal das Curvas", x: 78.3, y: 56,
          ab: [["sirius", "fala", "O Portal das Curvas é a entrada de Limes. Só passa quem domina funções, trigonometria e exponenciais sem tropeçar."], ["spica", "estudo", "Pré-cálculo. É a revisão que separa quem sobrevive ao cálculo de quem só sobrevive."]],
          fe: [["sirius", "comemora", "Portal aberto. Agora sim, cálculo."], ["pi", "", "Atravessei o portal e não morri. Vou contar isso como derivada positiva."]] },
        { c: "matematica", mi: 3, n: "Monte da Tangente", x: 47.7, y: 27.7,
          ab: [["deneb", "aponta", "No Monte da Tangente, a ponte encosta na montanha num ponto só. A inclinação da ponte é a derivada."], ["sirius", "fala", "Limites, derivadas e as primeiras integrais: Cálculo I. A ideia central é simples: olhar de muito perto."], ["pi", "", "Se eu olhar de perto o bastante, tudo parece reta. Inclusive o Sírius."]],
          fe: [["deneb", "comemora", "Ponte tangente reinstalada. Derivada é taxa de variação: o velocímetro do mundo."], ["sirius", "fala", "E integral é soma de pedacinhos. Muitos pedacinhos."]] },
        { c: "matematica", mi: 4, n: "Terraços do Volume", x: 78, y: 34.8,
          ab: [["spica", "fala", "Os Terraços do Volume empilham camadas de terra. Para saber quanto tem, só integrando."], ["sirius", "pensa", "Cálculo II e III: integrais em várias variáveis, séries, gradiente. O mundo tem mais de uma dimensão."]],
          fe: [["spica", "comemora", "Volume calculado camada por camada. Integral dupla, integral tripla, tudo fecha."], ["pi", "", "Agora eu sei o meu volume. Prefiro não comentar."]] },
        { c: "matematica", mi: 5, n: "Cidadela dos Vetores", x: 46, y: 59.5,
          ab: [["selene", "comemora", "A Cidadela dos Vetores! Torres em todas as direções, todas combinações lineares umas das outras."], ["selene", "pensa", "Entropius derrubou a base. Sem base, ninguém consegue escrever coordenada nenhuma."], ["deneb", "fala", "Álgebra linear: espaços vetoriais, transformações, autovalores. É a gramática da matemática moderna."]],
          fe: [["selene", "comemora", "Base reconstruída e linearmente independente. A Cidadela voltou a ficar de pé."], ["nar", "", "Nota da Enciclopédia: autovetores são as setas que uma transformação só estica, sem mudar a direção. Na Cidadela, são celebridades."]] },
        { c: "matematica", mi: 6, n: "Delta dos Rios", x: 16.7, y: 56.6,
          ab: [["deneb", "fala", "O Delta dos Rios é o meu continente. Cada rio obedece a uma equação diferencial: a correnteza depende de onde a água está."], ["sirius", "aponta", "Equações diferenciais: crescimento, decaimento, oscilação. O futuro escrito pela taxa de agora."], ["pi", "", "Se eu cair no rio, a equação diz onde eu paro?"], ["deneb", "fala", "Diz. Com condição inicial."]],
          fe: [["deneb", "comemora", "Rios correndo de novo! Solução geral, solução particular, condição inicial no lugar."], ["pi", "", "Fui levado pela correnteza e voltei pelo outro rio. Solução periódica."]] },
        { c: "matematica", mi: 7, n: "Colina do Sino", x: 18, y: 31.3,
          ab: [["mira", "fala", "A Colina do Sino tem a forma da curva normal. E tem uma roda-gigante de sorteio no topo."], ["deneb", "pensa", "Probabilidade e estatística: variáveis aleatórias, distribuições, inferência. Entropius queria trocar a curva por um retângulo."]],
          fe: [["mira", "comemora", "Curva normal restaurada! A maioria perto da média, poucos lá nas pontas."], ["pi", "", "Eu sou um ponto lá na ponta. Prefiro dizer que sou raro."]] },
        { c: "matematica", mi: 8, n: "Torre do Relógio Numérico", x: 36.5, y: 80,
          ab: [["spica", "comemora", "A Torre do Relógio Numérico: engrenagens que calculam o que ninguém resolve na mão."], ["spica", "fala", "Entropius quer trocar todo método por \"dá mais ou menos\". Ironia: cálculo numérico é a arte de errar pouco e saber quanto."], ["sirius", "aponta", "Erros, raízes por iteração, interpolação, integração numérica."]],
          fe: [["spica", "comemora", "Engrenagens alinhadas! O método de Newton convergiu em poucos passos."], ["nar", "", "Nota da Enciclopédia: a diferença entre um engenheiro e um auditor é que o engenheiro sabe o tamanho do erro."]] },
        { c: "matematica", mi: 9, n: "Templo das Transformadas", x: 64, y: 85.5,
          ab: [["sirius", "fala", "O cristal está no Templo das Transformadas. Aqui, problemas difíceis viram problemas fáceis em outro idioma."], ["deneb", "aponta", "Métodos matemáticos: séries de Fourier, transformadas, funções especiais. Ferramentas de física de verdade."]],
          fe: [["sirius", "comemora", "Cristal do e recuperado. 2,71828... e o planeta voltou a variar."], ["pi", "", "Eu me transformei em frequências e voltei. Não recomendo, mas foi bonito."]] }
      ] },
    { id: "quanta", n: "Quanta", sub: "Física · Graduação", cr: "Cristal do h", cor: "#22C3E6", gx: 72, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: em Quanta, as coisas não têm lugar definido até alguém medir. Isso torna os correios muito complicados."],
        ["vega", "comemora", "Finalmente um planeta divertido. Aqui o Entropius quer arredondar a constante de Planck para zero."],
        ["aurora", "pensa", "Se h for zero, a energia deixa de vir em pacotes. E os átomos... deixam de ser estáveis."],
        ["ent", "", "Não é pessoal. O Arquivo exige um universo simples. Um universo sem quântica cabe em bem menos papel."],
        ["vega", "fala", "E não cabe nenhuma estrela, porque elas dependem da quântica para brilhar. Aposto que o Arquivo não leu essa parte."],
        ["pi", "", "Probabilidade de eu estar em dois lugares agora: 50%. Probabilidade de os dois estarem com medo: 100%."], ["nar", "", "Nota da Enciclopédia: em Quanta, o altamente improvável acontece antes do café. Ontem uma baleia e um vaso de petúnias surgiram no céu ao mesmo tempo. Ninguém soube explicar. O vaso pareceu já esperar por isso."]],
      fim: [["vega", "comemora", "Cristal do h recuperado. Os átomos estão estáveis, e as estrelas podem continuar brilhando."],
        ["ent", "", "Vocês recuperaram cinco cristais... aprendendo. Não arredondando. Eu nunca tinha pensado nisso."],
        ["ent", "", "O Arquivo Central fica em Horizonte, perto do buraco negro. Ele não aceita súplicas. Só aceita compreensão."],
        ["atlas", "fala", "Então ele vai ter que aceitar a gente."],
        ["pi", "", "Isso foi uma frase de efeito? Foi, né? Eu gravei."]],
      cont: [
        { c: "fisica", mi: 1, n: "Fortaleza do Giroscópio", x: 15.3, y: 61.3,
          ab: [["orion", "comemora", "A Fortaleza do Giroscópio. Mecânica de verdade, agora com cálculo."], ["orion", "fala", "Entropius travou os giroscópios. Sem momento angular conservado, a fortaleza tomba."], ["vega", "fala", "Física I: cinemática vetorial, Newton, energia, momento, rotação."]],
          fe: [["orion", "comemora", "Giroscópios girando! Torque, momento de inércia, tudo no lugar."], ["pi", "", "Girei junto. Estou vendo três Órions. Todos convencidos."]] },
        { c: "fisica", mi: 2, n: "Costa das Ondas Congeladas", x: 74, y: 79,
          ab: [["rigel", "fala", "A Costa das Ondas Congeladas era um balneário. Entropius congelou as ondas no meio do caminho."], ["antares", "pensa", "E as fontes termais ao lado esquentaram demais. Oscilações, ondas e calor: a Física II inteira numa praia."]],
          fe: [["rigel", "comemora", "Ondas correndo de novo! Oscilador harmônico, ressonância e som afinado."], ["antares", "comemora", "E as fontes termais na temperatura certa. Primeira lei da termodinâmica respeitada."], ["pi", "", "Fiz surfe. Fui a onda mais feliz da costa."]] },
        { c: "fisica", mi: 3, n: "Ilha da Bobina", x: 66.7, y: 25.4,
          ab: [["aurora", "acao", "A Ilha da Bobina gera os campos de Quanta. Tempestade elétrica o dia inteiro."], ["castor", "fala", "Entropius apagou uma das equações de Maxwell. A luz deste planeta está piscando."], ["vega", "pensa", "Eletromagnetismo, a Física III: Gauss, Ampère, Faraday. Sem uma delas, não existe onda eletromagnética."]],
          fe: [["aurora", "comemora", "Maxwell completo! A luz voltou a se propagar como deve."], ["nar", "", "Nota da Enciclopédia: quatro equações descrevem toda a eletricidade, todo o magnetismo e toda a luz. Os quantanos as tatuam em lugares discretos."]] },
        { c: "fisica", mi: 4, n: "Catedral dos Espelhos", x: 42.7, y: 41.3,
          ab: [["rigel", "fala", "Na Catedral dos Espelhos, os vitrais focam a luz do sol no altar."], ["vega", "fala", "Entropius desalinhou as lentes. Óptica: reflexão, refração, interferência, difração."]],
          fe: [["rigel", "comemora", "Foco no altar! E as franjas de interferência voltaram a aparecer na parede."], ["pi", "", "Vi meu reflexo em 400 espelhos. Somos todos lindos."]] },
        { c: "fisica", mi: 5, n: "Oficina do Laboratório", x: 65.3, y: 52.5,
          ab: [["castor", "comemora", "A Oficina! Bagunçada, perfeita, cheia de fio solto."], ["castor", "pensa", "Só que Entropius sumiu com todas as barras de erro. Agora ninguém sabe se um resultado é bom."], ["aurora", "fala", "Física experimental: medida, incerteza, gráfico, ajuste. É onde a teoria encontra a realidade."]],
          fe: [["castor", "comemora", "Barras de erro de volta! Medida com incerteza é medida honesta."], ["aurora", "fala", "E o gráfico linearizado bateu com a teoria, dentro do erro."]] },
        { c: "fisica", mi: 6, n: "Cidade do Circuito", x: 31.3, y: 81.4,
          ab: [["castor", "fala", "A Cidade do Circuito é uma placa gigante. Cada rua é uma trilha de cobre."], ["aurora", "aponta", "Circuitos elétricos: Kirchhoff, capacitores, indutores, corrente alternada. Entropius inverteu a polaridade de metade da cidade."]],
          fe: [["castor", "comemora", "Nós e malhas equilibrados! A corrente que entra num nó é a corrente que sai."], ["pi", "", "Dei a volta numa malha inteira e voltei ao ponto de partida. A soma das tensões deu zero."]] },
        { c: "fisica", mi: 7, n: "Refinaria a Vapor", x: 20, y: 31.8,
          ab: [["antares", "comemora", "Refinaria a Vapor. Motores, ciclos, chaminés. Meu tipo de lugar."], ["antares", "pensa", "Entropius quer um motor com rendimento de 100%. Eu disse que não dá. Ele protocolou um formulário."], ["vega", "fala", "Termodinâmica: as leis, a entropia, o ciclo de Carnot. Ironia: o Auditor da Entropia não entende de entropia."]],
          fe: [["antares", "comemora", "Ciclo de Carnot restaurado. Nenhuma máquina térmica chega a 100%, e está tudo bem."], ["ent", "", "Eu... ainda estou processando isso."], ["pi", "", "Ele está processando. Em triplicata."]] },
        { c: "fisica", mi: 8, n: "Rio dos Canos", x: 52, y: 71,
          ab: [["rigel", "fala", "O Rio dos Canos leva água para todas as ilhas flutuantes de Quanta."], ["orion", "pensa", "Mecânica dos fluidos: pressão, vazão, Bernoulli, viscosidade. Entropius deixou os canos todos da mesma largura."]],
          fe: [["rigel", "comemora", "Vazão contínua: onde o cano estreita, a água acelera."], ["pi", "", "Fui pelo cano. Saí mais rápido do que entrei. Equação da continuidade comprovada."]] },
        { c: "fisica", mi: 9, n: "Pináculo do Átomo", x: 87.3, y: 45.4,
          ab: [["vega", "fala", "O Pináculo do Átomo. Aqui a física fica moderna de verdade."], ["vega", "pensa", "Relatividade restrita, fóton, átomo, núcleo. Entropius quer arredondar a velocidade da luz para \"muito rápido\"."], ["aurora", "fala", "Física moderna, a Física IV. Segura que lá vem."]],
          fe: [["vega", "comemora", "As linhas do espectro do hidrogênio voltaram para onde a teoria manda."], ["pi", "", "Viajei perto da velocidade da luz e envelheci menos. Mesmo assim, estou com sono."]] },
        { c: "fisica", mi: 10, n: "Ilha em Dois Lugares", x: 8.7, y: 87,
          ab: [["vega", "comemora", "O cristal está na Ilha em Dois Lugares. Ela fica aqui e ali até alguém medir."], ["orion", "pensa", "Física avançada: mecânica analítica, quântica e física estatística. O nível mais alto de Quanta."], ["pi", "", "Se eu medir a ilha, ela escolhe um lugar. E se escolher o lugar errado?"], ["vega", "fala", "Não existe lugar errado. Existe probabilidade. É assim que a quântica funciona."]],
          fe: [["vega", "comemora", "Cristal do h recuperado: 6,626 × 10⁻³⁴ joule-segundo, exato por definição."], ["pi", "", "Achei que a ilha ia escolher um lugar. Ela escolheu a gente."]] }
      ] },
    { id: "horizonte", n: "Horizonte", sub: "Astronomia · Capítulo final", cr: "Cristal do c", cor: "#F2B94B", gx: 87, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: Horizonte orbita um buraco negro. Os moradores dizem que é o melhor lugar do universo para ver o pôr do sol. Infelizmente, ele nunca termina de se pôr. Há um restaurante com vista para o fim de tudo; as reservas são feitas com alguns bilhões de anos de antecedência."],
        ["lyra", "fala", "Aqui está o Arquivo Central. E aqui está o último cristal: o da velocidade da luz."],
        ["ent", "", "Eu vou junto. Se o Arquivo vai julgar o universo, que me julgue também."],
        ["hadar", "pensa", "Um velho navegador reconhece um velho burocrata. Bem-vindo à tripulação, Ludovico. Temporariamente."],
        ["pi", "", "Probabilidade de vencermos: parei de calcular. Descobri que estudar muda a probabilidade."]],
      fim: [["nar", "", "Nota da Enciclopédia: o Arquivo Central nunca foi derrotado. Foi convencido. A diferença é enorme e rende bem menos explosões."],
        ["ent", "", "O Arquivo leu tudo. Cada aula, cada exercício. Concluiu: \"universo complicado, porém compreendido. Arquivamento cancelado.\""],
        ["lyra", "comemora", "As seis constantes estão no lugar. As estrelas brilham do jeito certo."],
        ["ent", "", "E eu fui promovido: Auditor-Chefe da Curiosidade. Vou precisar de muitos formulários novos."],
        ["atlas", "comemora", "Tripulação... a gente salvou o universo estudando."],
        ["pi", "", "Probabilidade de existir outro universo para salvar: grande. Probabilidade de eu querer ir junto: surpreendentemente grande."], ["nar", "", "Nota da Enciclopédia: o verbete sobre esta tripulação foi atualizado. Antes dizia \"inofensiva\". Agora diz \"praticamente inofensiva, e muito estudiosa\"."]],
      cont: [
        { c: "observacao", mi: 0, n: "Observatório do Sextante", x: 22, y: 34.2,
          ab: [["hadar", "fala", "O Observatório do Sextante. Navegantes de todo o sistema vêm aqui acertar a posição."], ["lyra", "aponta", "Astronomia de posição: esfera celeste, coordenadas, estações, fases da Lua. Entropius embaralhou as constelações."]],
          fe: [["hadar", "comemora", "Estrelas no lugar certo do céu! Ascensão reta e declinação conferidas."], ["pi", "", "Achei o polo celeste. Estava exatamente onde deixamos."]] },
        { c: "observacao", mi: 1, n: "Ilha do Planetário", x: 20.7, y: 78.4,
          ab: [["altair", "fala", "A Ilha do Planetário tem um modelo de todas as órbitas do sistema. Entropius fez tudo girar em círculos perfeitos."], ["orion", "pensa", "Kepler discordaria. Mecânica celeste: elipses, as leis de Kepler, gravitação universal."]],
          fe: [["altair", "comemora", "Elipses de volta! Áreas iguais em tempos iguais."], ["pi", "", "Tracei a minha própria órbita. É uma elipse com excentricidade de ansiedade."]] },
        { c: "observacao", mi: 2, n: "Forja da Estrela", x: 74, y: 37,
          ab: [["nova", "fala", "A Forja da Estrela guarda uma estrela de verdade presa num prisma. Entropius apagou as linhas do espectro dela."], ["lyra", "pensa", "Radiação e estrelas: corpo negro, lei de Wien, espectros, diagrama H-R. A luz conta do que a estrela é feita."]],
          fe: [["nova", "comemora", "Linhas espectrais de volta! Hidrogênio, hélio, cálcio. A estrela tem nome e sobrenome de novo."], ["pi", "", "A estrela piscou para mim. Ou foi cintilação atmosférica. Prefiro acreditar na primeira."]] },
        { c: "observacao", mi: 3, n: "Jardim da Galáxia", x: 46.7, y: 60,
          ab: [["atlas", "comemora", "O Jardim da Galáxia! Um braço espiral inteiro em miniatura."], ["nova", "fala", "Galáxias e cosmologia: Via Láctea, lei de Hubble, Big Bang, radiação cósmica de fundo. Entropius queria o universo parado."]],
          fe: [["atlas", "comemora", "O universo voltou a se expandir! As galáxias distantes se afastam, como Hubble mediu."], ["pi", "", "13,8 bilhões de anos de história, e a gente consertou numa tarde. Tá, em várias tardes."]] },
        { c: "observacao", mi: 4, n: "Torre do Tempo Torto", x: 74, y: 77.2,
          ab: [["capella", "fala", "A Torre do Tempo Torto. Perto do buraco negro, os relógios andam mais devagar. É aqui que mora o Arquivo Central."], ["lyra", "pensa", "Relatividade geral e ondas gravitacionais: o espaço-tempo curvo. O último teste."], ["ent", "", "O Arquivo só aceita uma prova: que vocês entendem o universo. Inclusive a parte em que ele se curva."], ["pi", "", "Uma vez um computador levou sete milhões e meio de anos para dar uma resposta, e ninguém tinha entendido a pergunta. Sugiro a gente entender a pergunta primeiro."]],
          fe: [["capella", "comemora", "Cristal do c recuperado: 299 792 458 metros por segundo, exato por definição."], ["lyra", "comemora", "Todas as constantes estão no lugar. O universo continua complicado, e é por isso que ele é lindo."]] }
      ] }
  ];
  // ---------- Capítulo 2: "O Barão do Gabarito" (22/12, V53). As fases são blocos de 5 desafios dos jogos do Arcade: { j: jogo, p: 0 ou 1 }
  var PROLOGO2 = [
    ["nar", "", "Nota da Enciclopédia de Bordo: saber a resposta e saber fazer são coisas diferentes. A galáxia inteira descobriu isso na mesma terça-feira, e foi uma terça-feira péssima."],
    ["atlas", "fala", "Tripulação, chegaram quatro pedidos de socorro ao mesmo tempo. Todos dizem a mesma coisa: as máquinas pararam."],
    ["bar", "", "Boa tarde, clientes! Aqui fala o Barão do Gabarito, presidente da Gabaritos S.A. Para que aprender, se eu vendo a resposta pronta? Letra C. De nada."],
    ["spica", "estudo", "Ele espalhou folhas de respostas em quatro planetas. Todo mundo sabe o resultado e ninguém lembra como se chega nele."],
    ["pi", "", "Consultei o gabarito do Barão para \"como religar uma máquina\". A resposta é \"letra C\". A máquina não tem letra C."],
    ["iris", "aponta", "Cada planeta tem uma Máquina-Mestra movida a manivela. E manivela só gira na mão de quem sabe fazer."],
    ["atlas", "comemora", "Então a gente pratica. Jogo por jogo, desafio por desafio, até a mão lembrar sozinha. Pi, liga o fliperama de bordo!"],
    ["pi", "", "Ligando. Aviso legal: neste capítulo não basta ler. Vai ter que jogar."], ["hadar", "fala", "Toalhas a postos, pessoal. E ninguém entra em pânico: é só um vendedor de cartola."]
  ];
  var PLANETAS2 = [
    { id: "troco", cap: 2, mapa: 1, n: "Troco", sub: "Matemática · Cálculo na prática", cr: "Manivela da Conta", cor: "#F08A6B", gx: 14, gy: 50,
      intro: [["nar", "", "Nota da Enciclopédia: Troco é um planeta-feira. Tudo ali se compra, se vende e se pesa. Desde a visita do Barão, tudo ali se chuta."],
        ["mira", "fala", "Os feirantes ganharam um gabarito com o preço de tudo. O problema é que os preços mudaram na quarta-feira."],
        ["spica", "estudo", "A Máquina-Mestra daqui é uma registradora do tamanho de um prédio. A manivela travou porque ninguém confere mais a conta."],
        ["pi", "", "Comprei um pastel e recebi de troco três bananas e um \"depois eu vejo\". Suspeito de arredondamento. De novo."],
        ["mira", "comemora", "Quatro bancas, oito desafios. A gente treina até fazer a conta mais rápido do que o Barão vende a resposta."]],
      fim: [["spica", "comemora", "A registradora voltou a girar. A manivela é pesada, e a tripulação inteira sabe onde segurar."],
        ["bar", "", "Um planeta inteiro fazendo conta de cabeça? Isso é péssimo para os negócios. Vou precisar rever o meu plano de assinatura."],
        ["mira", "fala", "O melhor é que ninguém decorou nada. Fizeram tantas vezes que virou costume."],
        ["pi", "", "Recebi meu troco certo. Fiquei tão emocionado que conferi duas vezes."]],
      cont: [
        { j: "reta", p: 0, n: "Banca da Régua", x: 15, y: 50,
          ab: [["mira", "aponta", "Na Banca da Régua tudo se vende por pedaço: meio queijo, três quartos de melancia, 40% de desconto."], ["spica", "fala", "É a Reta numérica: você marca onde cada fração, decimal e porcentagem fica. Estimar o tamanho é o que mais ajuda a entender."]],
          fe: [["mira", "comemora", "Três quartos é maior que dois terços, e agora o feirante também sabe!"], ["pi", "", "Marquei 0,5 exatamente no meio. Foi o ponto alto da minha semana."]] },
        { j: "reta", p: 1, n: "Cais dos Negativos", x: 19, y: 79,
          ab: [["hadar", "fala", "No Cais dos Negativos a maré desce abaixo do zero. Quem não entende número negativo acaba com o barco no seco."], ["spica", "estudo", "Aqui a reta vai para os dois lados, e as frações começam a se somar. Mesma régua, mais cuidado."]],
          fe: [["hadar", "comemora", "Maré em menos um e meio, barco amarrado no ponto certo."], ["pi", "", "Somei um terço com um sexto e deu um meio. Conferi na reta. A reta concordou."]] },
        { j: "balanca", p: 0, n: "Armazém dos Pesos", x: 36, y: 40,
          ab: [["spica", "aponta", "O Armazém dos Pesos tem uma balança de dois pratos. O que sai de um lado tem que sair do outro, senão ela entorta."], ["iris", "fala", "É a Balança: equações do 1º grau. Você isola o x fazendo a mesma coisa dos dois lados."]],
          fe: [["spica", "comemora", "x sozinho num prato, o valor dele no outro. Equilíbrio."], ["pi", "", "Tirei 3 dos dois lados e ninguém reclamou. Isso nunca acontece em reunião."]] },
        { j: "balanca", p: 1, n: "Ponte da Balança Grande", x: 58, y: 31,
          ab: [["iris", "pensa", "Na Ponte da Balança Grande o x aparece nos dois pratos ao mesmo tempo. Primeiro junta os x de um lado, depois os números do outro."], ["pi", "", "E se eu juntar tudo do mesmo lado?"], ["iris", "fala", "Aí sobra zero do outro. Funciona, só dá mais trabalho."]],
          fe: [["iris", "comemora", "Menor número de passos, balança no nível. A ponte está liberada."], ["pi", "", "Atravessei a ponte. Ela pesou a minha ansiedade e deu um número irracional."]] },
        { j: "alvo", p: 0, n: "Praça do Alvo", x: 54, y: 51,
          ab: [["mira", "comemora", "A Praça do Alvo! Você recebe uns números e precisa chegar num resultado usando mais, menos, vezes e dividido."], ["spica", "fala", "Usar todos os números vale mais. É treino puro de cálculo mental."]],
          fe: [["mira", "comemora", "Na mosca! E sem sobrar nenhum número na mesa."], ["pi", "", "Cheguei no alvo por um caminho que ninguém entendeu. Inclusive eu."]] },
        { j: "alvo", p: 1, n: "Torre dos Quatro Sinais", x: 79, y: 39,
          ab: [["spica", "estudo", "Na Torre dos Quatro Sinais os alvos são maiores e os números, mais teimosos."], ["mira", "fala", "A dica é trabalhar de trás para frente: de qual conta o alvo poderia ter saído?"]],
          fe: [["spica", "comemora", "Quatro sinais, um resultado. A torre acendeu."], ["pi", "", "Dividi antes de somar, de propósito. Estou ficando perigoso."]] },
        { j: "equacao", p: 0, n: "Beco da Conta Secreta", x: 53, y: 79,
          ab: [["mira", "pensa", "No Beco da Conta Secreta alguém escondeu uma conta inteira. Você tem seis palpites, e cada palpite precisa ser uma conta verdadeira."], ["iris", "fala", "As cores dizem o que está certo e o que está no lugar errado. Ordem das operações decide tudo."]],
          fe: [["mira", "comemora", "Conta descoberta no quarto palpite. Eu apostava em cinco."], ["pi", "", "Meu primeiro palpite foi 1 + 1 = 2. Não ajudou, mas era verdade."]] },
        { j: "equacao", p: 1, n: "Cofre do Mercado", x: 79, y: 67,
          ab: [["spica", "aponta", "O Cofre do Mercado guarda a manivela. A senha é uma conta secreta das difíceis."], ["bar", "", "Eu tenho o gabarito desse cofre! Custa só todas as suas economias."], ["mira", "fala", "Guarde. A gente abre fazendo conta."]],
          fe: [["spica", "comemora", "Cofre aberto. A Manivela da Conta está nas nossas mãos."], ["pi", "", "O Barão ofereceu um desconto de 110%. Fiz a conta: ele ia me pagar. Recusei por princípio."]] }
      ] },
    { id: "curvatura", cap: 2, mapa: 1, n: "Curvatura", sub: "Matemática e Física · Gráficos", cr: "Manivela das Curvas", cor: "#6FD0A0", gx: 34, gy: 66,
      intro: [["nar", "", "Nota da Enciclopédia: em Curvatura, as estradas têm o formato de gráficos. É o único planeta onde se pede informação perguntando \"qual é a inclinação até a padaria?\"."],
        ["sirius", "fala", "O Barão vendeu um gabarito com o desenho de cada estrada. Só que ninguém sabe mais por que a curva é assim."],
        ["orion", "pensa", "A Máquina-Mestra daqui desenha as rotas dos cometas. Sem alguém que entenda de função, ela só faz rabisco."],
        ["pi", "", "Pedi a rota mais curta e ela desenhou um coração. Achei simpático. Achei também preocupante."]],
      fim: [["sirius", "comemora", "A máquina voltou a traçar retas, parábolas e senoides, cada uma com seus parâmetros."],
        ["orion", "fala", "E os carrinhos da pista andam como o gráfico manda: inclinação é velocidade, curva é aceleração."],
        ["bar", "", "Vocês leem gráfico por diversão? Que tipo de cliente é esse?"],
        ["pi", "", "O tipo que não é cliente. Anotei essa frase, vou usar de novo."]],
      cont: [
        { j: "funcao", p: 0, n: "Planície do Cometa", x: 21, y: 58,
          ab: [["sirius", "aponta", "Na Planície do Cometa você mexe nos parâmetros da função para o cometa passar por todas as estrelas."], ["iris", "fala", "Começa com retas, onde um parâmetro inclina e o outro sobe ou desce. Depois vêm as parábolas."]],
          fe: [["sirius", "comemora", "Todas as estrelas na rota. Coeficiente angular e linear no ponto."], ["pi", "", "Aumentei a inclinação até o cometa sair da tela. Em minha defesa, era para ver o que acontecia."]] },
        { j: "funcao", p: 1, n: "Serra do Seno", x: 40, y: 41,
          ab: [["sirius", "pensa", "A Serra do Seno sobe e desce para sempre. Aqui o cometa segue parábolas, funções módulo e senoides."], ["rigel", "fala", "No seno, um parâmetro muda a altura da onda e outro muda de quanto em quanto ela se repete."]],
          fe: [["rigel", "comemora", "Amplitude e período acertados. O cometa surfou a serra inteira."], ["pi", "", "A função módulo tem um bico no meio. Me identifiquei."]] },
        { j: "grafico", p: 0, n: "Pista da Velocidade Constante", x: 58, y: 71,
          ab: [["orion", "fala", "Na Pista da Velocidade Constante você programa um carrinho para refazer um gráfico de posição por tempo."], ["altair", "aponta", "Se a velocidade não muda, o gráfico é uma reta. Quanto mais inclinada, mais rápido o carrinho."]],
          fe: [["orion", "comemora", "Reta sobre reta. O carrinho passou em cada ponto na hora marcada."], ["pi", "", "Programei velocidade zero e o gráfico ficou deitado. Tecnicamente, acertei um."]] },
        { j: "grafico", p: 1, n: "Ladeira da Aceleração", x: 84, y: 57,
          ab: [["altair", "pensa", "Na Ladeira da Aceleração a velocidade muda o tempo todo, e o gráfico de posição vira uma curva."], ["orion", "fala", "Aceleração constante desenha uma parábola. É a manivela que está no fim dessa ladeira."]],
          fe: [["altair", "comemora", "Curva refeita! A Manivela das Curvas é nossa."], ["pi", "", "Desci a ladeira acelerando. Foi uma parábola e também um susto."]] }
      ] },
    { id: "impulso", cap: 2, mapa: 1, n: "Impulso", sub: "Física · Mecânica na prática", cr: "Manivela do Movimento", cor: "#F2B94B", gx: 54, gy: 46,
      intro: [["nar", "", "Nota da Enciclopédia: Impulso é o planeta dos lançamentos. Foguetes, canhões de festa, sondas. Tudo ali sobe. Desde o Barão, nem tudo volta para onde devia."],
        ["orion", "fala", "A base de lançamento seguia um gabarito: \"ângulo de sempre, força de sempre\". Aí mudaram o alvo de lugar."],
        ["selene", "aponta", "A Máquina-Mestra calcula trajetórias. Para girar a manivela, alguém precisa entender de vetor, de lançamento e de órbita."],
        ["pi", "", "Fui lançado por engano hoje cedo. Dei uma volta completa no planeta. Recomendo a vista, e só a vista."]],
      fim: [["orion", "comemora", "Trajetórias calculadas de novo. A sonda de abastecimento entrou em órbita na primeira tentativa."],
        ["selene", "fala", "Vetor somado ponta com cauda, ângulo escolhido, velocidade certa. Nenhuma dessas coisas vinha no gabarito."],
        ["bar", "", "Está bem, está bem. Mas a resposta do último planeta é comprida demais para alguém aprender. Aposto a minha cartola."],
        ["pi", "", "Aceito a aposta. Sempre quis uma cartola. Não tenho cabeça, mas dou um jeito."]],
      cont: [
        { j: "vetores", p: 0, n: "Porto dos Vetores", x: 13, y: 61,
          ab: [["selene", "fala", "No Porto dos Vetores você leva a sonda até o planeta somando vetores, um depois do outro, ponta com cauda."], ["orion", "aponta", "A ordem da soma não muda o destino. Muda só o caminho."]],
          fe: [["selene", "comemora", "Sonda no planeta. Resultante conferida."], ["pi", "", "Somei três vetores e voltei para onde estava. Chamam isso de resultante nula. Eu chamo de passeio."]] },
        { j: "vetores", p: 1, n: "Cinturão dos Asteroides", x: 34, y: 35,
          ab: [["selene", "pensa", "No Cinturão dos Asteroides o caminho importa. A soma é a mesma, mas tem pedra no meio."], ["pi", "", "Então eu troco a ordem dos vetores para desviar?"], ["selene", "fala", "Exatamente. Mesmo destino, outra rota."]],
          fe: [["selene", "comemora", "Atravessamos sem um arranhão."], ["pi", "", "Um asteroide passou a dois pixels de mim. Vou contar que foram dois quilômetros."]] },
        { j: "canhao", p: 0, n: "Bateria da Colina", x: 46, y: 51,
          ab: [["orion", "fala", "Na Bateria da Colina você escolhe o ângulo e a velocidade do disparo para acertar o alvo, com a gravidade da Terra."], ["altair", "aponta", "Sem ar e em terreno plano, 45 graus dá o maior alcance. Com muro ou penhasco, a conta muda."]],
          fe: [["orion", "comemora", "Alvo atingido. A parábola passou por cima do muro com folga."], ["pi", "", "Errei o primeiro tiro por pouco. O segundo, por muito. Estou calibrando."]] },
        { j: "canhao", p: 1, n: "Campo dos Quatro Mundos", x: 64, y: 40,
          ab: [["altair", "fala", "No Campo dos Quatro Mundos a gravidade muda: Lua, Marte, Júpiter. O mesmo disparo vai mais longe onde a gravidade é menor."], ["orion", "pensa", "Na Lua, quase seis vezes mais longe. Em Júpiter, bem mais perto."]],
          fe: [["altair", "comemora", "Acertamos nos quatro mundos."], ["pi", "", "Em Júpiter a bala mal saiu do canhão. Na Terra foi tranquilo: planeta praticamente inofensivo."]] },
        { j: "orbita", p: 0, n: "Rampa de Lançamento", x: 69, y: 66,
          ab: [["altair", "aponta", "Da Rampa de Lançamento você escolhe a velocidade para entrar em órbita. Devagar demais, cai. Rápido demais, vai embora."], ["orion", "fala", "Na velocidade certa, a órbita é um círculo. Um pouco acima, vira elipse."]],
          fe: [["altair", "comemora", "Órbita circular fechada. Volta completa sem gastar combustível."], ["pi", "", "Estou caindo em volta do planeta sem nunca chegar no chão. Disseram que isso é orbitar. Parece a minha lista de tarefas."]] },
        { j: "orbita", p: 1, n: "Estação da Elipse", x: 91, y: 58,
          ab: [["orion", "pensa", "A manivela está na Estação da Elipse, lá no ponto mais distante da órbita."], ["altair", "fala", "Para chegar lá é preciso lançar mais rápido que o círculo e mais devagar que o escape. Nesse intervalo mora a elipse."]],
          fe: [["orion", "comemora", "Encaixe perfeito na estação. A Manivela do Movimento é nossa!"], ["pi", "", "Passei da velocidade de escape num dos testes. Mandem lembranças, eu volto num cometa."]] }
      ] },
    { id: "faisca", cap: 2, mapa: 1, n: "Faísca", sub: "Física · Eletricidade, ondas e luz", cr: "Manivela da Luz", cor: "#8FA2FF", gx: 73, gy: 62,
      intro: [["nar", "", "Nota da Enciclopédia: Faísca é o planeta que ilumina os outros três. Quando ele apaga, a galáxia inteira procura o interruptor."],
        ["castor", "fala", "A usina seguia um gabarito de ligações. Queimou um resistor, e o gabarito não dizia o que fazer quando algo queima."],
        ["rigel", "aponta", "A Máquina-Mestra daqui precisa de três coisas: corrente certa, onda certa e luz no lugar certo."],
        ["bar", "", "Último planeta, senhores. Tenho aqui o gabarito definitivo, edição de luxo, capa dura. Ninguém vai aprender isso tudo."],
        ["pi", "", "Probabilidade de a gente aprender isso tudo: já calculei esse tipo de coisa antes. Eu sempre erro para menos."]],
      fim: [["castor", "comemora", "Corrente passando, onda afinada, laser no alvo. Faísca acendeu, e com ela os outros três planetas."],
        ["nar", "", "Nota da Enciclopédia: a Gabaritos S.A. faliu numa quinta-feira. Ninguém comprou mais resposta. Todo mundo queria fazer."], ["pi", "", "Eu nunca consegui entender as quintas-feiras. Esta foi a primeira de que gostei."],
        ["bar", "", "Perdi a empresa e a cartola. Mas confesso: resolvi um circuito sozinho ontem. Foi... agradável. Não contem para ninguém."],
        ["atlas", "comemora", "Quatro manivelas girando! E dessa vez ninguém leu a resposta: a tripulação fez."],
        ["pi", "", "Fiquei com a cartola. Probabilidade de ela cair: 100%. Vou usar assim mesmo."]],
      cont: [
        { j: "circuito", p: 0, n: "Oficina dos Resistores", x: 13, y: 60,
          ab: [["castor", "fala", "Na Oficina dos Resistores você monta o circuito para passar exatamente a corrente pedida."], ["aurora", "aponta", "Corrente é tensão dividida por resistência. Em série, as resistências se somam e a corrente diminui."]],
          fe: [["castor", "comemora", "Corrente no valor certo. Nem um ampere a mais."], ["pi", "", "Coloquei resistores até a corrente desistir. Depois tirei alguns. Ciência é isso."]] },
        { j: "circuito", p: 1, n: "Usina em Paralelo", x: 27, y: 38,
          ab: [["aurora", "fala", "Na Usina em Paralelo a corrente tem mais de um caminho. Em paralelo, a resistência total fica menor que a menor delas."], ["castor", "pensa", "Misturando série e paralelo dá para chegar em quase qualquer valor. É o quebra-cabeça da usina."]],
          fe: [["aurora", "comemora", "Usina ligada! Série onde precisava segurar, paralelo onde precisava soltar."], ["pi", "", "A corrente se dividiu em dois caminhos e depois se juntou. Fiquei com inveja da organização."]] },
        { j: "ondas", p: 0, n: "Praia das Ondas Simples", x: 44, y: 75,
          ab: [["rigel", "fala", "Na Praia das Ondas Simples você reproduz a onda-alvo mexendo em três botões: amplitude, frequência e fase."], ["vega", "aponta", "Amplitude é a altura, frequência é quantas vezes ela se repete, fase é onde ela começa."]],
          fe: [["rigel", "comemora", "Onda sobre onda, sem sobrar diferença."], ["pi", "", "Acertei a amplitude e a frequência e errei a fase. A onda era a mesma, só chegou atrasada. Como eu."]] },
        { j: "ondas", p: 1, n: "Conservatório de Fourier", x: 52, y: 35,
          ab: [["rigel", "pensa", "No Conservatório de Fourier a onda-alvo é esquisita, cheia de degraus. Ela é feita de várias ondas simples somadas."], ["vega", "fala", "É a ideia de Fourier: quase qualquer forma de onda pode ser montada somando senoides."]],
          fe: [["vega", "comemora", "Três senoides somadas e a onda esquisita apareceu inteira."], ["pi", "", "Descobri que eu também sou uma soma de ondas simples. Algumas fora de fase."]] },
        { j: "raio", p: 0, n: "Salão dos Espelhos", x: 68, y: 54,
          ab: [["nova", "fala", "No Salão dos Espelhos você posiciona espelhos para levar o laser até os alvos."], ["vega", "aponta", "Na reflexão, o ângulo de saída é igual ao de chegada. Com isso dá para prever cada desvio."]],
          fe: [["nova", "comemora", "Laser no alvo, usando menos espelhos que o permitido."], ["pi", "", "O laser passou por mim e eu refleti sobre a vida. Era para refletir o laser."]] },
        { j: "raio", p: 1, n: "Farol do Laser", x: 84, y: 57,
          ab: [["nova", "pensa", "O Farol do Laser guarda a última manivela. São vários alvos e poucos espelhos."], ["bar", "", "Eu tenho o gabarito desse também! Ah, não. Vendi a última cópia para mim mesmo."], ["nova", "fala", "Então fazemos do jeito de sempre: pensando."]],
          fe: [["nova", "comemora", "Todos os alvos acesos. A Manivela da Luz é nossa!"], ["pi", "", "Probabilidade de o Barão tentar de novo: alta. Probabilidade de a gente saber fazer: agora, altíssima."]] }
      ] }
  ];
  // ---------- Capítulo 3 · A Prova que Nunca Acaba (fases vencidas com flashcards, questões e simulados)
  var PROLOGO3 = [
    ["nar", "", "Nota da Enciclopédia de Bordo: existem três coisas infinitas. O universo, as casas decimais de π e a fila da Banca Examinadora Universal. Sobre o universo ainda há dúvida."],
    ["atlas", "fala", "Tripulação, recebemos uma convocação oficial. Papel timbrado, três vias, letra miúda no verso."],
    ["ban", "", "Atenção, galáxia. Aqui fala a Banca Examinadora Universal. Somos três e decidimos por unanimidade, depois de discordar bastante. Está aberta a Prova que Nunca Acaba."],
    ["ban", "", "Planeta que não entregar a folha no prazo será reprovado e convertido em estacionamento de carteiras escolares. O prazo é ontem."],
    ["pi", "", "Li o edital. São quatrocentas páginas. A página 399 diz \"não entre em pânico\". A página 400 explica por que você deveria."],
    ["ent", "", "Conheço a Banca. Fui estagiário lá por dois milhões de anos. Eles não reprovam por maldade: reprovam por hábito."],
    ["bar", "", "Eu vendia gabarito para essa prova! Nunca funcionou. As perguntas mudam toda vez que alguém decora a resposta."],
    ["lyra", "pensa", "Então só passa quem lembra de verdade, pensa sob pressão e não trava com o relógio correndo."],
    ["iris", "aponta", "Quatro planetas, quatro selos: Memória, Raciocínio, Tempo e Aprovação. Com os quatro, a Banca é obrigada a encerrar a prova."],
    ["atlas", "comemora", "Então a gente revisa, resolve e simula. Toalhas na mochila, lápis apontado. Pi, abre o caderno!"],
    ["pi", "", "Abrindo. Aviso legal: neste capítulo conta tudo o que você já fez em Revisar e em Simulados. A Banca não sabe disso. Não contem."]
  ];
  var PLANETAS3 = [
    { id: "lembrete", cap: 3, mapa: 1, vb: "conquistado", n: "Lembrete", sub: "Revisão · Flashcards", cr: "Selo da Memória", cor: "#5CC8C8", gx: 15, gy: 50,
      intro: [["nar", "", "Nota da Enciclopédia: em Lembrete, tudo o que alguém esquece vai parar numa gaveta. O planeta tem mais gavetas do que habitantes, e os habitantes vivem procurando as chaves."],
        ["spica", "estudo", "A Banca passou por aqui e esvaziou a memória de todo mundo. Ninguém lembra a fórmula que estudou na semana passada."],
        ["iris", "fala", "O remédio é revisão espaçada: rever o card um pouco antes de esquecer. Cada acerto empurra a próxima revisão para mais longe."],
        ["pi", "", "Eu lembro de tudo. Só não lembro onde guardei."]],
      fim: [["spica", "comemora", "Selo da Memória conquistado! As gavetas de Lembrete estão abertas e etiquetadas."],
        ["ban", "", "Registramos, com desgosto unânime, que este planeta lembrou. Seguimos para o próximo item da pauta."],
        ["pi", "", "Lembrei onde guardei a minha toalha. Estava comigo o tempo todo. Constrangedor."]],
      cont: [
        { m: "cv", v: 10, n: "Estante dos Rascunhos", x: 16, y: 48,
          ab: [["spica", "aponta", "Na Estante dos Rascunhos ficam os primeiros cards. Dez já acordam a memória do planeta."], ["iris", "fala", "Vire o card, responda de cabeça e só depois confira. Olhar a resposta antes não conta como lembrar."]],
          fe: [["spica", "comemora", "Dez cards vistos. A estante parou de ranger."], ["pi", "", "Acertei um card sobre mim mesmo. Fiquei orgulhoso e desconfiado."]] },
        { m: "cv", v: 30, n: "Corredor das Gavetas", x: 37, y: 72,
          ab: [["mira", "fala", "O Corredor das Gavetas é comprido. Trinta cards para chegar do outro lado."], ["spica", "estudo", "Marque com honestidade se foi fácil ou difícil. É isso que decide quando o card volta."]],
          fe: [["mira", "comemora", "Trinta cards no baralho. Apostei que a gente chegava antes do almoço e ganhei."], ["pi", "", "Uma gaveta tinha um card escrito \"lembrar de revisar\". Achei profundo."]] },
        { m: "cd", v: 5, n: "Sala do Eco", x: 49, y: 43,
          ab: [["iris", "pensa", "Na Sala do Eco o card só fica quieto depois de acertado várias vezes, em dias diferentes. É o que chamamos de dominado."], ["hadar", "fala", "Cinco cards dominados abrem a porta. Não dá para apressar: memória boa leva dias."]],
          fe: [["iris", "comemora", "Cinco cards dominados. O eco parou de repetir as mesmas perguntas."], ["pi", "", "O eco me respondeu certo antes de eu perguntar. Vou tratar como coincidência."]] },
        { m: "cv", v: 60, n: "Biblioteca Esquecida", x: 74, y: 74,
          ab: [["spica", "fala", "A Biblioteca Esquecida guarda sessenta cards de assuntos que o planeta jurava que sabia."], ["mira", "pensa", "Quanto mais aulas você conclui, mais cards entram no baralho. A biblioteca cresce junto com você."]],
          fe: [["spica", "comemora", "Sessenta cards vistos. A biblioteca voltou a ter leitores."], ["nar", "", "Nota da Enciclopédia: esquecer é normal. A curva do esquecimento desce rápido no primeiro dia e devagar depois. Revisar é subir de volta antes de escorregar."]] },
        { m: "cd", v: 20, n: "Cúpula da Lembrança", x: 84, y: 42,
          ab: [["iris", "aponta", "O selo está na Cúpula da Lembrança. Vinte cards dominados, do tipo que você responde dormindo."], ["ban", "", "Informamos que dormir durante a prova é proibido pelo artigo 12. Sonhar com a resposta é permitido pelo artigo 13."]],
          fe: [["iris", "comemora", "Vinte cards dominados! O Selo da Memória é nosso."], ["pi", "", "Dominei o card que pergunta quanto vale π. Respondi com o meu nome completo. Demorou."]] }
      ] },
    { id: "rascunho", cap: 3, mapa: 1, vb: "conquistado", n: "Rascunho", sub: "Questões comentadas · Raciocínio", cr: "Selo do Raciocínio", cor: "#B5D56A", gx: 37, gy: 64,
      intro: [["nar", "", "Nota da Enciclopédia: Rascunho é um planeta feito de papel de rascunho. Chove borracha às terças. Os moradores resolvem tudo por escrito, inclusive o que vão jantar."],
        ["sirius", "fala", "A Banca proibiu rascunho aqui. Disse que resposta boa já nasce pronta. O planeta parou de pensar."],
        ["deneb", "pensa", "Resposta pronta foi o negócio do Barão, e a gente viu no que deu. Pensar deixa rastro, e o rastro é o rascunho."],
        ["bar", "", "Sem ressentimentos. Hoje eu só vendo lápis."]],
      fim: [["sirius", "comemora", "Selo do Raciocínio conquistado! Rascunho voltou a rabiscar."],
        ["ban", "", "Constatamos raciocínio em quantidade acima do permitido. Dois de nós acharam admirável. O terceiro vai pensar no assunto, o que é irônico."],
        ["pi", "", "Li um comentário de questão até o fim e entendi por que eu tinha errado. Foi a coisa mais adulta que eu já fiz."]],
      cont: [
        { m: "qr", v: 10, n: "Mesa do Primeiro Risco", x: 17, y: 48,
          ab: [["sirius", "aponta", "Na Mesa do Primeiro Risco bastam dez questões respondidas. Use o modo tutorado: ele mostra o comentário logo depois de cada uma."], ["deneb", "fala", "Leia o comentário mesmo quando acertar. Às vezes a gente acerta pelo motivo errado."]],
          fe: [["sirius", "comemora", "Dez questões respondidas. O primeiro risco no papel é sempre o mais difícil."], ["pi", "", "Acertei uma por eliminação. Eliminei as que pareciam antipáticas."]] },
        { m: "qr", v: 30, n: "Ponte das Alternativas", x: 32, y: 66,
          ab: [["deneb", "fala", "A Ponte das Alternativas tem cinco caminhos e só um chega do outro lado. Trinta questões para atravessar."], ["sirius", "pensa", "Antes de olhar as alternativas, tente prever a resposta. Assim elas não te empurram."]],
          fe: [["deneb", "comemora", "Trinta questões. A ponte aguentou o peso das nossas dúvidas."], ["pi", "", "Caí da ponte na alternativa C. Mandem lembranças ao Barão."]] },
        { m: "qa", v: 25, n: "Oficina do Erro", x: 49, y: 38,
          ab: [["sirius", "fala", "Na Oficina do Erro a gente conserta o que errou. Aqui contam vinte e cinco questões acertadas."], ["spica", "estudo", "Refaça as erradas no fim de cada sessão. O erro que você entende hoje é o acerto de amanhã."]],
          fe: [["spica", "comemora", "Vinte e cinco acertos. A oficina está sem serviço, e isso é ótimo."], ["nar", "", "Nota da Enciclopédia: errar numa questão comentada custa pouco e ensina muito. É a única loja da galáxia em que o defeito sai de graça."]] },
        { m: "qr", v: 60, n: "Vale dos Enunciados", x: 68, y: 70,
          ab: [["deneb", "aponta", "No Vale dos Enunciados os textos são longos de propósito. Sessenta questões respondidas para cruzar."], ["sirius", "fala", "Sublinhe o que o enunciado pede antes de fazer conta. Metade dos erros é responder outra pergunta."]],
          fe: [["deneb", "comemora", "Sessenta questões. A gente aprendeu a ler o que está escrito, e não o que queria que estivesse."], ["pi", "", "Um enunciado tinha três parágrafos e a pergunta era \"quanto é 2 + 2\". Respeito a ousadia."]] },
        { m: "qa", v: 50, n: "Torre da Justificativa", x: 86, y: 50,
          ab: [["sirius", "pensa", "O selo está na Torre da Justificativa. Cinquenta questões acertadas, sabendo explicar o porquê."], ["ban", "", "Lembramos que \"porque sim\" não é justificativa. Usamos essa por séculos e fomos advertidos."]],
          fe: [["sirius", "comemora", "Cinquenta acertos! O Selo do Raciocínio é nosso."], ["pi", "", "Justifiquei uma resposta com \"confia\". Não aceitaram. Justo."]] }
      ] },
    { id: "ponteiro", cap: 3, mapa: 1, vb: "conquistado", n: "Ponteiro", sub: "Simulados · Prova com tempo", cr: "Selo do Tempo", cor: "#E97B6B", gx: 60, gy: 46,
      intro: [["nar", "", "Nota da Enciclopédia: Ponteiro é um planeta-relógio. Um dia ali dura exatamente o tempo de uma prova, e ninguém nunca perguntou qual prova."],
        ["orion", "fala", "A Banca adiantou todos os relógios. Agora todo mundo entrega a folha em branco, de tanto olhar para o ponteiro."],
        ["aurora", "acao", "Tempo se treina igual a força: com carga parecida com a do dia. Simulado é isso."],
        ["pi", "", "Faltam cinco minutos. Sempre faltam cinco minutos neste planeta. É exaustivo."]],
      fim: [["orion", "comemora", "Selo do Tempo conquistado! Os relógios de Ponteiro voltaram a andar na velocidade de sempre."],
        ["ban", "", "Verificamos que o candidato terminou no prazo. Isso não acontecia desde a fundação da Banca. Não temos formulário para esse caso."],
        ["ent", "", "Eu tenho. Formulário 42-B. Preencho com prazer."]],
      cont: [
        { m: "sm", v: 1, n: "Praça do Primeiro Sinal", x: 14, y: 51,
          ab: [["orion", "aponta", "Na Praça do Primeiro Sinal toca o sino e a prova começa. Um simulado completo, do início ao fim, sem pausar."], ["aurora", "fala", "Não importa a nota do primeiro. Importa descobrir quanto tempo você gasta por questão."]],
          fe: [["orion", "comemora", "Primeiro simulado entregue. Agora a gente tem um número para melhorar."], ["pi", "", "Terminei com dois minutos de sobra e usei os dois para me arrepender de uma resposta."]] },
        { m: "sm", v: 2, n: "Escadaria dos Minutos", x: 36, y: 71,
          ab: [["aurora", "fala", "Na Escadaria dos Minutos cada degrau é uma questão. Dois simulados concluídos para subir."], ["orion", "pensa", "Passe pelas fáceis primeiro. Questão difícil no começo rouba o tempo das que você sabia."]],
          fe: [["aurora", "comemora", "Dois simulados. A escada ficou mais curta, ou a gente ficou mais rápida."], ["pi", "", "Pulei uma questão e voltei depois. Ela ainda estava lá. Achei que ia se resolver sozinha."]] },
        { m: "sb", v: 1, n: "Relojoaria da Calma", x: 50, y: 42,
          ab: [["aurora", "aponta", "Na Relojoaria da Calma só passa quem termina um simulado com pelo menos 70% de acerto."], ["rigel", "fala", "Respire antes de cada questão. Pressa dá a sensação de velocidade e tira ponto."]],
          fe: [["rigel", "comemora", "Setenta por cento com o relógio correndo. Os relojoeiros aplaudiram em ritmo perfeito."], ["nar", "", "Nota da Enciclopédia: em Ponteiro, \"manter a calma\" é uma profissão regulamentada. Paga bem e exige estágio."]] },
        { m: "sm", v: 4, n: "Estação do Último Trem", x: 67, y: 78,
          ab: [["orion", "fala", "A Estação do Último Trem só abre para quem tem quatro simulados no histórico."], ["aurora", "pensa", "Depois de cada um, olhe quais assuntos derrubaram a nota. É ali que a próxima semana de estudo deve ir."]],
          fe: [["orion", "comemora", "Quatro simulados. O trem saiu no horário, e a gente estava dentro."], ["pi", "", "Perdi o trem anterior por causa de uma questão de fração. Hoje eu e a fração nos respeitamos."]] },
        { m: "sb", v: 3, n: "Torre do Meio-Dia", x: 87, y: 42,
          ab: [["aurora", "aponta", "O selo está na Torre do Meio-Dia. Três simulados com 70% ou mais."], ["ban", "", "Avisamos que o tempo regulamentar se encerra em cinco minutos. Avisamos isso há novecentos anos e pretendemos continuar."]],
          fe: [["aurora", "comemora", "Três simulados acima de 70%! O Selo do Tempo é nosso."], ["pi", "", "O ponteiro parou para me ver passar. Ou quebrou. Prefiro a primeira versão."]] }
      ] },
    { id: "gabinete", cap: 3, mapa: 1, vb: "conquistado", n: "Gabinete", sub: "Prova final · A Banca", cr: "Selo da Aprovação", cor: "#D8D4E8", gx: 80, gy: 62,
      intro: [["nar", "", "Nota da Enciclopédia: Gabinete é a sede da Banca Examinadora Universal. O planeta inteiro é uma sala de espera. A recepção fica no polo norte e a senha chamada no momento é a de número 7."],
        ["lyra", "fala", "É aqui que a prova termina. Ou não termina, que é o problema."],
        ["ban", "", "Candidatos, sentem-se. A prova tem infinitas questões. Para ser aprovado, basta responder a todas."],
        ["ent", "", "Há uma brecha. Regulamento, anexo 9, rodapé: a prova se encerra se o candidato demonstrar que não precisa mais dela."],
        ["pi", "", "Probabilidade de a Banca ter lido o próprio rodapé: baixíssima. Gosto das nossas chances."]],
      fim: [["nar", "", "Nota da Enciclopédia: a Prova que Nunca Acaba acabou numa sexta-feira, às 17h59. A Banca alegou que foi coincidência com o fim do expediente."],
        ["ban", "", "Por unanimidade, e com um voto de protesto que retiramos em seguida, declaramos esta galáxia aprovada. Não haverá estacionamento."],
        ["ban", "", "Confessamos uma coisa. Nunca soubemos as respostas. Só sabíamos fazer as perguntas. Podemos assistir às aulas?"],
        ["lyra", "comemora", "Podem. Tem lugar na primeira fila, e ninguém aqui reprova por hábito."],
        ["atlas", "comemora", "Quatro selos! Lembramos, pensamos, corremos contra o relógio e passamos. Tripulação aprovada."],
        ["pi", "", "Guardei a folha de respostas de lembrança. Está em branco no verso. Vou desenhar uma baleia e um vaso de petúnias."]],
      cont: [
        { m: "qr", v: 100, n: "Sala de Espera Infinita", x: 21, y: 55,
          ab: [["lyra", "aponta", "Na Sala de Espera Infinita a senha só anda para quem já respondeu cem questões."], ["hadar", "fala", "Cem parece muito. Em sessões de dez, são dez tardes. Navegação longa se faz por trechos."]],
          fe: [["lyra", "comemora", "Cem questões respondidas. Chamaram a nossa senha."], ["pi", "", "Era a senha 8. Esperei por ela a vida inteira, que no meu caso são três capítulos."]] },
        { m: "cd", v: 40, n: "Arquivo das Fórmulas", x: 44, y: 74,
          ab: [["iris", "fala", "O Arquivo das Fórmulas confere a memória: quarenta cards dominados."], ["spica", "estudo", "Quem revisou um pouco todo dia chega aqui sem perceber. Quem deixou para a véspera chega suando."]],
          fe: [["iris", "comemora", "Quarenta cards dominados. O arquivista carimbou sem levantar os olhos, o que aqui é elogio."], ["ent", "", "Reconheço esse carimbo. Fui eu que treinei o rapaz."]] },
        { m: "sb", v: 5, n: "Plenário dos Três", x: 60, y: 40,
          ab: [["orion", "aponta", "No Plenário dos Três a Banca assiste. São cinco simulados com 70% ou mais."], ["ban", "", "Observaremos em silêncio. Um de nós tosse. Outro vira páginas com força. É parte da avaliação."]],
          fe: [["orion", "comemora", "Cinco simulados acima de 70%. A Banca parou de tossir."], ["pi", "", "O terceiro examinador cochilou. Marquei como voto a favor."]] },
        { m: "qa", v: 100, n: "Mesa do Último Carimbo", x: 86, y: 50,
          ab: [["lyra", "pensa", "A última mesa pede cem questões acertadas. É a prova de que a prova não é mais necessária."], ["atlas", "fala", "Então é só continuar fazendo o que a gente fez até aqui. Uma de cada vez."]],
          fe: [["lyra", "comemora", "Cem acertos! O Selo da Aprovação é nosso."], ["ban", "", "O carimbo desceu. Fez um barulho que não ouvíamos há eras. Era o som de terminar."]] }
      ] }
  ];
  PLANETAS = PLANETAS.concat(PLANETAS2).concat(PLANETAS3);
  var CAPS = [
    { id: 1, h: "", k: "Capítulo 1", n: "O Arredondamento Universal", d: "Seis planetas, seis cristais. Cada continente é uma fase, vencida com as aulas lidas e a maior parte dos exercícios.", pl: "Seis planetas, seis cristais. Cada um reúne as fases de uma área de estudo.", prol: PROLOGO, pk: "prologo", como: "Cada fase pede as aulas lidas e 60% dos exercícios. Com 80% são duas estrelas; com todos, três." },
    { id: 2, h: "c2", k: "Capítulo 2", n: "O Barão do Gabarito", d: "Quatro planetas, quatro manivelas. Aqui não basta ler: cada fase se vence jogando cinco desafios do Arcade.", pl: "Quatro planetas, quatro manivelas. Cada um reúne jogos do Arcade de um assunto.", prol: PROLOGO2, pk: "prologo2", como: "Cada fase pede cinco desafios vencidos num jogo do Arcade." },
    { id: 3, h: "c3", k: "Capítulo 3", n: "A Prova que Nunca Acaba", d: "Quatro planetas, quatro selos. Cada fase é uma meta de revisão, de questões ou de simulados, e conta tudo o que você já fez.", pl: "Quatro planetas, quatro selos: memória, raciocínio, tempo e a prova final.", prol: PROLOGO3, pk: "prologo3", como: "Cada fase é uma meta em Revisar ou em Simulados. O que você já fez conta." }];
  // metas do Capítulo 3, lidas do que a plataforma já guarda (flashcards, questões e simulados)
  var MET = { cv: { t: "Flashcards vistos", u: "cards vistos", ir: "flashcards/", bt: "Abrir os flashcards", d: "Cada card que você vira em Revisar conta. Entram no baralho os cards das aulas já concluídas." },
    cd: { t: "Flashcards dominados", u: "cards dominados", ir: "flashcards/", bt: "Abrir os flashcards", d: "Um card fica dominado depois de acertado várias vezes, em dias diferentes. Não dá para fazer tudo numa tarde." },
    qr: { t: "Questões respondidas", u: "questões respondidas", ir: "questoes/", bt: "Abrir as questões", d: "Conta cada questão diferente respondida em Simulados, no modo tutorado ou no modo simulado." },
    qa: { t: "Questões acertadas", u: "questões acertadas", ir: "questoes/", bt: "Abrir as questões", d: "Conta cada questão diferente que você já acertou pelo menos uma vez em Simulados." },
    sm: { t: "Simulados concluídos", u: "simulados", ir: "questoes/", bt: "Montar um simulado", d: "Conta cada sessão terminada no modo simulado, com o tempo marcado." },
    sb: { t: "Simulados com 70% ou mais", u: "simulados com 70%+", ir: "questoes/", bt: "Montar um simulado", d: "Conta cada simulado terminado com pelo menos 70% de acerto. O histórico guarda os 30 mais recentes." } };
  function metV(m) { var o = (A.ls && A.ls()) || {}, n = 0, k; if (m === "cv") return Object.keys(o.cards || {}).length;
    if (m === "cd") { for (k in o.cards || {}) if (o.cards[k].b >= 4) n++; return n; }
    if (m === "qr") return Object.keys(o.resp || {}).length; if (m === "qa") { for (k in o.resp || {}) if (o.resp[k][1] > 0) n++; return n; }
    (o.hist || []).forEach(function (h) { if (h.modo === "simulado" && h.n && (m === "sm" || h.ok / h.n >= 0.7)) n++; }); return n; }
  function capDe(P) { return CAPS[(P.cap || 1) - 1]; }
  function plsDe(cap) { return PLANETAS.filter(function (P) { return (P.cap || 1) === cap; }); }
  function vb(P) { return " " + (P.vb || (P.cap === 2 ? "recuperada" : "recuperado")); }
  function rec(P) { return esc(P.cr) + vb(P); }
  function mapaSrc(P) { return IMG + (P.cap > 1 && !P.mapa ? "galaxia2.webp" : "mapa-" + P.id + ".webp"); }
  // progresso do Arcade (mesma fusão que o arcade.js faz: aparelho + conta)
  function arcP() { var a = {}, b = {}, o = {}; try { a = JSON.parse(localStorage.getItem("pt_arc") || "{}") || {}; } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) b = G.J().arc || {}; } catch (e) {}
    [a, b].forEach(function (s) { for (var k in s) { if (k === "_abre") { o._abre = o._abre || {}; for (var q in s._abre) o._abre[q] = 1; continue; } o[k] = o[k] || {}; for (var f in s[k]) o[k][f] = Math.max(o[k][f] || 0, s[k][f]); } }); return o; }
  function abreJogo(id) { var P = arcP(); if (P._abre && P._abre[id]) return; P._abre = P._abre || {}; P._abre[id] = 1; try { localStorage.setItem("pt_arc", JSON.stringify(P)); } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.arc = P; G.salva(j); } } catch (e) {} }
  // ---------- Motor
  var NOME = { pi: "Pi", ent: "Ludovico Entropius", nar: "Enciclopédia de Bordo", bar: "Barão do Gabarito", ban: "Banca Examinadora Universal", iris: "Íris", orion: "Órion", sirius: "Sírius" }, R, A, IMG;
  var ARC = [["reta", /fra[çc]|decima/i], ["balanca", /[áa]lgebra: exp|equa[çc][õo]es e|inteiros/i], ["equacao", /quatro opera|m[úu]ltiplos/i], ["funcao", /^fun[çc]|exponencial|pr[ée]-c[áa]lculo|trigonom/i], ["grafico", /cinem|c[áa]lculo i$/i], ["vetores", /din[âa]mica|mec[âa]nica ·|fundamentos de f|vetor/i], ["canhao", /energia e quant/i], ["orbita", /celeste|gravit|relatividade/i], ["circuito", /eletric|circuito|eletromag/i], ["ondas", /ondas|oscila|óptica$|optica$|m[ée]todos/i], ["raio", /[óo]ptica|radia[çc]/i], ["alvo", /pot[êe]ncias|combinat/i]];
  var JOGO_N = { reta: "Reta numérica", balanca: "Balança", equacao: "Conta secreta", funcao: "Cometa", grafico: "Gráfico vivo", vetores: "Vetores", canhao: "Canhão", orbita: "Órbita", circuito: "Circuito", ondas: "Ondas", raio: "Raio", alvo: "Alvo" };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function est() { var G = window.PT_JG, j = null; try { j = G && G.pronto() ? G.J() : null; } catch (e) {} var o; try { o = JSON.parse(localStorage.getItem("pt_jor") || "{}"); } catch (e) { o = {}; } if (j && j.jor) { for (var k in j.jor) o[k] = o[k] || j.jor[k]; } return o; }
  function marca(k) { var o = est(); o[k] = 1; try { localStorage.setItem("pt_jor", JSON.stringify(o)); } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.jor = o; G.salva(j); } } catch (e) {} }
  function premia(fot, luz, titulo, sub) { var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.gFot = (j.gFot || 0) + fot; G.salva(j); G.obtidos([{ img: "foton", r: 5, q: fot, n: "Fótons" }], titulo, sub); } } catch (e) {} try { if (luz && window.PT_LUZ) window.PT_LUZ(luz); } catch (e) {} }
  // progresso de um continente: aulas lidas e exercícios feitos da disciplina
  function prog(ct) {
    if (ct.m) { var val = metV(ct.m), M = MET[ct.m]; return { ok: val >= ct.v, p: Math.min(1, val / ct.v), la: Math.min(val, ct.v), na: ct.v, fe: 0, ne: 0, aulas: [], met: ct.m, val: val, t: M.t + " · meta " + ct.v }; }
    if (ct.j) { var oa = arcP()[ct.j] || {}, N = [], v = 0, es = 0; for (var q = ct.p * 5; q < ct.p * 5 + 5; q++) { var st = oa[q] || 0; if (st) v++; es += st; N.push({ f: q, s: st }); } return { ok: v === 5, p: v / 5, la: v, na: 5, fe: es, ne: 15, aulas: [], niv: N, arc: ct.j, t: JOGO_N[ct.j] + " · desafios " + (ct.p * 5 + 1) + " a " + (ct.p * 5 + 5) }; }
    var C = A.C, m = C[ct.c] && C[ct.c].modulos[ct.mi]; if (!m) return { ok: 0, p: 0, la: 0, na: 0, fe: 0, ne: 0, aulas: [] };
    var exr = A.exr(), la = 0, fe = 0, ne = 0, L = [];
    for (var i = m.ini; i < m.ini + m.n; i++) { var a = C[ct.c].aulas[i - 1], lida = A.feita(ct.c, i), n = a[6] || 0, f = 0; for (var j = 0; j < n; j++) if (exr[A.ka(ct.c, i) + "-" + j]) f++; if (lida) la++; fe += f; ne += n; L.push({ i: i, t: a[0], lida: lida, f: f, n: n }); }
    var tot = m.n + ne, feito = la + fe, min = Math.ceil(ne * 0.6), lidas = la === m.n, st = !lidas || fe < min ? 0 : fe === ne ? 3 : fe >= Math.ceil(ne * 0.8) ? 2 : 1, px = null;
    // próximo passo da fase: primeiro o que falta ler; depois os exercícios, na ordem das aulas
    for (var a1 = 0; a1 < L.length && !px; a1++) if (!L[a1].lida) px = { i: L[a1].i, t: L[a1].t, q: "ler" };
    for (var a2 = 0; a2 < L.length && !px; a2++) if (L[a2].f < L[a2].n) px = { i: L[a2].i, t: L[a2].t, q: "exr" };
    return { ok: st > 0, st: st, min: min, px: px, p: tot ? feito / tot : 0, la: la, na: m.n, fe: fe, ne: ne, aulas: L, t: m.t };
  }
  function planProg(P) { var s = 0, ok = 0, ps = P.cont.map(prog); ps.forEach(function (p) { s += p.p; if (p.ok) ok++; }); return { p: s / P.cont.length, ok: ok, n: P.cont.length, ps: ps }; }
  function retrato(q, pose) {
    if (q === "pi") return IMG + "pi.webp"; if (q === "ent") return IMG + "entropius.webp"; if (q === "bar") return IMG + "barao.webp"; if (q === "nar") return "";
    return R + "personagens/poses/" + q + "_" + (pose || "fala") + ".webp";
  }
  function nomeDe(q) { if (NOME[q]) return NOME[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].n; return q.charAt(0).toUpperCase() + q.slice(1); }
  var PAPEL = { pi: "Robô de bordo", ent: "Auditor-Chefe da Entropia", nar: "Verbete", bar: "Presidente da Gabaritos S.A.", ban: "Três examinadores, um carimbo" };
  function papelDe(q) { if (PAPEL[q]) return PAPEL[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].t || ""; return ""; }
  // ---------- V50: recompensas por planeta (ligadas à loja)
  var REC = { abaco: ["f-pl-abaco", "t-j-abaco"], inercia: ["f-pl-inercia", "t-j-inercia"], parabola: ["f-pl-parabola", "t-j-parabola"], limes: ["f-pl-limes", "t-j-limes"], quanta: ["f-pl-quanta", "t-j-quanta"], horizonte: ["f-pl-horizonte", "t-j-horizonte"], troco: [null, "t-j-troco"], curvatura: [null, "t-j-curvatura"], impulso: [null, "t-j-impulso"], faisca: [null, "t-j-faisca"], lembrete: [null, "t-j-lembrete"], rascunho: [null, "t-j-rascunho"], ponteiro: [null, "t-j-ponteiro"], gabinete: [null, "t-j-gabinete"] };
  function itemLoja(id) { var G = window.PT_JG; try { return (G && G.item && G.item(id)) || { n: "" }; } catch (e) { return { n: "" }; } }
  function soma(fot) { var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.gFot = (j.gFot || 0) + fot; G.salva(j); } } catch (e) {} }
  function entrega(lista, fot, luz, titulo) { var G = window.PT_JG; soma(fot); try { if (G && G.pronto() && G.ganha) G.ganha(lista.concat([["foton", fot]]), titulo); } catch (e) {} try { if (luz && window.PT_LUZ) window.PT_LUZ(luz); } catch (e) {} }
  function trilha(P, g, o) {
    var meio = Math.ceil(g.n / 2), r = REC[P.id], cen = itemLoja(r[0]), tit = itemLoja(r[1]), fim = g.ok === g.n, okM = g.ok >= meio;
    var ck = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function passo(cl, n, rot, t, d) { return '<li class="jw-p ' + cl + '"><span class="jw-st">' + (cl === "ok" ? ck : n) + '</span><span class="jw-tx"><small>' + rot + "</small><b>" + t + "</b><em>" + d + "</em></span></li>"; }
    return '<section class="jw" aria-label="Recompensas do planeta"><div class="jc-cab"><h2>Recompensas</h2><p>Vão para a sua conta e aparecem na Loja.</p></div><ol class="jw-g">'
      + passo(g.ok ? "at" : "", 1, "A cada fase", "40 fótons e 20 de luz", g.ok + " de " + g.n + " fases vencidas")
      + passo(okM ? "ok" : "", 2, "Com " + meio + " fases", "Baú do meio do caminho", "1 Ampulheta estelar e 100 fótons")
      + '<li class="jw-p jw-cr ' + (fim ? "ok" : "") + '"><span class="jw-st">' + (fim ? ck : 3) + '</span><span class="jw-tx"><small>Com as ' + g.n + " fases · " + esc(P.cr) + "</small><b>" + (r[0] ? "Cenário " + esc(cen.n || "exclusivo") : "Título “" + esc(tit.n || "exclusivo") + "”") + "</b><em>" + (r[0] ? "Título “" + esc(tit.n || "exclusivo") + "”, " : "") + '1 Cartão de acesso e 150 fótons</em></span>' + (r[0] ? '<button type="button" class="jw-im" data-jloja="fundo" aria-label="' + (fim ? "Usar na Loja" : "Ver na Loja") + '"><img src="' + R + "personagens/fundos/" + r[0] + '.webp?v=12" alt="" loading="lazy" decoding="async"><u>' + (fim ? "Usar" : "Ver na Loja") + "</u></button>" : '<button type="button" class="jw-bt" data-jloja="tit">Ver títulos</button>') + "</li>"
      + "</ol></section>";
  }
  // ---------- Cena de diálogo (22/12, V49): personagem da cintura para cima no alto da tela, balão com rabicho, entrada própria do vilão
  function cena(falas, fundo, titulo, fim) {
    var ov = document.createElement("div"); ov.className = "jn"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", titulo || "Cena");
    ov.innerHTML = '<div class="jn-bg" style="background-image:url(' + fundo + ')"></div><div class="jn-luz" aria-hidden="true"></div><div class="jn-vil-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>'
      + '<div class="jn-ps jn-esq"></div><div class="jn-ps jn-dir"></div><div class="jn-veu"></div>'
      + '<div class="jn-topo">' + (titulo ? '<p class="jn-tit"><span>Modo História</span>' + esc(titulo) + "</p>" : "<span></span>") + '<button class="jn-pula" type="button">Pular cena <svg viewBox="0 0 24 24"><path d="M6 5l7 7-7 7M13 5l7 7-7 7"/></svg></button></div>'
      + (titulo ? '<div class="jn-ab" aria-hidden="true"><small>Modo História</small><b>' + esc(titulo) + "</b><i></i></div>" : "")
      + '<div class="jn-intro" aria-hidden="true"><small>Auditoria da Entropia</small><b>Ludovico Entropius</b><em>Auditor-Chefe · 13,8 bilhões de anos de serviço</em></div>'
      + '<div class="jn-cx"><div class="jn-cab"><span class="jn-rt"><img alt=""></span><span class="jn-id"><b class="jn-nm"></b><small class="jn-pp"></small></span></div><p class="jn-tx"></p><span class="jn-selo" aria-hidden="true">Arquive-se</span>'
      + '<div class="jn-pe"><button class="jn-volta" type="button" aria-label="Fala anterior"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg></button><span class="jn-pg">' + falas.map(function () { return "<i></i>"; }).join("") + '</span><span class="jn-dica">Continuar <i>▸</i></span></div></div>';
    document.body.appendChild(ov); document.documentElement.classList.add("jn-on");
    var i = -1, tx = ov.querySelector(".jn-tx"), nm = ov.querySelector(".jn-nm"), pp = ov.querySelector(".jn-pp"), rt = ov.querySelector(".jn-rt img"), segs = ov.querySelectorAll(".jn-pg i"), bv = ov.querySelector(".jn-volta"), cx = ov.querySelector(".jn-cx"), tm = null, cheio = true, alvo = "", viuVilao = false;
    var lado = { esq: ov.querySelector(".jn-esq"), dir: ov.querySelector(".jn-dir") }, ult = { esq: "", dir: "" };
    function poe(l, src, q) {
      var el = lado[l]; el.classList.remove("off");
      if (ult[l] === src) { el.classList.add("on"); return; } ult[l] = src;
      el.className = "jn-ps jn-" + l + (q === "pi" ? " e-pi" : q === "ent" || q === "bar" ? " e-ent" : q === "ban" ? " e-ban" : "");
      el.innerHTML = q === "pi" ? '<span class="jn-holo"><img alt="" src="' + src + '"></span>' : '<img alt="" src="' + src + '">';
      void el.offsetWidth; el.classList.add("on");
    }
    function prox() {
      if (!cheio) { clearInterval(tm); tx.textContent = alvo; cheio = true; cx.classList.add("jn-fim"); return; }
      i++; if (i >= falas.length) return sai();
      var f = falas[i], q0 = f[0], q = q0 === "ban" ? "nar" : q0, l = q === "ent" || q === "pi" || q === "bar" ? "dir" : "esq", tipo = q === "nar" || q === "ent" || q === "pi" || q === "bar" ? q : "trip";
      ov.className = "jn t-" + tipo + (i === 0 ? " abre" : "");
      cx.className = "jn-cx q-" + tipo + " l-" + (q === "nar" ? "meio" : l); void cx.offsetWidth; cx.classList.add("entra");
      nm.textContent = nomeDe(q0); pp.textContent = papelDe(q0); cx.classList.toggle("q-ban", q0 === "ban");
      rt.parentNode.hidden = q === "nar" && q0 !== "ban"; if (q0 === "ban") rt.src = IMG + "banca_r.webp"; else if (q !== "nar") rt.src = q === "pi" ? IMG + "pi.webp" : q === "ent" ? IMG + "entropius_r.webp" : q === "bar" ? IMG + "barao_r.webp" : R + "personagens/" + q + "_r.webp";
      for (var s = 0; s < segs.length; s++) segs[s].className = s < i ? "jn-f" : s === i ? "jn-a" : "";
      bv.disabled = i === 0;
      if (q !== "nar") { poe(l, retrato(q, f[1]), q); lado[l === "esq" ? "dir" : "esq"].classList.add("off"); } else { lado.esq.classList.add("off"); if (q0 === "ban") poe("dir", IMG + "banca.webp", "ban"); else lado.dir.classList.add("off"); }
      if (q === "ent" && !viuVilao) { viuVilao = true; ov.classList.add("apresenta"); setTimeout(function () { ov.classList.remove("apresenta"); }, 2300); }
      alvo = f[2]; tx.textContent = ""; cheio = false; var k = 0, red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (red) { tx.textContent = alvo; cheio = true; cx.classList.add("jn-fim"); return; }
      var t0 = performance.now(); clearInterval(tm); tm = setInterval(function () { k = Math.min(alvo.length, Math.floor((performance.now() - t0) / 18)); tx.textContent = alvo.slice(0, k); if (k >= alvo.length) { clearInterval(tm); cheio = true; cx.classList.add("jn-fim"); } }, 30);
    }
    function volta() { if (i <= 0) return; clearInterval(tm); cheio = true; i -= 2; prox(); }
    function tecla(e) { if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); prox(); } else if (e.key === "ArrowLeft") { e.preventDefault(); volta(); } else if (e.key === "Escape") sai(); }
    function sai() { clearInterval(tm); document.removeEventListener("keydown", tecla); ov.classList.add("sai"); document.documentElement.classList.remove("jn-on"); setTimeout(function () { ov.remove(); }, 320); if (fim) { var f2 = fim; fim = null; f2(); } }
    ov.addEventListener("click", function (e) { if (e.target.closest(".jn-pula")) return sai(); if (e.target.closest(".jn-volta")) return volta(); prox(); });
    document.addEventListener("keydown", tecla);
    prox();
  }
  // fila de cenas (uma depois da outra)
  function fila(L, fim) { (function vai(k) { if (k >= L.length) { if (fim) fim(); return; } var c = L[k]; cena(c.f, c.bg, c.t, function () { if (c.dep) c.dep(); vai(k + 1); }); })(0); }
  // ---------- Ilustrações (22/12, estilo aprovado): planetas, galáxia e mapa de cada planeta
  function esfera(P, cl) { return '<img class="jv-es ' + (cl || "") + '" src="' + IMG + "pl-" + (P.es || P.id) + '.webp"' + (P.fil ? ' style="filter:' + P.fil + '"' : "") + ' alt="" decoding="async">'; }
  function cartaGal(c) { return '<img class="jv-gal" src="' + IMG + (c === 3 ? "galaxia3" : c === 2 ? "galaxia2" : "galaxia") + '.webp" alt="" decoding="async">'; }
  function cartaPl(P, g) { return '<img class="jv-pl' + (P.cap > 1 && !P.mapa ? " prov" : "") + '" src="' + mapaSrc(P) + '" alt="" decoding="async"><span class="jv-veu"></span>'; }
  // ---------- Galáxia
  function anel(p, cor) { var r = 46, c = 2 * Math.PI * r; return '<svg class="jg-anel" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" class="t"/><circle cx="50" cy="50" r="' + r + '" class="v" style="stroke:' + cor + ';stroke-dasharray:' + (c * p).toFixed(1) + " " + c.toFixed(1) + '"/></svg>'; }
  function galaxia(main, cap) {
    var CP = CAPS[(cap || 1) - 1], PL = plsDe(CP.id), G = PL.map(planProg), o = est(), tot = 0, okT = 0, nT = 0, cta = "", caps = "", seta = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var pls = PL.map(function (P, k) { var g = G[k]; tot += g.p; okT += g.ok; nT += g.n; var novo = P.cont.some(function (ct, ci) { return g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]; }) || (g.ok === g.n && !o["fim:" + P.id]);
      return '<a class="jg-pl' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="left:' + P.gx + "%;top:" + P.gy + "%;--c:" + P.cor + '"><span class="jg-img">' + anel(g.p, P.cor) + esfera(P, "g") + '</span><span class="jg-rot"><b>' + esc(P.n) + "</b><i>" + g.ok + "/" + g.n + " fases</i>" + (novo ? "<u>Nova cena</u>" : "") + "</span></a>"; }).join("");
    var pct = Math.round(tot / PL.length * 100);
    PL.forEach(function (P, k) { var g = G[k], at = -1, r = REC[P.id] || []; for (var i = 0; i < g.n; i++) if (!g.ps[i].ok) { at = i; break; }
      if (!cta && at >= 0) cta = '<a class="jp-cta" href="#' + P.id + "/" + (at + 1) + '"><small>' + (tot > 0 ? "Continuar a história" : "Começar o capítulo") + "</small><b>" + esc(P.n) + " · " + esc(P.cont[at].n) + "</b>" + seta + "</a>";
      caps += '<a class="jc-c' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="--c:' + P.cor + '"><span class="jc-im"><img' + (P.cap > 1 && !P.mapa ? ' class="prov"' : "") + ' src="' + mapaSrc(P) + '" alt="" loading="lazy" decoding="async">' + esfera(P, "jc-pl") + '</span><span class="jc-tx"><small>Planeta ' + (k + 1) + " · " + esc(P.sub.split(" · ")[0]) + "</small><b>" + esc(P.n) + "</b><em>" + (g.ok === g.n ? rec(P) : esc(P.cr)) + (r[0] ? " · cenário " + esc(itemLoja(r[0]).n) : r[1] ? " · título “" + esc(itemLoja(r[1]).n) + "”" : "") + '</em><span class="jc-pe"><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span><i>' + g.ok + " de " + g.n + " fases</i></span></span></a>"; });
    if (!cta) cta = '<a class="jp-cta" href="#' + PL[0].id + '"><small>Capítulo concluído</small><b>Rever os planetas</b>' + seta + "</a>";
    try { var mm = cta.match(/<b>(.*?)<\/b>/); localStorage.setItem("pt_jor_prox", JSON.stringify({ t: mm ? mm[1] : "", cap: CP.id, h: CP.h || "", ok: okT, tot: nT })); } catch (e) {}
    var tabs = '<nav class="jg-caps" aria-label="Capítulos do Modo História">' + CAPS.map(function (c) { var ok = 0, n = 0; plsDe(c.id).forEach(function (P) { var g = planProg(P); ok += g.ok; n += g.n; }); return '<a href="#' + c.h + '"' + (c === CP ? ' class="on" aria-current="page"' : "") + "><span><small>" + c.k + "</small><b>" + esc(c.n) + "</b></span><i>" + ok + "/" + n + " fases</i></a>"; }).join("") + "</nav>";
    main.innerHTML = '<section class="jg">' + tabs + '<div class="jg-tela">'
      + '<header class="jg-cab"><div class="jg-tx"><p class="jg-k">Modo História · ' + CP.k + "</p><h1>" + esc(CP.n) + '</h1><p class="jg-d">' + CP.d + "</p></div>"
      + '<div class="jh-lado"><div class="jh-pg"><span><b>' + pct + "% do capítulo</b><em>" + okT + " de " + nT + ' fases</em></span><span class="jp-bar"><i style="width:' + pct + '%"></i></span></div><div class="jh-ac">' + cta + '<span class="jh-ls"><button class="jh-ln" type="button" data-prol>Rever o prólogo</button><a class="jh-ln" href="' + R + (CP.id === 3 ? 'flashcards/">Abrir Revisar' : CP.id === 2 ? 'arcade/">Abrir o Arcade' : 'arcade/">Treinar no Arcade') + "</a></span></div></div></header>"
      + '<div class="jg-mapa c' + CP.id + '">' + cartaGal(CP.id) + pls + "</div></div>"
      + '<div class="jc-cab"><h2>Planetas do capítulo</h2><p>' + CP.pl + '</p></div><div class="jc">' + caps + "</div></section>";
    var tp = CP.id === 1 ? "Prólogo" : CP.k + " · Prólogo";
    main.querySelector("[data-prol]").onclick = function () { cena(CP.prol, IMG + "ponte.webp", tp); };
    if (!o[CP.pk]) cena(CP.prol, IMG + "ponte.webp", tp, function () { marca(CP.pk); });
  }
  // ---------- Planeta (mapa de continentes em tela de jogo)
  function planeta(main, P, sel) {
    var o = est(), g = planProg(P), k = PLANETAS.indexOf(P), atual = -1, abre = sel != null && sel >= 0 && sel < P.cont.length;
    for (var i = 0; i < P.cont.length; i++) if (!g.ps[i].ok) { atual = i; break; }
    var prox = atual < 0 ? P.cont.length - 1 : atual;
    var aberto = function (ci) { return ci === 0 || g.ps[ci - 1].ok || (!g.ps[ci].met && (g.ps[ci].ok || g.ps[ci].p > 0)); };
    var pts = P.cont.map(function (c) { return c.x + "," + c.y; }).join(" ");
    var nos = P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe";
      return '<button type="button" class="jp-no ' + cl + '" data-ci="' + ci + '" style="left:' + c.x + "%;top:" + c.y + '%"><span class="jp-md">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : cl === "fe" ? '<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>' : ci + 1) + '</span><span class="jp-nm">' + esc(c.n) + "</span></button>"; }).join("");
    main.innerHTML = '<section class="jp" style="--c:' + P.cor + '"><div class="jp-tela">'
      + '<header class="jp-hud"><div class="jp-id"><a class="jp-vol" href="#' + capDe(P).h + '" aria-label="Voltar para a galáxia"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg></a>' + esfera(P, "cab") + '<div class="jp-tit"><p class="jg-k">' + capDe(P).k + " · Planeta " + (plsDe(P.cap || 1).indexOf(P) + 1) + " · " + esc(P.sub.split(" · ")[0]) + "</p><h1>" + esc(P.n) + "</h1></div></div>"
      + '<div class="jh-lado"><div class="jh-pg"><span><b>' + (g.ok === g.n ? rec(P) : esc(P.cr)) + "</b><em>" + g.ok + " de " + g.n + ' fases</em></span><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span></div>'
      + '<div class="jh-ac"><button class="jp-cta" type="button" data-cont><small>' + (atual < 0 ? "Planeta restaurado" : g.ps[prox].p > 0 || o["ab:" + P.id + ":" + prox] ? "Continuar" : "Próxima fase") + "</small><b>" + esc(P.cont[prox].n) + '</b><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button><span class="jh-ls"><button class="jh-ln" type="button" data-intro>Rever a chegada</button>' + (g.ok === g.n ? '<button class="jh-ln" type="button" data-fim>Rever o desfecho</button>' : "") + "</span></div></div></header>"
      + '<div class="jp-palco">' + '<div class="jp-rol"><div class="jp-mapa">' + cartaPl(P, g) + '<svg class="jp-rota" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" class="tr"/>' + P.cont.map(function (c, ci) { return ci && g.ps[ci - 1].ok ? '<line x1="' + P.cont[ci - 1].x + '" y1="' + P.cont[ci - 1].y + '" x2="' + c.x + '" y2="' + c.y + '" class="ok"/>' : ""; }).join("") + "</svg>" + nos + "</div></div>"
      + '<aside class="jp-pain" aria-live="polite"></aside></div><p class="jp-leg"><em>Toque numa fase do mapa para abrir</em><span><i class="at"></i>Atual</span><span><i class="ab"></i>Aberta</span><span><i class="ok"></i>Vencida</span><span><i class="fe"></i>Bloqueada</span></p></div>'
      + trilha(P, g, o) + '<div class="jc-cab"><h2>Fases</h2><p>Na ordem. ' + capDe(P).como + "</p>" + '</div><ol class="jfs">' + P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe"; return '<li><button type="button" class="jf-c ' + cl + '" data-fi="' + ci + '"><span class="jf-n">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : cl === "fe" ? '<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>' : ci + 1) + '</span><span class="jf-t"><b>' + esc(c.n) + "</b><small>" + esc(p.t || "") + '</small></span><span class="jp-bar"><i style="width:' + (p.p * 100).toFixed(1) + '%"></i></span><i>' + (cl === "fe" ? "Bloqueada" : p.met ? p.la + "/" + p.na + " " + MET[p.met].u : p.arc ? p.la + "/5 desafios · " + p.fe + "/15 estrelas" : (p.st ? "★★★".slice(0, p.st) + " · " : "") + p.la + "/" + p.na + " aulas · " + p.fe + "/" + p.ne + " exercícios") + "</i>" + '<u class="jf-rc">' + (p.ok ? "Vencida" : cl === "fe" ? "" : "+40 fótons" + (ci + 1 === Math.ceil(g.n / 2) ? " · baú" : ci + 1 === g.n ? " · cristal" : "")) + '</u><svg class="jf-sv" viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button></li>'; }).join("") + "</ol></section>";
    var pain = main.querySelector(".jp-pain");
    function abrePainel(ci, rola) {
      main.querySelectorAll(".jp-no").forEach(function (x) { x.classList.toggle("sel", +x.getAttribute("data-ci") === ci); });
      painel(main, P, ci, planProg(P), aberto);
      if (rola && window.matchMedia("(max-width:860px)").matches) pain.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    main.querySelectorAll(".jp-no").forEach(function (b) { b.onclick = function () { abrePainel(+b.getAttribute("data-ci"), true); }; });
    main.querySelector("[data-cont]").onclick = function () { abrePainel(prox, true); };
    main.querySelectorAll(".jf-c").forEach(function (b) { b.onclick = function () { abrePainel(+b.getAttribute("data-fi"), false); pain.scrollIntoView({ behavior: "smooth", block: "center" }); }; });
    main.querySelector("[data-intro]").onclick = function () { cena(P.intro, IMG + "ponte.webp", P.n); };
    var bf = main.querySelector("[data-fim]"); if (bf) bf.onclick = function () { cena(P.fim, IMG + "ponte.webp", P.cr); };
    if (abre) abrePainel(sel, false);
    // cenas pendentes: chegada, fases vencidas, desfecho do planeta
    var L = [], bg = IMG + "ponte.webp";
    if (!o["in:" + P.id]) L.push({ f: P.intro, bg: bg, t: P.n, dep: function () { marca("in:" + P.id); } });
    P.cont.forEach(function (c, ci) { if (g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]) L.push({ f: c.fe, bg: bg, t: "Fase vencida · " + c.n, dep: function () { marca("fe:" + P.id + ":" + ci); premia(40, 20, "Fase vencida: " + c.n, (g.ps[ci].met ? "Meta batida. A tripulação avança." : g.ps[ci].arc ? "Cinco desafios vencidos. A tripulação avança." : "Aulas lidas e exercícios em dia. A tripulação avança.")); } }); });
    if (g.ok >= Math.ceil(g.n / 2) && !o["meio:" + P.id]) L.push({ f: [["pi", "", "Metade de " + P.n + " mapeada. Detectei um baú no caminho. Probabilidade de ser armadilha: 2%. Abrindo mesmo assim."]], bg: bg, t: "Baú do meio do caminho", dep: function () { marca("meio:" + P.id); entrega([["ampulheta", 1]], 100, 0, "Baú do meio do caminho · " + P.n); } });
    if (g.ok === g.n && !o["fim:" + P.id]) L.push({ f: P.fim, bg: IMG + "ponte.webp", t: P.cr + vb(P), dep: function () { marca("fim:" + P.id); entrega([["cartao", 1]], 150, 40, P.cr + vb(P) + (P.cap > 1 ? " · título liberado na Loja" : " · cenário e título liberados na Loja")); } });
    if (L.length) fila(L, function () { planeta(main, P, abre ? sel : null); });
  }
  function estrelas(n) { return '<span class="jp-es" aria-label="' + n + ' de 3 estrelas">' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= n ? "on" : "") + '">★</i>'; }).join("") + "</span>"; }
  function painelAula(P, ci, c, p, o, lib, jogo) {
    var CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', px = p.px, falta = Math.max(0, p.min - p.fe);
    var dica = !lib ? "" : p.la < p.na ? "Faltam " + (p.na - p.la) + (p.na - p.la === 1 ? " aula" : " aulas") + " para ler" + (falta ? " e " + falta + (falta === 1 ? " exercício" : " exercícios") : "") + " para vencer a fase."
      : falta ? "Aulas lidas. Faltam " + falta + (falta === 1 ? " exercício" : " exercícios") + " para vencer a fase."
      : p.st === 3 ? "Fase completa, com as três estrelas." : "Fase vencida. Faça " + (p.st === 1 ? "80% dos exercícios para a segunda estrela." : "todos os exercícios para a terceira estrela.");
    function url(x, q) { return A.aulaUrl(c.c, x) + (q === "exr" ? "#exercicios" : ""); }
    return '<div class="jp-mt"><div><span>Aulas lidas</span><b>' + p.la + "/" + p.na + '</b><i class="jp-bar"><i style="width:' + (p.na ? p.la / p.na * 100 : 0) + '%"></i></i></div><div><span>Exercícios · mínimo ' + p.min + "</span><b>" + p.fe + "/" + p.ne + '</b><i class="jp-bar jp-bm" style="--m:' + (p.ne ? p.min / p.ne * 100 : 0) + '%"><i style="width:' + (p.ne ? p.fe / p.ne * 100 : 100) + '%"></i></i></div></div>'
      + '<p class="jp-dc">' + estrelas(p.st) + "<span>" + dica + "</span></p>"
      + '<div class="jp-bts">' + (lib && px ? '<a class="jg-bt" data-au href="' + url(px.i, px.q) + '"><small>' + (px.q === "ler" ? (p.la ? "Continuar · ler a aula" : "Começar · ler a aula") : "Continuar · fazer os exercícios") + "</small>" + esc(px.t) + "</a>" : "")
      + '<button class="jg-bt lin" type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Ver a cena da fase") + "</button>" + (jogo ? '<a class="jg-bt lin" href="' + R + "arcade/#" + jogo + '">Treinar: ' + JOGO_N[jogo] + "</a>" : "") + "</div>"
      + '<p class="jp-lt">Aulas desta fase</p><ol class="jp-au jp-al">' + p.aulas.map(function (x, k) { var ok = x.lida && x.f === x.n, at = px && px.i === x.i;
        return '<li class="' + (ok ? "jp-fez" : "") + (at ? " jp-vez" : "") + '"><a data-au href="' + url(x.i, x.lida && x.f < x.n ? "exr" : "") + '"><span class="jp-ck">' + (ok ? CK : k + 1) + '</span><span class="jp-at">' + esc(x.t) + '</span><span class="jp-st"><i class="' + (x.lida ? "on" : "") + '">' + (x.lida ? "Lida" : "Ler") + "</i>" + (x.n ? '<i class="' + (x.f === x.n ? "on" : x.f ? "mei" : "") + '">' + x.f + "/" + x.n + " exercícios</i>" : "") + "</span></a></li>"; }).join("") + "</ol></div>";
  }
  function painelMet(P, ci, c, p, o, lib) {
    var M = MET[c.m], falta = Math.max(0, c.v - p.val);
    return '<div class="jp-mt jp-m1"><div><span>' + M.t + "</span><b>" + p.la + "/" + c.v + '</b><i class="jp-bar"><i style="width:' + (p.p * 100).toFixed(0) + '%"></i></i></div></div>'
      + '<p class="jp-dc"><span>' + (p.ok ? "Meta batida." : "Faltam " + falta + " " + M.u.replace(/^cards /, "cards ").replace(/s com/, "s com") + ".") + " " + M.d + "</span></p>"
      + '<div class="jp-bts">' + (lib ? '<a class="jg-bt" href="' + R + M.ir + '">' + M.bt + "</a>" : "") + '<button class="jg-bt lin" type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Ver a cena da fase") + "</button></div></div>";
  }
  function painelArc(P, ci, c, p, o, lib) {
    var prox = p.niv[0].f, CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'; if (!p.ok) for (var i = 0; i < p.niv.length; i++) if (!p.niv[i].s) { prox = p.niv[i].f; break; }
    function url(f) { return R + "arcade/#" + c.j + "/" + (Math.min(f, prox) + 1); }
    return '<div class="jp-mt"><div><span>Desafios vencidos</span><b>' + p.la + '/5</b><i class="jp-bar"><i style="width:' + p.la * 20 + '%"></i></i></div><div><span>Estrelas</span><b>' + p.fe + '/15</b><i class="jp-bar"><i style="width:' + (p.fe / 15 * 100).toFixed(0) + '%"></i></i></div></div>'
      + '<div class="jp-bts">' + (lib ? '<a class="jg-bt" data-arc href="' + url(prox) + '">' + (p.ok ? "Jogar de novo: " : p.la ? "Continuar: " : "Jogar: ") + JOGO_N[c.j] + "</a>" : "") + '<button class="jg-bt lin" type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Ver a cena da fase") + "</button></div>"
      + '<p class="jp-lt">Desafios desta fase</p><ol class="jp-au">' + p.niv.map(function (x) { var t = '<span class="jp-ck">' + (x.s ? CK : "") + '</span><span class="jp-at">Desafio ' + (x.f + 1) + (x.f % 5 === 4 ? " · chefe" : "") + "</span><small>" + (x.s ? "★★★".slice(0, x.s) + "☆☆☆".slice(0, 3 - x.s) : "ainda não vencido") + "</small>"; return '<li class="' + (x.s ? "jp-fez" : "") + '">' + (lib ? '<a data-arc href="' + url(x.f) + '">' + t + "</a>" : '<a aria-disabled="true">' + t + "</a>") + "</li>"; }).join("") + "</ol></div>";
  }
  // V56 (22/12): painel da fase como missão: objetivos em linguagem direta, um botão de próximo passo, lista recolhida
  function missao(P, ci, c, p) {
    var o = { objs: [], ac: null, nota: "", lista: "", lt: "" }, CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    if (p.met) { var M = MET[c.m];
      o.objs.push({ t: "Chegar a " + c.v + " " + M.u, a: p.la, b: c.v }); o.nota = M.d;
      o.ac = { href: R + M.ir, k: p.ok ? "Meta batida · continuar treinando" : "Próximo passo", t: M.bt };
    } else if (p.arc) { var prox = p.niv[0].f; if (!p.ok) for (var i = 0; i < p.niv.length; i++) if (!p.niv[i].s) { prox = p.niv[i].f; break; }
      var u = function (f) { return R + "arcade/#" + c.j + "/" + (Math.min(f, prox) + 1); };
      o.objs.push({ t: "Vencer os desafios " + (c.p * 5 + 1) + " a " + (c.p * 5 + 5) + " de " + JOGO_N[c.j], a: p.la, b: 5 }); o.nota = "Cada desafio vale até 3 estrelas. Você tem " + p.fe + " de 15 nesta fase.";
      o.ac = { href: u(prox), k: p.ok ? "Fase vencida · jogar de novo" : "Próximo passo · desafio " + (prox + 1), t: "Jogar " + JOGO_N[c.j], at: "data-arc" };
      o.lt = "Desafios desta fase (5)"; o.lista = p.niv.map(function (x) { return '<li class="' + (x.s ? "jp-fez" : "") + '"><a data-arc href="' + u(x.f) + '"><span class="jp-ck">' + (x.s ? CK : x.f + 1) + '</span><span class="jp-at">Desafio ' + (x.f + 1) + (x.f % 5 === 4 ? " · chefe" : "") + "</span><small>" + (x.s ? "★★★".slice(0, x.s) + "☆☆☆".slice(0, 3 - x.s) : "a vencer") + "</small></a></li>"; }).join("");
    } else { var px = p.px, ur = function (x, q) { return A.aulaUrl(c.c, x) + (q === "exr" ? "#exercicios" : ""); };
      o.objs.push({ t: "Ler as " + p.na + " aulas", a: p.la, b: p.na }); if (p.ne) o.objs.push({ t: "Fazer " + p.min + " exercícios", a: Math.min(p.fe, p.min), b: p.min });
      o.nota = !p.ne ? "" : p.st === 3 ? "Três estrelas: todos os " + p.ne + " exercícios feitos." : p.st ? estrelas(p.st) + " Próxima estrela com " + (p.st === 1 ? Math.ceil(p.ne * 0.8) : p.ne) + " exercícios. Você fez " + p.fe + "." : "A fase tem " + p.ne + " exercícios. Fazer mais do que o mínimo vale estrelas extras.";
      if (px) o.ac = { href: ur(px.i, px.q), k: (p.ok ? "Fase vencida · buscar mais estrelas" : "Próximo passo") + " · " + (px.q === "ler" ? "ler a aula" : "fazer os exercícios"), t: px.t, at: "data-au" };
      o.lt = "Aulas desta fase (" + p.na + ")"; o.lista = p.aulas.map(function (x, k) { var ok = x.lida && x.f === x.n, at = px && px.i === x.i;
        return '<li class="' + (ok ? "jp-fez" : "") + (at ? " jp-vez" : "") + '"><a data-au href="' + ur(x.i, x.lida && x.f < x.n ? "exr" : "") + '"><span class="jp-ck">' + (ok ? CK : k + 1) + '</span><span class="jp-at">' + esc(x.t) + "</span><small>" + (x.lida ? "lida" : "ler") + (x.n ? " · " + x.f + "/" + x.n : "") + "</small></a></li>"; }).join("");
    }
    return o;
  }
  function painel(main, P, ci, g, aberto) {
    var c = P.cont[ci], p = g.ps[ci], el = main.querySelector(".jp-pain"), o = est(), CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', seta = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var guia = c.ab[0][0] === "nar" || c.ab[0][0] === "ban" ? c.ab[1][0] : c.ab[0][0], jogo = null; if (!p.arc && !p.met) for (var a = 0; a < ARC.length; a++) if (ARC[a][1].test(p.t || "")) { jogo = ARC[a][0]; break; }
    var lib = aberto(ci), m = missao(P, ci, c, p), premio = "40 fótons e 20 de luz" + (ci + 1 === Math.ceil(g.n / 2) ? " + baú do meio do caminho" : ci + 1 === g.n ? " + " + esc(P.cr) : "");
    el.className = "jp-pain on" + (c.x > 56 ? " esq" : "");
    el.innerHTML = '<button class="jp-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="jp-ct jp-mis">'
      + '<div class="jp-top"><img class="jp-gu" alt="" src="' + retrato(guia, "fala") + '"><div><p class="jg-k">Fase ' + (ci + 1) + " de " + P.cont.length + "</p><h2>" + esc(c.n) + '</h2><p class="jp-di">' + esc((p.t || "").split(" · ")[0]) + "</p></div></div>"
      + (p.ok ? '<p class="jm-sel ok">' + CK + "Fase vencida</p>" : lib ? "" : '<p class="jm-sel fe"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Bloqueada: vença antes <b>' + esc(P.cont[ci - 1].n) + "</b></p>")
      + '<p class="jm-k">Para vencer a fase</p><ol class="jm-o">' + m.objs.map(function (x, k) { var ok = x.a >= x.b; return '<li class="' + (ok ? "ok" : "") + '"><span class="jm-n">' + (ok ? CK : k + 1) + '</span><span class="jm-t">' + x.t + "</span><b>" + x.a + "/" + x.b + '</b><i class="jp-bar"><i style="width:' + (x.b ? Math.min(100, x.a / x.b * 100) : 100).toFixed(0) + '%"></i></i></li>'; }).join("") + "</ol>"
      + (m.nota ? '<p class="jm-nt">' + m.nota + "</p>" : "")
      + (lib && m.ac ? '<a class="jm-ac" ' + (m.ac.at || "") + ' href="' + m.ac.href + '"><span><small>' + m.ac.k + "</small><b>" + esc(m.ac.t) + "</b></span>" + seta + "</a>" : "")
      + '<p class="jm-rc"><i></i>' + (p.ok ? "Você recebeu " : "Ao vencer você ganha ") + premio + "</p>"
      + (m.lista ? '<details class="jm-d"><summary>' + m.lt + seta + '</summary><ol class="jp-au">' + m.lista + "</ol></details>" : "")
      + '<p class="jm-ls"><button type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Ver a cena da fase") + "</button>" + (jogo ? '<a href="' + R + "arcade/#" + jogo + '">Treinar no Arcade: ' + JOGO_N[jogo] + "</a>" : "") + "</p></div>";
    el.querySelector(".jp-x").onclick = function () { el.className = "jp-pain"; el.innerHTML = ""; main.querySelectorAll(".jp-no.sel").forEach(function (x) { x.classList.remove("sel"); }); };
    el.querySelectorAll("[data-au]").forEach(function (x) { x.onclick = function () { try { sessionStorage.setItem("pt_camp", JSON.stringify({ c: c.c, pl: P.n, fase: c.n, k: ci + 1, n: P.cont.length, cor: P.cor, url: R + "jornada/#" + P.id + "/" + (ci + 1), aulas: p.aulas.map(function (y) { return y.i; }) })); } catch (e) {} }; });
    el.querySelectorAll("[data-arc]").forEach(function (x) { x.onclick = function () { abreJogo(c.j); }; });
    // V57: quem sai da fase para jogar, revisar ou fazer simulado ganha um atalho de volta
    el.querySelectorAll(".jm-ac,.jm-d a,.jm-ls a").forEach(function (x) { x.addEventListener("click", function () { try { sessionStorage.setItem("pt_volta", JSON.stringify({ url: R + "jornada/#" + P.id + "/" + (ci + 1), fase: c.n, pl: P.n, cor: P.cor, met: c.m || "", v: c.v || 0 })); } catch (e) {} }); });
    el.querySelector("[data-ab]").onclick = function () { cena(c.ab, IMG + "ponte.webp", c.n, function () { marca("ab:" + P.id + ":" + ci); painel(main, P, ci, planProg(P), aberto); }); };
  }
  function rota(main) {
    var h = location.hash.replace(/^#/, "").split("/"), P = null;
    for (var i = 0; i < PLANETAS.length; i++) if (PLANETAS[i].id === h[0]) P = PLANETAS[i];
    window.scrollTo(0, 0);
    if (P) planeta(main, P, h[1] ? +h[1] - 1 : null); else galaxia(main, h[0] === "c3" ? 3 : h[0] === "c2" ? 2 : 1);
  }
  window.PT_JORNADA = function (main, raiz, api) {
    R = raiz; A = api; IMG = R + "personagens/jornada/";
    rota(main); window.addEventListener("hashchange", function () { rota(main); });
  };
  window.PT_JORNADA_TESTE = { PLANETAS: PLANETAS, PROLOGO: PROLOGO, prog: function (ct) { return prog(ct); } };
})();
