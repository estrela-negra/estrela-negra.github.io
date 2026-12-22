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
    ["atlas", "comemora", "Então a gente aprende tudo. Planeta por planeta, continente por continente. Pi, abre o mapa!"],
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
          ab: [["spica", "estudo", "O farol só acende se alguém descobrir quanto vale x. Entropius escondeu o x dentro de uma equação e jogou a chave fora."], ["iris", "fala", "Expressões, equações do 1º grau, sistemas simples. O que você faz de um lado, faz do outro."], ["pi", "", "Sugiro x = 42. Nos livros que eu leio, sempre é 42."], ["iris", "pensa", "Não é, Pi."]],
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
        ["pi", "", "Cansado ou não, ele carimbou a minha antena."]],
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
          fe: [["selene", "comemora", "Arcos no lugar! O vértice da parábola central voltou para o ponto mais alto."], ["pi", "", "Agora eu entendo gráfico. Sou praticamente uma função crescente."]] },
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
        ["pi", "", "Probabilidade de eu estar em dois lugares agora: 50%. Probabilidade de os dois estarem com medo: 100%."]],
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
      intro: [["nar", "", "Nota da Enciclopédia: Horizonte orbita um buraco negro. Os moradores dizem que é o melhor lugar do universo para ver o pôr do sol. Infelizmente, ele nunca termina de se pôr."],
        ["lyra", "fala", "Aqui está o Arquivo Central. E aqui está o último cristal: o da velocidade da luz."],
        ["ent", "", "Eu vou junto. Se o Arquivo vai julgar o universo, que me julgue também."],
        ["hadar", "pensa", "Um velho navegador reconhece um velho burocrata. Bem-vindo à tripulação, Ludovico. Temporariamente."],
        ["pi", "", "Probabilidade de vencermos: parei de calcular. Descobri que estudar muda a probabilidade."]],
      fim: [["nar", "", "Nota da Enciclopédia: o Arquivo Central nunca foi derrotado. Foi convencido. A diferença é enorme e rende bem menos explosões."],
        ["ent", "", "O Arquivo leu tudo. Cada aula, cada exercício. Concluiu: \"universo complicado, porém compreendido. Arquivamento cancelado.\""],
        ["lyra", "comemora", "As seis constantes estão no lugar. As estrelas brilham do jeito certo."],
        ["ent", "", "E eu fui promovido: Auditor-Chefe da Curiosidade. Vou precisar de muitos formulários novos."],
        ["atlas", "comemora", "Tripulação... a gente salvou o universo estudando."],
        ["pi", "", "Probabilidade de existir outro universo para salvar: grande. Probabilidade de eu querer ir junto: surpreendentemente grande."]],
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
          ab: [["capella", "fala", "A Torre do Tempo Torto. Perto do buraco negro, os relógios andam mais devagar. É aqui que mora o Arquivo Central."], ["lyra", "pensa", "Relatividade geral e ondas gravitacionais: o espaço-tempo curvo. O último teste."], ["ent", "", "O Arquivo só aceita uma prova: que vocês entendem o universo. Inclusive a parte em que ele se curva."]],
          fe: [["capella", "comemora", "Cristal do c recuperado: 299 792 458 metros por segundo, exato por definição."], ["lyra", "comemora", "Todas as constantes estão no lugar. O universo continua complicado, e é por isso que ele é lindo."]] }
      ] }
  ];
  // ---------- Motor
  var NOME = { pi: "Pi", ent: "Ludovico Entropius", nar: "Enciclopédia de Bordo", iris: "Íris", orion: "Órion", sirius: "Sírius" }, R, A, IMG;
  var ARC = [["reta", /fra[çc]|decima/i], ["balanca", /[áa]lgebra: exp|equa[çc][õo]es e|inteiros/i], ["equacao", /quatro opera|m[úu]ltiplos/i], ["funcao", /^fun[çc]|exponencial|pr[ée]-c[áa]lculo|trigonom/i], ["grafico", /cinem|c[áa]lculo i$/i], ["vetores", /din[âa]mica|mec[âa]nica ·|fundamentos de f|vetor/i], ["canhao", /energia e quant/i], ["orbita", /celeste|gravit|relatividade/i], ["circuito", /eletric|circuito|eletromag/i], ["ondas", /ondas|oscila|óptica$|optica$|m[ée]todos/i], ["raio", /[óo]ptica|radia[çc]/i], ["alvo", /pot[êe]ncias|combinat/i]];
  var JOGO_N = { reta: "Reta numérica", balanca: "Balança", equacao: "Conta secreta", funcao: "Cometa", grafico: "Gráfico vivo", vetores: "Vetores", canhao: "Canhão", orbita: "Órbita", circuito: "Circuito", ondas: "Ondas", raio: "Raio", alvo: "Alvo" };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function est() { var G = window.PT_JG, j = null; try { j = G && G.pronto() ? G.J() : null; } catch (e) {} var o; try { o = JSON.parse(localStorage.getItem("pt_jor") || "{}"); } catch (e) { o = {}; } if (j && j.jor) { for (var k in j.jor) o[k] = o[k] || j.jor[k]; } return o; }
  function marca(k) { var o = est(); o[k] = 1; try { localStorage.setItem("pt_jor", JSON.stringify(o)); } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.jor = o; G.salva(j); } } catch (e) {} }
  function premia(fot, luz, titulo, sub) { var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.gFot = (j.gFot || 0) + fot; G.salva(j); G.obtidos([{ img: "foton", r: 5, q: fot, n: "Fótons" }], titulo, sub); } } catch (e) {} try { if (luz && window.PT_LUZ) window.PT_LUZ(luz); } catch (e) {} }
  // progresso de um continente: aulas lidas e exercícios feitos da disciplina
  function prog(ct) {
    var C = A.C, m = C[ct.c] && C[ct.c].modulos[ct.mi]; if (!m) return { ok: 0, p: 0, la: 0, na: 0, fe: 0, ne: 0, aulas: [] };
    var exr = A.exr(), la = 0, fe = 0, ne = 0, L = [];
    for (var i = m.ini; i < m.ini + m.n; i++) { var a = C[ct.c].aulas[i - 1], lida = A.feita(ct.c, i), n = a[6] || 0, f = 0; for (var j = 0; j < n; j++) if (exr[A.ka(ct.c, i) + "-" + j]) f++; if (lida) la++; fe += f; ne += n; L.push({ i: i, t: a[0], lida: lida, f: f, n: n }); }
    var tot = m.n + ne, feito = la + fe;
    return { ok: la === m.n && fe === ne, p: tot ? feito / tot : 0, la: la, na: m.n, fe: fe, ne: ne, aulas: L, t: m.t };
  }
  function planProg(P) { var s = 0, ok = 0, ps = P.cont.map(prog); ps.forEach(function (p) { s += p.p; if (p.ok) ok++; }); return { p: s / P.cont.length, ok: ok, n: P.cont.length, ps: ps }; }
  function retrato(q, pose) {
    if (q === "pi") return IMG + "pi.webp"; if (q === "ent") return IMG + "entropius.webp"; if (q === "nar") return "";
    return R + "personagens/poses/" + q + "_" + (pose || "fala") + ".webp";
  }
  function nomeDe(q) { if (NOME[q]) return NOME[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].n; return q.charAt(0).toUpperCase() + q.slice(1); }
  var PAPEL = { pi: "Robô de bordo", ent: "Auditor-Chefe da Entropia", nar: "Verbete" };
  function papelDe(q) { if (PAPEL[q]) return PAPEL[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].t || ""; return ""; }
  // ---------- V50: recompensas por planeta (ligadas à loja)
  var REC = { abaco: ["f-pl-abaco", "t-j-abaco"], inercia: ["f-pl-inercia", "t-j-inercia"], parabola: ["f-pl-parabola", "t-j-parabola"], limes: ["f-pl-limes", "t-j-limes"], quanta: ["f-pl-quanta", "t-j-quanta"], horizonte: ["f-pl-horizonte", "t-j-horizonte"] };
  function itemLoja(id) { var G = window.PT_JG; try { return (G && G.item && G.item(id)) || { n: "" }; } catch (e) { return { n: "" }; } }
  function soma(fot) { var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.gFot = (j.gFot || 0) + fot; G.salva(j); } } catch (e) {} }
  function entrega(lista, fot, luz, titulo) { var G = window.PT_JG; soma(fot); try { if (G && G.pronto() && G.ganha) G.ganha(lista.concat([["foton", fot]]), titulo); } catch (e) {} try { if (luz && window.PT_LUZ) window.PT_LUZ(luz); } catch (e) {} }
  function trilha(P, g, o) {
    var meio = Math.ceil(g.n / 2), r = REC[P.id], cen = itemLoja(r[0]), tit = itemLoja(r[1]), fim = g.ok === g.n, okM = g.ok >= meio;
    function passo(cl, rot, t, d, extra) { return '<div class="jr-p ' + cl + '"><span class="jr-st">' + (cl === "ok" ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : "") + "</span><small>" + rot + "</small><b>" + t + "</b><em>" + d + "</em>" + (extra || "") + "</div>"; }
    return '<section class="jr" aria-label="Recompensas do planeta"><div class="jr-cab"><h2>Recompensas de ' + esc(P.n) + '</h2><p>Tudo o que você ganha aqui vai para a sua conta e aparece na Loja.</p></div><div class="jr-g">'
      + passo(g.ok ? "ok" : "at", "Cada fase vencida", "40 fótons · 20 de luz", g.ok + " de " + g.n + " fases · " + (g.ok * 40) + " fótons ganhos aqui")
      + passo(okM ? "ok" : "", "Metade do planeta · " + meio + " fases", "Baú do meio do caminho", "1 Ampulheta estelar · 100 fótons")
      + '<div class="jr-p jr-cr ' + (fim ? "ok" : "") + '"><span class="jr-im"><img src="' + R + "personagens/fundos/" + r[0] + '.webp?v=12" alt="" loading="lazy" decoding="async">' + (fim ? "" : '<i><svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg></i>') + '</span><span class="jr-tx"><small>' + esc(P.cr) + (fim ? " · recuperado" : " · " + g.n + " fases") + "</small><b>Cenário " + esc(cen.n || "exclusivo") + "</b><em>Título “" + esc(tit.n || "exclusivo") + '” · 1 Cartão de acesso · 150 fótons</em><button type="button" class="jr-bt" data-jloja="fundo">' + (fim ? "Usar na Loja" : "Ver na Loja") + "</button></span></div>"
      + "</div></section>";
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
      el.className = "jn-ps jn-" + l + (q === "pi" ? " e-pi" : q === "ent" ? " e-ent" : "");
      el.innerHTML = q === "pi" ? '<span class="jn-holo"><img alt="" src="' + src + '"></span>' : '<img alt="" src="' + src + '">';
      void el.offsetWidth; el.classList.add("on");
    }
    function prox() {
      if (!cheio) { clearInterval(tm); tx.textContent = alvo; cheio = true; cx.classList.add("jn-fim"); return; }
      i++; if (i >= falas.length) return sai();
      var f = falas[i], q = f[0], l = q === "ent" || q === "pi" ? "dir" : "esq", tipo = q === "nar" || q === "ent" || q === "pi" ? q : "trip";
      ov.className = "jn t-" + tipo + (i === 0 ? " abre" : "");
      cx.className = "jn-cx q-" + tipo + " l-" + (q === "nar" ? "meio" : l); void cx.offsetWidth; cx.classList.add("entra");
      nm.textContent = nomeDe(q); pp.textContent = papelDe(q);
      rt.parentNode.hidden = q === "nar"; if (q !== "nar") rt.src = q === "pi" ? IMG + "pi.webp" : q === "ent" ? IMG + "entropius_r.webp" : R + "personagens/" + q + "_r.webp";
      for (var s = 0; s < segs.length; s++) segs[s].className = s < i ? "jn-f" : s === i ? "jn-a" : "";
      bv.disabled = i === 0;
      if (q !== "nar") { poe(l, retrato(q, f[1]), q); lado[l === "esq" ? "dir" : "esq"].classList.add("off"); } else { lado.esq.classList.add("off"); lado.dir.classList.add("off"); }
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
  function esfera(P, cl) { return '<img class="jv-es ' + (cl || "") + '" src="' + IMG + "pl-" + P.id + '.webp" alt="" decoding="async">'; }
  function cartaGal() { return '<img class="jv-gal" src="' + IMG + 'galaxia.webp" alt="" decoding="async">'; }
  function cartaPl(P, g) { return '<img class="jv-pl" src="' + IMG + "mapa-" + P.id + '.webp" alt="" decoding="async"><span class="jv-veu"></span>'; }
  // ---------- Galáxia
  function anel(p, cor) { var r = 46, c = 2 * Math.PI * r; return '<svg class="jg-anel" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" class="t"/><circle cx="50" cy="50" r="' + r + '" class="v" style="stroke:' + cor + ';stroke-dasharray:' + (c * p).toFixed(1) + " " + c.toFixed(1) + '"/></svg>'; }
  function galaxia(main) {
    var o = est(), tot = 0, okT = 0, nT = 0;
    var pls = PLANETAS.map(function (P, k) { var g = planProg(P); tot += g.p; okT += g.ok; nT += g.n; var novo = P.cont.some(function (ct, ci) { return g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]; }) || (g.ok === g.n && !o["fim:" + P.id]);
      return '<a class="jg-pl' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="left:' + P.gx + "%;top:" + P.gy + "%;--c:" + P.cor + '"><span class="jg-img">' + anel(g.p, P.cor) + esfera(P, "g") + '</span><span class="jg-rot"><small>' + esc(P.sub.split(" · ")[0]) + "</small><b>" + esc(P.n) + "</b><em>" + esc(P.sub.split(" · ")[1]) + "</em><i>" + g.ok + "/" + g.n + " fases · " + Math.round(g.p * 100) + "%</i>" + (novo ? '<u>Nova cena</u>' : "") + "</span></a>"; }).join("");
    var pct = Math.round(tot / PLANETAS.length * 100), cta = "", caps = "";
    PLANETAS.forEach(function (P, k) { var g = planProg(P), at = -1; for (var i = 0; i < g.n; i++) if (!g.ps[i].ok) { at = i; break; }
      if (!cta && at >= 0) cta = '<a class="jp-cta" href="#' + P.id + "/" + (at + 1) + '"><small>' + (tot > 0 ? "Continuar a história" : "Começar a história") + "</small><b>" + esc(P.n) + " · " + esc(P.cont[at].n) + '</b><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></a>';
      caps += '<a class="jc-c' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="--c:' + P.cor + '"><span class="jc-im"><img src="' + IMG + "mapa-" + P.id + '.webp" alt="" loading="lazy" decoding="async">' + esfera(P, "jc-pl") + '</span><span class="jc-tx"><small>Capítulo ' + (k + 1) + " · " + esc(P.sub) + "</small><b>" + esc(P.n) + "</b><em>" + (g.ok === g.n ? "✦ " + esc(P.cr) + " recuperado" : "Objetivo: " + esc(P.cr)) + '</em><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span><i>' + g.ok + " de " + g.n + " fases · " + Math.round(g.p * 100) + '%</i><u class="jc-rc' + (g.ok === g.n ? " ok" : "") + '"><img src="' + R + "personagens/fundos/" + REC[P.id][0] + '.webp?v=12" alt="" loading="lazy" decoding="async">' + (g.ok === g.n ? "Cenário liberado: " : "Recompensa: cenário ") + esc(itemLoja(REC[P.id][0]).n) + "</u></span></a>"; });
    main.innerHTML = '<section class="jg"><div class="jg-tela">' + cartaGal() + '<span class="jg-veu"></span><svg class="jg-rota" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + PLANETAS.map(function (P) { return P.gx + "," + P.gy; }).join(" ") + '"/></svg>'
      + '<header class="jg-cab"><div><p class="jg-k">Modo História · Capítulo 1</p><h1>O Arredondamento Universal</h1><p class="jg-d">Ludovico Entropius quer arredondar as constantes do universo. Cada planeta guarda um cristal. Cada continente é uma fase, vencida com aulas lidas e exercícios feitos.</p></div><div class="jg-tot">' + anel(tot / PLANETAS.length, "#C9B5FF") + "<b>" + pct + "%</b><small>" + okT + " de " + nT + " fases</small></div></header>"
      + pls + '<div class="jg-ac">' + cta + '<button class="jg-bt" type="button" data-prol>Rever o prólogo</button><a class="jg-bt" href="' + R + 'arcade/">Treinar no Arcade</a></div></div>'
      + '<div class="jc-cab"><h2>Capítulos</h2><p>Seis planetas, seis cristais. Cada um reúne as fases de uma área de estudo.</p></div><div class="jc">' + caps + '</div></section>';
    main.querySelector("[data-prol]").onclick = function () { cena(PROLOGO, IMG + "ponte.webp", "Prólogo"); };
    if (!o.prologo) cena(PROLOGO, IMG + "ponte.webp", "Prólogo", function () { marca("prologo"); });
  }
  // ---------- Planeta (mapa de continentes em tela de jogo)
  function planeta(main, P, sel) {
    var o = est(), g = planProg(P), k = PLANETAS.indexOf(P), atual = -1, abre = sel != null && sel >= 0 && sel < P.cont.length;
    for (var i = 0; i < P.cont.length; i++) if (!g.ps[i].ok) { atual = i; break; }
    var prox = atual < 0 ? P.cont.length - 1 : atual;
    var aberto = function (ci) { return ci === 0 || g.ps[ci - 1].ok || g.ps[ci].ok || g.ps[ci].p > 0; };
    var pts = P.cont.map(function (c) { return c.x + "," + c.y; }).join(" ");
    var nos = P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe";
      return '<button type="button" class="jp-no ' + cl + '" data-ci="' + ci + '" style="left:' + c.x + "%;top:" + c.y + '%"><span class="jp-md">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : cl === "fe" ? '<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>' : ci + 1) + '</span><span class="jp-nm">' + esc(c.n) + "</span></button>"; }).join("");
    main.innerHTML = '<section class="jp" style="--c:' + P.cor + '"><div class="jp-tela">'
      + '<div class="jp-rol"><div class="jp-mapa">' + cartaPl(P, g) + '<svg class="jp-rota" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" class="tr"/>' + P.cont.map(function (c, ci) { return ci && g.ps[ci - 1].ok ? '<line x1="' + P.cont[ci - 1].x + '" y1="' + P.cont[ci - 1].y + '" x2="' + c.x + '" y2="' + c.y + '" class="ok"/>' : ""; }).join("") + "</svg>" + nos + "</div></div>"
      + '<header class="jp-hud"><a class="jp-vol" href="#" aria-label="Voltar para a galáxia"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg></a>' + esfera(P, "cab") + '<div class="jp-tit"><p class="jg-k">Planeta ' + (k + 1) + " · " + esc(P.sub) + "</p><h1>" + esc(P.n) + '</h1></div><div class="jp-pg"><small>' + (g.ok === g.n ? "Recuperado" : "Objetivo") + "</small><b>" + esc(P.cr) + '</b><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span><em>' + g.ok + " de " + g.n + " fases · " + Math.round(g.p * 100) + "%</em></div></header>"
      + '<div class="jp-ac' + (P.id === "quanta" ? " dir" : "") + '"><button class="jp-cta" type="button" data-cont><small>' + (atual < 0 ? "Planeta restaurado" : g.ps[prox].p > 0 || o["ab:" + P.id + ":" + prox] ? "Continuar" : "Próxima fase") + "</small><b>" + esc(P.cont[prox].n) + '</b><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button><button class="jg-bt" type="button" data-intro>Rever a chegada</button>' + (g.ok === g.n ? '<button class="jg-bt" type="button" data-fim>Rever o desfecho</button>' : "") + "</div>"
      + '<aside class="jp-pain" aria-live="polite"></aside></div>'
      + trilha(P, g, o) + '<div class="jc-cab"><h2>Fases</h2><p>Vença na ordem. Cada fase pede as aulas lidas e os exercícios feitos.</p></div><ol class="jfs">' + P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe"; return '<li><button type="button" class="jf-c ' + cl + '" data-fi="' + ci + '"><span class="jf-n">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ci + 1) + '</span><span class="jf-t"><b>' + esc(c.n) + "</b><small>" + esc(p.t || "") + '</small></span><span class="jp-bar"><i style="width:' + (p.p * 100).toFixed(1) + '%"></i></span><i>' + (cl === "fe" ? "Bloqueada" : p.la + "/" + p.na + " aulas · " + p.fe + "/" + p.ne + " exercícios") + "</i>" + (p.ok ? "" : '<u class="jf-rc">+40 fótons' + (ci + 1 === Math.ceil(g.n / 2) ? " · baú" : ci + 1 === g.n ? " · cristal" : "") + "</u>") + "</button></li>"; }).join("") + "</ol></section>";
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
    P.cont.forEach(function (c, ci) { if (g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]) L.push({ f: c.fe, bg: bg, t: "Fase vencida · " + c.n, dep: function () { marca("fe:" + P.id + ":" + ci); premia(40, 20, "Fase vencida: " + c.n, "Aulas lidas e exercícios feitos. A tripulação avança."); } }); });
    if (g.ok >= Math.ceil(g.n / 2) && !o["meio:" + P.id]) L.push({ f: [["pi", "", "Metade de " + P.n + " mapeada. Detectei um baú no caminho. Probabilidade de ser armadilha: 2%. Abrindo mesmo assim."]], bg: bg, t: "Baú do meio do caminho", dep: function () { marca("meio:" + P.id); entrega([["ampulheta", 1]], 100, 0, "Baú do meio do caminho · " + P.n); } });
    if (g.ok === g.n && !o["fim:" + P.id]) L.push({ f: P.fim, bg: IMG + "ponte.webp", t: P.cr + " recuperado", dep: function () { marca("fim:" + P.id); entrega([["cartao", 1]], 150, 40, P.cr + " recuperado · cenário e título liberados na Loja"); } });
    if (L.length) fila(L, function () { planeta(main, P, abre ? sel : null); });
  }
  function painel(main, P, ci, g, aberto) {
    var c = P.cont[ci], p = g.ps[ci], el = main.querySelector(".jp-pain"), o = est();
    var guia = c.ab[0][0], jogo = null; for (var a = 0; a < ARC.length; a++) if (ARC[a][1].test(p.t || "")) { jogo = ARC[a][0]; break; }
    var lib = aberto(ci);
    el.className = "jp-pain on" + (c.x > 56 ? " esq" : "");
    el.innerHTML = '<button class="jp-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="jp-ct"><div class="jp-top"><img class="jp-gu" alt="" src="' + retrato(guia, "fala") + '"><div><p class="jg-k">Fase ' + (ci + 1) + " de " + P.cont.length + (p.ok ? " · vencida" : lib ? "" : " · bloqueada") + "</p><h2>" + esc(c.n) + '</h2><p class="jp-di">' + esc(p.t || "") + "</p></div></div>"
      + (lib ? "" : '<p class="jp-tr">Vença a fase anterior, <b>' + esc(P.cont[ci - 1].n) + "</b>, para liberar esta. As aulas continuam abertas em Conteúdos.</p>")
      + '<p class="jp-rc"><i></i>' + (p.ok ? "Recompensa recebida: 40 fótons e 20 de luz" : "Recompensa: <b>40 fótons</b> e <b>20 de luz</b>" + (ci + 1 === Math.ceil(g.n / 2) ? " · abre o <b>baú do meio do caminho</b>" : ci + 1 === g.n ? " · recupera o <b>" + esc(P.cr) + "</b>" : "")) + "</p>"
      + '<div class="jp-mt"><div><span>Aulas lidas</span><b>' + p.la + "/" + p.na + '</b><i class="jp-bar"><i style="width:' + (p.na ? p.la / p.na * 100 : 0) + '%"></i></i></div><div><span>Exercícios feitos</span><b>' + p.fe + "/" + p.ne + '</b><i class="jp-bar"><i style="width:' + (p.ne ? p.fe / p.ne * 100 : 100) + '%"></i></i></div></div>'
      + '<div class="jp-bts"><button class="jg-bt" type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Começar a fase") + "</button>" + (jogo ? '<a class="jg-bt lin" href="' + R + "arcade/#" + jogo + '">Treinar: ' + JOGO_N[jogo] + "</a>" : "") + "</div>"
      + '<p class="jp-lt">Aulas desta fase</p><ol class="jp-au">' + p.aulas.map(function (x) { var ok = x.lida && x.f === x.n; return '<li class="' + (ok ? "ok" : "") + '"><a href="' + A.aulaUrl(c.c, x.i) + '"><span class="jp-ck">' + (ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : "") + "</span><span class=\"jp-at\">" + esc(x.t) + "</span><small>" + (x.lida ? "lida" : "não lida") + (x.n ? " · " + x.f + "/" + x.n + " exercícios" : "") + "</small></a></li>"; }).join("") + "</ol></div>";
    el.querySelector(".jp-x").onclick = function () { el.className = "jp-pain"; el.innerHTML = ""; main.querySelectorAll(".jp-no.sel").forEach(function (x) { x.classList.remove("sel"); }); };
    el.querySelector("[data-ab]").onclick = function () { cena(c.ab, IMG + "ponte.webp", c.n, function () { marca("ab:" + P.id + ":" + ci); painel(main, P, ci, planProg(P), aberto); }); };
  }
  function rota(main) {
    var h = location.hash.replace(/^#/, "").split("/"), P = null;
    for (var i = 0; i < PLANETAS.length; i++) if (PLANETAS[i].id === h[0]) P = PLANETAS[i];
    window.scrollTo(0, 0);
    if (P) planeta(main, P, h[1] ? +h[1] - 1 : null); else galaxia(main);
  }
  window.PT_JORNADA = function (main, raiz, api) {
    R = raiz; A = api; IMG = R + "personagens/jornada/";
    rota(main); window.addEventListener("hashchange", function () { rota(main); });
  };
  window.PT_JORNADA_TESTE = { PLANETAS: PLANETAS, PROLOGO: PROLOGO, prog: function (ct) { return prog(ct); } };
})();
