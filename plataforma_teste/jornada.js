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
    ["ent", "", "Guardei os seis Cristais de Constante em seis planetas e lacrei cada um com formulário próprio. Nos primeiros usei uma via só, por economia de papel. Ninguém lê o regulamento até o fim."],
    ["iris", "aponta", "Ele cometeu um erro: cada cristal só obedece a quem entende o número que ele guarda. Não dá para roubar compreensão."],
    ["spica", "estudo", "E eu li o regulamento. Cada lacre tem até três vias: a verde abre com conta de um passo, a âmbar com conta de dois ou três, a roxa com problema comprido. Quanto mais longe ele foi, mais vias carimbou."],
    ["hadar", "fala", "Ótimo. Ninguém aprende a navegar começando pela tempestade. A gente sai do raso e vai soltando a costa aos poucos. E todo mundo com a sua toalha: navegante que sabe onde está a própria toalha sabe onde está o resto."],
    ["atlas", "comemora", "Então a gente aprende tudo. Planeta por planeta, continente por continente, do fácil para o difícil. Pi, abre o mapa!"],
    ["nar", "", "Nota da Enciclopédia de Bordo: a capa deste volume traz, em letras grandes e simpáticas, o conselho \"Não entre em pânico\". É o melhor conselho do livro. Os outros 4 milhões de verbetes são detalhes."],
    ["pi", "", "Abrindo o mapa. Aviso legal: esta tripulação não tem seguro contra arredondamento."]
  ];
  var PLANETAS = [
    { id: "abaco", n: "Ábaco", sub: "Matemática · Ensino Fundamental", cr: "Cristal dos Números", cor: "#E9A54B", gx: 12, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: Ábaco é o planeta mais organizado da galáxia. Os Contáveis têm quatro braços: dois para fazer a conta, um para conferir e um para apontar o erro dos outros."], ["spica", "estudo", "Entropius desligou os ábacos públicos. Sem eles, ninguém sabe quanto custa nada. Ontem um pão foi vendido por \"uns tantos\"."], ["dizima", "", "Fui eu que vendi. Dona Dízima, padaria da praça, quarenta anos de troco certo. Ele carimbou ARREDONDADO na minha tabela de preços. Agora eu cobro \"uns tantos\" e devolvo \"um pouquinho\"."], ["pi", "", "Probabilidade de a economia do planeta entrar em colapso até o jantar: alta. Probabilidade de a gente ter dinheiro para o jantar: nenhuma."], ["spica", "aponta", "Olhem o lacre na porta da padaria: só a via verde, e com o carimbo torto. Ele começou por aqui e estava com pressa. Abre com conta de um passo, bem feita."], ["mira", "comemora", "Então o plano é um pão. A gente refaz a conta inteira dele, da fornada ao troco, e janta depois. Aposto em nós."]],
      fim: [["dizima", "", "Pão quentinho: 3,75. Nem \"uns tantos\", nem 4. Pagou com 10, o troco é 6,25."], ["pi", "", "Ela deu o troco com dois braços, conferiu com o terceiro e apontou com o quarto para mim. Eu tinha contado errado."], ["iris", "comemora", "O Cristal dos Números voltou a brilhar. E a gente jantou. Pão, pago com troco certo."], ["ent", "", "Hum. Vocês aprenderam a contar. Encantador. Saibam que protocolei uma reclamação: \"tripulação excessivamente competente\". Nos próximos planetas os lacres têm mais vias."], ["pi", "", "Ele mandou a reclamação para a nossa própria caixa de mensagens."], ["atlas", "fala", "Próximo planeta. E alguém tira o carimbo dele da minha poltrona."]],
      cont: [
        { c: "matematica", mi: 10, n: "Torre do Ábaco", x: 53.1, y: 85.4,
          ab: [["dizima", "", "A Torre conta tudo o que existe em Ábaco, inclusive os meus pães. Entropius travou o contador no zero. Oficialmente, eu assei zero pães hoje. Tem trinta e seis no balcão."], ["iris", "aponta", "Então a gente começa do começo: unidade, dezena, centena e as quatro operações. Sem pressa. A via verde só pede isso, feito do jeito certo."], ["pi", "", "Eu sei contar até 2⁶⁴. Mas só em binário, e só quando ninguém está olhando."]],
          fe: [["spica", "comemora", "A torre voltou a girar. Trinta e seis pães, contados e conferidos."], ["dizima", "", "Três dúzias. Eu sabia. Agora preciso saber em quantas caixas isso cabe, e a feira é logo ali."], ["nar", "", "Nota da Enciclopédia: estima-se que boa parte das brigas de Ábaco começa com \"eu fiz de cabeça\". O resto termina com essa frase."]] },
        { c: "matematica", mi: 11, n: "Mercado das Moedas", x: 18.5, y: 78,
          ab: [["mira", "fala", "No Mercado das Moedas, cada barraca só aceita pagamentos divisíveis pelo número dela. Entropius misturou todas as placas."], ["dizima", "", "Meus 36 pães saem em caixas iguais, sem sobrar nenhum. De 2, de 3, de 4, de 6, de 9. De 5 não: sobra um, e pão sozinho na caixa é falta de educação."], ["iris", "pensa", "Divisores de 36. Daqui saem os múltiplos, os primos, o MDC e o MMC. E reparem no lacre: apareceu a pontinha da via âmbar. Ele carimbou com mais calma aqui."], ["pi", "", "Tentei pagar com 7 moedas na barraca 6. Fui expulso com educação."]],
          fe: [["mira", "comemora", "Placas no lugar! E descobri que a barraca 1 aceita tudo. Desconfiei dela desde o começo."], ["iris", "fala", "Os primos são os tijolos: todo inteiro maior que 1 se escreve como produto de primos de um jeito só, tirando a ordem. Trinta e seis é 2 · 2 · 3 · 3."]] },
        { c: "matematica", mi: 12, n: "Zigurate das Fatias", x: 79.2, y: 69.4,
          ab: [["spica", "aponta", "O Zigurate guarda as frações do planeta. Cada degrau é um pedaço do degrau de baixo."], ["pi", "", "Entropius arredondou todas as pizzas para \"uma pizza\". A população está revoltada e com fome."], ["dizima", "", "Com o pão foi pior. Um freguês pediu meio pão e o formulário mandou arredondar: ou leva um, ou leva nenhum. Levou nenhum e foi embora ofendido."], ["iris", "fala", "Agora que a gente conta e divide, dá para fatiar: frações equivalentes, decimais, comparação. Vamos devolver os pedaços certos."]],
          fe: [["iris", "comemora", "Meio é 0,5, um quarto é 0,25, e as pizzas voltaram a ter fatias."], ["dizima", "", "Meio pão, um quarto de pão, três quartos. Voltei a vender pedaço. O freguês ofendido voltou e levou dois meios, só para provar um ponto."], ["pi", "", "Comi três oitavos de uma pizza. Foi uma decisão racional. Literalmente."]] },
        { c: "matematica", mi: 13, n: "Cidade da Balança", x: 40, y: 55.8,
          ab: [["mira", "pensa", "Na Cidade da Balança tudo é proporcional: o salário, o tamanho das casas, até as fofocas."], ["spica", "fala", "Entropius espalhou números negativos pela cidade. Metade dos moradores acha que deve para a outra metade."], ["dizima", "", "E a minha receita é para 12 pães. Hoje eu preciso de 36. Antes eu triplicava de olhos fechados. Agora a receita diz \"farinha a gosto\" e sai tijolo."], ["iris", "aponta", "Inteiros, razão e proporção. Regra de três salva vidas, e pães."]],
          fe: [["mira", "comemora", "Uma dívida de −3 somada a um crédito de +3 dá zero. Todo mundo quite, balança equilibrada."], ["dizima", "", "Farinha para 12, vezes três, farinha para 36. O pão voltou a ser pão."], ["nar", "", "Nota da Enciclopédia: na Cidade da Balança, porcentagem é considerada linguagem amorosa."]] },
        { c: "matematica", mi: 14, n: "Farol da Incógnita", x: 19.2, y: 29.3,
          ab: [["spica", "estudo", "O farol só acende se alguém descobrir quanto vale x. Entropius escondeu o x dentro de uma equação e jogou a chave fora."], ["dizima", "", "É a minha receita de novo. Ele riscou o fermento e escreveu \"x\". Só sei que três medidas de x mais quatro colheres de açúcar dão 25. O resto ele carimbou por cima."], ["iris", "fala", "3x + 4 = 25. É a primeira vez que a letra entra na conta, e o lacre já pede quase metade da via âmbar. O que você faz de um lado, faz do outro."], ["pi", "", "Sugiro x = 42. É a resposta para a vida, o universo e tudo mais. Só nunca me disseram qual era a pergunta."], ["iris", "pensa", "Não é, Pi."]],
          fe: [["spica", "comemora", "O farol acendeu. A luz dele aponta exatamente para a solução."], ["pi", "", "x era 7. Ninguém me pede desculpas."], ["dizima", "", "Sete medidas de fermento. Com 42, a padaria tinha saído voando."]] },
        { c: "matematica", mi: 15, n: "Jardim Geométrico", x: 73.8, y: 37.4,
          ab: [["iris", "comemora", "Meu lugar favorito do planeta. Cada canteiro é um polígono, cada fonte é um círculo perfeito."], ["mira", "fala", "Era. Entropius trocou todos os ângulos por \"ângulos aproximados\". Os jardineiros estão andando em círculos. Literalmente."], ["dizima", "", "Minhas assadeiras são feitas aqui. Eram retângulos de 30 por 40. Voltaram \"meio retangulares\". O pão está saindo com cinco cantos."], ["iris", "aponta", "Ângulos, perímetros, áreas, Pitágoras. Vamos replantar com régua e compasso."]],
          fe: [["iris", "comemora", "A soma dos ângulos internos de cada triângulo voltou a dar 180°. Eu poderia chorar."], ["pi", "", "Ela está chorando. Probabilidade: 100%."], ["dizima", "", "Assadeira de 30 por 40: 1 200 centímetros quadrados de pão, quatro cantos. Como deve ser."]] },
        { c: "matematica", mi: 16, n: "Monte da Raiz", x: 50, y: 23,
          ab: [["spica", "aponta", "O cristal está no topo do Monte da Raiz. A trilha sobe em potências e desce em raízes."], ["mira", "pensa", "E no meio tem uma ponte que só abre para quem resolve equação do 2º grau. Dois caminhos possíveis, às vezes um só, às vezes nenhum."], ["dizima", "", "Meu forno fica lá em cima. E o lacre do topo é o mais caprichado do planeta: a via verde inteira e mais da metade da âmbar. Ele foi pegando gosto conforme subia."], ["pi", "", "Eu prefiro quando o discriminante é negativo. Aí ninguém precisa subir."]],
          fe: [["spica", "comemora", "Cristal dos Números recuperado! Ábaco volta a contar direito."], ["iris", "fala", "Potências, raízes, fórmula de Bhaskara: tudo o que vem depois começa aqui. E o forno da Dona Dízima acendeu."]] }
      ] },
    { id: "inercia", n: "Inércia", sub: "Física · Educação Básica", cr: "Cristal do g", cor: "#3FB7B0", gx: 27, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: em Inércia, nada para sem um bom motivo. Os habitantes, os Rolantes, passam a vida inteira tentando frear."], ["rolima", "", "Seu Rolimã, entregador. Quarenta anos de estrada e nunca parei na porta certa: passo, jogo a encomenda e torço. Hoje levo a maçã da Festa da Queda. Ela é solta lá do alto e o planeta aplaude quando cai."], ["orion", "fala", "Só que Entropius arredondou a gravidade daqui para \"mais ou menos\". Metade das coisas cai devagar e a outra metade cai para o lado."], ["aurora", "acao", "Segundo planeta, lacre mais sério: a via verde inteira e um bom pedaço da âmbar já na largada. Física se resolve com medida, diagrama e conta honesta. Bora."], ["pi", "", "Atenção: segundo o meu manual, se eu me soltar aqui, só paro em outra galáxia."], ["orion", "aponta", "Então segura firme. A primeira lei de Newton não perdoa ninguém."]],
      fim: [["rolima", "", "Soltei a maçã. Caiu para baixo: 9,8 metros por segundo a mais a cada segundo. Nem 10, nem \"mais ou menos\". O planeta aplaudiu de pé, rolando."], ["pi", "", "Ela caiu em mim. Dizem que isso já rendeu uma boa ideia a alguém. A mim rendeu um amassado."], ["rolima", "", "E eu parei. Na porta certa, pela primeira vez. Atrito, quem diria."], ["ent", "", "Interessante. Vocês insistem em medir tudo. Eu prefiro estimar: dá menos trabalho e mais formulários."], ["aurora", "pensa", "Ele não parece mau. Parece... cansado."], ["pi", "", "Cansado ou não, ele carimbou a minha antena."], ["nar", "", "Nota da Enciclopédia: a poesia dos auditores cósmicos é a terceira pior do universo. Entropius ameaçou recitar. A tripulação decolou em tempo recorde."]],
      cont: [
        { c: "fisica", mi: 11, n: "Penhasco da Gangorra", x: 20, y: 49.5,
          ab: [["rigel", "fala", "Primeira parada: o Penhasco da Gangorra. Os Rolantes construíram tudo aqui com alavancas, sombras e lupas."], ["rolima", "", "Eu atravesso o penhasco pela gangorra todo dia. Hoje ela me arremessou. A maçã foi parar numa árvore, o que para uma maçã é voltar ao serviço."], ["aurora", "aponta", "Antes de qualquer fórmula: observar, medir, perguntar. Sem isso, nada do resto funciona."], ["pi", "", "Eu observei que estou com medo. Isso conta como dado?"]],
          fe: [["rigel", "comemora", "A gangorra voltou a equilibrar! Peso de um lado, braço comprido do outro."], ["aurora", "fala", "Ciência é isso: uma pergunta, um teste e a coragem de aceitar o resultado. E conta, Pi. Anotei."]] },
        { c: "fisica", mi: 0, n: "Ponte da Régua", x: 48.3, y: 87.5,
          ab: [["antares", "fala", "A Ponte da Régua liga as duas metades do continente. Entropius trocou os metros por \"passinhos\"."], ["rolima", "", "A placa diz \"uns duzentos passinhos\". Passinho de quem? Eu não dou passo, eu rolo."], ["orion", "pensa", "Sem unidade, nenhum número significa nada. Medidas, notação científica, vetores e gráficos: é a caixa de ferramentas do planeta inteiro."], ["pi", "", "Minha altura é 3 passinhos. Ou 40 centímetros. Ou meio Órion."]],
          fe: [["antares", "comemora", "Ponte medida, ponte firme. Cada viga em metro, cada carga em newton."], ["nar", "", "Nota da Enciclopédia: a análise dimensional é o jeito mais barato de descobrir que você errou a conta antes de o professor descobrir."]] },
        { c: "fisica", mi: 12, n: "Vale do Autódromo", x: 78.3, y: 57.8,
          ab: [["orion", "comemora", "O Vale do Autódromo! Corrida toda tarde, e agora ninguém sabe mais quem chegou primeiro."], ["rolima", "", "Eu ganho todo ano, porque sou o único que não tenta frear na chegada. Este ano me deram \"segundo lugar, mais ou menos\"."], ["aurora", "aponta", "Com metro e segundo na mão, dá para descrever o movimento: posição, velocidade, aceleração e o gráfico de cada uma."], ["pi", "", "Proponho que eu cronometre. Tenho um relógio interno de altíssima precisão e baixíssima autoestima."]],
          fe: [["orion", "comemora", "Velocidade média calculada, gráfico lido. A área sob o gráfico v × t deu o deslocamento certinho. Primeiro lugar: Seu Rolimã, sem \"mais ou menos\"."], ["pi", "", "Cheguei em último. Mas com aceleração constante."]] },
        { c: "fisica", mi: 13, n: "Monte da Rampa", x: 49, y: 31.3,
          ab: [["aurora", "fala", "No Monte da Rampa, os Rolantes sobem caixas o dia todo. Desde que Entropius chegou, as caixas sobem sozinhas."], ["rolima", "", "A minha caixa de maçã subiu a rampa sem mim. Fiquei ofendido. Quarenta anos empurrando e ela nunca tinha tomado a iniciativa."], ["orion", "pensa", "A gente já sabe descrever o movimento. Agora é a causa dele: nada sobe sem força. Diagrama de corpo livre: peso, normal, atrito. Newton nos três atos."]],
          fe: [["aurora", "comemora", "Achei a força escondida: Entropius tinha posto um ventilador atrás da rampa. Com formulário de autorização colado nele."], ["orion", "fala", "Força resultante é massa vezes aceleração. Não existe atalho, nem para auditor cósmico."]] },
        { c: "fisica", mi: 14, n: "Forte do Canhão", x: 75.3, y: 35.4,
          ab: [["castor", "acao", "O Forte do Canhão defende o planeta dos meteoros. O problema: o canhão recua tanto que derruba o próprio forte."], ["rolima", "", "Em dia de pressa eu peço carona no canhão. Hoje não, obrigado. A maçã já voou o suficiente."], ["aurora", "fala", "Energia, trabalho, potência, impulso e quantidade de movimento. Quando o projétil vai para um lado, o canhão vai para o outro."], ["pi", "", "Eu me voluntario para não ficar atrás do canhão."]],
          fe: [["castor", "comemora", "Canhão recalibrado! A quantidade de movimento total se conservou, e o forte também."], ["nar", "", "Nota da Enciclopédia: a energia não se cria nem se perde. A paciência dos Rolantes, sim."]] },
        { c: "fisica", mi: 15, n: "Represa das Comportas", x: 20, y: 77.8,
          ab: [["rigel", "fala", "A Represa segura o maior lago de Inércia. Entropius arredondou a densidade da água para \"molhada\"."], ["orion", "aponta", "Equilíbrio, torque, pressão, Stevin, Pascal e Arquimedes. Metade do planeta ficou para trás e o lacre acompanha: mais da metade da via âmbar. Se errar a conta, a represa vira cachoeira."], ["pi", "", "Eu boio? Pergunta séria."]],
          fe: [["rigel", "comemora", "Comportas no lugar, e a pressão no fundo do lago bate com ρ·g·h."], ["aurora", "fala", "E sim, Pi, você boia: o empuxo é maior que o seu peso."], ["rolima", "", "A maçã também boia. Descobri sem querer, e fui buscar a nado. Rolando, a nado."]] },
        { c: "fisica", mi: 16, n: "Vulcão Fornalha", x: 54, y: 70.8,
          ab: [["antares", "comemora", "Lar doce lar: o Vulcão Fornalha. Aqui a gente forja metal e mede calor."], ["antares", "pensa", "Entropius confundiu calor com temperatura em todos os termômetros da ilha. Agora tudo ferve a \"quentinho\"."], ["rolima", "", "Só peço que a maçã chegue crua. Maçã assada não vale para a festa. Está no regulamento, e esse eu li."], ["rigel", "fala", "Calorimetria, dilatação, gases e máquinas térmicas. Hora de separar uma coisa da outra."]],
          fe: [["antares", "comemora", "Termômetros consertados! Temperatura mede a agitação das partículas; calor é energia passando de um corpo para outro."], ["pi", "", "Eu derreti um pouquinho. Mas já esfriei. Equilíbrio térmico."]] },
        { c: "fisica", mi: 17, n: "Farol dos Prismas", x: 19.3, y: 29,
          ab: [["rigel", "fala", "O Farol dos Prismas manda luz e som para o planeta inteiro. É por ele que os Rolantes sabem a hora da festa. Entropius desafinou tudo."], ["aurora", "aponta", "Reflexão, refração, lentes, ondas e som. Frequência, comprimento de onda e a velocidade que liga os dois."], ["pi", "", "Eu cantava em lá 440. Antes de ele mexer na minha frequência."]],
          fe: [["rigel", "comemora", "Arco-íris de volta! A luz branca se separa de novo nas cores."], ["nar", "", "Nota da Enciclopédia: v = λ·f é a equação mais cantada de Inércia. Virou hino."]] },
        { c: "fisica", mi: 18, n: "Campo das Torres", x: 42, y: 49,
          ab: [["castor", "fala", "O Campo das Torres gera a eletricidade de Inércia. Entropius ligou tudo em série com tudo: uma lâmpada queima, o planeta apaga."], ["aurora", "acao", "Carga, campo, corrente, resistência, potência e ímã. Minha especialidade. E a via roxa, que vinha só espiando, aparece de verdade neste lacre: tem problema comprido no caminho. Cuidado com os fios."]],
          fe: [["castor", "comemora", "Luz de novo em cada casa! Resistores no lugar, consumo calculado em kWh."], ["aurora", "fala", "E ninguém levou choque. Quase ninguém."], ["pi", "", "Eu levei. Agora eu vejo cheiros."]] },
        { c: "fisica", mi: 19, n: "Observatório do Átomo", x: 80, y: 81.4,
          ab: [["orion", "pensa", "O último continente é o Observatório do Átomo. Aqui a física clássica para de funcionar do jeito que você espera."], ["rolima", "", "É do alto dele que a maçã é solta. Subi. E, pela primeira vez na vida, vou tentar parar lá em cima."], ["aurora", "fala", "Fóton, efeito fotoelétrico, radioatividade: a física moderna do Ensino Médio. É a porta para tudo o que vem depois."], ["pi", "", "Se a física clássica pode parar de funcionar, eu também posso?"]],
          fe: [["orion", "comemora", "Cristal do g recuperado. E com ele, a certeza de que a gente aguenta coisa ainda mais estranha."], ["aurora", "fala", "Inércia está salva. Seu Rolimã, pode soltar."]] }
      ] },
    { id: "parabola", n: "Parábola Prime", sub: "Matemática · Ensino Médio", cr: "Cristal do π", cor: "#B57BF2", gx: 42, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: em Parábola Prime as cidades são construídas sobre gráficos. Quem mora no vértice paga mais imposto."], ["selene", "fala", "Entropius arredondou π para 3 aqui. Minha bicicleta virou um hexágono com boa vontade."], ["iris", "pensa", "É literal: com π igual a 3, a volta do círculo mede o mesmo que um hexágono desenhado dentro dele. Toda roda do planeta ganhou seis cantos."], ["pi", "", "Ele arredondou o meu nome. Agora eu me chamo 3. É humilhante.", "3"], ["mira", "comemora", "Então a gente devolve as casas decimais. Uma por continente, e são oito continentes."], ["iris", "aponta", "E o lacre mudou de patamar: via verde, via âmbar quase inteira e o primeiro canto da roxa. É o Ensino Médio. Os problemas compridos começam a aparecer, poucos de cada vez."]],
      fim: [["selene", "comemora", "Cristal do π de volta! 3,14159... e contando. Minha bicicleta voltou a ter rodas. Redondas."], ["ent", "", "Vocês sabem que π tem infinitas casas, certo? Eu só queria economizar tinta."], ["iris", "fala", "Ninguém precisa escrever todas. Precisa entender de onde elas vêm."], ["ent", "", "...Anotado. Para fins de auditoria, claro."], ["pi", "", "Ele anotou com π valendo 3,14. Já é um começo."]],
      cont: [
        { c: "matematica", mi: 17, n: "Arcos das Funções", x: 20, y: 32,
          ab: [["selene", "aponta", "Os Arcos das Funções sustentam a capital. Cada arco é o gráfico de uma função: cada entrada, uma saída só."], ["iris", "fala", "Domínio, imagem, função afim e quadrática. Entropius trocou as leis dos arcos e eles começaram a se cruzar."], ["pi", "", "Um arco me deu duas saídas diferentes para a mesma entrada. Isso é permitido?", "3"], ["iris", "aponta", "Se dá duas saídas para a mesma entrada, não é função. É crime matemático."]],
          fe: [["selene", "comemora", "Arcos no lugar! O vértice da parábola central voltou para o ponto mais alto. A prefeita mora nele e voltou a pagar o imposto mais alto. Não agradeceu."], ["pi", "", "Ganhei uma casa decimal de volta. 3,1. Já dá para me apresentar numa festa.", "3,1"]] },
        { c: "matematica", mi: 18, n: "Cânion Exponencial", x: 50.7, y: 29.5,
          ab: [["mira", "fala", "O Cânion Exponencial fica duas vezes mais fundo a cada passo. Quem cai lá dentro demora para voltar."], ["iris", "aponta", "Função a gente já tem. Agora é a que cresce mais rápido que todas, e a inversa dela. O log é a pergunta: \"a que expoente eu elevo para chegar aqui?\""], ["pi", "", "Quanto tempo eu levaria para cair até o fundo? Resposta que eu quero: nenhum.", "3,1"]],
          fe: [["mira", "comemora", "Escada logarítmica instalada! Cada degrau agora vale uma potência de 10."], ["nar", "", "Nota da Enciclopédia: juros compostos também são exponenciais. Os parabolenses aprenderam isso da pior maneira."], ["pi", "", "3,14. Agora sim eu pareço alguém.", "3,14"]] },
        { c: "matematica", mi: 19, n: "Templo do Relógio de Sol", x: 75.3, y: 33.6,
          ab: [["iris", "fala", "O Templo do Relógio de Sol mede o tempo pelas sombras. Com π valendo 3, a sombra fecha a volta antes do Sol, e o relógio erra todo dia."], ["selene", "pensa", "Seno, cosseno, tangente, o ciclo trigonométrico, as leis dos senos e dos cossenos. Triângulo em todo canto."], ["pi", "", "Faltam cinco casas e eu já sei que horas são: tarde.", "3,14"]],
          fe: [["iris", "comemora", "Sombras certas de novo. O ciclo trigonométrico fecha em 2π radianos, com o π inteiro."], ["pi", "", "Gostei do seno. Ele sobe, desce e volta. Igual ao meu humor.", "3,141"]] },
        { c: "matematica", mi: 1, n: "Ilha da Pirâmide e da Esfera", x: 23.3, y: 56.6,
          ab: [["selene", "fala", "Nesta ilha moram os sólidos geométricos mais antigos do planeta. Entropius encolheu a esfera e esticou a pirâmide."], ["iris", "aponta", "Geometria plana e espacial: áreas, volumes, semelhança. A esfera tem volume 4πr³/3, com o π de verdade. Metade do planeta: o lacre já pede quase toda a via âmbar."]],
          fe: [["selene", "comemora", "Volumes restaurados! A esfera cabe exatamente onde deveria."], ["pi", "", "Medi a pirâmide: um terço do volume do prisma de mesma base e altura. Estou impressionado e um pouco intimidado.", "3,1415"]] },
        { c: "matematica", mi: 2, n: "Jardim dos Dados", x: 46.7, y: 60,
          ab: [["mira", "comemora", "O Jardim dos Dados! Minha casa. Tudo aqui é sorteio, sequência ou contagem."], ["mira", "pensa", "O problema: Entropius viciou os dados. Agora sai sempre 3."], ["pi", "", "Sai sempre 3. Eu estou levando para o lado pessoal.", "3,1415"], ["iris", "fala", "Princípio da contagem, arranjos, combinações, probabilidade, PA e PG."]],
          fe: [["mira", "comemora", "Dados honestos de novo! A chance de cada face voltou a ser 1/6."], ["pi", "", "Calculei a probabilidade de a Mira ganhar de mim nos dados: alta. A de eu jogar de novo: zero.", "3,14159"]] },
        { c: "matematica", mi: 20, n: "Cidade das Matrizes", x: 78, y: 63,
          ab: [["selene", "comemora", "A Cidade das Matrizes. Eu desenhei metade destas quadras."], ["selene", "pensa", "Entropius trocou as linhas pelas colunas em todas as ruas. Os moradores entram em casa e saem no vizinho."], ["pi", "", "Meu hotel era linha 3, coluna 1. Dormi na linha 1, coluna 3. O hóspede de lá foi muito compreensivo.", "3,14159"], ["iris", "aponta", "Matrizes, determinantes e sistemas lineares. Cada endereço é uma entrada da tabela."]],
          fe: [["selene", "comemora", "Ruas no lugar e determinante diferente de zero: o sistema tem solução única. Todo mundo achou a própria casa."], ["nar", "", "Nota da Enciclopédia: a Cidade das Matrizes é a única do universo em que \"Transposta\" é nome de bairro."], ["pi", "", "3,141592. Seis casas decimais. É mais casa do que muito morador daqui tem.", "3,141592"]] },
        { c: "matematica", mi: 21, n: "Lagoa Circular", x: 21.3, y: 75.5,
          ab: [["iris", "fala", "A Lagoa Circular é perfeita: todos os pontos da margem ficam à mesma distância do centro."], ["mira", "fala", "Ficavam. Agora a margem é \"redondinha\". E os píeres, que eram retas, estão tortos."], ["selene", "aponta", "Geometria analítica: ponto, reta, distância e circunferência no plano cartesiano. Aqui a geometria e as funções viram a mesma conta."]],
          fe: [["iris", "comemora", "(x − a)² + (y − b)² = r². A lagoa é um círculo de novo."], ["pi", "", "Dei uma volta inteira na margem: 2πr. Com quase todo o π, finalmente.", "3,1415926"]] },
        { c: "matematica", mi: 22, n: "Ilha Espiral", x: 75.3, y: 81.4,
          ab: [["selene", "fala", "O cristal está na Ilha Espiral, onde girar é multiplicar. Último lacre do planeta: verde e âmbar inteiras e um bom terço da roxa."], ["iris", "pensa", "Números complexos e polinômios. Multiplicar por i é girar 90° no plano. Entropius vai odiar: não dá para arredondar uma rotação."], ["pi", "", "i ao quadrado dá −1. Achei isso bonito e assustador ao mesmo tempo.", "3,1415926"]],
          fe: [["selene", "comemora", "Cristal do π recuperado! E o Pi voltou a se chamar Pi."], ["pi", "", "3,14159... Pi. Podem me chamar pelo nome completo. Vai demorar um pouco."]] }
      ] },
    { id: "limes", n: "Limes", sub: "Matemática · Graduação", cr: "Cristal do e", cor: "#6F7BFF", gx: 57, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: Limes é o planeta em que você chega cada vez mais perto e nunca termina de chegar. Os turistas odeiam. Os matemáticos amam."], ["sirius", "fala", "Aqui o Entropius fez algo pior: cortou o infinito. Disse que \"nenhum processo precisa de mais de dez passos\"."], ["epsilon", "", "Dona Épsilon, maratonista. Corro metade do que falta, depois metade do que sobrou, e assim por diante. Eu ia chegar. No décimo passo ele me parou. Estou a um milésimo da fita há três dias."], ["deneb", "pensa", "Sem limite, não tem derivada. Sem derivada, ninguém sabe como nada muda. O planeta ficou congelado no mesmo instante."], ["pi", "", "Estou parado há três horas no mesmo instante. Ou foi um instante só? Não sei mais."], ["spica", "estudo", "E o lacre veio em triplicata, como ele gosta: verde e âmbar completas e um terço da roxa. É a graduação. Daqui em diante, toda fase tem problema comprido."], ["sirius", "aponta", "Calma. O infinito não tem pressa. A gente tem."]],
      fim: [["epsilon", "", "Cheguei. Infinitos passos, tempo finito. A fita estava lá me esperando desde o começo."], ["pi", "", "Ela levou três dias e o infinito inteiro. Eu cronometrei. Faltou visor."], ["sirius", "comemora", "Cristal do e recuperado. Tudo voltou a variar: rios correm, relógios andam."], ["ent", "", "Posso fazer uma confissão? Eu não arredondo por maldade. O Arquivo Central me mandou simplificar o universo até ele caber numa pasta."], ["deneb", "pensa", "Arquivo Central?"], ["ent", "", "Uma máquina antiquíssima. Se o universo não estiver \"simples\" no fim da auditoria, ele é apagado. Eu só quis ajudar do jeito que sei: com borracha."], ["atlas", "pensa", "Então o problema não é você. É a pasta."], ["pi", "", "Eu sempre desconfiei de pastas."]],
      cont: [
        { c: "matematica", mi: 0, n: "Portal das Curvas", x: 78.3, y: 56,
          ab: [["sirius", "fala", "O Portal das Curvas é a entrada de Limes. Só passa quem domina funções, trigonometria e exponenciais sem tropeçar."], ["spica", "estudo", "É tudo o que a gente consertou em Parábola Prime, agora de uma vez. Pré-cálculo: a revisão que separa quem sobrevive ao cálculo de quem só sobrevive."], ["epsilon", "", "Passei por aqui correndo, há muito tempo. Recomendo passar devagar."]],
          fe: [["sirius", "comemora", "Portal aberto. Agora sim, cálculo."], ["pi", "", "Atravessei o portal e não morri. Vou contar isso como derivada positiva."]] },
        { c: "matematica", mi: 3, n: "Monte da Tangente", x: 47.7, y: 27.7,
          ab: [["deneb", "aponta", "No Monte da Tangente, a ponte encosta na montanha num ponto só. A inclinação da ponte é a derivada."], ["sirius", "fala", "Limites, derivadas e as primeiras integrais. A ideia central é simples: olhar de muito perto. Foi exatamente isso que ele proibiu."], ["pi", "", "Se eu olhar de perto o bastante, tudo parece reta. Inclusive o Sírius."]],
          fe: [["deneb", "comemora", "Ponte tangente reinstalada. Derivada é taxa de variação: o velocímetro do mundo."], ["epsilon", "", "Meu velocímetro voltou. Marca cada vez menos, mas marca."], ["sirius", "fala", "E integral é soma de pedacinhos. Muitos pedacinhos."]] },
        { c: "matematica", mi: 4, n: "Terraços do Volume", x: 78, y: 34.8,
          ab: [["spica", "fala", "Os Terraços do Volume empilham camadas de terra. Para saber quanto tem, só integrando."], ["sirius", "pensa", "Integrais em várias variáveis, séries, gradiente. O mundo tem mais de uma dimensão, e algumas somas têm infinitas parcelas."], ["epsilon", "", "Infinitas parcelas é comigo. Meia pista, mais um quarto, mais um oitavo. Ele carimbou \"soma interminável, indeferida\"."]],
          fe: [["spica", "comemora", "Volume calculado camada por camada. Integral dupla, integral tripla, tudo fecha."], ["epsilon", "", "E a minha série fecha também: meio, mais um quarto, mais um oitavo, e assim por diante, dá exatamente um. Uma pista inteira. Eu sempre soube. Agora posso provar."], ["pi", "", "Agora eu sei o meu volume. Prefiro não comentar."]] },
        { c: "matematica", mi: 5, n: "Cidadela dos Vetores", x: 46, y: 59.5,
          ab: [["selene", "comemora", "A Cidadela dos Vetores! Torres em todas as direções, todas combinações lineares umas das outras."], ["selene", "pensa", "Entropius derrubou a base. Sem base, ninguém consegue escrever coordenada nenhuma. O carteiro desistiu na terça."], ["deneb", "fala", "Álgebra linear: espaços vetoriais, transformações, autovalores. É a gramática da matemática moderna. E o lacre já passou de um terço da via roxa."]],
          fe: [["selene", "comemora", "Base reconstruída e linearmente independente. A Cidadela voltou a ficar de pé."], ["nar", "", "Nota da Enciclopédia: autovetores são as setas que uma transformação só estica, sem mudar a direção. Na Cidadela, são celebridades."]] },
        { c: "matematica", mi: 6, n: "Delta dos Rios", x: 16.7, y: 56.6,
          ab: [["deneb", "fala", "O Delta dos Rios é o meu continente. Cada rio obedece a uma equação diferencial: a correnteza depende de onde a água está."], ["sirius", "aponta", "Derivada a gente já sabe. Aqui a pergunta vira do avesso: conhecendo a taxa, qual é a função? Crescimento, decaimento, oscilação."], ["pi", "", "Se eu cair no rio, a equação diz onde eu paro?"], ["deneb", "fala", "Diz. Com condição inicial."]],
          fe: [["deneb", "comemora", "Rios correndo de novo! Solução geral, solução particular, condição inicial no lugar."], ["pi", "", "Fui levado pela correnteza e voltei pelo outro rio. Solução periódica."]] },
        { c: "matematica", mi: 7, n: "Colina do Sino", x: 18, y: 31.3,
          ab: [["mira", "fala", "A Colina do Sino tem a forma da curva normal. E tem uma roda-gigante de sorteio no topo."], ["deneb", "pensa", "Probabilidade e estatística: variáveis aleatórias, distribuições, inferência. Entropius queria trocar a curva por um retângulo. \"Mais fácil de arquivar.\""]],
          fe: [["mira", "comemora", "Curva normal restaurada! A maioria perto da média, poucos lá nas pontas."], ["pi", "", "Eu sou um ponto lá na ponta. Prefiro dizer que sou raro."]] },
        { c: "matematica", mi: 8, n: "Torre do Relógio Numérico", x: 36.5, y: 80,
          ab: [["spica", "comemora", "A Torre do Relógio Numérico: engrenagens que calculam o que ninguém resolve na mão."], ["spica", "fala", "Entropius quer trocar todo método por \"dá mais ou menos\". Ironia: cálculo numérico é a arte de errar pouco e saber quanto."], ["sirius", "aponta", "Erros, raízes por iteração, interpolação, integração numérica."]],
          fe: [["spica", "comemora", "Engrenagens alinhadas! O método de Newton convergiu em poucos passos. Menos de dez, e desta vez por mérito."], ["nar", "", "Nota da Enciclopédia: a diferença entre um engenheiro e um auditor é que o engenheiro sabe o tamanho do erro."]] },
        { c: "matematica", mi: 9, n: "Templo das Transformadas", x: 64, y: 85.5,
          ab: [["sirius", "fala", "O cristal está no Templo das Transformadas. Aqui, problemas difíceis viram problemas fáceis em outro idioma."], ["deneb", "aponta", "Séries de Fourier, transformadas, funções especiais: ferramentas de física de verdade. É o lacre mais completo de Limes: metade da via roxa."], ["epsilon", "", "Estou a um milionésimo da fita. Vão na frente. Eu alcanço."]],
          fe: [["sirius", "comemora", "Cristal do e recuperado. 2,71828... e o planeta voltou a variar."], ["pi", "", "Eu me transformei em frequências e voltei. Não recomendo, mas foi bonito."]] }
      ] },
    { id: "quanta", n: "Quanta", sub: "Física · Graduação", cr: "Cristal do h", cor: "#22C3E6", gx: 72, gy: 41,
      intro: [["nar", "", "Nota da Enciclopédia: em Quanta, as coisas não têm lugar definido até alguém medir. Isso torna os correios muito complicados."], ["talvez", "", "Seu Talvez, carteiro. Tenho uma encomenda para o senhor Entropius. Ela está entregue e não está, até alguém assinar. Ninguém assina. Carrego há trinta anos, ou há dez minutos. Depende de quem olha."], ["vega", "comemora", "Finalmente um planeta divertido. Aqui o Entropius quer arredondar a constante de Planck para zero."], ["aurora", "pensa", "Se h for zero, a energia deixa de vir em pacotes. E os átomos... deixam de ser estáveis. O lacre é triplicata autenticada: verde, âmbar e quase metade da roxa."], ["ent", "", "Não é pessoal. O Arquivo exige um universo simples, e um universo sem quântica cabe em bem menos papel. E não assino encomenda sem ler. É questão de princípio."], ["vega", "fala", "E não cabe nenhuma estrela, porque elas dependem da quântica para brilhar. Aposto que o Arquivo não leu essa parte."], ["pi", "", "Probabilidade de eu estar em dois lugares agora: 50%. Probabilidade de os dois estarem com medo: 100%."], ["nar", "", "Nota da Enciclopédia: em Quanta, o altamente improvável acontece antes do café. Ontem uma baleia e um vaso de petúnias surgiram no céu ao mesmo tempo. Ninguém soube explicar. O vaso pareceu já esperar por isso."]],
      fim: [["vega", "comemora", "Cristal do h recuperado. Os átomos estão estáveis, e as estrelas podem continuar brilhando."], ["talvez", "", "E ele assinou. A encomenda escolheu estar entregue. Trinta anos de carreira, minha primeira certeza."], ["ent", "", "Era do Arquivo Central. Último aviso: universo simples até o fim do expediente, ou apagado. Remetente: Horizonte, ao lado do buraco negro."], ["ent", "", "Vocês recuperaram cinco cristais... aprendendo. Não arredondando. Eu nunca tinha pensado nisso. O Arquivo não aceita súplicas. Só aceita compreensão."], ["atlas", "fala", "Então ele vai ter que aceitar a gente."], ["pi", "", "Isso foi uma frase de efeito? Foi, né? Eu gravei."]],
      cont: [
        { c: "fisica", mi: 1, n: "Fortaleza do Giroscópio", x: 15.3, y: 61.3,
          ab: [["orion", "comemora", "A Fortaleza do Giroscópio. É a mecânica de Inércia, agora com o cálculo de Limes."], ["orion", "fala", "Entropius travou os giroscópios. Sem momento angular conservado, a fortaleza tomba."], ["talvez", "", "Entrego aqui toda semana. O endereço gira, mas pelo menos gira sempre para o mesmo lado."]],
          fe: [["orion", "comemora", "Giroscópios girando! Torque, momento de inércia, tudo no lugar."], ["pi", "", "Girei junto. Estou vendo três Órions. Todos convencidos."]] },
        { c: "fisica", mi: 2, n: "Costa das Ondas Congeladas", x: 74, y: 79,
          ab: [["rigel", "fala", "A Costa das Ondas Congeladas era um balneário. Entropius congelou as ondas no meio do caminho."], ["antares", "pensa", "E as fontes termais ao lado esquentaram demais. Oscilações, ondas e calor: uma praia inteira de física."]],
          fe: [["rigel", "comemora", "Ondas correndo de novo! Oscilador harmônico, ressonância e som afinado."], ["antares", "comemora", "E as fontes termais na temperatura certa. Primeira lei da termodinâmica respeitada."], ["pi", "", "Fiz surfe. Fui a onda mais feliz da costa."]] },
        { c: "fisica", mi: 3, n: "Ilha da Bobina", x: 66.7, y: 25.4,
          ab: [["aurora", "acao", "A Ilha da Bobina gera os campos de Quanta. Tempestade elétrica o dia inteiro."], ["castor", "fala", "Entropius apagou uma das equações de Maxwell. Sobraram três, \"número mais redondo\". A luz deste planeta está piscando."], ["vega", "pensa", "Gauss, Ampère, Faraday. Sem uma delas, não existe onda eletromagnética."]],
          fe: [["aurora", "comemora", "Maxwell completo! A luz voltou a se propagar como deve."], ["nar", "", "Nota da Enciclopédia: quatro equações descrevem toda a eletricidade, todo o magnetismo e toda a luz. Os quantanos as tatuam em lugares discretos."]] },
        { c: "fisica", mi: 4, n: "Catedral dos Espelhos", x: 42.7, y: 41.3,
          ab: [["rigel", "fala", "Na Catedral dos Espelhos, os vitrais focam a luz do sol no altar."], ["vega", "fala", "Com Maxwell de volta, a luz é onda de novo, e onda interfere. Entropius desalinhou as lentes: reflexão, refração, interferência, difração."]],
          fe: [["rigel", "comemora", "Foco no altar! E as franjas de interferência voltaram a aparecer na parede."], ["pi", "", "Vi meu reflexo em 400 espelhos. Somos todos lindos."]] },
        { c: "fisica", mi: 5, n: "Oficina do Laboratório", x: 65.3, y: 52.5,
          ab: [["castor", "comemora", "A Oficina! Bagunçada, perfeita, cheia de fio solto."], ["castor", "pensa", "Só que Entropius sumiu com todas as barras de erro. Agora ninguém sabe se um resultado é bom."], ["aurora", "fala", "Medida, incerteza, gráfico, ajuste. É onde a teoria encontra a realidade. Metade do planeta: o lacre chega à metade da via roxa."]],
          fe: [["castor", "comemora", "Barras de erro de volta! Medida com incerteza é medida honesta."], ["aurora", "fala", "E o gráfico linearizado bateu com a teoria, dentro do erro."], ["talvez", "", "Incerteza eu respeito. É o meu sobrenome."]] },
        { c: "fisica", mi: 6, n: "Cidade do Circuito", x: 31.3, y: 81.4,
          ab: [["castor", "fala", "A Cidade do Circuito é uma placa gigante. Cada rua é uma trilha de cobre."], ["aurora", "aponta", "Kirchhoff, capacitores, indutores, corrente alternada. Entropius inverteu a polaridade de metade da cidade."]],
          fe: [["castor", "comemora", "Nós e malhas equilibrados! A corrente que entra num nó é a corrente que sai."], ["pi", "", "Dei a volta numa malha inteira e voltei ao ponto de partida. A soma das tensões deu zero."]] },
        { c: "fisica", mi: 7, n: "Refinaria a Vapor", x: 20, y: 31.8,
          ab: [["antares", "comemora", "Refinaria a Vapor. Motores, ciclos, chaminés. Meu tipo de lugar."], ["antares", "pensa", "Entropius quer um motor com rendimento de 100%. Eu disse que não dá. Ele protocolou o formulário 100-R, \"rendimento total\"."], ["vega", "fala", "As leis da termodinâmica, a entropia, o ciclo de Carnot. Ironia: o Auditor da Entropia não entende de entropia."]],
          fe: [["antares", "comemora", "Ciclo de Carnot restaurado. Nenhuma máquina térmica chega a 100%, e está tudo bem."], ["ent", "", "O formulário 100-R voltou. Indeferido. Pela natureza. Eu... ainda estou processando isso."], ["pi", "", "Ele está processando. Em triplicata."]] },
        { c: "fisica", mi: 8, n: "Rio dos Canos", x: 52, y: 71,
          ab: [["rigel", "fala", "O Rio dos Canos leva água para todas as ilhas flutuantes de Quanta."], ["orion", "pensa", "Pressão, vazão, Bernoulli, viscosidade. Entropius deixou os canos todos da mesma largura, \"para padronizar\"."]],
          fe: [["rigel", "comemora", "Vazão contínua: onde o cano estreita, a água acelera."], ["pi", "", "Fui pelo cano. Saí mais rápido do que entrei. Equação da continuidade comprovada."]] },
        { c: "fisica", mi: 9, n: "Pináculo do Átomo", x: 87.3, y: 45.4,
          ab: [["vega", "fala", "O Pináculo do Átomo. Aqui a física fica moderna de verdade."], ["vega", "pensa", "Relatividade restrita, fóton, átomo, núcleo. Entropius quer arredondar a velocidade da luz para \"muito rápido\"."], ["aurora", "fala", "O Observatório do Átomo, lá em Inércia, era só a porta. Agora a gente entra. Segura que lá vem."]],
          fe: [["vega", "comemora", "As linhas do espectro do hidrogênio voltaram para onde a teoria manda."], ["pi", "", "Viajei perto da velocidade da luz e envelheci menos. Mesmo assim, estou com sono."]] },
        { c: "fisica", mi: 10, n: "Ilha em Dois Lugares", x: 8.7, y: 87,
          ab: [["vega", "comemora", "O cristal está na Ilha em Dois Lugares. Ela fica aqui e ali até alguém medir."], ["orion", "pensa", "Mecânica analítica, quântica e física estatística. O lacre mais exigente de Quanta: mais da metade da via roxa."], ["talvez", "", "É o endereço que eu mais gosto. Nunca errei a entrega aqui. Também nunca acertei."], ["pi", "", "Se eu medir a ilha, ela escolhe um lugar. E se escolher o lugar errado?"], ["vega", "fala", "Não existe lugar errado. Existe probabilidade. É assim que a quântica funciona."]],
          fe: [["vega", "comemora", "Cristal do h recuperado: 6,626 × 10⁻³⁴ joule-segundo, exato por definição."], ["pi", "", "Achei que a ilha ia escolher um lugar. Ela escolheu a gente."]] }
      ] },
    { id: "horizonte", n: "Horizonte", sub: "Astronomia · Capítulo final", cr: "Cristal do c", cor: "#F2B94B", gx: 87, gy: 60,
      intro: [["nar", "", "Nota da Enciclopédia: Horizonte orbita um buraco negro. Os moradores dizem que é o melhor lugar do universo para ver o pôr do sol. Infelizmente, ele nunca termina de se pôr. Há um restaurante com vista para o fim de tudo; as reservas são feitas com alguns bilhões de anos de antecedência."], ["ocaso", "", "Madame Ocaso, maître. A mesa da janela está reservada para o Arquivo Central desde a inauguração. Mesa para um. Ele nunca veio. Dizem que só sai da pasta quando terminar de ler o universo."], ["lyra", "fala", "É aqui que ele mora. E aqui está o último cristal: o da velocidade da luz. O lacre é do próprio Arquivo: verde, âmbar e mais da metade da roxa. Ele quer ver quase tudo."], ["ent", "", "Eu vou junto. Se o Arquivo vai julgar o universo, que me julgue também."], ["hadar", "pensa", "Um velho navegador reconhece um velho burocrata. Bem-vindo à tripulação, Ludovico. Temporariamente."], ["pi", "", "Probabilidade de vencermos: parei de calcular. Descobri que estudar muda a probabilidade."]],
      fim: [["nar", "", "Nota da Enciclopédia: o Arquivo Central nunca foi derrotado. Foi convencido. A diferença é enorme e rende bem menos explosões."], ["ent", "", "O Arquivo leu tudo. Cada aula, cada exercício, do fácil ao difícil. Concluiu: \"universo complicado, porém compreendido. Arquivamento cancelado.\""], ["lyra", "comemora", "As seis constantes estão no lugar. As estrelas brilham do jeito certo."], ["ocaso", "", "O Arquivo cancelou a mesa para um. Pediu outra: dezoito tripulantes, um robô e um auditor. O pôr do sol continua sem terminar, mas a sobremesa chega."], ["ent", "", "E eu fui promovido: Auditor-Chefe da Curiosidade. Vou precisar de muitos formulários novos. A conta do jantar é minha. Em triplicata."], ["atlas", "comemora", "Tripulação... a gente salvou o universo estudando."], ["pi", "", "Probabilidade de existir outro universo para salvar: grande. Probabilidade de eu querer ir junto: surpreendentemente grande."], ["nar", "", "Nota da Enciclopédia: o verbete sobre esta tripulação foi atualizado. Antes dizia \"inofensiva\". Agora diz \"praticamente inofensiva, e muito estudiosa\"."]],
      cont: [
        { c: "observacao", mi: 0, n: "Observatório do Sextante", x: 22, y: 34.2,
          ab: [["hadar", "fala", "O Observatório do Sextante. Navegantes de todo o sistema vêm aqui acertar a posição."], ["lyra", "aponta", "Esfera celeste, coordenadas, estações, fases da Lua. Entropius embaralhou as constelações."], ["ocaso", "", "Os fregueses chegam pelo céu. Sem constelação no lugar, metade das reservas foi parar em outra galáxia."]],
          fe: [["hadar", "comemora", "Estrelas no lugar certo do céu! Ascensão reta e declinação conferidas."], ["pi", "", "Achei o polo celeste. Estava exatamente onde deixamos."]] },
        { c: "observacao", mi: 1, n: "Ilha do Planetário", x: 20.7, y: 78.4,
          ab: [["altair", "fala", "A Ilha do Planetário tem um modelo de todas as órbitas do sistema. Entropius fez tudo girar em círculos perfeitos."], ["orion", "pensa", "Kepler discordaria. É a gravidade de Inércia, agora segurando planetas: elipses, as leis de Kepler, gravitação universal."]],
          fe: [["altair", "comemora", "Elipses de volta! Áreas iguais em tempos iguais."], ["pi", "", "Tracei a minha própria órbita. É uma elipse com excentricidade de ansiedade."]] },
        { c: "observacao", mi: 2, n: "Forja da Estrela", x: 74, y: 37,
          ab: [["nova", "fala", "A Forja da Estrela guarda uma estrela de verdade presa num prisma. Entropius apagou as linhas do espectro dela."], ["lyra", "pensa", "Corpo negro, lei de Wien, espectros, diagrama H-R. A luz conta do que a estrela é feita. Sem a constante de Quanta, essas linhas nem existiriam."]],
          fe: [["nova", "comemora", "Linhas espectrais de volta! Hidrogênio, hélio, cálcio. A estrela tem nome e sobrenome de novo."], ["pi", "", "A estrela piscou para mim. Ou foi cintilação atmosférica. Prefiro acreditar na primeira."]] },
        { c: "observacao", mi: 3, n: "Jardim da Galáxia", x: 46.7, y: 60,
          ab: [["atlas", "comemora", "O Jardim da Galáxia! Um braço espiral inteiro em miniatura."], ["nova", "fala", "Via Láctea, lei de Hubble, Big Bang, radiação cósmica de fundo. Entropius queria o universo parado. \"Parado é mais fácil de medir.\""]],
          fe: [["atlas", "comemora", "O universo voltou a se expandir! As galáxias distantes se afastam, como Hubble mediu."], ["pi", "", "13,8 bilhões de anos de história, e a gente consertou numa tarde. Tá, em várias tardes."]] },
        { c: "observacao", mi: 4, n: "Torre do Tempo Torto", x: 74, y: 77.2,
          ab: [["capella", "fala", "A Torre do Tempo Torto. Perto do buraco negro, os relógios andam mais devagar. É aqui que mora o Arquivo Central."], ["lyra", "pensa", "Relatividade geral e ondas gravitacionais: o espaço-tempo curvo. O último lacre da viagem, e o mais exigente de todos."], ["ent", "", "O Arquivo só aceita uma prova: que vocês entendem o universo. Inclusive a parte em que ele se curva."], ["pi", "", "Uma vez um computador levou sete milhões e meio de anos para dar uma resposta, e ninguém tinha entendido a pergunta. Sugiro a gente entender a pergunta primeiro."]],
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
      intro: [["nar", "", "Nota da Enciclopédia: Troco é um planeta-feira. Tudo ali se compra, se vende e se pesa. Desde a visita do Barão, tudo ali se chuta."], ["quilo", "", "Seu Quilo, pastel de feira. O gabarito do Barão diz que pastel custa \"letra B\". Eu não sei quanto é letra B. Cobro o que o freguês tiver cara de pagar."], ["mira", "fala", "Os feirantes ganharam um gabarito com o preço de tudo. O problema é que os preços mudaram na quarta-feira."], ["pi", "", "Comprei um pastel dele com uma nota de 10 e recebi de troco três bananas e um \"depois eu vejo\". Suspeito de arredondamento. De novo."], ["spica", "estudo", "A Máquina-Mestra daqui é uma registradora do tamanho de um prédio. A manivela travou porque ninguém confere mais a conta."], ["mira", "comemora", "Quatro bancas, oito desafios, cada um mais puxado que o anterior. A gente treina até fazer a conta mais rápido do que o Barão vende a resposta. E o Pi recebe o troco dele."]],
      fim: [["spica", "comemora", "A registradora voltou a girar. A manivela é pesada, e a tripulação inteira sabe onde segurar."], ["quilo", "", "Pastel, 4,50. Nota de 10. Troco, 5,50. Fiz de cabeça e depois fiz de novo, que é para ter certeza. Pode devolver as bananas."], ["pi", "", "Recebi meu troco certo. Fiquei tão emocionado que conferi duas vezes. As bananas eu já tinha comido."], ["bar", "", "Um planeta inteiro fazendo conta de cabeça? Isso é péssimo para os negócios. Vou precisar rever o meu plano de assinatura."], ["mira", "fala", "O melhor é que ninguém decorou nada. Fizeram tantas vezes que virou costume."]],
      cont: [
        { j: "reta", p: 0, n: "Banca da Régua", x: 15, y: 50,
          ab: [["mira", "aponta", "Na Banca da Régua tudo se vende por pedaço: meio queijo, três quartos de melancia, 40% de desconto."], ["quilo", "", "Meio pastel eu vendo. Três quartos de pastel eu já não sei cobrar: no gabarito, fração é sempre \"letra A\"."], ["spica", "fala", "É a Reta numérica: você marca onde cada fração, decimal e porcentagem fica. Estimar o tamanho é o que mais ajuda a entender."]],
          fe: [["mira", "comemora", "Três quartos é maior que dois terços, e agora o feirante também sabe!"], ["pi", "", "Marquei 0,5 exatamente no meio. Foi o ponto alto da minha semana."]] },
        { j: "reta", p: 1, n: "Cais dos Negativos", x: 19, y: 79,
          ab: [["hadar", "fala", "No Cais dos Negativos a maré desce abaixo do zero. Quem não entende número negativo acaba com o barco no seco."], ["spica", "estudo", "Aqui a reta vai para os dois lados, e as frações começam a se somar. Mesma régua, mais cuidado."]],
          fe: [["hadar", "comemora", "Maré em menos um e meio, barco amarrado no ponto certo."], ["pi", "", "Somei um terço com um sexto e deu um meio. Conferi na reta. A reta concordou."]] },
        { j: "balanca", p: 0, n: "Armazém dos Pesos", x: 36, y: 40,
          ab: [["spica", "aponta", "O Armazém dos Pesos tem uma balança de dois pratos. O que sai de um lado tem que sair do outro, senão ela entorta."], ["iris", "fala", "É a Balança: equações do 1º grau. Você isola o x fazendo a mesma coisa dos dois lados."]],
          fe: [["spica", "comemora", "x sozinho num prato, o valor dele no outro. Equilíbrio."], ["pi", "", "Tirei 3 dos dois lados e ninguém reclamou. Isso nunca acontece em reunião."], ["quilo", "", "Um pastel mais 3 de caldo de cana deu 7,50. Então o pastel é 4,50. Olha só. Eu tenho um preço."]] },
        { j: "balanca", p: 1, n: "Ponte da Balança Grande", x: 58, y: 31,
          ab: [["iris", "pensa", "Na Ponte da Balança Grande o x aparece nos dois pratos ao mesmo tempo. Primeiro junta os x de um lado, depois os números do outro."], ["pi", "", "E se eu juntar tudo do mesmo lado?"], ["iris", "fala", "Aí sobra zero do outro. Funciona, só dá mais trabalho."]],
          fe: [["iris", "comemora", "Menor número de passos, balança no nível. A ponte está liberada."], ["pi", "", "Atravessei a ponte. Ela pesou a minha ansiedade e deu um número irracional."]] },
        { j: "alvo", p: 0, n: "Praça do Alvo", x: 54, y: 51,
          ab: [["mira", "comemora", "A Praça do Alvo! Você recebe uns números e precisa chegar num resultado usando mais, menos, vezes e dividido."], ["spica", "fala", "Usar todos os números vale mais. É treino puro de cálculo mental."], ["quilo", "", "Troco é isso aí: chegar no número com as moedas que sobraram na gaveta. Hoje só tenho de 25 e de 1."]],
          fe: [["mira", "comemora", "Na mosca! E sem sobrar nenhum número na mesa."], ["pi", "", "Cheguei no alvo por um caminho que ninguém entendeu. Inclusive eu."]] },
        { j: "alvo", p: 1, n: "Torre dos Quatro Sinais", x: 79, y: 39,
          ab: [["spica", "estudo", "Na Torre dos Quatro Sinais os alvos são maiores e os números, mais teimosos."], ["mira", "fala", "A dica é trabalhar de trás para frente: de qual conta o alvo poderia ter saído?"]],
          fe: [["spica", "comemora", "Quatro sinais, um resultado. A torre acendeu."], ["pi", "", "Dividi antes de somar, de propósito. Estou ficando perigoso."]] },
        { j: "equacao", p: 0, n: "Beco da Conta Secreta", x: 53, y: 79,
          ab: [["mira", "pensa", "No Beco da Conta Secreta alguém escondeu uma conta inteira. Você tem seis palpites, e cada palpite precisa ser uma conta verdadeira."], ["iris", "fala", "As cores dizem o que está certo e o que está no lugar errado. Ordem das operações decide tudo."]],
          fe: [["mira", "comemora", "Conta descoberta no quarto palpite. Eu apostava em cinco."], ["pi", "", "Meu primeiro palpite foi 1 + 1 = 2. Não ajudou, mas era verdade."]] },
        { j: "equacao", p: 1, n: "Cofre do Mercado", x: 79, y: 67,
          ab: [["spica", "aponta", "O Cofre do Mercado guarda a manivela. A senha é uma conta secreta das difíceis."], ["bar", "", "Eu tenho o gabarito desse cofre! Custa só todas as suas economias."], ["mira", "fala", "Guarde. A gente abre fazendo conta."]],
          fe: [["spica", "comemora", "Cofre aberto. A Manivela da Conta está nas nossas mãos."], ["quilo", "", "Abriram o cofre fazendo conta. No meu tempo isso se chamava \"segunda-feira\"."], ["pi", "", "O Barão ofereceu um desconto de 110%. Fiz a conta: ele ia me pagar. Recusei por princípio."]] }
      ] },
    { id: "curvatura", cap: 2, mapa: 1, n: "Curvatura", sub: "Matemática e Física · Gráficos", cr: "Manivela das Curvas", cor: "#6FD0A0", gx: 34, gy: 66,
      intro: [["nar", "", "Nota da Enciclopédia: em Curvatura, as estradas têm o formato de gráficos. É o único planeta onde se pede informação perguntando \"qual é a inclinação até a padaria?\"."], ["abscissa", "", "Dona Abscissa, táxi. Corrida até a padaria? Antes eu ia de olho fechado: sobe 2, anda 1. Agora o gabarito manda \"seguir a curva C\". Já dei três voltas no mesmo morro."], ["sirius", "fala", "O Barão vendeu um gabarito com o desenho de cada estrada. Só que ninguém sabe mais por que a curva é assim."], ["orion", "pensa", "A Máquina-Mestra daqui desenha as rotas dos cometas. Sem alguém que entenda de função, ela só faz rabisco."], ["pi", "", "Pedi a rota mais curta e ela desenhou um coração. Achei simpático. Achei também preocupante."], ["sirius", "aponta", "Então a corrida de hoje é até a padaria. Primeiro as retas, depois as curvas, depois o movimento. Quando a gente souber ler a estrada, a gente chega."]],
      fim: [["sirius", "comemora", "A máquina voltou a traçar retas, parábolas e senoides, cada uma com seus parâmetros."], ["orion", "fala", "E os carrinhos da pista andam como o gráfico manda: inclinação é velocidade, curva é aceleração."], ["abscissa", "", "Chegamos. Padaria Dízima, filial Curvatura. Inclinação média da corrida: 0,4. O pão custa 3,75 e aqui ninguém aceita \"uns tantos\"."], ["pi", "", "Conheço a matriz. Recomendo levar troco contado."], ["bar", "", "Vocês leem gráfico por diversão? Que tipo de cliente é esse?"], ["pi", "", "O tipo que não é cliente. Anotei essa frase, vou usar de novo."]],
      cont: [
        { j: "funcao", p: 0, n: "Planície do Cometa", x: 21, y: 58,
          ab: [["sirius", "aponta", "Na Planície do Cometa você mexe nos parâmetros da função para o cometa passar por todas as estrelas."], ["iris", "fala", "Começa com retas, onde um parâmetro inclina e o outro sobe ou desce. Depois vêm as parábolas."], ["abscissa", "", "Reta eu conheço: é ladeira que não muda de ideia."]],
          fe: [["sirius", "comemora", "Todas as estrelas na rota. Coeficiente angular e linear no ponto."], ["pi", "", "Aumentei a inclinação até o cometa sair da tela. Em minha defesa, era para ver o que acontecia."]] },
        { j: "funcao", p: 1, n: "Serra do Seno", x: 40, y: 41,
          ab: [["sirius", "pensa", "A Serra do Seno sobe e desce para sempre. Aqui o cometa segue parábolas, funções módulo e senoides."], ["rigel", "fala", "No seno, um parâmetro muda a altura da onda e outro muda de quanto em quanto ela se repete."]],
          fe: [["rigel", "comemora", "Amplitude e período acertados. O cometa surfou a serra inteira."], ["abscissa", "", "Subi e desci a serra oito vezes e voltei para o mesmo lugar. Período, o senhor disse? Vou passar a cobrar por período."], ["pi", "", "A função módulo tem um bico no meio. Me identifiquei."]] },
        { j: "grafico", p: 0, n: "Pista da Velocidade Constante", x: 58, y: 71,
          ab: [["orion", "fala", "Na Pista da Velocidade Constante você programa um carrinho para refazer um gráfico de posição por tempo."], ["altair", "aponta", "Se a velocidade não muda, o gráfico é uma reta. Quanto mais inclinada, mais rápido o carrinho."], ["abscissa", "", "Velocidade constante é o meu sonho. Nesta cidade tem lombada em forma de módulo."]],
          fe: [["orion", "comemora", "Reta sobre reta. O carrinho passou em cada ponto na hora marcada."], ["pi", "", "Programei velocidade zero e o gráfico ficou deitado. Tecnicamente, acertei um."]] },
        { j: "grafico", p: 1, n: "Ladeira da Aceleração", x: 84, y: 57,
          ab: [["altair", "pensa", "Na Ladeira da Aceleração a velocidade muda o tempo todo, e o gráfico de posição vira uma curva."], ["orion", "fala", "Aceleração constante desenha uma parábola. É a manivela que está no fim dessa ladeira."], ["abscissa", "", "A padaria fica no pé dessa ladeira. Desço acelerando por igual e o taxímetro desenha uma parábola. Fica até bonito."]],
          fe: [["altair", "comemora", "Curva refeita! A Manivela das Curvas é nossa."], ["pi", "", "Desci a ladeira acelerando. Foi uma parábola e também um susto."]] }
      ] },
    { id: "impulso", cap: 2, mapa: 1, n: "Impulso", sub: "Física · Mecânica na prática", cr: "Manivela do Movimento", cor: "#F2B94B", gx: 54, gy: 46,
      intro: [["nar", "", "Nota da Enciclopédia: Impulso é o planeta dos lançamentos. Foguetes, canhões de festa, sondas. Tudo ali sobe. Desde o Barão, nem tudo volta para onde devia."], ["regressiva", "", "Controle de voo, Dona Regressiva. Trinta anos de contagem: dez, nove, oito... Desde o gabarito, ela termina em \"três, dois, letra C\". O foguete não sabe o que fazer com letra C. Eu também não."], ["orion", "fala", "A base de lançamento seguia um gabarito: \"ângulo de sempre, força de sempre\". Aí mudaram o alvo de lugar."], ["selene", "fala", "A Máquina-Mestra calcula trajetórias. E a Estação da Elipse está sem almoço desde que mudaram o alvo: a sonda das marmitas erra a órbita toda vez. Vetor, lançamento e órbita, nessa ordem."], ["pi", "", "Fui lançado por engano hoje cedo. Dei uma volta completa no planeta. Recomendo a vista, e só a vista."]],
      fim: [["orion", "comemora", "Trajetórias calculadas de novo. A sonda de abastecimento entrou em órbita na primeira tentativa."], ["regressiva", "", "Três, dois, um, zero. Zero! Eu tinha esquecido como era bom chegar no zero. As marmitas chegaram quentes."], ["selene", "fala", "Vetor somado ponta com cauda, ângulo escolhido, velocidade certa. Nenhuma dessas coisas vinha no gabarito."], ["bar", "", "Está bem, está bem. Mas a resposta do último planeta é comprida demais para alguém aprender. Aposto a minha cartola."], ["pi", "", "Aceito a aposta. Sempre quis uma cartola. Não tenho cabeça, mas dou um jeito."]],
      cont: [
        { j: "vetores", p: 0, n: "Porto dos Vetores", x: 13, y: 61,
          ab: [["selene", "fala", "No Porto dos Vetores você leva a sonda até o planeta somando vetores, um depois do outro, ponta com cauda."], ["orion", "aponta", "A ordem da soma não muda o destino. Muda só o caminho."]],
          fe: [["selene", "comemora", "Sonda no planeta. Resultante conferida."], ["pi", "", "Somei três vetores e voltei para onde estava. Chamam isso de resultante nula. Eu chamo de passeio."]] },
        { j: "vetores", p: 1, n: "Cinturão dos Asteroides", x: 34, y: 35,
          ab: [["selene", "pensa", "No Cinturão dos Asteroides o caminho importa. A soma é a mesma, mas tem pedra no meio."], ["pi", "", "Então eu troco a ordem dos vetores para desviar?"], ["selene", "fala", "Exatamente. Mesmo destino, outra rota."]],
          fe: [["selene", "comemora", "Atravessamos sem um arranhão."], ["pi", "", "Um asteroide passou a dois pixels de mim. Vou contar que foram dois quilômetros."]] },
        { j: "canhao", p: 0, n: "Bateria da Colina", x: 46, y: 51,
          ab: [["orion", "fala", "Na Bateria da Colina você escolhe o ângulo e a velocidade do disparo para acertar o alvo, com a gravidade da Terra."], ["altair", "aponta", "Sem ar e em terreno plano, 45 graus dá o maior alcance. Com muro ou penhasco, a conta muda."], ["regressiva", "", "Na dúvida, o gabarito manda 45 graus. Funcionou muito bem até construírem um muro."]],
          fe: [["orion", "comemora", "Alvo atingido. A parábola passou por cima do muro com folga."], ["pi", "", "Errei o primeiro tiro por pouco. O segundo, por muito. Estou calibrando."]] },
        { j: "canhao", p: 1, n: "Campo dos Quatro Mundos", x: 64, y: 40,
          ab: [["altair", "fala", "No Campo dos Quatro Mundos a gravidade muda: Lua, Marte, Júpiter. O mesmo disparo vai mais longe onde a gravidade é menor."], ["orion", "pensa", "Na Lua, quase seis vezes mais longe. Em Júpiter, bem mais perto."]],
          fe: [["altair", "comemora", "Acertamos nos quatro mundos."], ["pi", "", "Em Júpiter a bala mal saiu do canhão. Na Terra foi tranquilo: planeta praticamente inofensivo."]] },
        { j: "orbita", p: 0, n: "Rampa de Lançamento", x: 69, y: 66,
          ab: [["altair", "aponta", "Da Rampa de Lançamento você escolhe a velocidade para entrar em órbita. Devagar demais, cai. Rápido demais, vai embora."], ["orion", "fala", "Na velocidade certa, a órbita é um círculo. Um pouco acima, vira elipse."], ["regressiva", "", "A sonda das marmitas sai daqui. Devagar demais, o almoço cai no mar. Rápido demais, quem almoça é outra galáxia."]],
          fe: [["altair", "comemora", "Órbita circular fechada. Volta completa sem gastar combustível."], ["pi", "", "Estou caindo em volta do planeta sem nunca chegar no chão. Disseram que isso é orbitar. Parece a minha lista de tarefas."]] },
        { j: "orbita", p: 1, n: "Estação da Elipse", x: 91, y: 58,
          ab: [["orion", "pensa", "A manivela está na Estação da Elipse, lá no ponto mais distante da órbita."], ["altair", "fala", "Para chegar lá é preciso lançar mais rápido que o círculo e mais devagar que o escape. Nesse intervalo mora a elipse."]],
          fe: [["orion", "comemora", "Encaixe perfeito na estação. A Manivela do Movimento é nossa!"], ["regressiva", "", "Acoplou. A Estação informa que a marmita é de terça passada e que vai comer assim mesmo."], ["pi", "", "Passei da velocidade de escape num dos testes. Mandem lembranças, eu volto num cometa."]] }
      ] },
    { id: "faisca", cap: 2, mapa: 1, n: "Faísca", sub: "Física · Eletricidade, ondas e luz", cr: "Manivela da Luz", cor: "#8FA2FF", gx: 73, gy: 62,
      intro: [["nar", "", "Nota da Enciclopédia: Faísca é o planeta que ilumina os outros três. Quando ele apaga, a galáxia inteira procura o interruptor."], ["fusivel", "", "Seu Fusível, zelador da usina. Troco lâmpada há cinquenta anos seguindo o gabarito: \"fio azul no buraco azul\". Queimou um resistor que não tem cor. Faz três dias que eu olho para ele."], ["rigel", "aponta", "A Máquina-Mestra daqui precisa de três coisas: corrente certa, onda certa e luz no lugar certo."], ["bar", "", "Último planeta, senhores. Tenho aqui o gabarito definitivo, edição de luxo, capa dura. Ninguém vai aprender isso tudo."], ["pi", "", "Probabilidade de a gente aprender isso tudo: já calculei esse tipo de coisa antes. Eu sempre erro para menos."]],
      fim: [["castor", "comemora", "Corrente passando, onda afinada, laser no alvo. Faísca acendeu, e com ela os outros três planetas."], ["fusivel", "", "Eu entendi por que acende. Cinquenta anos trocando lâmpada e hoje eu entendi por que acende. Vou precisar sentar."], ["nar", "", "Nota da Enciclopédia: a Gabaritos S.A. faliu numa quinta-feira. Ninguém comprou mais resposta. Todo mundo queria fazer."], ["pi", "", "Eu nunca consegui entender as quintas-feiras. Esta foi a primeira de que gostei."], ["bar", "", "Perdi a empresa e a cartola. Mas confesso: resolvi um circuito sozinho ontem. Foi... agradável. Não contem para ninguém."], ["atlas", "comemora", "Quatro manivelas girando! E dessa vez ninguém leu a resposta: a tripulação fez."], ["pi", "", "Fiquei com a cartola. Probabilidade de ela cair: 100%. Vou usar assim mesmo."]],
      cont: [
        { j: "circuito", p: 0, n: "Oficina dos Resistores", x: 13, y: 60,
          ab: [["castor", "fala", "Na Oficina dos Resistores você monta o circuito para passar exatamente a corrente pedida."], ["aurora", "aponta", "Corrente é tensão dividida por resistência. Em série, as resistências se somam e a corrente diminui."]],
          fe: [["castor", "comemora", "Corrente no valor certo. Nem um ampere a mais."], ["fusivel", "", "Então é isso que o resistor faz: segura a corrente. Eu achava que era enfeite."], ["pi", "", "Coloquei resistores até a corrente desistir. Depois tirei alguns. Ciência é isso."]] },
        { j: "circuito", p: 1, n: "Usina em Paralelo", x: 27, y: 38,
          ab: [["aurora", "fala", "Na Usina em Paralelo a corrente tem mais de um caminho. Em paralelo, a resistência total fica menor que a menor delas."], ["castor", "pensa", "Misturando série e paralelo dá para chegar em quase qualquer valor. É o quebra-cabeça da usina."]],
          fe: [["aurora", "comemora", "Usina ligada! Série onde precisava segurar, paralelo onde precisava soltar."], ["pi", "", "A corrente se dividiu em dois caminhos e depois se juntou. Fiquei com inveja da organização."]] },
        { j: "ondas", p: 0, n: "Praia das Ondas Simples", x: 44, y: 75,
          ab: [["rigel", "fala", "Na Praia das Ondas Simples você reproduz a onda-alvo mexendo em três botões: amplitude, frequência e fase."], ["vega", "aponta", "Amplitude é a altura, frequência é quantas vezes ela se repete, fase é onde ela começa."]],
          fe: [["rigel", "comemora", "Onda sobre onda, sem sobrar diferença."], ["pi", "", "Acertei a amplitude e a frequência e errei a fase. A onda era a mesma, só chegou atrasada. Como eu."]] },
        { j: "ondas", p: 1, n: "Conservatório de Fourier", x: 52, y: 35,
          ab: [["rigel", "pensa", "No Conservatório de Fourier a onda-alvo é esquisita, cheia de degraus. Ela é feita de várias ondas simples somadas."], ["vega", "fala", "É a ideia de Fourier: quase qualquer forma de onda pode ser montada somando senoides."], ["fusivel", "", "Essa onda cheia de degrau eu conheço. É o barulho que a usina faz quando vai dar problema."]],
          fe: [["vega", "comemora", "Três senoides somadas e a onda esquisita apareceu inteira."], ["pi", "", "Descobri que eu também sou uma soma de ondas simples. Algumas fora de fase."]] },
        { j: "raio", p: 0, n: "Salão dos Espelhos", x: 68, y: 54,
          ab: [["nova", "fala", "No Salão dos Espelhos você posiciona espelhos para levar o laser até os alvos."], ["vega", "aponta", "Na reflexão, o ângulo de saída é igual ao de chegada. Com isso dá para prever cada desvio."], ["fusivel", "", "Eu limpo esses espelhos toda sexta. Nunca soube que tinham serventia."]],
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
      intro: [["nar", "", "Nota da Enciclopédia: em Lembrete, tudo o que alguém esquece vai parar numa gaveta. O planeta tem mais gavetas do que habitantes, e os habitantes vivem procurando as chaves."], ["chave", "", "Dona Chave, chaveira. Abro qualquer gaveta deste planeta. Só não acho a chave da minha: guardei num lugar seguro, que é o jeito mais garantido de perder."], ["spica", "estudo", "A Banca passou por aqui e esvaziou a memória de todo mundo. Ninguém lembra a fórmula que estudou na semana passada."], ["iris", "fala", "O remédio é revisão espaçada: rever o card um pouco antes de esquecer. Cada acerto empurra a próxima revisão para mais longe."], ["pi", "", "Eu lembro de tudo. Só não lembro onde guardei."]],
      fim: [["spica", "comemora", "Selo da Memória conquistado! As gavetas de Lembrete estão abertas e etiquetadas."], ["chave", "", "Achei a minha chave. Estava dentro da gaveta que ela abre. Não me perguntem como eu fechei."], ["ban", "", "Registramos, com desgosto unânime, que este planeta lembrou. Seguimos para o próximo item da pauta."], ["pi", "", "Lembrei onde guardei a minha toalha. Estava comigo o tempo todo. Constrangedor."]],
      cont: [
        { m: "cv", v: 10, n: "Estante dos Rascunhos", x: 16, y: 48,
          ab: [["spica", "aponta", "Na Estante dos Rascunhos ficam os primeiros cards. Dez já acordam a memória do planeta."], ["iris", "fala", "Vire o card, responda de cabeça e só depois confira. Olhar a resposta antes não conta como lembrar."], ["chave", "", "Cada card é uma gaveta. Quem abre toda semana não precisa de chaveiro."]],
          fe: [["spica", "comemora", "Dez cards vistos. A estante parou de ranger."], ["pi", "", "Acertei um card sobre mim mesmo. Fiquei orgulhoso e desconfiado."]] },
        { m: "cv", v: 30, n: "Corredor das Gavetas", x: 37, y: 72,
          ab: [["mira", "fala", "O Corredor das Gavetas é comprido. Trinta cards para chegar do outro lado."], ["spica", "estudo", "Marque com honestidade se foi fácil ou difícil. É isso que decide quando o card volta."]],
          fe: [["mira", "comemora", "Trinta cards no baralho. Apostei que a gente chegava antes do almoço e ganhei."], ["pi", "", "Uma gaveta tinha um card escrito \"lembrar de revisar\". Achei profundo."]] },
        { m: "cd", v: 5, n: "Sala do Eco", x: 49, y: 43,
          ab: [["iris", "pensa", "Na Sala do Eco o card só fica quieto depois de acertado várias vezes, em dias diferentes. É o que chamamos de dominado."], ["hadar", "fala", "Cinco cards dominados abrem a porta. Não dá para apressar: memória boa leva dias."]],
          fe: [["iris", "comemora", "Cinco cards dominados. O eco parou de repetir as mesmas perguntas."], ["chave", "", "Gaveta aberta em dias diferentes para de emperrar. Com memória é igual, só range menos."], ["pi", "", "O eco me respondeu certo antes de eu perguntar. Vou tratar como coincidência."]] },
        { m: "cv", v: 60, n: "Biblioteca Esquecida", x: 74, y: 74,
          ab: [["spica", "fala", "A Biblioteca Esquecida guarda sessenta cards de assuntos que o planeta jurava que sabia."], ["mira", "pensa", "Quanto mais aulas você conclui, mais cards entram no baralho. A biblioteca cresce junto com você."]],
          fe: [["spica", "comemora", "Sessenta cards vistos. A biblioteca voltou a ter leitores."], ["nar", "", "Nota da Enciclopédia: esquecer é normal. A curva do esquecimento desce rápido no primeiro dia e devagar depois. Revisar é subir de volta antes de escorregar."]] },
        { m: "cd", v: 20, n: "Cúpula da Lembrança", x: 84, y: 42,
          ab: [["iris", "aponta", "O selo está na Cúpula da Lembrança. Vinte cards dominados, do tipo que você responde dormindo."], ["chave", "", "A cúpula tem vinte fechaduras e nenhuma aceita gazua. Eu tentei. Só abre para quem lembra."], ["ban", "", "Informamos que dormir durante a prova é proibido pelo artigo 12. Sonhar com a resposta é permitido pelo artigo 13."]],
          fe: [["iris", "comemora", "Vinte cards dominados! O Selo da Memória é nosso."], ["pi", "", "Dominei o card que pergunta quanto vale π. Respondi com o meu nome completo. Demorou."]] }
      ] },
    { id: "rascunho", cap: 3, mapa: 1, vb: "conquistado", n: "Rascunho", sub: "Questões comentadas · Raciocínio", cr: "Selo do Raciocínio", cor: "#B5D56A", gx: 37, gy: 64,
      intro: [["nar", "", "Nota da Enciclopédia: Rascunho é um planeta feito de papel de rascunho. Chove borracha às terças. Os moradores resolvem tudo por escrito, inclusive o que vão jantar."], ["borrao", "", "Seu Borrão, escrevente. Aqui a gente pensa no papel: lista de compras, briga de casal, tudo com rascunho. Desde a proibição, minha mulher perguntou o que eu queria jantar e eu respondi \"letra C\". Estou dormindo na sala."], ["sirius", "fala", "A Banca proibiu rascunho aqui. Disse que resposta boa já nasce pronta. O planeta parou de pensar."], ["deneb", "pensa", "Resposta pronta foi o negócio do Barão, e a gente viu no que deu. Pensar deixa rastro, e o rastro é o rascunho."], ["bar", "", "Sem ressentimentos. Hoje eu só vendo lápis."]],
      fim: [["sirius", "comemora", "Selo do Raciocínio conquistado! Rascunho voltou a rabiscar."], ["borrao", "", "Rabisquei o jantar: três tentativas, duas riscadas, uma boa. Sopa. Voltei para o quarto."], ["ban", "", "Constatamos raciocínio em quantidade acima do permitido. Dois de nós acharam admirável. O terceiro vai pensar no assunto, o que é irônico."], ["pi", "", "Li um comentário de questão até o fim e entendi por que eu tinha errado. Foi a coisa mais adulta que eu já fiz."]],
      cont: [
        { m: "qr", v: 10, n: "Mesa do Primeiro Risco", x: 17, y: 48,
          ab: [["sirius", "aponta", "Na Mesa do Primeiro Risco bastam dez questões respondidas. Use o modo tutorado: ele mostra o comentário logo depois de cada uma."], ["deneb", "fala", "Leia o comentário mesmo quando acertar. Às vezes a gente acerta pelo motivo errado."], ["borrao", "", "O primeiro risco é o mais difícil. Depois dele o papel perde o respeito e a gente pensa melhor."]],
          fe: [["sirius", "comemora", "Dez questões respondidas. O primeiro risco no papel é sempre o mais difícil."], ["pi", "", "Acertei uma por eliminação. Eliminei as que pareciam antipáticas."]] },
        { m: "qr", v: 30, n: "Ponte das Alternativas", x: 32, y: 66,
          ab: [["deneb", "fala", "A Ponte das Alternativas tem cinco caminhos e só um chega do outro lado. Trinta questões para atravessar."], ["sirius", "pensa", "Antes de olhar as alternativas, tente prever a resposta. Assim elas não te empurram."]],
          fe: [["deneb", "comemora", "Trinta questões. A ponte aguentou o peso das nossas dúvidas."], ["pi", "", "Caí da ponte na alternativa C. Mandem lembranças ao Barão."]] },
        { m: "qa", v: 25, n: "Oficina do Erro", x: 49, y: 38,
          ab: [["sirius", "fala", "Na Oficina do Erro a gente conserta o que errou. Aqui contam vinte e cinco questões acertadas."], ["spica", "estudo", "Refaça as erradas no fim de cada sessão. O erro que você entende hoje é o acerto de amanhã."], ["borrao", "", "Eu coleciono erro riscado. Cada risco é um lugar onde eu não caio mais."]],
          fe: [["spica", "comemora", "Vinte e cinco acertos. A oficina está sem serviço, e isso é ótimo."], ["nar", "", "Nota da Enciclopédia: errar numa questão comentada custa pouco e ensina muito. É a única loja da galáxia em que o defeito sai de graça."]] },
        { m: "qr", v: 60, n: "Vale dos Enunciados", x: 68, y: 70,
          ab: [["deneb", "aponta", "No Vale dos Enunciados os textos são longos de propósito. Sessenta questões respondidas para cruzar."], ["sirius", "fala", "Sublinhe o que o enunciado pede antes de fazer conta. Metade dos erros é responder outra pergunta."]],
          fe: [["deneb", "comemora", "Sessenta questões. A gente aprendeu a ler o que está escrito, e não o que queria que estivesse."], ["pi", "", "Um enunciado tinha três parágrafos e a pergunta era \"quanto é 2 + 2\". Respeito a ousadia."]] },
        { m: "qa", v: 50, n: "Torre da Justificativa", x: 86, y: 50,
          ab: [["sirius", "pensa", "O selo está na Torre da Justificativa. Cinquenta questões acertadas, sabendo explicar o porquê."], ["ban", "", "Lembramos que \"porque sim\" não é justificativa. Usamos essa por séculos e fomos advertidos."]],
          fe: [["sirius", "comemora", "Cinquenta acertos! O Selo do Raciocínio é nosso."], ["borrao", "", "Cinquenta respostas com o porquê do lado. Vou mandar emoldurar o rascunho."], ["pi", "", "Justifiquei uma resposta com \"confia\". Não aceitaram. Justo."]] }
      ] },
    { id: "ponteiro", cap: 3, mapa: 1, vb: "conquistado", n: "Ponteiro", sub: "Simulados · Prova com tempo", cr: "Selo do Tempo", cor: "#E97B6B", gx: 60, gy: 46,
      intro: [["nar", "", "Nota da Enciclopédia: Ponteiro é um planeta-relógio. Um dia ali dura exatamente o tempo de uma prova, e ninguém nunca perguntou qual prova."], ["cuco", "", "Dona Cuco, relojoeira da calma. A profissão é regulamentada, tem até estágio. Desde que adiantaram os relógios, eu digo \"respira\" e o freguês responde \"não dá tempo\"."], ["orion", "fala", "A Banca adiantou todos os relógios. Agora todo mundo entrega a folha em branco, de tanto olhar para o ponteiro."], ["aurora", "acao", "Tempo se treina igual a força: com carga parecida com a do dia. Simulado é isso."], ["pi", "", "Faltam cinco minutos. Sempre faltam cinco minutos neste planeta. É exaustivo."]],
      fim: [["orion", "comemora", "Selo do Tempo conquistado! Os relógios de Ponteiro voltaram a andar na velocidade de sempre."], ["cuco", "", "Hoje um freguês respirou antes de responder. Sobrou tempo. Ficou tão surpreso que respirou de novo."], ["ban", "", "Verificamos que o candidato terminou no prazo. Isso não acontecia desde a fundação da Banca. Não temos formulário para esse caso."], ["ent", "", "Eu tenho. Formulário 42-B. Preencho com prazer."]],
      cont: [
        { m: "sm", v: 1, n: "Praça do Primeiro Sinal", x: 14, y: 51,
          ab: [["orion", "aponta", "Na Praça do Primeiro Sinal toca o sino e a prova começa. Um simulado completo, do início ao fim, sem pausar."], ["aurora", "fala", "Não importa a nota do primeiro. Importa descobrir quanto tempo você gasta por questão."]],
          fe: [["orion", "comemora", "Primeiro simulado entregue. Agora a gente tem um número para melhorar."], ["pi", "", "Terminei com dois minutos de sobra e usei os dois para me arrepender de uma resposta."]] },
        { m: "sm", v: 2, n: "Escadaria dos Minutos", x: 36, y: 71,
          ab: [["aurora", "fala", "Na Escadaria dos Minutos cada degrau é uma questão. Dois simulados concluídos para subir."], ["orion", "pensa", "Passe pelas fáceis primeiro. Questão difícil no começo rouba o tempo das que você sabia."]],
          fe: [["aurora", "comemora", "Dois simulados. A escada ficou mais curta, ou a gente ficou mais rápida."], ["pi", "", "Pulei uma questão e voltei depois. Ela ainda estava lá. Achei que ia se resolver sozinha."]] },
        { m: "sb", v: 1, n: "Relojoaria da Calma", x: 50, y: 42,
          ab: [["aurora", "aponta", "Na Relojoaria da Calma só passa quem termina um simulado com pelo menos 70% de acerto."], ["rigel", "fala", "Respire antes de cada questão. Pressa dá a sensação de velocidade e tira ponto."], ["cuco", "", "É a minha oficina. O conserto é simples: uma respiração por questão. A garantia vale um simulado."]],
          fe: [["rigel", "comemora", "Setenta por cento com o relógio correndo. Os relojoeiros aplaudiram em ritmo perfeito."], ["nar", "", "Nota da Enciclopédia: em Ponteiro, \"manter a calma\" é uma profissão regulamentada. Paga bem e exige estágio."]] },
        { m: "sm", v: 4, n: "Estação do Último Trem", x: 67, y: 78,
          ab: [["orion", "fala", "A Estação do Último Trem só abre para quem tem quatro simulados no histórico."], ["aurora", "pensa", "Depois de cada um, olhe quais assuntos derrubaram a nota. É ali que a próxima semana de estudo deve ir."], ["cuco", "", "O último trem nunca saiu adiantado. Quem saiu adiantado foi o passageiro, sem a mala."]],
          fe: [["orion", "comemora", "Quatro simulados. O trem saiu no horário, e a gente estava dentro."], ["pi", "", "Perdi o trem anterior por causa de uma questão de fração. Hoje eu e a fração nos respeitamos."]] },
        { m: "sb", v: 3, n: "Torre do Meio-Dia", x: 87, y: 42,
          ab: [["aurora", "aponta", "O selo está na Torre do Meio-Dia. Três simulados com 70% ou mais."], ["ban", "", "Avisamos que o tempo regulamentar se encerra em cinco minutos. Avisamos isso há novecentos anos e pretendemos continuar."]],
          fe: [["aurora", "comemora", "Três simulados acima de 70%! O Selo do Tempo é nosso."], ["pi", "", "O ponteiro parou para me ver passar. Ou quebrou. Prefiro a primeira versão."]] }
      ] },
    { id: "gabinete", cap: 3, mapa: 1, vb: "conquistado", n: "Gabinete", sub: "Prova final · A Banca", cr: "Selo da Aprovação", cor: "#D8D4E8", gx: 80, gy: 62,
      intro: [["nar", "", "Nota da Enciclopédia: Gabinete é a sede da Banca Examinadora Universal. O planeta inteiro é uma sala de espera. A recepção fica no polo norte e a senha chamada no momento é a de número 7."], ["senha7", "", "Sou eu. Senha 7. Estão me chamando há seiscentos anos. Nunca descobri qual é o guichê, e a placa de informações fica atrás do guichê."], ["lyra", "fala", "É aqui que a prova termina. Ou não termina, que é o problema."], ["ban", "", "Candidatos, sentem-se. A prova tem infinitas questões. Para ser aprovado, basta responder a todas."], ["ent", "", "Há uma brecha. Regulamento, anexo 9, rodapé: a prova se encerra se o candidato demonstrar que não precisa mais dela."], ["pi", "", "Probabilidade de a Banca ter lido o próprio rodapé: baixíssima. Gosto das nossas chances."]],
      fim: [["nar", "", "Nota da Enciclopédia: a Prova que Nunca Acaba acabou numa sexta-feira, às 17h59. A Banca alegou que foi coincidência com o fim do expediente."], ["ban", "", "Por unanimidade, e com um voto de protesto que retiramos em seguida, declaramos esta galáxia aprovada. Não haverá estacionamento."], ["senha7", "", "Fui atendido. Guichê 1. Ficava atrás de mim o tempo todo. Vim renovar um documento que venceu no século passado e saí aprovado, o que é melhor."], ["ban", "", "Confessamos uma coisa. Nunca soubemos as respostas. Só sabíamos fazer as perguntas. Podemos assistir às aulas?"], ["lyra", "comemora", "Podem. Tem lugar na primeira fila, e ninguém aqui reprova por hábito."], ["atlas", "comemora", "Quatro selos! Lembramos, pensamos, corremos contra o relógio e passamos. Tripulação aprovada."], ["pi", "", "Guardei a folha de respostas de lembrança. Está em branco no verso. Vou desenhar uma baleia e um vaso de petúnias."]],
      cont: [
        { m: "qr", v: 100, n: "Sala de Espera Infinita", x: 21, y: 55,
          ab: [["lyra", "aponta", "Na Sala de Espera Infinita a senha só anda para quem já respondeu cem questões."], ["hadar", "fala", "Cem parece muito. Em sessões de dez, são dez tardes. Navegação longa se faz por trechos."], ["senha7", "", "Sentem perto de mim. Em seiscentos anos aprendi uma coisa só: a fila anda para quem faz um pouco por dia."]],
          fe: [["lyra", "comemora", "Cem questões respondidas. Chamaram a nossa senha."], ["pi", "", "Era a senha 8. Esperei por ela a vida inteira, que no meu caso são três capítulos."]] },
        { m: "cd", v: 40, n: "Arquivo das Fórmulas", x: 44, y: 74,
          ab: [["iris", "fala", "O Arquivo das Fórmulas confere a memória: quarenta cards dominados."], ["spica", "estudo", "Quem revisou um pouco todo dia chega aqui sem perceber. Quem deixou para a véspera chega suando."]],
          fe: [["iris", "comemora", "Quarenta cards dominados. O arquivista carimbou sem levantar os olhos, o que aqui é elogio."], ["ent", "", "Reconheço esse carimbo. Fui eu que treinei o rapaz."]] },
        { m: "sb", v: 5, n: "Plenário dos Três", x: 60, y: 40,
          ab: [["orion", "aponta", "No Plenário dos Três a Banca assiste. São cinco simulados com 70% ou mais."], ["ban", "", "Observaremos em silêncio. Um de nós tosse. Outro vira páginas com força. É parte da avaliação."]],
          fe: [["orion", "comemora", "Cinco simulados acima de 70%. A Banca parou de tossir."], ["senha7", "", "Nunca vi a Banca parar de tossir. Meu avô viu uma vez e a família comenta até hoje."], ["pi", "", "O terceiro examinador cochilou. Marquei como voto a favor."]] },
        { m: "qa", v: 100, n: "Mesa do Último Carimbo", x: 86, y: 50,
          ab: [["lyra", "pensa", "A última mesa pede cem questões acertadas. É a prova de que a prova não é mais necessária."], ["atlas", "fala", "Então é só continuar fazendo o que a gente fez até aqui. Uma de cada vez."]],
          fe: [["lyra", "comemora", "Cem acertos! O Selo da Aprovação é nosso."], ["ban", "", "O carimbo desceu. Fez um barulho que não ouvíamos há eras. Era o som de terminar."]] }
      ] }
  ];
  PLANETAS = PLANETAS.concat(PLANETAS2).concat(PLANETAS3);
  var CAPS = [
    { id: 1, h: "", k: "Capítulo 1", n: "O Arredondamento Universal", d: "Seis planetas, seis cristais. Em cada fase você abre os lacres do Entropius respondendo a cinco perguntas, e a história segue.", pl: "Seis planetas, seis cristais. Cada um reúne as fases de uma área de estudo.", prol: PROLOGO, pk: "prologo", como: "Vença os cinco lacres e a história segue. As aulas e os exercícios de cada fase valem a segunda e a terceira estrelas." },
    { id: 2, h: "c2", k: "Capítulo 2", n: "O Barão do Gabarito", d: "Quatro planetas, quatro manivelas. Cada fase se vence resolvendo três quebra-cabeças do Arcade.", pl: "Quatro planetas, quatro manivelas. Cada um reúne jogos do Arcade de um assunto.", prol: PROLOGO2, pk: "prologo2", como: "Resolva três quebra-cabeças e a história segue. Os outros dois de cada fase valem estrelas no Arcade." },
    { id: 3, h: "c3", k: "Capítulo 3", n: "A Prova que Nunca Acaba", d: "Quatro planetas, quatro selos. Cada fase é uma revisão do caminho: cinco lacres com perguntas de tudo o que a história já ensinou.", pl: "Quatro planetas, quatro selos: memória, raciocínio, tempo e a prova final.", prol: PROLOGO3, pk: "prologo3", como: "Vença os cinco lacres e a história segue. As metas de Revisar e de Simulados ficam como desafio extra." }];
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
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }  // a aula mora em outra pasta: o endereço vai completo
  function mapaSrc(P) { return IMG + (P.cap > 1 && !P.mapa ? "galaxia2.webp" : "mapa-" + P.id + ".webp"); }
  // progresso do Arcade (mesma fusão que o arcade.js faz: aparelho + conta)
  function arcP() { var a = {}, b = {}, o = {}; try { a = JSON.parse(localStorage.getItem("pt_arc") || "{}") || {}; } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) b = G.J().arc || {}; } catch (e) {}
    [a, b].forEach(function (s) { for (var k in s) { if (k === "_abre") { o._abre = o._abre || {}; for (var q in s._abre) o._abre[q] = 1; continue; } o[k] = o[k] || {}; for (var f in s[k]) o[k][f] = Math.max(o[k][f] || 0, s[k][f]); } }); return o; }
  function abreJogo(id) { var P = arcP(); if (P._abre && P._abre[id]) return; P._abre = P._abre || {}; P._abre[id] = 1; try { localStorage.setItem("pt_arc", JSON.stringify(P)); } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.arc = P; G.salva(j); } } catch (e) {} }
  // ---------- 28/12 (V74): cenário de cada cena. A câmera entra no mapa do planeta e para no lugar onde a conversa acontece.
  // tipo: "ab" (o lugar ainda travado, cores frias), "fe" (o lugar de volta, cores vivas), "in"/"fim" (o planeta inteiro visto de longe)
  function lugar(P, ci, tipo) { var c = ci != null ? P.cont[ci] : null; return { src: IMG + "cena-" + P.id + ".webp", x: c ? c.x : 50, y: c ? c.y - 7 : 50, longe: !c, tipo: tipo, cor: P.cor, hora: c && P.cont.length > 1 ? ci / (P.cont.length - 1) : 0 }; }
  function camera(im, L, lado) {
    var W = innerWidth, H = innerHeight, pe = W < H, voz = lado === "voz" || lado === "meio", r = 2688 / 1520, w, tx, ty;
    if (L.longe) { w = pe ? W * 2.15 : Math.max(W * 1.08, H * r * 1.04); tx = .5; ty = pe ? .27 : .44; }
    else { w = pe ? Math.max(W * 3.3, H * 1.5) : Math.max(W * 2.05, H * r * 1.5); if (lado === "voz") w *= 1.3; tx = lado === "esq" ? .7 : lado === "dir" ? .3 : .5; ty = pe ? (voz ? .32 : .2) : .36; }
    var h = w / r, x = W * tx - w * L.x / 100, y = H * ty - h * L.y / 100;
    if (!pe) { x = Math.min(0, Math.max(W - w, x)); y = Math.min(0, Math.max(H - h, y)); }
    im.style.width = w.toFixed(0) + "px"; im.style.height = h.toFixed(0) + "px"; im.style.transform = "translate3d(" + x.toFixed(0) + "px," + y.toFixed(0) + "px,0)";
  }
  // cor de cada tripulante no balão (nome, ponteiro e barra)
  var COR = { lyra: "#7A54EA", aurora: "#1F7F8C", iris: "#5B4BD1", orion: "#2F66B8", sirius: "#3A5BA8", atlas: "#9A5B14", vega: "#1D7A5F", nova: "#B4481F", selene: "#5F5A86", rigel: "#A33B32", altair: "#2B6E9E", deneb: "#4A6B2A", mira: "#8A4FBF", antares: "#A8442A", capella: "#8A6410", castor: "#46607A", spica: "#6C4FB0", hadar: "#2C7566" };
  // ---------- Motor
  var NOME = { pi: "Pi", ent: "Ludovico Entropius", nar: "Enciclopédia de Bordo", bar: "Barão do Gabarito", ban: "Banca Examinadora Universal", iris: "Íris", orion: "Órion", sirius: "Sírius" }, R, A, IMG;
  var ARC = [["reta", /fra[çc]|decima/i], ["balanca", /[áa]lgebra: exp|equa[çc][õo]es e|inteiros/i], ["equacao", /quatro opera|m[úu]ltiplos/i], ["funcao", /^fun[çc]|exponencial|pr[ée]-c[áa]lculo|trigonom/i], ["grafico", /cinem|c[áa]lculo i$/i], ["vetores", /din[âa]mica|mec[âa]nica ·|fundamentos de f|vetor/i], ["canhao", /energia e quant/i], ["orbita", /celeste|gravit|relatividade/i], ["circuito", /eletric|circuito|eletromag/i], ["ondas", /ondas|oscila|óptica$|optica$|m[ée]todos/i], ["raio", /[óo]ptica|radia[çc]/i], ["alvo", /pot[êe]ncias|combinat/i]];
  var JOGO_N = { reta: "Reta numérica", balanca: "Balança", equacao: "Conta secreta", funcao: "Cometa", grafico: "Gráfico vivo", vetores: "Vetores", canhao: "Canhão", orbita: "Órbita", circuito: "Circuito", ondas: "Ondas", raio: "Raio", alvo: "Alvo" };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function est() { var G = window.PT_JG, j = null; try { j = G && G.pronto() ? G.J() : null; } catch (e) {} var o; try { o = JSON.parse(localStorage.getItem("pt_jor") || "{}"); } catch (e) { o = {}; } if (j && j.jor) { for (var k in j.jor) o[k] = o[k] || j.jor[k]; } return o; }
  function marca(k) { var o = est(); o[k] = 1; try { localStorage.setItem("pt_jor", JSON.stringify(o)); } catch (e) {} var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.jor = o; G.salva(j); } } catch (e) {} }
  function premia(fot, luz, titulo, sub) { var G = window.PT_JG; try { if (G && G.pronto()) { var j = G.J(); j.gFot = (j.gFot || 0) + fot; G.salva(j); G.obtidos([{ img: "foton", r: 5, q: fot, n: "Fótons" }], titulo, sub); } } catch (e) {} try { if (luz && window.PT_LUZ) window.PT_LUZ(luz); } catch (e) {} }
  // progresso de um continente: aulas lidas e exercícios feitos da disciplina
  // 23/12 (V58): rampa de exigência por planeta: [médios na 1ª fase, médios na última, difíceis na 1ª, difíceis na última], em fração do total do nível
  var EXIG = { abaco: [0, 0.6, 0, 0], inercia: [0.3, 0.7, 0, 0.1], parabola: [0.7, 1, 0.1, 0.3], limes: [1, 1, 0.3, 0.5], quanta: [1, 1, 0.4, 0.6], horizonte: [1, 1, 0.5, 0.65] }, NVN = ["fáceis", "médios", "difíceis"];
  PLANETAS.forEach(function (P) { P.cont.forEach(function (c, ci) { c._p = P.id; c._i = ci; c._t = P.cont.length > 1 ? ci / (P.cont.length - 1) : 0; }); });
  function dzOk(ct) { return !!(ct._p && est()["dz:" + ct._p + ":" + ct._i]); }
  function prog(ct) { var r = prog0(ct); if (dzOk(ct)) { r.dz = 1; r.ok = true; if (!r.arc && !r.met) r.st = Math.max(1, r.st || 0); } if (r.ok) r.p = 1; return r; }
  function prog0(ct) {
    if (ct.m) { var val = metV(ct.m), M = MET[ct.m]; return { ok: val >= ct.v, p: Math.min(1, val / ct.v), la: Math.min(val, ct.v), na: ct.v, fe: 0, ne: 0, aulas: [], met: ct.m, val: val, t: M.t + " · meta " + ct.v }; }
    if (ct.j) { var oa = arcP()[ct.j] || {}, N = [], v = 0, es = 0; for (var q = ct.p * 5; q < ct.p * 5 + 5; q++) { var st = oa[q] || 0; if (st) v++; es += st; N.push({ f: q, s: st }); } return { ok: v === 5, p: v / 5, la: v, na: 5, fe: es, ne: 15, aulas: [], niv: N, arc: ct.j, t: JOGO_N[ct.j] + " · desafios " + (ct.p * 5 + 1) + " a " + (ct.p * 5 + 5) }; }
    var C = A.C, m = C[ct.c] && C[ct.c].modulos[ct.mi]; if (!m) return { ok: 0, p: 0, la: 0, na: 0, fe: 0, ne: 0, aulas: [] };
    var exr = A.exr(), la = 0, fe = 0, ne = 0, L = [], T = [0, 0, 0], F = [0, 0, 0];
    for (var i = m.ini; i < m.ini + m.n; i++) { var a = C[ct.c].aulas[i - 1], lida = A.feita(ct.c, i), n = a[6] || 0, f = 0, pn = [0, 0, 0], nv = a[9] || (a[8] ? "f".repeat(a[8][0]) + "m".repeat(a[8][1]) + "d".repeat(a[8][2]) : "");
      for (var j = 0; j < n; j++) { var lv = Math.max(0, "fmd".indexOf(nv.charAt(j))); T[lv]++; if (exr[A.ka(ct.c, i) + "-" + j]) { f++; F[lv]++; } else pn[lv]++; }
      if (lida) la++; fe += f; ne += n; L.push({ i: i, t: a[0], lida: lida, f: f, n: n, pn: pn }); }
    // 23/12 (V58): a exigência cresce devagar. Todo planeta pede os fáceis; a parte dos médios e dos difíceis sobe de fase em fase.
    var E = EXIG[ct._p] || [1, 1, 0.3, 0.3], t = ct._t || 0, nec = [T[0], Math.round(T[1] * (E[0] + (E[1] - E[0]) * t)), Math.round(T[2] * (E[2] + (E[3] - E[2]) * t))];
    var falta = 0, min = 0; for (var l = 0; l < 3; l++) { falta += Math.max(0, nec[l] - F[l]); min += nec[l]; }
    var lidas = la === m.n, e2 = Math.ceil((nec[2] + T[2]) / 2), st = !lidas || falta ? 0 : fe === ne ? 3 : F[0] === T[0] && F[1] === T[1] && F[2] >= e2 ? 2 : 1, px = null;
    if (!st && ct._p && est()["fe:" + ct._p + ":" + ct._i]) st = 1;  // fase já vencida pela regra antiga continua vencida
    // próximo passo da fase: primeiro o que falta ler; depois os exercícios, do nível mais fácil que ainda falta
    for (var a1 = 0; a1 < L.length && !px; a1++) if (!L[a1].lida) px = { i: L[a1].i, t: L[a1].t, q: "ler" };
    for (var l1 = 0; l1 < 3 && !px; l1++) if (F[l1] < nec[l1]) for (var a2 = 0; a2 < L.length && !px; a2++) if (L[a2].pn[l1]) px = { i: L[a2].i, t: L[a2].t, q: "exr", nv: l1 };
    for (var l2 = 0; l2 < 3 && !px; l2++) for (var a3 = 0; a3 < L.length && !px; a3++) if (L[a3].pn[l2]) px = { i: L[a3].i, t: L[a3].t, q: "exr", nv: l2 };
    var tot = m.n + ne, feito = la + fe;
    return { ok: st > 0, st: st, min: min, falta: falta, nec: nec, fz: F, tt: T, e2: e2, px: px, p: tot ? feito / tot : 0, la: la, na: m.n, fe: fe, ne: ne, aulas: L, t: m.t };
  }
  function planProg(P) { var s = 0, ok = 0, ps = P.cont.map(prog); ps.forEach(function (p) { s += p.p; if (p.ok) ok++; }); return { p: s / P.cont.length, ok: ok, n: P.cont.length, ps: ps }; }
  function retrato(q, pose) {
    if (q === "pi") return IMG + "pi.webp"; if (q === "ent") return IMG + "entropius.webp"; if (q === "bar") return IMG + "barao.webp"; if (q === "nar") return "";
    return window.PT_ARTE ? R + "personagens/traco/" + q + ".webp" : R + "personagens/poses/" + q + "_" + (pose || "fala") + ".webp";
  }
  function nomeDe(q) { if (NOME[q]) return NOME[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].n; return q.charAt(0).toUpperCase() + q.slice(1); }
  // 23/12 (V59): moradores dos planetas. Falam sem retrato, com nome e papel próprios. A 4ª posição de uma fala troca o nome exibido (o Pi arredondado para "3").
  var LOCAIS = {"dizima": ["Dona Dízima", "Padeira de Ábaco, quatro braços", "abaco", "Ábaco"], "rolima": ["Seu Rolimã", "Entregador de Inércia, 40 anos sem frear", "inercia", "Inércia"], "epsilon": ["Dona Épsilon", "Maratonista de Limes, quase chegando", "limes", "Limes"], "talvez": ["Seu Talvez", "Carteiro de Quanta", "quanta", "Quanta"], "ocaso": ["Madame Ocaso", "Maître do restaurante de Horizonte", "horizonte", "Horizonte"], "quilo": ["Seu Quilo", "Pasteleiro da feira de Troco", "troco", "Troco"], "abscissa": ["Dona Abscissa", "Taxista de Curvatura, cobra por inclinação", "curvatura", "Curvatura"], "regressiva": ["Dona Regressiva", "Controladora de voo de Impulso", "impulso", "Impulso"], "fusivel": ["Seu Fusível", "Zelador da usina de Faísca", "faisca", "Faísca"], "chave": ["Dona Chave", "Chaveira de Lembrete", "lembrete", "Lembrete"], "borrao": ["Seu Borrão", "Escrevente de Rascunho", "rascunho", "Rascunho"], "cuco": ["Dona Cuco", "Relojoeira da calma de Ponteiro", "ponteiro", "Ponteiro"], "senha7": ["Senha 7", "Na fila do Gabinete há seiscentos anos", "gabinete", "Gabinete"]};
  Object.keys(LOCAIS).forEach(function (k) { NOME[k] = LOCAIS[k][0]; });
  var PAPEL = { pi: "Robô de bordo", ent: "Auditor-Chefe da Entropia", nar: "Verbete", bar: "Presidente da Gabaritos S.A.", ban: "Três examinadores, um carimbo" };
  function papelDe(q) { if (LOCAIS[q]) return LOCAIS[q][1]; if (PAPEL[q]) return PAPEL[q]; var P = window.PT_PERS; if (P) for (var i = 0; i < P.length; i++) if (P[i].id === q) return P[i].t || ""; return ""; }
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
  // 23/12 (V60): cena de diálogo refeita. Grade de três linhas (topo, palco, caixa): o palco é o que sobra acima da caixa, e a figura é dimensionada por ele,
  // então a personagem aparece da cintura para cima em qualquer tela. Quem não tem figura (Pi, moradores) aparece num emblema. Imagens da cena são carregadas antes.
  var VIL = { ent: ["Auditoria da Entropia", "Ludovico Entropius", "Auditor-Chefe · 13,8 bilhões de anos de serviço"], bar: ["Gabaritos S.A.", "Barão do Gabarito", "Presidente · respostas prontas, sem garantia"], ban: ["Banca Examinadora Universal", "Os Três Examinadores", "Unânimes, depois de discordar bastante"] };
  function cena(falas, fundo, titulo, fim, para) {
    var SETA = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>', LG = fundo && typeof fundo === "object" ? fundo : null;
    var ov = document.createElement("div"); ov.className = "cz"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", titulo || "Cena");
    ov.innerHTML = '<div class="cz-bg' + (LG ? " cz-lug l-" + LG.tipo + '" style="--c:' + LG.cor + '"><img class="cz-lg" alt="" src="' + LG.src + '"><i class="cz-hora" style="opacity:' + (LG.hora * .75).toFixed(2) + '"></i><span class="cz-po"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>' : '" style="background-image:url(' + (fundo || IMG + "ponte.webp") + ')">') + '</div><div class="cz-som" aria-hidden="true"></div><div class="cz-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>'
      + '<div class="cz-topo">' + (titulo ? '<p class="cz-tit"><span>Modo História</span><b>' + esc(titulo) + "</b></p>" : "<span></span>") + '<button class="cz-pula" type="button">Pular cena <svg viewBox="0 0 24 24"><path d="M6 5l7 7-7 7M13 5l7 7-7 7"/></svg></button>' + (para ? '<button class="cz-para" type="button" aria-label="Parar e voltar ao mapa"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' : "") + "</div>"
      + '<div class="cz-palco" aria-hidden="true"><div class="cz-ps cz-esq"></div><div class="cz-ps cz-dir"></div><div class="cz-emb"><span class="cz-disco"><img alt="" decoding="async"></span><b></b><small></small></div><div class="cz-faixa"><small></small><b></b><em></em></div></div>'
      + '<div class="cz-cx"><div class="cz-cab"><span class="cz-rt"><img alt="" decoding="async"></span><span class="cz-id"><b class="cz-nm"></b><small class="cz-pp"></small></span></div><p class="cz-tx"><span class="cz-v"></span><span class="cz-r" aria-hidden="true"></span></p><span class="cz-selo" aria-hidden="true">Arquive-se</span>'
      + '<div class="cz-pe"><button class="cz-volta" type="button" aria-label="Fala anterior"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg></button><span class="cz-pg">' + falas.map(function () { return "<i></i>"; }).join("") + '</span><span class="cz-dica"><u>Continuar</u> ' + SETA + "</span></div></div>"
      + (titulo ? '<div class="cz-ab" aria-hidden="true"><small>Modo História</small><b>' + esc(titulo) + "</b><i></i></div>" : "");
    document.body.appendChild(ov); document.documentElement.classList.add("jn-on");
    var Q = function (x) { return ov.querySelector(x); }, i = -1, tv = Q(".cz-v"), tr = Q(".cz-r"), nm = Q(".cz-nm"), pp = Q(".cz-pp"), rt = Q(".cz-rt img"), segs = ov.querySelectorAll(".cz-pg i"), bv = Q(".cz-volta"), cx = Q(".cz-cx"), emb = Q(".cz-emb"), faixa = Q(".cz-faixa"), tm = null, cheio = true, alvo = "", visto = {};
    var lgi = Q(".cz-lg"), ladoAt = "meio"; function enquadra() { if (lgi) camera(lgi, LG, ladoAt); }
    if (lgi) { enquadra(); void lgi.offsetWidth; requestAnimationFrame(function () { lgi.classList.add("anda"); }); addEventListener("resize", enquadra); }
    var lado = { esq: Q(".cz-esq"), dir: Q(".cz-dir") }, ult = { esq: "", dir: "" };
    function figura(q, pose) { return q === "ban" ? IMG + "banca.webp" : retrato(q, pose); }
    function mini(q) { return q === "ban" ? IMG + "banca_r.webp" : q === "pi" ? IMG + "pi.webp" : q === "ent" ? IMG + "entropius_r.webp" : q === "bar" ? IMG + "barao_r.webp" : R + "personagens/" + (window.PT_ARTE ? "traco/" : "") + q + "_r.webp"; }
    function tipoDe(q) { return q === "nar" ? "nar" : q === "pi" ? "pi" : q === "ent" || q === "bar" || q === "ban" ? q : LOCAIS[q] ? "loc" : "trip"; }
    // carrega antes tudo o que a cena vai mostrar, para a personagem não "pipocar" na troca de fala
    (function () { var S = {}; falas.forEach(function (f) { var t = tipoDe(f[0]); if (t === "nar") return; if (t === "loc") { S[IMG + "pl-" + LOCAIS[f[0]][2] + ".webp"] = 1; return; } if (t !== "pi") S[figura(f[0], f[1])] = 1; S[mini(f[0])] = 1; }); Object.keys(S).forEach(function (u) { var im = new Image(); im.decoding = "async"; im.src = u; }); })();
    function poe(l, src, cl) {
      var el = lado[l], ou = lado[l === "esq" ? "dir" : "esq"]; ou.classList.remove("on");
      if (ult[l] !== src) { ult[l] = src; el.className = "cz-ps cz-" + l + (cl ? " " + cl : ""); el.innerHTML = '<img alt="" decoding="async" src="' + src + '">'; void el.offsetWidth; }
      el.classList.add("on");
    }
    function mostra(n) {
      var f = falas[n], q = f[0], t = tipoDe(q), dir = t === "pi" || t === "ent" || t === "bar" || t === "ban" || t === "loc";
      ov.className = "cz t-" + t + (dir ? " l-dir" : t === "nar" ? " l-meio" : " l-esq") + (n === 0 && !visto.abre ? " abre" : ""); visto.abre = 1;
      cx.className = "cz-cx q-" + t; cx.style.setProperty("--b", (t === "trip" && COR[q]) || ""); void cx.offsetWidth; cx.classList.add("entra");
      ladoAt = t === "nar" ? "meio" : t === "loc" ? "voz" : dir ? "dir" : "esq"; enquadra();
      nm.textContent = f[3] || nomeDe(q); pp.textContent = papelDe(q); cx.style.setProperty("--cz-tl", Math.min(nm.offsetWidth + 34, cx.offsetWidth - 70) + "px");
      var semRt = t === "nar" || t === "loc"; rt.parentNode.hidden = semRt; if (!semRt) rt.src = mini(q);
      for (var s = 0; s < segs.length; s++) segs[s].className = s < n ? "cz-f" : s === n ? "cz-a" : "";
      bv.disabled = n === 0;
      // palco: figura (tripulação, vilões), emblema (Pi e moradores) ou só o cenário (Enciclopédia)
      if (t === "trip") { poe("esq", figura(q, f[1]), ""); emb.className = "cz-emb"; }
      else if (t === "ent" || t === "bar" || t === "ban") { poe("dir", figura(q, f[1]), t === "ban" ? "e-larga" : "e-vil"); emb.className = "cz-emb"; }
      else { lado.esq.classList.remove("on"); lado.dir.classList.remove("on");
        if (t === "pi" || t === "loc") { var im = emb.querySelector("img"), src = t === "pi" ? IMG + "pi.webp" : IMG + "pl-" + LOCAIS[q][2] + ".webp"; if (im.getAttribute("src") !== src) im.src = src;
          emb.querySelector("b").textContent = t === "loc" ? LOCAIS[q][0] : ""; emb.querySelector("small").textContent = t === "loc" ? "Voz de " + LOCAIS[q][3] : "";
          emb.className = "cz-emb"; void emb.offsetWidth; emb.className = "cz-emb on e-" + t; }
        else emb.className = "cz-emb"; }
      if (VIL[q] && !visto[q]) { visto[q] = 1; var V = VIL[q]; faixa.children[0].textContent = V[0]; faixa.children[1].textContent = V[1]; faixa.children[2].textContent = V[2]; faixa.className = "cz-faixa on v-" + q; setTimeout(function () { faixa.classList.remove("on"); }, 2300); }
      // texto: a parte ainda não escrita fica invisível no lugar, então a caixa já nasce do tamanho final e não pula
      alvo = f[2]; clearInterval(tm); var red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      function poeTexto(k) { tv.textContent = alvo.slice(0, k); tr.textContent = alvo.slice(k); }
      cx.classList.remove("cz-fim");
      if (red) { poeTexto(alvo.length); cheio = true; cx.classList.add("cz-fim"); return; }
      poeTexto(0); cheio = false; var t0 = performance.now(), ant = -1;
      tm = setInterval(function () { var k = Math.min(alvo.length, Math.floor((performance.now() - t0) / 16)); if (k !== ant) { ant = k; poeTexto(k); } if (k >= alvo.length) { clearInterval(tm); cheio = true; cx.classList.add("cz-fim"); } }, 32);
    }
    // a caixa nasce com a altura da maior fala da cena: nada pula quando troca de personagem
    function mede() { var tx = Q(".cz-tx"), m = 0; tx.style.minHeight = "0"; tr.textContent = ""; falas.forEach(function (f) { cx.className = "cz-cx q-" + tipoDe(f[0]); tv.textContent = f[2]; m = Math.max(m, tx.offsetHeight); }); tv.textContent = ""; tx.style.minHeight = Math.min(m, innerHeight * .42) + "px"; }
    mede();
    function prox() {
      if (!cheio) { clearInterval(tm); tv.textContent = alvo; tr.textContent = ""; cheio = true; cx.classList.add("cz-fim"); return; }
      i++; if (i >= falas.length) return sai(); mostra(i);
    }
    function volta() { if (i <= 0) return; clearInterval(tm); cheio = true; i--; mostra(i); }
    function tecla(e) { if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); prox(); } else if (e.key === "ArrowLeft") { e.preventDefault(); volta(); } else if (e.key === "Escape") { if (para) para(); sai(); } }
    function sai() { clearInterval(tm); document.removeEventListener("keydown", tecla); removeEventListener("resize", enquadra); ov.classList.add("sai"); document.documentElement.classList.remove("jn-on"); setTimeout(function () { ov.remove(); }, 320); if (fim) { var f2 = fim; fim = null; f2(); } }
    ov.addEventListener("click", function (e) { if (e.target.closest(".cz-para")) { para(); return sai(); } if (e.target.closest(".cz-pula")) return sai(); if (e.target.closest(".cz-volta")) return volta(); prox(); });
    document.addEventListener("keydown", tecla);
    prox();
  }
  // ---------- Prólogo em vídeo (28/12): abre o Capítulo 1. Sem vídeo (rede ou navegador), cai no diálogo escrito.
  function filme(fim, gesto) {
    var V = R + "video/", leve = Math.min(innerWidth, innerHeight) < 600 || (navigator.connection && navigator.connection.saveData), de = document.documentElement;
    var ov = document.createElement("div"); ov.className = "pf espera"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Prólogo em vídeo");
    ov.innerHTML = '<div class="pf-topo"><p><span>Modo História</span><b>Prólogo</b></p><button type="button" class="pf-pula">Pular <svg viewBox="0 0 24 24"><path d="M6 5l7 7-7 7M13 5l7 7-7 7"/></svg></button></div>'
      + '<div class="pf-tela"><video playsinline preload="metadata" poster="' + V + 'prologo-capa.jpg" src="' + V + (leve ? "prologo-480.mp4" : "prologo-720.mp4") + '"><track kind="subtitles" srclang="pt-BR" label="Português" src="' + V + 'prologo.vtt" default></video>'
      + '<button type="button" class="pf-play" aria-label="Assistir ao prólogo"><i><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></i><b>Assistir ao prólogo</b><small>2 minutos, com som</small></button></div>'
      + '<p class="pf-leg" aria-hidden="true"></p>'
      + '<div class="pf-pe"><button type="button" class="pf-bt" data-a="toca" aria-label="Pausar"><svg viewBox="0 0 24 24"><path d="M8 5.5v13M16 5.5v13"/></svg></button><input type="range" class="pf-bar" min="0" max="1000" value="0" aria-label="Posição do vídeo"><span class="pf-tp">0:00</span><button type="button" class="pf-bt pf-cc on" data-a="cc" aria-pressed="true">Legenda</button><button type="button" class="pf-bt" data-a="som" aria-label="Tirar o som"><svg viewBox="0 0 24 24"><path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4.2 4.2 0 0 1 0 6"/></svg></button><button type="button" class="pf-bt" data-a="txt" title="Ler o prólogo em texto"><u>Ler em texto</u><em>Texto</em></button></div>';
    var antes = document.activeElement; document.body.appendChild(ov); de.classList.add("jn-on"); if (window.PT_MUS) PT_MUS.cala();
    var Q = function (x) { return ov.querySelector(x); }, v = Q("video"), leg = Q(".pf-leg"), bar = Q(".pf-bar"), tp = Q(".pf-tp"), bt = Q('[data-a="toca"]'), bs = Q('[data-a="som"]'), cc = true, some = null, arr = false, fora = false;
    var IC = { p: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13M16 5.5v13"/></svg>', t: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>', s: '<svg viewBox="0 0 24 24"><path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4.2 4.2 0 0 1 0 6"/></svg>', m: '<svg viewBox="0 0 24 24"><path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 10l4 4M20.5 10l-4 4"/></svg>' };
    function min(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
    function acorda() { ov.classList.remove("quieto"); clearTimeout(some); some = setTimeout(function () { if (!v.paused && !(ov.contains(document.activeElement) && document.activeElement.matches(":focus-visible"))) ov.classList.add("quieto"); }, 2600); }
    function toca() { var p = v.play(); if (p && p.catch) p.catch(function () { if (!v.error && !fora) ov.classList.add("espera"); }); }
    function sai(cont) { if (fora) return; fora = true; clearTimeout(some); document.removeEventListener("keydown", tecla, true); try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} ov.classList.add("sai"); if (window.PT_MUS) PT_MUS.volta(); de.classList.remove("jn-on"); setTimeout(function () { ov.remove(); if (cont !== false && antes && antes.isConnected && antes.focus) antes.focus(); }, 280); if (cont !== false && fim) { var f = fim; fim = null; f(); } }
    function texto() { sai(false); cena(PROLOGO, IMG + "ponte.webp", "Prólogo", fim); }
    function tecla(e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return sai(); }
      if (e.key === "Tab") { var F = [].filter.call(ov.querySelectorAll("button,input"), function (b) { return b.offsetParent; }), a = F[0], z = F[F.length - 1]; acorda(); if (!ov.contains(document.activeElement)) { e.preventDefault(); a.focus(); } else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } return; }
      if (e.target.closest && e.target.closest("button,input")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (v.paused) toca(); else v.pause(); acorda(); }
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); v.currentTime = Math.max(0, v.currentTime + (e.key === "ArrowRight" ? 5 : -5)); acorda(); }
    }
    v.addEventListener("play", function () { ov.classList.remove("espera"); bt.innerHTML = IC.p; bt.setAttribute("aria-label", "Pausar"); acorda(); });
    v.addEventListener("pause", function () { bt.innerHTML = IC.t; bt.setAttribute("aria-label", "Continuar"); ov.classList.remove("quieto"); });
    v.addEventListener("timeupdate", function () { if (!arr && v.duration) { bar.value = v.currentTime / v.duration * 1000; bar.style.setProperty("--p", v.currentTime / v.duration * 100 + "%"); } tp.textContent = min(v.currentTime) + " / " + min(v.duration); });
    v.addEventListener("ended", function () { sai(); });
    v.addEventListener("error", function () { if (!fora) texto(); });
    var tk = v.textTracks[0]; if (tk) { tk.mode = "hidden"; tk.addEventListener("cuechange", function () { var c = tk.activeCues && tk.activeCues[0], t = c ? c.text : "", m = /^([A-ZÁÉÍÓÚ]+): ([\s\S]*)$/.exec(t); leg.innerHTML = t ? "<span>" + (m ? "<b>" + esc(m[1].charAt(0) + m[1].slice(1).toLowerCase()) + "</b> " : "") + esc(m ? m[2] : t) + "</span>" : ""; }); }
    bar.addEventListener("input", function () { arr = true; bar.style.setProperty("--p", bar.value / 10 + "%"); if (v.duration) v.currentTime = bar.value / 1000 * v.duration; acorda(); });
    bar.addEventListener("change", function () { arr = false; });
    ov.addEventListener("pointermove", acorda);
    ov.addEventListener("click", function (e) {
      if (e.target.closest(".pf-pula")) return sai();
      var b = e.target.closest("[data-a]"), a = b && b.getAttribute("data-a");
      if (a === "txt") return texto();
      if (a === "cc") { cc = !cc; b.classList.toggle("on", cc); b.setAttribute("aria-pressed", cc); leg.hidden = !cc; return acorda(); }
      if (a === "som") { v.muted = !v.muted; bs.innerHTML = v.muted ? IC.m : IC.s; bs.setAttribute("aria-label", v.muted ? "Ligar o som" : "Tirar o som"); return acorda(); }
      if (e.target.closest(".pf-play") || a === "toca" || e.target.closest(".pf-tela")) {
        // no toque, o primeiro toque só mostra os controles
        if (!a && !v.paused && ov.classList.contains("quieto") && matchMedia("(hover: none)").matches) return acorda();
        if (v.paused) toca(); else v.pause(); acorda();
      }
    });
    document.addEventListener("keydown", tecla, true);
    if (gesto && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) toca(); else setTimeout(function () { Q(".pf-play").focus({ preventScroll: true }); }, 60);
  }
  // fila de cenas (uma depois da outra)
  function fila(L, fim, para) { var pare = false; (function vai(k) { if (pare) return; if (k >= L.length) { if (fim) fim(); return; } var c = L[k]; cena(c.f, c.bg, c.t, function () { if (c.dep) c.dep(); vai(k + 1); }, para ? function () { pare = true; } : null); })(0); }
  // ---------- Ilustrações (22/12, estilo aprovado): planetas, galáxia e mapa de cada planeta
  function esfera(P, cl) { return '<img class="jv-es ' + (cl || "") + '" src="' + IMG + "pl-" + (P.es || P.id) + '.webp"' + (P.fil ? ' style="filter:' + P.fil + '"' : "") + ' alt="" decoding="async">'; }
  function cartaGal(c) { return '<img class="jv-gal" src="' + IMG + (c === 3 ? "galaxia3" : c === 2 ? "galaxia2" : "galaxia") + '.webp" alt="" decoding="async">'; }
  function cartaPl(P, g) { return '<img class="jv-pl' + (P.cap > 1 && !P.mapa ? " prov" : "") + '" src="' + mapaSrc(P) + '" alt="" decoding="async"><span class="jv-veu"></span>'; }
  // ---------- Galáxia
  function anel(p, cor) { var r = 46, c = 2 * Math.PI * r; return '<svg class="jg-anel" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" class="t"/><circle cx="50" cy="50" r="' + r + '" class="v" style="stroke:' + cor + ';stroke-dasharray:' + (c * p).toFixed(1) + " " + c.toFixed(1) + '"/></svg>'; }
  function galaxia(main, cap, segue) {
    var CP = CAPS[(cap || 1) - 1], PL = plsDe(CP.id), G = PL.map(planProg), o = est(), tot = 0, okT = 0, nT = 0, cta = "", caps = "", seta = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var pls = PL.map(function (P, k) { var g = G[k]; tot += g.p; okT += g.ok; nT += g.n; var novo = P.cont.some(function (ct, ci) { return g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]; }) || (g.ok === g.n && !o["fim:" + P.id]);
      return '<a class="jg-pl' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="left:' + P.gx + "%;top:" + P.gy + "%;--c:" + P.cor + '"><span class="jg-img">' + anel(g.p, P.cor) + esfera(P, "g") + '</span><span class="jg-rot"><b>' + esc(P.n) + "</b><i>" + g.ok + "/" + g.n + " fases</i>" + (novo ? "<u>Nova cena</u>" : "") + "</span></a>"; }).join("");
    var pct = Math.round(tot / PL.length * 100);
    PL.forEach(function (P, k) { var g = G[k], at = -1, r = REC[P.id] || []; for (var i = 0; i < g.n; i++) if (!g.ps[i].ok) { at = i; break; }
      if (!cta && at >= 0) cta = '<a class="jp-cta" href="#' + P.id + "/" + (at + 1) + '"><small>' + (tot > 0 ? "Continuar a história" : "Começar o capítulo") + "</small><b>" + esc(P.n) + " · " + esc(P.cont[at].n) + "</b>" + seta + "</a>";
      caps += '<a class="jc-c' + (g.ok === g.n ? " feito" : "") + '" href="#' + P.id + '" style="--c:' + P.cor + '"><span class="jc-im"><img' + (P.cap > 1 && !P.mapa ? ' class="prov"' : "") + ' src="' + mapaSrc(P) + '" alt="" loading="lazy" decoding="async">' + esfera(P, "jc-pl") + '</span><span class="jc-tx"><small>Planeta ' + (k + 1) + " · " + esc(P.sub.split(" · ")[0]) + "</small><b>" + esc(P.n) + "</b><em>" + (g.ok === g.n ? rec(P) : esc(P.cr)) + (r[0] ? " · cenário " + esc(itemLoja(r[0]).n) : r[1] ? " · título “" + esc(itemLoja(r[1]).n) + "”" : "") + '</em><span class="jc-pe"><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span><i>' + g.ok + " de " + g.n + " fases</i></span></span></a>"; });
    if (!cta) cta = '<a class="jp-cta" href="#' + PL[0].id + '"><small>Capítulo concluído</small><b>Rever os planetas</b>' + seta + "</a>";
    var tabs = '<nav class="jg-caps" aria-label="Capítulos do Modo História">' + CAPS.map(function (c) { var ok = 0, n = 0; plsDe(c.id).forEach(function (P) { var g = planProg(P); ok += g.ok; n += g.n; }); return '<a href="#' + c.h + '"' + (c === CP ? ' class="on" aria-current="page"' : "") + "><span><small>" + c.k + "</small><b>" + esc(c.n) + "</b></span><i>" + ok + "/" + n + " fases</i></a>"; }).join("") + "</nav>";
    main.innerHTML = '<section class="jg">' + tabs + '<div class="jg-tela">'
      + '<header class="jg-cab"><div class="jg-tx"><p class="jg-k">Modo História · ' + CP.k + "</p><h1>" + esc(CP.n) + '</h1><p class="jg-d">' + CP.d + "</p></div>"
      + '<div class="jh-lado"><div class="jh-pg"><span><b>' + pct + "% do capítulo</b><em>" + okT + " de " + nT + ' fases</em></span><span class="jp-bar"><i style="width:' + pct + '%"></i></span></div><div class="jh-ac">' + cta + '<span class="jh-ls"><button class="jh-ln" type="button" data-prol>Rever o prólogo</button><a class="jh-ln" href="' + R + (CP.id === 3 ? 'flashcards/">Abrir Revisar' : CP.id === 2 ? 'arcade/">Abrir o Arcade' : 'arcade/">Treinar no Arcade') + "</a></span></div></div></header>"
      + '<div class="jg-mapa c' + CP.id + '">' + cartaGal(CP.id) + pls + "</div></div>"
      + '<div class="jc-cab"><h2>Planetas do capítulo</h2><p>' + CP.pl + '</p></div><div class="jc">' + caps + "</div></section>";
    var tp = CP.id === 1 ? "Prólogo" : CP.k + " · Prólogo";
    var abreProl = CP.id === 1 ? function (f, gesto) { filme(f, gesto); } : function (f) { cena(CP.prol, IMG + "ponte.webp", tp, f); };
    main.querySelector("[data-prol]").onclick = function () { abreProl(null, true); };
    if (!o[CP.pk]) abreProl(function () { marca(CP.pk); var P0 = PL.filter(function (P, k) { return G[k].ok < G[k].n; })[0]; if (P0) { if (segue) try { sessionStorage.setItem("pt_segue", "1"); } catch (e) {} location.hash = "#" + P0.id; } });
  }
  // ---------- Planeta (mapa de continentes em tela de jogo)
  function planeta(main, P, sel, anim, segue) {
    var o = est(), g = planProg(P), k = PLANETAS.indexOf(P), atual = -1, abre = sel != null && sel >= 0 && sel < P.cont.length;
    for (var i = 0; i < P.cont.length; i++) if (!g.ps[i].ok) { atual = i; break; }
    var prox = atual < 0 ? P.cont.length - 1 : atual;
    var aberto = function (ci) { return ci === 0 || g.ps[ci - 1].ok || (!g.ps[ci].met && (g.ps[ci].ok || g.ps[ci].p > 0)); };
    var pts = P.cont.map(function (c) { return c.x + "," + c.y; }).join(" ");
    var nos = P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe";
      return '<button type="button" class="jp-no ' + cl + '" data-ci="' + ci + '" style="left:' + c.x + "%;top:" + c.y + '%">' + (p.ok ? '<span class="jp-e3" aria-hidden="true">' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= (p.st || (p.arc ? Math.max(1, Math.round(p.fe / 5)) : 3)) ? "on" : "") + '">★</i>'; }).join("") + "</span>" : "") + '<span class="jp-md">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : cl === "fe" ? '<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>' : ci + 1) + '</span><span class="jp-nm">' + esc(c.n) + "</span></button>"; }).join("");
    main.innerHTML = '<section class="jp" style="--c:' + P.cor + '"><div class="jp-tela">'
      + '<header class="jp-hud"><div class="jp-id"><a class="jp-vol" href="#' + capDe(P).h + '" aria-label="Voltar para a galáxia"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg></a>' + esfera(P, "cab") + '<div class="jp-tit"><p class="jg-k">' + capDe(P).k + " · Planeta " + (plsDe(P.cap || 1).indexOf(P) + 1) + " · " + esc(P.sub.split(" · ")[0]) + "</p><h1>" + esc(P.n) + "</h1></div></div>"
      + '<div class="jh-lado"><div class="jh-pg"><span><b>' + (g.ok === g.n ? rec(P) : esc(P.cr)) + "</b><em>" + g.ok + " de " + g.n + ' fases</em></span><span class="jp-bar"><i style="width:' + (g.p * 100).toFixed(1) + '%"></i></span></div>'
      + '<div class="jh-ac"><button class="jp-cta" type="button" data-cont><small>' + (atual < 0 ? "Planeta restaurado" : "Jogar a próxima fase") + "</small><b>" + esc(P.cont[prox].n) + '</b><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button><span class="jh-ls"><button class="jh-ln" type="button" data-intro>Assistir à história</button>' + (g.ok === g.n ? '<button class="jh-ln" type="button" data-fim>Rever o desfecho</button>' : "") + "</span></div></div></header>"
      + '<div class="jp-palco">' + '<div class="jp-rol"><div class="jp-mapa">' + cartaPl(P, g) + '<svg class="jp-rota" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" class="tr"/>' + P.cont.map(function (c, ci) { return ci && g.ps[ci - 1].ok ? '<line data-l="' + ci + '" x1="' + P.cont[ci - 1].x + '" y1="' + P.cont[ci - 1].y + '" x2="' + c.x + '" y2="' + c.y + '" class="ok"/>' : ""; }).join("") + "</svg>" + nos + '<span class="jp-eu" aria-hidden="true"><img alt=""></span></div></div>'
      + '<aside class="jp-pain" aria-live="polite"></aside></div><div class="jp-doca" aria-live="polite"></div><p class="jp-leg"><em>Toque numa fase do mapa para abrir</em><span><i class="at"></i>Atual</span><span><i class="ab"></i>Aberta</span><span><i class="ok"></i>Vencida</span><span><i class="fe"></i>Bloqueada</span></p></div>'
      + trilha(P, g, o) + '<div class="jc-cab"><h2>Fases</h2><p>Na ordem. ' + capDe(P).como + "</p>" + '</div><ol class="jfs">' + P.cont.map(function (c, ci) { var p = g.ps[ci], cl = p.ok ? "ok" : ci === atual ? "at" : aberto(ci) ? "ab" : "fe"; return '<li><button type="button" class="jf-c ' + cl + '" data-fi="' + ci + '"><span class="jf-n">' + (p.ok ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : cl === "fe" ? '<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>' : ci + 1) + '</span><span class="jf-t"><b>' + esc(c.n) + "</b><small>" + esc(p.t || "") + '</small></span><span class="jp-bar"><i style="width:' + (p.p * 100).toFixed(1) + '%"></i></span><i>' + (cl === "fe" ? "Bloqueada" : p.met ? p.la + "/" + p.na + " " + MET[p.met].u : p.arc ? p.la + "/5 desafios · " + p.fe + "/15 estrelas" : (p.st ? "★★★".slice(0, p.st) + " · " : "") + p.la + "/" + p.na + " aulas · " + p.fe + "/" + p.ne + " exercícios") + "</i>" + '<u class="jf-rc">' + (p.ok ? "Vencida" : cl === "fe" ? "" : "+40 fótons" + (ci + 1 === Math.ceil(g.n / 2) ? " · baú" : ci + 1 === g.n ? " · cristal" : "")) + '</u><svg class="jf-sv" viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button></li>'; }).join("") + "</ol></section>";
    var pain = main.querySelector(".jp-pain");
    // 28/12 (V74): no celular o mapa ocupa a tela e a fase escolhida aparece numa doca embaixo, com um botão só. Os detalhes sobem numa folha.
    var tela = main.querySelector(".jp-tela"), rol = main.querySelector(".jp-rol"), dc = main.querySelector(".jp-doca"), pino = main.querySelector(".jp-eu"), eleito = prox;
    altura(tela);
    function vaiAte(ci, suave) { var c = P.cont[ci], mp = main.querySelector(".jp-mapa"); if (!c || !rol) return; rol.scrollTo({ left: mp.offsetWidth * c.x / 100 - rol.clientWidth / 2, top: mp.offsetHeight * c.y / 100 - rol.clientHeight * .55, behavior: suave ? "smooth" : "auto" }); }
    function poePino(ci) { pino.style.left = P.cont[ci].x + "%"; pino.style.top = P.cont[ci].y + "%"; }
    (function ret(t) { var G = window.PT_JG, id = G && G.eu && G.pronto() ? G.eu() : ""; if (id || t > 8) pino.querySelector("img").src = R + "personagens/" + (window.PT_ARTE ? "traco/" : "") + (id || "lyra") + "_r.webp"; else setTimeout(function () { ret(t + 1); }, 400); })(0);
    function marcaSel(ci) { eleito = ci; main.querySelectorAll(".jp-no").forEach(function (x) { x.classList.toggle("sel", +x.getAttribute("data-ci") === ci); }); }
    function abrePainel(ci, rola) {
      marcaSel(ci); painel(main, P, ci, planProg(P), aberto); doca(ci);
      if (CEL()) { if (rola === "folha") { pain.classList.add("folha"); } else { pain.classList.add("oculto"); vaiAte(ci, true); } }
    }
    function joga(ci) { marcaSel(ci); painel(main, P, ci, planProg(P), aberto); if (CEL()) pain.classList.add("oculto"); var b = pain.querySelector(".jm-ac"); if (b) b.click(); }
    function doca(ci) {
      var c = P.cont[ci], p = g.ps[ci], lib = aberto(ci), s = 5, bx = (c.x / 100 * s - .5) / (s - 1) * 100, by = ((c.y - 6) / 100 * s - .5) / (s - 1) * 100;
      var falta = !p.ok ? (p.arc ? "3 quebra-cabeças para abrir" : "5 lacres para abrir") : p.met ? p.la + " de " + p.na : p.arc ? p.la + " de 5 desafios" : p.la + " de " + p.na + " aulas" + (p.min ? " · " + Math.max(0, p.min - p.falta) + " de " + p.min + " exercícios" : "");
      dc.innerHTML = '<button type="button" class="jd-a" data-det aria-label="Ver os detalhes da fase"><span class="jd-im" style="background-image:url(' + mapaSrc(P) + ");background-position:" + Math.max(0, Math.min(100, bx)).toFixed(1) + "% " + Math.max(0, Math.min(100, by)).toFixed(1) + '%"></span><span class="jd-tx"><small>Fase ' + (ci + 1) + " de " + g.n + (p.ok ? " · vencida" : "") + "</small><b>" + esc(c.n) + "</b><em>" + (lib ? falta : "Vença antes: " + esc(P.cont[ci - 1].n)) + '</em><span class="jp-bar"><i style="width:' + (p.p * 100).toFixed(0) + '%"></i></span></span><span class="jd-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></span></button>'
        + (p.ok && g.ok >= g.n && proxPlaneta(P) ? '<a class="jd-go" href="#' + proxPlaneta(P).id + '"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg><span>Próximo planeta: ' + esc(proxPlaneta(P).n) + "</span></a>" : "")
        + (lib ? '<button type="button" class="jd-go' + (p.ok ? " lin" : "") + '" data-joga><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg><span>' + (p.ok ? "Jogar de novo" : "Jogar") + "</span></button>" : '<button type="button" class="jd-go lin" data-atual><span>Ir para a fase atual</span></button>');
      dc.querySelector("[data-det]").onclick = function () { abrePainel(ci, "folha"); };
      var bj = dc.querySelector("[data-joga]"); if (bj) bj.onclick = function () { joga(ci); };
      var ba = dc.querySelector("[data-atual]"); if (ba) ba.onclick = function () { abrePainel(prox, true); };
    }
    poePino(prox); doca(abre ? sel : prox); marcaSel(abre ? sel : prox); vaiAte(abre ? sel : prox); if (!anim) [140, 800].forEach(function (t) { var tocou = 0; rol.addEventListener("pointerdown", function () { tocou = 1; }, { once: true }); setTimeout(function () { if (!tocou && rol.isConnected) vaiAte(eleito); }, t); });
    main.querySelectorAll(".jp-no").forEach(function (b) { b.onclick = function () { abrePainel(+b.getAttribute("data-ci"), true); }; });
    main.querySelector("[data-cont]").onclick = function () { if (atual < 0) return abrePainel(prox, true); joga(prox); };
    main.querySelectorAll(".jf-c").forEach(function (b) { b.onclick = function () { if (CEL()) { window.scrollTo({ top: 0, behavior: "smooth" }); return abrePainel(+b.getAttribute("data-fi"), true); } abrePainel(+b.getAttribute("data-fi"), false); pain.scrollIntoView({ behavior: "smooth", block: "center" }); }; });
    main.querySelector("[data-intro]").onclick = function () { assiste(P, planProg(P)); };
    var bf = main.querySelector("[data-fim]"); if (bf) bf.onclick = function () { cena(P.fim, lugar(P, null, "fim"), P.cr); };
    if (abre) abrePainel(sel, false);
    // 23/12 (V61): de volta de uma fase vencida, o mapa mostra a conquista: o marcador vencido estoura, o caminho se desenha e a próxima fase acende
    if (anim && anim.length) { var mp = main.querySelector(".jp-mapa"); anim.forEach(function (ci) {
      var no = mp.querySelector('.jp-no[data-ci="' + ci + '"]'), ln = mp.querySelector('line[data-l="' + (ci + 1) + '"]'), nx = mp.querySelector('.jp-no[data-ci="' + (ci + 1) + '"]');
      if (no) { no.classList.add("venceu"); no.insertAdjacentHTML("beforeend", '<span class="jp-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>'); }
      if (ln) ln.classList.add("nova"); if (nx && !nx.classList.contains("ok")) nx.classList.add("libera"); });
      var ua = anim[anim.length - 1]; pino.classList.add("ja"); poePino(ua); vaiAte(ua); void pino.offsetWidth; pino.classList.remove("ja");
      if (prox !== ua && atual >= 0) setTimeout(function () { pino.classList.add("anda"); poePino(prox); vaiAte(prox, true); setTimeout(function () { pino.classList.remove("anda"); }, 1500); }, 1000);
      var fx1 = !CEL() && mp.querySelector(".jp-no.venceu"); if (fx1 && fx1.scrollIntoView) try { fx1.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {}
      var av = document.createElement("p"); av.className = "jp-av"; av.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span><b>Fase vencida</b>' + (prox >= 0 && atual >= 0 ? "Próxima: " + esc(P.cont[prox].n) : esc(P.n) + " restaurado") + "</span>"; main.querySelector(".jp-palco").appendChild(av); setTimeout(function () { av.remove(); }, 4200); }
    // cenas pendentes: chegada, fases vencidas, desfecho do planeta
    var L = [], ganhas = [];
    if (!o["in:" + P.id]) L.push({ f: P.intro, bg: lugar(P, null, "in"), t: P.n, dep: function () { marca("in:" + P.id); } });
    P.cont.forEach(function (c, ci) { if (g.ps[ci].ok && !o["fe:" + P.id + ":" + ci]) L.push({ f: c.fe, bg: lugar(P, ci, "fe"), t: "Fase vencida · " + c.n, dep: function () { ganhas.push(ci); marca("fe:" + P.id + ":" + ci); premia(40, 20, "Fase vencida: " + c.n, (g.ps[ci].met ? "Lacres abertos. A tripulação avança." : g.ps[ci].arc ? "Quebra-cabeças resolvidos. A tripulação avança." : "Lacres abertos. A tripulação avança.")); } }); });
    if (g.ok >= Math.ceil(g.n / 2) && !o["meio:" + P.id]) L.push({ f: [["pi", "", "Metade de " + P.n + " mapeada. Detectei um baú no caminho. Probabilidade de ser armadilha: 2%. Abrindo mesmo assim."]], bg: lugar(P, prox, "fe"), t: "Baú do meio do caminho", dep: function () { marca("meio:" + P.id); entrega([["ampulheta", 1]], 100, 0, "Baú do meio do caminho · " + P.n); } });
    if (g.ok === g.n && !o["fim:" + P.id]) L.push({ f: P.fim, bg: lugar(P, null, "fim"), t: P.cr + vb(P), dep: function () { marca("fim:" + P.id); entrega([["cartao", 1]], 150, 40, P.cr + vb(P) + (P.cap > 1 ? " · título liberado na Loja" : " · cenário e título liberados na Loja")); } });
    if (L.length) fila(L, function () { if (ganhas.length) { var pr = -1, g2 = planProg(P); for (var q = 0; q < P.cont.length; q++) if (!g2.ps[q].ok) { pr = q; break; } planeta(main, P, pr >= 0 ? pr : null, ganhas, true); } else planeta(main, P, abre ? sel : null, null, segue); });
    else if (segue) avanca(main, P, prox, atual < 0, !!(anim && anim.length), joga);
  }
  function CEL() { return window.matchMedia("(max-width:860px),(orientation:landscape) and (max-height:540px)").matches; }
  // altura da tela de jogo no celular: do cabeçalho até a barra de baixo
  function altura(t) { function f() { if (!t.isConnected) return removeEventListener("resize", f); var nb = [].filter.call(document.querySelectorAll(".pt-bnav,.ax-rail"), function (x) { return x.offsetHeight; })[0], z = t.currentCSSZoom || 1, y = 0; if (z === 1) for (var e = t; e; e = e.offsetParent) y += e.offsetTop; else y = t.getBoundingClientRect().top + window.scrollY;  // offsetTop: a animação de entrada desloca o retângulo
    t.style.setProperty("--jp-h", Math.round((innerHeight - y - (nb ? innerHeight - nb.getBoundingClientRect().top : 0)) / z) + "px"); } f(); setTimeout(f, 60); setTimeout(f, 700); addEventListener("resize", f); }
  // ---------- 28/12 (V74): a história anda sozinha. Venceu a fase: fala de vitória, recompensa, o pino caminha no mapa e a próxima fase abre com o diálogo dela.
  function proxPlaneta(P) { var i = PLANETAS.indexOf(P), L = PLANETAS.slice(i + 1).concat(PLANETAS.slice(0, i)); return L.filter(function (Q) { var g = planProg(Q); return g.ok < g.n; })[0] || null; }
  function avanca(main, P, prox, fimPl, veio, joga) {
    var Q = fimPl ? proxPlaneta(P) : null, SEG = veio ? 5 : 3.5, tela = main.querySelector(".jp-tela"); if (fimPl && !Q) return;
    var t0 = Date.now(); (function espera() { if (!tela.isConnected) return; var ob = document.querySelector(".j-obt:not(.sai)"); if (ob && Date.now() - t0 > 3600) { t0 = Date.now(); ob.click(); }  // a recompensa aparece e sai sozinha
      if (document.querySelector(".j-obt,.cz:not(.sai),.pt-modal,.j-diaria")) return setTimeout(espera, 300);
      var av = document.createElement("div"); av.className = "jp-seg"; av.setAttribute("role", "status"); av.style.setProperty("--s", SEG + "s"); av.style.setProperty("--c", (Q || P).cor);
      av.innerHTML = '<button type="button" class="js-go"><i></i><span><small>' + (Q ? (Q.cap !== P.cap ? "Próximo capítulo" : "Próximo planeta") : "Próxima fase") + "</small><b>" + esc(Q ? Q.n : P.cont[prox].n) + '</b></span><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></button><button type="button" class="js-fica">Ficar no mapa</button>';
      tela.appendChild(av); tela.classList.add("tem-seg"); var tm = setTimeout(vai, SEG * 1000);
      function fecha() { clearTimeout(tm); av.remove(); tela.classList.remove("tem-seg"); }
      function vai() { if (!tela.isConnected) return; if (document.hidden) { tm = setTimeout(vai, 800); return; } fecha();
        if (!Q) return joga(prox);
        try { sessionStorage.setItem("pt_segue", "1"); } catch (e) {} location.hash = "#" + ((Q.cap || 1) !== (P.cap || 1) && !est()[capDe(Q).pk] ? capDe(Q).h : Q.id); }
      av.querySelector(".js-go").onclick = vai; av.querySelector(".js-fica").onclick = fecha;
      tela.addEventListener("pointerdown", function (e) { if (!av.contains(e.target)) fecha(); }, { once: true });
    })();
  }
  // ---------- 28/12 (V76): a história se joga inteira no mapa. Cada fase é um desafio curto (cinco lacres do Entropius) por cima do cenário:
  // conversa → desafio → conversa de vitória → o pino anda → próxima fase, sem trocar de página. Aulas e exercícios viram as estrelas extras.
  var BQ = null, DZ_VIU = {}, FALAS = {
    ab: ["Cinco lacres, três luzes. Leia com calma e escolha.", "São cinco lacres. Cada resposta certa abre um.", "Vamos abrir isto juntos. O primeiro lacre é seu."],
    ok: ["Isso! Um lacre a menos.", "Certo. O carimbo dele até desbotou.", "Boa conta. Vamos ao próximo.", "Confere. O lugar já está voltando.", "Certo de novo. Ele vai precisar de outro formulário.", "Perfeito. Pode seguir."],
    no: ["Ainda não. Veja o porquê e siga, que vem outra.", "Essa engana mesmo. A explicação está logo abaixo.", "Errar aqui ensina. Só o Entropius cobra multa.", "Quase. Compare com a conta comentada."],
    fim: ["Todos os lacres abertos! O lugar é nosso de novo.", "Aberto! Pode devolver o carimbo para o Entropius."], cai: ["As luzes acabaram, o lugar continua aqui. Respire e tente com perguntas novas."] };
  function sorte(L) { return L[Math.floor(Math.random() * L.length)]; }
  function mistura(L) { for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  function bancoQ() { return BQ ? Promise.resolve(BQ) : A.banco().then(function (b) { BQ = b; return b; }); }
  var REVE = { lembrete: ["abaco", "inercia"], rascunho: ["abaco", "inercia", "parabola"], ponteiro: ["inercia", "parabola"], gabinete: ["parabola", "limes"] };  // Capítulo 3: revisão do que a história já ensinou
  function perguntas(P, c, b) {
    var ms = c.c ? [c] : [], G = [];
    if (!ms.length) (REVE[P.id] || ["abaco"]).forEach(function (id) { PLANETAS.forEach(function (Q) { if (Q.id === id) Q.cont.forEach(function (x) { if (x.c) ms.push(x); }); }); });
    ms.forEach(function (x) { var m = A.C[x.c] && A.C[x.c].modulos[x.mi]; if (!m) return; for (var i = m.ini; i < m.ini + m.n; i++) { var k = A.ka(x.c, i), d = b[k]; if (d && d.q && d.q.length) G.push(mistura(d.q.map(function (q, j) { return { k: k + "-" + j, q: q, a: A.C[x.c].aulas[i - 1][0], c: x.c, i: i }; }))); } });
    if (c.c) { } else mistura(G);
    var L = []; for (var r = 0; G.some(function (g) { return g[r]; }); r++) G.forEach(function (g) { if (g[r]) L.push(g[r]); });  // uma de cada aula, na ordem da fase, depois a segunda rodada
    return L.filter(function (x) { return !DZ_VIU[x.k]; }).concat(L.filter(function (x) { return DZ_VIU[x.k]; }));
  }
  function guiaDe(c) { for (var k = 0; k < c.ab.length; k++) { var q = c.ab[k][0]; if (!LOCAIS[q] && ["nar", "ban", "pi", "ent", "bar"].indexOf(q) < 0) return q; } return "lyra"; }
  function arcade() { return window.PT_ARCADE_JOGA ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement("script"); s.src = R + "arcade.js?" + A.v; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  // rever uma aula a partir do desafio: abre no mesmo formato de cena, com a volta para o mapa
  function reve(P, ci, x) { var c = P.cont[ci], m = A.C[x.c].modulos.filter(function (y) { return x.i >= y.ini && x.i < y.ini + y.n; })[0], L = []; for (var k = m.ini; k < m.ini + m.n; k++) L.push(k);
    var o = { c: x.c, url: abs(R + "jornada/#" + P.id + "/" + (ci + 1)), fase: c.n, pl: P.n, cor: P.cor, k: ci + 1, n: P.cont.length, px: "", aulas: L, nec: null, ja: 1, prem: "", bg: abs(mapaSrc(P)), x: c.x, y: c.y };
    try { sessionStorage.setItem("pt_camp", JSON.stringify(o)); sessionStorage.setItem("pt_volta", JSON.stringify(o)); sessionStorage.setItem("pt_cena", "1"); } catch (e) {} }
  function rolaFim(cx, fb) { if (fb.offsetHeight + 20 < cx.clientHeight) cx.scrollTo({ top: cx.scrollHeight, behavior: "smooth" }); else cx.scrollTo({ top: fb.offsetTop - 12, behavior: "smooth" }); }
  function desafio(P, ci, aoSair) {
    var c = P.cont[ci], ja = prog(c).ok, guia = guiaDe(c), arc = !!c.j, N = arc ? 3 : 5, feitos = 0, luz = 3, fila_ = [], at = null, resp = false, cam = lugar(P, ci, "ab"), fechou = false, SX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var ov = document.createElement("div"); ov.className = "dsf" + (arc ? " dsf-arc" : ""); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Desafio: " + c.n); ov.style.setProperty("--c", P.cor);
    ov.innerHTML = '<div class="dsf-bg" aria-hidden="true"><img alt="" src="' + cam.src + '"></div>'
      + '<header class="dsf-topo"><button type="button" class="dsf-sai"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg><span>Mapa</span></button><p class="dsf-tit"><small>' + esc(P.n) + " · fase " + (ci + 1) + " de " + P.cont.length + "</small><b>" + esc(c.n) + '</b></p><p class="dsf-luz"></p></header>'
      + '<div class="dsf-lac"></div><div class="dsf-gu"><img class="dsf-fig" alt="" src="' + retrato(guia, "aponta") + '"><img class="dsf-rt" alt="" src="' + R + "personagens/" + (window.PT_ARTE ? "traco/" : "") + guia + '_r.webp"><p class="dsf-fala" aria-live="polite"><b style="color:' + (COR[guia] || "#6B46E5") + '">' + esc(nomeDe(guia)) + '</b><span></span></p></div>'
      + '<section class="dsf-cx" tabindex="-1"><p class="dsf-esp">Preparando o desafio…</p></section>';
    document.body.appendChild(ov); document.documentElement.classList.add("jn-on");
    var cx = ov.querySelector(".dsf-cx"), im = ov.querySelector(".dsf-bg img"), lac = ov.querySelector(".dsf-lac");
    function enq() { camera(im, cam, innerWidth > 900 ? "esq" : "voz"); } enq(); addEventListener("resize", enq);
    function fala(t, pose) { var f = ov.querySelector(".dsf-fala span"); f.textContent = t; f.parentNode.classList.remove("pop"); void f.offsetWidth; f.parentNode.classList.add("pop"); if (pose && !window.PT_ARTE) ov.querySelector(".dsf-fig").src = retrato(guia, pose); }
    function placar() {
      var h = ""; for (var i = 0; i < N; i++) h += '<i class="' + (i < feitos ? "ab" : i === feitos ? "at" : "") + '">' + (i < feitos ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : i + 1) + "</i>";
      lac.innerHTML = h; lac.setAttribute("aria-label", feitos + " de " + N + " lacres abertos"); ov.style.setProperty("--q", (feitos / N).toFixed(2));
      var l = ""; for (var j = 0; j < 3; j++) l += '<i class="' + (j < luz ? "on" : "") + '">✦</i>'; var pl = ov.querySelector(".dsf-luz"); pl.innerHTML = arc ? "" : l; if (!arc) pl.setAttribute("aria-label", luz + " de 3 luzes");
    }
    function sai(venceu) {
      if (fechou) return; fechou = true; removeEventListener("resize", enq); removeEventListener("popstate", volta); document.removeEventListener("keydown", tecla, true); if (window.PT_ARCADE_PARA) window.PT_ARCADE_PARA();
      ov.classList.add("sai"); setTimeout(function () { ov.remove(); }, 320); document.documentElement.classList.remove("jn-on"); if (history.state && history.state.dz) history.back(); setTimeout(function () { aoSair(!!venceu); }, 60);
    }
    function volta() { sai(false); }  // o botão voltar do celular fecha o desafio, não a história
    history.pushState({ dz: 1 }, ""); addEventListener("popstate", volta);
    ov.querySelector(".dsf-sai").onclick = function () { sai(false); };
    function tecla(e) { if (document.querySelector(".cz:not(.sai),.jq")) return; if (e.key === "Escape") { e.preventDefault(); return sai(false); } if (arc && !resp) return; var b;
      if (/^[1-5]$/.test(e.key) && !resp) b = cx.querySelectorAll("[data-r]")[+e.key - 1]; else if (e.key === "Enter" && resp && document.activeElement !== cx.querySelector("[data-px]")) b = cx.querySelector("[data-px]"); if (b) { e.preventDefault(); b.click(); } }
    document.addEventListener("keydown", tecla, true);
    function vence() {
      resp = true; if (!ja) marca("dz:" + P.id + ":" + ci); fala(sorte(FALAS.fim), "comemora"); ov.classList.add("venceu");
      cx.innerHTML = '<div class="dsf-fim"><span class="dsf-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h2>' + (ja ? "Desafio vencido de novo" : "Lacres abertos") + "</h2><p>" + (ja ? "Você treinou mais uma vez em " + esc(c.n) + "." : esc(c.n) + " voltou ao normal.") + '</p><button type="button" class="dsf-bt" data-px>' + (ja ? "Voltar ao mapa" : "Continuar a história") + SX + "</button></div>";
      var b = cx.querySelector("[data-px]"); b.onclick = function () { sai(true); }; b.focus({ preventScroll: true });
    }
    function cai() {
      resp = true; fala(FALAS.cai[0], "pensa"); var x = at;
      cx.innerHTML = '<div class="dsf-fim"><h2>As luzes acabaram</h2><p>Você abriu ' + feitos + " de " + N + " lacres, e eles continuam abertos. Siga com outras perguntas ou reveja a aula antes.</p>" + '<button type="button" class="dsf-bt" data-px>Acender as luzes' + SX + '</button><button type="button" class="dsf-lk" data-aula>Rever: ' + esc(x.a) + "</button></div>";
      cx.querySelector("[data-px]").onclick = function () { luz = 3; fila_ = perguntas(P, c, BQ); fala(sorte(FALAS.ab), "aponta"); proxima(); };
      cx.querySelector("[data-aula]").onclick = function () { reve(P, ci, x); quadro(A.aulaUrl(x.c, x.i), P, ci, function () {}); };
    }
    function proxima() {
      placar(); if (feitos >= N) return vence(); if (!arc && luz <= 0) return cai();
      if (arc) return jogaArc(); resp = false; at = fila_.shift(); if (!at) { fila_ = perguntas(P, c, BQ); at = fila_.shift(); } DZ_VIU[at.k] = 1;
      cx.innerHTML = '<p class="dsf-k">Lacre ' + (feitos + 1) + " de " + N + "<span> · " + esc(at.a) + '</span></p><h2 class="dsf-q">' + at.q.q + '</h2><div class="dsf-al">' + at.q.alts.map(function (t, i) { return '<button type="button" data-r="' + i + '"><i>' + "ABCDE".charAt(i) + "</i><span>" + t + "</span></button>"; }).join("") + '</div><div class="dsf-fb" aria-live="polite"></div>';
      cx.scrollTop = 0; cx.classList.remove("entra"); void cx.offsetWidth; cx.classList.add("entra"); A.mat(cx);
      cx.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () { if (!resp) responde(+b.getAttribute("data-r")); }; });
    }
    function responde(i) {
      resp = true; var ok = i === at.q.c, fb = cx.querySelector(".dsf-fb"); if (ok) feitos++; else { luz--; fila_ = fila_.filter(function (x) { return x.i !== at.i; }).slice(0, 2).concat(fila_.filter(function (x) { return x.i === at.i; }).slice(0, 1), fila_.slice(2)); var V = {}; fila_ = fila_.filter(function (x) { if (V[x.k]) return false; V[x.k] = 1; return true; }); }
      cx.querySelectorAll("[data-r]").forEach(function (b, k) { b.disabled = true; b.className = k === at.q.c ? "bom" : k === i ? "mau" : "fora"; });
      placar(); if (ok) { lac.classList.remove("bate"); void lac.offsetWidth; lac.classList.add("bate"); } fala(sorte(ok ? FALAS.ok : FALAS.no), ok ? "comemora" : "pensa");
      fb.className = "dsf-fb vis " + (ok ? "bom" : "mau"); fb.innerHTML = "<b>" + (ok ? "Certo" : "Resposta: " + "ABCDE".charAt(at.q.c)) + "</b><p>" + (at.q.com || "") + '</p><button type="button" class="dsf-bt" data-px>' + (feitos >= N ? "Abrir o lugar" : ok ? "Próximo lacre" : "Tentar outra") + SX + "</button>"; A.mat(fb);
      var b = fb.querySelector("[data-px]"); b.onclick = proxima; setTimeout(function () { if (b.isConnected) { b.focus({ preventScroll: true }); rolaFim(cx, fb); } }, 80);
    }
    // fases do Arcade: os próprios quebra-cabeças do jogo, dentro da cena. Três vencidos abrem o lugar; os outros dois ficam para as estrelas.
    var af = c.p * 5, tent = 0;
    function jogaArc() {
      resp = false; var f = af + tent % 5;
      cx.innerHTML = '<p class="dsf-k">Lacre ' + (feitos + 1) + " de " + N + "<span> · " + JOGO_N[c.j] + '</span></p><h2 class="dsf-q"></h2><div class="ax-palco dsf-ax"><div class="ax-box"></div></div><div class="dsf-fb"></div><button type="button" class="dsf-lk" data-tr>Trocar por outro quebra-cabeça</button>';
      cx.scrollTop = 0; var fb = cx.querySelector(".dsf-fb"), tr = cx.querySelector("[data-tr]"), feito = false;
      cx.querySelector(".dsf-q").textContent = window.PT_ARCADE_JOGA(cx.querySelector(".ax-box"), c.j, f, function (e) {
        if (!e || feito || fechou) return; feito = true; resp = true; feitos++; tent++; placar(); lac.classList.remove("bate"); void lac.offsetWidth; lac.classList.add("bate"); fala(sorte(FALAS.ok), "comemora"); tr.hidden = true;
        fb.className = "dsf-fb vis bom"; fb.innerHTML = "<b>" + "★★★".slice(0, e) + "☆☆☆".slice(0, 3 - e) + " Resolvido</b>" + '<button type="button" class="dsf-bt" data-px>' + (feitos >= N ? "Abrir o lugar" : "Próximo lacre") + SX + "</button>"; var b = fb.querySelector("[data-px]"); b.onclick = proxima; setTimeout(function () { if (b.isConnected) rolaFim(cx, fb); }, 80); });
      tr.onclick = function () { tent++; proxima(); };
    }
    placar(); fala(arc ? "Três quebra-cabeças e o lugar se abre. Mexa à vontade, errar não custa nada." : sorte(FALAS.ab), "aponta");
    (arc ? arcade() : bancoQ().then(function () { fila_ = perguntas(P, c, BQ); })).then(function () { if (!fechou) proxima(); }, function () { cx.innerHTML = '<div class="dsf-fim"><h2>Sem conexão</h2><p>Não deu para carregar o desafio agora.</p><button type="button" class="dsf-bt" data-px>Voltar ao mapa</button></div>'; cx.querySelector("[data-px]").onclick = function () { sai(false); }; });
  }
  // aula, Arcade completo e revisão abertos por cima do mapa, num quadro. Ao fechar, a história continua de onde estava.
  function quadro(href, P, ci, fim) {
    if (document.querySelector(".jq")) return; var q = document.createElement("div"); q.className = "jq"; q.style.setProperty("--c", P.cor);
    q.innerHTML = '<p class="jq-esp"><b>' + esc(P.cont[ci].n) + '</b>Abrindo…</p><button type="button" class="jq-x">Voltar ao mapa</button><iframe title="' + esc(P.cont[ci].n) + '"></iframe>';
    var fr = q.querySelector("iframe"), ok = false; document.body.appendChild(q); document.documentElement.classList.add("jn-on");
    function volta() { fecha(); }
    function fecha() { if (ok) return; ok = true; removeEventListener("popstate", volta); window.PT_QUADRO_FIM = null; var sg = false; try { sg = sessionStorage.getItem("pt_segue") === "1"; sessionStorage.removeItem("pt_segue"); sessionStorage.removeItem("pt_cena"); sessionStorage.removeItem("pt_volta"); } catch (e) {}
      q.classList.add("sai"); setTimeout(function () { q.remove(); }, 300); if (!document.querySelector(".dsf:not(.sai)")) document.documentElement.classList.remove("jn-on");
      (A.recarrega ? A.recarrega() : Promise.resolve()).then(function () { fim(sg); }, function () { fim(sg); }); }
    window.PT_QUADRO_FIM = fecha; q.querySelector(".jq-x").onclick = fecha;
    fr.onload = function () { q.classList.add("on"); try { q.classList.toggle("solto", !fr.contentDocument.body.classList.contains("cena")); } catch (e) {} }; fr.src = href;
  }
  // assistir à história: as cenas já liberadas do planeta, uma atrás da outra
  function assiste(P, g) {
    var L = [{ f: P.intro, bg: lugar(P, null, "in"), t: P.n }], o = est();
    P.cont.forEach(function (c, i) { if (g.ps[i].ok || o["ab:" + P.id + ":" + i]) L.push({ f: c.ab, bg: lugar(P, i, "ab"), t: c.n }); if (g.ps[i].ok) L.push({ f: c.fe, bg: lugar(P, i, "fe"), t: c.n }); });
    if (g.ok === g.n) L.push({ f: P.fim, bg: lugar(P, null, "fim"), t: P.cr }); fila(L, null, true);
  }
  function estrelas(n) { return '<span class="jp-es" aria-label="' + n + ' de 3 estrelas">' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= n ? "on" : "") + '">★</i>'; }).join("") + "</span>"; }
  function painelAula(P, ci, c, p, o, lib, jogo) {
    var CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', px = p.px, falta = p.falta;
    var dica = !lib ? "" : p.la < p.na ? "Faltam " + (p.na - p.la) + (p.na - p.la === 1 ? " aula" : " aulas") + " para ler" + (falta ? " e " + falta + (falta === 1 ? " exercício" : " exercícios") : "") + " para vencer a fase."
      : falta ? "Aulas lidas. Faltam " + falta + (falta === 1 ? " exercício" : " exercícios") + " para vencer a fase."
      : p.st === 3 ? "Fase completa, com as três estrelas." : "Fase vencida. Faça " + (p.st === 1 ? "todos os fáceis e médios" + (p.e2 ? " e " + p.e2 + " difíceis" : "") + " para a segunda estrela." : "todos os exercícios para a terceira estrela.");
    function url(x, q) { return A.aulaUrl(c.c, x) + (q === "exr" ? "#exercicios" : ""); }
    return '<div class="jp-mt"><div><span>Aulas lidas</span><b>' + p.la + "/" + p.na + '</b><i class="jp-bar"><i style="width:' + (p.na ? p.la / p.na * 100 : 0) + '%"></i></i></div><div><span>Exercícios pedidos</span><b>' + (p.min - p.falta) + "/" + p.min + '</b><i class="jp-bar"><i style="width:' + (p.min ? (p.min - p.falta) / p.min * 100 : 100) + '%"></i></i></div></div>'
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
      o.objs.push({ t: "Vencer os desafios " + (c.p * 5 + 1) + " a " + (c.p * 5 + 5) + " de " + JOGO_N[c.j], a: p.la, b: 5 }); o.nota = "Cada quebra-cabeça vale até 3 estrelas. Você tem " + p.fe + " de 15 nesta fase.";
      o.ac = { href: u(prox), k: p.ok ? "Fase vencida · jogar de novo" : "Próximo passo · desafio " + (prox + 1), t: "Jogar " + JOGO_N[c.j], at: "data-arc" };
      o.lt = "Desafios desta fase (5)"; o.lista = p.niv.map(function (x) { return '<li class="' + (x.s ? "jp-fez" : "") + '"><a data-arc href="' + u(x.f) + '"><span class="jp-ck">' + (x.s ? CK : x.f + 1) + '</span><span class="jp-at">Desafio ' + (x.f + 1) + (x.f % 5 === 4 ? " · chefe" : "") + "</span><small>" + (x.s ? "★★★".slice(0, x.s) + "☆☆☆".slice(0, 3 - x.s) : "a vencer") + "</small></a></li>"; }).join("");
    } else { var px = p.px, ur = function (x, q) { return A.aulaUrl(c.c, x) + (q === "exr" ? "#exercicios" : ""); };
      o.objs.push({ t: "Ler as " + p.na + " aulas", a: p.la, b: p.na }); if (p.ne) for (var l = 0; l < 3; l++) if (p.nec[l]) o.objs.push({ t: (p.nec[l] === p.tt[l] ? "Fazer os " + p.nec[l] : "Fazer " + p.nec[l] + " dos " + p.tt[l]) + " exercícios " + NVN[l], a: Math.min(p.fz[l], p.nec[l]), b: p.nec[l] });
      o.nota = !p.ne ? "" : p.st === 3 ? "Três estrelas: todos os " + p.ne + " exercícios feitos." : p.st ? estrelas(p.st) + " Próxima estrela: " + (p.st === 1 ? "todos os fáceis e médios" + (p.e2 ? " e " + p.e2 + " difíceis" : "") : "todos os " + p.ne + " exercícios") + ". Você fez " + p.fe + "." : "Travou no desafio? As aulas ensinam tudo o que ele cobra. Quem completa o estudo ganha a segunda e a terceira estrelas.";
      if (px) o.ac = { href: ur(px.i, px.q), k: (p.ok ? "Fase vencida · buscar mais estrelas" : "Próximo passo") + " · " + (px.q === "ler" ? "ler a aula" : "fazer os exercícios" + (px.nv != null ? " " + NVN[px.nv] : "")), t: px.t, at: "data-au" };
      o.lt = "Aulas desta fase (" + p.na + ")"; o.lista = p.aulas.map(function (x, k) { var ok = x.lida && x.f === x.n, at = px && px.i === x.i;
        return '<li class="' + (ok ? "jp-fez" : "") + (at ? " jp-vez" : "") + '"><a data-au href="' + ur(x.i, x.lida && x.f < x.n ? "exr" : "") + '"><span class="jp-ck">' + (ok ? CK : k + 1) + '</span><span class="jp-at">' + esc(x.t) + (at ? "<em>" + (px.q === "ler" ? "Comece por aqui" : "Continue os exercícios") + "</em>" : "") + '</span><span class="jp-st"><i class="' + (x.lida ? "ok" : "") + '">' + (x.lida ? "Lida" : "Ler") + "</i>" + (x.n ? '<i class="' + (x.f === x.n ? "ok" : x.f ? "mei" : "") + '">' + x.f + "/" + x.n + ' exerc.<u style="width:' + (x.f / x.n * 100).toFixed(0) + '%"></u></i>' : "") + "</span></a></li>"; }).join("");
    }
    return o;
  }
  function painel(main, P, ci, g, aberto) {
    var c = P.cont[ci], p = g.ps[ci], el = main.querySelector(".jp-pain"), o = est(), CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', seta = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
    var guia = "lyra", jogo = null; for (var gq = 0; gq < c.ab.length; gq++) { var gk = c.ab[gq][0]; if (!LOCAIS[gk] && ["nar", "ban", "pi", "ent", "bar"].indexOf(gk) < 0) { guia = gk; break; } } if (!p.arc && !p.met) for (var a = 0; a < ARC.length; a++) if (ARC[a][1].test(p.t || "")) { jogo = ARC[a][0]; break; }
    var nxf = P.cont[ci + 1], nxp = nxf ? null : proxPlaneta(P), prx = nxf ? nxf.n : nxp ? nxp.n : "";
    var lib = aberto(ci), m = missao(P, ci, c, p), premio = "40 fótons e 20 de luz" + (ci + 1 === Math.ceil(g.n / 2) ? " + baú do meio do caminho" : ci + 1 === g.n ? " + " + esc(P.cr) : "");
    el.className = "jp-pain on" + (c.x > 56 ? " esq" : "");
    el.innerHTML = '<button class="jp-x" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="jp-ct jp-mis">'
      + '<div class="jp-top"><img class="jp-gu" alt="" src="' + retrato(guia, "fala") + '"><div><p class="jg-k">Fase ' + (ci + 1) + " de " + P.cont.length + "</p><h2>" + esc(c.n) + '</h2><p class="jp-di">' + esc((p.t || "").split(" · ")[0]) + "</p></div></div>"
      + (p.ok ? '<p class="jm-sel ok">' + CK + "Fase vencida</p>" : lib ? "" : '<p class="jm-sel fe"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Bloqueada: vença antes <b>' + esc(P.cont[ci - 1].n) + "</b></p>")
      + (lib ? '<a class="jm-ac" href="#' + P.id + "/" + (ci + 1) + '" data-dz><span><small>' + (p.arc ? "3 quebra-cabeças" : "5 lacres") + " · joga aqui no mapa</small><b>" + (p.ok ? "Jogar de novo" : "Jogar a fase") + "</b></span>" + seta + "</a>" : "")
      + '<p class="jm-k">' + (p.arc || p.met ? "Para ir além" : "Estudo da fase · vale estrelas") + '</p><ol class="jm-o">' + m.objs.map(function (x, k) { var ok = x.a >= x.b; return '<li class="' + (ok ? "ok" : "") + '"><span class="jm-n">' + (ok ? CK : k + 1) + '</span><span class="jm-t">' + x.t + "</span><b>" + x.a + "/" + x.b + '</b><i class="jp-bar"><i style="width:' + (x.b ? Math.min(100, x.a / x.b * 100) : 100).toFixed(0) + '%"></i></i></li>'; }).join("") + "</ol>"
      + (m.nota ? '<p class="jm-nt">' + m.nota + "</p>" : "")
      + (m.ac ? '<a class="jm-es" ' + (m.ac.at || "") + ' href="' + m.ac.href + '"><span><small>' + m.ac.k + "</small><b>" + esc(m.ac.t) + "</b></span>" + seta + "</a>" : "")
      + '<p class="jm-rc"><i></i>' + (p.ok ? "Você recebeu " : "Ao vencer você ganha ") + premio + "</p>"
      + (m.lista ? '<details class="jm-d" open><summary>' + m.lt + seta + '</summary><ol class="jp-au">' + m.lista + "</ol></details>" : "")
      + '<p class="jm-ls"><button type="button" data-ab>' + (o["ab:" + P.id + ":" + ci] ? "Rever a cena da fase" : "Ver a cena da fase") + "</button>" + '<button type="button" data-ass>Assistir à história até aqui</button>' + (jogo ? '<a href="' + R + "arcade/#" + jogo + '">Treinar no Arcade: ' + JOGO_N[jogo] + "</a>" : "") + "</p></div>";
    el.querySelector(".jp-x").onclick = function () { if (CEL()) { el.className = "jp-pain oculto"; return; } el.className = "jp-pain"; el.innerHTML = ""; main.querySelectorAll(".jp-no.sel").forEach(function (x) { x.classList.remove("sel"); }); };
    var ac1 = el.querySelector(".jm-ac"); if (ac1) ac1.addEventListener("click", function (e) {  // V74: na primeira vez, a conversa da fase abre antes da atividade
      e.preventDefault(); if (est()["ab:" + P.id + ":" + ci] || p.ok) return; e.stopImmediatePropagation(); cena(c.ab, lugar(P, ci, "ab"), c.n, function () { marca("ab:" + P.id + ":" + ci); ac1.click(); }); }, true);
    if (ac1) ac1.addEventListener("click", function (e) { e.preventDefault(); try { localStorage.setItem("pt_jor_ult", P.id + "/" + (ci + 1)); } catch (x) {} desafio(P, ci, function (v) { planeta(main, P, v ? null : ci, null, v); guardaProx(); }); });
    el.querySelectorAll("[data-au]").forEach(function (x) { x.onclick = function () { try { sessionStorage.setItem("pt_camp", JSON.stringify({ c: c.c, pl: P.n, fase: c.n, k: ci + 1, n: P.cont.length, px: prx, cor: P.cor, url: abs(R + "jornada/#" + P.id + "/" + (ci + 1)), aulas: p.aulas.map(function (y) { return y.i; }), nec: p.nec || null, ja: p.ok ? 1 : 0, prem: premio, bg: abs(mapaSrc(P)), x: c.x, y: c.y })); } catch (e) {} }; });
    el.querySelectorAll("[data-arc]").forEach(function (x) { x.onclick = function () { abreJogo(c.j); }; });
    // V57: quem sai da fase para jogar, revisar ou fazer simulado ganha um atalho de volta
    el.querySelectorAll(".jm-es,.jm-d a,.jm-ls a").forEach(function (x) { x.addEventListener("click", function (event) { try { localStorage.setItem("pt_jor_ult", P.id + "/" + (ci + 1)); if (x.closest(".jm-ls")) sessionStorage.removeItem("pt_cena"); else sessionStorage.setItem("pt_cena", "1"); sessionStorage.setItem("pt_volta", JSON.stringify({ url: abs(R + "jornada/#" + P.id + "/" + (ci + 1)), fase: c.n, pl: P.n, cor: P.cor, met: c.m || "", v: c.v || 0, j: c.j || "", p: c.p || 0, k: ci + 1, n: P.cont.length, px: prx, ja: p.ok ? 1 : 0, prem: premio, bg: abs(mapaSrc(P)), x: c.x, y: c.y })); } catch (e) {} if (event && (event.metaKey || event.ctrlKey)) return; event.preventDefault(); quadro(x.href, P, ci, function (sg) { planeta(main, P, sg ? null : ci, null, sg); }); }); });
    el.querySelector("[data-ass]").onclick = function () { assiste(P, planProg(P)); };
    el.querySelector("[data-ab]").onclick = function () { cena(c.ab, lugar(P, ci, p.ok ? "fe" : "ab"), c.n, function () { marca("ab:" + P.id + ":" + ci); painel(main, P, ci, planProg(P), aberto); }); };
  }
  // 24/12: "continuar de onde parou": a última fase aberta que ainda não foi vencida; senão, a próxima do mesmo planeta; senão, a primeira que falta na história
  function retoma() {
    var u = []; try { u = (localStorage.getItem("pt_jor_ult") || "").split("/"); } catch (e) {}
    var U = PLANETAS.filter(function (P) { return P.id === u[0]; })[0], L = PLANETAS.slice(), r = null;
    if (U && u[1]) { var cu = U.cont[+u[1] - 1]; if (cu && !prog(cu).ok) return { P: U, i: +u[1] - 1 }; L = [U].concat(plsDe(U.cap || 1), L); }
    L.some(function (P) { return P.cont.some(function (c, i) { if (prog(c).ok) return false; r = { P: P, i: i }; return true; }); });
    return r;
  }
  function guardaProx() { try { var r = retoma(), P = r ? r.P : PLANETAS[0], ok = 0, n = 0; plsDe(P.cap || 1).forEach(function (q) { var g = planProg(q); ok += g.ok; n += g.n; }); localStorage.setItem("pt_jor_prox", JSON.stringify({ t: r ? P.n + " · " + P.cont[r.i].n : "Rever os planetas", cap: P.cap || 1, h: "", ok: ok, tot: n, id: P.id, pl: P.n, cor: P.cor, f: r ? P.cont[r.i].n : "", i: r ? r.i : 0, n: P.cont.length, x: r ? P.cont[r.i].x : 50, y: r ? P.cont[r.i].y : 50, v: r ? P.cont.map(function (c) { return prog(c).ok ? 1 : 0; }) : [] })); } catch (e) {} }
  function rota(main, ini) {
    guardaProx();
    if (ini && !location.hash && est().prologo) { var rt = retoma(); if (rt) { history.replaceState(null, "", "#" + rt.P.id + "/" + (rt.i + 1)); } }
    var h = location.hash.replace(/^#/, "").split("/"), P = null;
    for (var i = 0; i < PLANETAS.length; i++) if (PLANETAS[i].id === h[0]) P = PLANETAS[i];
    window.scrollTo(0, 0);
    var sg = false; try { sg = sessionStorage.getItem("pt_segue") === "1"; sessionStorage.removeItem("pt_segue"); } catch (e) {}
    if (P) planeta(main, P, h[1] && !sg ? +h[1] - 1 : null, null, sg); else galaxia(main, h[0] === "c3" ? 3 : h[0] === "c2" ? 2 : 1, sg);
  }
  window.PT_JORNADA = function (main, raiz, api) {
    R = raiz; A = api; IMG = R + "personagens/jornada/";
    try { sessionStorage.removeItem("pt_cena"); } catch (e) {}
    setTimeout(function () { bancoQ().catch(function () {}); }, 2500);
    rota(main, true); window.addEventListener("hashchange", function () { rota(main); });
  };
  window.PT_JORNADA_TESTE = { desafio: function (P, i, f) { return desafio(P, i, f || function () {}); }, PLANETAS: PLANETAS, PROLOGO: PROLOGO, prog: function (ct) { return prog(ct); }, lugar: function (P, i, t) { return lugar(P, i, t); }, cena: function (f, bg, t, fim) { return cena(f, bg || IMG + "ponte.webp", t, fim); } };
})();
