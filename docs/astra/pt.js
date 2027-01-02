/* Estrela Negra · Astra Academy · VERSÃO DE TESTE (04/12/2026)
   Acesso: só com a conta Google (Firebase Auth). Entrou, acessa tudo; não há compra.
   Coleções: progresso_teste/{uid} (privada: aulas concluídas e dias), alunos_teste/{uid} (pública: nome, foto, luz → ranking).
   Páginas (data-pg): inicio, disciplinas, disciplina, aula, bibliografia, conquistas. Os cursos chegam em window.PT_CURSOS (novas_i.py). */
(function () {
  var B = document.body, PG = B.getAttribute("data-pg"), R = B.getAttribute("data-raiz");
  var LOGO = window.PT_LOGO || { h: "", v: "", s: "" };  // 17/12: logo oficial da Astra (SVG embutido, cor herdada)
  var C = window.PT_CURSOS, ORD = Object.keys(C), LUZ_AULA = 40, LUZ_MAG = 200;
  var main = document.getElementById("pt"), barra = document.getElementById("pt-barra"), lado = document.getElementById("pt-lado"), trilhaEl = document.getElementById("pt-trilha");
  var auth, db, eu = null, ST = null;
  var DB_OK, DB_P = new Promise(function (r) { DB_OK = r; });
  var SNAPK = "pt_snap", SNAP = null, SNAP_J = null, SNAP_FALHOU = false, VIVO = false, FILA = null;  // V45: retrato da última sessão
  try { SNAP = JSON.parse(localStorage.getItem(SNAPK) || "null"); } catch (e) {}
  var SNAP_ON = !!(SNAP && SNAP.v === 1 && SNAP.uid && SNAP.st && !window.PT_DEMO_SEM_CACHE && ["admin", "acesso"].indexOf(B ? B.getAttribute("data-pg") : "") < 0);
  // 31/12 (V101): vídeo explicativo próprio da aula (arquivo em /astra/video/). chave "curso/aula": [arquivo, versão, legenda]
  var AULA_VID = {/*AULA_VID*/ "matematica/1": ["aula-mat-1", "6c5337", "Vídeo da aula: união e interseção de conjuntos"], "matematica/2": ["aula-mat-2", "b05271", "Vídeo da aula: o que é uma função"], "matematica/3": ["aula-mat-3", "54de37", "Vídeo da aula: composição e função inversa"], "matematica/4": ["aula-mat-4", "1d1430", "Vídeo da aula: raízes e grau de um polinômio"], "matematica/5": ["aula-mat-5", "cb7d67", "Vídeo da aula: exponencial e logaritmo"], "matematica/6": ["aula-mat-6", "5917bc", "Vídeo da aula: seno e cosseno no círculo unitário"], "matematica/7": ["aula-mat-7", "d6d5fb", "Vídeo da aula: distância entre dois pontos"], "matematica/8": ["aula-mat-8", "eb8190", "Vídeo da aula: o número i e o giro de 90 graus"], "matematica/9": ["aula-mat-9", "e685d1", "Vídeo da aula: a soma dos ângulos do triângulo"], "matematica/10": ["aula-mat-10", "4d6138", "Vídeo da aula: semelhança e a altura pela sombra"], "matematica/11": ["aula-mat-11", "4a18b6", "Vídeo da aula: por que a área do círculo é π r²"], "matematica/12": ["aula-mat-12", "db9162", "Vídeo da aula: volume é área da base vezes altura"], "matematica/13": ["aula-mat-13", "3bb789", "Vídeo da aula: o cone é um terço do cilindro"], "matematica/14": ["aula-mat-14", "bfc66d", "Vídeo da aula: o volume da esfera"], "matematica/15": ["aula-mat-15", "204a05", "Vídeo da aula: o coeficiente angular da reta"], "matematica/16": ["aula-mat-16", "b6288e", "Vídeo da aula: a elipse e seus dois focos"], "matematica/17": ["aula-mat-17", "c449b3", "Vídeo da aula: a relação de Euler"], "matematica/18": ["aula-mat-18", "7092bb", "Vídeo da aula: o tronco de cone"], "matematica/19": ["aula-mat-19", "8ed2b0", "Vídeo da aula: ângulo inscrito e ângulo central"], "matematica/20": ["aula-mat-20", "df2e3b", "Vídeo da aula: a soma da progressão aritmética"], "matematica/21": ["aula-mat-21", "6760b5", "Vídeo da aula: o princípio da contagem"], "matematica/22": ["aula-mat-22", "bba4e3", "Vídeo da aula: arranjo e combinação"], "matematica/23": ["aula-mat-23", "db7574", "Vídeo da aula: probabilidade é contar casos"], "matematica/24": ["aula-mat-24", "ab735a", "Vídeo da aula: média, mediana e moda"], "matematica/25": ["aula-mat-25", "ee7dfc", "Vídeo da aula: juros compostos"], "matematica/26": ["aula-mat-26", "6fee2f", "Vídeo da aula: indução matemática"], "matematica/27": ["aula-mat-27", "1f6745", "Vídeo da aula: probabilidade condicional"], "matematica/28": ["aula-mat-28", "693c6f", "Vídeo da aula: como ler um gráfico"], "matematica/29": ["aula-mat-29", "23a394", "Vídeo da aula: o que é limite"], "matematica/30": ["aula-mat-30", "2a82e0", "Vídeo da aula: o que é derivada"], "matematica/31": ["aula-mat-31", "56a8e7", "Vídeo da aula: máximos e mínimos com a derivada"], "matematica/32": ["aula-mat-32", "5cd6d3", "Vídeo da aula: o que é uma assíntota"], "matematica/33": ["aula-mat-33", "773310", "Vídeo da aula: a integral como área"], "matematica/34": ["aula-mat-34", "8fc6b9", "Vídeo da aula: integrar e trocar a variável"], "matematica/35": ["aula-mat-35", "8cfddf", "Vídeo da aula: volume de um sólido de revolução"], "matematica/36": ["aula-mat-36", "ec00a5", "Vídeo da aula: integrais impróprias"], "matematica/37": ["aula-mat-37", "4b6157", "Vídeo da aula: quando uma soma infinita tem resultado"], "matematica/38": ["aula-mat-38", "be3815", "Vídeo da aula: coordenadas polares"], "matematica/39": ["aula-mat-39", "8cb7ad", "Vídeo da aula: derivada parcial"], "matematica/40": ["aula-mat-40", "69cd0a", "Vídeo da aula: o gradiente"], "matematica/41": ["aula-mat-41", "b0b012", "Vídeo da aula: integral dupla"], "matematica/42": ["aula-mat-42", "18a3df", "Vídeo da aula: jacobiano"], "matematica/43": ["aula-mat-43", "2117a7", "Vídeo da aula: integral de linha"], "matematica/44": ["aula-mat-44", "97952f", "Vídeo da aula: teorema de Green"], "matematica/45": ["aula-mat-45", "b94bb8", "Vídeo da aula: sistemas lineares"], "matematica/46": ["aula-mat-46", "7a49ce", "Vídeo da aula: produto escalar"], "matematica/47": ["aula-mat-47", "c52eb0", "Vídeo da aula: base"], "matematica/48": ["aula-mat-48", "72c2dd", "Vídeo da aula: transformação linear"], "matematica/49": ["aula-mat-49", "07c7bd", "Vídeo da aula: mínimos quadrados"], "matematica/50": ["aula-mat-50", "78fed3", "Vídeo da aula: determinante"], "matematica/51": ["aula-mat-51", "0d23ca", "Vídeo da aula: plano de fase"], "matematica/52": ["aula-mat-52", "b1e9cf", "Vídeo da aula: transformada de Laplace"], "matematica/53": ["aula-mat-53", "0623c2", "Vídeo da aula: média e mediana"], "matematica/54": ["aula-mat-54", "c3085c", "Vídeo da aula: probabilidade condicional"], "matematica/55": ["aula-mat-55", "0b02b8", "Vídeo da aula: distribuição binomial"], "matematica/56": ["aula-mat-56", "c99765", "Vídeo da aula: variável contínua"], "matematica/57": ["aula-mat-57", "88eb82", "Vídeo da aula: erro padrão da média"], "matematica/58": ["aula-mat-58", "40a3a0", "Vídeo da aula: intervalo de confiança"], "matematica/59": ["aula-mat-59", "fa4387", "Vídeo da aula: teste de hipótese"], "matematica/60": ["aula-mat-60", "57c272", "Vídeo da aula: regressão e R²"], "matematica/61": ["aula-mat-61", "70d099", "Vídeo da aula: erros numéricos"], "matematica/62": ["aula-mat-62", "26e3f8", "Vídeo da aula: zeros de funções"], "matematica/63": ["aula-mat-63", "75ccae", "Vídeo da aula: eliminação de Gauss"], "matematica/64": ["aula-mat-64", "21c7ac", "Vídeo da aula: métodos iterativos"], "matematica/65": ["aula-mat-65", "adb920", "Vídeo da aula: interpolação"], "matematica/66": ["aula-mat-66", "c6ad40", "Vídeo da aula: linearizar com logaritmo"], "matematica/67": ["aula-mat-67", "7b241c", "Vídeo da aula: integração numérica"], "matematica/68": ["aula-mat-68", "5cdf1a", "Vídeo da aula: método de Euler"], "matematica/69": ["aula-mat-69", "e1a485", "Vídeo da aula: coordenadas esféricas e cilíndricas"], "matematica/70": ["aula-mat-70", "f5ec0b", "Vídeo da aula: delta de Dirac"], "matematica/71": ["aula-mat-71", "1eadcb", "Vídeo da aula: série de Fourier"], "matematica/72": ["aula-mat-72", "1747d3", "Vídeo da aula: modos de uma corda"], "matematica/73": ["aula-mat-73", "ef2015", "Vídeo da aula: modos do tambor e funções de Bessel"], "matematica/74": ["aula-mat-74", "11618b", "Vídeo da aula: cálculo variacional"], "matematica/75": ["aula-mat-75", "75f8ab", "Vídeo da aula: números complexos"], "matematica/76": ["aula-mat-76", "f10f9f", "Vídeo da aula: transformada de Fourier"], "matematica/77": ["aula-mat-77", "112b31", "Vídeo da aula: distância entre dois pontos"], "matematica/78": ["aula-mat-78", "8317c5", "Vídeo da aula: elipse"], "matematica/79": ["aula-mat-79", "8379bc", "Vídeo da aula: indução"], "matematica/80": ["aula-mat-80", "1e1ced", "Vídeo da aula: teorema de Bayes"], "matematica/101": ["aula-mat-101", "4f3d13", "Vídeo da aula: valor posicional"], "matematica/102": ["aula-mat-102", "0f4a07", "Vídeo da aula: o vai um"], "matematica/103": ["aula-mat-103", "35df0a", "Vídeo da aula: propriedade distributiva"], "matematica/104": ["aula-mat-104", "79ab16", "Vídeo da aula: divisão por zero"], "matematica/105": ["aula-mat-105", "81c3de", "Vídeo da aula: ordem das operações"], "matematica/106": ["aula-mat-106", "af6874", "Vídeo da aula: potência e raiz"], "matematica/107": ["aula-mat-107", "a80e7b", "Vídeo da aula: múltiplos e divisores"], "matematica/108": ["aula-mat-108", "c23437", "Vídeo da aula: divisibilidade por 3"], "matematica/109": ["aula-mat-109", "7807d1", "Vídeo da aula: números primos"], "matematica/110": ["aula-mat-110", "66a08c", "Vídeo da aula: MMC e MDC"], "matematica/111": ["aula-mat-111", "ee0ff5", "Vídeo da aula: problemas de MMC e MDC"], "matematica/112": ["aula-mat-112", "29a286", "Vídeo da aula: fração"], "matematica/113": ["aula-mat-113", "2dbaa8", "Vídeo da aula: frações equivalentes"], "matematica/114": ["aula-mat-114", "390903", "Vídeo da aula: soma de frações"], "matematica/115": ["aula-mat-115", "acff24", "Vídeo da aula: multiplicar e dividir frações"], "matematica/116": ["aula-mat-116", "2db1dd", "Vídeo da aula: decimais"], "matematica/117": ["aula-mat-117", "fd0176", "Vídeo da aula: porcentagem"], "matematica/118": ["aula-mat-118", "dec2ce", "Vídeo da aula: números inteiros"], "matematica/119": ["aula-mat-119", "084a62", "Vídeo da aula: regra de sinais"], "matematica/120": ["aula-mat-120", "00b0de", "Vídeo da aula: números racionais"], "matematica/121": ["aula-mat-121", "9b1281", "Vídeo da aula: razão e proporção"], "matematica/122": ["aula-mat-122", "e2030e", "Vídeo da aula: grandezas diretas e inversas"], "matematica/123": ["aula-mat-123", "fc1ed8", "Vídeo da aula: aumento e desconto em porcentagem"], "matematica/124": ["aula-mat-124", "37873b", "Vídeo da aula: termos semelhantes"], "matematica/125": ["aula-mat-125", "f70d9f", "Vídeo da aula: equação do 1º grau"], "matematica/126": ["aula-mat-126", "7c3afa", "Vídeo da aula: problemas com equação"], "matematica/127": ["aula-mat-127", "4feb09", "Vídeo da aula: inequações"], "matematica/128": ["aula-mat-128", "9f3da6", "Vídeo da aula: sistema de equações"], "matematica/129": ["aula-mat-129", "aac4f2", "Vídeo da aula: quadrado da soma"], "matematica/130": ["aula-mat-130", "04d4cf", "Vídeo da aula: ângulos"], "matematica/131": ["aula-mat-131", "4d9e7c", "Vídeo da aula: triângulos e quadriláteros"], "matematica/132": ["aula-mat-132", "8c0661", "Vídeo da aula: área do retângulo e do triângulo"], "matematica/133": ["aula-mat-133", "314640", "Vídeo da aula: circunferência e círculo"], "matematica/134": ["aula-mat-134", "6dca7f", "Vídeo da aula: volume e capacidade"], "matematica/135": ["aula-mat-135", "f5bfc2", "Vídeo da aula: teorema de Pitágoras"], "matematica/136": ["aula-mat-136", "d069ba", "Vídeo da aula: expoente negativo"], "matematica/137": ["aula-mat-137", "a33933", "Vídeo da aula: radicais"], "matematica/138": ["aula-mat-138", "8eba7e", "Vídeo da aula: equação do 2º grau"], "matematica/139": ["aula-mat-139", "ed44d0", "Vídeo da aula: soma e produto das raízes"], "matematica/140": ["aula-mat-140", "0bcc7d", "Vídeo da aula: problemas do 2º grau"], "matematica/141": ["aula-mat-141", "011489", "Vídeo da aula: noção de função"], "matematica/142": ["aula-mat-142", "6fc855", "Vídeo da aula: domínio e imagem"], "matematica/143": ["aula-mat-143", "404b3f", "Vídeo da aula: gráficos de funções"], "matematica/144": ["aula-mat-144", "c84663", "Vídeo da aula: função afim"], "matematica/145": ["aula-mat-145", "aa8fc6", "Vídeo da aula: o vértice da parábola"], "matematica/146": ["aula-mat-146", "9a6066", "Vídeo da aula: função modular"], "matematica/147": ["aula-mat-147", "a6fbec", "Vídeo da aula: função composta e inversa"], "matematica/148": ["aula-mat-148", "156232", "Vídeo da aula: equação exponencial"], "matematica/149": ["aula-mat-149", "8bf6f7", "Vídeo da aula: função exponencial"], "matematica/150": ["aula-mat-150", "a9b9f4", "Vídeo da aula: logaritmo"], "matematica/151": ["aula-mat-151", "161981", "Vídeo da aula: equação logarítmica"], "matematica/152": ["aula-mat-152", "f8adb9", "Vídeo da aula: função logarítmica"], "matematica/153": ["aula-mat-153", "2285c7", "Vídeo da aula: juros compostos"], "matematica/154": ["aula-mat-154", "017515", "Vídeo da aula: seno, cosseno e tangente"], "matematica/155": ["aula-mat-155", "304750", "Vídeo da aula: lei dos cossenos"], "matematica/156": ["aula-mat-156", "d83bc2", "Vídeo da aula: radianos"], "matematica/157": ["aula-mat-157", "5dc89b", "Vídeo da aula: função seno"], "matematica/158": ["aula-mat-158", "3b0527", "Vídeo da aula: relação fundamental da trigonometria"], "matematica/159": ["aula-mat-159", "c17058", "Vídeo da aula: equação trigonométrica"], "matematica/160": ["aula-mat-160", "d6f30e", "Vídeo da aula: matrizes"], "matematica/161": ["aula-mat-161", "7898c1", "Vídeo da aula: multiplicação de matrizes"], "matematica/162": ["aula-mat-162", "3225d8", "Vídeo da aula: determinante"], "matematica/163": ["aula-mat-163", "119770", "Vídeo da aula: sistemas lineares"], "matematica/164": ["aula-mat-164", "3e46d8", "Vídeo da aula: discussão de sistemas"], "matematica/165": ["aula-mat-165", "20e98c", "Vídeo da aula: distância entre dois pontos"], "matematica/166": ["aula-mat-166", "a422c2", "Vídeo da aula: coeficiente angular da reta"], "matematica/167": ["aula-mat-167", "82c8e1", "Vídeo da aula: retas paralelas e perpendiculares"], "matematica/168": ["aula-mat-168", "d34691", "Vídeo da aula: equação da circunferência"], "matematica/169": ["aula-mat-169", "0b9d60", "Vídeo da aula: elipse"], "matematica/170": ["aula-mat-170", "12eb42", "Vídeo da aula: números complexos"], "matematica/171": ["aula-mat-171", "c5f78c", "Vídeo da aula: plano de Argand-Gauss"], "matematica/172": ["aula-mat-172", "724d15", "Vídeo da aula: polinômios"], "matematica/173": ["aula-mat-173", "8fba27", "Vídeo da aula: teorema do resto"], "matematica/174": ["aula-mat-174", "36adb8", "Vídeo da aula: raízes e relações de Girard"], "matematica/175": ["aula-mat-175", "60aa61", "Vídeo da aula: inequação do 2º grau"], "matematica/180": ["aula-mat-180", "af66e0", "Vídeo da aula: raízes de números complexos"], "matematica/187": ["aula-mat-187", "b6f2d5", "Vídeo da aula: equação biquadrada"], "matematica/188": ["aula-mat-188", "64de77", "Vídeo da aula: poliedros e a relação de Euler"], "matematica/189": ["aula-mat-189", "6101ee", "Vídeo da aula: razão de semelhança em sólidos"], "matematica/190": ["aula-mat-190", "98852c", "Vídeo da aula: arco duplo"], "matematica/191": ["aula-mat-191", "ba94a7", "Vídeo da aula: arco seno"], "matematica/192": ["aula-mat-192", "58d05f", "Vídeo da aula: inequação exponencial"], "matematica/193": ["aula-mat-193", "94ab04", "Vídeo da aula: conjuntos e diagrama de Venn"], "matematica/194": ["aula-mat-194", "0f2666", "Vídeo da aula: área pelas coordenadas"], "matematica/195": ["aula-mat-195", "203c18", "Vídeo da aula: escala e proporção"], "matematica/196": ["aula-mat-196", "05d331", "Vídeo da aula: frações algébricas"], "matematica/197": ["aula-mat-197", "921230", "Vídeo da aula: função definida por partes"], "matematica/198": ["aula-mat-198", "285af2", "Vídeo da aula: ângulo inscrito"], "matematica/199": ["aula-mat-199", "20a307", "Vídeo da aula: problemas de mistura"], "matematica/200": ["aula-mat-200", "5e9f34", "Vídeo da aula: pontos percentuais e por cento"], "matematica/201": ["aula-mat-201", "cabfa4", "Vídeo da aula: unidades de medida"], "matematica/202": ["aula-mat-202", "3dbb6f", "Vídeo da aula: figuras planas e sólidos"], "matematica/203": ["aula-mat-203", "efb313", "Vídeo da aula: perímetro e área"], "matematica/204": ["aula-mat-204", "3206ae", "Vídeo da aula: simetria, translação e rotação"], "matematica/205": ["aula-mat-205", "7482a2", "Vídeo da aula: ângulos dos polígonos"], "matematica/206": ["aula-mat-206", "e5b5f5", "Vídeo da aula: congruência de triângulos"], "matematica/207": ["aula-mat-207", "a49c9c", "Vídeo da aula: semelhança de triângulos"], "matematica/208": ["aula-mat-208", "e670ed", "Vídeo da aula: relações métricas no triângulo retângulo"], "matematica/209": ["aula-mat-209", "9f14c8", "Vídeo da aula: tabelas e gráficos"], "matematica/210": ["aula-mat-210", "4adfbc", "Vídeo da aula: média, moda e mediana"], "matematica/211": ["aula-mat-211", "d06800", "Vídeo da aula: probabilidade"], "matematica/212": ["aula-mat-212", "fd5eb9", "Vídeo da aula: contagem"], "matematica/213": ["aula-mat-213", "ab8625", "Vídeo da aula: pesquisa estatística e gráficos"], "fisica/1": ["aula-fis-1", "b5063e", "Vídeo da aula: grandezas e unidades"], "fisica/2": ["aula-fis-2", "9b4900", "Vídeo da aula: vetores"], "fisica/3": ["aula-fis-3", "46560a", "Vídeo da aula: cinemática e Torricelli"], "fisica/4": ["aula-fis-4", "70427b", "Vídeo da aula: leis de Newton"], "fisica/5": ["aula-fis-5", "564ff5", "Vídeo da aula: trabalho e energia"], "fisica/6": ["aula-fis-6", "2fffdd", "Vídeo da aula: pressão nos fluidos"], "fisica/7": ["aula-fis-7", "1aed12", "Vídeo da aula: calor e temperatura"], "fisica/8": ["aula-fis-8", "f0f9bd", "Vídeo da aula: tensão, corrente e potência"], "fisica/101": ["aula-fis-101", "b441b4", "Vídeo da aula: unidades e conversão"], "fisica/102": ["aula-fis-102", "d1516a", "Vídeo da aula: velocidade média"], "fisica/103": ["aula-fis-103", "c71e69", "Vídeo da aula: inércia e força"], "fisica/104": ["aula-fis-104", "108de0", "Vídeo da aula: energia potencial e cinética"], "fisica/105": ["aula-fis-105", "0656a3", "Vídeo da aula: calor e temperatura"], "fisica/106": ["aula-fis-106", "3d875c", "Vídeo da aula: luz e som"], "fisica/107": ["aula-fis-107", "7d5585", "Vídeo da aula: potência elétrica e disjuntor"], "fisica/108": ["aula-fis-108", "9ab246", "Vídeo da aula: distância e deslocamento"], "fisica/109": ["aula-fis-109", "301918", "Vídeo da aula: movimento uniforme"], "fisica/110": ["aula-fis-110", "6bd219", "Vídeo da aula: aceleração"], "fisica/111": ["aula-fis-111", "b980a4", "Vídeo da aula: gráficos do movimento"], "fisica/112": ["aula-fis-112", "3636a5", "Vídeo da aula: queda livre"], "fisica/113": ["aula-fis-113", "0f11b0", "Vídeo da aula: lançamento oblíquo"], "fisica/114": ["aula-fis-114", "03f4c2", "Vídeo da aula: ação e reação"], "fisica/115": ["aula-fis-115", "60841e", "Vídeo da aula: normal e tração"], "fisica/116": ["aula-fis-116", "c09650", "Vídeo da aula: atrito"], "fisica/117": ["aula-fis-117", "b762ae", "Vídeo da aula: plano inclinado"], "fisica/118": ["aula-fis-118", "e5c4e4", "Vídeo da aula: força centrípeta"], "fisica/119": ["aula-fis-119", "7ed023", "Vídeo da aula: gravitação universal"], "fisica/120": ["aula-fis-120", "e09786", "Vídeo da aula: trabalho de uma força"], "fisica/121": ["aula-fis-121", "aa6ad9", "Vídeo da aula: energia cinética e potencial"], "fisica/122": ["aula-fis-122", "3ff0ba", "Vídeo da aula: conservação da energia"], "fisica/123": ["aula-fis-123", "786be5", "Vídeo da aula: potência"], "fisica/124": ["aula-fis-124", "64ef6f", "Vídeo da aula: impulso e quantidade de movimento"], "fisica/125": ["aula-fis-125", "1d1170", "Vídeo da aula: colisões"], "fisica/126": ["aula-fis-126", "3fa873", "Vídeo da aula: equilíbrio"], "fisica/127": ["aula-fis-127", "3cb1a2", "Vídeo da aula: torque e alavanca"], "fisica/128": ["aula-fis-128", "f39269", "Vídeo da aula: pressão e densidade"], "fisica/129": ["aula-fis-129", "e1a581", "Vídeo da aula: pressão no líquido"], "fisica/130": ["aula-fis-130", "13ff09", "Vídeo da aula: princípio de Pascal"], "fisica/131": ["aula-fis-131", "8470f1", "Vídeo da aula: empuxo"], "fisica/132": ["aula-fis-132", "1723a4", "Vídeo da aula: temperatura e calor"], "fisica/133": ["aula-fis-133", "129b23", "Vídeo da aula: dilatação térmica"], "fisica/134": ["aula-fis-134", "63534e", "Vídeo da aula: calor sensível e latente"], "fisica/135": ["aula-fis-135", "aca325", "Vídeo da aula: trocas de calor"], "fisica/136": ["aula-fis-136", "9a3cbe", "Vídeo da aula: gases"], "fisica/137": ["aula-fis-137", "d7da58", "Vídeo da aula: termodinâmica"], "fisica/138": ["aula-fis-138", "3c4138", "Vídeo da aula: luz"], "fisica/139": ["aula-fis-139", "a82372", "Vídeo da aula: espelhos"], "fisica/140": ["aula-fis-140", "9fa05b", "Vídeo da aula: refração"], "fisica/141": ["aula-fis-141", "fd4ccd", "Vídeo da aula: lentes e visão"], "fisica/142": ["aula-fis-142", "f7e492", "Vídeo da aula: ondas"], "fisica/143": ["aula-fis-143", "4ed957", "Vídeo da aula: som"], "fisica/144": ["aula-fis-144", "aae827", "Vídeo da aula: cargas e lei de Coulomb"], "fisica/145": ["aula-fis-145", "3d9598", "Vídeo da aula: campo elétrico e potencial"], "fisica/146": ["aula-fis-146", "60eec4", "Vídeo da aula: corrente e leis de Ohm"], "fisica/147": ["aula-fis-147", "0d3f8c", "Vídeo da aula: circuitos em série e em paralelo"], "fisica/148": ["aula-fis-148", "f03165", "Vídeo da aula: magnetismo"], "fisica/149": ["aula-fis-149", "ba13a8", "Vídeo da aula: indução eletromagnética"], "fisica/150": ["aula-fis-150", "5f8b30", "Vídeo da aula: relatividade restrita"], "fisica/151": ["aula-fis-151", "9209be", "Vídeo da aula: efeito fotoelétrico"], "fisica/152": ["aula-fis-152", "4f1783", "Vídeo da aula: átomo de Bohr"], "fisica/153": ["aula-fis-153", "db9189", "Vídeo da aula: física nuclear e meia-vida"], "fisica/154": ["aula-fis-154", "459a29", "Vídeo da aula: soma de vetores"], "fisica/155": ["aula-fis-155", "173d38", "Vídeo da aula: lei de Hooke"], "fisica/156": ["aula-fis-156", "6c2bae", "Vídeo da aula: looping"], "fisica/157": ["aula-fis-157", "29fdae", "Vídeo da aula: vazão e Bernoulli"], "fisica/158": ["aula-fis-158", "8aa961", "Vídeo da aula: propagação do calor"], "fisica/159": ["aula-fis-159", "ab57d9", "Vídeo da aula: movimento harmônico simples"], "fisica/160": ["aula-fis-160", "ae1386", "Vídeo da aula: geradores e resistência interna"], "fisica/161": ["aula-fis-161", "665bc6", "Vídeo da aula: transmissão de movimento"], "fisica/162": ["aula-fis-162", "5877ba", "Vídeo da aula: satélites e Kepler"], "fisica/163": ["aula-fis-163", "69b522", "Vídeo da aula: capacitores"], "fisica/164": ["aula-fis-164", "46f180", "Vídeo da aula: força magnética"], "fisica/165": ["aula-fis-165", "2234cb", "Vídeo da aula: ondas estacionárias"], "fisica/166": ["aula-fis-166", "4fdba4", "Vídeo da aula: difração e interferência"], "fisica/167": ["aula-fis-167", "966853", "Vídeo da aula: ondas de matéria"], "fisica/168": ["aula-fis-168", "aa5d05", "Vídeo da aula: velocidade relativa"], "fisica/169": ["aula-fis-169", "4895ff", "Vídeo da aula: peso aparente no elevador"], "fisica/170": ["aula-fis-170", "9f907e", "Vídeo da aula: instalações elétricas"], "fisica/171": ["aula-fis-171", "48fcaa", "Vídeo da aula: usinas e rendimento"], "fisica/172": ["aula-fis-172", "269a44", "Vídeo da aula: espectro eletromagnético"], "fisica/173": ["aula-fis-173", "87ab81", "Vídeo da aula: diagrama p × V e ciclos"], "fisica/174": ["aula-fis-174", "b7b67b", "Vídeo da aula: as estações do ano"], "fisica/175": ["aula-fis-175", "a7c0e8", "Vídeo da aula: alavanca"], "fisica/176": ["aula-fis-176", "77571c", "Vídeo da aula: fases da Lua"], "fisica/177": ["aula-fis-177", "85e600", "Vídeo da aula: circuito elétrico e lei de Ohm"], "fisica/178": ["aula-fis-178", "25f03d", "Vídeo da aula: massa e peso"] };
  function aulaVid(v) {
    var u = R + "video/" + v[0];
    return '<div class="video" style="aspect-ratio:auto;overflow:visible;background:none"><div style="position:relative;aspect-ratio:16/9;border-radius:4px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08)">'
      + '<video controls playsinline preload="metadata" poster="' + u + '-capa.jpg?v=' + v[1] + '" style="position:absolute;inset:0;width:100%;height:100%;display:block">'
      + '<source src="' + u + '-720.mp4?v=' + v[1] + '" type="video/mp4"><track kind="subtitles" srclang="pt-BR" label="Português" src="' + u + '.vtt?v=' + v[1] + '"></video></div>'
      + '<p style="margin:.55em 0 0;font-size:.86em;opacity:.72">' + esc(v[2]) + "</p></div>";
  }
  var QS = new URLSearchParams(location.search), AC = B.getAttribute("data-curso") || QS.get("c"), AI = parseInt(B.getAttribute("data-aula") || QS.get("a") || "1", 10);
  var MI = B.hasAttribute("data-mod") ? parseInt(B.getAttribute("data-mod"), 10) : (C[AC] && C[AC].aulas[AI - 1] ? C[AC].aulas[AI - 1][2] : 0);
  // 28/12 (V76): esta página pode estar aberta num quadro por cima do mapa do Modo História. Voltar ao mapa = fechar o quadro.
  var QUADRO = null; try { if (window.parent !== window && window.parent.PT_QUADRO_FIM) QUADRO = window.parent; } catch (e) {}
  if (QUADRO) { if (PG === "jornada") { QUADRO.PT_QUADRO_FIM(); return; } document.documentElement.classList.add("no-quadro");
    document.addEventListener("click", function (ev) { var a = ev.target.closest && ev.target.closest('a[href*="/jornada/"],a[href="' + R + 'jornada/"]'); if (!a) return; ev.preventDefault(); ev.stopPropagation(); if (a.hasAttribute("data-segue")) try { sessionStorage.setItem("pt_segue", "1"); } catch (e) {} if (QUADRO.PT_QUADRO_FIM) QUADRO.PT_QUADRO_FIM(); }, true); }
  function aulaUrl(c, i) { return R + "aula/" + c + "/" + i + "/"; }
  function discUrl(c, mi) { return R + "disciplinas/" + C[c].modulos[mi].slug + "/"; }
  if (PG === "aula" && !B.hasAttribute("data-curso") && C[AC]) { location.replace(aulaUrl(AC, AI)); return; }

  // todas as disciplinas, na ordem dos cursos
  var DISC = [];
  ORD.forEach(function (c) { C[c].modulos.forEach(function (m, mi) { DISC.push({ c: c, mi: mi, m: m }); }); });
  // 17/12 (V16): Escola (Fundamental e Médio) · Faculdade · Astronomia (extra). Matemática e Física são as áreas principais.
  var ETAPAS = ["escola", "faculdade", "astronomia"], AREAS = ["matematica", "fisica", "observacao"];
  var ETQ = { escola: { t: "Educação Básica", s: "Ensino Fundamental e Médio", d: "Do 6º ano ao fim do Ensino Médio: contas, frações, equações, funções, física do ENEM." },
    faculdade: { t: "Graduação", s: "Ciclo básico de exatas", d: "Pré-cálculo, cálculo, álgebra linear, Física I a IV e o ciclo básico de engenharia." },
    astronomia: { t: "Astronomia", s: "Trilha extra", d: "Céu, órbitas, estrelas e cosmologia, para quem quer ir além." } };
  var SEGS = { Fundamental: "Ensino Fundamental · 6º ao 9º ano", "Médio": "Ensino Médio · 1º ao 3º ano" };
  function etapaDe(m) { return m.etapa || "faculdade"; }
  // 18/12 (V27): numeração de módulos. Cada curso numera as disciplinas na ordem das etapas (Básica → Graduação → Astronomia):
  // disciplina = "FIS 07", aula = "07.3", bloco de exercícios = "Bloco 12", exercício = "12.4".
  var SIG = { matematica: "MAT", fisica: "FIS", observacao: "AST" }, MODN = null, BLKN = null;
  function modN(c, mi) { if (!MODN) { MODN = {}; ORD.forEach(function (cc) { var k = 0; ["escola", "faculdade", "astronomia"].forEach(function (e) { (e === "escola" ? ["Fundamental", "Médio"] : [null]).forEach(function (sg) { DISC.forEach(function (d) { if (d.c === cc && etapaDe(d.m) === e && (!sg || d.m.seg === sg)) MODN[cc + ":" + d.mi] = ++k; }); }); }); }); } return MODN[c + ":" + mi] || mi + 1; }
  function d2(n) { return ("0" + n).slice(-2); }
  function modCod(c, mi) { return (SIG[c] || "") + " " + d2(modN(c, mi)); }
  function aulaCod(c, i) { var mi = modDe(c, i); return d2(modN(c, mi)) + "." + (i - C[c].modulos[mi].ini + 1); }
  function blkN(b) { if (!BLKN) { BLKN = {}; ORD.forEach(function (cc) { var k = 0; ["escola", "faculdade", "astronomia"].forEach(function (e) { (e === "escola" ? ["Fundamental", "Médio"] : [null]).forEach(function (sg) { blocos().forEach(function (x) { if (x.c === cc && x.e === e && (!sg || x.seg === sg)) BLKN[x.k] = ++k; }); }); }); }); } return BLKN[b.k] || 0; }
  DISC.sort(function (a, b) { return ETAPAS.indexOf(etapaDe(a.m)) - ETAPAS.indexOf(etapaDe(b.m)) || AREAS.indexOf(a.c) - AREAS.indexOf(b.c) || a.m.ord - b.m.ord; });
  // 18/12: Astronomia virou curso à parte (compra separada). Sem a matrícula "observacao", ela some de Disciplinas, Exercícios, Trilhas, busca e contagens;
  // aparece só na Loja/Cursos e nos planos. ajustaAstro() roda no começo de cada desenho, depois de carregar as matrículas.
  var DISC_TODAS = DISC.slice(), ETAPAS_TODAS = ETAPAS.slice(), TRILHAS_TODAS = null;
  var ASTRO_LIVRE = true;  // V81 (28/12): Astronomia aberta para todos. false = volta a ser curso à parte
  function temAstro() { return ASTRO_LIVRE || !!(ST && ST.mat && ST.mat.observacao); }
  function ajustaAstro() {
    var t = temAstro(); ETAPAS.length = 0; ETAPAS_TODAS.forEach(function (e) { if (e !== "astronomia" || t) ETAPAS.push(e); });
    DISC.length = 0; DISC_TODAS.forEach(function (d) { if (d.c !== "observacao" || t) DISC.push(d); });
    if (typeof TRILHAS !== "undefined" && TRILHAS) { if (!TRILHAS_TODAS) TRILHAS_TODAS = TRILHAS.slice(); TRILHAS.length = 0; TRILHAS_TODAS.forEach(function (x) { if (x.id !== "astronomia" || t) TRILHAS.push(x); }); }
    BLOCOS = null; document.body.classList.toggle("sem-astro", !t);
  }
  function astroVenda() {  // página de quem abre uma aula ou disciplina de Astronomia sem ter comprado
    var x = C.observacao, min = x.aulas.reduce(function (s_, a) { return s_ + a[1]; }, 0);
    trilha([["Início", R], ["Cursos", R + "cursos/"], ["Astronomia e Astrofísica"]]);
    main.innerHTML = '<section class="astro-venda">' + capaCurso("observacao") + '<div class="astro-venda-in"><p class="vk">Curso à parte</p><h2>Astronomia e Astrofísica</h2><p>' + esc(x.desc) + '</p>'
      + '<ul class="inclui"><li><b>' + x.modulos.length + "</b>disciplinas</li><li><b>" + x.aulas.length + "</b>conteúdos</li><li><b>" + Math.round(min / 60) + " h</b>de conteúdo</li></ul>"
      + '<p class="astro-venda-p">Não faz parte do plano Estudante: é um curso extra, para quem quer ir do céu a olho nu à cosmologia. Depois de comprar, ele entra nas suas disciplinas, trilhas e exercícios.</p>'
      + '<div class="ac-cta"><a class="vpill" href="' + R + 'cursos/#c-observacao">Ver o curso na loja ' + ICV.seta + '</a><a class="vpill lin" href="' + R + 'disciplinas/">Voltar às disciplinas</a></div></div></section>';
  }
  function irmasDe(c, mi) { var e = etapaDe(C[c].modulos[mi]); return DISC.filter(function (d) { return d.c === c && etapaDe(d.m) === e; }); }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function fmt(n) { return Number(n || 0).toLocaleString("pt-BR"); }
  function dur(m) { return m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + ("0" + m % 60).slice(-2) : ""); }
  function pl(n, s, p) { return n + " " + (n === 1 ? s : (p || s + "s")); }
  function dia(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function antes(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }
  function toast(t) { var el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(function () { el.classList.add("on"); }, 20); setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.remove(); }, 400); }, 2600); }
  function carrega(u) { return new Promise(function (ok, erro) { var s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = erro; document.head.appendChild(s); }); }
  function erro(e) { console.error(e); main.innerHTML = '<div class="pt-msg"><h2>Não entre em <em>pânico</em></h2><p>Algo falhou por aqui, e a toalha continua no lugar. ' + esc(e && e.message || e) + '</p><a class="bt lin" href="' + R + '">Voltar ao início</a></div>'; }
  function iniciais(n) { return (n || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0]; }).join("").toUpperCase(); }
  function avatar(foto, nome) { return foto ? '<img src="' + esc(foto) + '" alt="" referrerpolicy="no-referrer">' : esc(iniciais(nome)); }
  function nomeCurto(u) { var p = (u.displayName || "Aluno").trim().split(/\s+/); return p[0] + (p.length > 1 ? " " + p[p.length - 1][0] + "." : ""); }

  // ---------- contas da gamificação
  function luz() { return ST && ST.aluno ? ST.aluno.luz || 0 : 0; }
  function mag(l) { return Math.max(-1.5, 6 - l / LUZ_MAG); }
  function magTxt(m) { return m.toFixed(1).replace(".", ","); }
  function magDesc(m) {
    return m > 5 ? "Só aparece longe da cidade, num céu bem escuro. Toda estrela começa assim." : m > 4 ? "Já aparece num céu de subúrbio." : m > 3 ? "Já dá para ver da cidade."
      : m > 2 ? "Visível de quase qualquer lugar." : m > 1 ? "Entre as estrelas mais brilhantes do céu." : "Brilho de Sirius: ninguém deixa de ver.";
  }
  function feita(c, i) { return !!(ST && ST.prog.aulas[ka(c, i)]); }
  // 16/12: chave estável da aula (progresso, questões, cards). Aulas novas inseridas no meio de uma disciplina ganham id próprio, então ninguém perde o que já fez.
  var IDX = {}; for (var c_ in C) C[c_].aulas.forEach(function (a, j) { IDX[c_ + "-" + (a[4] || j + 1)] = j + 1; });
  function ka(c, i) { var a = C[c] && C[c].aulas[i - 1]; return c + "-" + (a && a[4] || i); }
  function ki(k) { return IDX[k] || 0; }
  function feitas(c) { return C[c].aulas.map(function (_, i) { return feita(c, i + 1); }); }
  function nFeitas(c) { return feitas(c).filter(Boolean).length; }
  function discFeitas(c, mi) { var m = C[c].modulos[mi], n = 0; for (var i = m.ini; i < m.ini + m.n; i++) if (feita(c, i)) n++; return n; }
  function hojeN() { var a = ST ? ST.prog.aulas : {}, h = dia(), n = 0; for (var k in a) if (a[k] === h) n++; return n; }
  function noites() {
    var set = {}; (ST ? ST.prog.dias : []).forEach(function (d) { set[d] = 1; });
    try { ((JSON.parse(localStorage.getItem("pt_jogo_" + (eu ? eu.uid : "anon")) || "{}").esc || {}).dias || []).forEach(function (d) { set[d] = 1; }); } catch (e) {}  // V34: dias cobertos pelo escudo de sequência
    var i = set[dia()] ? 0 : 1, n = 0; while (set[dia(antes(i))]) { n++; i++; } return n;
  }
  function total() { return ORD.reduce(function (s, c) { return s + nFeitas(c); }, 0); }
  // próxima aula: no curso estudado mais recentemente, a primeira que falta; sem nada feito, a 1ª de Física
  function proxima() {
    var pa = (LS().perfil || {}).ano; if (pa && anoOk(pa)) { var xa = anoProx(pa); if (xa) return xa; }
    var ult = null, ud = "";
    for (var k in ST.prog.aulas) if (ST.prog.aulas[k] >= ud) { ud = ST.prog.aulas[k]; ult = k.split("-")[0]; }
    var pf = LS().perfil;  // 16/12: sem nada feito, começa pelo objetivo escolhido nas boas-vindas
    if (!ult && pf && OBJ[pf.obj]) for (var z = 0; z < OBJ[pf.obj].ini.length; z++) { var ic = OBJ[pf.obj].ini[z]; if (!feita(ic[0], ic[1])) return { c: ic[0], i: ic[1], a: C[ic[0]].aulas[ic[1] - 1] }; }
    // 16/12: segue a partir da última aula concluída (não volta para a 1ª que falta no curso inteiro)
    var uk = null, udd = ""; for (var kk in ST.prog.aulas) { var dk = ST.prog.aulas[kk], ik = ki(kk); if (dk > udd || (dk === udd && uk && kk.split("-")[0] === uk.split("-")[0] && ik > ki(uk))) { udd = dk; uk = kk; } }
    if (uk) { var uc = uk.split("-")[0], ui = ki(uk); if (C[uc]) for (var j2 = ui; j2 < C[uc].aulas.length; j2++) if (!feita(uc, j2 + 1)) return { c: uc, i: j2 + 1, a: C[uc].aulas[j2] }; }
    var ordem = ult && C[ult] ? [ult].concat(ORD.filter(function (c) { return c !== ult; })) : ORD;
    for (var j = 0; j < ordem.length; j++) { var f = feitas(ordem[j]), i = f.indexOf(false); if (i >= 0) return { c: ordem[j], i: i + 1, a: C[ordem[j]].aulas[i] }; }
    return null;
  }

  function constDisc(c, mi) {  // 16/12: só as estrelas de uma disciplina, espalhadas pelo quadro (celebração e certificado)
    var m = C[c].modulos[mi], n = m.n, sd = m.slug.length * 7919, pts = [], s = "";
    function rnd() { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; }
    for (var i = 0; i < n; i++) pts.push([20 + i * 160 / Math.max(1, n - 1), 46 + (rnd() - .5) * 56, 2.6 + rnd() * 1.8]);
    for (i = 0; i < n - 1; i++) s += '<path class="l' + (feita(c, m.ini + i) && feita(c, m.ini + i + 1) ? " on" : "") + '" d="M' + pts[i][0].toFixed(1) + " " + pts[i][1].toFixed(1) + "L" + pts[i + 1][0].toFixed(1) + " " + pts[i + 1][1].toFixed(1) + '"/>';
    pts.forEach(function (q, k) { s += '<circle class="s' + (feita(c, m.ini + k) ? " on" : "") + '" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + q[2].toFixed(1) + '"/>'; });
    return '<svg viewBox="0 0 200 92" aria-hidden="true">' + s + "</svg>";
  }
  // 18/12 (V26): a constelação agora tem uma estrela por DISCIPLINA (não por aula), espalhadas em grade com sorteio fixo
  // e ligadas pela árvore mínima (fica com cara de constelação de verdade, sem o emaranhado de 140 pontos).
  // A estrela acende conforme as aulas feitas: anel de progresso, brilho e cruz quando a disciplina fecha.
  function constelacao(c) {
    var ms = C[c].modulos, N = ms.length, W = 240, H = 176, sd = 0, s = "", i, j;
    for (i = 0; i < c.length; i++) sd = (sd * 31 + c.charCodeAt(i)) % 233280;
    function rnd() { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; }
    var cols = Math.max(3, Math.round(Math.sqrt(N * W / H))), rows = Math.ceil(N / cols), cw = (W - 44) / cols, rh = (H - 40) / rows, P = [];
    for (i = 0; i < N; i++) { var cx = i % cols, cy = Math.floor(i / cols); P.push({ x: 22 + cw * (cx + .5) + (rnd() - .5) * cw * .62, y: 20 + rh * (cy + .5) + (rnd() - .5) * rh * .7, m: ms[i], mi: i, p: discFeitas(c, i) / ms[i].n }); }
    var poe = [0], fora = P.map(function (_, k) { return k; }).slice(1), E = [];  // Prim
    while (fora.length) { var bd = 1e9, ba = 0, bb = 0; poe.forEach(function (a) { fora.forEach(function (b) { var d = Math.hypot(P[a].x - P[b].x, P[a].y - P[b].y); if (d < bd) { bd = d; ba = a; bb = b; } }); }); E.push([ba, bb]); poe.push(bb); fora.splice(fora.indexOf(bb), 1); }
    for (i = 0; i < 46; i++) s += '<circle class="pz" cx="' + (rnd() * W).toFixed(1) + '" cy="' + (rnd() * H).toFixed(1) + '" r="' + (.4 + rnd() * .7).toFixed(2) + '"/>';
    E.forEach(function (e) { var a = P[e[0]], b = P[e[1]]; s += '<path class="l' + (a.p > 0 && b.p > 0 ? " on" : "") + '" d="M' + a.x.toFixed(1) + " " + a.y.toFixed(1) + "L" + b.x.toFixed(1) + " " + b.y.toFixed(1) + '"/>'; });
    P.forEach(function (q) {
      var r = 2.4 + 1.6 * Math.sqrt(q.m.n / 8), x = q.x.toFixed(1), y = q.y.toFixed(1), cl = q.p >= 1 ? " ok" : q.p > 0 ? " on" : "", R2 = r + 3.6, L = 2 * Math.PI * R2;
      s += '<g class="st' + cl + '" style="--i:' + q.mi + '" data-cst="' + c + ":" + q.mi + '"><title>' + esc(q.m.t) + " · " + Math.round(q.p * q.m.n) + " de " + q.m.n + " conteúdos</title>";
      if (q.p > 0) s += '<circle class="gl" cx="' + x + '" cy="' + y + '" r="' + (r * 3.2).toFixed(1) + '"/>';
      if (q.p > 0 && q.p < 1) s += '<circle class="an" cx="' + x + '" cy="' + y + '" r="' + R2.toFixed(1) + '" stroke-dasharray="' + (L * q.p).toFixed(1) + " " + L.toFixed(1) + '" transform="rotate(-90 ' + x + " " + y + ')"/>';
      if (q.p >= 1) s += '<path class="cz" d="M' + x + " " + (q.y - r * 2.6).toFixed(1) + "V" + (q.y + r * 2.6).toFixed(1) + "M" + (q.x - r * 2.6).toFixed(1) + " " + y + "H" + (q.x + r * 2.6).toFixed(1) + '"/>';
      s += '<circle class="s" cx="' + x + '" cy="' + y + '" r="' + r.toFixed(1) + '"/></g>';
    });
    return '<svg class="cst" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + s + "</svg>";
  }
  // 18/12 (V26): mapa de habilidades. 8 áreas; cada uma soma acerto (exercícios + questões, com peso pelo volume) e aulas feitas.
  var EIXOS = [["Números e álgebra", "Álgebra"], ["Geometria e trigonometria", "Geometria"], ["Cálculo e álgebra linear", "Cálculo"], ["Probabilidade e estatística", "Estatística"], ["Mecânica", "Mecânica"], ["Ondas, calor e óptica", "Ondas"], ["Eletromagnetismo", "Eletro"], ["Física moderna e astronomia", "Cosmos"]];
  function eixoDe(c, t) {
    if (c === "observacao" || /moderna|avançada/i.test(t)) return 7;
    if (c === "matematica") return /Geometria|Trigonometria/.test(t) ? 1 : /Cálculo|Álgebra linear|diferenciais|Métodos mat/.test(t) ? 2 : /Combinatória|Probabilidade/.test(t) ? 3 : 0;
    return /Eletro|Circuitos|Eletricidade/.test(t) ? 6 : /Oscila|Óptica|Termo/.test(t) ? 5 : 4;
  }
  // 18/12 (V27): popover de vidro (mapa de habilidades e estrelas das constelações)
  function fechaPop() { var o = document.querySelector(".gpop"); if (o) { o.classList.remove("in"); setTimeout(function () { o.remove(); }, 180); } }
  function pop(al, html, cls) {
    fechaPop(); var d = document.createElement("div"); d.className = "gpop " + (cls || ""); d.setAttribute("role", "dialog");
    d.innerHTML = '<button type="button" class="gpop-x" aria-label="Fechar">×</button>' + html; document.body.appendChild(d);
    var r = al.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight, x = Math.min(innerWidth - w - 12, Math.max(12, r.left + r.width / 2 - w / 2)), y = r.bottom + 12;
    if (y + h > innerHeight - 12) { y = r.top - h - 12; d.classList.add("cima"); }
    d.style.left = x + "px"; d.style.top = Math.max(12, y) + "px"; d.style.setProperty("--sx", (r.left + r.width / 2 - x) + "px");
    requestAnimationFrame(function () { d.classList.add("in"); }); var b = d.querySelector("a,button:not(.gpop-x)") || d.querySelector(".gpop-x"); b.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fechaPop(); if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("[data-skp]")) { e.preventDefault(); e.target.click(); } });
  addEventListener("scroll", function () { if (document.querySelector(".gpop.in")) fechaPop(); }, { passive: true });
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    if (e.target.closest(".gpop-x") || (!e.target.closest(".gpop") && !e.target.closest("[data-skp],[data-cst]"))) { if (document.querySelector(".gpop")) fechaPop(); }
    var sk = e.target.closest("[data-skp]");
    if (sk) {
      var a = habilidades()[+sk.getAttribute("data-skp")], ar = a.k < 4 ? "matematica" : a.k < 7 ? "fisica" : "observacao";
      pop(sk, '<p class="gpop-k">Mapa de habilidades</p><h4>' + esc(a.n) + '</h4><div class="gpop-n"><b>' + a.v + '</b><span>de domínio<br>de 0 a 100</span></div>'
        + '<ul class="gpop-l"><li><span>Acerto</span><b>' + (a.ac === null ? "–" : a.ac + "%") + "</b></li><li><span>Respostas conferidas</span><b>" + a.q + "</b></li><li><span>Conteúdos feitos</span><b>" + a.fe + " de " + a.tt + "</b></li></ul>"
        + '<a class="vpill" href="' + R + "exercicios/?area=" + (ar === "observacao" ? "fisica" : ar) + '">Treinar esta área ' + ICV.seta + "</a>", "a-" + ar);
      return;
    }
    var st = e.target.closest("[data-cst]");
    if (st) {
      e.preventDefault(); var pc = st.getAttribute("data-cst").split(":"), c = pc[0], mi = +pc[1], m = C[c].modulos[mi], f = discFeitas(c, mi);
      pop(st, '<p class="gpop-k">Módulo ' + modCod(c, mi) + " · " + esc(ETQ[etapaDe(m)].t) + '</p><h4>' + esc(m.t) + '</h4><div class="gpop-n"><b>' + f + "<small>/" + m.n + '</small></b><span>conteúdos feitos<br>' + (f >= m.n ? "estrela acesa" : f ? "acendendo" : "ainda apagada") + '</span></div><span class="vbar"><i style="width:' + Math.round(100 * f / m.n) + '%"></i></span>'
        + '<a class="vpill" href="' + discUrl(c, mi) + '">' + (f >= m.n ? "Rever" : f ? "Continuar" : "Começar") + " " + ICV.seta + "</a>", "a-" + c);
    }
  });
  function habilidades() {
    var o = LS(), A = EIXOS.map(function (e, k) { return { k: k, n: e[0], s: e[1], tt: 0, fe: 0, q: 0, ok: 0 }; }), k, R_ = {};
    ORD.forEach(function (c) { C[c].modulos.forEach(function (m, mi) { var a = A[eixoDe(c, m.t)]; a.tt += m.n; a.fe += discFeitas(c, mi); }); });
    var eixoAula = function (ak) { var c = ak.split("-")[0], i = ki(ak); if (!C[c] || !C[c].aulas[i - 1]) return null; return A[eixoDe(c, C[c].modulos[modDe(c, i)].t)]; };
    for (k in (o.exr || {})) R_[k] = o.exr[k].s;
    for (k in (o.aula || {})) { var ex = o.aula[k].ex || {}; for (var j in ex) if (R_[k + "-" + j] === undefined) R_[k + "-" + j] = ex[j]; }
    for (k in R_) { var a = eixoAula(k.replace(/-\d+$/, "")); if (a) { a.q++; if (R_[k]) a.ok++; } }
    for (k in o.resp) { var b = eixoAula(k); if (b) { b.q += o.resp[k][0]; b.ok += o.resp[k][1]; } }
    A.forEach(function (a) { var ac = (a.ok + 1) / (a.q + 2), conf = a.q / (a.q + 8), cov = a.tt ? a.fe / a.tt : 0; a.ac = a.q ? Math.round(100 * a.ok / a.q) : null; a.cov = cov; a.v = Math.round(100 * (.65 * ac * conf + .35 * Math.sqrt(cov))); });
    return A;
  }
  function mapaSkills() {
    var A = habilidades(), G = Math.round(A.reduce(function (t, a) { return t + a.v; }, 0) / A.length), cx = 200, R0 = 128, s = "", i;
    var pt = function (k, r) { var an = (-90 + k * 45) * Math.PI / 180; return [cx + r * Math.cos(an), cx + r * Math.sin(an)]; };
    var estrela = function (vals, piso) {
      var d = "";
      var esc_ = function (v) { return R0 * (piso + (1 - piso) * Math.sqrt(Math.max(0, Math.min(100, v)) / 100)); };  // escala de área: valores baixos ainda formam a estrela
      for (var k = 0; k < 8; k++) { var r = esc_(vals[k]), p = pt(k, r), r2 = esc_(vals[(k + 1) % 8]), v = pt(k + .5, Math.min(r, r2) * .42 + R0 * .07), q = pt((k + 1) % 8, r2);
        d += (k ? "" : "M" + p[0].toFixed(1) + " " + p[1].toFixed(1)) + "Q" + v[0].toFixed(1) + " " + v[1].toFixed(1) + " " + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      return d + "Z";
    };
    s += '<defs><radialGradient id="skf" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".7" stop-color="#CDBDFF" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".34"/></radialGradient></defs>';
    [.34, .67, 1].forEach(function (f) { s += '<circle class="sk-o" cx="200" cy="200" r="' + (R0 * f).toFixed(1) + '"/>'; });
    s += '<path class="sk-o" d="M200 ' + (200 - R0) + "V" + (200 + R0) + "M" + (200 - R0) + " 200H" + (200 + R0) + '"/>';
    for (i = 1; i < 8; i += 2) { var p = pt(i, R0); s += '<circle class="sk-p" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3"/>'; }
    s += '<path class="sk-cov" d="' + estrela(A.map(function (a) { return 100 * a.cov; }), .1) + '"/>';
    s += '<path class="sk-v" d="' + estrela(A.map(function (a) { return a.v; }), .14) + '"/>';
    var rot = A.map(function (a, k) { var p = pt(k, k % 2 ? R0 + 30 : R0 + 36); return '<span class="sk-r' + (k % 2 ? "" : " pl") + '" role="button" tabindex="0" data-skp="' + k + '" style="--k:' + k + ";left:" + (p[0] / 4) + "%;top:" + (p[1] / 4) + '%" title="' + esc(a.n) + ": " + a.v + '">' + esc(a.s) + "</span>"; }).join("");
    var ord = A.slice().sort(function (a, b) { return b.v - a.v; }), top = ord[0], fr = ord[ord.length - 1], tem = A.some(function (a) { return a.v > 0; });
    return '<section class="skm"><div class="skm-l"><p class="vk">Mapa de habilidades</p><h3>Onde você está mais forte</h3>'
      + '<div class="skm-sc gls"><span>Domínio geral</span><b>' + G + "</b></div>"
      + '<ol class="skm-lista">' + ord.map(function (a, k) { return '<li style="--o:' + Math.max(.28, 1 - k * .1) + '"><b>' + a.v + "</b><span>" + esc(a.n) + "</span></li>"; }).join("") + "</ol></div>"
      + '<div class="skm-g"><figure class="skm-r"><svg viewBox="0 0 400 400" role="img" aria-label="Mapa de habilidades: ' + A.map(function (a) { return a.n + " " + a.v; }).join(", ") + '">' + s + "</svg>" + rot + "</figure>"
      + '<p class="skm-leg"><span><i class="v"></i>Domínio</span><span><i class="c"></i>Conteúdos feitos</span></p></div>'
      + '<div class="skm-d"><div class="gls"><span>Ponto forte</span><b>' + (tem ? esc(top.n) : "–") + "</b><small>" + (tem ? (top.ac === null ? "pelos conteúdos feitos" : top.ac + "% de acerto · " + top.fe + " aulas") : "faça um conteúdo e responda os exercícios") + '</small></div>'
      + '<div class="gls"><span>Para reforçar</span><b>' + (tem ? esc(fr.n) : "–") + "</b><small>" + (tem ? (fr.q ? fr.ac + "% de acerto em " + fr.q : "ainda sem exercícios nesta área") : "o mapa se desenha com o seu uso") + '</small></div>'
      + '<p class="skm-n">O domínio de cada área junta o acerto nos exercícios e nas questões (pesa mais quando você responde mais) com os conteúdos feitos.</p></div></section>';
  }

  // ---------- Firebase
  (window.PT_DEMO && window.firebase ? Promise.resolve() : carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")  // PT_DEMO: só no preview local (dev/serve.py)
    .then(function () { return Promise.all([carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"), carrega("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js")]); }))
    .then(inicia).catch(erro);

  function ordena(o) { return JSON.stringify(o, function (k, v) { if (!v || typeof v !== "object" || Array.isArray(v)) return v; var r = {}; Object.keys(v).sort().forEach(function (c) { r[c] = v[c]; }); return r; }); }
  function inicia() {
    firebase.initializeApp(window.EN_FIREBASE); auth = firebase.auth(); db = firebase.firestore(); DB_OK(db);
    auth.onAuthStateChanged(function (u) {
      var cache = SNAP_ON && u && u.uid === SNAP.uid;  // V45: a página já está desenhada com o retrato salvo
      if (SNAP_ON && !cache) { snapLimpa(); location.reload(); return; }  // trocou de conta ou saiu: recomeça sem o retrato
      eu = u; if (!cache) { ST = null; LIB = null; } window.PT_LIBERADO = null;
      if (!u) { snapLimpa(); return desenha(); }
      checaAcesso().then(function (ok) {
        window.PT_LIBERADO = ok; if (!ok) { snapLimpa(); if (cache) { location.reload(); return; } LIB = ok; return desenha(); }
        var antes = cache ? SNAP_J : null, velho = ST;
        return carregaDados().then(function () {
          LIB = ok; var igual = cache && !SNAP_FALHOU && ordena(ST) === ordena(JSON.parse(antes));  // V86: compara o conteúdo, não a ordem dos campos
          if (igual) ST = velho;  // mantém o mesmo objeto que a tela já usa
          else { desenha(); if (cache && window.PT_ASSENTA) window.PT_ASSENTA(); }  // redesenho silencioso, sem repetir as entradas
          vivo();
        });
      }).catch(function (e) { vivo(); erro(e); });
    });
  }
  // ---------- 19/12 (V28): Astra Academy fechada. Só entra quem o administrador liberar (coleção acesso_astra, chave = e-mail).
  var ADM = ["bruno.kh2@gmail.com", "m.kuragah@gmail.com"], LIB = null;
  function meuEmail() { return ((eu && eu.email) || "").toLowerCase(); }
  function souAdm() { return !!eu && ADM.indexOf(meuEmail()) >= 0 && eu.emailVerified !== false; }
  function checaAcesso() {
    if (souAdm()) return Promise.resolve(true);
    var em = meuEmail(); if (!em) return Promise.resolve(false);
    var ref = db.doc("acesso_astra/" + em);
    return ref.get().then(function (d) {
      if (d.exists) return d.data().ok === true;
      return ref.set({ email: em, nome: nomeCurto(eu), foto: eu.photoURL || "", ok: false, pedido: firebase.firestore.FieldValue.serverTimestamp() }).then(function () { return false; }, function () { return false; });
    }, function () { return false; });
  }
  function aguarda() {
    main.innerHTML = '<div class="pt-login pt-espera"><div><span class="pt-login-logo">' + LOGO.v + '</span><span class="rot">Astra Academy</span><h2>Sua conta está <em>criada</em></h2>'
      + "<p>Você entrou como <b>" + esc(meuEmail()) + "</b>. Nesta fase de testes, a equipe libera cada conta nova. Assim que a sua for liberada, é só voltar aqui e entrar.</p>"
      + '<div class="pt-esp-ac"><button class="bt" data-reconf>Já fui liberado, conferir de novo</button><button class="bt lin" data-sair>Entrar com outra conta</button></div>'
      + '<small>Dúvidas ou acesso para escolas: fale com a gente pelo Instagram @estrelanegra_p.</small><a class="pt-login-pl" href="' + R + 'acesso/#planos">Ver planos e valores →</a></div></div>';
  }
  function adminPg() {
    trilha([["Administração"]]);
    if (!souAdm()) { main.innerHTML = '<div class="pt-msg"><h2>Área <em>restrita</em></h2><p>Só a administração da Astra Academy vê esta página.</p><a class="bt lin" href="' + R + '">Voltar ao início</a></div>'; return; }
    main.innerHTML = '<section class="adm"><p class="vk adm-marca">' + LOGO.s + 'Astra Academy · administração</p><h1>Quem pode <em>entrar</em></h1><p class="adm-sub">Ninguém entra na plataforma sem estar liberado aqui. Quem tenta entrar aparece em <b>Pedidos</b>; você também pode liberar um e-mail antes de a pessoa tentar.</p>'
      + '<form class="adm-add" data-admadd><input type="email" required placeholder="email@exemplo.com" aria-label="E-mail para liberar"><button class="bt">Liberar e-mail</button></form>'
      + '<div class="adm-abas" role="tablist"><button class="on" data-admaba="p">Pedidos <b data-admn="p">·</b></button><button data-admaba="l">Liberados <b data-admn="l">·</b></button><button data-admaba="d">Desempenho <b data-admn="d">·</b></button></div><ul class="adm-l" data-adml></ul><div class="adm-des" data-admdes hidden></div></section>';
    admCarrega("p");
  }
  var ADM_L = [], ADM_ABA = "p";
  function admCarrega(aba) {
    ADM_ABA = aba || ADM_ABA;
    db.collection("acesso_astra").get().then(function (q) {
      ADM_L = []; q.forEach(function (d) { var x = d.data(); x.id = d.id; ADM_L.push(x); });
      ADM_L.sort(function (a, b) { var ta = a.pedido && a.pedido.seconds || 0, tb = b.pedido && b.pedido.seconds || 0; return tb - ta; });
      admDesenha();
    }).catch(function (e) { var l = main.querySelector("[data-adml]"); if (l) l.innerHTML = '<li class="adm-vz">Não deu para ler os pedidos: ' + esc(e.message || e) + "</li>"; });
  }
  function admDesenha() {
    var l = main.querySelector("[data-adml]"); if (!l) return;
    var P = ADM_L.filter(function (x) { return !x.ok; }), L = ADM_L.filter(function (x) { return x.ok; }), V = ADM_ABA === "p" ? P : L;
    main.querySelector('[data-admn="p"]').textContent = P.length; main.querySelector('[data-admn="l"]').textContent = L.length;
    main.querySelectorAll("[data-admaba]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-admaba") === ADM_ABA); });
    var bxD = main.querySelector("[data-admdes]"); l.hidden = ADM_ABA === "d"; if (bxD) bxD.hidden = ADM_ABA !== "d";
    if (ADM_ABA === "d") { desAdm(); return; }
    var dt = function (t) { if (!t) return ""; var d = t.toDate ? t.toDate() : t.seconds ? new Date(t.seconds * 1000) : new Date(t); if (isNaN(d)) return ""; return d.toLocaleDateString("pt-BR") + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); };
    l.innerHTML = V.length ? V.map(function (x) {
      return '<li><span class="adm-av">' + (x.foto ? '<img src="' + esc(x.foto) + '" alt="" referrerpolicy="no-referrer">' : esc((x.nome || x.id).charAt(0).toUpperCase())) + '</span><div class="adm-q"><b>' + esc(x.nome || "Ainda não entrou") + "</b><small>" + esc(x.id) + (x.pedido ? " · pediu em " + dt(x.pedido) : "") + (x.liberado ? " · liberado em " + dt(x.liberado) : "") + "</small></div>"
        + (x.ok ? '<button class="bt lin" data-admrev="' + esc(x.id) + '">Revogar</button>' : '<button class="bt" data-admok="' + esc(x.id) + '">Liberar</button><button class="bt lin" data-admdel="' + esc(x.id) + '">Recusar</button>') + "</li>";
    }).join("") : '<li class="adm-vz">' + (ADM_ABA === "p" ? "Nenhum pedido esperando. Quando alguém tentar entrar, aparece aqui." : "Ninguém liberado ainda.") + "</li>";
  }
  function admSet(em, ok) { var r = db.doc("acesso_astra/" + em); return (ok ? r.set({ email: em, ok: true, liberado: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }) : r.update({ ok: false })).then(function () { toast(ok ? "Liberado: " + em : "Acesso revogado: " + em); admCarrega(); }).catch(function (e) { toast("Não deu: " + (e.message || e)); }); }
  document.addEventListener("click", function (e) {
    var t = e.target, b;
    if ((b = t.closest("[data-reconf]"))) { checaAcesso().then(function (ok) { LIB = ok; window.PT_LIBERADO = ok; if (ok) location.reload(); else toast("Ainda não foi liberado. Assim que for, a plataforma abre."); }); return; }
    if ((b = t.closest("[data-admaba]"))) { ADM_ABA = b.getAttribute("data-admaba"); admDesenha(); return; }
    if ((b = t.closest("[data-descsv]"))) { desCsv(b.getAttribute("data-descsv")); return; }
    if ((b = t.closest("[data-desord]"))) { DES_ORD = b.getAttribute("data-desord"); desAdmDesenha(); return; }
    if ((b = t.closest("[data-admok]"))) { admSet(b.getAttribute("data-admok"), true); return; }
    if ((b = t.closest("[data-admrev]"))) { if (confirm("Revogar o acesso de " + b.getAttribute("data-admrev") + "?")) admSet(b.getAttribute("data-admrev"), false); return; }
    if ((b = t.closest("[data-admdel]"))) { var em = b.getAttribute("data-admdel"); if (confirm("Recusar e apagar o pedido de " + em + "?")) db.doc("acesso_astra/" + em).delete().then(function () { toast("Pedido apagado: " + em); admCarrega(); }); }
  });
  document.addEventListener("submit", function (e) { var f = e.target.closest("[data-admadd]"); if (!f) return; e.preventDefault(); var i = f.querySelector("input"), em = (i.value || "").trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast("E-mail inválido"); admSet(em, true); i.value = ""; ADM_ABA = "l"; });
  function entrar() { auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") alert("Não deu para entrar: " + e.message); }); }
  function carregaDados() {
    return Promise.all([db.doc("progresso_teste/" + eu.uid).get(), db.doc("alunos_teste/" + eu.uid).get(), db.collection("matriculas_teste").where("uid", "==", eu.uid).get().catch(function () { return { forEach: function () {} }; })]).then(function (r) {
      ST = { prog: r[0].exists ? r[0].data() : {}, aluno: r[1].exists ? r[1].data() : null, mat: {} };
      r[2].forEach(function (d) { ST.mat[d.data().curso] = true; });
      ST.prog.aulas = ST.prog.aulas || {}; ST.prog.dias = ST.prog.dias || [];
    });
  }
  function comprar(c, bt) {
    bt.disabled = true;
    db.doc("matriculas_teste/" + eu.uid + "_" + c).set({ uid: eu.uid, curso: c, valor: 0, criado: firebase.firestore.FieldValue.serverTimestamp() })
      .then(garanteAluno).then(function () { ST.mat[c] = true; toast("Compra de teste feita · R$ 0"); desenha(); })
      .catch(function (e) { bt.disabled = false; erro(e); });
  }
  function garanteAluno() {
    if (ST.aluno) return Promise.resolve();
    var a = { nome: nomeCurto(eu), foto: eu.photoURL || "", luz: 0 };
    return db.doc("alunos_teste/" + eu.uid).set(a).then(function () { ST.aluno = a; });
  }
  function concluir(c, i, bt) {
    var k = ka(c, i); if (ST.prog.aulas[k]) return;
    bt.disabled = true;
    var antesMed = medalhas().filter(function (x) { return x.ok; }).length;
    garanteAluno().then(function () {
      var b = db.batch(), h = dia(), up = { aulas: {}, dias: firebase.firestore.FieldValue.arrayUnion(h) }; up.aulas[k] = h;
      b.set(db.doc("progresso_teste/" + eu.uid), up, { merge: true });
      b.update(db.doc("alunos_teste/" + eu.uid), { luz: firebase.firestore.FieldValue.increment(LUZ_AULA), nome: nomeCurto(eu), foto: eu.photoURL || "" });
      return b.commit().then(function () {
        ST.prog.aulas[k] = h; if (ST.prog.dias.indexOf(h) < 0) ST.prog.dias.push(h); ST.aluno.luz = (ST.aluno.luz || 0) + LUZ_AULA;
        var novas = medalhas().filter(function (x) { return x.ok; });
        if (novas.length > antesMed) toast("Nova medalha: " + novas[novas.length - 1].nome);
        desenha(); if (PG === "aula") celebra(c, i); else toast("+" + LUZ_AULA + " de luz · uma estrela acendeu"); try { campChec(); } catch (e) {}
      });
    }).catch(function (e) { bt.disabled = false; erro(e); });
  }
  function apagar() {
    if (!confirm("Apagar todos os SEUS dados de teste (conteúdos concluídos, noites e luz)? Não dá para desfazer.")) return;
    db.collection("matriculas_teste").where("uid", "==", eu.uid).get().catch(function () { return { forEach: function () {} }; }).then(function (q) {
      var b = db.batch();
      q.forEach(function (d) { b.delete(d.ref); });  // matrículas da versão antiga, se houver
      b.delete(db.doc("progresso_teste/" + eu.uid)); b.delete(db.doc("alunos_teste/" + eu.uid));
      return b.commit();
    }).then(function () { toast("Dados de teste apagados"); setTimeout(function () { location.href = R; }, 900); }).catch(erro);
  }

  // ---------- partes comuns
  function desenhaBarra() {
    // 18/12 (V31): atalhos no topo fixo da Astra (no celular ficam na barra de baixo)
    if (barra && !document.querySelector(".pt-atalhos")) {
      var AT = [["inicio", "", "Início"], ["disciplinas", "disciplinas/", "Aulas"], ["exercicios", "exercicios/", "Exercícios"], ["jornada", "jornada/", "Modo História"], ["questoes", "questoes/", "Simulados"], ["flashcards", "flashcards/", "Revisar"], ["desempenho", "desempenho/", "Desempenho"]];
      barra.insertAdjacentHTML("beforebegin", '<nav class="pt-atalhos" aria-label="Atalhos">' + AT.map(function (x) { var on = PG === x[0] || (x[0] === "disciplinas" && (PG === "disciplina" || PG === "aula")); return '<a href="' + R + x[1] + '"' + (on ? ' class="on" aria-current="page"' : "") + ">" + x[2] + "</a>"; }).join("") + "</nav>");
    }
    if (!eu) { barra.innerHTML = '<button class="bt" data-entrar>Entrar com Google</button>'; return; }
    var n = noites();
    barra.innerHTML = '<a class="pt-chip" href="' + R + 'conquistas/" title="Noites seguidas estudando"><i>☾</i> ' + n + '</a><a class="pt-chip" href="' + R + 'conquistas/" title="Luz acumulada"><i>✦</i> ' + fmt(luz())
      + '</a><a class="pt-eu" href="' + R + 'conquistas/" title="Suas conquistas"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span></a>";
  }
  function trilha(itens) {
    trilhaEl.innerHTML = itens.map(function (x, i) { return i === itens.length - 1 || !x[1] ? "<span>" + esc(x[0]) + "</span>" : '<a href="' + x[1] + '">' + esc(x[0]) + "</a>"; }).join("<i>›</i>");
  }
  function gate() {
    var na = DISC.length, nl = ORD.reduce(function (s, c) { return s + C[c].aulas.length; }, 0);
    main.innerHTML = '<div class="pt-login"><div><span class="pt-login-logo">' + LOGO.v + '</span><span class="rot">Astra Academy · acesso por convite</span><h2>Entre para <em>estudar</em></h2>'
      + "<p>Física e matemática do básico ao fim da graduação, e" + (ASTRO_LIVRE ? " astronomia" : " um curso de astronomia à parte") + ", com texto, exemplo resolvido e exercício em cada conteúdo. Entre com a sua conta Google: o primeiro acesso passa pela liberação da equipe.</p>"
      + '<button class="bt bt-g" data-entrar><svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.1 6.6 3.6 9 3.6z"/></svg>Entrar com Google</button><a class="pt-login-pl" href="' + R + 'entrar/?criar=1">Criar conta →</a>'
      + '<small>Só usamos seu nome e foto para o ranking da turma. Dá para apagar tudo depois, em Conquistas.</small><a class="pt-login-pl" href="' + R + 'acesso/#planos">Ver planos e valores →</a></div>'
      + '<ul class="pt-login-n"><li><b>' + ORD.length + "</b>áreas</li><li><b>" + na + "</b>disciplinas</li><li><b>" + nl + '</b>conteúdos</li><li><b>8</b>medalhas</li></ul></div>';
  }

  // ---------- catálogo de disciplinas (Início e Disciplinas)
  // ---------- capas das disciplinas: um diagrama em traço fino por assunto, no céu escuro do site (240 × 120)
  function P(f, a, b, n) { var s = ""; for (var k = 0; k <= n; k++) { var x = a + (b - a) * k / n, y = f(x); s += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return s; }
  function seta(x1, y1, x2, y2, cl) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 7, p = function (d) { return (x2 - h * Math.cos(a + d)).toFixed(1) + " " + (y2 - h * Math.sin(a + d)).toFixed(1); };
    return '<path class="' + cl + '" d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + p(.45) + "L" + x2 + " " + y2 + "L" + p(-.45) + '"/>';
  }
  var CAPA = {
    "medidas-figuras-e-espaco": function () { var s = '<path class="k2" d="M36 74H212V96H36z"/>'; for (var k = 1; k < 16; k++) s += '<path class="k1" d="M' + (36 + k * 11) + " 74V" + (k % 5 ? 80 : 86) + '"/>'; return s + '<path class="k1" d="M96 30H150V62H96z"/><circle class="k3" cx="150" cy="30" r="3.4"/>'; },
    "dados-graficos-e-chance": function () { return '<path class="k1" d="M40 96H212"/>' + [34, 52, 26, 60, 44].map(function (h, i) { return '<path class="' + (i === 3 ? "k5r" : "k1") + '" d="M' + (52 + i * 32) + " 96V" + (96 - h) + "h18V96" + '"/>'; }).join(""); },
    "terra-ceu-e-maquinas": function () { return '<circle class="k2" cx="126" cy="62" r="26"/><path class="k1" d="M100 62H152M126 36c-11 14-11 38 0 52M126 36c11 14 11 38 0 52"/><path class="k1" d="M60 84a74 40 0 0 1 132 -44"/><circle class="k3" cx="192" cy="40" r="6"/><circle class="k4" cx="58" cy="34" r="1.6"/><circle class="k4" cx="212" cy="86" r="1.6"/>'; },
    // 17/12 (V16): capas das disciplinas da Escola
    "numeros-naturais-e-as-quatro-operacoes": function () { return '<text class="kt" x="44" y="72">3</text><text class="kt" x="84" y="72">×</text><text class="kt" x="122" y="72">4</text><text class="kt" x="160" y="72">=</text><text class="kt k3t" x="192" y="72">12</text>' + '<path class="k1" d="M40 88H220"/>'; },
    "multiplos-divisores-e-numeros-primos": function () { var s = "", pr = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]; for (var n = 1; n <= 30; n++) { var x = 36 + ((n - 1) % 10) * 19, y = 34 + Math.floor((n - 1) / 10) * 26; s += pr.indexOf(n) >= 0 ? '<circle class="k3" cx="' + x + '" cy="' + y + '" r="3.4"/>' : '<circle class="k4" cx="' + x + '" cy="' + y + '" r="1.1"/>'; } return s; },
    "fracoes-e-numeros-decimais": function () { var s = "", r = 38, cx = 90, cy = 60; for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4 - Math.PI / 2, b = a + Math.PI / 4; s += '<path class="' + (k < 3 ? "k5r" : "k1") + '" d="M' + cx + " " + cy + "L" + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1) + "A" + r + " " + r + " 0 0 1 " + (cx + r * Math.cos(b)).toFixed(1) + " " + (cy + r * Math.sin(b)).toFixed(1) + 'Z"/>'; } return s + '<text class="kt" x="150" y="52">3</text><path class="k2" d="M146 60H172"/><text class="kt" x="150" y="86">8</text>'; },
    "numeros-inteiros-razao-e-proporcao": function () { var s = '<path class="k1" d="M24 70H216"/>'; for (var k = -4; k <= 4; k++) s += '<path class="k1" d="M' + (120 + k * 22) + ' 64V76"/>'; return s + '<circle class="k3" cx="76" cy="70" r="4"/><circle class="k3" cx="164" cy="70" r="4"/><path class="k2" d="M76 58Q120 20 164 58"/><text class="kt sm" x="62" y="100">−2</text><text class="kt sm" x="156" y="100">+2</text>'; },
    "algebra-expressoes-e-equacoes": function () { return '<path class="k1" d="M120 30V96M70 96H170"/><path class="k2" d="M50 44H190"/><path class="k1" d="M70 44L58 70H82ZM170 44L158 70H182Z"/><text class="kt sm" x="56" y="66">x</text><text class="kt sm" x="156" y="66">7</text>'; },
    "geometria-do-ensino-fundamental": function () { return '<path class="k2" d="M60 96H180L60 30Z"/><path class="k1" d="M60 86H70V96"/><circle class="k1" cx="170" cy="46" r="22"/><path class="k1" d="M148 46H192"/>'; },
    "potencias-raizes-e-equacao-do-2o-grau": function () { return '<path class="k1" d="M20 90H220M120 14V110"/><path class="k2" d="' + P(function (x) { return 90 - Math.pow((x - 120) / 30, 2) * 18 + 54; }, 40, 200, 80) + '"/><circle class="k3" cx="69" cy="90" r="3.5"/><circle class="k3" cx="171" cy="90" r="3.5"/>'; },
    "funcoes": function () { return '<path class="k1" d="M20 96H220M40 14V110"/><path class="k1" d="' + P(function (x) { return 96 - (x - 40) * .4; }, 40, 220, 2) + '"/><path class="k2" d="' + P(function (x) { return 30 + Math.pow((x - 130) / 34, 2) * 14; }, 60, 200, 80) + '"/>'; },
    "exponencial-e-logaritmo": function () { return '<path class="k1" d="M20 100H220M40 14V110"/><path class="k2" d="' + P(function (x) { return 100 - 4 * Math.exp((x - 40) / 50); }, 40, 205, 80) + '"/><path class="k1 tr" d="' + P(function (x) { return 100 - 22 * Math.log(1 + (x - 40) / 12); }, 41, 220, 80) + '"/>'; },
    "trigonometria": function () { return '<circle class="k1" cx="70" cy="60" r="36"/><path class="k2" d="M70 60L95.5 34.5V60Z"/><path class="k1" d="M106 60H220"/><path class="k2" d="' + P(function (x) { return 60 - 30 * Math.sin((x - 106) / 18); }, 106, 220, 80) + '"/>'; },
    "matrizes-determinantes-e-sistemas-lineares": function () { var s = '<path class="k1" d="M70 24H60V96H70M170 24H180V96H170"/>'; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) s += '<circle class="' + (i === j ? "k3" : "k4") + '" cx="' + (90 + j * 30) + '" cy="' + (38 + i * 22) + '" r="' + (i === j ? 4 : 1.6) + '"/>'; return s; },
    "geometria-analitica": function () { return '<path class="k1" d="M20 100H220M40 14V110"/><path class="k1" d="M40 100L200 20"/><circle class="k2" cx="150" cy="58" r="28"/><circle class="k3" cx="150" cy="58" r="3"/>'; },
    "numeros-complexos-e-polinomios": function () { return '<path class="k1" d="M30 64H210M120 14V112"/>' + seta(120, 64, 176, 26, "k2") + '<path class="k1 tr" d="M176 26V64M176 26H120"/><path class="k1" d="M140 64A20 20 0 0 0 136.6 52.9"/><circle class="k3" cx="176" cy="26" r="3.5"/>'; },
    "ciencias-primeiros-passos-na-fisica": function () { return '<circle class="k1" cx="120" cy="60" r="10"/><ellipse class="k1" cx="120" cy="60" rx="70" ry="22"/><ellipse class="k2" cx="120" cy="60" rx="70" ry="22" transform="rotate(60 120 60)"/><ellipse class="k1" cx="120" cy="60" rx="70" ry="22" transform="rotate(120 120 60)"/><circle class="k3" cx="120" cy="60" r="4"/>'; },
    "cinematica": function () { var s = '<path class="k1" d="M20 96H220"/>'; for (var k = 0; k < 6; k++) { var x = 30 + k * k * 5.6; s += '<circle class="' + (k === 5 ? "k3" : "k4") + '" cx="' + x + '" cy="80" r="' + (k === 5 ? 6 : 2) + '"/>'; } return s + seta(176, 64, 214, 64, "k2"); },
    "dinamica-as-leis-de-newton": function () { return '<path class="k1" d="M20 92H220"/><path class="k1" d="M96 52H144V92H96Z"/>' + seta(144, 72, 206, 72, "k2") + seta(96, 72, 50, 72, "k1") + seta(120, 92, 120, 112, "k1"); },
    "energia-e-quantidade-de-movimento": function () { return '<path class="k1" d="M20 30Q40 100 120 100T220 30"/><circle class="k3" cx="44" cy="58" r="6"/>' + seta(140, 98, 186, 82, "k2"); },
    "estatica-e-hidrostatica": function () { var s = '<path class="k1" d="M60 30V100H180V30"/><path class="k2" d="M60 52H180"/>'; for (var k = 0; k < 4; k++) s += '<circle class="k4" cx="' + (84 + k * 24) + '" cy="' + (66 + (k % 2) * 16) + '" r="1.6"/>'; return s + '<path class="k1" d="M100 44H140V64H100Z"/>' + seta(120, 64, 120, 34, "k2"); },
    "termologia": function () { return '<path class="k1" d="M110 22A10 10 0 0 1 130 22V74A18 18 0 1 1 110 74Z"/><path class="k2" d="M120 40V84"/><circle class="k3" cx="120" cy="88" r="9"/><path class="k1" d="M140 34H150M140 50H150M140 66H150"/>'; },
    "optica-e-ondas": function () { return '<path class="k1" d="M120 16V104"/><path class="k1" d="M20 60H220"/><path class="k2" d="M30 30L120 60L210 84"/><path class="k1" d="' + P(function (x) { return 30 - 6 * Math.sin((x - 30) / 6); }, 30, 110, 60) + '"/>'; },
    "eletricidade-e-magnetismo": function () { return '<path class="k1" d="M50 30H190V90H50Z"/><path class="k2" d="M90 30L98 22L106 38L114 22L122 38L130 22L138 30"/><path class="k1" d="M44 54V66M56 50V70"/><circle class="k3" cx="190" cy="60" r="7"/>'; },
    "fisica-moderna-no-ensino-medio": function () { return '<circle class="k3" cx="70" cy="60" r="7"/><circle class="k1" cx="70" cy="60" r="22"/><circle class="k1" cx="70" cy="60" r="38"/>' + '<path class="k2" d="' + P(function (x) { return 60 - 10 * Math.sin((x - 120) / 4); }, 120, 200, 120) + '"/>' + seta(200, 60, 220, 60, "k2"); },
    "fundamentos-de-fisica": function () { var s = ""; for (var i = 0; i < 9; i++) for (var j = 0; j < 4; j++) s += '<circle class="k4" cx="' + (40 + i * 20) + '" cy="' + (30 + j * 20) + '" r=".9"/>';
      return s + seta(60, 90, 170, 34, "k2") + seta(60, 90, 170, 90, "k1") + seta(170, 90, 170, 34, "k1") + '<path class="k1 tr" d="M160 90V80H170"/>'; },
    "mecanica-fisica-i": function () { var s = '<path class="k1" d="M20 100H220"/><path class="k1 tr" d="M30 100Q120 -40 210 100"/>';
      for (var k = 1; k < 8; k++) { var t = k / 8, x = 30 + 180 * t, y = 100 - 140 * t * (1 - t); s += '<circle class="k3" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2 + k * .2) + '"/>'; }
      return s + seta(30, 100, 62, 62, "k2"); },
    "oscilacoes-ondas-e-calor-fisica-ii": function () { return '<path class="k1 tr" d="M20 60H220"/>' + '<path class="k1" d="' + P(function (x) { return 60 - 18 * Math.sin((x - 20) / 12); }, 20, 220, 120) + '"/>'
      + '<path class="k2" d="' + P(function (x) { return 60 - 38 * Math.exp(-(x - 20) / 160) * Math.sin((x - 20) / 18); }, 20, 220, 120) + '"/>'; },
    "eletromagnetismo-fisica-iii": function () { var s = ""; for (var k = -3; k <= 3; k++) if (k) s += '<path class="' + (Math.abs(k) === 1 ? "k2" : "k1") + '" d="M78 60Q120 ' + (60 + k * 26) + ' 162 60"/>';
      return s + '<path class="k1" d="M30 60H78M162 60H210"/><circle class="k3" cx="78" cy="60" r="7"/><circle class="k5" cx="162" cy="60" r="7"/>'; },
    "fisica-moderna-fisica-iv": function () { return [0, 60, 120].map(function (r, i) { return '<ellipse class="' + (i ? "k1" : "k2") + '" cx="120" cy="60" rx="74" ry="20" transform="rotate(' + r + ' 120 60)"/>'; }).join("")
      + '<circle class="k3" cx="120" cy="60" r="6"/><circle class="k4" cx="194" cy="60" r="3"/>'; },
    "fisica-avancada-analitica-quantica-e-estatistica": function () { var g = function (x) { return Math.exp(-Math.pow((x - 120) / 38, 2)); };
      return '<path class="k1" d="M20 92H220"/><path class="k1 tr" d="' + P(function (x) { return 92 - 62 * g(x); }, 20, 220, 100) + '"/><path class="k2" d="' + P(function (x) { return 92 - 62 * g(x) * (0.5 + 0.5 * Math.cos((x - 120) / 5)); }, 20, 220, 260) + '"/>'; },
    "pre-calculo": function () { var a = -0.65, x = 120 + 40 * Math.cos(a), y = 60 + 40 * Math.sin(a);
      return '<path class="k1" d="M60 60H180M120 12V108"/><circle class="k1" cx="120" cy="60" r="40"/><path class="k2" d="M120 60L' + x.toFixed(1) + " " + y.toFixed(1) + '"/><path class="k1 tr" d="M' + x.toFixed(1) + " " + y.toFixed(1) + "V60M" + x.toFixed(1) + " " + y.toFixed(1) + 'H120"/><path class="k2" d="M134 60A14 14 0 0 0 ' + (120 + 14 * Math.cos(a)).toFixed(1) + " " + (60 + 14 * Math.sin(a)).toFixed(1) + '"/><circle class="k3" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.5"/>'; },
    "calculo-i": function () { var f = function (x) { return 70 - 34 * Math.sin((x - 30) / 34); }, x0 = 118, d = -Math.cos((x0 - 30) / 34);
      return '<path class="k1" d="M20 104H220M30 112V14"/><path class="k1" d="' + P(f, 30, 215, 120) + '"/><path class="k2" d="M' + (x0 - 60) + " " + (f(x0) - 60 * d).toFixed(1) + "L" + (x0 + 60) + " " + (f(x0) + 60 * d).toFixed(1) + '"/><circle class="k3" cx="' + x0 + '" cy="' + f(x0).toFixed(1) + '" r="3.5"/>'; },
    "calculo-ii-e-iii": function () { var f = function (x) { return 100 - 64 * Math.exp(-Math.pow((x - 125) / 55, 2)); }, s = '<path class="k1" d="M20 100H220"/>';
      for (var x = 45; x < 205; x += 16) s += '<path class="k5r" d="M' + x + " 100V" + f(x + 8).toFixed(1) + "H" + (x + 16) + 'V100"/>';
      return s + '<path class="k1" d="' + P(f, 20, 220, 100) + '"/>'; },
    "algebra-linear": function () { var s = "", u = [26, -9], v = [9, 22], o = [70, 88];
      for (var i = -2; i <= 5; i++) s += '<path class="k1 fino" d="M' + (o[0] + i * u[0] - 3 * v[0]) + " " + (o[1] + i * u[1] - 3 * v[1]) + "L" + (o[0] + i * u[0] + 1 * v[0]) + " " + (o[1] + i * u[1] + 1 * v[1]) + '"/>';
      for (var j = -3; j <= 1; j++) s += '<path class="k1 fino" d="M' + (o[0] - 2 * u[0] + j * v[0]) + " " + (o[1] - 2 * u[1] + j * v[1]) + "L" + (o[0] + 5 * u[0] + j * v[0]) + " " + (o[1] + 5 * u[1] + j * v[1]) + '"/>';
      return s + '<path class="k5" d="M70 88L96 79L105 101L79 110Z" opacity=".35"/>' + seta(70, 88, 122, 70, "k2") + seta(70, 88, 79, 110, "k2"); },
    "equacoes-diferenciais": function () { var s = ""; for (var x = 30; x <= 210; x += 18) for (var y = 22; y <= 100; y += 16) { var m = (y - 60) / 40 - (x - 120) / 160, a = Math.atan(m), dx = 5 * Math.cos(a), dy = 5 * Math.sin(a);
        s += '<path class="k1 fino" d="M' + (x - dx).toFixed(1) + " " + (y - dy).toFixed(1) + "L" + (x + dx).toFixed(1) + " " + (y + dy).toFixed(1) + '"/>'; }
      return s + '<path class="k2" d="' + P(function (x) { return 60 + 30 * Math.sin((x - 20) / 50) - (x - 120) / 8; }, 20, 220, 80) + '"/>'; },
    "metodos-matematicos": function () { var sq = function (x) { return Math.sin((x - 20) / 20) >= 0 ? 36 : 84; }, fo = function (x) { var t = (x - 20) / 20, s = 0; for (var k = 1; k <= 7; k += 2) s += Math.sin(k * t) / k; return 60 - 30 * s; };
      return '<path class="k1 tr" d="' + P(sq, 20, 220, 400) + '"/><path class="k2" d="' + P(fo, 20, 220, 240) + '"/>'; },
    "astronomia-de-posicao": function () { return '<circle class="k1" cx="120" cy="60" r="46"/><ellipse class="k1" cx="120" cy="60" rx="46" ry="12"/><ellipse class="k1 tr" cx="120" cy="60" rx="15" ry="46"/><ellipse class="k2" cx="120" cy="60" rx="46" ry="12" transform="rotate(-23 120 60)"/><circle class="k3" cx="162" cy="43" r="3.5"/><path class="k1" d="M120 6V14M120 106V114"/>'; },
    "mecanica-celeste": function () { var e = function (t) { return [120 + 82 * Math.cos(t), 60 + 38 * Math.sin(t)]; }, A = e(-.35), Bp = e(.35), Cq = e(2.6), D = e(3.1);
      return '<path class="k5r" d="M51 60L' + A.join(" ") + "A82 38 0 0 1 " + Bp.join(" ") + 'Z"/><path class="k5r" d="M51 60L' + Cq.join(" ") + "A82 38 0 0 1 " + D.join(" ") + 'Z"/><ellipse class="k1" cx="120" cy="60" rx="82" ry="38"/><circle class="k3" cx="51" cy="60" r="6"/><circle class="k4" cx="' + A[0].toFixed(1) + '" cy="' + A[1].toFixed(1) + '" r="3"/>'; },
    "radiacao-e-estrelas": function () { var B = function (l, T) { return 1 / (Math.pow(l, 5) * (Math.exp(14388 / (l * T)) - 1)); }, mx = B(2898 / 7000, 7000), s = '<path class="k1" d="M20 104H220M20 112V14"/>';
      [3500, 5000, 7000].forEach(function (T, i) { s += '<path class="' + (i === 2 ? "k2" : "k1") + '" d="' + P(function (x) { return 104 - 82 * B(0.1 + (x - 20) / 200 * 2.4, T) / mx; }, 21, 220, 160) + '"/>'; });
      return s; },
    // 16/12: capas das disciplinas que ainda usavam a galáxia genérica
    "optica": function () { var s = '<path class="k1" d="M20 60H220"/><ellipse class="k2" cx="120" cy="60" rx="9" ry="42"/>';
      [-24, -12, 0, 12, 24].forEach(function (y) { s += '<path class="k1" d="M20 ' + (60 + y) + 'H120L196 60"/>'; }); return s + '<circle class="k3" cx="196" cy="60" r="3.5"/>'; },
    "fisica-experimental": function () { var s = '<path class="k1" d="M30 100H220M30 100V14"/>', pts = [[50, 86], [74, 77], [98, 70], [122, 58], [146, 52], [170, 40], [194, 33]];
      pts.forEach(function (q, i) { s += '<path class="k1 fino" d="M' + q[0] + " " + (q[1] - 7 - i % 2 * 3) + "V" + (q[1] + 7 + i % 2 * 3) + '"/><circle class="k3" cx="' + q[0] + '" cy="' + q[1] + '" r="3"/>'; }); return s + '<path class="k2" d="M40 92L206 28"/>'; },
    "circuitos-eletricos": function () { var z = "M86 30"; for (var i = 0; i < 8; i++) z += "L" + (92 + i * 8) + " " + (i % 2 ? 38 : 22); z += "L160 30";
      return '<path class="k1" d="M40 30H86M160 30H200V90H134M106 90H40V68M40 52V30"/><path class="k2" d="' + z + '"/><path class="k2" d="M106 76V104M134 76V104"/><path class="k1" d="M28 52H52M34 68H46"/><circle class="k3" cx="200" cy="60" r="3"/>'; },
    "termodinamica": function () { return '<path class="k1" d="M30 104H220M30 104V14"/><path class="k2" d="M60 30Q120 34 180 70"/><path class="k1" d="M180 70L170 96Q110 88 70 52Z"/><path class="k2" d="M60 30L70 52"/><circle class="k3" cx="60" cy="30" r="3"/><circle class="k3" cx="180" cy="70" r="3"/><circle class="k4" cx="170" cy="96" r="3"/><circle class="k4" cx="70" cy="52" r="3"/>'; },
    "mecanica-dos-fluidos": function () { var s = '<path class="k1" d="M20 26C80 26 100 46 120 46S160 26 220 26M20 94C80 94 100 74 120 74S160 94 220 94"/>';
      [40, 52, 60, 68, 80].forEach(function (y, i) { var a = (y - 60) * 0.55; s += '<path class="' + (i === 2 ? "k2" : "k1 fino") + '" d="M20 ' + y + "C80 " + y + " 100 " + (60 + a) + " 120 " + (60 + a) + "S160 " + y + " 220 " + y + '"/>'; }); return s; },
    "geometria-plana-e-espacial": function () { return '<path class="k1" d="M70 96L120 24L170 96Z"/><path class="k1 tr" d="M120 24V96"/><path class="k2" d="M70 96L120 76L170 96"/><path class="k1 tr" d="M70 96L120 116"/><circle class="k3" cx="120" cy="24" r="3.5"/><circle class="k1" cx="120" cy="80" r="16" opacity=".5"/>'; },
    "combinatoria-probabilidade-e-sequencias": function () { var s = "", lv = [[120, 20]];
      for (var n = 0; n < 3; n++) { var nv = []; lv.forEach(function (q, i) { [-1, 1].forEach(function (d) { var x = q[0] + d * 44 / (n + 1), y = q[1] + 32; s += '<path class="' + (n === 2 && i === 0 && d < 0 ? "k2" : "k1") + '" d="M' + q[0] + " " + q[1] + "L" + x + " " + y + '"/>'; nv.push([x, y]); }); }); lv = nv; }
      lv.forEach(function (q, i) { s += '<circle class="' + (i ? "k4" : "k3") + '" cx="' + q[0] + '" cy="' + q[1] + '" r="3"/>'; }); return s + '<circle class="k3" cx="120" cy="20" r="3.5"/>'; },
    "probabilidade-e-estatistica": function () { var g = function (x) { return 100 - 70 * Math.exp(-Math.pow((x - 120) / 34, 2) / 2); }, s = '<path class="k1" d="M20 100H220"/>';
      for (var x = 40; x < 200; x += 14) s += '<path class="k5r" d="M' + x + " 100V" + (g(x + 7) + 6 * Math.sin(x)).toFixed(1) + "H" + (x + 14) + 'V100"/>';
      return s + '<path class="k2" d="' + P(g, 20, 220, 120) + '"/><path class="k1 tr" d="M120 100V30"/>'; },
    "calculo-numerico": function () { var f = function (x) { return 96 - 0.004 * Math.pow(x - 40, 2); }, s = '<path class="k1" d="M20 60H220"/><path class="k1" d="' + P(f, 30, 215, 100) + '"/>', x = 200;
      for (var k = 0; k < 3; k++) { var y = f(x), d = -0.008 * (x - 40), x2 = x - (y - 60) / d; s += '<path class="k2" d="M' + x.toFixed(1) + " " + y.toFixed(1) + "L" + x2.toFixed(1) + ' 60"/><path class="k1 tr" d="M' + x2.toFixed(1) + " 60V" + f(x2).toFixed(1) + '"/><circle class="k3" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3"/>'; x = x2; }
      return s; },
    "relatividade-geral-e-ondas-gravitacionais": function () { var s = ""; for (var j = 0; j < 7; j++) { var y0 = 22 + j * 13; s += '<path class="k1 fino" d="' + P(function (x) { return y0 + 34 * Math.exp(-Math.pow((x - 120) / 36, 2)) * (1 - Math.abs(j - 3) / 6); }, 20, 220, 80) + '"/>'; }
      for (var i = 0; i < 9; i++) { var x0 = 20 + i * 25; s += '<path class="k1 fino" d="' + P(function (y) { return x0 + (120 - x0) * 0.25 * Math.exp(-Math.pow((y - 60) / 30, 2)); }, 16, 104, 40).replace(/([ML])([\d.]+) ([\d.]+)/g, function (_, c, a, b) { return c + b + " " + a; }) + '"/>'; }
      return s + '<circle class="k3" cx="120" cy="66" r="7"/>'; },
    "galaxias-e-cosmologia": function () { var s = ""; for (var arm = 0; arm < 2; arm++) { var d = ""; for (var t = 0; t <= 9.4; t += .12) { var r = 4 * Math.exp(.3 * t), a = t + arm * Math.PI; d += (t ? "L" : "M") + (120 + r * Math.cos(a)).toFixed(1) + " " + (60 + .5 * r * Math.sin(a)).toFixed(1); } s += '<path class="' + (arm ? "k1" : "k2") + '" d="' + d + '"/>'; }
      return s + '<circle class="k3" cx="120" cy="60" r="5"/>'; }
  };
  var ITENS_V13 = ["fundamentos-de-fisica", "geometria-plana-e-espacial", "combinatoria-probabilidade-e-sequencias"];  // 17/12: disciplinas da Escola com objeto ilustrado
  // ---------- 28/12 (V82): CAPAS CHAPADAS. Um desenho por assunto (120 × 120), cor lisa do ano ou da área, sem gradiente.
  // classes: a = traço, b = traço fino, f = cor de destaque, w = branco, s = cor do traço cheia. MOTIVO[nome]() devolve o miolo do SVG.
  var MV = (function () {
    var a = function (d) { return '<path class="a" d="' + d + '"/>'; }, b = function (d) { return '<path class="b" d="' + d + '"/>'; }, f = function (d) { return '<path class="f" d="' + d + '"/>'; }, w = function (d) { return '<path class="w" d="' + d + '"/>'; };
    var c = function (x, y, r, k) { return '<circle class="' + (k || "a") + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }, e = function (x, y, rx, ry, k, t) { return '<ellipse class="' + (k || "a") + '" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"' + (t ? ' transform="rotate(' + t + " " + x + " " + y + ')"' : "") + "/>"; };
    var r = function (x, y, l, h, k, q) { return '<rect class="' + (k || "a") + '" x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="' + (q || 0) + '"/>'; };
    var t = function (x, y, s, v, k) { return '<text class="' + (k || "t") + '" x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle">' + v + "</text>"; };
    var g = function (fn, x1, x2, k) { return '<path class="' + (k || "a") + '" d="' + P(fn, x1, x2, 60) + '"/>'; };
    var v = function (x1, y1, x2, y2, k) { return seta(x1, y1, x2, y2, k || "a"); };
    var ex = b("M14 102H108M22 12V108"), S = Math.sin, C_ = Math.cos, rg = function (n, fn) { var s = ""; for (var i = 0; i < n; i++) s += fn(i); return s; };
    var pol = function (n, cx, cy, q, o) { return rg(n, function (i) { var z = (o || -Math.PI / 2) + i * 2 * Math.PI / n; return (i ? "L" : "M") + (cx + q * C_(z)).toFixed(1) + " " + (cy + q * S(z)).toFixed(1); }) + "Z"; };
    return {
      regua: function () { return '<g transform="rotate(-35 60 60)">' + r(6, 44, 108, 32, "w", 4) + rg(9, function (i) { return a("M" + (16 + i * 11) + " 44v" + (i % 2 ? 9 : 15)); }) + "</g>"; },
      vetores: function () { return b("M48 34L100 22M76 84L100 22") + v(24, 96, 48, 36) + v(24, 96, 76, 84) + v(24, 96, 98, 25, "a g") + c(24, 96, 6, "f"); },
      parabola: function () { return b("M8 100H112") + '<path class="a tr" d="M14 100Q60 -40 106 100"/>' + rg(5, function (i) { var q = (i + 1) / 6; return c(14 + 92 * q, 100 - 280 * q * (1 - q), 4.4, i === 2 ? "f" : "s"); }) + v(14, 100, 32, 66); },
      movimento: function () { return a("M8 92H112") + rg(5, function (i) { return c(14 + i * i * 5.4, 78, i === 4 ? 12 : 4, i === 4 ? "f" : "s"); }) + v(66, 44, 106, 44) + b("M30 34H56M22 48H50M36 60H58"); },
      reta: function () { return v(6, 66, 114, 66) + rg(7, function (i) { return a("M" + (18 + i * 14) + " 58v16"); }) + c(32, 66, 6.5, "f") + c(74, 66, 6.5, "w") + b("M32 52Q53 20 74 52") + t(60, 98, 17, "0"); },
      plano: function () { return w("M10 100H110L110 40Z") + '<g transform="rotate(-31 62 62)">' + r(46, 44, 30, 24, "f", 3) + "</g>" + v(58, 52, 30, 69) + b("M34 100a26 26 0 0 0-3-13"); },
      forca: function () { return a("M8 96H112") + r(40, 56, 40, 40, "f", 4) + v(80, 76, 112, 76) + v(40, 76, 10, 76) + v(60, 56, 60, 18) + v(60, 96, 60, 116); },
      polia: function () { return a("M30 12H90M60 12V26") + c(60, 42, 17, "w") + c(60, 42, 4, "s") + a("M43 42V74M77 42V88") + r(30, 74, 26, 22, "f", 3) + r(66, 88, 22, 18, "w", 3); },
      mola: function () { return a("M24 12H96M60 12V20L78 27L42 36L78 45L42 54L78 63L60 70V76") + r(40, 76, 40, 30, "f", 4) + b("M100 66V106M94 72L100 64L106 72M94 100L100 108L106 100"); },
      pendulo: function () { return a("M26 14H94M60 14L88 84") + '<path class="b tr" d="M60 14V96M60 14L32 84M32 84Q60 104 88 84"/>' + c(88, 86, 13, "f") + c(60, 14, 4, "s"); },
      colisao: function () { return a("M8 88H112") + c(34, 68, 18, "f") + c(86, 72, 14, "w") + v(20, 34, 48, 34) + v(100, 34, 78, 34) + b("M60 44V54M52 48L56 55M68 48L64 55"); },
      alavanca: function () { return w("M60 72L44 102H76Z") + a("M8 84L112 56") + r(12, 54, 26, 26, "f", 3) + c(100, 45, 12, "w") + b("M8 102H112"); },
      energia: function () { return a("M8 24Q24 100 58 100T112 40") + c(20, 48, 10, "f") + '<path class="b tr" d="M20 48H104"/>' + v(66, 84, 92, 68); },
      raio: function () { return f("M68 6L24 68H54L46 114L96 48H64Z"); },
      satelite: function () { return c(60, 60, 20, "f") + e(60, 60, 50, 26, "a", -24) + c(105, 38, 7, "w") + b("M42 54Q60 64 78 54"); },
      kepler: function () { return e(60, 60, 52, 34, "a") + f("M28 60L20 38.5A52 34 0 0 0 20 81.500Z") + '<path class="f" d="M28 60L98 37A52 34 0 0 1 105 43Z"/>' + c(28, 60, 9, "s") + c(105, 43, 6, "w"); },
      engrena: function () { var h = function (x, y, q, n, k) { return rg(n, function (i) { return '<rect class="' + k + '" x="' + (x - 4.500) + '" y="' + (y - q - 7) + '" width="9" height="12" rx="1.500" transform="rotate(' + 360 * i / n + " " + x + " " + y + ')"/>'; }) + c(x, y, q, k) + c(x, y, q * .36, "w"); }; return h(44, 48, 25, 9, "f") + h(86, 86, 17, 7, "w"); },
      onda: function () { return b("M6 60H114") + g(function (x) { return 60 - 30 * S((x - 6) / 17.2); }, 6, 114) + c(33, 30, 5.500, "f") + v(66, 14, 100, 14, "b"); },
      ondas: function () { return g(function (x) { return 60 - 18 * S((x - 6) / 8.6); }, 6, 114, "b") + g(function (x) { return 60 - 34 * S((x - 6) / 17.2); }, 6, 114) + c(60, 60, 5, "f"); },
      corda: function () { return a("M10 20V100M110 20V100") + g(function (x) { return 60 - 30 * S((x - 10) / 15.92); }, 10, 110) + '<path class="b tr" d="' + P(function (x) { return 60 + 30 * S((x - 10) / 15.92); }, 10, 110, 60) + '"/>' + c(60, 60, 5, "f"); },
      som: function () { return w("M12 46H32L56 24V96L32 74H12Z") + a("M70 44Q82 60 70 76M84 32Q104 60 84 88") + b("M98 22Q122 60 98 98"); },
      empuxo: function () { return f("M14 58Q26 50 37 58T60 58T83 58T106 58V106H14Z") + a("M14 26V106H106V26") + r(42, 40, 36, 32, "w", 3) + v(60, 72, 60, 22); },
      prensa: function () { return f("M14 60H38V84H66V60H106V106H14Z") + a("M14 30V106H106V30M38 30V84H66V30") + a("M14 56H38M66 56H106") + v(26, 14, 26, 48) + v(86, 48, 86, 14); },
      tubo: function () { return f("M6 34H36L52 48H72L88 34H114V86H88L72 72H52L36 86H6Z") + b("M10 60H34M10 48H32M10 72H32") + v(44, 60, 80, 60) + v(90, 60, 112, 60); },
      termometro: function () { return '<rect class="w" x="48" y="8" width="24" height="76" rx="12"/>' + c(60, 92, 19, "f") + a("M60 92V40") + b("M80 24H94M80 38H90M80 52H94M80 66H90"); },
      chama: function () { return f("M60 8C66 32 94 44 94 76A34 34 0 0 1 26 76C26 60 38 54 42 38C50 44 52 50 52 56C62 44 62 26 60 8Z") + w("M60 64C64 76 76 80 76 92A16 16 0 0 1 44 92C44 82 56 78 60 64Z"); },
      gas: function () { return r(20, 34, 80, 74, "w", 4) + a("M10 34H110M60 34V10M44 10H76") + rg(8, function (i) { return c([36, 62, 86, 44, 74, 32, 58, 88][i], [52, 48, 60, 72, 80, 92, 96, 94][i], 5, i % 3 ? "s" : "f"); }); },
      pv: function () { return ex + f("M36 30Q46 52 92 60L92 86Q48 78 36 56Z") + a("M36 30Q46 52 92 60L92 86Q48 78 36 56Z") + v(52, 47, 64, 53, "a"); },
      cargas: function () { return b("M34 60Q60 10 86 60M34 60Q60 110 86 60M34 60Q60 34 86 60M34 60Q60 86 86 60M34 60H86M34 60L8 34M34 60L8 86M86 60L112 34M86 60L112 86") + c(32, 60, 15, "f") + c(88, 60, 15, "w") + a("M25 60H39M32 53V67M81 60H95"); },
      capacitor: function () { return a("M8 60H46M74 60H112") + r(42, 22, 8, 76, "s", 2) + r(70, 22, 8, 76, "f", 2) + b("M53 34H67M53 47H67M53 60H67M53 73H67M53 86H67"); },
      circuito: function () { return a("M22 58V28H40L45 18L55 38L65 18L75 38L80 28H98V96H22V74") + a("M10 58H34M15 74H29") + c(98, 62, 12, "f") + a("M90 54L106 70M106 54L90 70"); },
      lampada: function () { return f("M60 10A32 32 0 0 1 78 68Q74 74 74 82H46Q46 74 42 68A32 32 0 0 1 60 10Z") + a("M48 92H72M52 102H68M52 82V60L60 52L68 60V82"); },
      ima: function () { return f("M22 24H46V62A14 14 0 0 0 74 62V24H98V62A38 38 0 0 1 22 62Z") + w("M22 24H46V42H22ZM74 24H98V42H74Z") + b("M34 14V6M60 20V6M86 14V6"); },
      bobina: function () { return a("M6 60H24M96 60H114") + rg(5, function (i) { return e(32 + i * 14, 60, 9, 28, i === 2 ? "f" : "a"); }) + v(24, 104, 96, 104) + b("M24 16H96"); },
      em: function () { return g(function (x) { return 60 - 34 * S((x - 8) / 15); }, 8, 102) + rg(6, function (i) { var x = 18 + i * 14; return b("M" + x + " 60V" + (60 - 34 * S((x - 8) / 15)).toFixed(1)); }) + v(6, 60, 114, 60) + c(31.5, 26, 5, "f"); },
      espelho: function () { return a("M10 92H110") + b("M16 100L24 92M34 100L42 92M52 100L60 92M70 100L78 92M88 100L96 92") + '<path class="b tr" d="M60 92V16"/>' + v(16, 24, 58, 88) + v(60, 92, 102, 28) + f("M60 92L49 74A21 21 0 0 1 71 74Z"); },
      prisma: function () { return w("M60 18L104 94H16Z") + a("M4 74L40 58") + '<path class="f" d="M40 58L82 56L116 66V96L82 56Z"/>' + b("M82 56L116 76M82 56L116 86"); },
      lente: function () { return f("M60 12Q82 60 60 108Q38 60 60 12Z") + b("M6 60H114") + a("M6 34H60L112 84M6 86H60L112 36"); },
      olho: function () { return w("M6 60Q60 4 114 60Q60 116 6 60Z") + c(60, 60, 22, "f") + c(60, 60, 9, "s"); },
      fendas: function () { return r(46, 8, 7, 34, "s") + r(46, 52, 7, 16, "s") + r(46, 78, 7, 34, "s") + b("M10 20V100M22 20V100M34 20V100M53 47m14-18a24 24 0 0 1 0 36M53 73m14-18a24 24 0 0 1 0 36M53 47m28-28a40 40 0 0 1 0 56M53 73m28-28a40 40 0 0 1 0 56") + rg(5, function (i) { return r(106, 16 + i * 19, 7, [6, 9, 13, 9, 6][i], "f", 2); }); },
      polariza: function () { return a("M6 60H114") + c(40, 60, 26, "w") + b("M28 42V78M36 36V84M44 36V84M52 42V78") + '<g transform="rotate(50 88 60)">' + c(88, 60, 18, "f") + b("M82 46V74M88 44V76M94 46V74") + "</g>"; },
      laser: function () { return r(8, 44, 40, 32, "w", 5) + a("M48 60H88") + '<path class="f" d="' + pol(12, 94, 60, 13) + '"/>' + b("M94 38V28M94 92V82M110 44L116 38M110 76L116 82"); },
      pontos: function () { return ex + a("M24 92L104 26") + rg(6, function (i) { return c(34 + i * 13, 84 - i * 10.5 + (i % 2 ? 7 : -6), 5, i % 2 ? "f" : "w"); }); },
      relatorio: function () { return w("M28 10H76L94 28V110H28Z") + a("M76 10V28H94") + b("M40 42H82M40 54H82M40 66H64") + r(42, 84, 8, 14, "f") + r(56, 76, 8, 22, "f") + r(70, 80, 8, 18, "f"); },
      fasor: function () { return c(60, 60, 44) + b("M10 60H110M60 10V110") + v(60, 60, 92, 30) + v(60, 60, 34, 32) + f("M60 60L75 46A21 21 0 0 0 45 45Z"); },
      filtro: function () { return ex + f("M22 40H62Q78 42 90 102H22Z") + a("M22 40H62Q78 42 90 102") + '<path class="b tr" d="M70 20V102"/>'; },
      asa: function () { return f("M8 66Q24 34 60 44T114 72Q60 82 8 66Z") + a("M8 66Q24 34 60 44T114 72Q60 82 8 66Z") + b("M4 40Q34 14 114 48M4 92Q50 96 114 90") + v(48, 40, 48, 8); },
      relogio: function () { return c(60, 60, 46, "w") + rg(12, function (i) { var z = i * Math.PI / 6; return b("M" + (60 + 38 * C_(z)).toFixed(1) + " " + (60 + 38 * S(z)).toFixed(1) + "L" + (60 + 43 * C_(z)).toFixed(1) + " " + (60 + 43 * S(z)).toFixed(1)); }) + f("M60 60V24A36 36 0 0 1 93 46Z") + a("M60 28V60L84 72") + c(60, 60, 4.500, "s"); },
      foto: function () { return r(14, 86, 92, 18, "w", 3) + g(function (x) { return x * 1.15 + 2 + 6 * S(x / 2.4); }, 14, 56) + c(56, 80, 6, "s") + v(62, 74, 94, 28) + c(98, 22, 9, "f") + a("M93.500 22H102.500"); },
      atomo: function () { return e(60, 60, 52, 18) + e(60, 60, 52, 18, "a", 60) + e(60, 60, 52, 18, "a", 120) + c(60, 60, 10, "f") + c(110, 56, 5, "s"); },
      bohr: function () { return c(60, 60, 50, "b") + c(60, 60, 34, "a") + c(60, 60, 18, "b") + c(60, 60, 9, "f") + c(84, 36, 6.500, "w") + v(92, 28, 112, 10); },
      espectro: function () { return r(8, 34, 104, 52, "w", 4) + rg(8, function (i) { return r([18, 26, 40, 52, 58, 74, 88, 100][i], 34, [3, 5, 3, 3, 7, 4, 3, 5][i], 52, i % 3 === 1 ? "f" : "s"); }); },
      nucleo: function () { return rg(7, function (i) { var z = i * Math.PI / 3; return i === 6 ? c(52, 60, 11, "f") : c(52 + 21 * C_(z), 60 + 21 * S(z), 11, i % 2 ? "f" : "w"); }) + v(84, 44, 112, 20) + v(86, 62, 114, 62) + v(84, 78, 110, 100); },
      particulas: function () { return rg(12, function (i) { var x = i % 4, y = (i - x) / 4; return r(14 + x * 24, 24 + y * 26, 20, 22, x === 3 ? "f" : "w", 4); }) + c(60, 14, 0, "s"); },
      psi: function () { return a("M18 14V104H102V14") + g(function (x) { return 84 - 12 * S((x - 18) * Math.PI / 84); }, 18, 102) + g(function (x) { return 58 - 14 * S((x - 18) * Math.PI / 42); }, 18, 102, "b") + t(60, 44, 34, "ψ", "tf"); },
      hamilton: function () { return c(60, 60, 50, "b") + e(60, 60, 38, 26) + e(60, 60, 20, 13, "b") + v(60, 34, 72, 35) + c(60, 60, 5, "f") + b("M6 60H114M60 6V114"); },
      boltz: function () { return rg(5, function (i) { var n = [6, 4, 3, 2, 1][i], y = 100 - i * 20; return b("M12 " + y + "H108") + rg(n, function (k) { return c(20 + k * 14, y - 7, 5.500, i ? "w" : "f"); }); }); },
      balanca: function () { return a("M60 20V102M36 102H84M16 34H104") + w("M4 70A16 16 0 0 0 36 70Z") + w("M84 70A16 16 0 0 0 116 70Z") + b("M20 34L6 70M20 34L34 70M100 34L86 70M100 34L114 70") + r(12, 54, 16, 16, "f", 3) + c(100, 62, 8, "f") + c(60, 20, 5, "s"); },
      venn: function () { return '<path class="f" d="M60 32.500A33 33 0 0 1 60 87.500A33 33 0 0 1 60 32.500Z"/>' + c(42, 60, 33) + c(78, 60, 33); },
      funcao: function () { return e(30, 60, 20, 42, "w") + e(90, 60, 20, 42, "w") + c(30, 40, 4, "s") + c(30, 62, 4, "s") + c(30, 82, 4, "s") + c(90, 48, 5, "f") + c(90, 74, 5, "f") + v(36, 41, 82, 47) + v(36, 62, 82, 50) + v(36, 81, 82, 75); },
      afim: function () { return ex + a("M22 86L104 24") + f("M54 62H78V44Z") + b("M54 62H78V44") + c(22, 86, 5, "f"); },
      quadratica: function () { return ex + g(function (x) { return 28 + 70 * Math.pow((x - 64) / 38, 2); }, 26, 102) + c(64, 28, 5.500, "f") + '<path class="b tr" d="M64 28V102"/>'; },
      bhaskara: function () { return b("M8 76H112") + g(function (x) { return 100 - Math.pow((x - 60) / 40, 2) * 78; }, 18, 102) + c(38.5, 76, 6.500, "f") + c(81.5, 76, 6.500, "f") + t(60, 40, 26, "x²"); },
      modular: function () { return ex + a("M24 28L62 90L102 26") + c(62, 90, 5.500, "f"); },
      polinomio: function () { return b("M8 62H112") + g(function (x) { var u = (x - 60) / 26; return 62 - 24 * (u * u * u - 2.6 * u); }, 14, 106) + rg(3, function (i) { return c([18, 60, 102][i], 62, 5.500, "f"); }); },
      expo: function () { return ex + g(function (x) { return 100 - 4 * Math.exp((x - 22) / 26); }, 22, 102) + rg(4, function (i) { var h = 6 * Math.pow(2, i); return r(28 + i * 18, 102 - h, 11, h, "f", 2); }); },
      log: function () { return ex + g(function (x) { return 98 - 28 * Math.log(1 + (x - 24) / 5); }, 24, 108) + '<path class="b tr" d="M56 98V41H22"/>' + c(56, 42.5, 5.500, "f"); },
      ciclo: function () { return b("M6 60H114M60 6V114") + c(60, 60, 44) + f("M60 60H91V29Z") + a("M60 60H91V29Z") + c(91, 29, 5.500, "w"); },
      seno: function () { return b("M6 60H114M16 14V106") + g(function (x) { return 60 - 32 * S((x - 16) / 15); }, 16, 110) + g(function (x) { return 60 - 32 * C_((x - 16) / 15); }, 16, 110, "b") + c(39.5, 28, 5.500, "f"); },
      pitagoras: function () { return r(24, 76, 38, 32, "w") + r(4, 50, 20, 26, "w") + '<path class="f" d="M24 50L62 76L88 38L50 12Z"/>' + a("M24 50V76H62Z") + b("M24 69H31V76"); },
      triret: function () { return w("M18 98H104L104 28Z") + a("M94 98V88H104") + f("M18 98H44A26 26 0 0 0 38.200 82Z") + t(58, 90, 15, "θ"); },
      semelha: function () { return w("M10 100H76L52 22Z") + '<path class="f" d="M10 100H43L31 61Z"/>' + b("M31 61H64") + w("M84 100H112L102 66Z"); },
      angulos: function () { return a("M8 40H112M8 84H112M30 110L90 12") + f("M48.400 84L58.800 67A20 20 0 0 1 68.400 84Z") + f("M75.300 40L85.700 23A20 20 0 0 1 95.300 40Z"); },
      triquad: function () { return w("M34 14L62 58H6Z") + r(66, 20, 42, 42, "f") + w("M22 70H86L104 106H8Z"); },
      area: function () { return r(16, 26, 88, 66, "w") + rg(12, function (i) { return i % 5 === 0 || i === 3 || i === 7 ? r(16 + (i % 4) * 22, 26 + Math.floor(i / 4) * 22, 22, 22, "f") : ""; }) + b("M38 26V92M60 26V92M82 26V92M16 48H104M16 70H104") + r(16, 26, 88, 66); },
      poligono: function () { return w(pol(6, 60, 60, 48)) + b("M60 12V108M18.400 36L101.600 84M101.600 36L18.400 84") + f("M60 60L60 12L101.600 36Z"); },
      circulo: function () { return c(60, 60, 46, "w") + f("M60 60H106A46 46 0 0 0 83 20.200Z") + a("M60 60H106M60 60L83 20.200") + c(60, 60, 4.500, "s"); },
      tangente: function () { return c(54, 66, 38, "w") + a("M20 8L116 60") + v(54, 66, 72, 34, "b") + c(73, 36, 5.500, "f") + c(54, 66, 4, "s"); },
      cubo: function () { return w("M60 10L104 34V84L60 110L16 84V34Z") + f("M60 60L104 34V84L60 110Z") + a("M16 34L60 60L104 34M60 60V110"); },
      piramide: function () { return w("M60 10L108 88L70 108L12 84Z") + f("M60 10L108 88L70 108Z") + a("M60 10L70 108") + '<path class="b tr" d="M12 84L56 72L108 88M60 10L56 72"/>'; },
      cilindro: function () { return w("M24 28V92A36 13 0 0 0 96 92V28Z") + e(60, 28, 36, 13, "f") + '<path class="b tr" d="M24 92A36 13 0 0 1 96 92"/>' + b("M60 28H96"); },
      cone: function () { return w("M60 10L100 90A40 14 0 0 1 20 90Z") + e(60, 90, 40, 14, "f") + a("M60 10L100 90M60 10L20 90") + '<path class="b tr" d="M60 10V90"/>'; },
      esfera: function () { return c(60, 60, 46, "w") + e(60, 60, 46, 15, "f") + '<path class="b tr" d="M60 14V106"/>' + a("M60 60H106"); },
      medida: function () { return w("M30 14H90L82 106H38Z") + f("M33.500 54H86.500L82 106H38Z") + a("M34 54H86") + b("M72 30H86M74 42H86M70 66H82M70 78H80M70 90H78"); },
      conica: function () { return a("M22 10L98 110M98 10L22 110") + e(60, 10, 38, 7, "w") + e(60, 110, 38, 7, "w") + e(60, 82, 20, 9, "f", -18); },
      eixos: function () { return ex + a("M30 88L98 28") + c(36, 82.500, 5.500, "f") + c(90, 35, 5.500, "f") + b("M36 82V102M90 35V102M36 82H22M90 35H22"); },
      distancia: function () { return a("M8 94L112 44") + c(46, 24, 6.500, "f") + '<path class="a tr" d="M46 24L63 67"/>' + b("M55 71L51.500 62.500L60 59"); },
      circeixo: function () { return ex + c(66, 54, 32, "w") + a("M66 54L92 35") + c(66, 54, 5, "f"); },
      argand: function () { return b("M8 88H112M30 10V110") + v(30, 88, 88, 32) + '<path class="b tr" d="M88 32V88M88 32H30"/>' + f("M30 88H56A26 26 0 0 0 48.700 70Z") + t(98, 26, 18, "z"); },
      raizesn: function () { return b("M8 60H112M60 8V112") + c(60, 60, 42) + a(pol(5, 60, 60, 42, .001)) + rg(5, function (i) { return c(60 + 42 * C_(i * 1.2566), 60 + 42 * S(i * 1.2566), 6, i ? "w" : "f"); }); },
      progressao: function () { return b("M8 104H112") + rg(6, function (i) { return r(12 + i * 17, 104 - 14 * (i + 1), 12, 14 * (i + 1), i % 2 ? "f" : "w", 2); }); },
      arvore: function () { return a("M14 60L56 32L98 16M56 32L98 46M14 60L56 88L98 74M56 88L98 104") + c(14, 60, 7, "s") + c(56, 32, 8, "f") + c(56, 88, 8, "f") + rg(4, function (i) { return c(100, [16, 46, 74, 104][i], 7, "w"); }); },
      dado: function () { return '<g transform="rotate(-12 60 60)">' + r(20, 20, 80, 80, "w", 16) + c(40, 40, 7.500, "s") + c(80, 40, 7.500, "s") + c(60, 60, 8.500, "f") + c(40, 80, 7.500, "s") + c(80, 80, 7.500, "s") + "</g>"; },
      barras: function () { return b("M10 104H110") + rg(5, function (i) { var h = [34, 58, 44, 80, 62][i]; return r(16 + i * 19, 104 - h, 13, h, i === 3 ? "f" : "w", 2); }); },
      engana: function () { return b("M10 104H110") + r(16, 60, 16, 44, "w", 2) + r(38, 46, 16, 58, "w", 2) + c(80, 46, 24, "f") + a("M97 63L112 80M72 54V46M80 54V38M88 54V42"); },
      sino: function () { return b("M8 98H112") + '<path class="f" d="' + P(function (x) { return 98 - 76 * Math.exp(-Math.pow((x - 60) / 20, 2)); }, 40, 80, 30) + 'L80 98H40Z"/>' + g(function (x) { return 98 - 76 * Math.exp(-Math.pow((x - 60) / 20, 2)); }, 10, 110) + '<path class="b tr" d="M60 22V98"/>'; },
      binom: function () { return b("M8 102H112") + rg(7, function (i) { var h = [6, 20, 48, 70, 48, 20, 6][i]; return r(12 + i * 14, 102 - h, 10, h, i === 3 ? "f" : "w", 2); }) + a("M17 88Q40 78 61 22Q80 78 105 88"); },
      percent: function () { return c(60, 60, 48, "w") + a("M82 34L38 86") + c(42, 42, 10, "f") + c(78, 78, 10, "f"); },
      juros: function () { return rg(4, function (i) { return rg(i + 1, function (k) { return e(22 + i * 25, 100 - k * 13, 12, 6, k === i ? "f" : "w"); }); }) + v(14, 70, 84, 22); },
      limite: function () { return ex + g(function (x) { return 92 - 60 * (x - 22) / (x - 2); }, 24, 60) + a("M72 44Q90 36 106 34") + c(66, 47, 6.500, "w") + '<path class="b tr" d="M66 54V102M22 47H58"/>' + v(40, 112, 60, 112, "b"); },
      derivada: function () { return ex + g(function (x) { return 96 - Math.pow((x - 22) / 80, 2) * 80; }, 22, 102) + '<path class="g a" d="M38 98L106 32"/>' + c(69, 68, 6, "f"); },
      otimo: function () { return ex + g(function (x) { return 60 - 34 * S((x - 22) / 13.500); }, 22, 106) + a("M28 26H58M70 94H100") + c(43, 26, 5.500, "f") + c(85.500, 94, 5.500, "f"); },
      riemann: function () { return ex + rg(6, function (i) { var x = 28 + i * 12.500, h = 18 + 58 * Math.pow((i + .5) / 6, 1.300); return r(x, 102 - h, 12.500, h, i % 2 ? "f" : "w"); }) + g(function (x) { return 102 - 14 - 64 * Math.pow((x - 26) / 78, 1.300); }, 26, 104); },
      revolucao: function () { return w("M14 40Q50 64 106 22V98Q50 56 14 80Z") + e(106, 60, 7, 38, "f") + e(14, 60, 5, 20, "a") + '<path class="b tr" d="M4 60H116"/>'; },
      impropria: function () { return ex + '<path class="f" d="M34 102V26Q42 78 108 92V102Z"/>' + a("M34 26Q42 78 108 92") + v(80, 60, 108, 60, "b"); },
      serie: function () { return r(12, 12, 96, 96, "w") + r(12, 12, 48, 96, "f") + b("M60 60H108M84 60V108M84 84H108M96 84V108") + r(60, 60, 24, 48, "s"); },
      polar: function () { return c(60, 60, 46, "b") + c(60, 60, 24, "b") + b("M14 60H106M60 14V106") + '<path class="f" d="' + rg(121, function (i) { var z = i * Math.PI / 60, q = 44 * Math.abs(C_(2 * z)); return (i ? "L" : "M") + (60 + q * C_(z)).toFixed(1) + " " + (60 + q * S(z)).toFixed(1); }) + '"/>'; },
      superficie: function () { return w("M8 66Q34 20 60 48T112 36L96 96Q70 74 48 92T8 66Z") + b("M30 40Q38 66 26 80M60 48Q62 68 58 86M88 48Q88 64 78 84M4 66M16 58Q50 46 62 64T104 62") + c(60, 62, 5.500, "f"); },
      niveis: function () { return e(60, 60, 52, 40, "b", -20) + e(60, 60, 36, 27, "a", -20) + e(60, 60, 19, 13, "f", -20) + v(96, 96, 74, 74); },
      caixa3: function () { return b("M44 72V8M44 72L6 108M44 72H114") + r(44, 34, 40, 38, "w") + f("M44 72L26 89H66L84 72Z") + a("M44 34L26 51V89H66V51H26M66 51L84 34M66 89L84 72"); },
      campo: function () { return rg(12, function (i) { var x = 18 + (i % 4) * 26, y = 26 + Math.floor(i / 4) * 32; return v(x - 7, y + 6, x + 8, y - 6, "b"); }) + a("M10 98Q34 60 60 68T110 20") + c(10, 98, 5, "f") + c(110, 20, 5, "f"); },
      fluxo: function () { return c(60, 60, 28, "w") + c(60, 60, 8, "f") + rg(8, function (i) { var z = i * Math.PI / 4; return v(60 + 28 * C_(z), 60 + 28 * S(z), 60 + 51 * C_(z), 60 + 51 * S(z)); }); },
      matriz: function () { return a("M30 14H16V106H30M90 14H104V106H90") + rg(9, function (i) { var x = i % 3, y = (i - x) / 3; return r(26 + x * 25, 24 + y * 26, 18, 18, x === y ? "f" : "w", 4); }); },
      determinante: function () { return a("M18 14V106M102 14V106") + f("M34 88L50 36H88L72 88Z") + a("M34 88L50 36H88L72 88Z") + v(34, 88, 72, 88) + v(34, 88, 49, 40); },
      sistemas: function () { return ex + a("M24 34L104 90M24 96L100 22") + c(61, 60, 7.500, "f"); },
      planos: function () { return w("M8 78L60 50L112 70L62 104Z") + '<path class="f" d="M40 14L78 26V94L40 78Z"/>' + a("M40 14L78 26V94L40 78Z"); },
      base3: function () { return b("M50 70L94 40V92M50 70") + v(50, 70, 50, 14) + v(50, 70, 106, 82) + v(50, 70, 14, 102) + c(50, 70, 6, "f"); },
      transf: function () { return b("M10 20H60M10 44H60M10 68H60M10 20V68M35 20V68M60 20V68") + f("M56 104L74 62L114 52L96 94Z") + a("M56 104L74 62L114 52L96 94Z") + v(40, 58, 62, 78); },
      autovetor: function () { return b("M8 60H112M60 8V112") + c(60, 60, 24, "b") + e(60, 60, 46, 17, "a", -40) + v(60, 60, 96, 30) + v(60, 60, 49, 47) + c(60, 60, 5, "f"); },
      ortogonal: function () { return v(24, 96, 24, 16) + v(24, 96, 108, 96) + a("M24 84H36V96") + v(24, 96, 80, 40, "a g") + '<path class="b tr" d="M80 40V96M80 40H24"/>' + c(24, 96, 5.500, "f"); },
      sela: function () { return w("M8 28Q60 78 112 28L98 92Q60 52 22 92Z") + a("M60 53V72") + b("M34 47Q38 62 44 73M86 47Q82 62 76 73") + c(60, 62, 5.500, "f"); },
      campoedo: function () { return rg(20, function (i) { var x = 16 + (i % 5) * 22, y = 20 + Math.floor(i / 5) * 27, z = Math.atan((x - 60) / 26); return b("M" + (x - 7 * C_(z)).toFixed(1) + " " + (y - 7 * S(z)).toFixed(1) + "L" + (x + 7 * C_(z)).toFixed(1) + " " + (y + 7 * S(z)).toFixed(1)); }) + g(function (x) { return 68 - (x - 60) * (x - 60) / 26; }, 24, 96) + c(60, 68, 5.500, "f"); },
      amorte: function () { return b("M10 60H112M18 12V108") + g(function (x) { return 60 - 44 * Math.exp(-(x - 18) / 42) * C_((x - 18) / 7.500); }, 18, 110) + '<path class="b tr" d="' + P(function (x) { return 60 - 44 * Math.exp(-(x - 18) / 42); }, 18, 110, 40) + '"/>' + c(18, 16, 5.500, "f"); },
      ressona: function () { return ex + g(function (x) { return 98 - 78 / (1 + Math.pow((x - 64) / 9, 2)); }, 24, 108) + '<path class="b tr" d="M64 20V102"/>' + c(64, 20, 5.500, "f"); },
      fase: function () { return b("M8 60H112M60 8V112") + '<path class="a" d="' + rg(150, function (i) { var z = i / 9, q = 48 * Math.exp(-z / 9); return (i ? "L" : "M") + (60 + q * C_(z)).toFixed(1) + " " + (60 + q * S(z)).toFixed(1); }) + '"/>' + c(60, 60, 6.500, "f"); },
      laplace: function () { return g(function (x) { return 40 - 22 * Math.exp(-(x - 8) / 40) * S((x - 8) / 5); }, 8, 60) + v(62, 56, 78, 72) + r(66, 78, 46, 32, "f", 5) + t(89, 101, 20, "F(s)", "ts") + b("M8 40H62"); },
      fourier: function () { return a("M8 58V22H42V58H76V22H112V58") + g(function (x) { return 40 - 21 * (S((x - 8) / 10.8) + S((x - 8) / 3.6) / 3); }, 8, 112, "b") + rg(4, function (i) { var h = [36, 22, 14, 8][i]; return r(22 + i * 22, 110 - h, 11, h, i ? "w" : "f", 2); }); },
      delta: function () { return b("M8 100H112") + a("M10 100H52Q58 98 60 14Q62 98 68 100H110") + c(60, 14, 6.500, "f"); },
      raizf: function () { return b("M8 72H112") + g(function (x) { return 104 - Math.pow((x - 10) / 98, 2) * 94; }, 12, 108) + '<path class="a g" d="M100 24V72M100 24L58 72"/>' + '<path class="b tr" d="M71 72V68"/>' + c(100, 24, 5, "w") + c(68, 72, 6.500, "f"); },
      spline: function () { return ex + a("M26 82C38 30 46 28 56 52S78 98 104 26") + c(26, 82, 5.500, "f") + c(47, 37, 5.500, "f") + c(72, 74, 5.500, "f") + c(104, 26, 5.500, "f"); },
      digitos: function () { return r(8, 38, 104, 44, "w", 6) + rg(3, function (i) { return b("M" + (34 + i * 26) + " 38V82"); }) + r(86, 38, 26, 44, "f", 6) + t(21, 68, 24, "1") + t(47, 68, 24, "0") + t(73, 68, 24, "1") + t(99, 68, 24, "?", "ts"); },
      pizza: function () { return c(60, 60, 46, "w") + f("M60 60V14A46 46 0 0 1 99.800 83Z") + a("M60 60V14M60 60L99.800 83M60 60L20.200 83") + c(60, 60, 3, "s"); },
      fraeq: function () { return r(12, 20, 96, 32, "w", 4) + r(12, 20, 48, 32, "f", 4) + b("M60 20V52") + r(12, 68, 96, 32, "w", 4) + r(12, 68, 48, 32, "f", 4) + b("M36 68V100M60 68V100M84 68V100"); },
      decimal: function () { return r(14, 14, 92, 92, "w", 4) + r(14, 14, 27.6, 92, "f") + rg(9, function (i) { return b("M" + (23.2 + i * 9.2) + " 14V106"); }) + b("M14 60H106"); },
      soma: function () { return r(10, 34, 40, 52, "w", 8) + r(70, 34, 40, 52, "f", 8) + a("M52 60H68M60 52V68") + c(22, 48, 4, "s") + c(38, 48, 4, "s") + c(30, 72, 4, "s") + c(82, 50, 4, "s") + c(98, 70, 4, "s"); },
      mult: function () { return rg(12, function (i) { return c(21 + (i % 4) * 26, 34 + Math.floor(i / 4) * 26, 9.500, i < 4 ? "f" : "w"); }); },
      divisao: function () { return rg(3, function (i) { return r(10 + i * 35, 22, 30, 60, "w", 8) + c(25 + i * 35, 38, 6, "f") + c(25 + i * 35, 62, 6, "f"); }) + c(60, 102, 6, "s"); },
      valor: function () { return r(8, 20, 48, 48, "w") + b("M20 20V68M32 20V68M44 20V68M8 32H56M8 44H56M8 56H56") + r(66, 20, 11, 48, "f") + r(82, 20, 11, 48, "f") + b("M66 32H93M66 44H93M66 56H93") + r(102, 57, 11, 11, "s") + t(32, 102, 26, "1") + t(80, 102, 26, "2") + t(107, 102, 26, "1"); },
      parent: function () { return a("M34 16Q10 60 34 104M86 16Q110 60 86 104") + t(60, 72, 38, "+×", "tf"); },
      potencia: function () { return t(48, 92, 74, "2") + t(90, 48, 36, "3", "tf"); },
      raiz: function () { return a("M8 66L22 60L40 100L58 22H112") + t(84, 88, 52, "x", "tf"); },
      divisor: function () { return a("M60 14V26M60 26L30 50M60 26L90 50M30 62L14 88M30 62L46 88") + c(60, 18, 13, "w") + c(30, 56, 13, "f") + c(92, 56, 13, "w") + c(14, 96, 13, "f") + c(46, 96, 13, "f"); },
      primos: function () { return rg(16, function (i) { var n = i + 2, x = 20 + (i % 4) * 27, y = 20 + Math.floor(i / 4) * 27; return c(x, y, 9.500, [2, 3, 5, 7, 11, 13, 17].indexOf(n) >= 0 ? "f" : "w"); }); },
      razao: function () { return r(10, 14, 100, 22, "w", 4) + r(10, 14, 40, 22, "f", 4) + r(10, 49, 100, 22, "w", 4) + r(10, 49, 60, 22, "f", 4) + r(10, 84, 100, 22, "w", 4) + r(10, 84, 80, 22, "f", 4); },
      letra: function () { return r(12, 30, 60, 60, "f", 12) + t(42, 74, 44, "x", "ts") + a("M82 60H98M90 52V68") + r(102, 48, 0.1, 0.1, "s") + t(110, 70, 28, "1"); },
      notavel: function () { return r(14, 14, 60, 60, "f") + r(74, 14, 32, 60, "w") + r(14, 74, 60, 32, "w") + r(74, 74, 32, 32, "s") + t(44, 53, 24, "a²", "ts"); },
      desigual: function () { return v(8, 78, 112, 78) + '<path class="a g" d="M44 78H104"/>' + c(44, 78, 8, "w") + t(60, 50, 46, "&lt;", "tf"); },
      simetria: function () { return '<path class="b tr" d="M60 8V112"/>' + f("M52 60L12 24V96Z") + w("M68 60L108 24V96Z"); },
      congru: function () { return f("M8 90L34 26L56 90Z") + w("M64 90L90 26L112 90Z") + a("M18 60L26 64M94 60L102 56") + b("M28 90V98M36 90V98M84 90V98M92 90V98"); },
      celeste: function () { return c(60, 60, 48, "w") + e(60, 60, 48, 15) + e(60, 60, 48, 15, "b", -28) + '<path class="b tr" d="M60 6V114"/>' + c(60, 60, 8, "s") + c(88, 32, 6.500, "f"); },
      dia: function () { return a("M6 90H114") + '<path class="b tr" d="M14 90A46 60 0 0 1 106 90"/>' + c(92, 48, 15, "f") + c(60, 30, 6, "w") + c(24, 62, 6, "w") + w("M54 90V74L60 66L66 74V90Z"); },
      calendario: function () { return r(14, 22, 92, 86, "w", 8) + f("M14 44V30A8 8 0 0 1 22 22H98A8 8 0 0 1 106 30V44Z") + a("M36 12V30M84 12V30M14 44H106") + rg(8, function (i) { return c(30 + (i % 4) * 20, 64 + Math.floor(i / 4) * 24, 5, i === 5 ? "f" : "s"); }); },
      piao: function () { return c(60, 66, 34, "w") + e(60, 66, 34, 10, "b", 24) + a("M44 102L82 16") + e(82, 18, 26, 9, "a") + c(98, 25, 5.500, "f"); },
      lua: function () { return rg(5, function (i) { var x = 14 + i * 23, y = 78 - 30 * S(i * Math.PI / 4), q = 11; return c(x, y, q, "s") + (i === 2 ? c(x, y, q, "w") : i === 0 || i === 4 ? '<path class="w" d="M' + x + " " + (y - q) + "A" + q + " " + q + " 0 0 " + (i ? 0 : 1) + " " + x + " " + (y + q) + "A" + (q * .5) + " " + q + " 0 0 " + (i ? 1 : 0) + " " + x + " " + (y - q) + 'Z"/>' : '<path class="w" d="M' + x + " " + (y - q) + "A" + q + " " + q + " 0 0 " + (i === 3 ? 0 : 1) + " " + x + " " + (y + q) + 'Z"/>'); }) + c(60, 96, 12, "f"); },
      telescopio: function () { return '<g transform="rotate(-28 60 48)">' + r(22, 36, 62, 24, "w", 4) + r(84, 30, 18, 36, "f", 4) + r(8, 42, 14, 12, "s", 2) + "</g>" + a("M58 62L36 110M58 62L82 110M58 62V108") + c(58, 62, 5, "s"); },
      cruzeiro: function () { var p = [[60, 14, 7], [60, 100, 9], [30, 52, 7.500], [92, 44, 7.500], [76, 68, 4.500]]; return '<path class="b tr" d="M60 14V100M30 52L92 44"/>' + p.map(function (q, i) { return c(q[0], q[1], q[2], i === 1 ? "f" : "w"); }).join(""); },
      lagrange: function () { return c(56, 60, 42, "b") + '<path class="b tr" d="M56 60L77 24L98 60L77 96Z"/>' + c(56, 60, 13, "f") + c(98, 60, 7, "s") + rg(5, function (i) { return c([82, 114, 14, 77, 77][i], [60, 60, 60, 24, 96][i], 4.500, "w"); }); },
      mare: function () { return e(48, 60, 42, 28, "f") + c(48, 60, 22, "w") + c(104, 60, 10, "s") + v(74, 60, 90, 60) + b("M38 54Q48 62 58 52M36 68Q46 74 60 66"); },
      sistema: function () { return c(4, 60, 24, "f") + b("M34 24A48 48 0 0 1 34 96M56 12A74 74 0 0 1 56 108M80 4A100 100 0 0 1 80 116") + c(43, 40, 5, "s") + c(74, 76, 9, "w") + c(100, 42, 7, "w") + e(100, 42, 14, 4, "a", -18); },
      transito: function () { return c(60, 38, 30, "f") + c(48, 44, 7, "s") + a("M8 86H40Q44 104 50 104H70Q76 104 80 86H112"); },
      planck: function () { var p = function (k, h) { return function (x) { var u = (x - 20) / k; return u < .05 ? 100 : 100 - h * u * u * u / (Math.exp(u) - 1); }; }; return ex + g(p(16, 28), 22, 108, "b") + g(p(12, 56), 22, 108) + c(54, 20.500, 5.500, "f"); },
      estrela: function () { return '<path class="f" d="' + rg(10, function (i) { var q = i % 2 ? 21 : 50, z = -Math.PI / 2 + i * Math.PI / 5; return (i ? "L" : "M") + (60 + q * C_(z)).toFixed(1) + " " + (63 + q * S(z)).toFixed(1); }) + 'Z"/>'; },
      binaria: function () { return e(60, 60, 50, 20, "b") + c(28, 60, 19, "f") + c(94, 60, 11, "w") + v(28, 26, 50, 26) + v(94, 94, 74, 94) + a("M60 55V65M55 60H65"); },
      hr: function () { return ex + a("M30 24Q50 52 70 66T104 96") + c(34, 28, 7, "w") + c(52, 51, 6, "w") + c(72, 67, 5, "w") + c(92, 34, 12, "f") + c(76, 28, 8, "f") + c(42, 90, 3.500, "s") + c(52, 94, 3.500, "s"); },
      sol: function () { return c(60, 60, 26, "f") + rg(12, function (i) { var z = i * Math.PI / 6; return a("M" + (60 + 35 * C_(z)).toFixed(1) + " " + (60 + 35 * S(z)).toFixed(1) + "L" + (60 + (i % 2 ? 43 : 50) * C_(z)).toFixed(1) + " " + (60 + (i % 2 ? 43 : 50) * S(z)).toFixed(1)); }); },
      evolucao: function () { return c(18, 60, 8, "w") + c(48, 60, 13, "w") + c(92, 60, 24, "f") + v(28, 92, 92, 92) + b("M28 60H33M63 60H66"); },
      remanesc: function () { return c(24, 60, 13, "w") + c(62, 60, 7, "f") + b("M62 26V48M62 72V94M48 32Q62 60 48 88M76 32Q62 60 76 88") + c(100, 60, 14, "s") + e(100, 60, 19, 5, "a", -16); },
      buraco: function () { return e(60, 60, 54, 14, "f", -14) + c(60, 60, 24, "s") + '<path class="a" d="M8 73Q56 80 112 47"/>' + c(60, 60, 33, "b"); },
      galaxia: function () { var z = function (o, k) { return '<path class="' + k + '" d="' + rg(60, function (i) { var u = i / 9.500, q = 8 * Math.exp(.29 * u); return (i ? "L" : "M") + (60 + q * C_(u + o)).toFixed(1) + " " + (60 + .62 * q * S(u + o)).toFixed(1); }) + '"/>'; }; return z(0, "a") + z(Math.PI, "a") + z(1.57, "b") + z(4.71, "b") + c(60, 60, 10, "f"); },
      nebulosa: function () { return w("M30 86A20 20 0 0 1 24 48A24 24 0 0 1 64 28A22 22 0 0 1 100 52A19 19 0 0 1 92 88Z") + c(52, 60, 7, "f") + c(76, 54, 5, "f") + c(70, 74, 4, "s") + c(38, 70, 3.500, "s"); },
      rotacao: function () { return ex + '<path class="b tr" d="M24 98Q34 26 48 36Q70 62 106 78"/>' + a("M24 98Q32 36 50 34H106") + rg(4, function (i) { return c(54 + i * 16, 34 + (i % 2 ? 3 : -3), 5, "f"); }); },
      expansao: function () { return c(60, 60, 7, "f") + rg(8, function (i) { var z = i * Math.PI / 4 + .2; return v(60 + 15 * C_(z), 60 + 15 * S(z), 60 + 36 * C_(z), 60 + 36 * S(z), "b") + c(60 + 46 * C_(z), 60 + 46 * S(z), 6, i % 2 ? "w" : "s"); }); },
      lentegrav: function () { return c(60, 60, 13, "f") + a("M26 34A42 42 0 0 0 26 86M94 34A42 42 0 0 1 94 86") + b("M12 60M38 26A42 42 0 0 1 82 26M38 94A42 42 0 0 0 82 94") + c(60, 14, 4, "w") + c(60, 106, 4, "w") + c(14, 60, 4, "w") + c(106, 60, 4, "w"); },
      cmb: function () { return e(60, 60, 54, 34, "w") + e(36, 52, 14, 8, "f") + e(70, 44, 18, 6, "f") + e(84, 68, 12, 8, "f") + e(52, 76, 16, 6, "s") + e(24, 68, 5, 4, "s"); },
      malha: function () { return rg(6, function (i) { var y0 = 24 + i * 14; return g(function (x) { return y0 + 30 * Math.exp(-Math.pow((x - 60) / 22, 2)) * (1 - Math.abs(i - 2.500) / 5); }, 6, 114, i % 2 ? "b" : "a"); }) + c(60, 58, 13, "f"); },
      horizonte: function () { return a("M8 26Q50 30 54 108M112 26Q70 30 66 108") + e(60, 26, 52, 10, "b") + e(60, 54, 21, 5, "f") + e(60, 80, 10, 3, "b"); },
      deflexao: function () { return c(60, 68, 20, "f") + a("M6 40Q60 28 114 58") + '<path class="b tr" d="M114 58L6 18"/>' + c(8, 40, 6, "w") + c(8, 18, 4, "s"); },
      gw: function () { return b("M60 60m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0M60 60m-36 0a36 36 0 1 0 72 0a36 36 0 1 0-72 0M60 60m-52 0a52 52 0 1 0 104 0a52 52 0 1 0-104 0") + c(51, 60, 8, "s") + c(70, 60, 8, "f"); },
      pulsar: function () { return f("M60 60L88 6L108 20Z") + f("M60 60L32 114L12 100Z") + e(60, 60, 44, 16, "b", 30) + c(60, 60, 14, "w"); },
      equiv: function () { return r(28, 14, 64, 78, "w", 6) + c(60, 44, 7, "s") + a("M60 51V70L52 86M60 70L68 86M48 60H72") + f("M42 96H78L60 116Z"); },
      terra: function () { return c(60, 60, 42, "w") + f("M60 18A42 42 0 0 1 60 102Q84 60 60 18Z") + a("M18 60H102") + b("M60 18Q36 60 60 102M26 38H94M26 82H94") + b("M46 116L74 4"); },
      tabela: function () { return r(14, 16, 92, 88, "w", 6) + f("M14 38V22A6 6 0 0 1 20 16H100A6 6 0 0 1 106 22V38Z") + b("M14 60H106M14 82H106M45 16V104M76 16V104"); },
      casa: function () { return w("M14 58L60 16L106 58V106H14Z") + f("M66 46L44 78H58L52 100L78 66H62Z"); },
      usina: function () { return w("M20 106Q34 66 26 40H58Q50 66 64 106Z") + r(70, 62, 36, 44, "f", 3) + b("M34 28Q30 18 42 16M50 28Q48 14 64 14") + a("M8 106H112"); },
      seta2: function () { return v(14, 34, 100, 34) + v(106, 60, 40, 60) + r(14, 78, 44, 22, "f", 5) + r(66, 78, 34, 22, "w", 5) + b("M8 106H112"); }
    };
  })();
  // assunto → desenho (a primeira regra que casar com o título da aula vale)
  var MV_AULA = [[/green, st/, "fluxo"], [/integracao num/, "riemann"], [/arranjos/, "arvore"], [/fracoes equiv/, "fraeq"], [/funcoes polin/, "polinomio"], [/gram-sch/, "ortogonal"], [/adicao e subtracao de fr/, "pizza"], [/adicao e subtracao/, "soma"], [/inducao mat/, "progressao"], [/soma e produto/, "bhaskara"], [/limites e/, "limite"], [/autoval/, "autovetor"], [/sturm/, "ondas"], [/quantidade de movimento em v/, "tubo"], [/inequacoes do 2/, "quadratica"], [/^atrito/, "plano"], [/razoes trig/, "triret"], [/analise vet/, "caixa3"], [/numeros complexos e pol/, "argand"], [/laboratorio de mec/, "pendulo"], [/natureza da luz/, "espelho"], [/kepler e mov/, "kepler"],
    [/esfera celeste/, "celeste"], [/trigonometria esf/, "celeste"], [/diurno|hemisferio/, function (s) { return /hemisf/.test(s) ? "cruzeiro" : "dia"; }], [/calendario/, "calendario"], [/periel|nutacao/, "piao"], [/fases da lua/, "lua"], [/telescopios, detec|instrumentos e observ/, "telescopio"], [/lagrange e|pontos de lagrange|tres corpos/, "lagrange"], [/mares/, "mare"], [/exoplaneta/, "transito"], [/sistema solar/, "sistema"], [/dois corpos|energia orbital|satelites/, "satelite"], [/kepler/, "kepler"], [/magnitudes|corpo negro/, "planck"], [/classificacao estelar|e espectros|bohr e esp/, "espectro"], [/binarias/, "binaria"], [/diagrama hr/, "hr"], [/nucleossintese/, "sol"], [/evolucao estelar/, "evolucao"], [/remanescentes/, "remanesc"],
    [/via lactea|galaxias e cl/, "galaxia"], [/interestelar/, "nebulosa"], [/nucleos ativos|horizonte|buracos negros: /, "buraco"], [/materia escura/, "rotacao"], [/expansao do|flrw/, "expansao"], [/lentes grav/, "lentegrav"], [/big bang/, "cmb"], [/equivalencia e red/, "equiv"], [/espaco-tempo/, "malha"], [/schwarz/, "horizonte"], [/testes classicos/, "deflexao"], [/ondas gravit/, "gw"], [/pulsares/, "pulsar"], [/a terra no/, "terra"],
    [/relatividade restrita/, "relogio"], [/relativistica/, "raio"], [/fotoeletrico/, "foto"], [/raios x/, "foto"], [/modelos atom|hidrogenio e spin/, "atomo"], [/bohr/, "bohr"], [/dualidade/, "fendas"], [/nucleo|radioativ/, "nucleo"], [/particulas elem/, "particulas"], [/schrodinger|perturbacao|dirac, op/, "psi"], [/hamilton/, "hamilton"], [/ensemble|estatisticas quan/, "boltz"], [/pequenas osc/, "mola"],
    [/usinas/, "usina"], [/conta de luz/, "casa"], [/sistemas de particulas|colis/, "colisao"], [/analise dimensional e sem/, "asa"], [/unidades|grandezas e un/, "regua"], [/incertezas/, "regua"], [/minimos quadrados$|regressao/, "pontos"], [/relatorio/, "relatorio"], [/laboratorio de mec|pendulo bal/, "pendulo"], [/laboratorio de osc|cordas vib|estacionarias/, "corda"], [/laboratorio de term|calorimetria|mudancas de fase|transferencia de cal|propagacao/, "chama"], [/multimetro/, "circuito"], [/laboratorio de ele|inducao ele|bobina/, "bobina"],
    [/atrito$/, "forca"], [/plano inclinado e p/, "plano"], [/polia/, "alavanca"], [/tracao/, "polia"], [/centripeta|circular uni/, "satelite"], [/gravitacao/, "satelite"], [/hooke|amortecimento e resson|massa-mola/, "mola"], [/elevadores/, "polia"], [/torque|equilibrio/, "alavanca"], [/rotacao e mom/, "engrena"], [/conservacao da e|cinetica e e|trabalho e e/, "energia"], [/trabalho de uma/, "forca"], [/potencia e rend|energia e suas/, "raio"], [/impulso|momento lin/, "colisao"], [/newton$|newton e|leis de newton|atrito e mov/, "forca"], [/obliquo|lancamento/, "parabola"], [/relativo, enc|vetorial e/, "seta2"], [/vetores, retas|vetores no esp/, "planos"], [/vetores/, "vetores"], [/graficos do mov/, "afim"], [/movimento|cinematica$|deslocamento/, "movimento"],
    [/pascal e p|prensa/, "prensa"], [/arquimedes|empuxo/, "empuxo"], [/bernoulli|continuidade$|venturi|volumes de controle$|tubos, p|fluidos: /, "tubo"], [/arrasto/, "asa"], [/stevin|densidade|estatica dos|viscosidade/, "medida"], [/temperatura e|calor e temp|temperatura, c|dilatacao/, "termometro"], [/gases$|gas ideal|gases/, "gas"], [/p×v|carnot|ciclos de pot|sistemas fech|entropia e proc/, "pv"], [/maquinas term|bocais|refrigera/, "engrena"], [/propriedades e estado/, "gas"],
    [/fasores|potencia em ca/, "fasor"], [/filtros/, "filtro"], [/2ª ordem/, "amorte"], [/capacitor|dieletric/, "capacitor"], [/poynting|raios gama/, "em"], [/corrente alt/, "circuito"], [/coulomb|gauss$|campo eletrico/, "cargas"], [/magnetismo no|magnet/, "ima"], [/circuitos ele.*simples|associacao de res/, "lampada"], [/kirchhoff|malhas|thevenin|circuito|corrente/, "circuito"],
    [/luz e som|natureza da luz|principios da op/, "lampada"], [/espelhos/, "espelho"], [/refracao/, "prisma"], [/olho/, "olho"], [/lentes/, "lente"], [/espectrografos/, "telescopio"], [/interferencia: y|difracao/, "fendas"], [/superposicao/, "ondas"], [/polarizacao/, "polariza"], [/lasers/, "laser"], [/som|fenomenos ond/, "som"], [/ondas/, "onda"], [/oscilacoes for/, "ressona"],
    [/posicional/, "valor"], [/adicao e subtracao: /, "soma"], [/tabuada/, "mult"], [/divisao: alg/, "divisao"], [/expressoes num/, "parent"], [/raiz quadrada/, "potencia"], [/divisores$/, "mult"], [/divisibilidade|mmc e mdc$/, function (s) { return /mmc/.test(s) ? "engrena" : "divisor"; }], [/primos/, "primos"], [/o que e fracao/, "pizza"], [/equivalentes/, "fraeq"], [/subtracao de fr|divisao de fr/, "pizza"], [/numeros decimais/, "decimal"], [/conversoes/, "percent"], [/juros|porcentagem/, function (s) { return /juros comp|financeira/.test(s) ? "juros" : "percent"; }], [/reta numerica|regra de sinais|sinais|racionais$/, "reta"], [/razao e prop|regra de tres|escalas/, "razao"],
    [/expressoes alg/, "letra"], [/sistemas de eq.*1/, "sistemas"], [/inequacoes do 1|inequacoes trig|inequacoes exp|e modulo/, "desigual"], [/1º grau|fracoes alg/, "balanca"], [/notaveis/, "notavel"], [/biquad/, "raiz"], [/radicais/, "raiz"], [/2º grau|soma e produto/, "bhaskara"], [/notacao cient|potencias e eq/, "potencia"],
    [/paralelas e/, "angulos"], [/quadrilateros|solidos geom/, function (s) { return /solidos/.test(s) ? "cubo" : "triquad"; }], [/pitagoras|metricas no/, "pitagoras"], [/angulos dos pol|poligonos, ar/, "poligono"], [/perimetro/, "area"], [/volume e cap/, "medida"], [/simetria/, "simetria"], [/congru/, "congru"], [/semelhanca/, "semelha"], [/tangentes e p/, "tangente"], [/triangulo ret/, "triret"], [/lei dos senos/, "triret"], [/troncos|areas, vol/, "revolucao"], [/prismas/, "cilindro"], [/piramides/, "piramide"], [/esfera e/, "esfera"], [/poliedros/, "cubo"], [/quadricas/, "sela"], [/conicas/, "conica"], [/regioes do/, "circeixo"], [/distancia de/, "distancia"], [/ponto, |equacoes da reta/, "eixos"], [/argand|algebrica$/, "argand"], [/raizes de num/, "raizesn"], [/circunferencia$/, "circeixo"], [/circulo/, "circulo"],
    [/tabelas e graf/, "tabela"], [/enganam|graficos e tab/, "engana"], [/moda e med|descritiva|estatistica bas/, "barras"], [/progressoes|inducao mat/, "progressao"], [/contagem|arranjos|bayes/, "arvore"], [/binomial/, "binom"], [/probabilidade/, "dado"], [/contagem/, "arvore"], [/continuas|central|confianca|hipoteses/, "sino"],
    [/venn/, "venn"], [/conceito de f/, "funcao"], [/funcao afim/, "afim"], [/quadratica/, "quadratica"], [/modular|por partes/, function (s) { return /partes/.test(s) ? "otimo" : "modular"; }], [/composta|composicao/, "funcao"], [/logarit|ph, dec/, function (s) { return /exponencial e log/.test(s) ? "expo" : "log"; }], [/exponencial/, "expo"], [/ciclo trig|identidades|arco duplo/, "ciclo"], [/seno|trigonom/, "seno"], [/polinomi|girard|briot/, function (s) { return /interpolacao/.test(s) ? "spline" : "polinomio"; }],
    [/limites/, "limite"], [/aplicacoes da der|graficos e regra|esboco/, "otimo"], [/derivadas parciais/, "superficie"], [/derivada/, "derivada"], [/improprias/, "impropria"], [/fundamental do c|tecnicas de int|integracao num/, "riemann"], [/coordenadas pol/, "polar"], [/gradiente/, "niveis"], [/multiplas|jacobiano|curvilineas/, "caixa3"], [/integrais de l/, "campo"], [/green, st/, "fluxo"], [/fourier/, "fourier"], [/series/, "serie"],
    [/escalonamento|cramer|sistemas lineares em/, function (s) { return /problemas/.test(s) ? "planos" : "sistemas"; }], [/determinantes/, "determinante"], [/matriz|gauss com|jacobi/, "matriz"], [/bases/, "base3"], [/transformacoes l/, "transf"], [/ortogonalidade/, "ortogonal"], [/autoval/, "autovetor"], [/equacoes exatas|primeira ordem|euler, r/, "campoedo"], [/segunda ordem|coeficientes ind/, "amorte"], [/plano de fase/, "fase"], [/laplace/, "laplace"], [/ponto flut/, "digitos"], [/zeros de/, "raizf"], [/ajuste/, "pontos"], [/dirac/, "delta"], [/edps|bessel/, "superficie"], [/residuos/, "argand"], [/sturm/, "ondas"], [/funcoes e gr|graficos e l|nocoes de/, "eixos"], [/angulos/, "angulos"]];
  var MV_MOD = { "fundamentos-de-fisica": "forca", "mecanica-fisica-i": "parabola", "oscilacoes-ondas-e-calor-fisica-ii": "onda", "eletromagnetismo-fisica-iii": "cargas", "optica": "lente", "fisica-experimental": "relatorio", "circuitos-eletricos": "circuito", "termodinamica": "pv", "mecanica-dos-fluidos": "asa", "fisica-moderna-fisica-iv": "atomo", "fisica-avancada-analitica-quantica-e-estatistica": "psi", "ciencias-primeiros-passos-na-fisica": "lampada", "cinematica": "movimento", "dinamica-as-leis-de-newton": "forca", "energia-e-quantidade-de-movimento": "energia", "estatica-e-hidrostatica": "alavanca", "termologia": "termometro", "optica-e-ondas": "prisma", "eletricidade-e-magnetismo": "ima", "fisica-moderna-no-ensino-medio": "bohr", "terra-ceu-e-maquinas": "terra", "pre-calculo": "funcao", "geometria-plana-e-espacial": "piramide", "combinatoria-probabilidade-e-sequencias": "dado", "calculo-i": "derivada", "calculo-ii-e-iii": "superficie", "algebra-linear": "transf", "equacoes-diferenciais": "fase", "probabilidade-e-estatistica": "sino", "calculo-numerico": "raizf", "metodos-matematicos": "fourier", "numeros-naturais-e-as-quatro-operacoes": "mult", "multiplos-divisores-e-numeros-primos": "primos", "fracoes-e-numeros-decimais": "pizza", "numeros-inteiros-razao-e-proporcao": "reta", "algebra-expressoes-e-equacoes": "balanca", "geometria-do-ensino-fundamental": "triquad", "potencias-raizes-e-equacao-do-2o-grau": "bhaskara", "funcoes": "quadratica", "exponencial-e-logaritmo": "expo", "trigonometria": "ciclo", "matrizes-determinantes-e-sistemas-lineares": "matriz", "geometria-analitica": "circeixo", "numeros-complexos-e-polinomios": "argand", "medidas-figuras-e-espaco": "cubo", "dados-graficos-e-chance": "barras", "astronomia-de-posicao": "celeste", "mecanica-celeste": "satelite", "radiacao-e-estrelas": "estrela", "galaxias-e-cosmologia": "galaxia", "relatividade-geral-e-ondas-gravitacionais": "malha" };
  function mvAula(c, i) { var s = norm(C[c].aulas[i - 1][0]); for (var k = 0; k < MV_AULA.length; k++) if (MV_AULA[k][0].test(s)) { var x = MV_AULA[k][1]; return typeof x === "function" ? x(s) : x; } return MV_MOD[C[c].modulos[modDe(c, i)].slug] || "estrela"; }
  function mvSvg(n) { return '<svg class="mv" viewBox="0 0 120 120" aria-hidden="true">' + (MV[n] || MV.estrela)() + "</svg>"; }
  function cvCor(c, y) { return ANO_AR[y] ? "cv-" + c : "an-" + y; }
  var CV_F = ['<circle cx="118" cy="22" r="62"/>', '<path d="M0 120V74L120 14V120Z"/>', '<circle cx="60" cy="128" r="74"/>', '<path d="M0 0H52A52 52 0 0 1 0 52Z"/><path d="M120 120H52A68 68 0 0 1 120 52Z"/>', '<path d="M72 0H120V120H72Z"/>', '<circle cx="4" cy="104" r="66"/>'];
  // capa quadrada: cor lisa + uma forma lisa atrás + o desenho do assunto
  function cv(n, cor, k, o) { o = o || {}; return '<span class="cv ' + cor + (o.cls ? " " + o.cls : "") + '"' + (o.w ? ' style="--cvw:' + o.w + 'px"' : "") + '><svg class="cv-f" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + CV_F[k % CV_F.length] + "</svg>" + mvSvg(n) + (o.q != null ? '<span class="cv-q">' + o.q + "</span>" : "") + "</span>"; }
  function cvAula(c, i, o) { return cv(mvAula(c, i), cvCor(c, anoDe(c, i)), i, o); }
  function cvMod(c, mi, o) { return cv(MV_MOD[C[c].modulos[mi].slug] || "estrela", cvCor(c, (o && o.y) || anoDe(c, C[c].modulos[mi].ini)), mi, o); }
  // livro: capa própria (cor, título e autor); não imita a capa da editora
  var CV_L = ["l1", "l2", "l3", "l4", "l5", "l6"];
  function mvLivro(c, t) { t = norm(t); var L = [[/erro|estatistico de/, "sino"], [/estatistica f/, "boltz"], [/estatistica/, "barras"], [/quantica/, "psi"], [/moderna/, "atomo"], [/classica/, "pendulo"], [/feynman/, "gw"], [/optica/, "prisma"], [/circuitos/, "circuito"], [/termod/, "pv"], [/fluidos/, "asa"], [/fundamentos de fis/, "parabola"], [/curso de fis/, "onda"], [/geometria/, "piramide"], [/calculo num|analise num/, "raizf"], [/um curso de calc/, "riemann"], [/calculo/, "derivada"], [/introduction to lin/, "autovetor"], [/linear/, "transf"], [/diferenciais/, "fase"], [/fisica mat/, "fourier"], [/complexas/, "argand"], [/ensino medio/, "quadratica"], [/elementar/, "venn"], [/visao geral/, "sistema"], [/modern astro/, "hr"], [/cosmology/, "expansao"], [/gravity/, "malha"], [/relativity/, "buraco"], [/astronomia/, "galaxia"]]; for (var k = 0; k < L.length; k++) if (L[k][0].test(t)) return L[k][1]; return c === "fisica" ? "onda" : c === "matematica" ? "funcao" : "estrela"; }
  function cvLivro(c, l, k) { var au = String(l[1]).split(/,| e /)[0].trim().split(" ").pop(); return '<span class="cvl ' + CV_L[k % CV_L.length] + '" aria-hidden="true"><b>' + esc(String(l[0]).replace(/\s*\(vols?.*$/, "").replace(/:.*$/, "")) + "</b>" + mvSvg(mvLivro(c, l[0])) + "<small>" + esc(au) + "</small></span>"; }
  function capaCurso(c) {  // mosaico: um desenho grande e quatro pequenos, cada um num tom liso da área
    var L = { fisica: ["atomo", "onda", "ima", "polia", "lente"], matematica: ["derivada", "cubo", "ciclo", "matriz", "sino"], observacao: ["telescopio", "galaxia", "lua", "estrela", "buraco"] }[c] || ["estrela", "sol", "lua", "terra", "galaxia"];
    return '<div class="cvm cv-' + c + '" aria-hidden="true">' + L.map(function (n) { return "<span>" + mvSvg(n) + "</span>"; }).join("") + "</div>";
  }
  // 18/12 (V18): tile de item, o mesmo do Inventário e do Passe (Escola = azul, Faculdade = roxo, Astronomia = dourado)
  var RAR = { escola: 3, faculdade: 4, astronomia: 5 };
  function modDe(c, i) { var ms = C[c].modulos; for (var k = 0; k < ms.length; k++) if (i >= ms[k].ini && i < ms[k].ini + ms[k].n) return k; return 0; }
  function tile(c, mi, o) { o = o || {}; return cvMod(c, mi, { w: o.w || 84, q: o.q, cls: o.cls }); }
  var ICV = { seta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' };
  // ---------- 28/12 (V78): ANO ESCOLAR. Cada aula da Educação Básica tem um ano (6 a 9 = Fundamental, 10 a 12 = 1º a 3º do Médio), pela BNCC no
  // Fundamental e pela ordem usual das escolas no Médio. Depois do 3º ano não há ano: só a área (matematica, fisica, observacao).
  // ANO_MOD = ano do módulo; ANO_EX = aulas que fogem do ano do módulo (chave estável curso-id).
  var ANO_MOD = { "numeros-naturais-e-as-quatro-operacoes": 6, "multiplos-divisores-e-numeros-primos": 6, "fracoes-e-numeros-decimais": 6, "numeros-inteiros-razao-e-proporcao": 7, "algebra-expressoes-e-equacoes": 7, "geometria-do-ensino-fundamental": 7, "potencias-raizes-e-equacao-do-2o-grau": 9, "ciencias-primeiros-passos-na-fisica": 9, "medidas-figuras-e-espaco": 6, "dados-graficos-e-chance": 6, "terra-ceu-e-maquinas": 8,
    "funcoes": 10, "exponencial-e-logaritmo": 10, "trigonometria": 11, "geometria-plana-e-espacial": 11, "matrizes-determinantes-e-sistemas-lineares": 11, "combinatoria-probabilidade-e-sequencias": 11, "geometria-analitica": 12, "numeros-complexos-e-polinomios": 12,
    "cinematica": 10, "dinamica-as-leis-de-newton": 10, "energia-e-quantidade-de-movimento": 10, "estatica-e-hidrostatica": 10, "termologia": 11, "optica-e-ondas": 11, "eletricidade-e-magnetismo": 12, "fisica-moderna-no-ensino-medio": 12, "fundamentos-de-fisica": 12 };
  var ANO_EX = {}; [[6, "matematica-131 fisica-174"], [7, "matematica-110 matematica-111 matematica-115 fisica-105 matematica-204 matematica-205 matematica-210 matematica-211 fisica-175"], [8, "matematica-206 matematica-212 matematica-127 matematica-128 matematica-129 matematica-196 matematica-133 matematica-134 matematica-136 fisica-104 fisica-107"], [9, "matematica-135 matematica-207 matematica-208 matematica-213 fisica-178"],
    [10, "matematica-154 matematica-155 matematica-9 matematica-10 matematica-11 matematica-198 matematica-15"], [12, "matematica-77 matematica-78 matematica-79 matematica-80 matematica-19 matematica-20 matematica-200"]].forEach(function (x) { x[1].split(" ").forEach(function (k) { ANO_EX[k] = x[0]; }); });
  var ANOS = [
    { y: 6, n: "6º", t: "6º ano", l: "6º ano", e: "Ensino Fundamental", f: "Domina as quatro operações, divide quantidades em frações e decimais e reconhece figuras pelos lados e pelos ângulos." },
    { y: 7, n: "7º", t: "7º ano", l: "7º ano", e: "Ensino Fundamental", f: "Trabalha com números negativos, proporção e porcentagem, resolve as primeiras equações e sabe a diferença entre calor e temperatura." },
    { y: 8, n: "8º", t: "8º ano", l: "8º ano", e: "Ensino Fundamental", f: "Resolve sistemas e inequações, fatora expressões, calcula áreas e volumes e entende de onde vêm a energia e a eletricidade de casa." },
    { y: 9, n: "9º", t: "9º ano", l: "9º ano", e: "Ensino Fundamental", f: "Resolve equações do 2º grau, usa Pitágoras e radicais, lê gráficos de função e descreve movimento, forças, luz e som." },
    { y: 10, n: "1º", t: "1º ano", l: "1º ano do Médio", e: "Ensino Médio", f: "Descreve situações com funções, exponencial e logaritmo, e explica movimentos com as leis de Newton, a energia e a hidrostática." },
    { y: 11, n: "2º", t: "2º ano", l: "2º ano do Médio", e: "Ensino Médio", f: "Usa trigonometria, matrizes, contagem e probabilidade, calcula sólidos e entende calor, gases, óptica e ondas." },
    { y: 12, n: "3º", t: "3º ano", l: "3º ano do Médio", e: "Ensino Médio", f: "Une álgebra e geometria no plano, trabalha com complexos, polinômios e estatística, e entende eletricidade, magnetismo e física moderna." }];
  var ANO_AR = { matematica: { y: "matematica", n: "Matemática", t: "Matemática", l: "Matemática", e: "Depois da escola", f: "Do pré-cálculo aos métodos matemáticos, na ordem dos cursos de exatas." },
    fisica: { y: "fisica", n: "Física", t: "Física", l: "Física", e: "Depois da escola", f: "Da mecânica à física moderna, com termodinâmica, eletromagnetismo e fluidos." },
    observacao: { y: "observacao", n: "Astronomia", t: "Astronomia", l: "Astronomia", e: "Depois da escola", f: "Do céu a olho nu às órbitas, às estrelas e à cosmologia." } };
  function anoI(y) { return ANO_AR[y] || ANOS.filter(function (a) { return a.y === +y; })[0] || null; }
  function anoDe(c, i) { var m = C[c].modulos[modDe(c, i)]; return m.etapa !== "escola" ? c : ANO_EX[ka(c, i)] || ANO_MOD[m.slug] || (m.seg === "Médio" ? 12 : 9); }
  function anoCl(y) { return ANO_AR[y] ? "an-ar" : "an-" + y; }
  function anoSelo(y) { var a = anoI(y); return a ? '<span class="an-s ' + anoCl(y) + '">' + esc(a.l) + "</span>" : ""; }
  function anosDoMod(c, mi) { var m = C[c].modulos[mi], v = []; for (var i = m.ini; i < m.ini + m.n; i++) { var y = anoDe(c, i); if (v.indexOf(y) < 0) v.push(y); } return v.sort(function (a, b) { return a - b; }); }
  ORD.forEach(function (c) { C[c].modulos.forEach(function (m, mi) {  // o texto de série que aparece em toda a plataforma passa a sair da classificação das aulas
    m.nivel0 = m.nivel; if (m.etapa === "faculdade") { m.nivel = "Graduação"; return; } if (m.etapa !== "escola") return;
    var v = anosDoMod(c, mi), a = anoI(v[0]), z = anoI(v[v.length - 1]); m.nivel = v.length < 2 ? a.l : a.n + (v.length > 2 ? " ao " : " e ") + z.l; }); });
  function ydm(c, mi) { var m = C[c].modulos[mi], i = m.ini; while (eu && i < m.ini + m.n - 1 && feita(c, i)) i++; return anoDe(c, i); }  // ano da aula em que o aluno está no módulo
  function anoVeste(y) { document.body.classList.add("ano-pg", anoCl(y)); }  // V79: a página inteira da aula usa a cor do ano
  function anoOk(y) { return !!anoI(y) && (y !== "observacao" || temAstro()); }
  function anoMeu() {  // o ano escolhido; sem escolha, o da última aula feita; sem nada, o objetivo das boas-vindas
    var pf = LS().perfil || {}, u; if (pf.ano && anoOk(pf.ano)) return pf.ano;
    u = eu && ultimaFeita(); if (u) { var c = u.split("-")[0], i = ki(u); if (C[c] && i && anoOk(anoDe(c, i))) return anoDe(c, i); }
    return { fund: 6, vest: 10, grad: "matematica", astro: temAstro() ? "observacao" : "fisica" }[pf.obj] || 6;
  }
  function anoSalva(y) { var o = LS(), a = anoI(y); if (!a) return; o.perfil = o.perfil || { d: dia() }; o.perfil.ano = a.y; if (!o.perfil.obj) o.perfil.obj = ANO_AR[y] ? (y === "observacao" ? "astro" : "grad") : a.y < 10 ? "fund" : "vest"; salvaLS(o); }
  function anoAulas(y) {  // aulas do ano, na ordem dos módulos: [{d, L:[i…]}]
    var g = []; DISC.forEach(function (d) { var L = []; for (var i = d.m.ini; i < d.m.ini + d.m.n; i++) if (String(anoDe(d.c, i)) === String(y)) L.push(i); if (L.length) g.push({ d: d, c: d.c, L: L }); });
    return g;
  }
  function anoConta(y) { var t = 0, f = 0, x = 0; anoAulas(y).forEach(function (g) { g.L.forEach(function (i) { t++; x += C[g.c].aulas[i - 1][6] || 0; if (eu && feita(g.c, i)) f++; }); }); return { t: t, f: f, x: x }; }
  function anoProx(y) {  // o módulo já começado vem antes; depois, a ordem do ano
    var G = anoAulas(y), p = null; G.forEach(function (g) { var fz = g.L.filter(function (i) { return feita(g.c, i); }).length, k = g.L.filter(function (i) { return !feita(g.c, i); })[0]; if (k && (!p || (fz && !p.a_))) p = { c: g.c, i: k, a: C[g.c].aulas[k - 1], a_: fz > 0 }; });
    return p;
  }
  function anoBlocos(y) {  // blocos de exercícios do ano; um bloco que passa por dois anos aparece em cada um só com a sua parte (as chaves de progresso não mudam)
    var bx = LS().bex || {}, out = [];
    blocos().forEach(function (b) {
      var g = 0, L = [], ex = 0, q = 0, lv = [0, 0, 0], n = 0, rs = bx[b.k] || {};
      b.aulas.forEach(function (i) { var a = C[b.c].aulas[i - 1], k = a[6] || 0; if (String(anoDe(b.c, i)) === String(y)) { L.push(i); ex += k; q += a[7] || 0; for (var z = 0; z < 3; z++) lv[z] += (a[8] || [0, 0, 0])[z]; for (var j = 0; j < k; j++) if (rs[g + j] != null) n++; } g += k; });
      if (L.length) out.push({ k: b.k, e: b.e, c: b.c, t: b.t, seg: b.seg, niv: [anoI(y).l], aulas: L, todas: b.aulas, ex: ex, q: q, lv: lv, n: n, y: y, parte: L.length < b.aulas.length });
    });
    return out;
  }
  function blocoPor(v) { var p = String(v).split("|"), b = blocos().filter(function (x) { return x.k === p[0]; })[0]; return b && p[1] ? anoBlocos(p[1]).filter(function (x) { return x.k === p[0]; })[0] || b : b; }
  var JG_ANO = [["reta", "Reta numérica", [6, 7], "Frações, decimais e porcentagem"], ["alvo", "Alvo", [6, 7], "As quatro operações"], ["equacao", "Conta secreta", [6], "Ordem das operações"], ["balanca", "Balança", [7, 8], "Equações do 1º grau"], ["grafico", "Gráfico vivo", [9, 10], "Gráficos do movimento"], ["funcao", "Cometa", [9, 10], "Funções e gráficos"], ["vetores", "Vetores", [10], "Soma de vetores"], ["canhao", "Canhão", [10], "Lançamento oblíquo"], ["orbita", "Órbita", [10], "Gravitação"], ["raio", "Raio", [9, 11], "Reflexão da luz"], ["ondas", "Ondas", [11, "fisica"], "Soma de ondas"], ["circuito", "Circuito", [8, 12, "fisica"], "Resistores e corrente"]];
  function anoJogos(y) { return JG_ANO.filter(function (j) { return j[2].map(String).indexOf(String(y)) >= 0; }); }
  window.PT_ANO = { lista: function () { return ANOS.slice(); }, info: anoI, cl: anoCl, selo: anoSelo, meu: function () { return anoMeu(); }, jogo: function (id) { var j = JG_ANO.filter(function (x) { return x[0] === id; })[0]; return j ? j[2] : []; } };

  var LUPA = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function anoRegua(y, tipo) {  // a régua dos anos: a mesma no Início, em Aulas e em Exercícios
    var G = [["Ensino Fundamental", ANOS.slice(0, 4)], ["Ensino Médio", ANOS.slice(4)], ["Depois da escola", ["matematica", "fisica", "observacao"].filter(anoOk).map(anoI)]], meu = (LS().perfil || {}).ano;
    return '<div class="an-regua' + (tipo === "home" ? " an-mini" : "") + '" role="group" aria-label="Escolha o ano">' + G.map(function (g, k) {
      return '<div class="an-grp an-g' + k + '" style="--n:' + g[1].length + '"><p>' + g[0] + "</p><div>" + g[1].map(function (a) {
        var on = String(a.y) === String(y), q = tipo === "home" ? null : tipo === "ex" ? (function () { var t = 0, n = 0; anoBlocos(a.y).forEach(function (b) { t += b.ex; n += b.n; }); return { t: t, f: n }; })() : anoConta(a.y);
        return '<button type="button" class="ano-b ' + anoCl(a.y) + (on ? " on" : "") + '" data-an="' + a.y + '" aria-pressed="' + on + '" aria-label="' + esc(a.l) + '"><b>' + esc(a.n) + "</b>" + (k < 2 ? "<span>ano</span>" : "") + (q && q.f ? '<i class="an-bar"><u style="width:' + Math.max(6, Math.round(100 * q.f / q.t)) + '%"></u></i>' : "") + (String(meu) === String(a.y) ? '<em class="an-meu" title="Seu ano"></em>' : "") + "</button>";
      }).join("") + "</div></div>";
    }).join("") + "</div>";
  }
  function anoLinha(c, i, comAno, n, px) {
    var a = C[c].aulas[i - 1], ok = eu && feita(c, i), st = ((LS().aula || {})[ka(c, i)]) || {}, em = !ok && (st.passo || st.lido);
    return '<li><a class="ano-l' + (ok ? " ok" : "") + (px ? " px" : "") + '" href="' + aulaUrl(c, i) + '">' + cvAula(c, i, { w: 52, q: ok ? "✓" : null }) + '<span class="an-lt"><b>' + esc(a[0]) + "</b>" + (comAno ? "<small>" + anoSelo(anoDe(c, i)) + esc(C[c].area) + "</small>" : "") + "</span>" + (px ? '<em class="an-lg">' + (em ? "Continuar" : "Começar") + "</em>" : '<span class="an-lm">' + (em ? "Em andamento" : a[1] + " min") + "</span>") + "</a></li>";
  }
  function anoMod(g, aberto, px) {
    var m = g.d.m, f = g.L.filter(function (i) { return eu && feita(g.c, i); }).length, mn = g.L.reduce(function (t, i) { return t + C[g.c].aulas[i - 1][1]; }, 0);
    return '<details class="an-mod"' + (aberto ? " open" : "") + '><summary>' + icoD(g.c, g.d.mi, 56, anoDe(g.c, g.L[0])) + "<span><b>" + esc(m.t) + "</b><small>" + (f ? f + " de " + pl(g.L.length, "aula") : pl(g.L.length, "aula")) + " · " + dur(mn) + '</small></span><i class="an-sv" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></i>' + (f ? '<i class="an-bar"><u style="width:' + Math.round(100 * f / g.L.length) + '%"></u></i>' : "") + "</summary><ol>" + g.L.map(function (i, k) { return anoLinha(g.c, i, false, k + 1, px && px.c === g.c && px.i === i); }).join("") + '</ol><a class="an-mv" href="' + discUrl(g.c, g.d.mi) + '">Fórmulas e lista de exercícios</a></details>';
  }
  function anoOrbe(y, n, f, un) {  // o ano no centro e um ponto na órbita para cada aula; os feitos ficam cheios
    var r = 104, pr = Math.max(1.6, Math.min(5.5, Math.PI * r / Math.max(1, n) * .62)), p = ""; for (var k = 0; k < n; k++) { var t = -Math.PI / 2 + 2 * Math.PI * k / n; p += '<circle cx="' + (120 + r * Math.cos(t)).toFixed(1) + '" cy="' + (120 + r * Math.sin(t)).toFixed(1) + '" r="' + (k < f ? pr * 1.25 : pr).toFixed(1) + '"' + (k < f ? ' class="f"' : "") + "/>"; }
    var a = anoI(y), mi = ANO_AR[y] ? C[y].modulos.map(function (m, i) { return etapaDe(m) !== "escola" ? i : -1; }).filter(function (i) { return i >= 0; })[0] : 0;
    return '<div class="an-orb"><div class="an-orbd"><svg viewBox="0 0 240 240" aria-hidden="true">' + p + '</svg><div class="an-orbc" aria-hidden="true">' + (ANO_AR[y] ? icoD(y, mi, 96) : "<b>" + a.n + "</b><span>ano</span>") + "</div></div><p><b>" + f + "</b> de " + n + " " + un + "</p></div>";
  }
  function anoCab(y, tipo) {
    var a = anoI(y), q = anoConta(y), meu = String((LS().perfil || {}).ano) === String(y), ac = "", px, tot, fz;
    if (tipo === "ex") {
      var B_ = anoBlocos(y), qs = 0; tot = 0; fz = 0; B_.forEach(function (b) { tot += b.ex; fz += b.n; qs += b.q; });
      ac = (ANO_AR[y] ? "" : '<button type="button" class="an-bt" data-antr="' + y + '">' + TR_SVG + "Treino rápido</button>") + (qs ? '<button type="button" class="an-bt' + (ANO_AR[y] ? "" : " lin") + '" data-ansim="' + y + '">Simulado de ' + Math.min(15, qs) + " questões</button>" : "") + '<a class="an-bt lin" href="' + R + "disciplinas/?ano=" + y + '">Ver as aulas</a>';
    } else {
      tot = q.t; fz = q.f; px = eu && anoProx(y);
      ac = (px ? '<a class="an-bt" href="' + aulaUrl(px.c, px.i) + '"><span><small>' + (fz ? "Continuar" : "Começar por") + "</small>" + esc(px.a[0]) + "</span>" + ICV.seta + "</a>" : "") + '<a class="an-bt lin" href="' + R + "exercicios/?ano=" + y + '">' + fmt(q.x) + " exercícios</a>";
    }
    var nb = tipo === "ex" ? anoBlocos(y) : null, orb = nb ? anoOrbe(y, nb.length, nb.filter(function (b) { return b.ex && b.n >= b.ex; }).length, nb.length === 1 ? "assunto completo" : "assuntos completos") : anoOrbe(y, tot, fz, fz === 1 ? "aula feita" : "aulas feitas");
    return '<section class="an-cab ' + anoCl(y) + '" data-a="' + y + '"><div class="an-ct"><p class="an-k">' + esc(a.e) + (meu ? '<span class="an-eh">' + ICV.ok + (ANO_AR[y] ? "Sua área" : "Seu ano") + "</span>" : "") + "</p><h2>" + (tipo === "ex" ? "Exercícios" + (ANO_AR[y] ? " de " : " do ") : "") + esc(a.t) + '</h2><p class="an-f">' + (ANO_AR[y] ? "" : "Ao fim do ano, o aluno: ") + esc(ANO_AR[y] ? a.f : a.f.charAt(0).toLowerCase() + a.f.slice(1)) + '</p><div class="an-ac">' + ac + (meu ? "" : '<button type="button" class="an-fixa" data-anmeu="' + y + '">' + (ANO_AR[y] ? "Marcar como minha área" : "Estou neste ano") + "</button>") + "</div></div>" + orb + "</section>";
  }
  function anoTiraJogos(y) {
    var J = anoJogos(y); if (!J.length) return "";
    return '<section class="an-jg"><h3>Treine jogando <small>jogos com assuntos ' + (ANO_AR[y] ? "de " : "do ") + esc(anoI(y).l) + '</small></h3><div>' + J.map(function (j) { return '<a class="an-j ' + anoCl(y) + '" href="' + R + "arcade/#" + j[0] + '"><span><b>' + esc(j[1]) + "</b><small>" + esc(j[3]) + "</small></span><em>Jogar</em></a>"; }).join("") + "</div></section>";
  }
  var AN = { y: 6, ar: "", tipo: "aulas" };
  function anoFiltro(tem) { return tem.length < 2 ? "" : '<div class="an-fl" role="group" aria-label="Matéria">' + [["", "Tudo"]].concat(tem.map(function (c) { return [c, C[c].area]; })).map(function (x) { return '<button type="button" data-anar="' + x[0] + '" class="' + (AN.ar === x[0] ? "on" : "") + '" aria-pressed="' + (AN.ar === x[0]) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function anoCorpo(q) {
    var cx = document.getElementById("an-corpo"); if (!cx) return; q = norm((q || "").trim()); var h = "", ex = AN.tipo === "ex", y = AN.y;
    if (q) {  // busca em todos os anos
      var n = 0, V = ANOS.map(function (a) { return a.y; }).concat(["matematica", "fisica", "observacao"].filter(anoOk));
      V.forEach(function (v) {
        var li = ex ? anoBlocos(v).filter(function (b) { return (" " + norm([b.t].concat(b.aulas.map(function (i) { return C[b.c].aulas[i - 1][0]; })).join(" "))).indexOf(" " + q) >= 0; }).map(anoBloco)
          : [].concat.apply([], anoAulas(v).map(function (g) { return g.L.filter(function (i) { return (" " + norm(C[g.c].aulas[i - 1][0] + " " + (C[g.c].aulas[i - 1][5] || "") + " " + g.d.m.t)).indexOf(" " + q) >= 0; }).map(function (i) { return anoLinha(g.c, i); }); }));
        if (!li.length) return; n += li.length; h += '<section class="an-res ' + anoCl(v) + '"><h3>' + anoSelo(v) + "<small>" + (ex ? pl(li.length, "bloco") : pl(li.length, "aula")) + "</small></h3>" + (ex ? '<div class="an-bls">' + li.join("") + "</div>" : '<ol class="an-ls">' + li.join("") + "</ol>") + "</section>";
      });
      cx.innerHTML = n ? h : '<p class="vazio">Nada encontrado. Tente outra palavra, como fração, função ou energia.</p>'; return;
    }
    h = anoCab(y, AN.tipo);
    var ars = ["matematica", "fisica", "observacao"], G = ex ? anoBlocos(y) : anoAulas(y), tem = ars.filter(function (c) { return G.some(function (g) { return g.c === c; }); }); if (tem.indexOf(AN.ar) < 0) AN.ar = "";
    h += '<div class="' + anoCl(y) + '">' + anoFiltro(tem);
    tem.forEach(function (c) {
      if (AN.ar && AN.ar !== c) return; var L = G.filter(function (g) { return g.c === c; }), na = L.reduce(function (s_, g) { return s_ + (ex ? g.ex : g.L.length); }, 0), px = !ex && eu && anoProx(y), larg = innerWidth > 760;
      h += '<section class="an-area"><h3>' + esc(ANO_AR[y] ? "Todos os módulos" : C[c].area) + " <small>" + (ex ? fmt(na) + " exercícios" : pl(na, "aula")) + "</small></h3>" + (ex ? '<div class="an-bls">' + L.map(anoBloco).join("") + "</div>" : '<div class="an-mods">' + L.map(function (g, k) { return anoMod(g, larg ? !ANO_AR[y] || k < 2 : px ? g.c === px.c && g.L.indexOf(px.i) >= 0 : k === 0, px); }).join("") + "</div>") + "</section>";
    });
    cx.innerHTML = h + anoTiraJogos(y) + "</div>";
  }
  function anoBloco(b) {
    var st = b.ex && b.n >= b.ex ? "Rever" : b.n ? "Continuar" : "Treinar";
    return '<a class="an-bl ' + anoCl(b.y) + '" href="' + R + "exercicios/?b=" + b.k + "&ano=" + b.y + '">' + cvAula(b.c, b.aulas[0], { w: 56, cls: "icd" }) + '<span class="an-bx"><b>' + esc(b.t) + "</b><small>" + pl(b.ex, "exercício") + (b.n ? " · " + b.n + (b.n === 1 ? " feito" : " feitos") : "") + '</small></span><em>' + st + "</em>" + (b.n ? '<i class="an-bar"><u style="width:' + Math.max(4, Math.round(100 * b.n / b.ex)) + '%"></u></i>' : "") + "</a>";
  }
  function anoPagina(tipo) {
    var p = QS.get("ano"), e = QS.get("etapa"), ar = QS.get("area") || ""; AN.tipo = tipo;
    AN.y = p && anoOk(p) ? p : e === "faculdade" ? (ar === "fisica" ? "fisica" : "matematica") : (e === "astronomia" || ar === "observacao") && temAstro() ? "observacao" : anoMeu(); if (!ANO_AR[AN.y]) AN.y = +AN.y;
    AN.ar = !ANO_AR[AN.y] && (ar === "matematica" || ar === "fisica") ? ar : "";
    trilha([["Início", R], [tipo === "ex" ? "Exercícios" : "Aulas"]]);
    main.innerHTML = '<section class="an-pg"><header class="an-topo"><div><h1>' + (tipo === "ex" ? "Exercícios" : "Aulas") + "</h1><p>" + (tipo === "ex" ? "Escolha o seu ano e treine por assunto. Todo exercício tem resolução." : "Escolha o seu ano e abra a aula. Depois do 3º ano, os conteúdos ficam por área.") + '</p></div><label class="ano-q">' + LUPA + '<input type="search" id="ano-q" placeholder="' + (tipo === "ex" ? "Buscar em todos os anos" : "Buscar aula em todos os anos") + '" aria-label="Buscar em todos os anos" autocomplete="off"></label></header><div id="an-reg">' + anoRegua(AN.y, tipo) + '</div><div id="an-corpo" aria-live="polite"></div><div id="an-extra"></div></section>';
    anoCorpo(""); document.getElementById("ano-q").addEventListener("input", function () { anoCorpo(this.value); document.getElementById("an-reg").classList.toggle("an-off", !!this.value.trim()); });
  }
  function anoVai(y) {
    if (PG === "inicio") { anoSalva(y); var pt = document.querySelector(".an-portas"); if (pt) pt.outerHTML = portas(); return; }
    AN.y = ANO_AR[y] ? y : +y; AN.ar = ""; var q = document.getElementById("ano-q"); if (q) q.value = "";
    var rg = document.getElementById("an-reg"); rg.classList.remove("an-off"); rg.querySelectorAll("[data-an]").forEach(function (b) { var on = b.getAttribute("data-an") === String(y); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    history.replaceState(null, "", "?ano=" + y); anoCorpo("");
  }
  function portas() {  // Início: três portas do mesmo tamanho (aulas, exercícios e jogo), no ano do aluno
    var y = anoMeu(), a = anoI(y), q = anoConta(y), px = anoProx(y), B_ = anoBlocos(y), bl = B_.filter(function (b) { return b.n && b.n < b.ex; })[0] || B_.filter(function (b) { return !b.n; })[0] || B_[0], nb = B_.reduce(function (s_, b) { return s_ + b.n; }, 0), J = null, de = ANO_AR[y] ? "de " : "do ";
    try { J = JSON.parse(localStorage.getItem("pt_jor_prox") || "null"); } catch (e) {} var novo = !J || !J.id; if (novo) J = { id: "abaco", pl: "Ábaco", f: "Mercado das Moedas", i: 0, n: 7 };
    return '<section class="an-portas ' + anoCl(y) + '"><header><h2>Por onde vamos hoje?</h2><p>' + ((LS().perfil || {}).ano ? "Mostrando " + (ANO_AR[y] ? "" : "o ") + "<b>" + esc(a.l) + "</b>.<span class=\"an-dk\"> Toque em outro para trocar.</span>" : "Escolha o seu ano e a plataforma se ajusta a ele.") + "</p></header>" + anoRegua(y, "home")
      + '<div class="an-tres"><article class="an-p an-p1"><a class="an-pt" href="' + R + "disciplinas/?ano=" + y + '"><h3>Aulas</h3><p>' + pl(q.t, "aula") + " " + de + esc(a.l) + (q.f ? " · " + pl(q.f, "feita") : "") + '</p></a><p class="an-pn"><small>' + (px ? q.f ? "Continue em" : "Comece por" : "Tudo pronto") + "</small><b>" + (px ? esc(px.a[0]) : "Todas as aulas feitas") + '</b></p><a class="an-pb" href="' + (px ? aulaUrl(px.c, px.i) : R + "disciplinas/?ano=" + y) + '">' + (px ? "Estudar" : "Rever") + "</a></article>"
      + '<article class="an-p an-p2"><a class="an-pt" href="' + R + "exercicios/?ano=" + y + '"><h3>Exercícios</h3><p>' + fmt(q.x) + " " + de + esc(a.l) + (nb ? " · " + pl(nb, "feito") : "") + '</p></a><p class="an-pn"><small>' + (bl && bl.n ? "Continue em" : "Treine") + "</small><b>" + (bl ? esc(bl.t) : "Todos os assuntos") + '</b></p><a class="an-pb" href="' + R + "exercicios/?" + (bl ? "b=" + bl.k + "&" : "") + "ano=" + y + '">Treinar</a></article>'
      + '<article class="an-p an-p3"><span class="an-im" style="background-image:url(' + R + "personagens/jornada/cena-" + esc(J.id) + '.webp)"></span><a class="an-pt" href="' + R + 'jornada/"><h3>Jogar</h3><p>Modo História · ' + esc(J.pl) + '</p></a><p class="an-pn"><small>' + (J.f ? "Fase " + (J.i + 1) + " de " + J.n : "Planeta restaurado") + "</small><b>" + esc(J.f || "História completa") + '</b></p><a class="an-pb" href="' + R + "jornada/" + (novo ? "" : J.f ? "#" + esc(J.id) : "#c" + (J.cap || 1)) + '"' + (novo || !J.f ? "" : " data-segue") + '>' + (J.f ? "Jogar" : "Rever") + '</a><a class="an-p3a" href="' + R + 'arcade/">Arcade</a></article></div></section>';
  }
  function cardDisc(d) {
    var c = d.c, m = d.m, f = eu ? discFeitas(c, d.mi) : 0, aulas = C[c].aulas.slice(m.ini - 1, m.ini - 1 + m.n);
    var q = norm([m.t, m.nivel, C[c].area, C[c].nome].concat(aulas.map(function (a) { return a[0]; })).join(" "));
    var min = aulas.reduce(function (s, a) { return s + a[1]; }, 0), st = f >= m.n ? "feita" : f ? "andando" : "nova";
    return '<a class="disc dc2 a-' + c + " dc-" + st + '" href="' + discUrl(c, d.mi) + '" data-q="' + esc(q) + '" data-c="' + c + '" data-e="' + etapaDe(m) + '">'
      + tile(c, d.mi, { w: 96, q: st === "feita" ? "✓" : f + "/" + m.n })
      + '<span class="dc2-c"><span class="mcod">Módulo ' + modCod(c, d.mi) + '</span><b>' + esc(m.t) + '</b><span class="dc2-m">' + esc(C[c].area) + " · " + esc(m.nivel) + '</span><span class="dc2-i">' + pl(m.n, "conteúdo") + " · " + dur(min) + '</span><span class="achou"></span>'
      + '<span class="dc2-f"><span class="vbar"><i style="width:' + Math.round(100 * f / m.n) + '%"></i></span><em class="vpill">' + (st === "feita" ? "Rever" : st === "andando" ? "Continuar" : "Começar") + "</em></span></span></a>";
  }
  // 19/12 (V22): ícones minimalistas por disciplina — traço fino na cor do texto + um detalhe roxo (k = traço roxo, f = preenchimento roxo)
  var ICD = {
    "medidas-figuras-e-espaco": '<path d="M8 32L32 8l8 8-24 24zM14 26l4 4M20 20l4 4M26 14l4 4"/><circle class="f" cx="35" cy="35" r="3"/>',
    "dados-graficos-e-chance": '<path d="M8 40h32M13 40V28M23 40V18M33 40V24"/><path class="k" d="M11 18l11-8 13 6"/><circle class="f" cx="22" cy="10" r="2.4"/>',
    "terra-ceu-e-maquinas": '<circle cx="24" cy="26" r="11"/><path d="M13 26h22M24 15c-5 6-5 16 0 22M24 15c5 6 5 16 0 22"/><path class="k" d="M8 14a22 22 0 0 1 32 0"/><circle class="f" cx="40" cy="14" r="2.6"/>',
    "numeros-naturais-e-as-quatro-operacoes": '<path d="M15 9v12M9 15h12M27 15h12M10 29l10 10M20 29L10 39"/><path class="k" d="M27 34h12"/><circle class="f" cx="33" cy="28.5" r="1.6"/><circle class="f" cx="33" cy="39.5" r="1.6"/>',
    "multiplos-divisores-e-numeros-primos": '<circle cx="12" cy="12" r="2"/><circle cx="36" cy="12" r="2"/><circle cx="12" cy="24" r="2"/><circle cx="36" cy="36" r="2"/><circle cx="24" cy="36" r="2"/><circle class="f" cx="24" cy="12" r="2.6"/><circle class="f" cx="24" cy="24" r="2.6"/><circle class="f" cx="36" cy="24" r="2.6"/><circle class="f" cx="12" cy="36" r="2.6"/>',
    "fracoes-e-numeros-decimais": '<circle cx="24" cy="24" r="15"/><path d="M24 9v30M9 24h15"/><path class="fk" d="M24 24V9a15 15 0 0 1 15 15z"/>',
    "numeros-inteiros-razao-e-proporcao": '<path d="M6 28h36M38 24l4 4-4 4M12 25v6M18 25v6M30 25v6M36 25v6"/><circle class="f" cx="24" cy="28" r="3"/><path class="k" d="M24 20c-4-6-10-6-12 0"/>',
    "algebra-expressoes-e-equacoes": '<path d="M24 10v28M14 38h20M10 16h28M10 16l-5 11h10zM38 16l-5 11h10z"/><circle class="f" cx="24" cy="10" r="2.2"/>',
    "geometria-do-ensino-fundamental": '<path d="M8 38L22 12l14 26z"/><circle class="k" cx="34" cy="16" r="7"/>',
    "potencias-raizes-e-equacao-do-2o-grau": '<path d="M6 30h36M24 8v34"/><path class="k" d="M11 10c4 26 22 26 26 0"/><circle class="f" cx="24" cy="29.5" r="2.4"/>',
    "funcoes": '<path d="M8 8v32h32"/><path class="k" d="M12 34c8-2 10-18 16-20s8 4 10 6"/><circle class="f" cx="28" cy="14" r="2.4"/>',
    "exponencial-e-logaritmo": '<path d="M8 8v32h32"/><path d="M12 22c6 0 10 2 14 6s8 8 12 8" stroke-dasharray="2 3"/><path class="k" d="M12 36c10 0 16-4 24-26"/>',
    "trigonometria": '<circle cx="24" cy="24" r="15"/><path d="M24 24h15M24 24l11-10M35 14v10"/><path class="k" d="M31 24a7 7 0 0 0-2-4.8"/>',
    "geometria-plana-e-espacial": '<path d="M10 16l14-7 14 7v16l-14 7-14-7zM10 16l14 7 14-7M24 23v16"/><path class="k" d="M24 23l14-7"/>',
    "combinatoria-probabilidade-e-sequencias": '<rect x="9" y="9" width="30" height="30" rx="6"/><circle cx="17" cy="17" r="1.8"/><circle cx="31" cy="31" r="1.8"/><circle cx="31" cy="17" r="1.8"/><circle cx="17" cy="31" r="1.8"/><circle class="f" cx="24" cy="24" r="2.6"/>',
    "matrizes-determinantes-e-sistemas-lineares": '<path d="M14 9H9v30h5M34 9h5v30h-5"/><circle cx="30" cy="17" r="1.8"/><circle cx="18" cy="31" r="1.8"/><circle class="f" cx="18" cy="17" r="2.6"/><circle class="f" cx="30" cy="31" r="2.6"/><path class="k" d="M18 17l12 14" stroke-dasharray="2 3"/>',
    "numeros-complexos-e-polinomios": '<path d="M6 30h36M14 6v36"/><path class="k" d="M14 30L34 12"/><circle class="f" cx="34" cy="12" r="2.6"/><path d="M22 30a8 8 0 0 0-2-5.5"/>',
    "pre-calculo": '<path d="M8 8v32h32"/><path d="M30 8v32" stroke-dasharray="2 3"/><path class="k" d="M12 36c8 0 14-4 15-24M33 8c1 18 4 22 7 22"/>',
    "calculo-i": '<path d="M8 8v32h32"/><path d="M11 36c10-2 12-20 27-24"/><path class="k" d="M10 32L38 18"/><circle class="f" cx="22" cy="26" r="2.4"/>',
    "calculo-ii-e-iii": '<path d="M8 8v32h32"/><path d="M11 30c8-16 18-18 27-8"/><path class="k" d="M18 40V19M24 40V15M30 40V16"/>',
    "algebra-linear": '<path d="M10 38L30 32M10 38L16 16"/><path class="k" d="M10 38L36 10"/><path d="M16 16l20-6M30 32l6-22" stroke-dasharray="2 3"/><circle class="f" cx="36" cy="10" r="2.4"/>',
    "geometria-analitica": '<path d="M6 36h36M12 6v36"/><circle cx="28" cy="20" r="10"/><circle class="f" cx="28" cy="20" r="2.4"/><path class="k" d="M28 20l7 7"/>',
    "equacoes-diferenciais": '<path d="M9 12l4-2M21 12l4-2M33 12l4-2M9 24l4 0M33 24l4 2M9 36l4 2M21 36l4 2M33 36l4 3"/><path class="k" d="M8 32c8-2 12-12 18-14s10 2 14 6"/>',
    "calculo-numerico": '<path d="M8 8v32h32"/><path d="M12 36v-4h7v-7h7v-6h7v-5h6"/><path class="k" d="M12 34c8-2 14-8 27-20"/>',
    "probabilidade-e-estatistica": '<path d="M8 40h32M12 40v-8M18 40V22M24 40V14M30 40V22M36 40v-8"/><path class="k" d="M8 34c6 0 8-24 16-24s10 24 16 24"/>',
    "metodos-matematicos": '<path d="M6 30h6V18h8v12h8V18h8v12h6"/><path class="k" d="M6 24c3-8 7-8 10 0s7 8 10 0 7-8 10 0 4 6 6 4"/>',
    "ciencias-primeiros-passos-na-fisica": '<circle cx="21" cy="21" r="11"/><path d="M29 29l10 10"/><circle class="f" cx="21" cy="21" r="3"/>',
    "fundamentos-de-fisica": '<circle cx="24" cy="27" r="13"/><path d="M20 9h8M24 9v5M35 15l2-2"/><path class="k" d="M24 27l6-6"/>',
    "cinematica": '<path d="M6 40h36"/><path d="M8 38c6-22 22-28 30-6" stroke-dasharray="2 3.5"/><path class="k" d="M30 16l6 6M36 16v6h-6"/><circle class="f" cx="8" cy="38" r="2.4"/>',
    "dinamica-as-leis-de-newton": '<path d="M6 36h36"/><rect x="12" y="22" width="14" height="14" rx="2"/><path class="k" d="M26 29h14M36 25l4 4-4 4"/>',
    "energia-e-quantidade-de-movimento": '<path d="M10 8h28M24 8l-9 22"/><path d="M15 30a20 20 0 0 0 18 0" stroke-dasharray="2 3"/><circle class="f" cx="15" cy="31" r="4"/>',
    "estatica-e-hidrostatica": '<path d="M10 14v24h28V14"/><path d="M10 26c4-2 6 2 10 0s6 2 10 0 6 2 8 0"/><rect class="k" x="19" y="19" width="10" height="10" rx="1.5"/>',
    "termologia": '<path d="M20 30V10a4 4 0 0 1 8 0v20"/><circle cx="24" cy="34" r="6"/><circle class="f" cx="24" cy="34" r="3"/><path class="k" d="M24 31V17"/><path d="M32 14h4M32 20h4M32 26h4"/>',
    "optica": '<path d="M24 8c4 6 4 26 0 32c-4-6-4-26 0-32z"/><path d="M6 16h18l14 10M6 32h18l14-6"/><circle class="f" cx="38" cy="26" r="2.4"/>',
    "optica-e-ondas": '<path d="M14 38L26 12l12 26z"/><path d="M4 26l16-2"/><path class="k" d="M32 24l12-6M33 27l11 1"/>',
    "eletricidade-e-magnetismo": '<path d="M14 10v14a10 10 0 0 0 20 0V10"/><path class="k" d="M14 10h6v6h-6zM28 10h6v6h-6z"/><path d="M8 36c4 4 28 4 32 0" stroke-dasharray="2 3"/>',
    "fisica-moderna-no-ensino-medio": '<ellipse cx="24" cy="24" rx="17" ry="6.5"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-60 24 24)"/><circle class="f" cx="24" cy="24" r="3"/>',
    "mecanica-fisica-i": '<path d="M6 38h36L6 16z"/><rect x="14" y="17" width="10" height="10" rx="1.5" transform="rotate(31.4 19 22)"/><path class="k" d="M24 28l9 5.5M30 30l3 3.5-4 1"/>',
    "oscilacoes-ondas-e-calor-fisica-ii": '<path d="M24 6v4l-6 3 12 3-12 3 12 3-12 3 6 3v2"/><rect class="k" x="17" y="30" width="14" height="10" rx="2"/>',
    "eletromagnetismo-fisica-iii": '<path d="M24 6v36"/><ellipse cx="24" cy="24" rx="7" ry="3"/><ellipse cx="24" cy="24" rx="15" ry="6" stroke-dasharray="2 3"/><path class="k" d="M24 12V6M20 10l4-4 4 4"/>',
    "fisica-moderna-fisica-iv": '<path d="M34 8v32"/><path class="k" d="M6 24c2-4 3-4 5 0s3 4 5 0 3-4 5 0 3 4 5 0"/><path d="M26 24h6M28 20l4 4-4 4M36 16l6-4M36 24h6"/>',
    "circuitos-eletricos": '<path d="M10 14h10l2-4 3 8 3-8 2 4h8v20H10V22"/><path class="k" d="M6 22h8M8 27h4"/>',
    "termodinamica": '<path d="M12 10v28h24V10"/><path d="M12 20h24M24 20V8"/><path class="k" d="M18 32c2-3-2-5 0-8M24 32c2-3-2-5 0-8M30 32c2-3-2-5 0-8"/>',
    "mecanica-dos-fluidos": '<path d="M4 14c10 0 12 4 20 4s10-4 20-4M4 34c10 0 12-4 20-4s10 4 20 4"/><ellipse class="k" cx="24" cy="24" rx="8" ry="4"/>',
    "fisica-experimental": '<path d="M19 8h10M21 8v12L11 38h26L27 20V8"/><path class="k" d="M15 31h18"/><circle class="f" cx="22" cy="35" r="1.4"/><circle class="f" cx="27" cy="34" r="1.4"/>',
    "fisica-avancada-analitica-quantica-e-estatistica": '<path d="M6 10v28h36V10"/><path class="k" d="M6 30c4-14 8-14 12 0s8 14 12 0 8-14 12 0"/>',
    "astronomia-de-posicao": '<circle cx="24" cy="24" r="16"/><ellipse cx="24" cy="24" rx="16" ry="5"/><path d="M24 8v32" stroke-dasharray="2 3"/><circle class="f" cx="32" cy="14" r="2.4"/>',
    "mecanica-celeste": '<ellipse cx="24" cy="24" rx="17" ry="10"/><circle class="f" cx="18" cy="24" r="3.4"/><circle cx="39" cy="20" r="2.2"/>',
    "radiacao-e-estrelas": '<path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5"/><circle class="k" cx="24" cy="24" r="6"/><circle class="f" cx="24" cy="24" r="2.4"/>',
    "galaxias-e-cosmologia": '<path d="M24 24c0-4 6-4 6 1s-6 9-11 6-6-13 2-16 18 2 18 12-10 18-20 14"/><circle class="f" cx="24" cy="24" r="2.6"/>',
    "relatividade-geral-e-ondas-gravitacionais": '<path d="M4 14c10 0 14 10 20 10s10-10 20-10M4 22c10 0 14 10 20 10s10-10 20-10M12 8c0 10 6 14 12 22M36 8c0 10-6 14-12 22"/><circle class="f" cx="24" cy="22" r="4"/>'
  };
  function icoD(c, mi, w, y) { return w >= 90 ? '<span class="icd icm" style="--w:' + w + 'px">' + mvSvg(MV_MOD[C[c].modulos[mi].slug] || "estrela") + "</span>" : cvMod(c, mi, { w: w || 56, cls: "icd", y: y }); }
  function linhaDisc(d) {  // 19/12 (V21): linha no estilo "Assuntos para revisar"
    var c = d.c, m = d.m, f = eu ? discFeitas(c, d.mi) : 0, aulas = C[c].aulas.slice(m.ini - 1, m.ini - 1 + m.n);
    var q = norm([m.t, m.nivel, C[c].area, C[c].nome].concat(aulas.map(function (a) { return a[0]; })).join(" "));
    var min = aulas.reduce(function (s, a) { return s + a[1]; }, 0), st = f >= m.n ? "feita" : f ? "andando" : "nova";
    return '<a class="disc dr a-' + c + " dr-" + st + '" href="' + discUrl(c, d.mi) + '" data-q="' + esc(q) + '" data-c="' + c + '" data-e="' + etapaDe(m) + '">' + icoD(c, d.mi, 56)
      + '<span class="dr-t"><span class="mcod">Módulo ' + modCod(c, d.mi) + '</span><b>' + esc(m.t) + "</b><small>" + esc(m.nivel) + " · " + pl(m.n, "conteúdo") + " · " + dur(min) + '</small><span class="achou"></span><span class="dr-p"><span class="vbar"><i style="width:' + Math.round(100 * f / m.n) + '%"></i></span><i>' + f + "/" + m.n + "</i></span></span>"
      + '<em class="dr-b">' + (st === "feita" ? "Rever" : st === "andando" ? "Continuar" : "Começar") + "</em></a>";
  }

  // ---------- medalhas no estilo emblema de missão espacial
  var FORMAS = [
    (function () { var s = ""; for (var k = 0; k <= 120; k++) { var t = k / 120 * 2 * Math.PI, r = 54 + 3.2 * Math.cos(12 * t); s += (k ? "L" : "M") + (r * Math.sin(t)).toFixed(1) + " " + (-r * Math.cos(t)).toFixed(1); } return s + "Z"; })(),
    "M-50 -54H50V2C50 32 26 52 0 62C-26 52 -50 32 -50 2Z",
    "M-55 0A55 55 0 1 0 55 0A55 55 0 1 0 -55 0Z",
    "M-42 -20A42 42 0 0 1 42 -20V20A42 42 0 0 1 -42 20Z"
  ];
  var ICO = {
    foguete: '<path d="M0 -19C8 -11 9 -1 7 8H-7C-9 -1 -8 -11 0 -19Z" fill="#fff"/><circle cy="-5" r="3.4" fill="#B9A2FF"/><path d="M-7 1-13 11-7 9ZM7 1 13 11 7 9Z" fill="#8762F3"/><path d="M-4 9 0 18 4 9Z" fill="#F5C54A"/>',
    lua: '<path d="M5 -16A16 16 0 1 0 16 8A13 13 0 1 1 5 -16Z" fill="#fff"/><circle cx="-6" cy="2" r="2.2" fill="#C9D8EE"/><circle cx="-1" cy="9" r="1.5" fill="#C9D8EE"/>',
    planeta: '<circle r="10" fill="#fff"/><path d="M-10 -1H10" stroke="#C9D8EE" stroke-width="2"/><ellipse rx="19" ry="5.5" fill="none" stroke="#F5C54A" stroke-width="2.4" transform="rotate(-18)"/>',
    cometa: '<path d="M2 -2-16 16M-1 -6-17 6M6 1-6 17" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><circle cx="7" cy="-7" r="7.5" fill="#fff"/><circle cx="7" cy="-7" r="3.4" fill="#F5C54A"/>',
    luneta: '<g transform="rotate(-28)"><rect x="-16" y="-5" width="27" height="10" rx="2" fill="#fff"/><rect x="11" y="-6.5" width="5" height="13" rx="1" fill="#F5C54A"/></g><path d="M-1 4-9 18M-1 4 7 18M-1 4V18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
    supernova: '<path d="M0 -18 4.5 -5.5 17 -6 7.5 2.5 11.5 15 0 7.5-11.5 15-7.5 2.5-17 -6-4.5 -5.5Z" fill="#F5C54A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>',
    capacete: '<rect x="-9" y="12" width="18" height="6" rx="2" fill="#C9D8EE"/><circle r="15" fill="#fff"/><path d="M-11 -2A11 9 0 0 1 11 -2V3A11 8 0 0 1 -11 3Z" fill="#1B1726"/><path d="M-6 -4Q-2 -7 3 -6" stroke="#B9A2FF" stroke-width="2" fill="none" stroke-linecap="round"/>',
    galaxia: '<path d="M0 0C0 -5 7 -6 9 -1S7 11 0 11-12 4-10 -4 1 -13 9 -9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle r="3" fill="#F5C54A"/>'
  };
  function estrela(x, y, r) { var s = ""; for (var k = 0; k < 10; k++) { var a = k * Math.PI / 5, rr = k % 2 ? r * .45 : r; s += (k ? "L" : "M") + (x + rr * Math.sin(a)).toFixed(1) + " " + (y - rr * Math.cos(a)).toFixed(1); } return '<path d="' + s + 'Z" fill="#F5C54A"/>'; }
  function emblema(x, i) {
    var d = FORMAS[i % 4], id = "em" + i + Math.random().toString(36).slice(2, 6), L = x.rot, fs = Math.min(13, 60 / (L.length * .52));
    var faixas = i % 4 === 2 ? '<path d="M-70 40 40 -70M-55 55 55 -55" stroke="#F5C54A" stroke-width="9" opacity=".9"/><path d="M-62 48 48 -62" stroke="#8762F3" stroke-width="7"/>' : "";
    return '<svg viewBox="0 0 120 134" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + d + '" transform="scale(.78)"/></clipPath></defs><g transform="translate(60 66)">'
      + '<path d="' + d + '" fill="#8762F3"/><path d="' + d + '" transform="scale(.89)" fill="#fff"/>'
      + '<g clip-path="url(#' + id + ')"><rect x="-60" y="-66" width="120" height="134" fill="#4A2FB0"/>' + faixas
      + '<rect x="-60" y="13" width="120" height="19" fill="#B9A2FF"/><rect x="-60" y="32" width="120" height="40" fill="#2A1C6B"/>'
      + estrela(-21, -27, 4) + estrela(0, -33, 5) + estrela(21, -27, 4) + estrela(-30, 42, 2.6) + estrela(30, 42, 2.6)
      + '<g transform="translate(0 -6) scale(.95)">' + ICO[x.ico] + "</g>"
      + '<text y="27.5" text-anchor="middle" font-family="Oswald,\'Space Grotesk\',sans-serif" font-weight="600" font-size="' + fs.toFixed(1) + '" letter-spacing=".6" fill="#fff">' + esc(L) + "</text></g></g></svg>";
  }
  function medalhas() {
    var tot = total(), n = noites(), hn = hojeN(), l = luz();
    var areas = ORD.filter(function (c) { return nFeitas(c) > 0; }).length;
    var discOk = DISC.filter(function (d) { return discFeitas(d.c, d.mi) === d.m.n; }).length;
    var cursoOk = ORD.filter(function (c) { return nFeitas(c) === C[c].aulas.length; }).length;
    return [{ rot: "1ª LUZ", nome: "Primeira luz", desc: "Concluir o primeiro conteúdo", v: tot, meta: 1, un: ["conteúdo", "conteúdos"], ico: "foguete" },
      { rot: "3 NOITES", nome: "Três noites", desc: "Estudar 3 noites seguidas", v: n, meta: 3, un: ["noite", "noites"], ico: "lua" },
      { rot: "ÓRBITA", nome: "Órbita completa", desc: "Estudar 7 noites seguidas", v: n, meta: 7, un: ["noite", "noites"], ico: "planeta" },
      { rot: "MARATONA", nome: "Maratona", desc: "Concluir 5 conteúdos num só dia", v: hn, meta: 5, un: ["conteúdo", "conteúdos"], ico: "cometa" },
      { rot: "DISCIPLINA", nome: "Disciplina fechada", desc: "Terminar uma disciplina inteira", v: discOk, meta: 1, un: ["disciplina", "disciplinas"], ico: "luneta" },
      { rot: "SUPERNOVA", nome: "Supernova", desc: "Juntar 1.000 de luz", v: l, meta: 1000, un: ["de luz", "de luz"], ico: "supernova" },
      { rot: "EXPLORADOR", nome: "Explorador", desc: "Estudar nas 3 áreas", v: areas, meta: ORD.length, un: ["área", "áreas"], ico: "capacete" },
      { rot: "VIA LÁCTEA", nome: "Via Láctea", desc: "Terminar um curso inteiro", v: cursoOk, meta: 1, un: ["curso", "cursos"], ico: "galaxia" }]
      .map(function (x) { x.ok = x.v >= x.meta; return x; });
  }
  function medalha(x, i, curta) {
    var falta = x.meta - Math.min(x.v, x.meta), un = falta === 1 ? x.un[0] : x.un[1];
    return '<div class="emb' + (x.ok ? " ganha" : "") + '" title="' + esc(x.nome + ": " + x.desc) + '">' + emblema(x, i) + (x.ok ? "" : '<span class="cad" aria-label="bloqueada"></span>')
      + "<b>" + esc(x.nome) + "</b>" + (curta ? "" : "<small>" + esc(x.desc) + "</small>")
      + (x.ok ? '<em class="m-ok">Conquistada</em>' : '<div class="bar"><i style="width:' + Math.round(100 * Math.min(x.v, x.meta) / x.meta) + '%"></i></div><em>faltam ' + fmt(falta) + " " + un + "</em>") + "</div>";
  }

  // ---------- blocos de gamificação
  function cardNivel() {
    var l = luz(), m = mag(l), alvo = Math.ceil(m - 1e-9) - 1, falta = (6 - alvo) * LUZ_MAG - l, pct = (l % LUZ_MAG) / LUZ_MAG, dash = 289;
    return '<section class="card nivel"><div class="estrela-n"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="46" fill="none" stroke="#25222D" stroke-width="6"/><circle cx="52" cy="52" r="46" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + '" stroke-dashoffset="' + (dash * (1 - pct)).toFixed(0) + '"/><defs><linearGradient id="g"><stop offset="0" stop-color="#6E4AE0"/><stop offset="1" stop-color="#A88BFF"/></linearGradient></defs></svg><b>' + magTxt(m) + "</b><span>MAG</span></div>"
      + '<div><span class="rot">Seu brilho</span><h4>Estrela de magnitude ' + magTxt(m) + "</h4><p>" + magDesc(m) + " Quanto menor a magnitude, mais brilhante.</p>"
      + '<div class="xp"><i style="width:' + (pct * 100).toFixed(0) + '%"></i></div><div class="xp-l"><span>' + fmt(l) + " de luz</span><span>faltam " + fmt(falta) + " para a magnitude " + alvo + "</span></div></div></section>";
  }
  function cardSeq() {
    var n = noites(), sem = "";
    for (var i = 6; i >= 0; i--) { var d = antes(i), f = ST.prog.dias.indexOf(dia(d)) >= 0; sem += '<div class="' + (f ? "f" : i === 0 ? "h" : "") + '"><i></i>' + "DSTQQSS"[d.getDay()] + "</div>"; }
    return '<section class="card"><h3>Sequência</h3><div class="seq-n"><b>' + n + "</b><span>" + pl(n, "noite seguida", "noites seguidas").replace(/^\d+ /, "") + '</span></div><div class="semana">' + sem + '</div><p class="card-p">' + (n ? "Estude hoje para não perder a sequência." : "Conclua um conteúdo hoje para começar.") + "</p></section>";
  }
  function cardMissoes() {
    var hn = hojeN(), n = noites(), mis = [["Conclua 1 conteúdo hoje", hn, 1], ["Conclua 3 conteúdos hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]];
    return '<section class="card"><h3>Missões de hoje</h3>' + mis.map(function (x) { var v = Math.min(x[1], x[2]); return '<div class="missao' + (v >= x[2] ? " ok-m" : "") + '"><div><b>' + x[0] + "</b><small>" + v + " de " + x[2] + '</small><div class="bar"><i style="width:' + Math.round(100 * v / x[2]) + '%"></i></div></div><span class="pts">' + (v >= x[2] ? "Cumprida" : "+" + LUZ_AULA * x[2]) + "</span></div>"; }).join("") + "</section>";
  }

  function numeros() {
    var l = luz(), m = mag(l), alvo = Math.ceil(m - 1e-9) - 1, falta = (6 - alvo) * LUZ_MAG - l, n = noites(), hn = hojeN(), med = medalhas(), ganhas = med.filter(function (x) { return x.ok; }).length;
    var mis = [["Conclua 1 conteúdo hoje", hn, 1], ["Conclua 3 conteúdos hoje", hn, 3], ["Estude 3 noites seguidas", n, 3]], feitasM = mis.filter(function (x) { return x[1] >= x[2]; }).length, prox = mis.filter(function (x) { return x[1] < x[2]; })[0];
    var sem = ""; for (var i = 6; i >= 0; i--) sem += "<i" + (ST.prog.dias.indexOf(dia(antes(i))) >= 0 ? ' class="on"' : "") + "></i>";
    var u = R + "conquistas/";
    return '<div class="nums">'
      + '<a class="num" href="' + u + '"><span class="rot">Magnitude</span><b>' + magTxt(m) + '</b><div class="xp"><i style="width:' + Math.round(100 * (l % LUZ_MAG) / LUZ_MAG) + '%"></i></div><small>faltam ' + fmt(falta) + " de luz para a " + alvo + "</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Luz</span><b>' + fmt(l) + "</b><small>+" + LUZ_AULA + " por conteúdo concluído</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Noites seguidas</span><b>' + n + '</b><div class="sem7">' + sem + "</div><small>últimos 7 dias</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Missões de hoje</span><b>' + feitasM + "<em>/3</em></b><small>" + (prox ? esc(prox[0]) : "Todas cumpridas") + "</small></a>"
      + '<a class="num" href="' + u + '"><span class="rot">Medalhas</span><b>' + ganhas + "<em>/" + med.length + "</em></b><small>ver conquistas →</small></a></div>";
  }

  // ---------- páginas
  // ---------- estado de estudo no navegador (questões, flashcards, meta diária) · versão de teste
  function LSk() { return "pt_" + (eu ? eu.uid : "anon"); }
  function LS() { var o; try { o = JSON.parse(localStorage.getItem(LSk()) || "{}"); } catch (e) { o = {}; } o.resp = o.resp || {}; o.cards = o.cards || {}; o.hist = o.hist || []; o.meta = o.meta || 60; o.dia = o.dia || {}; if (o.dia.d !== dia()) o.dia = { d: dia(), q: 0, ok: 0, cards: 0 }; return o; }
  function salvaLS(o) { try { localStorage.setItem(LSk(), JSON.stringify(o)); } catch (e) {} try { desAgenda(); } catch (e) {} }
  var BANCO = null;
  function banco() { return BANCO ? Promise.resolve(BANCO) : fetch(R + "banco.json?" + ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1]).then(function (r) { return r.json(); }).then(function (b) { BANCO = b; return b; }); }
  function ganhaLuz(n) {
    n = Math.min(LUZ_AULA, Math.round(n)); if (n <= 0) return Promise.resolve();
    return garanteAluno().then(function () { return db.doc("alunos_teste/" + eu.uid).update({ luz: firebase.firestore.FieldValue.increment(n), nome: nomeCurto(eu), foto: eu.photoURL || "" }); })
      .then(function () { ST.aluno.luz = (ST.aluno.luz || 0) + n; desenhaBarra(); });
  }
  window.PT_LUZ = ganhaLuz;  // V34: exercício certo também vale luz (liga semanal)
  function aulaNome(k) { var p = k.split("-"), c = p[0], i = ki(k); return C[c] && C[c].aulas[i - 1] ? C[c].aulas[i - 1][0] : k; }
  function ultimaFeita() { var u = null, ud = ""; for (var k in ST.prog.aulas) if (ST.prog.aulas[k] >= ud) { ud = ST.prog.aulas[k]; u = k; } return u; }
  var INTERV = [0, 1, 3, 7, 15, 30];
  function addDias(n) { var d = new Date(); d.setDate(d.getDate() + n); return dia(d); }
  function cardsDevidos(o, b) {
    var L = [], h = dia();
    for (var k in ST.prog.aulas) { var x = b[k]; if (!x) continue; x.cards.forEach(function (cd, i) { var id = k + "-" + i, s = o.cards[id]; if (!s || s.p <= h) L.push({ id: id, k: k, cd: cd, novo: !s }); }); }
    return L;
  }
  function tag(t) { var m = { aula: "Conteúdo", q: "Questões", cards: "Flashcards", sim: "Simulado" }; return '<span class="tp tp-' + t + '"><i></i>' + m[t] + "</span>"; }
  function linhaPlano(x) {
    return '<a class="rit' + (x.ok ? " feito" : "") + '" href="' + x.u + '"><div class="rit-b"><div class="p"><i style="width:' + Math.round(100 * Math.min(1, x.pr || 0)) + '%"></i></div></div><div class="rit-t"><b>' + esc(x.t) + "</b><small>" + esc(x.s) + "</small></div>" + tag(x.tp) + "</a>";
  }

  // ---------- Plano de estudos: distribui as aulas que faltam pela sua meta diária
  function plano() {
    trilha([["Início", R], ["Plano de estudos"]]);
    var o = LS(), resto = [];
    ORD.forEach(function (c) { C[c].aulas.forEach(function (a, i) { if (!feita(c, i + 1)) resto.push({ c: c, i: i + 1, a: a, m: a[1] + 8 }); }); });
    var dias = [], cur = null, d = 0;
    resto.forEach(function (x) { if (!cur || cur.min + x.m > o.meta && cur.it.length) { cur = { d: d++, min: 0, it: [] }; dias.push(cur); } cur.it.push(x); cur.min += x.m; });
    var sem = []; dias.forEach(function (x) { var w = Math.floor(x.d / 5); (sem[w] = sem[w] || []).push(x); });
    var dataDe = function (n) { var dt = new Date(); var k = 0; while (n > 0 || dt.getDay() === 0 || dt.getDay() === 6) { dt.setDate(dt.getDate() + 1); if (dt.getDay() !== 0 && dt.getDay() !== 6) n--; if (++k > 900) break; } return dt; };
    var fdt = function (dt) { return dt.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", ""); };
    main.innerHTML = '<div class="pt-topo"><div><h2>Plano de estudos</h2><p>Os ' + resto.length + " conteúdos que faltam, distribuídos de segunda a sexta pela sua meta diária (conteúdo + questões). No ritmo atual, você termina tudo em <b>" + Math.ceil(dias.length / 5) + " semanas</b>.</p></div>"
      + '<label class="meta">Meta diária <select id="pt-meta">' + [30, 45, 60, 90, 120].map(function (m) { return '<option value="' + m + '"' + (m === o.meta ? " selected" : "") + ">" + dur(m) + "</option>"; }).join("") + "</select></label></div>"
      + sem.slice(0, 6).map(function (w, wi) {
        return '<section class="card semana-p"><h3>Semana ' + (wi + 1) + " <small>" + fdt(dataDe(w[0].d)) + " – " + fdt(dataDe(w[w.length - 1].d)) + "</small></h3>" + w.map(function (x) {
          return '<div class="pdia"><span class="pdia-d">' + (x.d === 0 ? "Hoje" : fdt(dataDe(x.d))) + "</span><div>" + x.it.map(function (t) { return '<a href="' + aulaUrl(t.c, t.i) + '" class="a-' + t.c + '"><i class="dot"></i>' + esc(t.a[0]) + "<small>" + esc(C[t.c].modulos[t.a[2]].t) + " · " + t.a[1] + " min + questões</small></a>"; }).join("") + "</div><small>" + dur(x.min) + "</small></div>";
        }).join("") + "</section>";
      }).join("") + (sem.length > 6 ? '<p class="vazio">E mais ' + (sem.length - 6) + " semanas depois dessas. O plano se refaz sozinho a cada conteúdo concluído.</p>" : "");
    document.getElementById("pt-meta").onchange = function () { var x = LS(); x.meta = +this.value; salvaLS(x); plano(); };
  }

  // ---------- Vestibulares (V44, 22/12): ENEM, Fuvest, Unicamp e Unesp + plano de estudo até a prova
  // Os dados das provas vêm dos editais/manuais oficiais (fontes em plataforma/dev/vestibulares_v44/FONTES_OFICIAIS.md).
  var VEST = /*VEST_DADOS*/[{"id":"enem","n":"ENEM","nome":"Exame Nacional do Ensino Médio","org":"Inep · edição consultada: ENEM 2026","prev":"2027-11-07","resumo":"Prova nacional em dois domingos. Serve para o SiSU e também abre vagas na USP (ENEM-USP), na Unicamp (ENEM-Unicamp, só cotas) e na Unesp (Unesp-Enem e bônus no vestibular).","formato":[["Fases","Fase única, em 2 dias."],["1º dia · 5h30","Linguagens (45), Ciências Humanas (45) e redação."],["2º dia · 5h","Ciências da Natureza (45: Química, Física e Biologia) e Matemática (45)."],["Física","O edital não fixa quantas das 45 de Natureza são de Física."],["Redação","Dissertativo-argumentativa. Nota de 0 a 1.000 em 5 competências de 0 a 200: norma escrita, tema e tipo de texto, argumentos, coesão e proposta de intervenção que respeite os direitos humanos."],["Nota","Teoria de Resposta ao Item (TRI): a nota não é só o número de acertos, depende da coerência das respostas."],["Edição 2026","Inscrições de 25/05 a 12/06; provas em 08/11 e 15/11."]],"mat":[["Razão, proporção, porcentagem e juros","Números inteiros, razão e proporção"],["Contagem, sequências e progressões","Combinatória, probabilidade e sequências"],["Figuras planas e espaciais, áreas, volumes, semelhança, circunferência","Geometria plana e espacial"],["Trigonometria do ângulo agudo","Trigonometria"],["Estatística (média, moda, mediana, desvio) e probabilidade","Combinatória, probabilidade e sequências"],["Funções de 1º e 2º grau","Funções"],["Funções exponenciais e logarítmicas","Exponencial e logaritmo"],["Plano cartesiano, retas e circunferências","Geometria analítica"],["Sistemas de equações","Matrizes, determinantes e sistemas lineares"]],"fis":[["Grandezas, notação científica, vetores e gráficos","Fundamentos de física"],["Cinemática","Cinemática"],["Leis de Newton, atrito e força centrípeta","Dinâmica: as leis de Newton"],["Energia, trabalho, potência, impulso e momento","Energia e quantidade de movimento"],["Torque, equilíbrio e hidrostática (Pascal, Arquimedes, Stevin)","Estática e hidrostática"],["Calor, gases ideais e máquinas térmicas","Termologia"],["Óptica e ondas","Óptica e ondas"],["Eletricidade, consumo de energia e magnetismo","Eletricidade e magnetismo"],["Gravitação, Kepler e origem do universo",null]],"dicas":["Toda questão parte da Matriz de Referência: estude por habilidade (ler gráfico, estimar, comparar) e não só por fórmula.","Com a TRI, errar questões fáceis e acertar difíceis pesa contra: resolva primeiro as que você domina e não chute sem critério.","Treine a prova inteira no tempo real: 90 questões no 2º dia em 5 horas dá cerca de 3 minutos por questão.","Na redação, a proposta de intervenção é uma competência inteira: treine fechar todo texto com ela."],"links":[["Página do ENEM no Inep","https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem"],["Matriz de Referência (programa)","https://download.inep.gov.br/download/enem/matriz_referencia.pdf"],["Cartilha da Redação 2026 (Inep)","https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/cartilha_enem_2026_da.pdf"],["Entenda a sua nota (TRI)","https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/entenda_a_sua_nota_no_enem_guia_do_participante.pdf"]],"antigas":"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem","fonte":"Edital Inep nº 64/2026, Matriz de Referência e cartilha da redação 2026"},{"id":"fuvest","n":"Fuvest","nome":"Fuvest · vestibular da USP","org":"Fuvest · edição consultada: Fuvest 2027 (e o anúncio da Fuvest 2028)","prev":"2027-10-31","resumo":"O vestibular da USP. A 1ª fase é igual para todos; a 2ª muda conforme a carreira. Atenção: a partir da Fuvest 2028, com provas em 2027, o 2º dia da 2ª fase muda (veja abaixo).","formato":[["1ª fase · até 5h","80 questões de múltipla escolha de todas as matérias, algumas interdisciplinares. Elimina quem acerta menos de 30% (24 questões)."],["2ª fase · 1º dia · até 4h","Fuvest 2027: 10 discursivas de Português e redação. Fuvest 2028: 8 questões de Linguagens e redação."],["2ª fase · 2º dia · até 4h","Fuvest 2027: 12 discursivas de 2 a 4 matérias da carreira. Fuvest 2028: 10 questões interdisciplinares em 6 tipos de prova; Engenharias e Física fazem o tipo Matemática + Ciências da Natureza; Matemática, Estatística e Computação do IME/ICMC fazem só Matemática."],["Correção","Cada discursiva vale de 0 a 5, com correção dupla e anônima. Nas questões de cálculo é preciso mostrar a resolução."],["Redação","A proposta pode oferecer mais de um gênero e você escolhe um (quem não marca a escolha zera). Pesos: tema, coletânea e autoria 3; tipo e gênero 2; coesão e coerência 3; norma padrão 2."],["Leituras","Há lista de leituras obrigatórias a cada edição (9 obras na Fuvest 2027)."],["Edição 2027","Inscrições de 17/08 a 09/10/2026; 1ª fase em 01/11; 2ª fase em 06 e 07/12."]],"mat":[["Números, porcentagem, juros, PA e PG","Números inteiros, razão e proporção"],["Plano cartesiano, retas, circunferências e sistemas até 3×3","Geometria analítica"],["Polinômios (fatoração, divisão)","Números complexos e polinômios"],["Funções de 1º e 2º grau, modulares, por partes, composta e inversa","Funções"],["Exponencial e logaritmo","Exponencial e logaritmo"],["Trigonometria, leis dos senos e cossenos","Trigonometria"],["Semelhança, relações métricas, poliedros e corpos redondos","Geometria plana e espacial"],["Contagem, probabilidade condicional, quartis, desvio-padrão, box-plot","Combinatória, probabilidade e sequências"]],"fis":[["Cinemática e dinâmica","Cinemática"],["Leis de Newton, gravitação e Kepler","Dinâmica: as leis de Newton"],["Trabalho, energia, impulso e colisões","Energia e quantidade de movimento"],["Hidrostática e hidrodinâmica (empuxo, vazão)","Estática e hidrostática"],["Calorimetria, dilatação, termodinâmica e ciclos","Termologia"],["Ondas, MHS, som, óptica e espectro eletromagnético","Óptica e ondas"],["Coulomb, circuitos, magnetismo e geração de energia elétrica","Eletricidade e magnetismo"],["Efeito fotoelétrico, radioatividade, semicondutores, quantização","Física moderna no Ensino Médio"],["Cosmologia, evolução estelar e Modelo Padrão",null]],"dicas":["A 2ª fase cobra a conta escrita: treine resolver com todos os passos, não só achar o número.","Confira na tabela de carreiras qual tipo de prova a sua faz no 2º dia: para Exatas, Matemática e Física pesam muito.","As questões da 2ª fase passam a ser interdisciplinares a partir da Fuvest 2028: treine problemas que misturam Matemática e Física.","Leia as obras obrigatórias com antecedência: elas caem na 1ª fase e no 1º dia da 2ª."],"links":[["Vestibular da USP (Fuvest)","https://www.fuvest.br/vestibular-da-usp/"],["Programa do vestibular 2027","https://www.fuvest.br/wp-content/uploads/fuvest2027-programa-vestibular.pdf"],["Guia de provas 2027","https://www.fuvest.br/wp-content/uploads/fuvest2027-guia-provas.pdf"],["Fuvest 2028: estrutura da 2ª fase","https://www.fuvest.br/wp-content/uploads/fuvest2028-fase2-estrutura-da-prova.pdf"],["ENEM-USP","https://www.fuvest.br/enem-usp/"]],"antigas":"https://www.fuvest.br/vestibular-da-usp/","fonte":"Resolução CoG nº 9008/2026, Guia de Provas e Programa da Fuvest 2027 e documento da Fuvest 2028"},{"id":"unicamp","n":"Unicamp","nome":"Vestibular Unicamp","org":"Comvest · edição consultada: Vestibular Unicamp 2027","prev":"2027-10-17","resumo":"A prova mais interdisciplinar das quatro. A 1ª fase fixa quantas questões há de cada matéria, e a 2ª fase muda conforme a área do curso em 1ª opção.","formato":[["1ª fase · até 5h","72 questões objetivas: 12 de Matemática, 12 de Português, 7 de Física, 7 de cada outra ciência, História, Geografia e Inglês, 3 de Filosofia e 3 de Sociologia. Para a 2ª fase é preciso nota de pelo menos 550."],["2ª fase · 1º dia · até 5h","Redação, 6 questões de Português e Literaturas e 4 interdisciplinares (Inglês e Ciências da Natureza)."],["2ª fase · 2º dia · até 5h","Para Exatas e Tecnológicas: 6 de Matemática, 5 de Física, 5 de Química e 2 interdisciplinares de Humanas. Cada questão tem 2 itens de 2 pontos."],["Redação","Duas propostas de gêneros variados que simulam situações reais de escrita; você escolhe uma. Vale até 12 pontos."],["Edição 2027","Inscrições de 03/08 a 08/09/2026; 1ª fase em 18/10; 2ª fase em 29 e 30/11."]],"mat":[["Primos, MDC e MMC, PA, PG, porcentagem e juros","Múltiplos, divisores e números primos"],["Funções, gráficos, composição e inversa","Funções"],["Polinômios, raízes complexas, Girard, Briot-Ruffini","Números complexos e polinômios"],["Contagem, probabilidade condicional, binômio de Newton","Combinatória, probabilidade e sequências"],["Sistemas lineares, matrizes e determinantes","Matrizes, determinantes e sistemas lineares"],["Geometria plana e espacial","Geometria plana e espacial"],["Trigonometria: radianos, identidades, equações, leis dos senos e cossenos","Trigonometria"],["Geometria analítica","Geometria analítica"],["Logaritmos e exponenciais","Exponencial e logaritmo"]],"fis":[["Grandezas, vetores, gráficos e estimativas","Fundamentos de física"],["Cinemática 1D e 2D","Cinemática"],["Newton, atrito, gravitação e Kepler","Dinâmica: as leis de Newton"],["Momento linear, trabalho, energia e potência","Energia e quantidade de movimento"],["Torque, equilíbrio e hidrostática","Estática e hidrostática"],["Calorimetria, gases e termodinâmica","Termologia"],["Ondas, som, interferência, óptica e espectro","Óptica e ondas"],["Circuitos, Kirchhoff, capacitores, campo magnético e indução","Eletricidade e magnetismo"],["Astronomia: Terra, Sol, Lua, sistema solar, estrelas",null]],"dicas":["Treine questões que misturam matérias: na Unicamp a interdisciplinaridade está nas duas fases.","Na 1ª fase são 12 questões de Matemática e 7 de Física: elas valem o mesmo que as outras, então não deixe nenhuma área de lado.","Na 2ª fase cada questão tem dois itens: o primeiro costuma preparar o segundo, então escreva o item a com cuidado.","Treine gêneros diferentes de redação (carta, artigo, relato, discurso), sempre respondendo à situação proposta."],"links":[["Vestibular Unicamp 2027 (Comvest)","https://www.comvest.unicamp.br/ingresso-2027/vestibular-2027/"],["Programa das provas 2027","https://www.comvest.unicamp.br/wp-content/uploads/2026/07/Manual-Programa_provas_VU2027.pdf"],["Manual do Ingresso 2027","https://www.comvest.unicamp.br/wp-content/uploads/2026/07/VU2027-Manual-do-Ingresso.pdf"],["ENEM-Unicamp","https://www.comvest.unicamp.br/ingresso-2027/enem-2027/"]],"antigas":"https://www.comvest.unicamp.br/ingresso-2027/vestibular-2027/","fonte":"Manual do Ingresso e Programa das provas do Vestibular Unicamp 2027"},{"id":"unesp","n":"Unesp","nome":"Vestibular Unesp","org":"Vunesp · edição consultada: Vestibular Unesp 2027","prev":"2027-11-21","resumo":"Duas fases iguais para todos os cursos, organizadas pelas áreas da BNCC. A nota do ENEM pode entrar como bônus na 1ª fase.","formato":[["1ª fase · 5h","90 questões objetivas das 4 áreas (Linguagens, Humanas, Natureza e Matemática), que podem ser interdisciplinares. Quantas de cada matéria: o edital não fixa."],["2ª fase · 1º dia","24 discursivas de Humanas, Ciências da Natureza (Biologia, Química e Física) e Matemática, iguais para todos os cursos."],["2ª fase · 2º dia","12 discursivas de Linguagens e a redação."],["Redação","Dissertativa. Avalia progressão do tema, coerência e coesão, na norma culta. Vale até 28 dos 100 pontos da 2ª fase."],["Bônus do ENEM","Se a nota do ENEM (bruta, sem TRI, convertida para 0 a 100) for maior que a da 1ª fase, ela entra com peso 1 em 5 na nota da 1ª fase. Não conta para a convocação."],["Programa","A Unesp não publica lista própria: segue a BNCC do Ensino Médio e o Currículo Paulista."],["Edição 2027","Inscrições de 04/09 a 20/10/2026; 1ª fase em 22/11; 2ª fase em 13 e 14/12."]],"mat":null,"fis":null,"dicas":["Como o programa segue a BNCC, o conteúdo do Ensino Médio inteiro vale: use o plano completo de Matemática e Física.","A 2ª fase é igual para todos os cursos e tem Física e Matemática discursivas: treine escrever a resolução.","Faça o ENEM também: a nota pode subir a sua 1ª fase e ainda vale para o Unesp-Enem."],"links":[["Vestibular Unesp 2027","https://vestibular.unesp.br/portal#!/vestibular-2027/"],["Manual do Candidato 2027","https://vestibular.unesp.br/Home/2027/vestibular-unesp-2027-manual-do-candidato-atualizado-em-30102026.pdf"],["Resolução 2027 (normas e programa)","https://vestibular.unesp.br/Home/2027/resolucaovestibularunesp2027.pdf"],["Currículo Paulista","https://efape.educacao.sp.gov.br/curriculopaulista"]],"antigas":"https://vestibular.unesp.br/portal#!/vestibular-2027/","fonte":"Resolução Unesp nº 26/2026 e Manual do Candidato do Vestibular Unesp 2027"}];
  function vestDe(id) { for (var i = 0; i < VEST.length; i++) if (VEST[i].id === id) return VEST[i]; return null; }
  function vestCfg() { var o = LS(), v = o.vest || {}; if (!v.p || !v.p.length) v.p = ["enem"]; if (!v.h) v.h = 6; if (v.f == null) v.f = 0; if (!v.ab) v.ab = "plano"; return v; }
  function vestSalva(v) { var o = LS(); o.vest = v; salvaLS(o); }
  function vestData(v) {  // data-alvo: a escolhida pelo aluno ou a 1ª prova prevista entre as marcadas
    if (v.d) return new Date(v.d + "T12:00:00");
    var m = null; v.p.forEach(function (id) { var x = vestDe(id); if (x && x.prev && (!m || x.prev < m)) m = x.prev; });
    return new Date((m || "2027-11-07") + "T12:00:00");
  }
  function vestAulas(v) {  // conteúdos da Educação Básica que entram no plano, na ordem do Médio (Fundamental só se marcado)
    var fora = {}, so = v.p.every(function (id) { var x = vestDe(id); return x && x.fora; }) ? v.p.reduce(function (a, id) { var f = vestDe(id).fora; return a ? a.filter(function (t) { return f.indexOf(t) >= 0; }) : f.slice(); }, null) : [];
    so.forEach(function (t) { fora[t] = 1; });
    var L = { matematica: [], fisica: [] }, rev = [];
    ["matematica", "fisica"].forEach(function (c) {
      DISC.filter(function (d) { return d.c === c && etapaDe(d.m) === "escola"; }).sort(function (a, b) { return a.m.ord - b.m.ord; }).forEach(function (d) {
        var m = d.m; if (m.nivel0 === "Revisão do Médio") { for (var i = m.ini; i < m.ini + m.n; i++) rev.push({ c: c, i: i, mi: d.mi }); return; }
        if (m.seg === "Fundamental" && !v.f) return; if (fora[m.t]) return;
        for (var j = m.ini; j < m.ini + m.n; j++) L[c].push({ c: c, i: j, mi: d.mi });
      });
    });
    var out = [], a = L.matematica, b = L.fisica, ia = 0, ib = 0;  // intercala na proporção dos tamanhos
    while (ia < a.length || ib < b.length) { if (ib >= b.length || (ia < a.length && ia / a.length <= ib / b.length)) out.push(a[ia++]); else out.push(b[ib++]); }
    return { lista: out, rev: rev, fora: Object.keys(fora) };
  }
  function vestMin(x) { var a = C[x.c].aulas[x.i - 1]; return (a[1] || 25) + 25; }  // leitura + exercícios do conteúdo
  function vestPlano(v) {
    var hoje = new Date(); hoje.setHours(12, 0, 0, 0); var dt = vestData(v), dias = Math.round((dt - hoje) / 864e5), W = Math.max(1, Math.floor(dias / 7));
    var A = vestAulas(v), pend = A.lista.filter(function (x) { return !feita(x.c, x.i); }), orc = v.h * 60;
    var fim = W >= 10 ? 3 : W >= 5 ? 2 : 1, rev = W >= 10 ? Math.max(2, Math.round(W * 0.18)) : W >= 5 ? 1 : 0, cont = Math.max(0, W - fim - rev);
    var totM = pend.reduce(function (t, x) { return t + vestMin(x); }, 0), alvo = cont ? Math.min(orc, Math.max(60, Math.ceil(totM / cont))) : orc;  // espalha o conteúdo pelas semanas, sem passar das horas escolhidas
    var sem = [], k = 0;
    for (var w = 0; w < W; w++) {
      var ini = new Date(hoje); ini.setDate(ini.getDate() + 7 * w); var s = { w: w, ini: ini, it: [], min: 0 };
      s.fase = w < cont ? (w < cont / 2 ? "base" : "apro") : w < cont + rev ? "rev" : "fim";
      if (s.fase === "base" || s.fase === "apro") while (k < pend.length && (s.min + vestMin(pend[k]) <= alvo || !s.it.length)) { s.it.push(pend[k]); s.min += vestMin(pend[k]); k++; }
      sem.push(s);
    }
    var sobra = pend.length - k, falta = sobra > 0 ? Math.ceil(pend.reduce(function (t, x) { return t + vestMin(x); }, 0) / Math.max(1, cont) / 60) : 0;
    if (sobra > 0) { var s2 = sem.filter(function (s) { return s.fase === "rev"; }); pend.slice(k).forEach(function (x, i) { if (s2.length) { var s = s2[i % s2.length]; s.it.push(x); s.min += vestMin(x); } }); }
    var r = 0; sem.forEach(function (s) { if (s.fase === "rev" && A.rev.length) for (var q = 0; q < 2; q++) { s.it.push(A.rev[r % A.rev.length]); r++; } });
    return { dt: dt, dias: dias, W: W, sem: sem, total: A.lista.length, feitas: A.lista.length - pend.length, sobra: sobra, falta: falta, fora: A.fora, cont: cont, rev: rev, fim: fim };
  }
  var VFASE = { base: ["Base", "Conteúdo novo, na ordem em que um assunto apoia o outro."], apro: ["Aprofundamento", "Conteúdo novo e os exercícios difíceis de cada um."], rev: ["Revisão e simulados", "Rever o que caiu mal, um simulado por semana e prova antiga oficial."], fim: ["Reta final", "Provas antigas cronometradas, redação e descanso na véspera."] };
  function vestTarefas(s, v) {  // tarefas fixas da semana, além dos conteúdos
    var t = [], nomes = v.p.map(function (id) { var x = vestDe(id); return x ? x.n : id; });
    t.push(["Redação", "1 redação no formato " + (v.p.length > 1 ? "de uma das provas (alterne: " + nomes.join(", ") + ")" : "da prova") + ". Corrija pela grade oficial da aba da prova."]);
    if (s.fase === "base" || s.fase === "apro") t.push(["Revisão espaçada", "15 min de flashcards dos conteúdos já feitos.", R + "flashcards/"]);
    if (s.fase === "apro" || s.fase === "rev") t.push(["Simulado", "1 simulado de prova (Matemática e Física) com o tempo marcado.", R + "questoes/"]);
    if (s.fase === "rev" || s.fase === "fim") v.p.forEach(function (id) { var x = vestDe(id); if (x && x.antigas) t.push(["Prova antiga · " + x.n, "Pegue uma prova anterior no site oficial, resolva no tempo real e corrija pelo gabarito oficial.", x.antigas, 1]); });
    return t;
  }
  function vestibulares() {
    trilha([["Início", R], ["Estudar"], ["Vestibulares"]]);
    var v = vestCfg(), P = vestPlano(v), fdt = function (dt) { return dt.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", ""); };
    var abas = [["plano", "Meu plano"]].concat(VEST.map(function (x) { return [x.id, x.n]; }));
    var h = '<div class="pt-topo vs-topo"><div><h2>Vestibulares</h2><p>ENEM, Fuvest, Unicamp e Unesp: como é cada prova e um plano de Matemática e Física até o dia dela. As outras matérias ficam por sua conta; o plano reserva o lugar delas.</p></div></div>'
      + '<nav class="vs-abas" role="tablist">' + abas.map(function (a) { return '<button role="tab" data-vsab="' + a[0] + '" class="' + (v.ab === a[0] ? "on" : "") + '">' + esc(a[1]) + "</button>"; }).join("") + "</nav>";
    if (v.ab === "plano") {
      var semAt = 0, prog = P.total ? Math.round(100 * P.feitas / P.total) : 0;
      h += '<section class="vp vs-cfg"><p class="vk">Monte o plano</p><div class="vs-cfg-g">'
        + '<div><b>Para quais provas?</b><div class="vs-chk">' + VEST.map(function (x) { return '<label><input type="checkbox" data-vsp="' + x.id + '"' + (v.p.indexOf(x.id) >= 0 ? " checked" : "") + "> " + esc(x.n) + "</label>"; }).join("") + "</div></div>"
        + '<label><b>Data da prova</b><input type="date" id="vs-data" value="' + (v.d || "") + '"><small>' + (v.d ? "Data escolhida por você." : "Prevista: " + P.dt.toLocaleDateString("pt-BR") + " (estimativa pela edição anterior; confira o edital).") + "</small></label>"
        + '<label><b>Horas por semana de Matemática e Física</b><select id="vs-h">' + [3, 4, 6, 8, 10, 12, 15].map(function (n) { return '<option value="' + n + '"' + (n === v.h ? " selected" : "") + ">" + n + " h</option>"; }).join("") + "</select></label>"
        + '<label class="vs-f"><input type="checkbox" id="vs-f"' + (v.f ? " checked" : "") + "> Revisar também o Ensino Fundamental</label></div></section>";
      h += '<div class="vs-resumo"><div><span class="vs-num">' + Math.max(0, P.dias) + '</span><small>dias até a prova</small></div><div><span class="vs-num">' + P.W + '</span><small>semanas de estudo</small></div><div><span class="vs-num">' + P.feitas + "<em>/" + P.total + '</em></span><small>conteúdos do plano feitos</small></div><div class="vs-barra"><i style="width:' + prog + '%"></i></div></div>';
      h += '<ol class="vs-fases">' + ["base", "apro", "rev", "fim"].map(function (f) { var n = P.sem.filter(function (s) { return s.fase === f; }).length; return n ? '<li class="vs-' + f + '"><b>' + VFASE[f][0] + "</b><small>" + n + (n > 1 ? " semanas" : " semana") + " · " + VFASE[f][1] + "</small></li>" : ""; }).join("") + "</ol>";
      if (P.sobra > 0) h += '<p class="vs-alerta">No ritmo de ' + v.h + " h por semana, " + P.sobra + " conteúdos não cabem antes da revisão e foram para as semanas de revisão. Para estudar tudo com calma, seriam umas " + P.falta + " h por semana.</p>";
      if (P.fora.length) h += '<p class="vs-nota">Fora do plano porque não aparece no programa das provas marcadas: ' + P.fora.map(esc).join(", ") + ".</p>";
      h += P.sem.map(function (s, i) {
        var fimS = new Date(s.ini); fimS.setDate(fimS.getDate() + 6);
        return '<section class="card semana-p vs-sem vs-' + s.fase + (i >= 6 && !v.tudo ? '" hidden' : '"') + "><h3>Semana " + (i + 1) + " <small>" + fdt(s.ini) + " – " + fdt(fimS) + " · " + VFASE[s.fase][0] + (s.min ? " · " + dur(s.min) + " de conteúdo" : "") + "</small></h3>"
          + (s.it.length ? '<div class="vs-it">' + s.it.map(function (x) { var a = C[x.c].aulas[x.i - 1], ok = feita(x.c, x.i); return '<a href="' + aulaUrl(x.c, x.i) + '" class="a-' + x.c + (ok ? " ok" : "") + '"><i class="dot"></i>' + (ok ? "✓ " : "") + esc(a[0]) + "<small>" + esc(C[x.c].modulos[x.mi].t) + " · " + dur(vestMin(x)) + "</small></a>"; }).join("") + "</div>" : "")
          + '<ul class="vs-tar">' + vestTarefas(s, v).map(function (t) { return "<li><b>" + esc(t[0]) + "</b> " + esc(t[1]) + (t[2] ? ' <a href="' + t[2] + '"' + (t[3] ? ' target="_blank" rel="noopener"' : "") + ">Abrir</a>" : "") + "</li>"; }).join("") + "</ul></section>";
      }).join("") + (P.sem.length > 6 && !v.tudo ? '<button class="bt vs-mais" data-vstudo>Mostrar as ' + P.sem.length + " semanas</button>" : "");
      h += '<p class="vs-nota">Outras matérias (Português e Literatura, Química, Biologia, História, Geografia, Filosofia, Sociologia e Inglês) não estão na Astra. Reserve para elas pelo menos o mesmo tempo da semana, com o seu material da escola ou do cursinho.</p>';
    } else {
      var x = vestDe(v.ab);
      if (x) h += vestProva(x);
    }
    main.innerHTML = h;
    main.querySelectorAll("[data-vsab]").forEach(function (b) { b.onclick = function () { var v2 = vestCfg(); v2.ab = b.getAttribute("data-vsab"); vestSalva(v2); vestibulares(); }; });
    main.querySelectorAll("[data-vsp]").forEach(function (b) { b.onchange = function () { var v2 = vestCfg(), id = b.getAttribute("data-vsp"); v2.p = v2.p.filter(function (p) { return p !== id; }); if (b.checked) v2.p.push(id); if (!v2.p.length) v2.p = [id]; vestSalva(v2); vestibulares(); }; });
    var el = document.getElementById("vs-data"); if (el) el.onchange = function () { var v2 = vestCfg(); v2.d = this.value || ""; vestSalva(v2); vestibulares(); };
    el = document.getElementById("vs-h"); if (el) el.onchange = function () { var v2 = vestCfg(); v2.h = +this.value; vestSalva(v2); vestibulares(); };
    el = document.getElementById("vs-f"); if (el) el.onchange = function () { var v2 = vestCfg(); v2.f = this.checked ? 1 : 0; vestSalva(v2); vestibulares(); };
    el = main.querySelector("[data-vstudo]"); if (el) el.onclick = function () { var v2 = vestCfg(); v2.tudo = 1; vestSalva(v2); vestibulares(); };
  }
  function vestProva(x) {
    var dl = function (L) { return L.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + r[1] + "</dd></div>"; }).join(""); };
    var mapa = function (L) { return (L || []).map(function (r) { var d = DISC.filter(function (q) { return q.m.t === r[1]; })[0]; return "<li>" + esc(r[0]) + (d ? ' <a href="' + discUrl(d.c, d.mi) + '">' + esc(d.m.t) + " →</a>" : "") + "</li>"; }).join(""); };
    return '<section class="vp vs-prova"><p class="vk">' + esc(x.org) + "</p><h3>" + esc(x.nome) + "</h3><p>" + x.resumo + "</p>"
      + '<dl class="vs-dl">' + dl(x.formato) + "</dl>"
      + (x.mat ? '<div class="vs-cols"><div><h4>Matemática · o que o programa pede</h4><ul class="vs-mapa">' + mapa(x.mat) + '</ul></div><div><h4>Física · o que o programa pede</h4><ul class="vs-mapa">' + mapa(x.fis) + "</ul></div></div>" : "")
      + (x.dicas ? "<h4>Como estudar para esta prova</h4><ul class=\"vs-dicas\">" + x.dicas.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul>" : "")
      + '<h4>Links oficiais</h4><ul class="vs-links">' + x.links.map(function (l) { return '<li><a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul>"
      + '<p class="vs-fonte">Fonte: ' + esc(x.fonte) + ". Datas e regras mudam a cada edição: o edital oficial é quem manda.</p></section>";
  }

  // ---------- Simulados (19/12, V19): montar em 3 passos + tela de questão e resultado mais claras
  var EX = null, SQ = { e: "", a: "", sel: {} };
  function nQ(d, so) { var b = BANCO || {}, n = 0; for (var i = d.m.ini; i < d.m.ini + d.m.n; i++) { var k = ka(d.c, i); if (b[k] && (!so || feita(d.c, i))) n += b[k].q.length; } return n; }
  function etapaPadrao() { var pf = LS().perfil, e = pf ? ({ fund: "escola", vest: "escola", grad: "faculdade", astro: "astronomia" })[pf.obj] : ""; if (e) return e; var u = ultimaFeita(); if (u) { var c = u.split("-")[0], m = C[c] && C[c].modulos[modDe(c, ki(u))]; if (m) return etapaDe(m); } return "escola"; }
  function questoes() {
    trilha([["Início", R], ["Praticar"], ["Simulados"]]);
    main.innerHTML = '<p class="vazio">Carregando o banco…</p>';
    banco().then(function (b) {
      var ak = QS.get("aula");
      if (ak && b[ak]) return roda(b[ak].q.map(function (q) { return { k: ak, q: q }; }), "tutorado", "Questões · " + aulaNome(ak));
      var o = LS(), u = ultimaFeita(), tot = 0; for (var k in b) tot += b[k].q.length;
      if (!SQ.e) { SQ.e = etapaPadrao(); DISC.forEach(function (d) { if (etapaDe(d.m) === SQ.e && (!u || discFeitas(d.c, d.mi))) SQ.sel[d.c + ":" + d.mi] = 1; }); }
      var h = '<div class="pt-topo"><div><h2>Simulados</h2><p>' + fmt(tot) + ' questões de múltipla escolha, todas com comentário. Monte o seu em três passos. Para treinar um assunto só, use <a href="' + R + 'exercicios/">Exercícios por assunto</a>.</p></div></div>';
      if (u && b[u]) h += '<a class="vp sq-cont" href="?aula=' + u + '"><span class="vk">Atalho · continue de onde parou</span><b>Questões de ' + esc(aulaNome(u)) + "</b><small>" + b[u].q.length + " questões · uns " + b[u].q.length * 2 + ' min · com correção na hora</small><em class="vpill">Fazer agora ' + ICV.seta + "</em></a>";
      h += '<div class="sq"><div class="sq-passos">'
        + '<section class="vp sq-p"><p class="vk">Passo 1</p><h3>Como você quer treinar?</h3><div class="modos sq-modos">'
        + '<button class="modo on" data-modo="tutorado"><span class="sq-ico">✓</span><b>Treino com correção</b><small>Você responde e já vê se acertou, com o comentário explicando. Ideal para aprender.</small></button>'
        + '<button class="modo" data-modo="simulado"><span class="sq-ico">⏱</span><b>Simulado de prova</b><small>Responde tudo sem ver o gabarito. A correção sai no final, como num vestibular.</small></button></div></section>'
        + '<section class="vp sq-p"><p class="vk">Passo 2</p><h3>O que vai cair?</h3><p class="sq-dica">Escolha a etapa e marque as disciplinas. Pode misturar etapas.</p>'
        + '<div class="sq-tabs">' + ETAPAS.map(function (e) { return '<button class="vchip' + (e === SQ.e ? " on" : "") + '" data-sqe="' + e + '">' + esc(ETQ[e].t) + ' <small data-sqn="' + e + '"></small></button>'; }).join("") + "</div>"
        + '<div class="sq-bar"><label class="sq-so"><input type="checkbox" id="so-estudadas"' + (u ? " checked" : "") + '> <span>Só dos conteúdos que já estudei</span></label><span><button class="sq-lk" data-sqt="1">Marcar todas</button> · <button class="sq-lk" data-sqt="0">Limpar</button></span></div>'
        + '<div id="sq-discs"></div></section>'
        + '<section class="vp sq-p"><p class="vk">Passo 3</p><h3>Quantas questões?</h3><div class="qtd-r sq-qn">' + [5, 10, 20, 40].map(function (n) { return '<button class="vchip' + (n === 10 ? " on" : "") + '" data-qn="' + n + '">' + n + " <small>~" + n * 2 + " min</small></button>"; }).join("") + '</div><b id="qtd" hidden>10</b></section></div>'
        + '<aside class="vp noite sq-res" id="sq-res"></aside></div>';
      if (o.hist.length) h += '<section class="vp sq-hist"><p class="vk">Seus últimos simulados</p><ol>' + o.hist.slice(-6).reverse().map(function (x) { var pc = Math.round(100 * x.ok / x.n); return '<li><b>' + esc(x.t) + '</b><span class="vbar"><i style="width:' + pc + '%"></i></span><span class="sq-pc">' + x.ok + "/" + x.n + " · " + pc + "%</span><small>" + esc(x.d) + " · " + (x.modo === "simulado" ? "prova" : "treino") + "</small></li>"; }).join("") + "</ol></section>";
      main.innerHTML = h; sqDiscs(); sqResumo();
    }).catch(erro);
  }
  function sqDiscs() {
    var el = document.getElementById("sq-discs"); if (!el) return; var so = document.getElementById("so-estudadas").checked;
    el.innerHTML = AREAS.map(function (c) {
      var ds = DISC.filter(function (d) { return d.c === c && etapaDe(d.m) === SQ.e; }); if (!ds.length) return "";
      return '<div class="sq-area"><h4>' + esc(C[c].area) + '</h4><div class="sq-ds">' + ds.map(function (d) {
        var id = d.c + ":" + d.mi, n = nQ(d, so), on = SQ.sel[id];
        return '<button class="chip sq-d' + (on ? " on" : "") + (n ? "" : " vaz") + '" data-disc="' + id + '"><span class="sq-ck"></span><span class="sq-dt"><b>' + esc(d.m.t) + "</b><small>" + esc(d.m.nivel) + " · " + (n ? n + " questões" : so ? "nenhum conteúdo estudado" : "sem questões") + "</small></span></button>";
      }).join("") + "</div></div>";
    }).join("");
  }
  function sqResumo() {
    var r = document.getElementById("sq-res"); if (!r) return;
    var so = document.getElementById("so-estudadas").checked, modo = document.querySelector(".modo.on").getAttribute("data-modo"), n = +document.getElementById("qtd").textContent, nd = 0, pool = 0, porE = {};
    DISC.forEach(function (d) { var id = d.c + ":" + d.mi; if (!SQ.sel[id]) return; nd++; var q = nQ(d, so); pool += q; var e = etapaDe(d.m); porE[e] = (porE[e] || 0) + 1; });
    ETAPAS.forEach(function (e) { var sm = document.querySelector('[data-sqn="' + e + '"]'); if (sm) sm.textContent = porE[e] ? porE[e] + " marcada" + (porE[e] > 1 ? "s" : "") : ""; });
    var real = Math.min(n, pool);
    r.innerHTML = '<p class="vk">Seu simulado</p><p class="vbig">' + real + '<small> questões</small></p><ul class="sq-rl"><li><span>Modo</span><b>' + (modo === "simulado" ? "Simulado de prova" : "Treino com correção") + "</b></li><li><span>Disciplinas</span><b>" + (nd ? nd + " marcada" + (nd > 1 ? "s" : "") : "nenhuma") + "</b></li><li><span>Banco disponível</span><b>" + pool.toLocaleString("pt-BR") + " questões</b></li><li><span>Tempo</span><b>uns " + real * 2 + " min</b></li></ul>"
      + (pool ? '<button class="vpill sq-go" data-comecar>Começar ' + ICV.seta + "</button>" + (pool < n ? '<small class="sq-av">Só há ' + pool + " questões nessas disciplinas; o simulado terá " + pool + ".</small>" : "") : '<p class="sq-av">' + (nd ? "Essas disciplinas ainda não têm questões dos conteúdos que você estudou. Desmarque “Só dos conteúdos que já estudei” ou marque outras." : "Marque ao menos uma disciplina no passo 2.") + "</p>");
  }
  function montaExame() {
    var b = BANCO, modo = document.querySelector(".modo.on").getAttribute("data-modo"), n = +document.getElementById("qtd").textContent, so = document.getElementById("so-estudadas").checked, pool = [];
    Object.keys(SQ.sel).forEach(function (s) { if (!SQ.sel[s]) return; var p = s.split(":"), c = p[0], m = C[c].modulos[+p[1]]; for (var i = m.ini; i < m.ini + m.n; i++) { var k = ka(c, i); if (b[k] && (!so || feita(c, i))) b[k].q.forEach(function (q) { pool.push({ k: k, q: q }); }); } });
    if (!pool.length) return toast("Marque ao menos uma disciplina com questões");
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    roda(pool.slice(0, n), modo, (modo === "simulado" ? "Simulado de prova" : "Treino com correção") + " · " + Math.min(n, pool.length) + " questões");
  }
  function roda(lista, modo, titulo) { if (!lista || !lista.length) return toast("Nenhuma questão para essa escolha"); EX = { L: lista, i: 0, modo: modo, t: titulo, r: [] }; questao(); scrollTo(0, 0); }
  function questao() {
    var x = EX.L[EX.i], q = x.q, n = EX.L.length, sim = EX.modo === "simulado", rr = EX.r[EX.i];
    main.innerHTML = '<div class="vp qz2"><header class="qz2-cab"><div><p class="vk">' + esc(EX.t) + '</p><b class="qz2-n">Questão ' + (EX.i + 1) + "<small> de " + n + '</small></b></div><a class="vpill lin" href="' + R + 'questoes/">Sair</a></header>'
      + '<div class="qz2-dots">' + EX.L.map(function (_, k) { var c = k === EX.i ? "at" : EX.r[k] == null ? "" : sim ? "feita" : EX.r[k] === EX.L[k].q.c ? "ok" : "no"; return '<i class="' + c + '"></i>'; }).join("") + "</div>"
      + '<p class="qz2-de">' + esc(aulaNome(x.k)) + '</p><div class="qz2-q">' + q.q + '</div><p class="qz2-dica">' + (sim ? "Escolha uma alternativa. Dá para trocar antes de seguir; a correção sai no final." : "Escolha uma alternativa para ver se acertou.") + ' <span>Atalho: teclas A a E.</span></p>'
      + '<div class="alts qz2-alts">' + q.alts.map(function (a, j) { return '<button class="alt' + (sim && rr === j ? " marcada" : "") + '" data-alt="' + j + '"><b>' + "ABCDE"[j] + "</b><span>" + a + "</span></button>"; }).join("") + '</div><div id="qz-com"></div>'
      + '<footer class="qz2-pe"><span class="qz2-st">' + (rr == null ? "" : sim ? "Resposta marcada" : "") + '</span><button class="vpill" data-prox' + (rr == null ? " hidden" : "") + ">" + (EX.i + 1 < n ? "Próxima questão " + ICV.seta : "Ver resultado " + ICV.seta) + "</button></footer></div>";
  }
  function responde(j) {
    var x = EX.L[EX.i], q = x.q, sim = EX.modo === "simulado"; if (EX.r[EX.i] != null && !sim) return;
    EX.r[EX.i] = j;
    var alts = document.querySelectorAll(".alt[data-alt]");
    if (!sim) {
      alts.forEach(function (b, k) { b.disabled = true; if (k === q.c) b.classList.add("certa"); else if (k === j) b.classList.add("errada"); });
      document.getElementById("qz-com").innerHTML = '<div class="qz2-com ' + (j === q.c ? "ok" : "no") + '"><b>' + (j === q.c ? "Acertou." : "Não foi dessa vez. A correta é a " + "ABCDE"[q.c] + ".") + "</b><p>" + q.com + "</p></div>";
      var dt = document.querySelectorAll(".qz2-dots i")[EX.i]; if (dt) dt.className = j === q.c ? "ok" : "no";
    } else { alts.forEach(function (b, k) { b.classList.toggle("marcada", k === j); }); document.querySelector(".qz2-st").textContent = "Resposta marcada"; }
    document.querySelector("[data-prox]").hidden = false;
  }
  function fimExame() {
    var ok = 0, o = LS(), erradas = []; EX.L.forEach(function (x, i) { var c = EX.r[i] === x.q.c; if (c) ok++; else erradas.push(x); var r = o.resp[x.k] || [0, 0]; r[0]++; if (c) r[1]++; o.resp[x.k] = r; });
    o.dia.q += EX.L.length; o.dia.ok += ok; o.hist.push({ t: EX.t, n: EX.L.length, ok: ok, modo: EX.modo, d: new Date().toLocaleDateString("pt-BR") }); o.hist = o.hist.slice(-30); salvaLS(o);
    var pts = Math.min(LUZ_AULA, ok * 5), pc = Math.round(100 * ok / EX.L.length); EX.erradas = erradas;
    main.innerHTML = '<section class="vp qz2-res"><div class="vring"><b>' + pc + "<small>%</small></b></div><div><p class=\"vk\">Resultado · " + esc(EX.t) + '</p><p class="vbig">' + ok + "<small>/" + EX.L.length + " certas</small></p><p>" + (pc >= 70 ? "Mandou bem." : pc >= 40 ? "No caminho. Leia os comentários das que errou." : "Vale rever os conteúdos e tentar de novo.") + (pts ? " +" + pts + " de luz." : "") + '</p><div class="qz2-ac">' + (erradas.length ? '<button class="vpill" data-refaz>Refazer as ' + erradas.length + " que errei</button>" : "") + '<a class="vpill lin" href="' + R + 'questoes/">Montar outro</a></div></div></section>'
      + '<section class="vp qz2-rev"><p class="vk">Correção, questão por questão</p>' + EX.L.map(function (x, i) { var c = EX.r[i] === x.q.c, m = EX.r[i]; return '<details class="rev ' + (c ? "ok" : "no") + '"><summary><span class="rev-s">' + (c ? "✓" : "✗") + "</span><span class=\"rev-t\">" + (i + 1) + ". " + x.q.q + "</span></summary>" + (m != null && !c ? "<p><b>Você marcou " + "ABCDE"[m] + ")</b> " + x.q.alts[m] + "</p>" : m == null ? "<p><b>Em branco.</b></p>" : "") + "<p><b>Correta: " + "ABCDE"[x.q.c] + ")</b> " + x.q.alts[x.q.c] + '</p><p class="rev-c">' + x.q.com + "</p></details>"; }).join("") + "</section>";
    ganhaLuz(pts).catch(function () {});
  }

  // ---------- Flashcards (19/12, V19): revisão do dia em destaque, como funciona em 3 passos, disciplinas por etapa
  var FC = null, FCE = "";
  function flashcards() {
    trilha([["Início", R], ["Praticar"], ["Flashcards"]]);
    main.innerHTML = '<p class="vazio">Carregando os cards…</p>';
    banco().then(function (b) {
      var o = LS(), dev = cardsDevidos(o, b), tot = 0, vistos = Object.keys(o.cards).length, dom = 0; for (var k in b) tot += b[k].cards.length; for (var id in o.cards) if (o.cards[id].b >= 4) dom++;
      if (!FCE) FCE = etapaPadrao();
      var h = '<div class="pt-topo"><div><h2>Flashcards</h2><p>Cartões de pergunta e resposta para fixar as fórmulas e os conceitos. O sistema decide quando cada cartão volta, para você revisar na hora certa.</p></div></div>'
        + '<div class="fc2-topo"><section class="vp fc2-hoje"><p class="vk">Revisão de hoje</p><p class="vbig">' + dev.length + "<small> cartões</small></p>"
        + (dev.length ? "<p>São os cartões dos conteúdos que você já estudou e que vencem hoje. Leva uns " + Math.max(1, Math.round(dev.length * 0.25)) + ' min.</p><button class="vpill" data-fc="hoje">Começar a revisão ' + ICV.seta + "</button>" : "<p>Nada vence hoje. Conclua um conteúdo para liberar cartões novos, ou estude os cartões de uma disciplina aqui embaixo.</p>")
        + '<dl class="vst"><div><dt>No seu baralho</dt><dd>' + vistos + "</dd></div><div><dt>Dominados</dt><dd>" + dom + "</dd></div><div><dt>No banco</dt><dd>" + fmt(tot) + "</dd></div></dl></section>"
        + '<section class="vp noite fc2-como"><p class="vk">Como funciona</p><ol><li><em>1</em><b>Leia a pergunta</b><small>Tente lembrar a resposta antes de virar.</small></li><li><em>2</em><b>Vire o cartão</b><small>Clique no cartão ou aperte espaço.</small></li><li><em>3</em><b>Diga como foi</b><small>Errei volta amanhã. Lembrei com esforço volta em poucos dias. Sabia de cara volta bem depois.</small></li></ol></section></div>'
        + '<section class="vp fc2-ds"><p class="vk">Estudar os cartões de uma disciplina</p><div class="sq-tabs">' + ETAPAS.map(function (e) { return '<button class="vchip' + (e === FCE ? " on" : "") + '" data-fce="' + e + '">' + esc(ETQ[e].t) + "</button>"; }).join("") + '</div><div id="fc2-l"></div></section>';
      main.innerHTML = h; fcLista();
      if (QS.get("hoje") && dev.length) comecaFC("hoje");
    }).catch(erro);
  }
  function fcLista() {
    var el = document.getElementById("fc2-l"); if (!el) return; var b = BANCO, o = LS(), h_ = dia();
    el.innerHTML = AREAS.map(function (c) {
      var ds = DISC.filter(function (d) { return d.c === c && etapaDe(d.m) === FCE; }); if (!ds.length) return "";
      return '<div class="sq-area"><h4>' + esc(C[c].area) + '</h4><div class="fc2-g">' + ds.map(function (d) {
        var n = 0, vis = 0; for (var i = d.m.ini; i < d.m.ini + d.m.n; i++) { var k = ka(d.c, i); if (b[k]) b[k].cards.forEach(function (_, j) { n++; if (o.cards[k + "-" + j]) vis++; }); }
        return '<button class="fc2-d" data-fc="' + d.c + ":" + d.mi + '"' + (n ? "" : " disabled") + ">" + tile(d.c, d.mi, { w: 52, st: 0 }) + '<span class="fc2-dt"><b>' + esc(d.m.t) + "</b><small>" + n + " cartões" + (vis ? " · " + vis + " já vistos" : "") + '</small><span class="vbar"><i style="width:' + (n ? Math.round(100 * vis / n) : 0) + '%"></i></span></span><em class="vpill">Estudar</em></button>';
      }).join("") + "</div></div>";
    }).join("");
  }
  function comecaFC(sel) {
    var b = BANCO, o = LS(), L = [], t = "Revisão de hoje";
    if (sel === "hoje") L = cardsDevidos(o, b);
    else { var p = sel.split(":"), c = p[0], m = C[c].modulos[+p[1]]; t = m.t; for (var i = m.ini; i < m.ini + m.n; i++) { var k = ka(c, i); if (b[k]) b[k].cards.forEach(function (cd, j) { L.push({ id: k + "-" + j, k: k, cd: cd }); }); } }
    FC = { L: L, i: 0, feitos: 0, t: t, n: [0, 0, 0] }; cartao(); scrollTo(0, 0);
  }
  function cartao() {
    if (FC.i >= FC.L.length) {
      var o = LS(); o.dia.cards += FC.feitos; salvaLS(o);
      main.innerHTML = '<section class="vp qz2-res"><div class="vring"><b>' + FC.feitos + '</b></div><div><p class="vk">Revisão concluída · ' + esc(FC.t) + '</p><p class="vbig">' + FC.feitos + '<small> cartões</small></p><dl class="vst fc2-st"><div><dt>Sabia</dt><dd>' + FC.n[2] + "</dd></div><div><dt>Com esforço</dt><dd>" + FC.n[1] + "</dd></div><div><dt>Errei</dt><dd>" + FC.n[0] + "</dd></div></dl><p>" + (FC.feitos ? "+10 de luz pela revisão. Os que você errou voltam amanhã." : "") + '</p><div class="qz2-ac"><a class="vpill" href="' + R + 'flashcards/">Voltar aos flashcards</a><a class="vpill lin" href="' + R + '">Resumo</a></div></div></section>';
      if (FC.feitos) ganhaLuz(10).catch(function () {}); return;
    }
    var x = FC.L[FC.i], n = FC.L.length;
    main.innerHTML = '<div class="vp qz2 fc2"><header class="qz2-cab"><div><p class="vk">Flashcards · ' + esc(FC.t) + '</p><b class="qz2-n">Cartão ' + (FC.i + 1) + "<small> de " + n + '</small></b></div><a class="vpill lin" href="' + R + 'flashcards/">Sair</a></header><span class="vbar"><i style="width:' + Math.round(100 * FC.i / n) + '%"></i></span>'
      + '<p class="qz2-de">' + esc(aulaNome(x.k)) + "</p>"
      + '<button class="fc3" data-virar aria-label="Virar o cartão"><span class="fc3-in"><span class="fc3-f"><span class="vk">Pergunta</span><span class="fc3-t">' + x.cd.f + '</span><small>Pense na resposta e clique para virar</small></span><span class="fc3-v"><span class="vk">Resposta</span><span class="fc3-t">' + x.cd.v + "</span></span></span></button>"
      + '<div class="fc3-ac"><button class="vpill fc3-vira" data-virar>Mostrar a resposta <small>espaço</small></button>'
      + '<div class="fc-bt" hidden><p>Como foi?</p><div><button class="fc3-n n0" data-nota="0"><b>Errei</b><small>volta amanhã · tecla 1</small></button><button class="fc3-n n1" data-nota="1"><b>Lembrei com esforço</b><small>volta ' + quando(x.id, 1) + ' · tecla 2</small></button><button class="fc3-n n2" data-nota="2"><b>Sabia de cara</b><small>volta ' + quando(x.id, 2) + " · tecla 3</small></button></div></div></div></div>";
  }
  function quando(id, n) { var s_ = LS().cards[id] || { b: 0 }, b_ = n === 1 ? Math.max(1, s_.b) : Math.min(5, s_.b + 1), d_ = INTERV[b_] || 1; return d_ === 1 ? "amanhã" : "em " + d_ + " dias"; }
  function nota(n) {
    var x = FC.L[FC.i], o = LS(), s = o.cards[x.id] || { b: 0 };
    s.b = n === 0 ? 0 : n === 1 ? Math.max(1, s.b) : Math.min(5, s.b + 1); s.p = addDias(n === 0 ? 1 : INTERV[s.b] || 1);
    o.cards[x.id] = s; salvaLS(o); FC.feitos++; FC.n[n]++; FC.i++; cartao();
  }
  document.addEventListener("click", function (ev) {
    var z;
    if ((z = ev.target.closest("[data-sqe]"))) { SQ.e = z.getAttribute("data-sqe"); document.querySelectorAll("[data-sqe]").forEach(function (b) { b.classList.toggle("on", b === z); }); sqDiscs(); return sqResumo(); }
    if ((z = ev.target.closest("[data-sqt]"))) { var on = z.getAttribute("data-sqt") === "1"; DISC.forEach(function (d) { if (etapaDe(d.m) === SQ.e) SQ.sel[d.c + ":" + d.mi] = on ? 1 : 0; }); sqDiscs(); return sqResumo(); }
    if ((z = ev.target.closest(".sq-d[data-disc]"))) { var id = z.getAttribute("data-disc"); setTimeout(function () { SQ.sel[id] = z.classList.contains("on") ? 1 : 0; sqResumo(); }, 0); return; }
    if (ev.target.closest(".modo") || ev.target.closest("[data-qn]")) { setTimeout(sqResumo, 0); return; }
    if ((z = ev.target.closest("[data-fce]"))) { FCE = z.getAttribute("data-fce"); document.querySelectorAll("[data-fce]").forEach(function (b) { b.classList.toggle("on", b === z); }); return fcLista(); }
    if (ev.target.closest("[data-refaz]")) { roda(EX.erradas.slice(), "tutorado", "Refazendo as que errei · " + EX.erradas.length + " questões"); scrollTo(0, 0); }
  });
  document.addEventListener("change", function (ev) { if (ev.target.id === "so-estudadas") { sqDiscs(); sqResumo(); } });

  // ---------- Ranking
  function rankingPg() {  // 18/12 (V18): ficha "Sua posição" + pódio em tiles (ouro, roxo, azul) + tabela no estilo do Passe
    trilha([["Início", R], ["Ranking"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Ranking</h2><p>A turma de teste, pela luz acumulada: conteúdo concluído vale ' + LUZ_AULA + ", questão certa vale 5, exercício certo vale de 2 a 5 e revisão de flashcards vale 10.</p></div></div><div id=\"rk\"><p class=\"vazio\">Carregando…</p></div>";
    db.collection("alunos_teste").orderBy("luz", "desc").limit(100).get().then(function (q) {
      var L = []; q.forEach(function (d) { var x = d.data(); L.push({ id: d.id, nome: x.nome, foto: x.foto, luz: x.luz || 0 }); });
      var pos = 0; L.forEach(function (x, i) { if (x.id === eu.uid) pos = i + 1; });
      var topo = L.length ? L[0].luz || 1 : 1, nm = function (x) { return x.id === eu.uid ? "Você" : esc(x.nome || "Aluno"); };
      var acima = pos > 1 ? L[pos - 2] : null, falta = acima ? acima.luz - L[pos - 1].luz + 1 : 0;
      var RR = [5, 4, 3], pod = [1, 0, 2].filter(function (k) { return L[k]; }).map(function (k) {
        var x = L[k]; return '<div class="rk2-p rk2-p' + (k + 1) + (x.id === eu.uid ? " eu" : "") + '"><span class="ji r' + RR[k] + '"><span class="ji-art"><span class="rk2-av">' + avatar(x.foto, x.nome) + '</span></span><span class="ji-st">' + new Array(RR[k] + 1).join("★") + '</span><span class="ji-q">' + (k + 1) + "º</span></span><b>" + nm(x) + "</b><small>" + fmt(x.luz) + " de luz</small></div>";
      }).join("");
      var h = '<div class="rk2-topo"><section class="vp rk2-eu"><p class="vk">Sua posição</p><p class="vbig">' + (pos || "–") + "<small>/" + L.length + "</small></p>"
        + '<p class="rk2-tx">' + (pos === 1 ? "Você lidera a turma. Continue estudando para manter o primeiro lugar." : acima ? "Faltam <b>" + fmt(falta) + " de luz</b> para passar " + esc((acima.nome || "o próximo").replace(/\.$/, "")) + ". Uma conteúdo concluído vale " + LUZ_AULA + "." : "Conclua um conteúdo para entrar no ranking.") + "</p>"
        + '<dl class="vst"><div><dt>Luz</dt><dd>' + fmt(luz()) + "</dd></div><div><dt>Top da turma</dt><dd>" + (pos ? Math.max(1, Math.round(100 * pos / L.length)) + "%" : "–") + "</dd></div><div><dt>Faltam</dt><dd>" + (acima ? fmt(falta) : "0") + '</dd></div></dl><a class="vpill" href="' + R + 'disciplinas/">Estudar agora</a></section>'
        + '<section class="vp noite rk2-pod"><p class="vk">Pódio da semana</p><div class="rk2-pods">' + pod + "</div></section></div>";
      h += '<section class="vp rk2-lista"><div class="rk2-cab"><span>Pos.</span><span>Tripulante</span><span>Luz acumulada</span><span></span></div><ol>' + L.map(function (x, i) {
        return '<li class="' + (x.id === eu.uid ? "eu" : "") + '"><span class="rk2-pos">' + ("0" + (i + 1)).slice(-2) + '</span><span class="rk2-a">' + avatar(x.foto, x.nome) + '</span><span class="rk2-nm">' + nm(x) + '</span><span class="vbar"><i style="width:' + Math.max(2, Math.round(100 * x.luz / topo)) + '%"></i></span><span class="rk2-pts">' + fmt(x.luz) + "</span></li>";
      }).join("") + "</ol></section>";
      document.getElementById("rk").innerHTML = h;
      try { document.dispatchEvent(new CustomEvent("pt:ranking", { detail: { L: L, eu: eu.uid } })); } catch (e2) {}  // V34: ligas semanais (jogo.js)
    }).catch(function (e) { document.getElementById("rk").innerHTML = '<p class="vazio">Ranking indisponível: ' + esc(e.message) + "</p>"; });
  }

  // ---------- teste rápido e flashcards dentro da aula
  function extrasAula() {
    var dd = document.getElementById("pt-dados"); if (!dd) return;
    var D = JSON.parse(dd.textContent), qz = document.getElementById("pt-quiz"), cd = document.getElementById("pt-cards");
    if (qz && D.q.length) qz.innerHTML = '<div class="box qz"><span class="rot">Teste rápido · ' + D.q.length + " questões</span>" + D.q.map(function (q, i) {
      return '<div class="qz-i" data-qi="' + i + '"><p><b>' + (i + 1) + ".</b> " + q.q + '</p><div class="alts">' + q.alts.map(function (a, j) { return '<button class="alt" data-qa="' + j + '"><b>' + "ABCDE"[j] + "</b><span>" + a + "</span></button>"; }).join("") + '</div><div class="qz-com"></div></div>';
    }).join("") + "</div>";
    if (cd && D.cards.length) cd.innerHTML = '<div class="box cds"><span class="rot">Flashcards do conteúdo · toque para virar</span><div class="cds-l">' + D.cards.map(function (c) { return '<button class="cd"><b>' + c.f + "</b><span>" + c.v + "</span></button>"; }).join("") + "</div></div>";
    window.PT_D = D;
  }

  // ---------- busca global (topo)
  function buscaG(v) {
    var r = document.getElementById("pt-busca-r"), q = norm(v.trim()); if (!q) { r.hidden = true; return; }
    var L = [];
    DISC.forEach(function (d) { if (norm(d.m.t).indexOf(q) >= 0) L.push('<a href="' + discUrl(d.c, d.mi) + '"><span class="tp tp-d">Disciplina</span>' + esc(d.m.t) + "</a>"); });
    ORD.forEach(function (c) { C[c].aulas.forEach(function (a, i) { if (norm(a[0]).indexOf(q) >= 0) L.push('<a href="' + aulaUrl(c, i + 1) + '"><span class="tp tp-aula">Aula</span>' + esc(a[0]) + "<small>" + anoSelo(anoDe(c, i + 1)) + esc(C[c].modulos[a[2]].t) + "</small></a>"); }); });
    SIMS_EN.forEach(function (x) { if (norm(x.t + " " + x.d).indexOf(q) >= 0) L.push('<a href="' + R + "laboratorio/?sim=" + x.id + '"><span class="tp tp-sim">Simulador</span>' + esc(x.t) + "</a>"); });
    L.push('<a href="' + R + "glossario/?q=" + encodeURIComponent(v.trim()) + '"><span class="tp tp-q">Fórmulas</span>Procurar “' + esc(v.trim()) + '” em fórmulas e conceitos</a>');
    r.innerHTML = L.slice(0, 10).join(""); r.hidden = false;
  }

  // ---------- Trilhas: mapas de constelação com pré-requisitos (estrutura inspirada em plataformas de vestibular, conteúdo nosso)
  function D(sl) { for (var k = 0; k < DISC.length; k++) if (DISC[k].m.slug === sl) return { c: DISC[k].c, mi: DISC[k].mi }; return null; }
  // 17/12 (V17): trilhas como linha do tempo, etapa por etapa, com as disciplinas reais da plataforma
  var TRILHAS = [
    { id: "fundamental", t: "Ensino Fundamental", s: "6º ao 9º ano", d: "Do zero à equação do 2º grau: as quatro operações, frações, números inteiros, álgebra, geometria e os primeiros passos na física.", fases: [
      ["6º ano", "A base de tudo: contas e divisibilidade.", ["numeros-naturais-e-as-quatro-operacoes", "multiplos-divisores-e-numeros-primos"]],
      ["6º e 7º ano", "Partes de um inteiro, figuras e medidas.", ["fracoes-e-numeros-decimais", "geometria-do-ensino-fundamental", "medidas-figuras-e-espaco"]],
      ["7º ano", "Números negativos, porcentagem e leitura de dados.", ["numeros-inteiros-razao-e-proporcao", "dados-graficos-e-chance"]],
      ["7º e 8º ano", "Letras no lugar de números.", ["algebra-expressoes-e-equacoes"]],
      ["8º e 9º ano", "Potências, Bhaskara e a física do dia a dia.", ["potencias-raizes-e-equacao-do-2o-grau", "terra-ceu-e-maquinas", "ciencias-primeiros-passos-na-fisica"]]] },
    { id: "medio", t: "Ensino Médio e ENEM", s: "1º ao 3º ano", d: "Toda a matemática e a física do Ensino Médio, na ordem da escola, com questões no estilo ENEM e vestibular.", fases: [
      ["1º ano do Médio", "Funções e mecânica.", ["funcoes", "exponencial-e-logaritmo", "cinematica", "dinamica-as-leis-de-newton", "energia-e-quantidade-de-movimento", "estatica-e-hidrostatica"]],
      ["2º ano do Médio", "Trigonometria, geometria, calor e ondas.", ["trigonometria", "geometria-plana-e-espacial", "matrizes-determinantes-e-sistemas-lineares", "combinatoria-probabilidade-e-sequencias", "termologia", "optica-e-ondas"]],
      ["3º ano do Médio", "Geometria analítica, eletricidade e física moderna.", ["geometria-analitica", "numeros-complexos-e-polinomios", "eletricidade-e-magnetismo", "fisica-moderna-no-ensino-medio"]],
      ["Revisão para a prova", "Toda a física do Médio em 8 conteúdos.", ["fundamentos-de-fisica"]]] },
    { id: "engenharia", cl: ["Engenheiro", "Engenheira"], ic: "eng", lema: "Transforma conta em coisa que funciona.", t: "Engenharia", s: "ciclo básico", d: "Os quatro primeiros semestres de qualquer engenharia: cálculo, álgebra, física com laboratório, estatística e métodos numéricos.", fases: [
      ["Antes de começar", "A ponte entre o Médio e a faculdade.", ["pre-calculo"]],
      ["1º semestre", "Cálculo e mecânica.", ["calculo-i", "mecanica-fisica-i"]],
      ["2º semestre", "Mais cálculo, álgebra e laboratório.", ["calculo-ii-e-iii", "algebra-linear", "oscilacoes-ondas-e-calor-fisica-ii", "fisica-experimental"]],
      ["3º semestre", "Equações, estatística e eletromagnetismo.", ["equacoes-diferenciais", "probabilidade-e-estatistica", "eletromagnetismo-fisica-iii", "termodinamica"]],
      ["4º semestre e além", "As disciplinas de base da engenharia.", ["calculo-numerico", "circuitos-eletricos", "mecanica-dos-fluidos"]]] },
    { id: "fisica", cl: ["Físico", "Física"], ic: "fis", lema: "Pergunta por que o Universo funciona assim.", t: "Física", s: "bacharelado e licenciatura", d: "O caminho do curso de física, de Física I à mecânica quântica e à relatividade geral.", fases: [
      ["Início do curso", "Cálculo, mecânica e medidas.", ["pre-calculo", "calculo-i", "mecanica-fisica-i", "fisica-experimental"]],
      ["Meio do curso", "Ondas, eletromagnetismo e óptica.", ["calculo-ii-e-iii", "algebra-linear", "oscilacoes-ondas-e-calor-fisica-ii", "eletromagnetismo-fisica-iii", "optica"]],
      ["Segunda metade", "Física moderna e as ferramentas matemáticas.", ["equacoes-diferenciais", "fisica-moderna-fisica-iv", "metodos-matematicos", "termodinamica"]],
      ["Final do curso", "A física teórica.", ["fisica-avancada-analitica-quantica-e-estatistica", "relatividade-geral-e-ondas-gravitacionais"]]] },
    { id: "astronomia", cl: ["Astrônomo", "Astrônoma"], ic: "ast", lema: "Lê o céu com régua, relógio e luz.", t: "Astronomia", s: "trilha extra", d: "Do céu a olho nu à cosmologia, com a matemática e a física que precisar.", fases: [
      ["O céu", "Coordenadas, tempo e movimentos do céu.", ["astronomia-de-posicao"]],
      ["Órbitas e estrelas", "Gravitação e a luz das estrelas.", ["mecanica-celeste", "radiacao-e-estrelas"]],
      ["O Universo", "Galáxias, cosmologia e espaço-tempo curvo.", ["galaxias-e-cosmologia", "relatividade-geral-e-ondas-gravitacionais"]]] }
  
    ,{ id: "prof-mat", cl: ["Professor de Matemática", "Professora de Matemática"], ic: "pmat", lema: "Sabe o conteúdo de trás para frente para conseguir explicar.", t: "Docência em Matemática", s: "licenciatura", d: "A ordem de quem vai ensinar: domina toda a matemática da escola, do 6º ano ao 3º do Médio, antes de subir para o cálculo e a álgebra da licenciatura.", fases: [
      ["A base que você vai ensinar", "Números e operações, sem buracos.", ["numeros-naturais-e-as-quatro-operacoes", "multiplos-divisores-e-numeros-primos", "fracoes-e-numeros-decimais", "numeros-inteiros-razao-e-proporcao"]],
      ["Álgebra e geometria do Fundamental", "Onde a maioria dos alunos trava.", ["algebra-expressoes-e-equacoes", "geometria-do-ensino-fundamental", "potencias-raizes-e-equacao-do-2o-grau"]],
      ["Matemática do Médio", "Funções, trigonometria e contagem.", ["funcoes", "exponencial-e-logaritmo", "trigonometria", "geometria-plana-e-espacial", "combinatoria-probabilidade-e-sequencias"]],
      ["Fim do Médio", "Analítica, matrizes e complexos.", ["geometria-analitica", "matrizes-determinantes-e-sistemas-lineares", "numeros-complexos-e-polinomios"]],
      ["Licenciatura", "O que sustenta tudo o que veio antes.", ["pre-calculo", "calculo-i", "algebra-linear", "probabilidade-e-estatistica", "calculo-ii-e-iii"]]] }
    ,{ id: "prof-fis", cl: ["Professor de Física", "Professora de Física"], ic: "pfis", lema: "Mostra a física acontecendo antes de escrever a fórmula.", t: "Docência em Física", s: "licenciatura", d: "Toda a física da escola na ordem em que se ensina, com a matemática que ela pede, e depois a física básica da licenciatura com laboratório.", fases: [
      ["Primeiro contato", "A física do 9º ano e as ferramentas.", ["ciencias-primeiros-passos-na-fisica", "funcoes", "trigonometria"]],
      ["Mecânica do Médio", "Movimento, força e energia.", ["cinematica", "dinamica-as-leis-de-newton", "energia-e-quantidade-de-movimento", "estatica-e-hidrostatica"]],
      ["Calor, luz e eletricidade", "O 2º e o 3º ano do Médio.", ["termologia", "optica-e-ondas", "eletricidade-e-magnetismo", "fisica-moderna-no-ensino-medio"]],
      ["Física básica da licenciatura", "A mesma física, agora com cálculo.", ["pre-calculo", "calculo-i", "mecanica-fisica-i", "fisica-experimental", "oscilacoes-ondas-e-calor-fisica-ii"]],
      ["Eletromagnetismo e física moderna", "Para responder as perguntas difíceis da sala.", ["eletromagnetismo-fisica-iii", "optica", "fisica-moderna-fisica-iv"]]] }
    ,{ id: "dados", cl: ["Cientista de dados", "Cientista de dados"], ic: "dad", lema: "Tira conclusões de números sem se enganar.", t: "Ciência de dados", s: "estatística e modelos", d: "Funções, contagem e matrizes do Médio, depois cálculo, álgebra linear, probabilidade e métodos numéricos: a matemática por trás de modelos e de aprendizado de máquina.", fases: [
      ["Leitura de dados", "Porcentagem, gráficos e crescimento.", ["numeros-inteiros-razao-e-proporcao", "funcoes", "exponencial-e-logaritmo"]],
      ["Contagem e tabelas", "Probabilidade e matrizes.", ["combinatoria-probabilidade-e-sequencias", "matrizes-determinantes-e-sistemas-lineares"]],
      ["Cálculo", "Taxas de variação e otimização.", ["pre-calculo", "calculo-i", "calculo-ii-e-iii"]],
      ["O núcleo", "Vetores, incerteza e inferência.", ["algebra-linear", "probabilidade-e-estatistica"]],
      ["Computação científica", "Quando a conta é feita pela máquina.", ["calculo-numerico", "equacoes-diferenciais", "fisica-experimental"]]] }
    ,{ id: "computacao", cl: ["Programador", "Programadora"], ic: "comp", lema: "Quebra um problema grande em passos pequenos.", t: "Computação", s: "lógica e algoritmos", d: "A matemática discreta que a computação usa, da divisibilidade à combinatória, e a álgebra linear e os métodos numéricos por trás de gráficos, jogos e simulações.", fases: [
      ["Números e divisibilidade", "A aritmética dos algoritmos.", ["numeros-naturais-e-as-quatro-operacoes", "multiplos-divisores-e-numeros-primos", "potencias-raizes-e-equacao-do-2o-grau"]],
      ["Expressões e funções", "Entrada, regra e saída.", ["algebra-expressoes-e-equacoes", "funcoes", "exponencial-e-logaritmo"]],
      ["Matemática discreta", "Contar casos e organizar dados.", ["combinatoria-probabilidade-e-sequencias", "matrizes-determinantes-e-sistemas-lineares", "geometria-analitica"]],
      ["Gráficos e simulação", "Vetores, transformações e movimento.", ["trigonometria", "algebra-linear", "cinematica"]],
      ["Computação numérica", "Erro, iteração e probabilidade.", ["pre-calculo", "calculo-i", "calculo-numerico", "probabilidade-e-estatistica"]]] }
    ,{ id: "navegacao", cl: ["Navegador espacial", "Navegadora espacial"], ic: "nav", lema: "Calcula a rota antes de ligar o motor.", t: "Aeroespacial", s: "voo e órbitas", d: "Movimento, forças e energia, depois fluidos, calor e a mecânica com cálculo: o caminho de quem quer projetar aviões, foguetes e trajetórias.", fases: [
      ["Movimento", "Trajetórias, vetores e ângulos.", ["trigonometria", "cinematica", "dinamica-as-leis-de-newton"]],
      ["Energia e equilíbrio", "O que mantém algo voando ou parado.", ["energia-e-quantidade-de-movimento", "estatica-e-hidrostatica", "termologia"]],
      ["Ferramentas", "O cálculo que a mecânica pede.", ["pre-calculo", "calculo-i", "mecanica-fisica-i"]],
      ["Ar e calor", "Sustentação, arrasto e motores.", ["mecanica-dos-fluidos", "termodinamica", "calculo-ii-e-iii"]],
      ["Órbitas", "Do lançamento à transferência.", ["equacoes-diferenciais", "mecanica-celeste", "astronomia-de-posicao"]]] }
    ,{ id: "arquitetura", cl: ["Arquiteto", "Arquiteta"], ic: "arq", lema: "Enxerga a forma e sabe quanto ela aguenta.", t: "Arquitetura", s: "forma e estrutura", d: "Geometria do começo ao fim, trigonometria e a física do equilíbrio, da luz e do calor: o que está por trás de uma planta, de uma estrutura e do conforto de um prédio.", fases: [
      ["Medidas e figuras", "Escala, área e volume.", ["fracoes-e-numeros-decimais", "numeros-inteiros-razao-e-proporcao", "geometria-do-ensino-fundamental"]],
      ["Geometria", "Plana, espacial e ângulos.", ["geometria-plana-e-espacial", "trigonometria", "geometria-analitica"]],
      ["Estruturas", "Forças em equilíbrio.", ["dinamica-as-leis-de-newton", "estatica-e-hidrostatica"]],
      ["Luz e conforto", "Iluminação, calor e som.", ["optica-e-ondas", "termologia"]],
      ["Cálculo para projeto", "Curvas, áreas e otimização.", ["pre-calculo", "calculo-i"]]] }
    ,{ id: "financas", cl: ["Economista", "Economista"], ic: "fin", lema: "Sabe quanto vale o dinheiro no tempo.", t: "Economia e finanças", s: "juros, risco e modelos", d: "Porcentagem e proporção, juros com exponencial e logaritmo, progressões, e depois cálculo, estatística e álgebra linear para modelos econômicos.", fases: [
      ["Dinheiro no dia a dia", "Fração, porcentagem e proporção.", ["fracoes-e-numeros-decimais", "numeros-inteiros-razao-e-proporcao", "algebra-expressoes-e-equacoes"]],
      ["Crescimento", "Funções, juros compostos e logaritmo.", ["funcoes", "exponencial-e-logaritmo"]],
      ["Sequências e risco", "PA, PG e probabilidade.", ["combinatoria-probabilidade-e-sequencias", "matrizes-determinantes-e-sistemas-lineares"]],
      ["Cálculo", "Marginal, máximo e mínimo.", ["pre-calculo", "calculo-i", "calculo-ii-e-iii"]],
      ["Modelos", "Estatística e sistemas.", ["probabilidade-e-estatistica", "algebra-linear", "equacoes-diferenciais"]]] }
    ,{ id: "eletronica", cl: ["Inventor", "Inventora"], ic: "inv", lema: "Faz a corrente passar por onde precisa.", t: "Elétrica e eletrônica", s: "circuitos e sinais", d: "Eletricidade do Médio, trigonometria e números complexos, e depois circuitos, eletromagnetismo e as equações que descrevem sinais.", fases: [
      ["Eletricidade básica", "Carga, corrente e resistência.", ["ciencias-primeiros-passos-na-fisica", "eletricidade-e-magnetismo"]],
      ["Ondas e fasores", "A matemática da corrente alternada.", ["trigonometria", "numeros-complexos-e-polinomios", "optica-e-ondas"]],
      ["Cálculo", "Derivada, integral e sistemas.", ["pre-calculo", "calculo-i", "algebra-linear"]],
      ["Circuitos", "Malhas, transientes e medidas.", ["circuitos-eletricos", "equacoes-diferenciais", "fisica-experimental"]],
      ["Campos e sinais", "Maxwell, Fourier e semicondutores.", ["eletromagnetismo-fisica-iii", "metodos-matematicos", "fisica-moderna-fisica-iv"]]] }
    ,{ id: "medicina", cl: ["Médico", "Médica"], ic: "med", lema: "Usa a física para entender o corpo.", t: "Saúde", s: "exatas do vestibular de Medicina", d: "As exatas que mais pesam em Medicina e a física que explica o corpo e os exames: pressão e fluidos, calor, óptica do olho, ondas do ultrassom, eletricidade e radiação.", fases: [
      ["Contas sem erro", "Proporção, porcentagem e funções.", ["numeros-inteiros-razao-e-proporcao", "funcoes", "exponencial-e-logaritmo"]],
      ["Mecânica do corpo", "Forças, alavancas e pressão.", ["cinematica", "dinamica-as-leis-de-newton", "energia-e-quantidade-de-movimento", "estatica-e-hidrostatica"]],
      ["Calor e ondas", "Temperatura, som, luz e visão.", ["termologia", "optica-e-ondas"]],
      ["Eletricidade e radiação", "Do impulso nervoso ao raio X.", ["eletricidade-e-magnetismo", "fisica-moderna-no-ensino-medio"]],
      ["Estatística e revisão", "Ler um estudo e fechar a prova.", ["combinatoria-probabilidade-e-sequencias", "geometria-plana-e-espacial", "fundamentos-de-fisica"]]] }
  ];
  // V42 (22/12): classes. Cada trilha de carreira é uma classe que o tripulante segue; o avanço na trilha sobe a patente e paga fótons.
  var CL_IC = {
    eng: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    fis: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    ast: '<path d="M4 20l9-9M11 7l6 6M14 4l6 6-3 3-6-6zM4 20h6M7 20v-3"/>',
    pmat: '<path d="M3 5h18v11H3zM8 21h8M12 16v5M7 12l3-4 3 3 4-5"/>',
    pfis: '<path d="M3 5h18v11H3zM8 21h8M12 16v5M7 13c2-6 4-6 5 0s3 0 5-5"/>',
    dad: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2M19 7l-3-3-6 6-4-2"/>',
    comp: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    nav: '<path d="M12 2c4 3 5 8 4 13H8C7 10 8 5 12 2zM8 15l-3 4h4M16 15l3 4h-4M12 19v3"/><circle cx="12" cy="9" r="1.6"/>',
    arq: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M12 4v3"/>',
    fin: '<path d="M3 20h18M5 16l4-5 4 3 6-8M15 6h4v4"/>',
    inv: '<path d="M13 2L5 13h6l-1 9 9-12h-6z"/>',
    med: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>'
  };
  var PATENTES = [[0, "Aprendiz", 0], [0.15, "Iniciado", 60], [0.35, "Praticante", 120], [0.6, "Especialista", 200], [0.85, "Mestre", 350], [1, "Lenda", 600]];
  var FEM = { lyra: 1, aurora: 1, iris: 1, vega: 1, nova: 1, selene: 1, mira: 1, capella: 1, spica: 1 };
  function clTrip() { try { return (window.PT_JG && window.PT_JG.J().p) || ""; } catch (e) { return ""; } }
  function clNome(T) { return T.cl ? T.cl[FEM[clTrip()] ? 1 : 0] : T.t; }
  function clPat(p) { var k = 0; for (var i = 0; i < PATENTES.length; i++) if (p >= PATENTES[i][0] - 1e-9) k = i; return k; }
  function clPatNome(k) { var n = PATENTES[k][1]; return FEM[clTrip()] ? ({ Iniciado: "Iniciada" })[n] || n : n; }
  function clIco(T, cls) { return '<span class="cl-ic' + (cls ? " " + cls : "") + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + (CL_IC[T.ic] || "") + "</svg></span>"; }
  function clAtual() { var id = LS().classe; return id ? TRILHAS.filter(function (x) { return x.id === id && x.cl; })[0] || null : null; }
  function clInfo() {  // usado pelo painel inicial (jogo.js)
    var T = clAtual(); if (!T) return null; var r = trResumo(T), k = clPat(r.p), prox = PATENTES[k + 1];
    return { id: T.id, nome: clNome(T), pat: clPatNome(k), k: k, p: r.p, af: r.af, url: R + "trilhas/?t=" + T.id, falta: prox ? Math.max(1, Math.ceil(prox[0] * r.a - r.af)) : 0, prox: prox ? clPatNome(k + 1) : "", ico: clIco(T) };
  }
  window.PT_CLASSE = clInfo;
  function clCheca() {  // paga a patente nova da classe seguida (uma vez por patente)
    var T = clAtual(), G = window.PT_JG; if (!T || !G || !G.pronto()) return;
    var o = LS(); o.clPat = o.clPat || {}; var tinha = o.clPat[T.id] || 0, k = clPat(trResumo(T).p); if (k <= tinha) return;
    var ganho = 0; for (var i = tinha + 1; i <= k; i++) ganho += PATENTES[i][2];
    o.clPat[T.id] = k; salvaLS(o);
    try { var j = G.J(); j.gFot = (j.gFot || 0) + ganho; G.salva(j); G.obtidos([{ img: "foton", r: 5, q: ganho, n: "Fótons" }, { img: "r-titulo", r: 5, n: clNome(T) + " · " + clPatNome(k) }], "Nova patente: " + clPatNome(k), "Você avançou na classe " + clNome(T) + "."); } catch (e) {}
  }
  (function vai(n) { if (window.PT_JG && window.PT_JG.pronto() && typeof ST !== "undefined" && ST && ST.prog) { try { clCheca(); } catch (e) {} } else if (n < 40) setTimeout(function () { vai(n + 1); }, 500); })(0);
  // ---------- V42 (22/12): registro de desempenho de todos os alunos (Firestore desempenho_teste/{uid}), lido e exportado só pela administração
  function desResumo() {
    var o = LS(), disc = {}, t = { aulas: 0, exOk: 0, exErr: 0, qTot: 0, qOk: 0 }, k;
    function dd(c, i) { var a = C[c] && C[c].aulas[i - 1]; if (!a) return null; var key = c + ":" + a[2]; return disc[key] = disc[key] || [0, C[c].modulos[a[2]].n, 0, 0, 0, 0]; }
    for (k in ST.prog.aulas || {}) { var p = k.split("-"), d0 = dd(p[0], ki(k)); if (d0) { d0[0]++; t.aulas++; } }
    for (k in o.exr || {}) { var q = k.split("-"), d1 = dd(q[0], ki(q[0] + "-" + q[1])); if (!d1) continue; if (o.exr[k].s) { d1[2]++; t.exOk++; } else { d1[3]++; t.exErr++; } }
    for (k in o.resp) { var r = o.resp[k], d2 = dd(k.split("-")[0], ki(k)); if (!d2) continue; d2[4] += r[0]; d2[5] += r[1]; t.qTot += r[0]; t.qOk += r[1]; }
    var T = clAtual(), dias = (ST.prog.dias || []).slice().sort();
    return { nome: String(eu.displayName || "Aluno").slice(0, 80), email: meuEmail().slice(0, 120), trip: clTrip().slice(0, 20), classe: T ? T.id : "", pat: T ? clPat(trResumo(T).p) : 0,
      luz: (ST.aluno && ST.aluno.luz) || 0, aulas: t.aulas, exOk: t.exOk, exErr: t.exErr, qTot: t.qTot, qOk: t.qOk, cards: Object.keys(o.cards || {}).length, dias: dias.length, ult: dias.length ? String(dias[dias.length - 1]) : "", disc: disc };
  }
  var DES_T = 0, DES_OFF = false;
  function desSync() {
    if (DES_OFF || !VIVO || !eu || !LIB || !ST || !ST.prog) return;
    var r; try { r = desResumo(); } catch (e) { return; }
    var h = JSON.stringify(r), o = LS(); if (o.desH === h) return;
    r.at = firebase.firestore.FieldValue.serverTimestamp();
    db.doc("desempenho_teste/" + eu.uid).set(r).then(function () { var o2 = LS(); o2.desH = h; DES_OFF = true; salvaLS(o2); DES_OFF = false; }).catch(function () { DES_OFF = true; });  // sem a regra publicada, para de tentar nesta página
  }
  function desAgenda() { if (DES_OFF) return; clearTimeout(DES_T); DES_T = setTimeout(desSync, 5000); }
  (function vai(n) { if (typeof ST !== "undefined" && ST && ST.prog && typeof LIB !== "undefined" && LIB) setTimeout(desSync, 2500); else if (n < 40) setTimeout(function () { vai(n + 1); }, 700); })(0);
  var DES_L = null, DES_ORD = "pts";
  function desPts(x) { return (x.aulas || 0) * 10 + (x.exOk || 0) * 3 + (x.qOk || 0) * 2; }
  function desTaxa(x) { var n = (x.exOk || 0) + (x.exErr || 0) + (x.qTot || 0); return n ? ((x.exOk || 0) + (x.qOk || 0)) / n : 0; }
  function desAdm() {
    var bx = main.querySelector("[data-admdes]"); if (!bx) return; if (DES_L) return desAdmDesenha();
    bx.innerHTML = '<p class="adm-vz">Lendo o desempenho dos alunos…</p>';
    db.collection("desempenho_teste").get().then(function (q) { DES_L = []; q.forEach(function (d) { var x = d.data(); x.uid = d.id; DES_L.push(x); }); desAdmDesenha(); })
      .catch(function (e) { bx.innerHTML = '<p class="adm-vz">Não deu para ler o desempenho: ' + esc(e.message || e) + '. Se a mensagem fala em permissão, falta publicar a regra <b>desempenho_teste</b> no Firestore.</p>'; });
  }
  function desData(t) { if (!t) return ""; var d = t.toDate ? t.toDate() : t.seconds ? new Date(t.seconds * 1000) : new Date(t); return isNaN(d) ? "" : d.toLocaleDateString("pt-BR"); }
  function desClasse(x) { var T = TRILHAS_TODAS_CL().filter(function (y) { return y.id === x.classe; })[0]; return T ? T.cl[0] + " · " + PATENTES[Math.min(x.pat || 0, PATENTES.length - 1)][1] : ""; }
  function TRILHAS_TODAS_CL() { return (TRILHAS_TODAS || TRILHAS).filter(function (y) { return y.cl; }); }
  function desAdmDesenha() {
    var bx = main.querySelector("[data-admdes]"), nb = main.querySelector('[data-admn="d"]'); if (!bx || !DES_L) return; if (nb) nb.textContent = DES_L.length;
    var F = { pts: desPts, taxa: desTaxa, aulas: function (x) { return x.aulas || 0; }, ex: function (x) { return x.exOk || 0; }, dias: function (x) { return x.dias || 0; } }[DES_ORD] || desPts;
    var L = DES_L.slice().sort(function (a, b) { return F(b) - F(a) || desPts(b) - desPts(a); });
    var th = function (k, t) { return '<th><button data-desord="' + k + '" class="' + (DES_ORD === k ? "on" : "") + '">' + t + "</button></th>"; };
    bx.innerHTML = '<div class="adm-des-top"><p>' + (L.length ? pl(L.length, "aluno") + " com registro. Clique no título de uma coluna para ordenar. Pontos = 10 por conteúdo concluído + 3 por exercício certo + 2 por questão certa." : "Nenhum registro ainda. Cada aluno aparece aqui na primeira vez que abre a plataforma depois desta versão.") + '</p><div><button class="bt" data-descsv="alunos">Baixar planilha (CSV)</button><button class="bt lin" data-descsv="disc">CSV por disciplina</button></div></div>'
      + (L.length ? '<div class="adm-des-rol"><table class="adm-tb"><thead><tr><th>#</th><th>Aluno</th><th>Classe</th>' + th("pts", "Pontos") + th("aulas", "Conteúdos") + th("ex", "Exercícios") + "<th>Questões</th>" + th("taxa", "Acerto") + th("dias", "Dias") + "<th>Último dia</th></tr></thead><tbody>"
        + L.map(function (x, i) { return "<tr><td>" + (i + 1) + "</td><td><b>" + esc(x.nome || "") + "</b><small>" + esc(x.email || "") + "</small></td><td>" + esc(desClasse(x)) + "</td><td><b>" + desPts(x) + "</b></td><td>" + (x.aulas || 0) + "</td><td>" + (x.exOk || 0) + " certos · " + (x.exErr || 0) + " travados</td><td>" + (x.qOk || 0) + "/" + (x.qTot || 0) + "</td><td>" + Math.round(100 * desTaxa(x)) + "%</td><td>" + (x.dias || 0) + "</td><td>" + esc(x.ult || "") + "</td></tr>"; }).join("") + "</tbody></table></div>" : "");
  }
  function desCsv(tipo) {
    if (!DES_L || !DES_L.length) return toast("Ainda não há registros para exportar.");
    var cel = function (v) { v = v == null ? "" : String(v); return /[";\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }, linhas = [];
    var L = DES_L.slice().sort(function (a, b) { return desPts(b) - desPts(a); });
    if (tipo === "disc") {
      linhas.push(["aluno", "email", "curso", "disciplina", "conteudos_concluidos", "conteudos_total", "exercicios_certos", "exercicios_travados", "questoes_respondidas", "questoes_certas"]);
      L.forEach(function (x) { for (var k in x.disc || {}) { var p = k.split(":"), m = C[p[0]] && C[p[0]].modulos[+p[1]], v = x.disc[k]; linhas.push([x.nome, x.email, C[p[0]] ? C[p[0]].area : p[0], m ? m.t : k, v[0], v[1], v[2], v[3], v[4], v[5]]); } });
    } else {
      linhas.push(["posicao", "aluno", "email", "uid", "classe", "patente", "tripulante", "pontos", "conteudos_concluidos", "exercicios_certos", "exercicios_travados", "questoes_respondidas", "questoes_certas", "taxa_de_acerto_pct", "flashcards", "luz", "dias_de_estudo", "ultimo_dia", "atualizado_em"]);
      L.forEach(function (x, i) { var T = TRILHAS_TODAS_CL().filter(function (y) { return y.id === x.classe; })[0]; linhas.push([i + 1, x.nome, x.email, x.uid, T ? T.cl[0] : "", T ? PATENTES[Math.min(x.pat || 0, 5)][1] : "", x.trip, desPts(x), x.aulas || 0, x.exOk || 0, x.exErr || 0, x.qTot || 0, x.qOk || 0, Math.round(100 * desTaxa(x)), x.cards || 0, x.luz || 0, x.dias || 0, x.ult, desData(x.at)]); });
    }
    var csv = "\ufeff" + linhas.map(function (r) { return r.map(cel).join(";"); }).join("\r\n"), a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "astra_desempenho_" + (tipo === "disc" ? "por_disciplina_" : "") + dia() + ".csv"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function trDisc(sl) { var d = D(sl); return d ? { c: d.c, mi: d.mi, m: C[d.c].modulos[d.mi] } : null; }
  function trResumo(T) {
    var n = 0, f = 0, a = 0, af = 0, prox = null, vistos = {};
    T.fases.forEach(function (fz) { fz[2].forEach(function (sl) { var d = trDisc(sl); if (!d || vistos[sl]) return; vistos[sl] = 1; var ff = discFeitas(d.c, d.mi); n++; a += d.m.n; af += ff; if (ff >= d.m.n) f++; else if (!prox) prox = d; }); });
    return { n: n, f: f, a: a, af: af, p: a ? af / a : 0, prox: prox };
  }
  function trilhas() {  // 18/12 (V18): no formato do Passe estelar (anel, barra fina, colunas por etapa com tiles)
    trilha([["Início", R], ["Estudar"], ["Trilhas"]]);
    var pf = LS().perfil, padrao = pf ? ({ fund: "fundamental", vest: "medio", grad: "engenharia", astro: "astronomia" })[pf.obj] : "";
    if (LS().classe) padrao = LS().classe;
    var q = QS.get("t") || padrao, T = TRILHAS.filter(function (x) { return x.id === q; })[0] || TRILHAS[0], RS = trResumo(T);
    var pu = "", atual = -1;
    if (RS.prox) { var d0 = RS.prox; pu = aulaUrl(d0.c, d0.m.ini); for (var i = d0.m.ini; i < d0.m.ini + d0.m.n; i++) if (!feita(d0.c, i)) { pu = aulaUrl(d0.c, i); break; } }
    var fases = T.fases.map(function (fz, k) {
      var ds = fz[2].map(trDisc).filter(Boolean), na = 0, nf = 0; ds.forEach(function (d) { na += d.m.n; nf += discFeitas(d.c, d.mi); });
      if (atual < 0 && nf < na) atual = k; return { fz: fz, ds: ds, na: na, nf: nf };
    });
    var minha = LS().classe || "", kT = clPat(RS.p), proxP = PATENTES[kT + 1];
    if (!trilhas.esp && !(window.PT_JG && window.PT_JG.pronto())) { trilhas.esp = 1; (function vai(n) { if (window.PT_JG && window.PT_JG.pronto()) { if (PG === "trilhas" && clTrip()) trilhas(); } else if (n < 40) setTimeout(function () { vai(n + 1); }, 300); })(0); }  // o gênero do nome da classe vem do tripulante, que carrega depois
    var h = '<div class="pt-topo"><div><h2>Trilhas</h2><p>Caminhos prontos, na ordem certa.</p></div></div>'
      + '<section class="cl-sec"><header class="cl-cab"><div><p class="vk">Etapas da escola</p></div></header><nav class="tr2-ops" aria-label="Etapas da escola">' + TRILHAS.filter(function (x) { return !x.cl; }).map(function (x) { var r = trResumo(x); return '<a href="?t=' + x.id + '" class="vchip' + (x === T ? " on" : "") + '">' + esc(x.t) + "<small>" + Math.round(100 * r.p) + "%</small></a>"; }).join("") + "</nav>"
      + '<header class="cl-cab"><div><p class="vk">Classes</p><h3>Escolha a carreira que o seu tripulante vai seguir</h3><p>Cada classe é uma ordem de conteúdos que faz sentido para aquela carreira. Avançar na trilha sobe a patente, de Aprendiz a Lenda, e cada patente paga fótons.</p></div></header>'
      + '<div class="cl-grade">' + TRILHAS.filter(function (x) { return x.cl; }).map(function (x) { var r = trResumo(x), k = clPat(r.p); return '<a href="?t=' + x.id + '#classe" class="cl-card' + (x === T ? " on" : "") + (x.id === minha ? " minha" : "") + '">' + clIco(x) + "<b>" + esc(clNome(x)) + "</b><small>" + esc(x.lema) + '</small><span class="vbar"><i style="width:' + Math.round(100 * r.p) + '%"></i></span><em>' + (x.id === minha ? "Sua classe · " : "") + clPatNome(k) + " · " + Math.round(100 * r.p) + "%</em></a>"; }).join("") + "</div></section>";
    h += '<section class="vp tr2" id="classe"><header class="tr2-cab">' + (T.cl ? clIco(T, "g") : '<div class="vring"><b>' + Math.round(100 * RS.p) + '<small>%</small></b></div>') + '<div class="tr2-pb"><p class="vk">' + (T.cl ? "Classe · " + esc(T.t) + " · " + esc(T.s) : "Trilha · " + esc(T.s)) + "</p><h3>" + esc(T.cl ? clNome(T) : T.t) + '</h3><div class="vbar"><i style="width:' + Math.round(100 * RS.p) + '%"></i></div><small>' + RS.af + "/" + RS.a + " conteúdos · " + RS.f + "/" + RS.n + " disciplinas · " + esc(T.d) + "</small></div>"
      + (RS.prox ? '<a class="vpill" href="' + pu + '">' + (RS.af ? "Continuar" : "Começar") + ": " + esc(RS.prox.m.t) + " " + ICV.seta + "</a>" : '<span class="vpill">' + ICV.ok + " Trilha concluída</span>") + "</header>"
      + (T.cl ? '<div class="cl-pat"><ol>' + PATENTES.map(function (P, i) { return '<li class="' + (i < kT ? "ok" : i === kT ? "aqui" : "") + '"><i></i><b>' + clPatNome(i) + "</b><small>" + (i ? Math.round(P[0] * 100) + "% · +" + P[2] + " fótons" : "início") + "</small></li>"; }).join("") + "</ol>"
        + '<div class="cl-acao">' + (T.id === minha ? '<span class="cl-sua">' + ICV.ok + " Esta é a sua classe</span>" + (proxP ? "<small>Faltam " + Math.max(1, Math.ceil(proxP[0] * RS.a - RS.af)) + " conteúdos para " + clPatNome(kT + 1) + ".</small>" : "<small>Patente máxima.</small>") : '<button class="vpill cl-seguir" data-clseg="' + T.id + '">Seguir a classe ' + esc(clNome(T)) + "</button><small>" + (minha ? "Você pode trocar de classe quando quiser; o progresso em cada uma fica guardado." : "As patentes e os fótons de classe só contam depois que você escolhe uma.") + "</small>") + "</div></div>" : "")
      + "</section>";
    // V39 (21/12): mapa de fases. Cada disciplina é uma parada num caminho que serpenteia; no fim de cada etapa, um simulado.
    var no = 0, achou = false;
    h += '<section class="tr3" id="tr3"><svg class="tr3-svg" aria-hidden="true"><path class="tr3-l"/><path class="tr3-lf"/></svg>' + fases.map(function (F, k) {
      var st = F.na && F.nf >= F.na ? "feita" : k === atual ? "atual" : "";
      var nos = F.ds.map(function (d) {
        var ff = discFeitas(d.c, d.mi), ok = ff >= d.m.n, aqui = !ok && !achou; if (aqui) achou = true;
        var o = [6, 24, 38, 24][no++ % 4];
        return '<li class="tr3-no' + (ok ? " t3-ok" : aqui ? " t3-aqui" : ff ? " t3-meio" : "") + '" style="--o:' + o + '"><a href="' + (aqui && pu ? pu : discUrl(d.c, d.mi)) + '">' + tile(d.c, d.mi, { w: 84, q: ok ? "✓" : ff + "/" + d.m.n, cls: ok || ff || aqui ? "" : "apag" })
          + '<span class="tr3-tx">' + (aqui ? '<em>Você está aqui</em>' : "") + "<b>" + esc(d.m.t) + "</b><small>" + esc(C[d.c].area) + " · " + (ok ? "concluída" : ff + " de " + d.m.n + " conteúdos") + "</small>" + (aqui ? '<i class="tr3-ir">' + (ff ? "Continuar" : "Começar") + " " + ICV.seta + "</i>" : "") + "</span></a></li>";
      }).join("");
      var o2 = [6, 24, 38, 24][no++ % 4];
      nos += '<li class="tr3-no t3-chefe' + (st === "feita" ? " t3-ok" : "") + '" style="--o:' + o2 + '"><a href="' + R + 'questoes/"><span class="tr3-ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m0 1h11l-2.5 3.5L17 12H6"/></svg></span><span class="tr3-tx"><b>Simulado da etapa</b><small>' + (st === "feita" ? "Etapa concluída: teste o que ficou." : "Feche a etapa com questões de prova.") + "</small></span></a></li>";
      return '<div class="tr3-f' + (st ? " t3-" + st : "") + '"><header class="tr3-h"><em>' + (st === "feita" ? ICV.ok : k + 1) + "</em><b>" + esc(F.fz[0]) + "</b><small>" + esc(F.fz[1]) + '</small><span class="vbar"><i style="width:' + (F.na ? Math.round(100 * F.nf / F.na) : 0) + '%"></i></span><small class="tr3-n">' + F.nf + "/" + F.na + ' conteúdos</small></header><ol class="tr3-nos">' + nos + "</ol></div>";
    }).join("") + "</section>";
    main.innerHTML = h;
    function linha() {
      var bx = document.getElementById("tr3"); if (!bx) return; var r0 = bx.getBoundingClientRect(), sv = bx.querySelector("svg"), P = [], fim = -1;
      [].forEach.call(bx.querySelectorAll(".tr3-no"), function (li, n) { var ic = li.querySelector(".ji, .tr3-ch"); if (!ic) return; var r = ic.getBoundingClientRect(); P.push([r.left - r0.left + r.width / 2, r.top - r0.top + r.height / 2]); if (li.classList.contains("t3-ok") && fim === P.length - 2) fim = P.length - 1; });
      function d(n) { var t = ""; for (var q = 0; q <= n && q < P.length; q++) { var a = P[q]; if (!q) t = "M" + a[0].toFixed(1) + " " + a[1].toFixed(1); else { var b = P[q - 1], my = ((a[1] + b[1]) / 2).toFixed(1); t += " C" + b[0].toFixed(1) + " " + my + "," + a[0].toFixed(1) + " " + my + "," + a[0].toFixed(1) + " " + a[1].toFixed(1); } } return t; }
      sv.setAttribute("width", r0.width); sv.setAttribute("height", r0.height);
      sv.querySelector(".tr3-l").setAttribute("d", d(P.length - 1)); sv.querySelector(".tr3-lf").setAttribute("d", fim >= 0 ? d(Math.min(fim + 1, P.length - 1)) : "");
    }
    var bs = main.querySelector("[data-clseg]"); if (bs) bs.addEventListener("click", function () { var o = LS(); o.classe = bs.getAttribute("data-clseg"); salvaLS(o); try { clCheca(); } catch (e) {} trilhas(); toast("Classe escolhida: " + clNome(T)); });
    linha(); setTimeout(linha, 400); setTimeout(linha, 1500); if (!trilhas.rs) { trilhas.rs = 1; addEventListener("resize", linha); }
    var aq = main.querySelector(".tr3-no.t3-aqui"); if (aq && !QS.get("t")) setTimeout(function () { var r = aq.getBoundingClientRect(); if (r.top > innerHeight * .8) scrollTo({ top: scrollY + r.top - innerHeight * .45, behavior: "smooth" }); }, 700);
  }

  // ---------- Meu desempenho (acertos por disciplina e por aula)
  // 19/12 (V25): painel de exercícios: acertos x erros (rosca), por disciplina (barras empilhadas) e últimos 14 dias
  function exPainel() {
    var o = LS(), R_ = {}, k;
    for (k in (o.exr || {})) R_[k] = o.exr[k].s;
    for (k in (o.aula || {})) { var ex = o.aula[k].ex || {}; for (var j in ex) if (R_[k + "-" + j] === undefined) R_[k + "-" + j] = ex[j]; }
    var ac = 0, er = 0, pd = {};
    for (k in R_) { var ak = k.replace(/-\d+$/, ""), c = ak.split("-")[0], i = ki(ak); if (!C[c] || !C[c].aulas[i - 1]) continue; var mi = modDe(c, i), key = c + ":" + mi, d = pd[key] = pd[key] || { c: c, mi: mi, a: 0, e: 0 }; if (R_[k]) { ac++; d.a++; } else { er++; d.e++; } }
    var tot = ac + er, tx = tot ? Math.round(100 * ac / tot) : 0;
    var h = '<section class="card exp"><div class="exp-cab"><div><p class="vk">Exercícios</p><h3>Acertos e erros</h3><p class="card-p">Cada resposta conferida nos conteúdos e nos blocos de exercícios entra aqui. Errou? Refaça pelo conteúdo: o registro fica com a última tentativa.</p></div>'
      + '<a class="vpill lin" href="' + R + 'exercicios/">Treinar exercícios</a></div>';
    if (!tot) return h + '<p class="vazio">Ainda nenhum exercício conferido. Abra um conteúdo, vá até Exercícios, digite a resposta e aperte Conferir.</p></section>';
    var C0 = 2 * Math.PI * 52, fa = C0 * ac / tot;
    h += '<div class="exp-g"><figure class="exp-ros"><svg viewBox="0 0 132 132" role="img" aria-label="' + ac + ' acertos e ' + er + ' erros"><defs><linearGradient id="expgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CDBDFF"/><stop offset=".55" stop-color="#8762F3"/><stop offset="1" stop-color="#4A2FB0"/></linearGradient></defs><circle cx="66" cy="66" r="52" class="exp-tr"/>'
      + '<circle cx="66" cy="66" r="52" class="exp-er" stroke-dasharray="' + C0.toFixed(1) + '"/>'
      + '<circle cx="66" cy="66" r="52" class="exp-ac" stroke-dasharray="' + fa.toFixed(1) + " " + C0.toFixed(1) + '" style="--c0:' + C0.toFixed(1) + '"/></svg>'
      + '<figcaption><b>' + tx + '<small>%</small></b><span>de acerto</span></figcaption></figure>'
      + '<ul class="exp-leg"><li><i class="ac"></i><b>' + ac + '</b><span>acertos</span></li><li><i class="er"></i><b>' + er + '</b><span>erros ou travou</span></li><li><i></i><b>' + tot + '</b><span>exercícios conferidos</span></li></ul>';
    var dias = [], hoje = new Date(), mx = 1;
    for (var n = 13; n >= 0; n--) { var dt = new Date(hoje); dt.setDate(hoje.getDate() - n); var ds = dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2), v = (o.exd || {})[ds] || [0, 0]; mx = Math.max(mx, v[0] + v[1]); dias.push({ d: dt, v: v }); }
    h += '<div class="exp-dias"><p class="vk">Últimos 14 dias</p><div class="exp-bars">' + dias.map(function (x, i) { var a = x.v[0], e = x.v[1]; return '<span' + (i === 13 ? ' class="hj"' : (a + e ? "" : ' class="z"')) + ' title="' + x.d.getDate() + "/" + (x.d.getMonth() + 1) + ": " + a + " certos, " + e + ' errados" style="--i:' + i + '"><i class="e" style="height:' + (100 * e / mx) + '%"></i><i class="a" style="height:' + (100 * a / mx) + '%"></i><small>' + (i % 2 ? "" : x.d.getDate()) + "</small></span>"; }).join("") + "</div></div></div>";
    var L = Object.keys(pd).map(function (k) { return pd[k]; }).sort(function (a, b) { return (b.a + b.e) - (a.a + a.e); });
    h += '<div class="exp-disc"><p class="vk">Por disciplina</p>' + L.slice(0, 10).map(function (d) { var t = d.a + d.e; return '<a class="exp-l" href="' + discUrl(d.c, d.mi) + '"><span class="exp-n">' + esc(C[d.c].modulos[d.mi].t) + '</span><span class="exp-b"><i class="a" style="width:' + (100 * d.a / t) + '%"></i><i class="e" style="width:' + (100 * d.e / t) + '%"></i></span><span class="exp-q"><b>' + d.a + "</b> / " + t + "</span></a>"; }).join("") + "</div>";
    return h + "</section>";
  }
  function desempenho() {
    trilha([["Início", R], ["Meu desempenho"]]);
    var o = LS(), tq = 0, tok = 0, por = {}, fracas = [];
    for (var k in o.resp) { var r = o.resp[k], p = k.split("-"), c = p[0], i = ki(k); if (!C[c] || !C[c].aulas[i - 1]) continue; tq += r[0]; tok += r[1]; var mi = C[c].aulas[i - 1][2], key = c + ":" + mi; var d = por[key] = por[key] || { c: c, mi: mi, n: 0, ok: 0 }; d.n += r[0]; d.ok += r[1]; if (r[0] >= 2 && r[1] / r[0] < .6) fracas.push({ k: k, r: r }); }
    var pct = tq ? Math.round(100 * tok / tq) : 0;
    var h = '<div class="pt-topo"><div><h2>Meu desempenho</h2><p>Seus exercícios, questões e revisões. Use os gráficos e a lista de assuntos fracos para decidir o que estudar de novo.</p></div></div>'
      + '<div class="nums"><div class="num"><span class="rot">Conteúdos concluídos</span><b>' + total() + "</b><small>de " + ORD.reduce(function (s, c) { return s + C[c].aulas.length; }, 0) + '</small></div><div class="num"><span class="rot">Questões resolvidas</span><b>' + tq + "</b><small>" + o.dia.q + ' hoje</small></div><div class="num"><span class="rot">Taxa de acerto</span><b>' + (tq ? pct + "%" : "–") + "</b><small>" + tok + ' certas</small></div><div class="num"><span class="rot">Cards no baralho</span><b>' + Object.keys(o.cards).length + "</b><small>" + o.dia.cards + ' revisados hoje</small></div><div class="num"><span class="rot">Noites seguidas</span><b>' + noites() + "</b><small>estudando</small></div></div>";
    h += mapaSkills() + exPainel();
    var L = Object.keys(por).map(function (k) { return por[k]; });
    h += '<section class="card dz"><h3>Acerto nas questões por disciplina</h3>' + (L.length ? L.map(function (d) { var p = Math.round(100 * d.ok / d.n); return '<a class="dz-l a-' + d.c + '" href="' + discUrl(d.c, d.mi) + '"><span><i class="dot"></i>' + esc(C[d.c].modulos[d.mi].t) + '</span><span class="dz-b"><i style="width:' + p + '%"></i></span><span class="dz-n"><b>' + p + "%</b><small>" + d.ok + " certas · " + (d.n - d.ok) + " erradas</small></span></a>"; }).join("") : '<p class="vazio">Ainda sem questões respondidas. Faça o teste rápido no fim de um conteúdo ou monte um exame em Questões.</p>') + "</section>";
    h += '<div class="painel"><div class="c6"><section class="card"><h3>Assuntos para revisar</h3>' + (fracas.length ? fracas.slice(0, 8).map(function (x) { return '<a class="tarefa" href="' + R + "questoes/?aula=" + x.k + '"><span class="ok"></span><b>' + esc(aulaNome(x.k)) + "<small>" + x.r[1] + " de " + x.r[0] + " certas</small></b><span class=\"tag\">Refazer</span></a>"; }).join("") : '<p class="card-p">Nenhum assunto abaixo de 60% de acerto. Quando houver, ele aparece aqui com um atalho para refazer as questões.</p>') + "</section></div>"
      + '<div class="c6"><section class="card"><h3>Evolução nos exames</h3>' + (o.hist.length ? '<div class="evo">' + o.hist.slice(-12).map(function (x) { var p = Math.round(100 * x.ok / x.n); return '<span title="' + esc(x.t + " · " + x.d) + '"><i style="height:' + Math.max(4, p) + '%"></i><small>' + p + "%</small></span>"; }).join("") + "</div>" : '<p class="card-p">Seus exames aparecem aqui, do mais antigo ao mais recente.</p>') + "</section></div></div>";
    main.innerHTML = h;
  }

  function disciplinas() {
    anoPagina("aulas");
  }
  function livros(c) {
    return '<ul class="livros">' + C[c].livros.map(function (l, k) { return "<li>" + cvLivro(c, l, k) + "<b>" + esc(l[0]) + "</b><span>" + esc(l[1]) + " · " + esc(l[2]) + "</span><small>" + esc(l[3]) + "</small></li>"; }).join("") + "</ul>";
  }
  function disciplina() {
    var c = AC, x = C[c], m = x && x.modulos[MI]; if (!m) return erro("Disciplina não encontrada");
    var et = etapaDe(m), irm = irmasDe(c, MI), pos = irm.map(function (d) { return d.mi; }).indexOf(MI);
    trilha([["Início", R], ["Aulas", R + "disciplinas/"], [anoI(ydm(c, MI)).l, R + "disciplinas/?ano=" + ydm(c, MI)], [m.t]]);
    var f = discFeitas(c, MI), prox = 0;
    for (var i = m.ini; i < m.ini + m.n; i++) if (!feita(c, i)) { prox = i; break; }
    var lista = "";  // 19/12 (V20): linhas no estilo "Assuntos para revisar": círculo, título e pílula de contorno
    for (var j = m.ini; j < m.ini + m.n; j++) { var a = x.aulas[j - 1], ok = feita(c, j), st_ = ((LS().aula || {})[ka(c, j)]) || {}, emc = !ok && (st_.passo || st_.lido); lista += '<a class="dl-a' + (ok ? " feita" : "") + (j === prox ? " prox" : "") + '" href="' + aulaUrl(c, j) + '">' + cvAula(c, j, { w: 68, q: ok ? "✓" : j - m.ini + 1 }) + '<span class="dl-t"><b>' + esc(a[0]) + "</b><small>" + a[1] + " min" + (a[3] ? " · com vídeo" : "") + (ok ? " · feita" : emc ? " · em andamento" : "") + '</small></span><em class="dl-b">' + (ok ? "Rever" : emc ? "Continuar" : j === prox ? "Começar" : "Abrir") + "</em></a>"; }
    var irmas = irm.map(function (d, k) { var fd = discFeitas(c, d.mi); return '<a class="dl-i' + (d.mi === MI ? " on" : "") + (fd === d.m.n ? " feita" : "") + '" href="' + discUrl(c, d.mi) + '">' + cvMod(c, d.mi, { w: 44 }) + '<span class="dl-t"><b>' + esc(d.m.t) + "</b><small>" + fd + " de " + d.m.n + " aulas</small></span></a>"; }).join("");
    var pc = Math.round(100 * f / m.n), pa = prox ? x.aulas[prox - 1] : null;
    anoVeste(ydm(c, MI));
    main.innerHTML = '<section class="dl-ban a-' + c + '"><div class="dl-ban-t"><p class="vk">' + esc(x.area) + " · " + esc(m.nivel) + "</p><h1>" + esc(m.t) + '</h1><p class="dl-ban-s">' + pl(m.n, "aula") + '</p><div class="dl-ban-p"><b>' + f + "<small>/" + m.n + '</small></b><span>aulas feitas</span><span class="vbar"><i style="width:' + pc + '%"></i></span></div>'
      + '<div class="dl-ban-ac"><a class="vpill dl-go" href="' + aulaUrl(c, prox || m.ini) + '">' + (f === m.n ? "Rever a 1ª aula" : f ? "Continuar: aula " + (prox - m.ini + 1) : "Começar a 1ª aula") + " " + ICV.seta + '</a><a class="vpill lin" href="' + discUrl(c, MI) + 'formulario/">Formulário e lista</a>' + (f === m.n ? '<a class="vpill lin" href="' + R + "certificado/?d=" + m.slug + '">Certificado</a>' : "") + "</div></div>"
      + '<div class="dl-ban-art">' + icoD(c, MI, 150) + "</div></section>"
      + '<div class="dl-cards"><section class="dl-k"><div class="vring"><b>' + pc + '<small>%</small></b></div><div><p class="vk">Seu progresso</p><h3>' + (f === m.n ? "Disciplina fechada" : f ? "No caminho" : "Ainda não começou") + "</h3><p>" + (f === m.n ? "Todas as aulas feitas. O certificado já está liberado." : f ? "Faltam " + pl(m.n - f, "aula") + ". Uma por noite fecha a disciplina em " + pl(m.n - f, "noite") + "." : "Cada aula leva uns " + Math.round(x.aulas.slice(m.ini - 1, m.ini - 1 + m.n).reduce(function (t, a) { return t + a[1]; }, 0) / m.n) + " min, com teoria, exemplos, exercícios e teste.") + "</p></div></section>"
      + (pa ? '<a class="dl-k dl-prox" href="' + aulaUrl(c, prox) + '">' + cvAula(c, prox, { w: 84 }) + '<div><p class="vk">Próxima aula</p><h3>' + esc(pa[0]) + "</h3><p>Aula " + (prox - m.ini + 1) + " · " + pa[1] + ' min · teoria, exemplos, exercícios e teste</p></div><em class="vpill">Abrir ' + ICV.seta + "</em></a>" : '<a class="dl-k dl-prox" href="' + R + "certificado/?d=" + m.slug + '"><div><p class="vk">Concluída</p><h3>Ver o certificado</h3><p>Imprima ou salve em PDF.</p></div><em class="vpill">Abrir ' + ICV.seta + "</em></a>")
      + '<section class="dl-k dl-fix"><p class="vk">Para fixar</p><a href="' + discUrl(c, MI) + 'formulario/">Formulário e lista <span>→</span></a><a href="' + R + "exercicios/?ano=" + ydm(c, MI) + '">Exercícios por assunto <span>→</span></a><a href="' + R + 'flashcards/">Flashcards <span>→</span></a></section></div>'
      + '<div class="dl-corpo"><section class="dl-card"><header><h3>Aulas</h3><small>cada uma vale +' + LUZ_AULA + " de luz</small></header>" + lista + "</section>"
      + '<div class="dl-lado"><section class="dl-card"><header><h3>' + esc(x.area) + " · " + esc(ETQ[et].t) + "</h3></header>" + irmas + '</section><section class="dl-card" id="livros"><header><h3>Livros indicados</h3><small><a href="' + R + 'bibliografia/#b-' + c + '">ver todos</a></small></header>' + livros(c) + "</section></div></div>";
    var tmin = x.aulas.slice(m.ini - 1, m.ini - 1 + m.n).reduce(function (t, a) { return t + a[1]; }, 0);
    resumo({ k: "Resumo do módulo", pose: f === m.n ? "comemora" : "aponta", t: f === m.n ? m.t + " está fechada. Que orgulho!" : f ? "Você fez " + f + " de " + m.n + " aulas de " + m.t + ". Falta pouco." : m.t + " tem " + pl(m.n, "aula") + ", uns " + dur(tmin) + " no total.", itens: ["O caminho: " + x.aulas.slice(m.ini - 1, m.ini + 2).map(function (a) { return a[0]; }).join(" → ") + (m.n > 3 ? " → …" : ""), pa ? "Próxima: " + pa[0] + " (" + pa[1] + " min)" : "Todas feitas: o certificado já está liberado.", "Cada aula tem teoria, fórmulas, exemplos, exercícios e teste, em passos."] });
  }
  // 22/12 (V54): aula aberta pelo Modo História leva a faixa da fase (onde estou, o que falta, voltar ao mapa)
  // 23/12 (V61): a faixa acompanha a fase ao vivo; quando o que a fase pede fica completo, toca "Fase concluída" e volta para o mapa.
  function campK() { var k; try { k = JSON.parse(sessionStorage.getItem("pt_camp") || "null"); } catch (e) {} return !k || PG !== "aula" || k.c !== AC || !k.aulas || k.aulas.indexOf(AI) < 0 ? null : k; }
  function campEst(k) {
    var ex = LS().exr || {}, F = [0, 0, 0], T = [0, 0, 0], lidas = 0;
    k.aulas.forEach(function (i) { var a = C[AC].aulas[i - 1], n = a[6] || 0, nv = a[9] || (a[8] ? "f".repeat(a[8][0]) + "m".repeat(a[8][1]) + "d".repeat(a[8][2]) : ""); if (feita(AC, i)) lidas++;
      for (var j = 0; j < n; j++) { var lv = Math.max(0, "fmd".indexOf(nv.charAt(j))); T[lv]++; if (ex[ka(AC, i) + "-" + j]) F[lv]++; } });
    var nec = k.nec || T, fx = 0, tx = 0, zx = 0; for (var l = 0; l < 3; l++) { fx += Math.max(0, nec[l] - F[l]); tx += nec[l]; zx += Math.min(nec[l], F[l]); }
    var fa = k.aulas.length - lidas, tot = tx + k.aulas.length;
    return { fx: fx, fa: fa, ok: !fx && !fa, p: tot ? (zx + lidas) / tot : 1 };
  }
  function campAula() {
    if (CENA) return "";
    var k = campK(); document.body.classList.toggle("tem-camp", !!k); if (!k) return "";
    var ex = LS().exr || {}, pos = k.aulas.indexOf(AI), prox = null, e = campEst(k), SETA = '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>', pts = k.aulas.map(function (i) { var a = C[AC].aulas[i - 1], n = a[6] || 0, f = 0; for (var j = 0; j < n; j++) if (ex[ka(AC, i) + "-" + j]) f++; var ok = feita(AC, i) && f === n; if (!ok && i !== AI && !prox && k.aulas.indexOf(i) > pos) prox = i; return '<a class="' + (i === AI ? "on " : "") + (ok ? "ok" : feita(AC, i) ? "mei" : "") + '" href="' + aulaUrl(AC, i) + '" title="' + esc(a[0]) + '"></a>'; }).join("");
    var falta = e.ok ? "Fase concluída" : "Falta " + [e.fa ? "ler " + pl(e.fa, "aula") : "", e.fx ? pl(e.fx, "exercício") : ""].filter(Boolean).join(" e ");
    return '<aside class="au-camp' + (e.ok ? " feita" : "") + '" style="--c:' + esc(k.cor || "#8762F3") + '"><a class="au-cv" href="' + esc(k.url) + '"><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>Mapa</a><span class="au-ct"><small>Modo História · ' + esc(k.pl) + " · fase " + k.k + " de " + k.n + "</small><b>" + esc(k.fase) + '</b><span class="au-cf"><i><i style="width:' + (e.p * 100).toFixed(0) + '%"></i></i><em>' + falta + '</em></span></span><span class="au-cp"><small>Aula ' + (pos + 1) + " de " + k.aulas.length + '</small><span class="au-cd">' + pts + "</span></span>"
      + (e.ok ? '<a class="au-cx ouro" href="' + esc(k.url) + '">' + (k.ja ? "Voltar ao mapa" : "Receber no mapa") + SETA + "</a>" : prox ? '<a class="au-cx" href="' + aulaUrl(AC, prox) + '">Próxima da fase' + SETA + "</a>" : '<a class="au-cx" href="' + esc(k.url) + '">Voltar à fase' + SETA + "</a>") + "</aside>";
  }
  function campChec() {
    var k = campK(); if (!k) return; if (CENA) setTimeout(cenaHud, 0);
    var as = document.querySelector(".au-camp"); if (as) { var t = document.createElement("div"); t.innerHTML = campAula(); if (t.firstChild) { t.firstChild.classList.add("bate"); as.replaceWith(t.firstChild); } }
    if (!campEst(k).ok || k.ja || k.fez) return;
    k.fez = 1; try { sessionStorage.setItem("pt_camp", JSON.stringify(k)); } catch (e) {}
    setTimeout(function () { campFesta(k); }, 1100);
  }
  document.addEventListener("click", function (ev) { if (ev.target.closest && ev.target.closest("[data-segue]")) try { sessionStorage.setItem("pt_segue", "1"); } catch (e) {} }, true);
  window.PT_FASE_FESTA = function (k) { campFesta(k); };
  function campFesta(k) {
    if (document.querySelector(".fv")) return;
    var ov = document.createElement("div"), SEG = k.px ? 5 : 7, tm = null, ray = ""; for (var r = 0; r < 12; r++) ray += '<i style="--a:' + r * 30 + "deg;--d:" + (r % 3) * 60 + 'ms"></i>';
    ov.className = "fv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Fase concluída"); ov.style.setProperty("--c", k.cor || "#8762F3");
    ov.innerHTML = '<div class="fv-in"><div class="fv-selo" aria-hidden="true"><span class="fv-an"></span><span class="fv-an b"></span><span class="fv-ra">' + ray + '</span><span class="fv-di"><svg viewBox="0 0 48 48"><path d="M12 25l8.5 8.5L36 16"/></svg></span></div>'
      + '<p class="fv-k">Modo História · ' + esc(k.pl) + " · fase " + k.k + " de " + k.n + '</p><h2 class="fv-t">Fase concluída</h2><p class="fv-n">' + esc(k.fase) + "</p>"
      + '<p class="fv-es" aria-hidden="true"><i>★</i><i>★</i><i>★</i></p>'
      + '<p class="fv-rc"><i></i>' + (k.prem ? k.prem + "" : "Sua recompensa está chegando") + "</p>"
      + '<a class="fv-bt" data-segue href="' + esc(k.url) + '"><span>' + (k.px ? "<small>Continuar a história</small>Próxima: " + esc(k.px) : "Continuar a história") + "</span>" + '<svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg><i style="animation-duration:' + SEG + 's"></i></a><button class="fv-fi" type="button">Ficar nesta aula</button></div>';
    document.body.appendChild(ov); document.documentElement.classList.add("jn-on");
    function fecha() { clearTimeout(tm); document.removeEventListener("keydown", tec); document.documentElement.classList.remove("jn-on"); ov.classList.add("sai"); setTimeout(function () { ov.remove(); }, 300); }
    function tec(ev) { if (ev.key === "Escape") fecha(); else if (ev.key === "Enter") segue(); }
    function segue() { try { sessionStorage.setItem("pt_segue", "1"); } catch (e) {} location.href = k.url; }
    ov.querySelector(".fv-fi").onclick = fecha; document.addEventListener("keydown", tec);
    tm = setTimeout(segue, SEG * 1000);
    try { ov.querySelector(".fv-bt").focus({ preventScroll: true }); } catch (e) {}
  }
  // 24/12: a fase acontece dentro do mapa. Quem vem do Modo História não cai mais numa página em branco: o cenário do planeta fica no fundo
  // e a aula, os exercícios (um de cada vez), o Arcade, os flashcards e os simulados da fase abrem num pop-up por cima dele.
  var CENA = null, CN_I = {}, CN_SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>', CN_VOLTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  function cenaLe() {
    var on = null, v = null; try { on = sessionStorage.getItem("pt_cena"); v = JSON.parse(sessionStorage.getItem("pt_volta") || "null"); } catch (e) {}
    if (on) { if (PG === "aula") { var k = campK(); if (k && k.bg) return k; } else if (v && v.bg && ["arcade", "flashcards", "questoes"].indexOf(PG) >= 0 && (PG === "arcade" ? location.hash.indexOf("#" + v.j) === 0 && v.j : v.met)) return v; }
    try { sessionStorage.removeItem("pt_cena"); } catch (e) {} return null;
  }
  function cenaFundo() {  // o mapa do planeta, aproximado no lugar da fase
    var im = document.querySelector(".cn-bg img"); if (!im || !CENA) return; var W = innerWidth, H = innerHeight, g = W >= 1180, r = 1920 / 1080, w, h, x, y;
    if (W <= 760) { h = Math.max(440, Math.min(560, H * .64)); w = Math.max(W, h * r); h = w / r; x = Math.min(0, Math.max(W - w, W * .5 - w * CENA.x / 100)); y = 196 - h * CENA.y / 100; }  // no celular a construção da fase aparece acima do pop-up
    else { w = Math.max(W, H * r) * (g ? 1.65 : 1.25); h = w / r; x = Math.min(0, Math.max(W - w, W * (g ? (CENA.x > 60 ? .85 : .15) : .5) - w * CENA.x / 100)); y = Math.min(0, Math.max(H - h, H * .55 - h * CENA.y / 100)); }
    im.style.cssText = "width:" + w + "px;height:" + h + "px;transform:translate(" + x + "px," + y + "px)";
  }
  function cenaAltura() { var v = window.visualViewport; document.documentElement.style.setProperty("--cn-h", (v ? v.height : innerHeight) + "px"); document.documentElement.style.setProperty("--cn-o", (v ? v.offsetTop : 0) + "px"); document.documentElement.classList.toggle("cn-tec", !!v && v.height < screen.height * .62 && innerWidth < 760); }
  function cenaMonta() {
    CENA = cenaLe(); if (!CENA) return;
    document.documentElement.classList.add("cn-html"); document.body.classList.add("cena", "cena-" + PG); document.body.style.setProperty("--c", CENA.cor || "#8762F3");
    var f = document.createElement("div"); f.className = "cn-bg"; f.setAttribute("aria-hidden", "true"); f.innerHTML = '<img src="' + esc(CENA.bg) + '" alt="">'; document.body.insertBefore(f, document.body.firstChild);
    var h = document.createElement("header"); h.className = "cn-hud"; document.body.insertBefore(h, f.nextSibling);
    var grid = document.querySelector(".pt-grid"); if (PG === "aula" && grid) { var c = document.createElement("div"), p = document.createElement("footer"); c.className = "cn-cab"; p.className = "cn-pe"; grid.insertBefore(c, grid.firstChild); grid.appendChild(p); }
    cenaHud(); cenaFundo(); cenaAltura();
    addEventListener("resize", function () { cenaFundo(); cenaAltura(); }); if (window.visualViewport) { visualViewport.addEventListener("resize", cenaAltura); visualViewport.addEventListener("scroll", cenaAltura); }
    var rola0 = window.scrollTo; window.scrollTo = function (x, y) { var t = x && typeof x === "object" ? x.top : y; if (!t) main.scrollTop = 0; return rola0.apply(window, arguments); };  // quem rola é o pop-up: "voltar ao topo" vale para ele
    if (PG === "arcade") addEventListener("hashchange", function () { if (location.hash.indexOf("#" + CENA.j) !== 0) location.href = CENA.url; else cenaHud(); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !document.querySelector(".pt-modal,.fv,.j-dicas.on,.trx,.j-vis")) location.href = CENA.url; });
    document.addEventListener("pt:ex", function (ev) { setTimeout(function () { cenaPe(); cenaRola(ev.target.querySelector && ev.target.querySelector(".exa-fb")); }, 60); });
  }
  window.PT_CENA = function () { return CENA; };
  function cenaRola(el) { if (!el || !CENA) return; var a = el.getBoundingClientRect(), b = main.getBoundingClientRect(); if (a.bottom > b.bottom - 10 || a.top < b.top) main.scrollBy({ top: a.bottom > b.bottom - 10 ? Math.min(a.bottom - b.bottom + 18, a.top - b.top - 12) : a.top - b.top - 14, behavior: "smooth" }); }
  window.PT_CENA_VAI = function (el) { if (!CENA) return false; if (el) main.scrollTo({ top: main.scrollTop + el.getBoundingClientRect().top - main.getBoundingClientRect().top - 14, behavior: "smooth" }); return true; };
  function cenaHud() {
    var h = document.querySelector(".cn-hud"); if (!h || !CENA) return; var k = CENA, p = 0, t = "", ok = false;
    if (PG === "aula" && eu && ST) { var e = campEst(k); p = e.p; ok = e.ok; t = e.ok ? "Fase concluída" : "Falta " + [e.fa ? "ler " + pl(e.fa, "aula") : "", e.fx ? "fazer " + pl(e.fx, "exercício") : ""].filter(Boolean).join(" e "); }
    else if (k.j) { var o = {}, n = 0; try { o = (JSON.parse(localStorage.getItem("pt_arc") || "{}") || {})[k.j] || {}; } catch (x) {} for (var i = k.p * 5; i < k.p * 5 + 5; i++) if (o[i] > 0) n++; p = n / 5; ok = n === 5; t = n + " de 5 desafios vencidos"; }
    else if (k.v) { t = "Meta da fase: " + k.v; }
    h.innerHTML = '<a class="cn-map" href="' + esc(k.url) + '">' + CN_VOLTA + "<span>Mapa</span></a>" + '<div class="cn-ft"><small>' + esc(k.pl) + " · fase " + k.k + " de " + k.n + "</small><b>" + esc(k.fase) + '</b><span class="cn-pg' + (ok ? " ok" : "") + '"><i><u style="width:' + Math.round(p * 100) + '%"></u></i><em>' + t + "</em></span></div>";
  }
  // o que vem depois nesta fase: ler o que falta; depois, os exercícios que a fase pede
  function cenaProx() {
    var k = CENA, i; if (!k || !k.aulas) return null; var ps = k.aulas.indexOf(AI), L = k.aulas.slice(ps + 1).concat(k.aulas.slice(0, ps));
    for (i = 0; i < k.aulas.length; i++) if (!feita(AC, k.aulas[i]) && k.aulas[i] !== AI) return { i: k.aulas[i], h: aulaUrl(AC, k.aulas[i]), k: "Próxima aula" };
    for (i = 0; i < L.length; i++) if (cenaPede(L[i]).length) return { i: L[i], h: aulaUrl(AC, L[i]) + "#exercicios", k: "Exercícios que faltam" };
    return null;
  }
  function cenaNv(i) { var a = C[AC].aulas[i - 1]; return a[9] || (a[8] ? "f".repeat(a[8][0]) + "m".repeat(a[8][1]) + "d".repeat(a[8][2]) : ""); }
  function cenaPede(i) {  // índices dos exercícios da aula i que ainda contam para vencer a fase
    var k = CENA, ex = LS().exr || {}, F = [0, 0, 0], r = []; if (!k || !k.nec) return r;
    k.aulas.forEach(function (a) { var nv = cenaNv(a), n = C[AC].aulas[a - 1][6] || 0; for (var j = 0; j < n; j++) if (ex[ka(AC, a) + "-" + j]) F[Math.max(0, "fmd".indexOf(nv.charAt(j)))]++; });
    var nv = cenaNv(i), n = C[AC].aulas[i - 1][6] || 0; for (var j = 0; j < n; j++) { var l = Math.max(0, "fmd".indexOf(nv.charAt(j))); if (!ex[ka(AC, i) + "-" + j] && F[l] < k.nec[l]) r.push(j); }
    return r;
  }
  function cenaPasso() { var b = document.querySelector("#au-passos button.on"); return b ? +b.getAttribute("data-passo") : -1; }
  function cenaFeito(el) { return el.classList.contains("fez") || el.classList.contains("errou") || el.classList.contains("r"); }
  function cenaLista() { var i = cenaPasso(), k = AU_L && AU_L[i] && AU_L[i][0], sec = document.querySelector('.au-p[data-p="' + i + '"]'); return sec && (k === "exercicios" || k === "teste") ? { k: k, sec: sec, L: [].slice.call(sec.querySelectorAll(k === "teste" ? ".qz-i" : ".exq")) } : null; }
  function cenaUm(n) {  // mostra um exercício por vez
    var o = cenaLista(); if (!o || !o.L.length) return; CN_I[o.k] = Math.max(0, Math.min(o.L.length - 1, n));
    main.scrollTop = 0; cenaPe();
  }
  function cenaAula() {  // depois de desenhar a aula: cabeçalho do pop-up, passos e rodapé
    if (!CENA) return; var cab = document.querySelector(".cn-cab"), a = C[AC].aulas[AI - 1], nv = document.getElementById("au-passos"); if (!cab) return;
    cab.innerHTML = '<div class="cn-tt"><small>Aula ' + (CENA.aulas.indexOf(AI) + 1) + " de " + CENA.aulas.length + "</small><h1>" + esc(a[0]) + '</h1></div><a class="cn-x" href="' + esc(CENA.url) + '" aria-label="Fechar e voltar ao mapa"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a>';
    if (nv) cab.appendChild(nv);
    var vd = main.querySelector(".video"), te = main.querySelector(".au-teoria .au-ph"); if (vd && te) te.insertAdjacentElement("afterend", vd);
    main.querySelectorAll(".au-exercicios,.au-teste").forEach(function (s) { if (!s.querySelector(".cn-pts")) (s.querySelector(".au-ph") || s).insertAdjacentHTML("afterend", '<nav class="cn-pts" aria-label="Questões"></nav>'); });
    CN_I = {}; cenaHud(); cenaPe();
  }
  function cenaPe() {
    var pe = document.querySelector(".cn-pe"); if (!pe || !CENA || !AU_L) return;
    var i = cenaPasso(); if (i < 0) return; var o = cenaLista(), nx = AU_L[i + 1], pv = AU_L[i - 1], volta = pv ? '<button type="button" class="cn-b" data-passo="' + (i - 1) + '" aria-label="Voltar: ' + pv[1] + '">' + CN_VOLTA + "</button>" : '<a class="cn-b" href="' + esc(CENA.url) + '" aria-label="Voltar ao mapa">' + CN_VOLTA + "</a>", ac = "", px, extra = "";
    var fim = feita(AC, AI), pede = cenaPede(AI);
    function bt(at, k, t, cl) { return "<" + (at.indexOf("href") === 0 ? "a" : 'button type="button"') + ' class="cn-go ' + (cl || "") + '" ' + at + "><span><small>" + k + "</small><b>" + t + "</b></span>" + CN_SETA + "</" + (at.indexOf("href") === 0 ? "a" : "button") + ">"; }
    if (o && o.L.length) {
      var n = CN_I[o.k]; if (n == null) { n = 0; for (var q = 0; q < o.L.length; q++) if (!cenaFeito(o.L[q])) { n = q; break; } CN_I[o.k] = n; }
      var ex = o.k === "exercicios", rl = o.sec.querySelector(".mx-relampago");
      o.L.forEach(function (el, j) { el.classList.toggle("cn-off", j !== n); });
      var pt = o.sec.querySelector(".cn-pts"), P = {}; pede.forEach(function (j) { P[j] = 1; });
      var opc = ex && !cenaFeito(o.L[n]) && !P[+o.L[n].getAttribute("data-exi")];
      if (pt) pt.innerHTML = "<p><b>" + (ex ? "Exercício " : "Questão ") + (n + 1) + "</b> de " + o.L.length + (opc ? " <em>opcional · vale estrelas</em>" : "") + "</p><div>" + o.L.map(function (el, j) { return '<button type="button" data-cn-i="' + j + '" class="' + (j === n ? "on " : "") + (el.classList.contains("fez") || (el.classList.contains("r") && !el.querySelector(".errada")) ? "ok" : cenaFeito(el) ? "no" : ex && P[+el.getAttribute("data-exi")] ? "" : ex ? "op" : "") + '" aria-label="' + (j + 1) + '"></button>'; }).join("") + "</div>";
      if (rl) o.sec.classList.toggle("cn-rl", n === 0);
      var pr = -1, fz = cenaFeito(o.L[n]); for (var z = 1; z <= o.L.length; z++) { if (!fz && n + z >= o.L.length) break; var jj = (n + z) % o.L.length; if (jj !== n && !cenaFeito(o.L[jj]) && (!ex || !pede.length || P[+o.L[jj].getAttribute("data-exi")])) { pr = jj; break; } }
      var segue = ex && !pede.length;  // o que a fase pede desta aula já está feito
      if (n > 0) volta = '<button type="button" class="cn-b" data-cn-i="' + (n - 1) + '" aria-label="Anterior">' + CN_VOLTA + "</button>";
      if (pr >= 0 && !segue) ac = bt('data-cn-i="' + pr + '"', cenaFeito(o.L[n]) ? "Continuar" : "Deixar para depois", (ex ? "Exercício " : "Questão ") + (pr + 1), cenaFeito(o.L[n]) ? "" : "lin");
      else if (segue && pr >= 0) extra = '<button type="button" class="cn-mais" data-cn-i="' + pr + '">★ Mais um</button>';
      else if (!fz && !segue && nx) ac = bt('data-passo="' + (i + 1) + '"', "Deixar para depois", nx[1], "lin");
    }
    if (!ac && fim && ((px = cenaProx()))) { if (!nx || (o && o.k === "exercicios")) ac = bt('href="' + px.h + '"', px.k, esc(C[AC].aulas[px.i - 1][0])); }
    if (!ac && fim && !px && (!nx || (o && o.k === "exercicios")) && campEst(CENA).ok) ac = bt('href="' + esc(CENA.url) + '" data-segue', "Fase concluída", CENA.px ? "Próxima: " + esc(CENA.px) : "Continuar a história", "ouro");
    if (!ac && !nx && fim && pede.length) { var ie = -1; AU_L.forEach(function (x, j) { if (x[0] === "exercicios") ie = j; }); if (ie >= 0) ac = bt('data-passo="' + ie + '"', "Falta para a fase", pl(pede.length, "exercício")); }
    if (!ac) ac = nx ? bt('data-passo="' + (i + 1) + '"', "Próximo", nx[1]) : fim ? bt('href="' + esc(CENA.url) + '"', "Aula concluída", "Voltar ao mapa") : bt("data-concluir", "Terminei esta aula", "Concluir · +" + LUZ_AULA + " de luz");
    var h = volta + extra + ac; if (pe._h !== h) { pe._h = h; pe.innerHTML = h; }
  }
  document.addEventListener("click", function (ev) { if (!CENA || !ev.target.closest) return; var z = ev.target.closest("[data-cn-i]"); if (z) { ev.preventDefault(); return cenaUm(+z.getAttribute("data-cn-i")); } });
  addEventListener("pageshow", function (ev) { if (ev.persisted) { if (CENA) try { sessionStorage.setItem("pt_cena", "1"); } catch (e) {} else try { sessionStorage.removeItem("pt_cena"); } catch (e) {} } });
  function aula() {
    if (CENA) { var cc = document.querySelector(".cn-cab"); if (cc) cc.innerHTML = ""; }
    var x = C[AC], a = x && x.aulas[AI - 1];
    if (!a) return erro("Conteúdo não encontrado");
    var m = x.modulos[a[2]], ok = feita(AC, AI), marca = B.getAttribute("data-marca") || "", n = AI - m.ini + 1;
    var et = etapaDe(m), seq = []; irmasDe(AC, a[2]).forEach(function (d) { for (var q_ = d.m.ini; q_ < d.m.ini + d.m.n; q_++) seq.push(q_); });
    var sp = seq.indexOf(AI), ia = seq[sp - 1], ip = seq[sp + 1];
    trilha([["Início", R], ["Aulas", R + "disciplinas/"], [anoI(anoDe(AC, AI)).l, R + "disciplinas/?ano=" + anoDe(AC, AI)], [m.t, discUrl(AC, a[2])], ["Aula " + n]]);
    anoVeste(anoDe(AC, AI));
    var h = '<div class="aula-cab" data-a="' + AC + '">' + anoSelo(anoDe(AC, AI)) + '<span class="rot">' + esc(x.area) + " · " + esc(m.t) + " · aula " + n + " de " + m.n + "</span><h1>" + esc(a[0]) + "</h1><p>" + a[1] + " min" + (ok ? ' · <b class="ok-t">✓ concluída</b>' : "") + '</p><span class="ac-art">' + mvSvg(mvAula(AC, AI)) + "</span></div>";
    h += a[3] ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(a[3]) + '?rel=0" title="' + esc(a[0]) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
      : AULA_VID[AC + "/" + (a[4] || AI)] ? aulaVid(AULA_VID[AC + "/" + (a[4] || AI)])  // 31/12: o mapa dos vídeos usa o número fixo da aula (a[4]), não a posição na lista
      : "";  // 19/12 (V25): o aviso "Videoaula em gravação" virou um selo na faixa da aula (menos caixas antes do conteúdo)
    main.innerHTML = campAula() + h;
    var tpl = document.getElementById("pt-materia"); if (tpl) main.appendChild(tpl.content.cloneNode(true));
    extrasAula(); labNaAula(a[0]); arcNaAula(a[0] + " " + m.t); ofiNaAula();
    main.insertAdjacentHTML("beforeend", '<div class="pt-acoes aula-acoes">' + (ok ? '<span class="bt feito">✓ Aula concluída · +' + LUZ_AULA + " de luz</span>" : '<button class="bt" data-concluir>Marcar como concluída · +' + LUZ_AULA + " de luz</button>") + "</div>"
      + '<nav class="aula-nav" aria-label="Outros conteúdos">' + (ia ? '<a class="ant" href="' + aulaUrl(AC, ia) + '"><small>← Anterior</small><b>' + esc(x.aulas[ia - 1][0]) + "</b></a>" : "<span></span>")
      + (ip ? '<a class="prx" href="' + aulaUrl(AC, ip) + '"><small>Próximo →</small><b>' + esc(x.aulas[ip - 1][0]) + "</b></a>" : "") + "</nav>");
    sumario();
    var lista = "";
    for (var j = m.ini; j < m.ini + m.n; j++) lista += '<a class="' + (j === AI ? "on " : "") + (feita(AC, j) ? "feita" : "") + '" href="' + aulaUrl(AC, j) + '"><span class="ok"></span><span>' + esc(x.aulas[j - 1][0]) + "</span></a>";
    lado.innerHTML = '<span class="rot">Disciplina</span><h4><a href="' + discUrl(AC, a[2]) + '">' + esc(m.t) + "</a></h4><small class=\"lado-p\">" + discFeitas(AC, a[2]) + " de " + m.n + ' aulas feitas</small><nav class="mods">' + lista + "</nav>"
      + '<div class="toc" id="pt-toc"></div>'
      + '<div class="lado-links"><a href="' + discUrl(AC, a[2]) + 'formulario/">Formulário e lista da disciplina <span>→</span></a><a href="' + R + 'glossario/">Fórmulas e conceitos <span>→</span></a><a href="' + R + 'disciplinas/">Todas as disciplinas <span>→</span></a><a href="' + discUrl(AC, a[2]) + '#livros">Livros desta área <span>→</span></a><a href="' + R + 'bibliografia/#b-' + AC + '">Bibliografia completa <span>→</span></a></div>';
    sumario();
    var fx = document.getElementById("pt-fixa"); if (fx) fx.remove();
    aulaExtras(); etapasAula(); cenaAula();
  }

  // 19/12 (V20): a aula vira um caminho em passos (Teoria → Fórmulas → Exemplos → Exercícios → Teste), um de cada vez
  var PASSOS = [["missao", "Missão", "Um desafio para começar e o seu palpite. No fim da aula você descobre se acertou."], ["slides", "Slides", "A aula inteira em slides. Passe no seu ritmo e, se quiser, veja em tela cheia."], ["teoria", "Teoria", "Leia com calma. As figuras e o laboratório mostram a ideia acontecendo."], ["brinque", "Brinque", "Mexa, arraste e teste: cada missão mostra a ideia da aula acontecendo."], ["formulas", "Fórmulas", "O resumo do que usar e as pegadinhas que mais derrubam."], ["exemplos", "Exemplos", "Tente resolver no papel antes de abrir a resolução."], ["exercicios", "Exercícios", "Resolva no papel, digite o resultado e aperte Conferir. São duas tentativas antes de mostrar o gabarito."], ["teste", "Teste rápido", "Múltipla escolha com correção na hora. Feche aqui e conclua a aula."]];
  function etapasAula() {
    var mat = main.querySelector(".materia"); if (!mat || mat.dataset.et) return; mat.dataset.et = 1; window.PT_RESUMO = null;
    var MX = !!(window.EN_MISSAO && window.PT_D && window.PT_D.missao);  // 18/12: Educação Básica com missões (escola.js)
    if (MX) window.EN_MISSAO.prepara(mat, window.PT_D.missao, { estado: function () { return ((LS().aula || {})[aulaK()]) || {}; }, salva: salvaAula, luz: function (n) { return ganhaLuz(n).catch(function () {}); }, toast: toast });
    if (window.EN_SLIDES) window.EN_SLIDES.prepara(mat, { t: C[AC].aulas[AI - 1][0], ano: anoI(anoDe(AC, AI)).l, area: C[AC].area });
    var gr = {}; PASSOS.forEach(function (p) { gr[p[0]] = []; });
    [].slice.call(mat.children).forEach(function (el) {
      var k = el.matches(".mx-gancho") ? "missao" : el.matches(".sl-casa") ? "slides" : el.matches(".mx-brinque") ? "brinque" : el.matches(".mx-relampago") ? "teste" : el.matches(".box.fx,.box.er") ? "formulas" : el.matches(".box.ex,.rf-mt") ? "exemplos" : el.matches(".box.exr") ? "exercicios" : el.matches("#pt-quiz,#pt-cards") ? "teste" : "teoria";
      if (k === "teste" && !el.children.length) return; gr[k].push(el);
    });
    var L = PASSOS.filter(function (p) { return gr[p[0]].length; }).map(function (p) { return MX && p[0] === "teste" ? ["teste", "Desafio", "O desafio relâmpago com combo e, depois, o teste do conteúdo."] : p; }); if (L.length < 2) return;
    AU_L = L;
    var nav = '<nav class="au-passos' + (L.length > 6 ? " au-muitos" : "") + '" id="au-passos" aria-label="Passos do conteúdo">' + L.map(function (p, i) { return '<button data-passo="' + i + '"><em>' + (i + 1) + "</em><span><b>" + p[1] + "</b><small>" + auResumo(p[0], gr[p[0]]) + "</small></span></button>"; }).join("") + "</nav>";
    mat.insertAdjacentHTML("beforebegin", nav);
    L.forEach(function (p, i) {
      var sec = document.createElement("section"); sec.className = "au-p au-" + p[0]; sec.setAttribute("data-p", i); sec.hidden = true;
      sec.innerHTML = '<header class="au-ph"><p class="vk">Passo ' + (i + 1) + " de " + L.length + "</p><h2>" + p[1] + "</h2><p>" + p[2] + "</p></header>";
      gr[p[0]].forEach(function (el) { sec.appendChild(el); });
      var nx = L[i + 1], pv = L[i - 1];
      sec.insertAdjacentHTML("beforeend", '<footer class="au-pf">' + (pv ? '<button class="vpill lin" data-passo="' + (i - 1) + '">← ' + pv[1] + "</button>" : "<span></span>")
        + (nx ? '<button class="vpill" data-passo="' + (i + 1) + '">Próximo passo: ' + nx[1] + " " + ICV.seta + "</button>" : feita(AC, AI) ? '<span class="vpill lin">✓ Aula concluída</span>' : '<button class="vpill" data-concluir>Concluir a aula · +' + LUZ_AULA + " de luz</button>") + "</footer>");
      mat.appendChild(sec);
    });
    var ac = main.querySelector(".aula-acoes"); if (ac) ac.hidden = true;
    var st = ((LS().aula || {})[aulaK()]) || {}, hp = (location.hash.match(/^#passo-(\d)/) || [])[1]; if (location.hash === "#exercicios") AU_L.forEach(function (q_, qi) { if (q_[0] === "exercicios") hp = String(qi + 1); });
    var hs_ = [].map.call(mat.querySelectorAll(".au-teoria h2[id]"), function (h) { return h.textContent.trim(); }), mn_ = C[AC].aulas[AI - 1];
    resumo({ k: "Resumo da aula", pose: "pensa", t: "Nesta aula, " + pl(hs_.length || 1, "ideia central", "ideias centrais") + " em uns " + mn_[1] + " min.", itens: hs_.slice(0, 4).concat([L.map(function (p) { return auResumo(p[0], gr[p[0]]); }).slice(1).join(" · ")]), dica: "Use ← e → no teclado para trocar de passo." });
    if (MX) window.EN_MISSAO.depois(main);
    treinoNaAula(main);
    auMostra(hp ? Math.min(L.length - 1, +hp - 1) : Math.min(L.length - 1, st.passo || 0), true);
  }
  var AU_L = null;
  // 19/12 (V23): o tripulante resume a página (jogo.js desenha o cartão) e comenta cada passo da aula
  function resumo(o) { window.PT_RESUMO = o; try { document.dispatchEvent(new CustomEvent("pt:resumo", { detail: o })); } catch (e) {} }
  function auFala(k, sec) {
    var n = function (q) { return sec.querySelectorAll(q).length; }, h2 = sec.querySelector("h2[id]");
    if (k === "missao") return { pose: "aponta", txt: "Antes de estudar, chuta uma resposta. Errar o palpite faz parte: o cérebro presta mais atenção quando quer saber se acertou." };
    if (k === "slides") return { pose: "aponta", txt: "Aqui a aula vai em slides, uma ideia por vez. Tenta responder antes de abrir cada passo." };
    if (k === "brinque") return { pose: "acao", txt: pl(n(".mx-w"), "missão", "missões") + " para mexer com as mãos. Vai testando sem medo: aqui não tem nota." };
    if (k === "teste" && n(".mx-relampago")) return { pose: "comemora", txt: "Desafio relâmpago: uma pergunta de cada vez, com combo para acertos seguidos. Depois vem o teste do conteúdo." };
    if (k === "teoria") return { pose: "pensa", txt: "São " + pl(n("h2[id]"), "seção", "seções") + (h2 ? '. Começa por "' + h2.textContent.trim() + '"' : "") + " e não pula as figuras: elas explicam muito." };
    if (k === "formulas") return { pose: "aponta", txt: pl(n(".box.fx li"), "fórmula") + " para guardar. Para cada uma, fala em voz alta o que cada letra significa e a unidade." };
    if (k === "exemplos") return { pose: "estudo", txt: pl(n(".box.ex"), "exemplo resolvido", "exemplos resolvidos") + ". Tenta no papel primeiro e só depois abre a resolução." };
    if (k === "exercicios") { var st = ((LS().aula || {})[aulaK()]) || {}, d = Object.keys(st.ex || {}).length, t = n(".exq"); return { pose: d >= t ? "comemora" : "acao", txt: d >= t ? "Todos os exercícios conferidos. Bora para o teste rápido?" : d + " de " + t + " conferidos. Resolve no papel, digita só o resultado e aperta Conferir: eu corrijo na hora." }; }
    return { pose: "acao", txt: pl(n(".qz-i"), "questão", "questões") + " com correção na hora. Fechando o teste, o conteúdo vale +" + LUZ_AULA + " de luz." };
  }
  function auResumo(k, els) {
    var n = 0; els.forEach(function (el) { n += k === "teoria" ? (el.tagName === "H2" ? 1 : 0) : k === "exemplos" ? (el.matches(".box.ex") ? 1 : 0) : k === "exercicios" ? el.querySelectorAll(".exq").length : k === "teste" ? el.querySelectorAll(".qz-i").length : k === "formulas" ? el.querySelectorAll("li").length : 0; });
    if (k === "slides") return pl(els[0].querySelectorAll(".sl").length, "slide"); if (k === "missao") return "palpite"; if (k === "brinque") { var nb = 0; els.forEach(function (el) { nb += el.querySelectorAll(".mx-w").length; }); return pl(nb, "missão", "missões"); }
    if (k === "teste" && els.some(function (el) { return el.matches(".mx-relampago"); })) { var nq = 0; els.forEach(function (el) { nq += el.querySelectorAll(".qz-i").length; }); return "relâmpago" + (nq ? " + " + pl(nq, "questão", "questões") : ""); }
    return k === "teoria" ? (n ? pl(n, "seção", "seções") : "leitura") : k === "exemplos" ? pl(n, "resolvido", "resolvidos") : k === "exercicios" ? pl(n, "exercício") : k === "teste" ? pl(n, "questão", "questões") : pl(n, "item", "itens");
  }
  function auFeito(k) {
    var st = ((LS().aula || {})[aulaK()]) || {}, mat = main.querySelector(".materia");
    if (k === "exercicios") return Object.keys(st.ex || {}).length >= mat.querySelectorAll(".exq").length;
    if (k === "teste") return window.PT_D && (Object.keys(st.qz || {}).length >= window.PT_D.q.length || !!(st.mx && st.mx.rlFim));
    if (k === "missao") return !!(st.mx && st.mx.pj != null) || !!(st.pv || {}).missao;
    if (k === "brinque") return !!(window.PT_D && window.PT_D.missao && Object.keys((st.mx || {}).br || {}).length >= (window.PT_D.missao.brinque || []).length) || !!(st.pv || {}).brinque;
    return (st.pv || {})[k] || (k === "teoria" && (st.lido || 0) >= .9);
  }
  function auMostra(i, ini) {
    if (!AU_L) return; var k = AU_L[i][0];
    document.querySelectorAll(".au-p").forEach(function (s) { s.hidden = +s.getAttribute("data-p") !== i; });
    var atual = AU_L[document.querySelector("#au-passos button.on") ? +document.querySelector("#au-passos button.on").getAttribute("data-passo") : -1];
    if (!ini && atual) salvaAula(function (s) { s.pv = s.pv || {}; s.pv[atual[0]] = 1; if (atual[0] === "teoria") s.lido = 1; });
    salvaAula(function (s) { s.passo = i; });
    document.querySelectorAll("#au-passos button").forEach(function (b) { var j = +b.getAttribute("data-passo"); b.classList.toggle("on", j === i); b.classList.toggle("ok", auFeito(AU_L[j][0])); });
    history.replaceState(null, "", location.pathname + location.search + "#passo-" + (i + 1));
    auToc(i); auProg();
    var bo = document.querySelector("#au-passos button.on"), nvv = document.getElementById("au-passos"); if (bo && nvv && nvv.scrollWidth > nvv.clientWidth) nvv.scrollTo({ left: bo.offsetLeft - nvv.clientWidth / 2 + bo.clientWidth / 2, behavior: ini ? "auto" : "smooth" });
    var sx = document.querySelector('.au-p[data-p="' + i + '"]'); if (sx) { var fl = auFala(k, sx); fl.k = AU_L[i][1]; fl.i = i; fl.ini = !!ini; window.PT_PASSO = fl; try { document.dispatchEvent(new CustomEvent("pt:passo", { detail: fl })); } catch (e) {} }
    if (CENA) { main.scrollTop = 0; delete CN_I[k]; cenaPe(); } else if (!ini) { var nv = document.getElementById("au-passos"); scrollTo({ top: nv.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); }
    var sm = document.querySelector('.au-p[data-p="' + i + '"]'); if (sm) { montaSims(sm); if (window.EN_MISSAO) window.EN_MISSAO.monta(sm); if (window.EN_SLIDES) window.EN_SLIDES.mostra(sm); }
  }
  document.addEventListener("click", function (ev) {  // V95: pergunta rápida no fim de cada parte da Teoria (sem nota)
    var b = ev.target.closest("[data-rf]"); if (!b) return; var cx = b.closest(".rf-ch"), ok = b.getAttribute("data-rf") === "1", rs = cx.querySelector(".rf-rs");
    cx.querySelectorAll("[data-rf]").forEach(function (x) { x.classList.remove("rf-si", "rf-na"); }); b.classList.add(ok ? "rf-si" : "rf-na");
    rs.innerHTML = b.querySelector("template").innerHTML; rs.hidden = false;
  });
  function auProg() { var nv = document.getElementById("au-passos"); if (!nv || !AU_L) return; var d = AU_L.filter(function (p) { return auFeito(p[0]); }).length; nv.style.setProperty("--au", (100 * d / AU_L.length) + "%"); }
  document.addEventListener("keydown", function (ev) {
    if (!AU_L || ev.target.closest("input,textarea,select,[contenteditable]") || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var on = document.querySelector("#au-passos button.on"), i = on ? +on.getAttribute("data-passo") : 0;
    if (ev.key === "ArrowRight" && i < AU_L.length - 1) { ev.preventDefault(); auMostra(i + 1); } else if (ev.key === "ArrowLeft" && i > 0) { ev.preventDefault(); auMostra(i - 1); }
    else { var lk = ev.key === "ArrowRight" ? document.querySelector(".aula-nav .prx") : ev.key === "ArrowLeft" ? document.querySelector(".aula-nav .ant") : null; if (lk) location.href = lk.href; }
  });
  function auToc(i) {
    var toc = document.getElementById("pt-toc"); if (!toc || !AU_L) return;
    toc.innerHTML = '<span class="rot">Nesta aula</span><ol class="au-toc">' + AU_L.map(function (p, j) {
      var sub = ""; if (j === i && p[0] === "teoria") sub = '<ul>' + [].map.call(document.querySelectorAll('.au-p[data-p="' + j + '"] h2[id]'), function (h) { return '<li><a href="#' + h.id + '" data-au-ir="' + h.id + '">' + esc(h.textContent) + "</a></li>"; }).join("") + "</ul>";
      return '<li class="' + (j === i ? "on " : "") + (auFeito(p[0]) ? "ok" : "") + '"><button data-passo="' + j + '"><em>' + (j + 1) + "</em>" + p[1] + "</button>" + sub + "</li>";
    }).join("") + "</ol>";
  }
  document.addEventListener("click", function (ev) {
    var z = ev.target.closest("[data-passo]"); if (z && AU_L) { ev.preventDefault(); return auMostra(+z.getAttribute("data-passo")); }
    z = ev.target.closest("[data-au-ir]"); if (z) { ev.preventDefault(); var el = document.getElementById(z.getAttribute("data-au-ir")); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); }
  });

  // 10/12: Laboratório virtual. Simuladores próprios (identidade Estrela Negra) + PhET (CC BY 4.0, Universidade do Colorado), carregados só no clique.
  var SIMS_EN = [{ id: "lancamento", t: "Lançamento oblíquo", d: "Ângulo, velocidade, altura e arrasto do ar em quatro gravidades, com trajetória e gráficos em tempo real.", k: /lan[cç]amento|proj[ée]til|cinem[áa]tica|movimento (em duas|bidimensional|no plano)|queda livre/i },
    { id: "oscilador", t: "Massa-mola e pêndulo", d: "Oscilador com amortecimento e força externa: período, energia em barras e ressonância.", k: /oscila|mhs|harm[ôo]nico simples|p[êe]ndulo|massa-mola|ressonância/i },
    { id: "kepler", t: "Órbitas e leis de Kepler", d: "Lance um planeta, veja a elipse, as áreas iguais em tempos iguais e confira T² ∝ a³.", k: /kepler|[óo]rbitas?\b|gravita[cç][ãa]o|dois corpos/i },
    { id: "rc", t: "Circuito RC", d: "Carga e descarga do capacitor com a chave, elétrons em movimento e as curvas exponenciais.", k: /circuitos? rc|capacitor|circuitos de 1|rc, rl/i },
    { id: "fenda", t: "Fenda dupla e difração", d: "Young, fenda única e rede: ondas, figura na tela e intensidade calculada com os valores reais.", k: /interfer[êe]ncia|difra[cç][ãa]o|fenda|young/i },
    // 16/12: mais seis simuladores próprios (matemática, eletromagnetismo, ondas, astrofísica e relatividade)
    { id: "derivada", t: "Da secante à tangente", d: "Encolha h e veja a secante virar a reta tangente: a derivada nasce como limite, com o gráfico de f′(x) embaixo.", k: /derivada|limites e continuidade|esbo[çc]o de gr[áa]ficos|otimiza/i },
    { id: "riemann", t: "Integral como soma de retângulos", d: "Somas de Riemann, trapézio e Simpson contra a integral exata, com o erro caindo à medida que n cresce.", k: /integral e teorema|integra[çc][ãa]o num[ée]rica|t[ée]cnicas de integra|aplica[çc][õo]es da integral/i },
    { id: "campo", t: "Campo e potencial elétrico", d: "Arraste cargas e uma sonda: linhas de campo, equipotenciais e o valor de E e V em cada ponto.", k: /eletrost[áa]tica|potencial el[ée]trico|campo el[ée]trico|diel[ée]tricos/i },
    { id: "ondas", t: "Superposição e ondas estacionárias", d: "Some duas ondas, forme nós e ventres e encontre os harmônicos de uma corda presa.", k: /superposi[çc][ãa]o|ondas estacion|ondas mec[âa]nicas|corda vibrante/i },
    { id: "corponegro", t: "Corpo negro e a cor das estrelas", d: "Espectro de Planck, lei de Wien e σT⁴: por que estrelas quentes são azuis e não existem estrelas verdes.", k: /corpo negro|espectroscopia e classifica|diagrama hr/i },
    { id: "relogio", t: "Relógio de luz e dilatação do tempo", d: "Um fóton entre dois espelhos, parado e a bordo de uma nave: γ, tiques atrasados e a nave encolhida.", k: /relatividade restrita|din[âa]mica relativ|princ[íi]pio de equival/i }];
  var PHET = [
    ["projectile-motion", "Movimento de projéteis", "Mecânica", /proj[ée]til|lan[cç]amento|cinem[áa]tica/i],
    ["forces-and-motion-basics", "Forças e movimento", "Mecânica", /leis de newton|for[cç]as? e movimento|din[âa]mica|atrito/i],
    ["vector-addition", "Soma de vetores", "Mecânica", /vetor(es)?\b|vetorial/i],
    ["energy-skate-park", "Pista de skate: energia", "Mecânica", /energia mec[âa]nica|conserva[cç][ãa]o da energia|trabalho e energia/i],
    ["collision-lab", "Laboratório de colisões", "Mecânica", /colis|momento linear|quantidade de movimento|impulso/i],
    ["masses-and-springs", "Massas e molas", "Oscilações", /mola|massa-mola|lei de hooke|osciladores?|mhs|harm[ôo]nico simples/i],
    ["pendulum-lab", "Laboratório do pêndulo", "Oscilações", /p[êe]ndulo/i],
    ["normal-modes", "Modos normais", "Oscilações", /modos normais|osciladores acoplados/i],
    ["wave-on-a-string", "Onda em uma corda", "Ondas", /onda(s)? (em|na) corda|ondas mec[âa]nicas|ondas estacion[áa]rias/i],
    ["wave-interference", "Interferência de ondas", "Ondas", /interfer[êe]ncia|difra[cç][ãa]o|fenda dupla|young/i],
    ["sound-waves", "Ondas sonoras", "Ondas", /\bsom\b|sonor|ac[úu]stica|doppler/i],
    ["fourier-making-waves", "Fourier: fazendo ondas", "Ondas", /fourier/i],
    ["bending-light", "Refração da luz", "Óptica", /refra[cç]|snell|reflex[ãa]o total/i],
    ["geometric-optics", "Óptica geométrica", "Óptica", /lentes?|espelhos?|[óo]ptica geom/i],
    ["gravity-and-orbits", "Gravidade e órbitas", "Gravitação", /gravita[cç]|[óo]rbita/i],
    ["keplers-laws", "Leis de Kepler", "Gravitação", /kepler/i],
    ["my-solar-system", "Meu sistema solar", "Gravitação", /problema de (dois|tr[êe]s|n) corpos|sistema solar|mec[âa]nica celeste/i],
    ["gravity-force-lab", "Lei da gravitação", "Gravitação", /gravita[cç][ãa]o universal|lei de newton da gravita/i],
    ["under-pressure", "Sob pressão", "Fluidos", /press[ãa]o hidrost|stevin|hidrost[áa]tica/i],
    ["buoyancy", "Empuxo", "Fluidos", /empuxo|arquimedes/i],
    ["density", "Densidade", "Fluidos", /densidade|massa espec[íi]fica/i],
    ["gas-properties", "Propriedades dos gases", "Termodinâmica", /gases? ide|teoria cin[ée]tica|equa[cç][ãa]o de estado/i],
    ["states-of-matter", "Estados da matéria", "Termodinâmica", /estados da mat[ée]ria|mudan[cç]as? de fase|transi[cç][ãa]o de fase/i],
    ["energy-forms-and-changes", "Formas de energia", "Termodinâmica", /calor|primeira lei da termo/i],
    ["coulombs-law", "Lei de Coulomb", "Eletromagnetismo", /coulomb/i],
    ["charges-and-fields", "Cargas e campos", "Eletromagnetismo", /campo el[ée]trico|potencial el[ée]trico|eletrost[áa]tica/i],
    ["capacitor-lab-basics", "Capacitores", "Eletromagnetismo", /capacit/i],
    ["ohms-law", "Lei de Ohm", "Circuitos", /lei de ohm|resist[êe]ncia el[ée]trica/i],
    ["resistance-in-a-wire", "Resistência em um fio", "Circuitos", /resistividade/i],
    ["circuit-construction-kit-dc", "Kit de circuitos (CC)", "Circuitos", /circuitos?( de corrente cont[íi]nua| cc| el[ée]tricos?)?\b|kirchhoff|associa[cç][ãa]o de resistores/i],
    ["circuit-construction-kit-ac", "Kit de circuitos (CA)", "Circuitos", /corrente alternada|circuitos? ca\b|rlc|imped[âa]ncia/i],
    ["faradays-law", "Lei de Faraday", "Eletromagnetismo", /faraday|indu[cç][ãa]o eletromag/i],
    ["faradays-electromagnetic-lab", "Laboratório eletromagnético", "Eletromagnetismo", /ím[ãa]|campo magn[ée]tico|eletroím[ãa]|transformador|gerador/i],
    ["blackbody-spectrum", "Espectro de corpo negro", "Física moderna", /corpo negro|planck|wien|stefan/i],
    ["models-of-the-hydrogen-atom", "Modelos do átomo de hidrogênio", "Física moderna", /[áa]tomo de hidrog|bohr|modelos at[ôo]micos|espectro de linhas/i],
    ["rutherford-scattering", "Espalhamento de Rutherford", "Física moderna", /rutherford|espalhamento/i],
    ["build-a-nucleus", "Monte um núcleo", "Física moderna", /n[úu]cleo|decaimento|radioativ|energia de liga[cç][ãa]o/i],
    ["calculus-grapher", "Gráficos de cálculo", "Matemática", /derivadas?\b|integra(l|is)\b|c[áa]lculo (diferencial|integral)/i],
    ["plinko-probability", "Probabilidade (Plinko)", "Matemática", /binomial|distribui[cç][ãa]o normal|probabilidade/i],
    ["least-squares-regression", "Regressão por mínimos quadrados", "Matemática", /m[íi]nimos quadrados|regress[ãa]o|ajuste de curvas/i],
    ["center-and-variability", "Centro e variabilidade", "Matemática", /m[ée]dia|mediana|desvio padr|vari[âa]ncia|estat[íi]stica descritiva/i]];
  function phetUrl(id) { return "https://phet.colorado.edu/sims/html/" + id + "/latest/" + id + "_all.html?locale=pt_BR"; }
  function phetCaixa(p) {
    return '<div class="lab-ph" data-phet="' + p[0] + '"><div class="lab-capa"><span class="rot">PhET · ' + esc(p[2]) + "</span><b>" + esc(p[1]) + '</b><button class="bt" data-abre-phet>Abrir simulador</button><small>Carrega só ao clicar (~5 MB).</small></div></div>'
      + '<p class="lab-cred">Simulação <a href="https://phet.colorado.edu/pt_BR/" target="_blank" rel="noopener">PhET Interactive Simulations</a>, Universidade do Colorado Boulder · licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="' + phetUrl(p[0]) + '" target="_blank" rel="noopener">abrir em tela cheia ↗</a></p>';
  }
  function simEN(id, alvo) {
    function vai() { window.EN_SIMS[id](alvo); }
    if (window.EN_SIMS && window.EN_SIMS[id]) return vai();
    var v = "?v=" + (((document.querySelector('script[src*="pt.js"]') || {}).src || "").split("v=")[1] || "");
    function carrega(arq, fn) { var sc = document.createElement("script"); sc.src = R + "sims/" + arq + ".js" + v; sc.onload = fn; document.head.appendChild(sc); }
    if (window.EN_UI) carrega(id, vai); else carrega("_ui", function () { carrega(id, vai); });
  }
  function simCaixa(x) { return '<div class="sm" data-sim="' + x.id + '"><div class="sm-cab"><span class="rot">Laboratório Estrela Negra</span><b>' + esc(x.t) + "</b><small>" + esc(x.d) + "</small></div><div class=\"sm-corpo\"></div></div>"; }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-abre-phet]"); if (!b) return;
    var c = b.closest("[data-phet]"), id = c.getAttribute("data-phet");
    c.innerHTML = '<iframe src="' + phetUrl(id) + '" title="Simulação PhET" allowfullscreen loading="lazy"></iframe>'; c.classList.add("on");
  });
  function montaSims(raiz) { raiz.querySelectorAll(".sm[data-sim]").forEach(function (el) { if (el.dataset.ok) return; el.dataset.ok = 1; simEN(el.getAttribute("data-sim"), el.querySelector(".sm-corpo")); }); }
  function labNaAula(titulo) {
    var proprio = SIMS_EN.filter(function (x) { return x.k.test(titulo); }), ph = PHET.filter(function (p) { return p[3].test(titulo); }).slice(0, 2);
    if (!proprio.length && !ph.length) return;
    var h = '<section class="lab-aula" id="laboratorio"><span class="rot">Laboratório virtual</span><h2>Agora mexa você</h2><p class="lab-dica">Antes das fórmulas, brinque com os parâmetros e veja a teoria acontecer.</p>';
    proprio.forEach(function (x) { h += simCaixa(x); }); ph.forEach(function (p) { h += phetCaixa(p); });
    var mat = main.querySelector(".materia"), ref = mat && (mat.querySelector(".box.fx") || mat.querySelector(".box.ex") || mat.querySelector(".refs"));
    if (ref) ref.insertAdjacentHTML("beforebegin", h + "</section>"); else main.insertAdjacentHTML("beforeend", h + "</section>");
    montaSims(main);
  }
  // ---------- Arcade (V46, 22/12): jogos com fases; o arcade.js só carrega na página do Arcade
  var ARC_TEMA = [["balanca", /equa[çc]|[áa]lgebra|inc[óo]gnita|1º grau|primeiro grau/i, "Isole o x numa balança que nunca sai do equilíbrio."], ["grafico", /cinem[áa]tica|movimento uniforme|velocidade|acelera|MRU|MRUV|gr[áa]fico/i, "Programe um carrinho para refazer gráficos de posição por tempo."],
    ["canhao", /lan[çc]amento|proj[ée]til|obl[íi]quo|queda livre|gravidade/i, "Acerte alvos com ângulo e velocidade, na Terra, na Lua e em Marte."], ["raio", /[óo]ptica|reflex|espelho|luz/i, "Leve o laser aos alvos com espelhos planos."],
    ["alvo", /opera[çc]|express[õo]|n[úu]meros (naturais|inteiros)|potencia|m[úu]ltiplos|fra[çc]/i, "Chegue no número-alvo combinando + − × ÷."], ["equacao", /ordem das opera|express[õo]es num|aritm/i, "Descubra a conta secreta em 6 palpites."],
    ["reta", /fra[çc][õo]es|decima|porcentag|raz[ãa]o e propor|reta num/i, "Estime onde fica cada fração na reta numérica."], ["funcao", /fun[çc][ãa]o|fun[çc][õo]es|par[áa]bola|quadr[áa]tica|afim|trigonom|seno/i, "Ajuste a função para o cometa passar pelas estrelas."],
    ["vetores", /vetor|vetores|vetorial|for[çc]as|din[âa]mica|leis de newton/i, "Some vetores para levar a sonda ao planeta."], ["orbita", /gravita|[óo]rbita|kepler|sat[ée]lite|planeta/i, "Lance a sonda na velocidade certa para cada órbita."],
    ["circuito", /eletri|el[ée]tric|resist|circuito|corrente|ohm/i, "Monte resistores em série e paralelo para a corrente pedida."], ["ondas", /onda|ondulat|som|fourier|harm[ôo]nic/i, "Some ondas simples até reproduzir a onda-alvo."]];
  function arcNaAula(t) {
    var js = ARC_TEMA.filter(function (x) { return x[1].test(t); }).slice(0, 2); if (!js.length) return;
    var h = '<section class="arc-aula"><span class="rot">Arcade</span><h2>Treine jogando</h2><div class="arc-aula-g">' + js.map(function (x) { return '<a class="arc-aula-c" href="' + R + "arcade/#" + x[0] + '"><b>' + ({ balanca: "Balança", grafico: "Gráfico vivo", canhao: "Canhão", raio: "Raio", alvo: "Alvo", equacao: "Conta secreta", reta: "Reta numérica", funcao: "Cometa", vetores: "Vetores", orbita: "Órbita", circuito: "Circuito", ondas: "Ondas" })[x[0]] + "</b><span>" + x[2] + "</span><em>10 fases →</em></a>"; }).join("") + "</div></section>";
    var mat = main.querySelector(".materia"), ref = mat && mat.querySelector(".refs");
    if (ref) ref.insertAdjacentHTML("beforebegin", h); else main.insertAdjacentHTML("beforeend", h);
  }
  function arcade() {
    trilha([["Início", R], ["Jogar"], ["Arcade"]]);
    main.innerHTML = '<div class="sk"><i></i><i></i><i></i></div>';
    var v = ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1] || "", sc = document.createElement("script");
    sc.src = R + "arcade.js?" + v; sc.onload = function () { window.PT_ARCADE(main, R); }; sc.onerror = function () { main.innerHTML = '<p class="vazio">Não deu para abrir o Arcade agora. Recarregue a página.</p>'; };
    document.head.appendChild(sc);
  }
  // 22/12 (V48): Jornada · mapa da galáxia com planetas (áreas) e continentes (disciplinas)
  function jornada() {
    trilha([["Início", R], ["Jogar"], ["Modo História"]]);
    main.innerHTML = '<div class="sk"><i></i><i></i><i></i></div>';
    var v = ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1] || "", sc = document.createElement("script");
    var api = { C: C, feita: feita, ka: ka, aulaUrl: aulaUrl, ls: function () { return LS(); }, exr: function () { return LS().exr || {}; }, banco: banco, mat: katexEm, recarrega: carregaDados, v: v, ano: { de: anoDe, meu: function () { var pf = LS().perfil || {}; return pf.ano && anoOk(pf.ano) ? pf.ano : null; }, salva: anoSalva } };
    sc.src = R + "jornada.js?" + v; sc.onload = function () { window.PT_JORNADA(main, R, api); }; sc.onerror = function () { main.innerHTML = '<p class="vazio">Não entre em pânico: não deu para abrir o Modo História agora. Recarregue a página.</p>'; };
    document.head.appendChild(sc);
  }
  // 08/12: sumário da aula (com a seção atual acesa), barra de leitura e atalhos ← →
  var TOC_OK = false;
  function sumario() {
    var toc = document.getElementById("pt-toc"), mat = main.querySelector(".materia"); if (!toc || !mat) return;
    var L = [];
    mat.querySelectorAll("h2[id]").forEach(function (h) { L.push([h.id, h.textContent]); });
    [[".box.fx", "fx", "Fórmulas-chave"], [".box.ex", "ex", "Exemplos resolvidos"], [".box.er", "er", "Erros comuns"], [".box.exr", "exr", "Exercícios"], [".box.qz", "qz", "Teste rápido"], [".box.cds", "cds", "Flashcards"], ["#referencias", "referencias", "Referências"]].forEach(function (z) {
      var el = mat.querySelector(z[0]); if (!el) return; if (!el.id) el.id = z[1]; L.push([el.id, z[2]]);
    });
    toc.innerHTML = '<span class="rot">Nesta aula</span><ol>' + L.map(function (z) { return '<li><a href="#' + z[0] + '" data-toc="' + z[0] + '">' + esc(z[1]) + "</a></li>"; }).join("") + "</ol>";
    if (!document.getElementById("pt-ler")) document.body.insertAdjacentHTML("afterbegin", '<div class="pt-ler" id="pt-ler"><i></i></div>');
    if (TOC_OK) return; TOC_OK = true;
    var tic = false;
    window.addEventListener("scroll", function () {
      if (tic) return; tic = true;
      requestAnimationFrame(function () {
        tic = false; var m = main.querySelector(".materia"); if (!m) return;
        var r = m.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .35 - r.top) / r.height));
        document.querySelector("#pt-ler i").style.transform = "scaleX(" + p.toFixed(3) + ")";
        var cur = null; document.querySelectorAll("[data-toc]").forEach(function (a) { var el = document.getElementById(a.getAttribute("data-toc")); if (el && el.getBoundingClientRect().top < innerHeight * .3) cur = a; });
        document.querySelectorAll("[data-toc]").forEach(function (a) { a.classList.toggle("on", a === cur); });
      });
    }, { passive: true });
    document.addEventListener("keydown", function (ev) {
      if (AU_L || ev.target.closest("input,textarea,select") || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var a = ev.key === "ArrowLeft" ? document.querySelector(".aula-nav .ant") : ev.key === "ArrowRight" ? document.querySelector(".aula-nav .prx") : null;
      if (a) location.href = a.href;
    });
  }

  function cursos() {
    trilha([["Início", R], ["Cursos"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Cursos</h2><p>Cada curso reúne as disciplinas de uma área, do básico ao fim da graduação. Por enquanto a matrícula é liberada pela equipe: R$ 0, sem cartão.</p></div></div><div class="loja">'
      + ORD.map(function (c) {
        var x = C[c], tem = ST.mat[c], min = x.aulas.reduce(function (s, a) { return s + a[1]; }, 0);
        return '<article class="curso a-' + c + '" id="c-' + c + '">' + capaCurso(c) + '<div class="curso-in"><span class="rot"><i class="dot"></i>' + esc(x.area) + (c === "observacao" && !ASTRO_LIVRE ? " · curso à parte" : "") + "</span><h3>" + esc(x.nome) + "</h3><p>" + esc(x.desc) + "</p>"
          + '<ul class="inclui"><li><b>' + x.modulos.length + "</b>disciplinas</li><li><b>" + x.aulas.length + "</b>conteúdos</li><li><b>" + Math.round(min / 60) + " h</b>de conteúdo</li><li><b>" + x.livros.length + "</b>livros indicados</li></ul>"
          + (function () {  // V45: disciplinas agrupadas por etapa, as primeiras à vista e o resto num "ver todas"
            var g = {}; x.modulos.forEach(function (m, mi) { var e = etapaDe(m); (g[e] = g[e] || []).push([m, mi]); });
            return '<div class="cu-et">' + ETAPAS.filter(function (e) { return g[e]; }).map(function (e) {
              var L = g[e], li = function (q) { var f = discFeitas(c, q[1]), t = q[0].n || 1; return '<li><a href="' + discUrl(c, q[1]) + '"><span>' + esc(q[0].t) + "</span><small>" + esc(q[0].nivel) + "</small>" + (f ? '<i style="--p:' + Math.round(100 * f / t) + '%"></i>' : "") + "</a></li>"; };
              return '<div class="cu-g"><p class="cu-gk">' + esc(ETQ[e].t) + " <b>" + L.length + '</b></p><ol class="curso-discs">' + L.slice(0, 6).map(li).join("") + "</ol>"
                + (L.length > 6 ? '<details class="cu-mais"><summary>Ver as outras ' + (L.length - 6) + '</summary><ol class="curso-discs" start="7">' + L.slice(6).map(li).join("") + "</ol></details>" : "") + "</div>";
            }).join("") + "</div>";
          })()
          + (c === "observacao" && !ASTRO_LIVRE ? '<p class="curso-extra"><b>Curso à parte.</b> Não vem no plano Estudante. Depois de comprado, entra nas suas disciplinas, trilhas e exercícios.</p>' : "")
          + '<div class="preco"><div><b>' + (c === "observacao" ? "R$ 119/ano" : "R$ 0") + "</b><small>" + (c === "observacao" ? "ou R$ 14,90/mês · na fase de convite, a compra de teste sai por R$ 0" : "acesso por convite · cobrança em breve") + "</small></div>"
          + (tem ? '<span class="comprado">✓ Comprado</span><a class="bt lin" href="' + discUrl(c, 0) + '">Abrir o curso</a>' : '<button class="bt" data-comprar="' + c + '">Comprar (teste)</button>') + "</div></div></article>";
      }).join("") + "</div>";
    if (location.hash) setTimeout(function () { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }, 30);
  }
  // 08/12: bibliografia integrada: livros com as aulas que os citam + materiais abertos (links conferidos), com busca
  function bibliografia() {  // 19/12 (V25): só os livros-texto, por área (abas), com as aulas que usam cada um; os links abertos e artigos ficam nas Referências de cada aula
    trilha([["Início", R], ["Bibliografia"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Bibliografia</h2><p>Os livros-texto que sustentam os conteúdos, separados por área. Abra um livro para ver em que conteúdos ele aparece.</p></div></div><div class="sk"><i></i><i></i><i></i></div>';
    fetch(R + "biblio.json?" + ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1]).then(function (r) { return r.json(); }).then(function (BB) {
      var nL = 0, nA = 0; ORD.forEach(function (c) { nL += C[c].livros.length; nA += (BB[c] ? BB[c].abertos.length : 0); });
      var ini = (location.hash.match(/^#b-(\w+)/) || [])[1]; if (ORD.indexOf(ini) < 0) ini = ORD[0];
      var aulasDe = function (c, L) { if (!L || !L.length) return '<span class="bb-u bb-u0">Leitura complementar</span>'; return '<details class="bb-u"><summary>Usado em ' + pl(L.length, "aula") + "</summary><ol>" + L.map(function (n) { var a = C[c].aulas[n - 1]; return a ? '<li><a href="' + aulaUrl(c, n) + '">' + esc(a[0]) + "<small>" + esc(C[c].modulos[modDe(c, n)].t) + "</small></a></li>" : ""; }).join("") + "</ol></details>"; };
      var h = '<div class="bb-bar"><div class="bb-abas" role="tablist">' + ORD.map(function (c) { return '<button role="tab" class="a-' + c + (c === ini ? " on" : "") + '" data-bba="' + c + '"><span>' + esc(C[c].area) + "</span><small>" + C[c].livros.length + "</small></button>"; }).join("") + '</div>'
        + '<label class="busca bb-q"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="bib-q" placeholder="Buscar autor, título ou assunto" autocomplete="off"></label></div>';
      h += ORD.map(function (c) {
        var B_ = BB[c] || { livros: [] };
        var liv = C[c].livros.map(function (l, k) { var L = B_.livros[k] || []; return { l: l, L: L }; }).sort(function (a, b) { return b.L.length - a.L.length; });
        return '<section class="bb-area a-' + c + '" id="b-' + c + '" data-bbs="' + c + '"' + (c === ini ? "" : " hidden") + '><p class="vk">' + esc(C[c].nome) + " · " + pl(liv.length, "livro") + '</p><ul class="bb-l">' + liv.map(function (x, n) { var l = x.l; return '<li class="bib-i bb-i" data-bq="' + esc(norm(l.join(" "))) + '" style="--i:' + n + '">' + cvLivro(c, l, n) + '<div class="bb-t"><b>' + esc(l[0]) + "</b><span>" + esc(l[1]) + " · " + esc(l[2]) + "</span>" + (l[3] ? "<small>" + esc(l[3]) + "</small>" : "") + "</div>" + aulasDe(c, x.L) + "</li>"; }).join("") + "</ul></section>";
      }).join("");
      h += '<p class="bb-nota"><b>E os artigos, dados e materiais abertos?</b> Eles estão dentro de cada conteúdo, no fim da Teoria, em Referências, junto do assunto em que são usados (' + nA + " links ao todo).</p>";
      main.innerHTML = main.innerHTML.replace(/<div class="sk">[\s\S]*$/, "") + h;
      main.addEventListener("click", function (e) { var b = e.target.closest("[data-bba]"); if (!b) return; var c = b.getAttribute("data-bba"); main.querySelectorAll("[data-bba]").forEach(function (x) { x.classList.toggle("on", x === b); }); main.querySelectorAll("[data-bbs]").forEach(function (x) { x.hidden = x.getAttribute("data-bbs") !== c; }); history.replaceState(null, "", "#b-" + c); });
      document.getElementById("bib-q").addEventListener("input", function () { var q = norm(this.value.trim()); main.querySelectorAll("[data-bbs]").forEach(function (sx) { if (q) sx.hidden = false; else sx.hidden = !main.querySelector('[data-bba="' + sx.getAttribute("data-bbs") + '"].on'); }); document.querySelectorAll(".bib-i").forEach(function (li) { li.hidden = q && li.getAttribute("data-bq").indexOf(q) < 0 && norm(li.textContent).indexOf(q) < 0; }); });
      resumo({ k: "Resumo da página", pose: "aponta", t: "São " + nL + " livros-texto nas três áreas.", itens: ["Os mais usados aparecem primeiro em cada área.", "Abra \"Usado em\" para pular direto para o conteúdo.", "Links abertos e artigos ficam nas Referências de cada conteúdo."] });
    }).catch(function () { main.insertAdjacentHTML("beforeend", '<section class="card biblio">' + ORD.map(function (c) { return "<h3>" + esc(C[c].nome) + "</h3>" + livros(c); }).join("") + "</section>"); });
  }
  // 28/12 (V77): Materiais oficiais. Só links para o acervo público (MEC RED, IMPA/OBMEP e Inep), com autor e licença em cada item; nada é copiado para cá.
  var OFI = null, OF_TP = { modulo: "Videoaulas e exercícios", experimento: "Experimento · PDF", video: "Vídeo" },
    OF_L = { "CC BY": "by", "CC BY-SA": "by-sa", "CC BY-NC": "by-nc", "CC BY-NC-SA": "by-nc-sa" },
    OF_AV = { laser: "Usa laser: nunca aponte para os olhos e faça com um adulto.", calor: "Usa calor ou água quente: faça com um adulto.", corrente: "Use só pilhas, nunca a tomada, e faça com um adulto.", sol: "Nunca olhe para o Sol, nem com a luneta." };
  function oficiaisJ() { OFI = OFI || fetch(R + "oficiais.json?" + ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1]).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function (e) { OFI = null; throw e; }); return OFI; }
  function ofAula(k) { var c = k.slice(0, k.lastIndexOf("-")); if (ORD.indexOf(c) < 0) return null; for (var i = 1; i <= C[c].aulas.length; i++) if (ka(c, i) === k) return { c: c, i: i, t: C[c].aulas[i - 1][0], m: anoI(anoDe(c, i)).l, y: anoDe(c, i), o: C[c].modulos[modDe(c, i)].etapa === "escola" ? anoDe(c, i) : 1000 + i }; return null; }
  function ofLic(l) { return '<a class="of-lic" href="https://creativecommons.org/licenses/' + OF_L[l] + '/4.0/deed.pt-br" target="_blank" rel="noopener license">' + esc(l) + "</a>"; }
  function ofBt(u, t, cl) { return '<a class="vpill' + (cl || "") + '" href="' + esc(u) + '" target="_blank" rel="noopener">' + t + ' <span aria-hidden="true">↗</span><span class="of-so"> (abre em outra aba)</span></a>'; }
  function ofCard(o, naAula) {
    var L = naAula ? [] : o.k.map(ofAula).filter(Boolean);
    return '<li class="of-c of-' + o.tp + '" data-oq="' + esc(norm([o.t, o.d, o.au, o.nv || ""].concat(L.map(function (a) { return a.t + " " + a.m; })).join(" "))) + '"><p class="of-tp">' + OF_TP[o.tp] + (o.nv && naAula ? " · " + esc(o.nv) : "") + "</p><h4>" + esc(o.t) + "</h4>" + (o.d ? "<p>" + esc(o.d) + "</p>" : "") + (o.av ? '<p class="of-av">' + OF_AV[o.av] + "</p>" : "")
      + (L.length ? '<div class="of-au"><small>Combina com</small>' + L.map(function (a) { return '<a href="' + aulaUrl(a.c, a.i) + '">' + esc(a.t) + "</a>"; }).join("") + "</div>" : "")
      + '<div class="of-ac">' + ofBt(o.u, o.tp === "modulo" ? "Abrir no portal da OBMEP" : o.tp === "video" ? "Ver no MEC RED" : "Abrir no MEC RED") + (o.v ? ofBt(o.v, "Vídeo", " lin") : "") + '</div><p class="of-cr">' + esc(o.au) + " · " + (o.r ? '<a href="' + esc(o.r) + '" target="_blank" rel="noopener">ficha no MEC RED</a> · ' : "") + ofLic(o.l) + "</p></li>";
  }
  function oficiais() {
    trilha([["Início", R], ["Materiais oficiais"]]);
    main.innerHTML = '<div class="pt-topo"><div><h2>Materiais oficiais</h2><p>Módulos, experimentos e provas de acervos públicos, escolhidos para combinar com os conteúdos da Astra. Tudo gratuito, no site de origem.</p></div></div><div class="sk"><i></i><i></i><i></i></div>';
    oficiaisJ().then(function (J) {
      var ab = ORD.map(function (c) { return { id: c, n: C[c].area, L: J.itens.filter(function (o) { return o.ar === c; }) }; }).concat([{ id: "enem", n: "Enem", L: J.enem }]);
      var ini = (location.hash.match(/^#o-(\w+)/) || [])[1]; if (!ab.some(function (a) { return a.id === ini; })) ini = ab[0].id;
      var h = '<div class="bb-bar of-bar"><div class="bb-abas" role="tablist" style="grid-template-columns:repeat(' + ab.length + ',minmax(0,1fr))">' + ab.map(function (a) { return '<button role="tab" aria-selected="' + (a.id === ini) + '" class="a-' + a.id + (a.id === ini ? " on" : "") + '" data-ofa="' + a.id + '"><span>' + esc(a.n) + "</span><small>" + a.L.length + "</small></button>"; }).join("") + '</div><label class="busca bb-q"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="of-q" placeholder="Buscar assunto ou ano" aria-label="Buscar nos materiais oficiais" autocomplete="off"></label></div>';
      h += ab.map(function (a) {
        var cp;
        if (a.id === "enem") cp = '<p class="of-in">O segundo dia do Enem: Ciências da Natureza e Matemática, com o gabarito oficial do Inep. Faça a prova inteira com o relógio ligado e confira depois.</p><ul class="of-g of-ge">' + a.L.map(function (e) { return '<li class="of-c of-enem" data-oq="enem prova gabarito ' + e.ano + '"><p class="of-tp">Prova oficial · PDF</p><h4>Enem ' + e.ano + '</h4><p>2º dia, caderno 5, aplicação regular.</p><div class="of-ac">' + ofBt(e.p, "Prova") + ofBt(e.g, "Gabarito", " lin") + '</div><p class="of-cr">Inep · <a href="' + e.f + '" target="_blank" rel="noopener">todos os cadernos</a></p></li>'; }).join("") + "</ul>";
        else {
          var G = [], ix = {};
          a.L.forEach(function (o) { var p = o.nv ? { m: o.nv, o: (/M[ée]dio/.test(o.nv) ? 10 : 0) + parseInt(o.nv, 10) } : o.k.map(ofAula).filter(Boolean).sort(function (x, y) { return (x.c !== a.id) - (y.c !== a.id) || x.o - y.o; })[0], t = p ? p.m : "Outros"; if (ix[t] == null) { ix[t] = G.length; G.push([t, [], p ? p.o : 9e3]); } else if (p) G[ix[t]][2] = Math.min(G[ix[t]][2], p.o); G[ix[t]][1].push(o); });
          G.sort(function (x, y) { return x[2] - y[2]; });
          cp = '<p class="of-in">' + (a.id === "matematica" ? "Módulos do IMPA, com videoaulas, apostilas e exercícios resolvidos, organizados por ano escolar." : "Roteiros de experimentos e vídeos do acervo do MEC, organizados por ano escolar.") + "</p>" + G.map(function (g) { return '<section class="of-gr"><h3>' + esc(g[0]) + " <small>" + g[1].length + '</small></h3><ul class="of-g">' + g[1].map(function (o) { return ofCard(o); }).join("") + "</ul></section>"; }).join("");
        }
        return '<section class="of-area a-' + a.id + '" data-ofs="' + a.id + '"' + (a.id === ini ? "" : " hidden") + ">" + cp + "</section>";
      }).join("");
      h += '<p class="vazio" id="of-nada" hidden>Nenhum material com essa palavra. Tente outro assunto.</p><div class="bb-nota of-nota"><b>De onde vem e o que significa.</b> Os materiais são do <a href="https://mecred.mec.gov.br/" target="_blank" rel="noopener">MEC RED</a>, acervo de recursos educacionais do Ministério da Educação, do <a href="https://portaldaobmep.impa.br/" target="_blank" rel="noopener">Portal da OBMEP</a>, do IMPA, e do <a href="https://www.gov.br/inep/pt-br" target="_blank" rel="noopener">Inep</a>. A Astra só indica e abre cada um no site de origem, com o autor e a licença. A Astra não é parceira desses órgãos nem é avaliada ou reconhecida pelo MEC. Links conferidos em ' + J.em.split("-").reverse().join("/") + ".</div>";
      main.innerHTML = main.innerHTML.replace(/<div class="sk">[\s\S]*$/, "") + h;
      var q = document.getElementById("of-q"), atual = ini, ve = function () {
        var t = norm(q.value.trim()), n = 0;
        main.querySelectorAll("[data-ofs]").forEach(function (sx) {
          sx.querySelectorAll(".of-c").forEach(function (li) { li.hidden = !!t && li.getAttribute("data-oq").indexOf(t) < 0; });
          sx.querySelectorAll(".of-gr").forEach(function (g) { g.hidden = !g.querySelector(".of-c:not([hidden])"); });
          var tem = !!sx.querySelector(".of-c:not([hidden])"); sx.hidden = t ? !tem : sx.getAttribute("data-ofs") !== atual; if (tem) n++;
        });
        document.getElementById("of-nada").hidden = n > 0;
      };
      q.addEventListener("input", ve);
      main.querySelector(".of-bar .bb-abas").addEventListener("click", function (e) { var b = e.target.closest("[data-ofa]"); if (!b) return; atual = b.getAttribute("data-ofa"); q.value = ""; main.querySelectorAll("[data-ofa]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); ve(); history.replaceState(null, "", "#o-" + atual); });
    }).catch(function () { var sk = main.querySelector(".sk"); if (sk) sk.outerHTML = '<p class="vazio">Não deu para abrir os materiais agora. Confira a internet e recarregue a página.</p>'; });
  }
  function ofiNaAula() {  // dentro da aula: até 3 materiais que combinam, junto das Referências
    var ref = main.querySelector(".materia .refs"), k = ka(AC, AI); if (!ref) return;
    oficiaisJ().then(function (J) {
      var L = J.itens.filter(function (o) { return o.k.indexOf(k) >= 0; }); if (!L.length || !ref.isConnected) return;
      ref.insertAdjacentHTML("beforebegin", '<section class="of-aula"><span class="rot">Materiais oficiais</span><h2>Para ir além deste conteúdo</h2><ul class="of-g">' + L.slice(0, 3).map(function (o) { return ofCard(o, true); }).join("") + '</ul><a class="refs-b" href="' + R + "oficiais/#o-" + AC + '">Ver todos os materiais oficiais →</a></section>');
    }).catch(function () {});
  }
  function conquistas() {
    trilha([["Início", R], ["Conquistas"]]);
    var med = medalhas();
    main.innerHTML = '<div class="pt-topo"><div><h2>Conquistas</h2><p>Cada conteúdo concluído vale ' + LUZ_AULA + " de luz e acende uma estrela da constelação do curso.</p></div></div>"
      + '<div class="painel"><div class="c6">' + cardNivel() + '</div><div class="c3">' + cardSeq() + '</div><div class="c3">' + cardMissoes() + "</div></div>"
      + '<section class="card"><h3>Medalhas <small>' + med.filter(function (x) { return x.ok; }).length + " de " + med.length + '</small></h3><div class="embs">' + med.map(function (x, i) { return medalha(x, i); }).join("") + "</div></section>"
      + '<section class="card cons-sec"><h3>Constelações <small>uma estrela por disciplina</small></h3><div class="cons2">'
      + ORD.map(function (c) { var n_ = nFeitas(c), t_ = C[c].aulas.length; var dz = C[c].modulos.filter(function (m, mi) { return discFeitas(c, mi) === m.n; }).length; return '<a class="con2 a-' + c + '" href="' + R + "disciplinas/?area=" + c + '">' + constelacao(c) + '<div class="con2-i gls" title="' + esc(C[c].nome) + '"><span class="con2-k">' + "Constelação · " + pl(C[c].modulos.length, "estrela") + '</span><b>' + esc(C[c].area) + '</b><div class="con2-n"><b>' + n_ + "<small>/" + t_ + "</small></b>" + '<span>conteúdos<br>feitas</span></div><span class="vbar"><i style="width:' + Math.max(n_ ? 2 : 0, Math.round(100 * n_ / t_)) + '%"></i></span></div></a>'; }).join("")
      + '</div></section><div class="painel"><div class="c6"><section class="card" id="ranking"><h3>Ranking <small>alunos de teste</small></h3><div id="pt-rank"><p class="vazio">Carregando…</p></div></section></div><div class="c6">'
      + '<section class="card"><h3>Certificados</h3><p class="card-p">' + (function () { var n_ = DISC.filter(function (d) { return discFeitas(d.c, d.mi) === d.m.n; }).length; return n_ ? pl(n_, "disciplina fechada", "disciplinas fechadas") + "." : "Feche uma disciplina para liberar o primeiro."; })() + '</p><a class="bt lin" href="' + R + 'certificado/">Ver certificados</a></section><section class="card"><h3>Objetivo e meta</h3><p class="card-p">' + (LS().perfil && OBJ[LS().perfil.obj] ? esc(OBJ[LS().perfil.obj].t) + " · " + LS().meta + " min por dia" : "Ainda não definido.") + '</p><button class="bt lin" data-ob-abre>Mudar</button></section><section class="card conta"><div class="pt-perfil"><span class="pt-av">' + avatar(eu.photoURL, eu.displayName) + "</span><span>" + esc(eu.displayName || "Aluno") + '</span></div><button class="pt-sair" data-sair>Sair da conta</button><button class="pt-sair" data-apagar>Apagar meus dados de teste</button></section></div></div>';
    ranking();
  }
  function ranking() {
    db.collection("alunos_teste").orderBy("luz", "desc").limit(50).get().then(function (q) {
      var L = [], pos = 0; q.forEach(function (d) { var x = d.data(); L.push({ id: d.id, nome: x.nome, foto: x.foto, luz: x.luz || 0 }); });
      L.forEach(function (x, i) { if (x.id === eu.uid) pos = i + 1; });
      var li = function (x, i) { return '<li class="' + (x.id === eu.uid ? "eu" : "") + '"><span class="pos">' + (i + 1) + '</span><span class="a">' + avatar(x.foto, x.nome) + "</span><span>" + (x.id === eu.uid ? "Você" : esc(x.nome)) + '</span><span class="pts">' + fmt(x.luz) + "</span></li>"; };
      var h = '<div class="rank-top"><b>#' + (pos || "–") + "</b><span>de " + pl(L.length, "aluno") + '</span></div><ul class="rank">' + L.slice(0, 8).map(li).join("");
      if (pos > 8) h += li(L[pos - 1], pos - 1);
      document.getElementById("pt-rank").innerHTML = h + "</ul>";
    }).catch(function (e) { document.getElementById("pt-rank").innerHTML = '<p class="vazio">Ranking indisponível: ' + esc(e.message) + "</p>"; });
  }

  // 08/12 (noite): Questões e Flashcards vêm do banco com TeX cru; o KaTeX (só nessas páginas) desenha a matemática quando o conteúdo muda
  var KTX_OP = { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false, strict: "ignore",
    macros: { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}", "\\cotg": "\\operatorname{cotg}", "\\cossec": "\\operatorname{cossec}", "\\arcsen": "\\operatorname{arcsen}", "\\arctg": "\\operatorname{arctg}" } }, KTX_P = null;
  function katexEm(el) { KTX_P = KTX_P || carrega(R + "katex/katex.min.js").then(function () { return carrega(R + "katex/auto-render.min.js"); }); return KTX_P.then(function () { renderMathInElement(el, KTX_OP); }, function () { KTX_P = null; }); }
  function katexVivo() {
    if (["questoes", "flashcards", "inicio", "glossario", "exercicios"].indexOf(PG) < 0) return;
    var k = R + "katex/";
    carrega(k + "katex.min.js").then(function () { return carrega(k + "auto-render.min.js"); }).then(function () {
      var op = { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false, strict: "ignore",
        macros: { "\\sen": "\\operatorname{sen}", "\\tg": "\\operatorname{tg}", "\\cotg": "\\operatorname{cotg}", "\\cossec": "\\operatorname{cossec}", "\\arcsen": "\\operatorname{arcsen}", "\\arctg": "\\operatorname{arctg}" } };
      var t = 0, vai = function () { clearTimeout(t); t = setTimeout(function () { obs.disconnect(); renderMathInElement(main, op); obs.observe(main, { childList: true, subtree: true }); }, 30); };
      var obs = new MutationObserver(vai); obs.observe(main, { childList: true, subtree: true }); vai();
    });
  }
  katexVivo();

  // ======================= 16/12/2026 · Home nova, aula guiada, desafio da semana, glossário, certificado e navegação no celular =======================
  function pri(t) { var d = DISC.filter(function (x) { return x.m.t === t; })[0]; return d ? [d.c, d.m.ini] : [ORD[0], 1]; }  // 17/12: 1ª aula de uma disciplina pelo título
  var OBJ = {
    fund: { t: "Ensino Fundamental", d: "Do 6º ao 9º ano: as quatro operações, frações, equações, geometria e os primeiros passos na física.", ini: [pri("Números naturais e as quatro operações"), pri("Ciências: primeiros passos na física")], tr: "" },
    vest: { t: "Ensino Médio, vestibular e ENEM", d: "Funções, trigonometria, geometria e toda a física do Ensino Médio, com muita questão comentada.", ini: [pri("Funções"), pri("Cinemática")], tr: "medio" },
    grad: { t: "Graduação em Exatas", d: "Cálculo, Física I a IV e o ciclo básico de engenharia.", ini: [pri("Cálculo I"), pri("Mecânica · Física I")], tr: "engenharia" },
    astro: { t: "Astronomia por paixão", d: "Céu, órbitas, estrelas e cosmologia, com a matemática que precisar.", ini: [["observacao", 1], ["observacao", 9]], tr: "" }
  };
  function semana() { var d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 3) / 7); }
  function minHoje(o) { var h = dia(), m = 0; for (var k in ST.prog.aulas) if (ST.prog.aulas[k] === h) { var p = k.split("-"), ii = ki(k); if (C[p[0]] && C[p[0]].aulas[ii - 1]) m += C[p[0]].aulas[ii - 1][1]; } return m + o.dia.q * 2 + Math.round(o.dia.cards / 2); }
  function anel(pct, centro, sub) {
    var r = 52, L = 2 * Math.PI * r;
    return '<div class="anel"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="' + r + '" class="anel-f"/><circle cx="60" cy="60" r="' + r + '" class="anel-v" stroke-dasharray="' + L.toFixed(1) + '" stroke-dashoffset="' + (L * (1 - Math.min(1, pct))).toFixed(1) + '"/></svg><div><b>' + centro + "</b><small>" + sub + "</small></div></div>";
  }
  function emAndamento() { return DISC.filter(function (d) { var f = discFeitas(d.c, d.mi); return f > 0 && f < d.m.n; }); }

  // ---------- boas-vindas: objetivo e meta diária (uma vez; dá para refazer em Conquistas)
  function onboarding(forca) {  // 28/12 (V79): só o ano e o tempo por dia; o objetivo sai do ano
    var o = LS(); if ((o.perfil && !forca) || document.querySelector(".pt-modal")) return;
    var y = (o.perfil || {}).ano || "", mt = o.perfil ? o.meta : 30, m = document.createElement("div"); m.className = "pt-modal pt ob-min";
    m.innerHTML = '<div class="ob-c" role="dialog" aria-modal="true" aria-labelledby="ob-t"><h2 id="ob-t">Em que ano você está?</h2>' + anoRegua(y, "home") + '<div class="ob-t"><span>Tempo por dia</span><div>' + [20, 30, 45, 60, 90].map(function (n) { return '<button type="button" data-obm="' + n + '"' + (n === mt ? ' class="on"' : "") + ">" + n + "</button>"; }).join("") + "<i>min</i></div></div>"
      + '<button type="button" class="ob-ok" data-ob-ok' + (y ? "" : " disabled") + '>Começar</button><button type="button" class="ob-n" data-ob-pula>' + (forca ? "Cancelar" : "Agora não") + "</button></div>";
    document.body.appendChild(m); setTimeout(function () { m.classList.add("on"); var b = m.querySelector(".ano-b.on") || m.querySelector(".ano-b"); if (b) b.focus({ preventScroll: true }); }, 20);
  }
  function fechaModal() { var m = document.querySelector(".pt-modal"); if (!m) return; m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); }

  // ---------- Início (16/12): continuar + meta do dia no topo; revisão, desafio e missões; ritmo; o que está em andamento; explorar
  function inicio() {
    trilha([["Início", R], ["Resumo"]]);
    var o = LS(), hr = new Date().getHours(), oi = hr < 5 ? "Boa madrugada" : hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite";
    var dataTxt = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }), seg = proxima(), pf = o.perfil;
    var tot = ORD.reduce(function (s_, c) { return s_ + C[c].aulas.length; }, 0), fe = total(), mz = seg ? C[seg.c].modulos[seg.a[2]] : null, fd = seg ? discFeitas(seg.c, seg.a[2]) : 0;
    var feito = minHoje(o), meta = o.meta || 30, n = noites(), l = luz(), mg = mag(l);
    var sem = ""; for (var i = 6; i >= 0; i--) { var d = antes(i), f = ST.prog.dias.indexOf(dia(d)) >= 0; sem += '<span class="' + (f ? "on" : "") + (i === 0 ? " hj" : "") + '"><i></i>' + "DSTQQSS"[d.getDay()] + "</span>"; }
    var falta = Math.max(0, meta - feito);
    var h = portas() + '<section class="hero2">'
      + '<div class="h2-topo"><span class="rot">' + esc(dataTxt.charAt(0).toUpperCase() + dataTxt.slice(1)) + '</span><span class="rot">' + (pf && OBJ[pf.obj] ? esc(OBJ[pf.obj].t) : "Astra Academy") + '</span></div>'
      + '<div class="h2-a"><h2>' + oi + ", " + esc((eu.displayName || "aluno").split(" ")[0]) + ".</h2>"
      + '<p class="h2-sub">' + (feito >= meta ? "Meta de hoje cumprida. O que vier agora é bônus." : feito ? "Faltam " + dur(falta) + " para fechar a meta de hoje." : n ? "Você está há " + pl(n, "noite") + " sem falhar. Bora manter?" : "Um conteúdo por dia já acende a sua primeira constelação.") + "</p>"
      + (seg ? '<a class="hero-prox a-' + seg.c + '" href="' + aulaUrl(seg.c, seg.i) + '"><span class="rot"><i class="dot"></i>' + (fe ? "Continue de onde parou" : "Comece por aqui") + " · " + esc(mz.t) + "</span><b>" + esc(seg.a[0]) + "</b><small>Conteúdo " + (seg.i - mz.ini + 1) + " de " + mz.n + " · " + seg.a[1] + ' min</small><div class="xp"><i style="width:' + Math.round(100 * fd / mz.n) + '%"></i></div><span class="hero-bt">' + (fe ? "Continuar" : "Começar") + " →</span></a>"
        : '<p class="hero-fim">Você concluiu todos os conteúdos. Que tal um simulado?</p>')
      + "</div>"
      + '<div class="h2-b"><i class="h2-x" aria-hidden="true"></i>' + anel(feito / meta, dur(feito), "de " + dur(meta) + " hoje")
      + '<div class="h2-sem" title="Últimos 7 dias">' + sem + '</div><div class="h2-n"><div><b>' + n + "</b><small>" + (n === 1 ? "noite seguida" : "noites seguidas") + '</small></div><div><b>' + fmt(l) + '</b><small>de luz</small></div><div><b>' + magTxt(mg) + '</b><small>magnitude</small></div><div><b>' + fe + "<em>/" + tot + '</em></b><small>conteúdos</small></div></div>'
      + '<button class="h2-meta" data-ob-abre>' + "Ano e tempo por dia" + "</button></div></section>";
    // faixa de três cartões: revisão, desafio, missões
    var T_ = '<section class="bloco sec-h"><div class="bloco-cab"><h3>Para hoje</h3><a href="' + R + 'plano/">Plano de estudos →</a></div><div class="trio"><section class="card rev-c" id="rev-c"><h3>Revisão de hoje</h3><div class="sk"><i></i></div></section>'
      + '<section class="card dz" id="dz"><h3>Desafio da semana <small>+20 de luz</small></h3><div class="sk"><i></i><i></i></div></section>'
      + '<section class="card"><h3>Missões de hoje</h3><div id="mis"></div></section></div></section>';
    var P_ = '<section class="bloco sec-h"><div class="bloco-cab"><h3>Seu ritmo</h3><a href="' + R + 'desempenho/">Meu desempenho →</a></div><div class="painel"><div class="c8"><section class="card ritmo"><div class="ritmo-cab"><h3>Ritmo de hoje</h3><span id="rit-meta"></span></div><div id="rit"><div class="sk"><i></i><i></i><i></i></div></div></section></div>'
      + '<div class="c4"><section class="card posicao"><h3>Sua posição <small><a href="' + R + 'ranking/">Ranking ↗</a></small></h3><div id="pos"><div class="sk"><i></i></div></div><div class="mis-t">Medalhas</div><div class="embs mini">' + medalhas().map(function (x, i) { return medalha(x, i, true); }).join("") + '</div><a class="lk" href="' + R + 'conquistas/">Ver conquistas →</a></section></div></div></section>';
    var and = emAndamento();
    if (and.length) h += '<section class="bloco"><div class="bloco-cab"><h3>Em andamento</h3><a href="' + R + 'disciplinas/">Todas as disciplinas →</a></div><div class="discs">' + and.slice(0, 3).map(cardDisc).join("") + "</div></section>";
    else if (pf && OBJ[pf.obj]) h += '<section class="bloco"><div class="bloco-cab"><h3>Sugestões para ' + esc(OBJ[pf.obj].t.toLowerCase()) + '</h3><a href="' + R + 'trilhas/">Ver trilhas →</a></div><div class="discs">' + OBJ[pf.obj].ini.map(function (x) { var mi = C[x[0]].aulas[x[1] - 1][2]; return cardDisc({ c: x[0], mi: mi, m: C[x[0]].modulos[mi] }); }).join("") + "</div></section>";
    var exp = '<a class="mh-ban" href="' + R + 'jornada/"><img class="mh-bg" src="' + R + 'personagens/jornada/galaxia.webp" alt="" loading="lazy" decoding="async"><span class="mh-tx"><small>Modo História · Capítulo 1</small><b>O Arredondamento Universal</b><em>Seis planetas, seis cristais. Cada fase se vence com aulas lidas e exercícios feitos.</em></span><span class="mh-pl">' + ["abaco", "inercia", "parabola", "limes", "quanta", "horizonte"].map(function (i) { return '<img src="' + R + "personagens/jornada/pl-" + i + '.webp" alt="" loading="lazy" decoding="async">'; }).join("") + '</span><span class="mh-bt">Jogar <svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg></span></a><section class="bloco onde"><div class="bloco-cab"><h3>Para consultar e experimentar</h3></div><div class="explora">'
      + '<a class="ex-t" href="' + R + 'laboratorio/"><span class="rot">Laboratório</span><b>' + SIMS_EN.length + ' simuladores</b><small>derivada, campo elétrico, órbitas, corpo negro…</small></a>'
      + '<a class="ex-t" href="' + R + 'glossario/"><span class="rot">Consulta rápida</span><b>Fórmulas e conceitos</b><small>todos os cards num só lugar, com busca</small></a></div></section>';
    h += T_ + P_ + exp;  // V68: ordem da home = continuar, em andamento, para hoje, seu ritmo, explorar
    main.innerHTML = h;
    banco().then(function (b) {
      var u = ultimaFeita(), devidos = cardsDevidos(o, b), L = [], feitoMin = 0, hj = dia();
      for (var k in ST.prog.aulas) if (ST.prog.aulas[k] === hj) { var p = k.split("-"), ii = ki(k); if (!ii) continue; feitoMin += C[p[0]].aulas[ii - 1][1]; L.push({ grp: 0, tp: "aula", t: aulaNome(k), s: "Conteúdo concluído · " + C[p[0]].aulas[ii - 1][1] + " min", u: aulaUrl(p[0], ii), pr: 1, ok: 1 }); }
      if (seg) L.push({ grp: 0, tp: "aula", t: seg.a[0], s: C[seg.c].modulos[seg.a[2]].t + " · " + seg.a[1] + " min", u: aulaUrl(seg.c, seg.i), pr: 0 });
      var qk = u || (seg ? ka(seg.c, seg.i) : null), nq = qk && b[qk] ? b[qk].q.length : 0;
      if (nq) L.push({ grp: 0, tp: "q", t: "Questões · " + aulaNome(qk), s: nq + " questões · " + nq * 2 + " min", u: R + "questoes/?aula=" + qk, pr: o.dia.q / nq, ok: o.dia.q >= nq });
      if (devidos.length) L.push({ grp: 0, tp: "cards", t: "Revisão de flashcards", s: devidos.length + " cards · " + Math.max(1, Math.round(devidos.length / 2)) + " min", u: R + "flashcards/", pr: o.dia.cards / devidos.length, ok: o.dia.cards >= devidos.length && devidos.length > 0 });
      var prox2 = seg && C[seg.c].aulas[seg.i] ? { c: seg.c, i: seg.i + 1, a: C[seg.c].aulas[seg.i] } : null;
      if (prox2) L.push({ grp: 1, tp: "aula", t: prox2.a[0], s: "Próximo conteúdo · " + prox2.a[1] + " min", u: aulaUrl(prox2.c, prox2.i), pr: 0 });
      L.push({ grp: 1, tp: "sim", t: "Simulado rápido", s: "10 questões dos conteúdos que você já estudou · 20 min", u: R + "questoes/", pr: 0 });
      var plan = L.filter(function (x) { return x.grp === 0; }).reduce(function (s, x) { return s + (parseInt(x.s.split("·").pop(), 10) || 0); }, 0);
      var fm = feitoMin + o.dia.q * 2 + Math.round(o.dia.cards / 2), mt = Math.max(meta, plan), pct = Math.min(100, Math.round(100 * fm / mt));
      document.getElementById("rit-meta").textContent = dur(mt) + " planejados";
      document.getElementById("rit").innerHTML = '<div class="dia"><div class="dia-t"><b>Progresso do dia</b><b>' + pct + '%</b></div><div class="xp"><i style="width:' + pct + '%"></i></div><div class="dia-t"><small>' + dur(fm) + " completados</small><small>" + dur(Math.max(0, mt - fm)) + " restantes</small></div></div>"
        + '<div class="grupo">Obrigatório</div>' + L.filter(function (x) { return !x.grp; }).map(linhaPlano).join("")
        + '<div class="grupo">Extra <small>· se sobrar tempo</small></div>' + L.filter(function (x) { return x.grp; }).map(linhaPlano).join("");
      var vistos = Object.keys(o.cards).length;
      document.getElementById("rev-c").innerHTML = '<h3>Revisão de hoje</h3><div class="rev-n"><b>' + devidos.length + "</b><span>" + (devidos.length === 1 ? "card para revisar" : "cards para revisar") + "</span></div>"
        + "<p class=\"card-p\">" + (devidos.length ? "Revisar no dia certo é o que faz a matéria ficar. Leva uns " + Math.max(1, Math.round(devidos.length / 2)) + " min." : vistos ? "Nada vencido hoje. Seu baralho tem " + vistos + " cards." : "Cada conteúdo concluído libera cards para revisar nos dias certos (1, 3, 7, 15 e 30 dias).") + "</p>"
        + (devidos.length ? '<a class="bt" href="' + R + 'flashcards/?hoje=1">Revisar agora</a>' : '<a class="bt lin" href="' + R + 'flashcards/">Abrir flashcards</a>');
      desafio(b);
    }).catch(function (e) { document.getElementById("rit").innerHTML = '<p class="vazio">Não deu para montar o dia: ' + esc(e.message) + "</p>"; });
    var hn = hojeN(), mis = [["Conclua 1 conteúdo hoje", hn, 1, 40], ["Responda 4 questões", o.dia.q, 4, 20], ["Revise 10 flashcards", o.dia.cards, 10, 10], ["Estude 3 noites seguidas", n, 3, 40]];
    document.getElementById("mis").innerHTML = mis.map(function (x) { var v = Math.min(x[1], x[2]); return '<div class="mis"><span>' + x[0] + '<small>' + v + " de " + x[2] + '</small></span><div class="p"><i style="width:' + Math.round(100 * v / x[2]) + '%"></i></div><em class="' + (v >= x[2] ? "ok" : "") + '">' + (v >= x[2] ? "✓" : "+" + x[3]) + "</em></div>"; }).join("");
    db.collection("alunos_teste").orderBy("luz", "desc").limit(200).get().then(function (q) {
      var tt = 0, pos = 0; q.forEach(function (d) { tt++; if (d.id === eu.uid) pos = tt; });
      document.getElementById("pos").innerHTML = '<div class="pos-n"><b>#' + (pos || "–") + "</b><span>" + (pos ? "Top " + Math.max(1, Math.round(100 * pos / tt)) + "% da turma" : "Conclua um conteúdo para entrar") + "</span><small>" + fmt(luz()) + " de luz</small></div>";
    }).catch(function () { document.getElementById("pos").innerHTML = '<p class="vazio">Ranking indisponível.</p>'; });
    if (!o.perfil && !o.pulouOb) (function espera() { setTimeout(function () { if (document.querySelector(".v-modo")) return espera(); onboarding(); }, 600); })();  // 17/12: depois do popup de layout
  }

  // ---------- desafio da semana: a mesma questão para a turma inteira, sorteada pela semana; vale +20 de luz uma vez
  function desafio(b) {
    var el = document.getElementById("dz"); if (!el) return;
    var ks = Object.keys(b).filter(function (k) { return b[k].q.length; }).sort(), w = semana(), x = (w * 2654435761 >>> 0) % ks.length, k = ks[x], qi = w % b[k].q.length, q = b[k].q[qi], o = LS(), r = o.desafio && o.desafio.w === w ? o.desafio : null;
    window.PT_DZ = { q: q, k: k, w: w };
    el.innerHTML = '<h3>Desafio da semana <small>+20 de luz</small></h3><small class="dz-de">' + esc(aulaNome(k)) + '</small><p class="dz-q">' + q.q + '</p><div class="alts dz-alts">'
      + q.alts.map(function (a, j) { var cl = r ? (j === q.c ? " certa" : j === r.j ? " errada" : "") : ""; return '<button class="alt' + cl + '" data-dz="' + j + '"' + (r ? " disabled" : "") + "><b>" + "ABCDE"[j] + "</b><span>" + a + "</span></button>"; }).join("") + '</div><div class="dz-com">'
      + (r ? '<div class="com ' + (r.j === q.c ? "ok" : "no") + '"><b>' + (r.j === q.c ? "Certa! +20 de luz." : "A correta é " + "ABCDE"[q.c] + ".") + "</b><p>" + q.com + '</p><small>Novo desafio na segunda-feira.</small></div>' : "") + "</div>";
  }
  function respondeDesafio(j) {
    var D = window.PT_DZ, o = LS(); if (!D || (o.desafio && o.desafio.w === D.w)) return;
    o.desafio = { w: D.w, j: j }; o.dia.q++; if (j === D.q.c) o.dia.ok++; var r = o.resp[D.k] || [0, 0]; r[0]++; if (j === D.q.c) r[1]++; o.resp[D.k] = r; salvaLS(o);
    if (j === D.q.c) ganhaLuz(20).then(function () { toast("Desafio certo · +20 de luz"); }).catch(function () {});
    banco().then(desafio);
  }

  // ---------- aula guiada: progresso da aula, exercícios com autoavaliação, nota do teste, anotações, barra fixa e celebração
  function aulaK() { return ka(AC, AI); }
  function progressoAula() {
    var mat = main.querySelector(".materia"), o = LS(), k = aulaK(), st = (o.aula || {})[k] || {}, el = document.getElementById("pt-pa"); if (!el || !mat) return;
    var nex = mat.querySelectorAll(".exq").length, nq = (window.PT_D && window.PT_D.q.length) || 0, ex = Object.keys(st.ex || {}).length, qz = Object.keys(st.qz || {}).length, ok = feita(AC, AI), lido = Math.round(100 * (st.lido || 0));
    var itens = [["Leitura", lido >= 90, lido + "%"], nex ? ["Exercícios", ex >= nex, ex + " de " + nex] : null, nq ? ["Teste rápido", qz >= nq, qz + " de " + nq] : null, ["Aula concluída", ok, ok ? "+" + LUZ_AULA + " ✦" : ""]].filter(Boolean);
    el.innerHTML = '<span class="rot">Seu progresso nesta aula</span><ol class="pa">' + itens.map(function (x) { return '<li class="' + (x[1] ? "feito" : "") + '"><span class="pa-c"></span><b>' + x[0] + "</b><small>" + x[2] + "</small></li>"; }).join("") + "</ol>";
    var bt = document.querySelector(".pt-fixa [data-concluir]"), pronto = lido >= 80 && (!nq || qz >= nq);
    if (bt) bt.classList.toggle("pulsa", pronto && !ok);
  }
  function salvaAula(fn) { var o = LS(); o.aula = o.aula || {}; var k = aulaK(), st = o.aula[k] = o.aula[k] || {}; fn(st); salvaLS(o); progressoAula(); if (AU_L) document.querySelectorAll("#au-passos button").forEach(function (b) { b.classList.toggle("ok", auFeito(AU_L[+b.getAttribute("data-passo")][0])); }); auProg(); if (CENA) setTimeout(function () { cenaPe(); cenaHud(); }, 40); }
  function aulaExtras() {
    var mat = main.querySelector(".materia"); if (!mat) return;
    var o = LS(), st = ((o.aula || {})[aulaK()]) || {};
    // tempo de leitura e o que tem na aula
    var pal = (mat.textContent || "").split(/\s+/).length, nex = mat.querySelectorAll(".exq").length, nexm = mat.querySelectorAll(".box.ex").length, nq = (window.PT_D && window.PT_D.q.length) || 0;
    var cab = main.querySelector(".aula-cab");
    if (cab) cab.insertAdjacentHTML("beforeend", '<ul class="aula-tem"><li>' + Math.max(5, Math.round(pal / 180)) + " min de leitura</li>" + (nexm ? "<li>" + pl(nexm, "exemplo resolvido", "exemplos resolvidos") + "</li>" : "") + (nex ? "<li>" + pl(nex, "exercício") + "</li>" : "") + (nq ? "<li>teste com " + pl(nq, "questão", "questões") + "</li>" : "") + (main.querySelector(".sm,.lab-ph") || document.querySelector("#laboratorio") ? "<li>simulador</li>" : "") + (main.querySelector(".video") ? "" : '<li class="aula-tem-v" title="Enquanto ela não chega, o conteúdo completo está aqui: texto, exemplos, exercícios e teste.">videoaula em gravação</li>') + "</ul>");
    // exercícios: depois de ver a resposta, o aluno diz se acertou
    // 19/12 (V25): campo de resposta com correção automática (o gabarito vem no data-gab de cada exercício)
    mat.querySelectorAll(".exq").forEach(function (q, i) { if (q.getAttribute("data-exi") == null) q.setAttribute("data-exi", i); });
    // 23/12 (V58): os exercícios vêm do fácil ao difícil; um divisor marca cada degrau
    (function () { var ant = "", N = { f: ["Nível 1 de 3 · Fácil", "Um passo: aplicação direta do que você acabou de ler."], m: ["Nível 2 de 3 · Médio", "Dois ou três passos, juntando as ideias da aula."], d: ["Nível 3 de 3 · Difícil", "Vários passos e interpretação. Deixe para quando os anteriores saírem bem."] };
      mat.querySelectorAll(".box.exr .exq[data-nv]").forEach(function (q) { var v = q.getAttribute("data-nv"); if (v !== ant && N[v]) q.insertAdjacentHTML("beforebegin", '<div class="exr-deg nv-' + v + '"><b>' + N[v][0] + "</b><span>" + N[v][1] + "</span></div>"); ant = v; }); })();
    exMonta(mat, function (q) { var r = (st.ex || {})[+q.getAttribute("data-exi")]; return r == null ? null : { s: r }; });
    mat.addEventListener("pt:ex", function (e) { var i = e.target.getAttribute("data-exi"); if (i != null) salvaAula(function (s_) { s_.ex = s_.ex || {}; s_.ex[i] = e.detail.s; }); });
    // teste rápido: recupera respostas já dadas e mostra a nota
    if (st.qz && window.PT_D) Object.keys(st.qz).forEach(function (qi) { marcaQuiz(+qi, st.qz[qi], true); });
    notaQuiz();
    // anotações pessoais (ficam neste navegador)
    var lado_ = document.getElementById("pt-lado");
    if (lado_) lado_.insertAdjacentHTML("afterbegin", '<div class="pt-pa" id="pt-pa"></div>');
    if (lado_) { var toc = document.getElementById("pt-toc"); (toc || lado_).insertAdjacentHTML(toc ? "afterend" : "beforeend", '<div class="notas"><span class="rot">Minhas anotações</span><textarea id="pt-nota" rows="5" placeholder="Escreva aqui o que quer lembrar desta aula. Fica salvo neste navegador.">' + esc(st.nota || "") + '</textarea><small id="pt-nota-s"></small></div>'); }
    // barra fixa: anterior · concluir · próxima
    var x = C[AC], ok = feita(AC, AI);
    document.body.insertAdjacentHTML("beforeend", '<div class="pt-fixa pt" id="pt-fixa"><div class="w"><div class="pt-fixa-in">'
      + (AI > 1 ? '<a class="fx-n" href="' + aulaUrl(AC, AI - 1) + '" title="' + esc(x.aulas[AI - 2][0]) + '">← <span>Anterior</span></a>' : "<span></span>")
      + '<span class="fx-c"><button class="fx-foco" data-foco title="Pomodoro: 25 min de estudo sem distração"></button>' + (ok ? '<span class="bt feito">✓ Concluída</span>' : '<button class="bt" data-concluir>Concluir<span class="fx-lg"> aula</span> · +' + LUZ_AULA + "</button>") + "</span>"
      + (AI < x.aulas.length ? '<a class="fx-n prx" href="' + aulaUrl(AC, AI + 1) + '" title="' + esc(x.aulas[AI][0]) + '"><span>Próxima</span> →</a>' : "<span></span>") + "</div></div></div>");
    foco();
    var ult = 0;
    window.addEventListener("scroll", function () {
      var m = main.querySelector(".materia"); if (!m) return;
      var r = m.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / r.height));
      document.getElementById("pt-fixa").classList.toggle("on", r.top < 0);
      if (p > .97) p = 1;
      var pt_ = AU_L && document.querySelector("#au-passos button.on"); if (pt_ && AU_L[+pt_.getAttribute("data-passo")][0] !== "teoria") return;
      if (p > (st.lido || 0) + .02) { st.lido = p; clearTimeout(ult); ult = setTimeout(function () { salvaAula(function (s) { s.lido = Math.max(s.lido || 0, st.lido); }); }, 400); }
    }, { passive: true });
    progressoAula();
  }
  function marcaQuiz(qi, j, silencio) {
    var bl = document.querySelector('.qz-i[data-qi="' + qi + '"]'), q = window.PT_D && window.PT_D.q[qi]; if (!bl || !q || bl.classList.contains("r")) return;
    bl.classList.add("r"); bl.querySelectorAll(".alt").forEach(function (b, k) { b.disabled = true; if (k === q.c) b.classList.add("certa"); else if (k === j) b.classList.add("errada"); });
    bl.querySelector(".qz-com").innerHTML = '<div class="com ' + (j === q.c ? "ok" : "no") + '"><b>' + (j === q.c ? "Certa!" : "A correta é " + "ABCDE"[q.c] + ".") + "</b><p>" + q.com + "</p></div>";
    if (silencio) return;
    var o = LS(); o.dia.q++; if (j === q.c) o.dia.ok++; var r = o.resp[aulaK()] || [0, 0]; r[0]++; if (j === q.c) r[1]++; o.resp[aulaK()] = r; salvaLS(o);
    salvaAula(function (s) { s.qz = s.qz || {}; s.qz[qi] = j; }); notaQuiz();
  }
  function notaQuiz() {
    var D = window.PT_D, box = document.querySelector(".box.qz"); if (!D || !box) return;
    var st = ((LS().aula || {})[aulaK()] || {}).qz || {}, n = Object.keys(st).length, ok = Object.keys(st).filter(function (k) { return st[k] === D.q[k].c; }).length, el = box.querySelector(".qz-nota");
    if (!el) { box.insertAdjacentHTML("beforeend", '<div class="qz-nota" hidden></div>'); el = box.querySelector(".qz-nota"); }
    if (n < D.q.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = "<b>" + ok + " de " + D.q.length + "</b><span>" + (ok === D.q.length ? "Gabaritou. Pode concluir o conteúdo com tranquilidade." : ok >= D.q.length / 2 ? "Bom. Releia os comentários das que errou antes de seguir." : "Vale reler o conteúdo: os comentários mostram onde está o pulo do gato.") + '</span><button class="bt lin" data-qz-refaz>Refazer o teste</button>';
  }
  function celebra(c, i) {
    var x = C[c], a = x.aulas[i - 1], m = x.modulos[a[2]], f = discFeitas(c, a[2]), prox = x.aulas[i] ? { i: i + 1, t: x.aulas[i][0] } : null, fim = f === m.n;
    var md = document.createElement("div"); md.className = "pt-modal pt";
    var pxC = CENA && cenaProx(); if (CENA && campEst(CENA).ok) return;  // fase vencida tem a própria comemoração
    md.innerHTML = '<div class="pt-mcx cel a-' + c + '" role="dialog" aria-modal="true"><div class="cel-ceu">' + constDisc(c, a[2]) + '</div><span class="rot">Aula concluída · +' + LUZ_AULA + ' de luz</span><h2>' + (fim ? "Disciplina <em>fechada</em>." : "Mais uma estrela <em>acesa</em>.") + "</h2>"
      + "<p>" + esc(m.t) + ": " + f + " de " + m.n + " conteúdos. " + (noites() > 1 ? "Você está há " + pl(noites(), "noite") + " seguidas estudando." : "Volte amanhã para começar uma sequência.") + "</p>"
      + '<div class="pt-acoes">' + (CENA ? (cenaPede(i).length ? '<button class="bt" data-fecha>Fazer os exercícios que faltam</button>' : pxC ? '<a class="bt" href="' + pxC.h + '">Continuar a fase →</a>' : "") + '<a class="bt lin" href="' + esc(CENA.url) + '">Voltar ao mapa</a></div></div>' : (fim ? '<a class="bt" href="' + R + "certificado/?d=" + m.slug + '">Ver o certificado</a>' : prox ? '<a class="bt" href="' + aulaUrl(c, prox.i) + '">Próxima aula →</a>' : "")
      + '<a class="bt lin" href="' + R + "questoes/?aula=" + ka(c, i) + '">Fazer questões</a><button class="bt lin" data-fecha>Ficar aqui</button></div></div>');
    document.body.appendChild(md); setTimeout(function () { md.classList.add("on"); }, 20);
  }

  // ---------- Fórmulas e conceitos (glossário montado com os flashcards das aulas)
  function glossario() {
    trilha([["Início", R], ["Consulta"], ["Fórmulas e conceitos"]]);
    main.innerHTML = '<p class="vazio">Carregando…</p>';
    banco().then(function (b) {
      var L = [];
      ORD.forEach(function (c) { C[c].aulas.forEach(function (a, i) { var k = ka(c, i + 1); if (b[k]) b[k].cards.forEach(function (cd) { L.push({ c: c, k: k, mi: a[2], f: cd.f, v: cd.v, q: norm(cd.f + " " + cd.v.replace(/\\[a-z]+/g, " ") + " " + a[0]) }); }); }); });
      var h = '<div class="pt-topo"><div><h2>Fórmulas e conceitos</h2><p>' + L.length + " definições e fórmulas dos conteúdos, para consultar rápido na hora do exercício. Cada uma leva ao conteúdo de onde veio.</p></div></div>"
        + '<div class="gl-bar"><label class="busca"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="gl-q" placeholder="Ex.: derivada, Kepler, entropia, Gauss…" autocomplete="off"></label>'
        + '<div class="filtros"><button class="on" data-gl="">Todas</button>' + ORD.map(function (c) { return '<button class="a-' + c + '" data-gl="' + c + '"><i class="dot"></i>' + esc(C[c].area) + "</button>"; }).join("") + '</div></div><div id="gl-l"></div>';
      main.innerHTML = h;
      var fc = "", ini = QS.get("q") || "";
      function lista() {
        var q = norm(document.getElementById("gl-q").value.trim()), R_ = L.filter(function (x) { return (!fc || x.c === fc) && (!q || x.q.indexOf(q) >= 0); }), grp = {}, ordem = [];
        R_.forEach(function (x) { var g = x.c + ":" + x.mi; if (!grp[g]) { grp[g] = []; ordem.push(g); } grp[g].push(x); });
        document.getElementById("gl-l").innerHTML = (R_.length ? '<p class="gl-n">' + pl(R_.length, "resultado") + "</p>" : '<p class="vazio">Nada encontrado. Tente outra palavra.</p>')
          + ordem.slice(0, 40).map(function (g) { var p = g.split(":"), m = C[p[0]].modulos[+p[1]]; return '<section class="gl-g a-' + p[0] + '"><h3><i class="dot"></i>' + esc(m.t) + "<small>" + pl(grp[g].length, "item", "itens") + '</small></h3><dl>'
            + grp[g].slice(0, q ? 60 : 12).map(function (x) { var pp = x.k.split("-"); return '<div class="gl-i"><dt>' + x.f + "</dt><dd>" + x.v + '<a href="' + aulaUrl(pp[0], ki(x.k)) + '">' + esc(aulaNome(x.k)) + " →</a></dd></div>"; }).join("")
            + (!q && grp[g].length > 12 ? '<p class="gl-mais">+' + (grp[g].length - 12) + ' nesta disciplina · use a busca</p>' : "") + "</dl></section>"; }).join("");
      }
      document.getElementById("gl-q").value = ini;
      main.addEventListener("input", function (e) { if (e.target.id === "gl-q") lista(); });
      main.querySelector(".filtros").addEventListener("click", function (e) { var bb = e.target.closest("[data-gl]"); if (!bb) return; fc = bb.getAttribute("data-gl"); this.querySelectorAll("button").forEach(function (z) { z.classList.toggle("on", z === bb); }); lista(); });
      lista();
    }).catch(erro);
  }

  // ---------- modo foco (pomodoro de 25 min, vale entre aulas: fica no localStorage)
  var FOCO_T = 0;
  function foco(alterna) {
    var b = document.querySelector("[data-foco]"); if (!b) return;
    var fim = +(localStorage.getItem("pt_foco") || 0);
    if (alterna) { if (fim > Date.now()) { fim = 0; } else fim = Date.now() + 25 * 60000; localStorage.setItem("pt_foco", fim); }
    clearInterval(FOCO_T);
    function tic() {
      var r = fim - Date.now();
      if (r <= 0) {
        b.classList.remove("on"); b.innerHTML = "<i>◷</i> Foco 25 min"; document.body.classList.remove("pt-focado");
        if (fim) { localStorage.removeItem("pt_foco"); clearInterval(FOCO_T); fim = 0; toast("Pomodoro feito. Levanta, bebe água: 5 min de pausa."); document.title = document.title.replace(/^\(\d+:\d+\) /, ""); }
        return;
      }
      var mm = Math.floor(r / 60000), ss = Math.floor(r % 60000 / 1000), t = mm + ":" + (ss < 10 ? "0" : "") + ss;
      b.classList.add("on"); b.innerHTML = "<i>◷</i> " + t + " · sair"; document.body.classList.add("pt-focado");
      document.title = "(" + t + ") " + document.title.replace(/^\(\d+:\d+\) /, "");
    }
    tic(); if (fim > Date.now()) FOCO_T = setInterval(tic, 1000);
  }

  // ---------- formulário e lista de exercícios da disciplina (16/12)
  function formulario() {  // 17/12 (V17): abas, índice das aulas, busca de fórmulas e filtro por nível
    var c = B.getAttribute("data-curso"), mi = +B.getAttribute("data-mod"), m = C[c].modulos[mi], x = C[c], et = etapaDe(m);
    trilha([["Início", R], ["Aulas", R + "disciplinas/"], [anoI(ydm(c, mi)).l, R + "disciplinas/?ano=" + ydm(c, mi)], [m.t, discUrl(c, mi)], ["Formulário e lista"]]);
    var outros = ETAPAS.map(function (e) { return '<optgroup label="' + esc(ETQ[e].t) + '">' + DISC.filter(function (d) { return etapaDe(d.m) === e; }).map(function (d) { return '<option value="' + discUrl(d.c, d.mi) + 'formulario/"' + (d.c === c && d.mi === mi ? " selected" : "") + ">" + esc(C[d.c].area + " · " + d.m.t) + "</option>"; }).join("") + "</optgroup>"; }).join("");
    main.innerHTML = '<div class="vp fo-topo2 a-' + c + '">' + tile(c, mi, { w: 104 }) + '<div class="fo-t"><p class="vk">Formulário e lista · ' + esc(ETQ[et].t) + '</p><span class="dc2-m">' + esc(x.area) + " · " + esc(m.nivel) + "</span><h2>" + esc(m.t) + '</h2><p>As fórmulas de cada conteúdo e a lista de exercícios com resposta. Imprima ou salve em PDF para revisar longe da tela.</p></div>'
      + '<div class="fo-ac"><label class="fo-troca"><span>Outra disciplina</span><select id="fo-troca">' + outros + '</select></label><button class="bt lin" onclick="window.print()">Imprimir ou PDF</button></div></div>'
      + '<div class="fo-bar"><div class="fo-abas" role="tablist"><button class="vchip on" data-fot="formulario" role="tab">Formulário <small id="fo-nf"></small></button><button class="vchip" data-fot="lista" role="tab">Lista de exercícios <small id="fo-nx"></small></button></div>'
      + '<label class="busca fo-busca" data-para="formulario"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="fo-q" placeholder="Filtrar fórmulas: derivada, área, velocidade…" autocomplete="off"></label>'
      + '<div class="fo-nvs" data-para="lista" hidden><button class="vchip on" data-fonv="">Todos</button><button class="vchip" data-fonv="facil">Fácil</button><button class="vchip" data-fonv="medio">Médio</button><button class="vchip" data-fonv="dificil">Difícil</button></div></div>';
    var tpl = document.getElementById("pt-materia"); if (tpl) main.appendChild(tpl.content.cloneNode(true));
    document.getElementById("fo-nf").textContent = document.querySelectorAll(".fo-c").length;
    document.getElementById("fo-nx").textContent = document.querySelectorAll(".fo-l .exq").length;
    exMonta(document.getElementById("lista") || main);
    document.getElementById("fo-troca").addEventListener("change", function () { location.href = this.value; });
    document.getElementById("fo-q").addEventListener("input", foFiltra);
    foAba(location.hash === "#lista" ? "lista" : "formulario");
  }
  function foAba(t) {
    document.querySelectorAll("[data-fot]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-fot") === t); });
    document.querySelectorAll(".fo-sec").forEach(function (sx) { sx.hidden = sx.id !== t; });
    document.querySelectorAll(".fo-bar [data-para]").forEach(function (el) { el.hidden = el.getAttribute("data-para") !== t; });
    var pre = t === "lista" ? "x-" : "f-", ind = document.getElementById("fo-ind");
    if (ind) ind.innerHTML = '<p class="vk">Conteúdos</p><nav>' + [].map.call(document.querySelectorAll("#" + t + " > section"), function (sx) { var n = sx.querySelectorAll(t === "lista" ? ".exq" : ".fo-c").length; return '<a href="#' + sx.id + '" data-fo-ir="' + sx.id + '"><span>' + esc(sx.querySelector(".fo-num").textContent.replace("Conteúdo ", "")) + "</span>" + esc(sx.querySelector("h3").textContent) + "<i>" + n + "</i></a>"; }).join("") + "</nav>";
    history.replaceState(null, "", t === "lista" ? "#lista" : location.pathname + location.search);
  }
  function foFiltra() {
    var q = norm((document.getElementById("fo-q") || {}).value || "").trim(), nvb = document.querySelector("[data-fonv].on"), nv = nvb ? nvb.getAttribute("data-fonv") : "", vf = 0, vx = 0;
    document.querySelectorAll("#formulario .fo-a").forEach(function (sx) { var tit = sx.getAttribute("data-t") || "", n = 0; sx.querySelectorAll(".fo-c").forEach(function (c_) { var ok = !q || tit.indexOf(q) >= 0 || c_.getAttribute("data-q").indexOf(q) >= 0; c_.hidden = !ok; if (ok) n++; }); sx.hidden = !n; vf += n; });
    document.querySelectorAll("#lista .fo-xa").forEach(function (sx) { var n = 0; sx.querySelectorAll(".exq").forEach(function (li) { var ok = !nv || li.getAttribute("data-nv") === nv; li.hidden = !ok; if (ok) n++; }); sx.hidden = !n; vx += n; });
    var a = document.querySelector("#formulario .fo-nada"), b = document.querySelector("#lista .fo-nada"); if (a) a.hidden = vf > 0; if (b) b.hidden = vx > 0;
  }

  // ---------- certificado de disciplina (para imprimir ou salvar em PDF)
  function certificado() {
    trilha([["Início", R], ["Conquistas", R + "conquistas/"], ["Certificado"]]);
    var sl = QS.get("d"), d = DISC.filter(function (x) { return x.m.slug === sl; })[0];
    var prontas = DISC.filter(function (x) { return discFeitas(x.c, x.mi) === x.m.n; });
    if (!d) {
      main.innerHTML = '<div class="pt-topo"><div><h2>Certificados</h2><p>Cada disciplina terminada gera um certificado de conclusão da Astra Academy (curso livre, sem valor de diploma).</p></div></div>'
        + (prontas.length ? '<div class="discs">' + prontas.map(function (x) { return '<a class="cert-l a-' + x.c + '" href="?d=' + x.m.slug + '"><span class="rot"><i class="dot"></i>' + esc(C[x.c].area) + "</span><b>" + esc(x.m.t) + "</b><small>Ver certificado →</small></a>"; }).join("") + "</div>"
          : '<p class="vazio">Você ainda não fechou nenhuma disciplina. Termine todos os conteúdos de uma delas para liberar o primeiro certificado.</p>');
      return;
    }
    var f = discFeitas(d.c, d.mi), aulas = C[d.c].aulas.slice(d.m.ini - 1, d.m.ini - 1 + d.m.n), min = aulas.reduce(function (s, a) { return s + a[1]; }, 0);
    if (f < d.m.n) { main.innerHTML = '<div class="pt-msg"><h2>Quase <em>lá</em></h2><p>Faltam ' + pl(d.m.n - f, "conteúdo") + " de " + esc(d.m.t) + ' para liberar este certificado.</p><a class="bt" href="' + discUrl(d.c, d.mi) + '">Voltar à disciplina</a></div>'; return; }
    var datas = []; for (var i = d.m.ini; i < d.m.ini + d.m.n; i++) datas.push(ST.prog.aulas[ka(d.c, i)]); datas.sort();
    var dt = new Date(datas[datas.length - 1] + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }), cod = (eu.uid.slice(0, 4) + "-" + d.m.slug.slice(0, 4) + "-" + datas[datas.length - 1].replace(/-/g, "")).toUpperCase();
    main.innerHTML = '<div class="cert a-' + d.c + '"><div class="cert-in"><span class="cert-logo">' + LOGO.v + '</span><span class="rot">Certificado de conclusão</span>'
      + '<p class="cert-p">Certificamos que</p><h2>' + esc(eu.displayName || "Aluno") + "</h2><p class=\"cert-p\">concluiu a disciplina</p><h3>" + esc(d.m.t) + "</h3>"
      + '<p class="cert-d">' + esc(C[d.c].nome) + " · " + esc(d.m.nivel) + " · " + pl(d.m.n, "conteúdo") + " · " + dur(min) + " de estudo</p>"
      + '<div class="cert-pe"><div><b>' + dt + '</b><small>data de conclusão</small></div><div class="cert-ceu">' + constDisc(d.c, d.mi) + '</div><div><b>' + cod + '</b><small>código</small></div></div>'
      + '<p class="cert-av">Astra Academy · Estrela Negra · curso livre, sem valor de diploma</p></div></div>'
      + '<div class="pt-acoes cert-ac"><button class="bt" onclick="window.print()">Imprimir ou salvar em PDF</button><a class="bt lin" href="' + discUrl(d.c, d.mi) + '">Voltar à disciplina</a></div>';
  }

  // ---------- Laboratório (16/12): vitrine em cartões; um simulador aberto por vez, com link direto (?sim=)
  var SIM_AREA = { lancamento: "Física", oscilador: "Física", rc: "Física", fenda: "Física", campo: "Física", ondas: "Física", relogio: "Física", kepler: "Astronomia", corponegro: "Astronomia", derivada: "Matemática", riemann: "Matemática" };
  function laboratorio() {
    trilha([["Início", R], ["Praticar"], ["Laboratório"]]);
    var areas = [], aberto = QS.get("sim");
    var h = '<div class="pt-cab"><span class="rot">Estudo</span><h1>Laboratório virtual</h1><p>Mexa nos parâmetros e veja a física e a matemática acontecerem. Os simuladores Estrela Negra são feitos aqui; os do PhET vêm da Universidade do Colorado. Dentro dos conteúdos, cada simulador aparece no conteúdo certo.</p></div>';
    h += '<h2 class="lab-sec">Simuladores Estrela Negra <small>' + SIMS_EN.length + '</small></h2><nav class="lab-f" id="lab-fe"><button class="on" data-fe="">Todos</button>' + ["Física", "Matemática", "Astronomia"].map(function (a) { return '<button data-fe="' + a + '">' + a + "</button>"; }).join("") + "</nav>"
      + '<div class="sims-g">' + SIMS_EN.map(function (x) { return '<button class="sim-c' + (x.id === aberto ? " on" : "") + '" data-abre-sim="' + x.id + '" data-a="' + (SIM_AREA[x.id] || "Física") + '"><span class="sim-ic"><img src="' + R + "sims/capa/" + x.id + '.svg" alt="" loading="lazy" onerror="this.remove()"></span><span class="rot">' + (SIM_AREA[x.id] || "Física") + "</span><b>" + esc(x.t) + "</b><small>" + esc(x.d) + "</small></button>"; }).join("") + "</div>"
      + '<div id="sim-v"></div>';
    PHET.forEach(function (p) { if (areas.indexOf(p[2]) < 0) areas.push(p[2]); });
    h += '<h2 class="lab-sec">PhET <small>' + PHET.length + '</small></h2><nav class="lab-f" id="lab-fp"><button class="on" data-f="">Todas</button>' + areas.map(function (a) { return '<button data-f="' + esc(a) + '">' + esc(a) + "</button>"; }).join("") + "</nav>";
    h += '<div class="lab-grade">' + PHET.map(function (p) { return '<article class="lab-card" data-a="' + esc(p[2]) + '"><span class="rot">' + esc(p[2]) + "</span><b>" + esc(p[1]) + '</b><div class="lab-acoes"><a class="bt" href="' + phetUrl(p[0]) + '" target="_blank" rel="noopener">Abrir ↗</a></div></article>'; }).join("") + "</div>";
    h += '<p class="lab-cred">Simulações PhET: <a href="https://phet.colorado.edu/pt_BR/" target="_blank" rel="noopener">PhET Interactive Simulations</a>, Universidade do Colorado Boulder, licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY 4.0</a>.</p>';
    main.innerHTML = h; if (lado) lado.innerHTML = "";
    document.getElementById("lab-fp").addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return; var f = b.getAttribute("data-f");
      this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      main.querySelectorAll(".lab-card").forEach(function (c) { c.hidden = !!f && c.getAttribute("data-a") !== f; });
    });
    document.getElementById("lab-fe").addEventListener("click", function (e) {
      var b = e.target.closest("[data-fe]"); if (!b) return; var f = b.getAttribute("data-fe");
      this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      main.querySelectorAll(".sim-c").forEach(function (c) { c.hidden = !!f && c.getAttribute("data-a") !== f; });
    });
    if (aberto) abreSim(aberto, true);
  }
  function abreSim(id, inicial) {
    var x = SIMS_EN.filter(function (s) { return s.id === id; })[0], v = document.getElementById("sim-v"); if (!x || !v) return;
    document.querySelectorAll(".sim-c").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-abre-sim") === id); });
    var aulas = []; ORD.forEach(function (c) { C[c].aulas.forEach(function (a, i) { if (x.k.test(a[0])) aulas.push('<a href="' + aulaUrl(c, i + 1) + '">' + esc(a[0]) + "</a>"); }); });
    v.innerHTML = simCaixa(x) + (aulas.length ? '<p class="sim-aulas"><span>Usado nos conteúdos:</span>' + aulas.slice(0, 6).join("") + "</p>" : "");
    var sc = v.querySelector(".sm-cab"); sc.insertAdjacentHTML("beforeend", '<button class="sm-x" data-fecha-sim aria-label="Fechar simulador">Fechar ✕</button>');
    montaSims(v);
    if (!inicial) history.replaceState(null, "", "?sim=" + id);
    setTimeout(function () { v.scrollIntoView({ behavior: inicial ? "auto" : "smooth", block: "start" }); }, 60);
  }

  // ---------- navegação de baixo no celular (as 4 páginas mais usadas + "Mais", que abre o menu inteiro)
  function navCelular() {
    if (document.getElementById("pt-bnav")) return;
    var it = [["inicio", "", "Início"], ["disciplinas", "disciplinas/", "Aulas"], ["exercicios", "exercicios/", "Exercícios"], ["jornada", "jornada/", "História"], ["arcade", "arcade/", "Arcade"]];  // V57: os jogos ficam a um toque
    var ic = { inicio: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", disciplinas: "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h13v-4", questoes: "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V14M12 18h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", exercicios: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 16.5h7M16.5 13v7", flashcards: "M3 7h13v13H3zM8 4h13v13", jornada: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z", arcade: "M7 8h10a5 5 0 0 1 0 10c-1.6 0-2.6-1-3.4-2h-3.2c-.8 1-1.8 2-3.4 2A5 5 0 0 1 7 8zM8 11.5v3M6.5 13h3M16 12h.01M18 14h.01", mais: "M4 7h16M4 12h16M4 17h16" };
    var atual = { aula: "disciplinas", disciplina: "disciplinas", trilhas: "disciplinas", plano: "disciplinas", vestibulares: "disciplinas", questoes: "exercicios", flashcards: "exercicios" }[PG] || PG;
    var h = it.map(function (x) { return '<a href="' + R + x[1] + '" class="' + (atual === x[0] ? "on" : "") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ic[x[0]] + '"/></svg><span>' + x[2] + "</span></a>"; }).join("")
      + '<button data-mais><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ic.mais + '"/></svg><span>Mais</span></button>';
    document.body.insertAdjacentHTML("beforeend", '<nav class="pt-bnav pt" id="pt-bnav" aria-label="Atalhos">' + h + '</nav><div class="pt-gaveta pt" id="pt-gaveta" hidden><div class="pt-gaveta-in"><div class="pt-gaveta-cab"><b>Menu</b><button data-mais aria-label="Fechar">✕</button></div>' + (document.querySelector(".pt-nav") || { innerHTML: "" }).innerHTML + '<div class="pt-nav-g">Aparência</div><div class="gv-ap" id="pt-gv-ap"></div>' + "</div></div>");
  }

  // ---------- 17/12 (V16) · Exercícios por assunto: blocos (Multiplicação, Frações, Funções, Leis de Newton…) por etapa e área
  function slugT(t) { return norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  var BLOCOS = null, EXJ = null;
  function blocos() {
    if (BLOCOS) return BLOCOS;
    var L = [], ix = {};
    DISC.forEach(function (d) {
      var e = etapaDe(d.m);
      for (var i = d.m.ini; i < d.m.ini + d.m.n; i++) {
        var a = C[d.c].aulas[i - 1], tm = a[5] || d.m.t, k = e + "." + d.c + "." + (e === "escola" ? slugT(d.m.seg) + "." : "") + slugT(tm), b = ix[k];
        if (!b) { b = ix[k] = { k: k, e: e, c: d.c, t: tm, seg: d.m.seg, niv: [], aulas: [], ex: 0, q: 0, lv: [0, 0, 0] }; L.push(b); }
        b.aulas.push(i); b.ex += a[6] || 0; b.q += a[7] || 0; if (a[8]) for (var z_ = 0; z_ < 3; z_++) b.lv[z_] += a[8][z_]; if (b.niv.indexOf(d.m.nivel) < 0) b.niv.push(d.m.nivel);
      }
    });
    return (BLOCOS = L);
  }
  // ---------- 19/12 (V25): exercícios com campo de resposta e correção automática ----------
  // gab: {t:"num", v:[..], u, dica} | {t:"expr", v:"3*x^2", var:"x", const} | {t:"txt", v:[..]} | {t:"aberta"}
  var EXF = { sen: Math.sin, sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan, ln: Math.log, log: function (x) { return Math.log(x) / Math.LN10; }, exp: Math.exp, sqrt: Math.sqrt, raiz: Math.sqrt, abs: Math.abs, asin: Math.asin, arcsen: Math.asin, arcsin: Math.asin, acos: Math.acos, arccos: Math.acos, atan: Math.atan, arctg: Math.atan, arctan: Math.atan, senh: Math.sinh, sinh: Math.sinh, cosh: Math.cosh, tgh: Math.tanh, tanh: Math.tanh, cbrt: Math.cbrt };
  function exCompila(s, vr) {  // expressão de calculadora → função f(x); lança erro se não entender
    s = String(s).trim().replace(/[×·⋅∙]/g, "*").replace(/÷/g, "/").replace(/[−–—]/g, "-").replace(/√/g, "sqrt").replace(/π/g, "pi").replace(/²/g, "^2").replace(/³/g, "^3").replace(/\*\*/g, "^").replace(/(\d),(\d)/g, "$1.$2").replace(/\s+/g, " ");
    var T = [], i = 0, m;
    while (i < s.length) {
      var r = s.slice(i);
      if ((m = r.match(/^\s+/))) { i += m[0].length; continue; }
      if ((m = r.match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i))) { T.push({ n: +m[0] }); i += m[0].length; continue; }
      if ((m = r.match(/^[a-zA-Zα-ωΑ-Ω_]+/))) {
        var w = m[0], wl = w.toLowerCase(), pos = 0;  // separa "2xpi" ou "sen2x" em pedaços conhecidos
        while (pos < wl.length) {
          var ok = null, nomes = Object.keys(EXF).concat(["pi", "e", vr || "x"]).sort(function (a, b) { return b.length - a.length; });
          for (var k = 0; k < nomes.length; k++) if (wl.substr(pos, nomes[k].length) === nomes[k].toLowerCase() && nomes[k]) { ok = nomes[k]; break; }
          if (!ok) throw new Error("?" + w);
          T.push({ id: ok }); pos += ok.length;
        }
        i += w.length; continue;
      }
      if ("+-*/^()!%".indexOf(r[0]) >= 0) { T.push({ o: r[0] }); i++; continue; }
      throw new Error("?" + r[0]);
    }
    var p = 0;
    function olha() { return T[p]; }
    function eh(o) { return T[p] && T[p].o === o; }
    function bin(o, A, B) { return o === "+" ? function (x) { return A(x) + B(x); } : o === "-" ? function (x) { return A(x) - B(x); } : o === "*" ? function (x) { return A(x) * B(x); } : o === "/" ? function (x) { return A(x) / B(x); } : function (x) { return Math.pow(A(x), B(x)); }; }
    function soma() { var a = mult(); while (eh("+") || eh("-")) { var o = T[p++].o; a = bin(o, a, mult()); } return a; }
    function comecaFator() { var t = olha(); return t && (t.n !== undefined || t.id || t.o === "("); }
    function mult() { var a = unario(); for (;;) { if (eh("*") || eh("/")) { var o = T[p++].o; a = bin(o, a, unario()); } else if (comecaFator()) a = bin("*", a, pot()); else return a; } }
    function neg(a) { return function (x) { return -a(x); }; }
    function unario() { if (eh("-")) { p++; return neg(unario()); } if (eh("+")) { p++; return unario(); } return pot(); }
    function pot() { var a = posfixo(); if (eh("^")) { p++; return bin("^", a, unario()); } return a; }
    function pct(A) { return function (x) { return A(x) / 100; }; }
    function fat(A) { return function (x) { var n = Math.round(A(x)), f = 1; for (var j = 2; j <= n; j++) f *= j; return f; }; }
    function posfixo() { var a = prim(); for (;;) { if (eh("%")) { p++; a = pct(a); } else if (eh("!")) { p++; a = fat(a); } else return a; } }
    function prim() {
      var t = T[p++]; if (!t) throw new Error("fim");
      if (t.n !== undefined) { var v = t.n; return function () { return v; }; }
      if (t.o === "(") { var a = soma(); if (!eh(")")) throw new Error(")"); p++; return a; }
      if (t.id) {
        if (t.id === "pi") return function () { return Math.PI; };
        if (t.id === "e") return function () { return Math.E; };
        if (EXF[t.id]) return fun(EXF[t.id], eh("(") ? prim() : pot());
        return function (x) { return x; };
      }
      throw new Error("?");
    }
    function fun(f, A) { return function (x) { return f(A(x)); }; }
    var F = soma(); if (p < T.length) throw new Error("sobra");
    return F;
  }
  function exPartes(s) {  // "x = 7; y = 3" / "7 e 3" / "7\n3"
    s = String(s || "").trim(); if (!s) return [];
    var L = s.split(/;|\n|\s+e\s+|\s+ou\s+|,\s+|\s+and\s+/);
    if (L.length === 1 && (s.match(/=/g) || []).length > 1) L = s.split(/,\s*(?=[a-zA-Zα-ω]\w*\s*=)/);
    return L.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function exNum(raw, u) {  // texto de um valor → número (aceita expressão, unidade no fim, vírgula decimal, ×10^)
    var s = raw.replace(/^[^=<>≤≥]*[=<>≤≥]+/, "").trim();
    if (u) String(u).split(/\s*;\s*/).forEach(function (uu) { if (uu) s = s.replace(new RegExp("\\s*" + uu.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&") + "\\s*$"), ""); });
    s = s.replace(/°|º|graus?/gi, "").replace(/(\d)\s*x\s*10\s*\^/gi, "$1*10^").replace(/%\s*$/, "").trim();
    var tenta = [s, s.replace(/\s*[a-zA-Zµμ°Ω\/][\w\/²³·]*\s*$/, "")];
    for (var t = 0; t < tenta.length; t++) { try { var v = exCompila(tenta[t], "§")(1); if (isFinite(v)) return v; } catch (e) {} }
    var m = s.replace(/(\d)\.(\d{3})(?!\d)/g, "$1$2").match(/-?\d+(?:[.,]\d+)?(?:\s*[eE]\s*[+-]?\d+)?/);
    return m ? +m[0].replace(",", ".").replace(/\s/g, "") : NaN;
  }
  function exSig(raw) { raw = String(raw).replace(/\s*[x×*·]\s*10\s*\^\s*[+-]?\d+/i, "").replace(/e[+-]?\d+/i, ""); var m = String(raw).replace(/^[^=]*=/, "").match(/-?(\d+)(?:[.,](\d+))?/); if (!m || /[a-z(]/i.test(raw.replace(/e[+-]?\d/i, "").replace(/[a-zA-Zµμ°Ω\/]+\s*$/, ""))) return 0; var d = (m[1] + (m[2] || "")).replace(/^0+/, ""); return d.length; }
  function exPerto(a, b, raw) {
    if (!isFinite(a)) return false;
    if (b === 0) return Math.abs(a) < 1e-3;
    if (Number.isInteger(b) && Number.isInteger(a) && !/[.,]\d/.test(String(raw || "").replace(/(\d)\.(\d{3})(?!\d)/g, "$1$2"))) return a === b;  // 18/12: contagem/resposta inteira = exata (91 não vale por 92)
    if (Math.abs(a - b) <= 0.02 * Math.abs(b)) return true;
    var sg = exSig(raw || ""); if (sg >= 2) { var r = Number(b.toPrecision(sg)); return Math.abs(a - r) <= 1e-9 * Math.max(1, Math.abs(r)); }
    return false;
  }
  function exMilhar(raw, u, b) {  // V42: "2.300" ou "27.600,50" com ponto de milhar também vale (antes era lido como 2,3)
    if (!/\d\.\d{3}(?!\d)/.test(raw)) return false; var t = String(raw).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1");
    return exPerto(exNum(t, u), b, t);
  }
  function exConfere(g, txt) {
    if (!g || g.t === "aberta") return null;
    if (g.t === "txt") {
      var u = norm(txt).replace(/[^a-z0-9+\-:, ]/g, " ").replace(/\s+/g, " ").trim(); if (!u) return null;
      return g.v.some(function (a) { var n = norm(a).replace(/[^a-z0-9+\-:, ]/g, " ").replace(/\s+/g, " ").trim(); return u === n || (new RegExp("(^| )" + n.replace(/[+\-]/g, "\\$&") + "( |$)").test(u) && (/nao/.test(n) || !/(^| )nao( |$)/.test(u))); });
    }
    if (g.t === "expr") {
      var fu, fg; try { fu = exCompila(txt.replace(/^[^=]*=/, ""), g["var"] || "x"); fg = exCompila(g.v, g["var"] || "x"); } catch (e) { return null; }
      var P = [0.37, 0.81, 1.23, 1.71, 2.29, 2.83], d0 = null, n = 0;
      for (var k = 0; k < P.length; k++) { var a = fu(P[k]), b = fg(P[k]); if (!isFinite(a) || !isFinite(b)) continue; var df = a - b; if (g["const"]) { if (d0 === null) { d0 = df; continue; } df -= d0; } if (Math.abs(df) > 2e-3 * Math.max(1, Math.abs(b))) return false; n++; }
      return n >= 3;
    }
    var L = exPartes(txt), V = g.v.slice(); if (!L.length) return null;
    if (L.length !== V.length) return false;
    var usado = {};
    return V.every(function (b) { for (var j = 0; j < L.length; j++) if (!usado[j] && (exPerto(exNum(L[j], g.u), b, L[j]) || exMilhar(L[j], g.u, b))) { usado[j] = 1; return true; } return false; });
  }
  function exFmt(x) { if (x === 0) return "0"; var a = Math.abs(x); if (a >= 1e6 || a < 1e-3) { var ex = Math.floor(Math.log10(a)), m = x / Math.pow(10, ex); return String(+m.toFixed(3)).replace(".", ",") + " × 10^" + ex; } return String(+x.toPrecision(4)).replace(".", ","); }
  function exGabTxt(g) {
    if (!g || g.t === "aberta") return "";
    if (g.t === "num") { var U = String(g.u || "").split(/\s*;\s*/); return U.length > 1 ? g.v.map(function (x, i) { return exFmt(x) + (U[i] ? (/^[°%]/.test(U[i]) ? "" : " ") + U[i] : ""); }).join(" ; ") : g.v.map(exFmt).join(" ; ") + (g.u ? (/^[°%]/.test(g.u) ? "" : " ") + g.u : ""); }
    if (g.t === "expr") return g.v.replace(/\*/g, "·").replace(/\^2(?!\d)/g, "²").replace(/\^3(?!\d)/g, "³") + (g["const"] ? " + C" : "");
    return g.v[0];
  }
  function exLS() { var o = LS(); o.exr = o.exr || {}; o.exd = o.exd || {}; return o; }
  function exEstado(k) { return (LS().exr || {})[k]; }
  function exMarca(k, s, n) {  // s: 1 acertou, 0 errou/travou
    var o = exLS(), at = o.exr[k], d = dia();
    if (!at || at.s !== s) { var x = o.exd[d] = o.exd[d] || [0, 0]; x[s ? 0 : 1]++; if (at) { var y = o.exd[at.d] || null; if (y && y[at.s ? 0 : 1] > 0) y[at.s ? 0 : 1]--; } }
    o.exr[k] = { s: s, n: n || 1, d: d }; salvaLS(o); try { campChec(); } catch (e) {} return o;
  }
  // HTML do exercício (usado na aula e no bloco)
  function exCorpo(g, r, est) {
    var dica = g && g.dica ? g.dica : g && g.t === "expr" ? "expressão em " + (g["var"] || "x") : g && g.t === "txt" ? "resposta curta" : "";
    var fb = est ? (est.s ? '<div class="exa-fb exa-ok" role="status"><b>✓ Certo!</b> <span>Resposta: ' + esc(exGabTxt(g)) + "</span></div>" : '<div class="exa-fb exa-no" role="status"><b>Não foi dessa vez.</b> <span>' + (g && g.t !== "aberta" ? "Resposta: " + esc(exGabTxt(g)) : "Compare com a resolução abaixo.") + "</span></div>") : '<div class="exa-fb" role="status" hidden></div>';
    var form = !g || g.t === "aberta"
      ? '<div class="exa exa-ab"><p class="exa-l">Resolva no papel, abra a resolução e diga como foi.</p><div class="auto"' + (est ? "" : " hidden") + '><span>Como foi?</span><button type="button" data-exab="1" class="' + (est && est.s ? "on" : "") + '">Acertei</button><button type="button" data-exab="0" class="' + (est && !est.s ? "on no" : "") + '">Errei ou travei</button></div></div>'
      : '<form class="exa" data-exf autocomplete="off"><label class="exa-l">Sua resposta</label><div class="exa-in"><input name="r" type="text" spellcheck="false" placeholder="' + esc(dica) + '"' + (est ? " disabled" : "") + ">" + (g.u ? '<span class="exa-u">' + esc(g.u) + "</span>" : "") + '</div><button class="vpill exa-b"' + (est ? " hidden" : "") + '>Conferir</button><button type="button" class="vpill lin exa-de"' + (est ? "" : " hidden") + ' data-exde>Refazer</button></form>';
    return form + fb + '<details class="exa-res"' + (est && !est.s ? " open" : "") + '><summary>Ver a resolução</summary>' + emPassos(r) + "</details>";
  }
  function exResultado(li, s, g, n) {
    li.classList.toggle("fez", !!s); li.classList.toggle("errou", !s); li.classList.remove("tenta");
    var fb = li.querySelector(".exa-fb"); fb.hidden = false; fb.className = "exa-fb " + (s ? "exa-ok" : "exa-no");
    fb.innerHTML = s ? "<b>✓ Certo!</b> <span>" + (n > 1 ? "Na segunda tentativa. " : "") + "Resposta: " + esc(exGabTxt(g)) + "</span>" : "<b>Não foi dessa vez.</b> <span>" + (g && g.t !== "aberta" ? "A resposta é " + esc(exGabTxt(g)) + ". Veja a resolução e refaça depois." : "Compare com a resolução e refaça depois.") + "</span>";
    var inp = li.querySelector(".exa input"); if (inp) inp.disabled = true;
    var b = li.querySelector(".exa-b"); if (b) b.hidden = true; var de = li.querySelector("[data-exde]"); if (de) de.hidden = false;
    if (!s) { var dt = li.querySelector(".exa-res"); if (dt) dt.open = true; }
  }
  // um só ouvinte para todos os exercícios da página: <li class="exq" data-exk="chave" data-gab='{...}'>
  function exGab(li) { try { return JSON.parse(li.getAttribute("data-gab") || "null"); } catch (e) { return null; } }
  document.addEventListener("submit", function (ev) {
    var f = ev.target.closest("[data-exf]"); if (!f) return; ev.preventDefault();
    var li = f.closest(".exq"), g = exGab(li), k = li.getAttribute("data-exk"), v = f.r.value, r = exConfere(g, v);
    var fb = li.querySelector(".exa-fb");
    if (r === null) { fb.hidden = false; fb.className = "exa-fb exa-aviso"; fb.innerHTML = "<span>" + (v.trim() ? "Não entendi essa resposta. " : "Digite a sua resposta. ") + esc(g && g.dica ? "Formato: " + g.dica + "." : "") + (g && g.t === "num" ? " Pode usar vírgula, fração (3/4), potência (2^5), √ e π." : "") + "</span>"; return; }
    var tent = +(li.getAttribute("data-tent") || 0) + 1; li.setAttribute("data-tent", tent);
    if (!r && tent < 2) { li.classList.add("tenta"); fb.hidden = false; fb.className = "exa-fb exa-tenta"; fb.innerHTML = "<b>Ainda não.</b> <span>Confere as contas e as unidades e tenta de novo. Você tem mais uma tentativa antes de ver a resposta.</span>"; f.r.select(); return; }
    exMarca(k, r ? 1 : 0, tent); exResultado(li, r ? 1 : 0, g, tent);
    li.dispatchEvent(new CustomEvent("pt:ex", { bubbles: true, detail: { k: k, s: r ? 1 : 0 } }));
  });
  document.addEventListener("click", function (ev) {
    var z = ev.target.closest("[data-exde]");
    if (z) { var li = z.closest(".exq"), inp = li.querySelector(".exa input"); li.classList.remove("fez", "errou", "tenta"); li.setAttribute("data-tent", 0); inp.disabled = false; inp.value = ""; inp.focus(); li.querySelector(".exa-b").hidden = false; z.hidden = true; var fb = li.querySelector(".exa-fb"); fb.hidden = true; var dt = li.querySelector(".exa-res"); if (dt) dt.open = false; return; }
    z = ev.target.closest("[data-exab]");
    if (z) { var l2 = z.closest(".exq"), s = +z.getAttribute("data-exab"), k2 = l2.getAttribute("data-exk"); l2.querySelectorAll("[data-exab]").forEach(function (b) { b.classList.toggle("on", b === z); b.classList.toggle("no", b === z && !s); }); l2.classList.toggle("fez", !!s); l2.classList.toggle("errou", !s); exMarca(k2, s, 1); l2.dispatchEvent(new CustomEvent("pt:ex", { bubbles: true, detail: { k: k2, s: s } })); }
  });
  document.addEventListener("toggle", function (ev) {
    var dt = ev.target; if (!dt.classList || !dt.classList.contains("exa-res") || !dt.open) return;
    var li = dt.closest(".exq"); if (!li) return;
    var ab = li.querySelector(".exa-ab .auto"); if (ab) { ab.hidden = false; return; }
    var k = li.getAttribute("data-exk"); if (!exEstado(k) && !li.classList.contains("fez")) { var g = exGab(li); exMarca(k, 0, +(li.getAttribute("data-tent") || 0)); exResultado(li, 0, g, 0); li.querySelector(".exa-fb").innerHTML = "<b>Abriu a resolução antes de acertar.</b> <span>Conta como travei" + (g && g.t !== "aberta" ? ". Resposta: " + esc(exGabTxt(g)) : "") + ". Refaz depois sem olhar.</span>"; li.dispatchEvent(new CustomEvent("pt:ex", { bubbles: true, detail: { k: k, s: 0 } })); }
  }, true);
  function emPassos(r) {  // V95: "Passo 1: … Passo 2: …" vira lista numerada (igual ao _passos do gerador)
    var q = String(r).split(/(?=\bPasso \d+\b)/), ini = /^Passo \d/.test(q[0]) ? "" : q.shift().trim();
    if (q.length < 2 || [ini].concat(q).some(function (x) { return ["b", "span", "i", "em", "strong", "p", "div"].some(function (t) { return (x.match(new RegExp("<" + t + "\\b", "g")) || []).length !== x.split("</" + t + ">").length - 1; }); })) return "<p>" + r + "</p>";
    return (ini ? "<p>" + ini + "</p>" : "") + '<ol class="rf-ps rf-pz">' + q.map(function (x) { x = x.replace(/^Passo \d+(?:\s*\(([^)<]*)\))?\s*[:.,;–-]?\s*/, function (m, a) { return a ? a + ": " : ""; }).trim(); return "<li>" + x.charAt(0).toUpperCase() + x.slice(1) + "</li>"; }).join("") + "</ol>";
  }
  function exMonta(root, legado) {  // troca o "Ver resposta" estático pelo campo de resposta com correção
    (root || document).querySelectorAll(".exq[data-gab]").forEach(function (q, i) {
      if (q.getAttribute("data-exm")) return; q.setAttribute("data-exm", 1);
      var dt = q.querySelector(":scope > details, :scope > div > details"); if (!dt) return;
      var pr = dt.querySelector("p"), r = pr ? pr.innerHTML : "", g = exGab(q), k = q.getAttribute("data-exk"), est = exEstado(k) || (legado ? legado(q, i) : null), host = dt.parentNode;
      dt.remove(); host.insertAdjacentHTML("beforeend", exCorpo(g, r, est));
      if (est) q.classList.add(est.s ? "fez" : "errou");
    });
  }
  function exJson() { return EXJ ? Promise.resolve(EXJ) : fetch(R + "exercicios.json?" + ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1]).then(function (r) { return r.json(); }).then(function (j) { EXJ = j; return j; }); }
  var NIVS = [["f", "Fácil", "fáceis", "fácil"], ["m", "Médio", "médios", "médio"], ["d", "Difícil", "difíceis", "difícil"]];
  function nivDe(x) { var v = (x || "").charAt(0).toLowerCase(); return v === "d" ? 2 : v === "m" ? 1 : 0; }
  function nivChips(lv) { if (!lv || !(lv[0] + lv[1] + lv[2])) return ""; return '<span class="nvc">' + NIVS.map(function (n, k) { return lv[k] ? '<i class="nv-' + n[0] + '">' + lv[k] + " " + (lv[k] === 1 ? n[3] : n[2]) + "</i>" : ""; }).join("") + "</span>"; }
  function exercicios() {
    var bk = QS.get("b"), B_ = bk && blocoPor(bk + (QS.get("ano") ? "|" + QS.get("ano") : ""));
    if (B_) return blocoEx(B_);
    anoPagina("ex");
    treinoRevisao().then(function (rv) {
      if (!rv.L.length || document.getElementById("tr-rev")) return; var ban = document.getElementById("an-extra"); if (!ban) return;
      ban.insertAdjacentHTML("beforeend", trCard("tr-rev", "Treino interativo", "Revisão do dia", "Exercícios " + (rv.n === 1 ? "do conteúdo" : "das " + rv.n + " aulas") + " que você já estudou. Os que você errou antes aparecem primeiro.",
        ["<span>" + pl(rv.L.length, "exercício") + "</span>", "<span>uns " + Math.max(2, Math.round(rv.L.length * .4)) + " min</span>"], "Revisar agora", rv.L));
      if (window.EN_MISSAO && EN_MISSAO.tex) EN_MISSAO.tex(document.getElementById("tr-rev"));
      document.querySelector("[data-tr=tr-rev]").onclick = function () { EN_MISSAO.treino(rv.L, { titulo: "Revisão do dia", registra: trRegistra, fim: function (r) { trGuarda("revisao", r); }, saiu: function () { var c = document.getElementById("tr-rev"); if (c) c.remove(); } }); };
    });
    (function () {  // V34: revanche — os exercícios que você errou, por bloco
      var er = LS().exr || {}, tot = 0, B = [];
      blocos().forEach(function (b) { var n = 0; b.aulas.forEach(function (i) { var pf = ka(b.c, i) + "-"; for (var k in er) if (!er[k].s && k.indexOf(pf) === 0 && /^\d+$/.test(k.slice(pf.length))) n++; }); if (n) { B.push([b, n]); tot += n; } });
      var ban = document.getElementById("an-extra"); if (!tot || !ban) return;
      B.sort(function (x, y) { return y[1] - x[1]; });
      ban.insertAdjacentHTML("beforeend", '<section class="rvx"><div class="rvx-t"><p class="vk">Revanche</p><h3>' + pl(tot, "exercício") + " para acertar de novo</h3><p>Você travou neles antes. Acertar na revanche paga fótons e sobe as estrelas do bloco.</p></div><div class=\"rvx-l\">"
        + B.slice(0, 6).map(function (x) { return '<a class="rvx-b a-' + x[0].c + '" href="?b=' + x[0].k + '&errei=1"><b>' + esc(x[0].t) + "</b><small>" + pl(x[1], "exercício") + "</small></a>"; }).join("") + "</div></section>");
    })();
  }
  function blocoEx(b) {  // 19/12 (V20): bloco de exercícios com progresso, numeração e "como foi?" em cada um
    var yb = b.y || anoDe(b.c, b.aulas[0]), kb_ = b.k + (b.y ? "|" + b.y : "");
    trilha([["Início", R], ["Exercícios", R + "exercicios/"], [anoI(yb).l, R + "exercicios/?ano=" + yb], [b.t]]);
    main.innerHTML = '<p class="vazio">Carregando os exercícios…</p>';
    Promise.all([exJson(), trJson()]).then(function (XX) {
      var X = XX[0], o = LS(), rs = (o.bex || {})[b.k] || {}, tot = 0, n = 0;
      b.aulas.forEach(function (i) { tot += (X[ka(b.c, i)] || []).length; });
      var h = '<section class="dl-ban bx-ban a-' + b.c + '"><div class="dl-ban-t"><p class="vk">' + esc(C[b.c].area) + "</p>" + anoSelo(yb) + "<h1>" + esc(b.t) + '</h1><p class="dl-ban-s">' + pl(tot, "exercício") + " em " + pl(b.aulas.length, "conteúdo") + ". Resolva no papel, digite a resposta e confira na hora.</p>"
        + '<div class="dl-ban-p"><b id="bx-n">0<small>/' + tot + '</small></b><span>resolvidos</span><span class="vbar"><i id="bx-bar" style="width:0"></i></span></div>'
        + '<div class="dl-ban-ac">' + (b.aulas.some(function (i) { return TRJ && TRJ[ka(b.c, i)]; }) ? '<button class="vpill dl-go tr-go" data-trbl="' + kb_ + '">' + TR_SVG.replace("<svg", '<svg class="tr-mini"') + " Treino interativo</button>" : "") + (b.q ? '<button class="vpill dl-go" data-xq="' + kb_ + '">Treinar com ' + pl(Math.min(15, b.q), "questão", "questões") + " " + ICV.seta + "</button>" : "") + '<a class="vpill lin" href="' + R + "exercicios/?ano=" + yb + '">Outros assuntos</a></div></div>'
        + '<div class="dl-ban-art">' + icoD(b.c, modDe(b.c, b.aulas[0]), 150) + "</div></section>";
      anoVeste(yb); var g = 0, ac0 = 0, er0 = 0, IT = [];
      (b.todas || b.aulas).forEach(function (i) { var meu = b.aulas.indexOf(i) >= 0; (X[ka(b.c, i)] || []).forEach(function (x, j) { var id_ = g++; if (meu) IT.push({ i: i, j: j, x: x, id: id_, lv: nivDe(x.nivel) }); }); });
      var cnt = [0, 0, 0]; IT.forEach(function (t) { cnt[t.lv]++; });
      if (IT.length) {
        h += '<div class="nvf" role="tablist" aria-label="Dificuldade"><button class="on" data-nvf="">Todos <small>' + IT.length + "</small></button>" + NIVS.map(function (n, k) { return cnt[k] ? '<button class="nv-' + n[0] + '" data-nvf="' + k + '"><i></i>' + n[1] + " <small>" + cnt[k] + "</small></button>" : ""; }).join("") + "</div>";
        var seq = 0;
        [0, 1, 2].forEach(function (k) {
          var L = IT.filter(function (t) { return t.lv === k; }); if (!L.length) return;
          h += '<section class="dl-card bx-aula bx-nv nv-' + NIVS[k][0] + " a-" + b.c + '" data-nv="' + k + '"><header><div><p class="vk">Nível ' + (k + 1) + " de 3 · " + pl(L.length, "exercício") + '</p><h3>' + NIVS[k][1] + '</h3></div><span class="bx-nv-d">' + ["Aplicação direta da definição ou da fórmula, um passo.", "Dois ou três passos, juntando ideias do conteúdo.", "Nível de vestibular: vários passos, interpretação e pegadinhas."][k] + "</span></header>"
            + '<ol class="au-exercicios bx-l">' + L.map(function (t) { var x = t.x, kk = ka(b.c, t.i) + "-" + t.j, est = exEstado(kk) || (rs[t.id] != null ? { s: rs[t.id] } : null); if (est) { if (est.s) ac0++; else er0++; } seq++; return '<li class="exq' + (est ? (est.s ? " fez" : " errou") : "") + '" data-n="' + d2(blkN(b)) + "." + seq + '" data-bx="' + t.id + '" data-exk="' + kk + '" data-gab="' + esc(JSON.stringify(x.gab || { t: "aberta" })) + '" data-exm="1"><a class="ex-de" href="' + aulaUrl(b.c, t.i) + '" title="' + esc(C[b.c].aulas[t.i - 1][0]) + '">Conteúdo ' + aulaCod(b.c, t.i) + "</a><p>" + x.q + "</p>" + exCorpo(x.gab || { t: "aberta" }, x.r, est) + "</li>"; }).join("") + "</ol></section>";
        });
      }
      if (!IT.length) b.aulas.forEach(function (i) {
        var a = C[b.c].aulas[i - 1], L = X[ka(b.c, i)] || [], ok = feita(b.c, i);
        h += '<section class="dl-card bx-aula a-' + b.c + '"><header><div><p class="vk">Conteúdo ' + aulaCod(b.c, i) + (ok ? " · concluído" : "") + "</p><h3>" + esc(a[0]) + '</h3></div><a class="vpill lin" href="' + aulaUrl(b.c, i) + '">Rever a teoria</a></header>'
          + (L.length ? '<ol class="au-exercicios bx-l">' + L.map(function (x, j) { var id = g++, kk = ka(b.c, i) + "-" + j, est = exEstado(kk) || (rs[id] != null ? { s: rs[id] } : null); if (est) { if (est.s) ac0++; else er0++; } return '<li class="exq' + (est ? (est.s ? " fez" : " errou") : "") + '" data-n="' + d2(blkN(b)) + "." + (id + 1) + '" data-bx="' + id + '" data-exk="' + kk + '" data-gab="' + esc(JSON.stringify(x.gab || { t: "aberta" })) + '" data-exm="1"><span class="nv">' + esc(x.nivel || "") + "</span><p>" + x.q + "</p>" + exCorpo(x.gab || { t: "aberta" }, x.r, est) + "</li>"; }).join("") + "</ol>"
            : '<p class="card-p">Este conteúdo ainda não tem lista de exercícios. Os exemplos resolvidos estão no texto do conteúdo.</p>') + "</section>";
      });
      main.innerHTML = h;
      main.addEventListener("pt:ex", function (e) { var id = e.target.getAttribute("data-bx"); if (id == null) return; var oo = LS(); oo.bex = oo.bex || {}; oo.bex[b.k] = oo.bex[b.k] || {}; oo.bex[b.k][id] = e.detail.s; salvaLS(oo); bxConta(b, tot); if (!e.detail.s && !main.querySelector("[data-bxerr]")) main.querySelector(".bx-ban .dl-ban-ac").insertAdjacentHTML("beforeend", '<button class="vpill lin" data-bxerr>Só os que errei</button>'); });
      bxConta(b, tot);
      var ac_ = ac0, er_ = er0;
      resumo({ k: "Resumo do bloco", pose: er_ ? "pensa" : ac_ && ac_ === tot ? "comemora" : "acao", t: ac_ + er_ ? "Você acertou " + ac_ + " e travou em " + er_ + " de " + tot + "." : b.t + ": " + pl(tot, "exercício") + " em " + pl(b.aulas.length, "conteúdo") + ".", itens: [er_ ? "Volta nos que travou: o filtro \"Só os que errei\" deixa só eles na tela." : "Resolve no papel, digita a resposta e confere: você tem duas tentativas antes de ver o gabarito.", "Travou de vez? \"Rever a teoria\" abre o conteúdo daquele exercício.", b.q ? "Depois, treina com " + pl(Math.min(15, b.q), "questão", "questões") + " de múltipla escolha." : "Cada resposta conferida entra no gráfico de acertos em Meu desempenho."] });
      if (er_) main.querySelector(".bx-ban .dl-ban-ac").insertAdjacentHTML("beforeend", '<button class="vpill lin" data-bxerr>Só os que errei</button>');
      if (QS.get("errei") && er_) setTimeout(function () { var be = main.querySelector("[data-bxerr]"); if (be && !be.classList.contains("on")) be.click(); }, 60);  // V34: veio da revanche
      main.onclick = function (ev) {
        var nf = ev.target.closest("[data-nvf]"); if (nf) { var v_ = nf.getAttribute("data-nvf"); main.querySelectorAll("[data-nvf]").forEach(function (x) { x.classList.toggle("on", x === nf); }); main.querySelectorAll(".bx-nv").forEach(function (sc) { sc.hidden = v_ !== "" && sc.getAttribute("data-nv") !== v_; if (!sc.hidden) { sc.querySelectorAll(".j-rev").forEach(function (x) { x.classList.remove("j-rev", "j-rev-on"); }); sc.classList.remove("j-rev", "j-rev-on"); sc.classList.remove("nv-in"); void sc.offsetWidth; sc.classList.add("nv-in"); } }); return; }
        var fe = ev.target.closest("[data-bxerr]"); if (fe) { var on_ = fe.classList.toggle("on"); fe.textContent = on_ ? "Mostrar todos" : "Só os que errei"; main.querySelectorAll(".bx-l .exq").forEach(function (li) { li.hidden = on_ && !li.classList.contains("errou"); }); main.querySelectorAll(".bx-aula").forEach(function (sc) { sc.hidden = on_ && !sc.querySelector(".exq.errou"); }); return; }
        var z = ev.target.closest("[data-bxr]"); if (!z) return;
        var li = z.closest("[data-bx]"), id = li.getAttribute("data-bx"), v = +z.getAttribute("data-bxr"), oo = LS();
        oo.bex = oo.bex || {}; oo.bex[b.k] = oo.bex[b.k] || {}; oo.bex[b.k][id] = v; salvaLS(oo);
        li.querySelectorAll("[data-bxr]").forEach(function (x) { x.classList.toggle("on", x === z); x.classList.toggle("no", x === z && !v); });
        li.classList.toggle("fez", !!v); li.classList.toggle("errou", !v); bxConta(b, tot);
      };
    }).catch(erro);
  }
  function modIni(c, i) { return C[c].modulos[modDe(c, i)].ini; }
  function bxConta(b, tot) { var rs = (LS().bex || {})[b.k] || {}, n = main.querySelector(".bx-l") ? main.querySelectorAll(".bx-l .exq.fez, .bx-l .exq.errou").length : Object.keys(rs).length, el = document.getElementById("bx-n"); if (el) el.innerHTML = n + "<small>/" + tot + "</small>"; var br = document.getElementById("bx-bar"); if (br) br.style.width = (tot ? Math.round(100 * n / tot) : 0) + "%"; }
  // 18/12 · TREINO interativo (estilo Duolingo, motor em escola.js): itens "treino" de cada aula da Educação Básica, num treino.json só
  var TRJ = null;
  function trJson() { return TRJ ? Promise.resolve(TRJ) : fetch(R + "treino.json?" + ((document.querySelector('script[src*="pt.js?v="]') || {}).src || "").split("?")[1]).then(function (r) { return r.json(); }).then(function (j) { TRJ = j; return j; }).catch(function () { return {}; }); }
  var TR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>';
  function trItens(chaves, X) { var L = []; chaves.forEach(function (k) { (X[k] || []).forEach(function (it, j) { var c = JSON.parse(JSON.stringify(it)); c._k = k + ":" + j; L.push(c); }); }); return L; }
  function trRegistra(it, ok) { var o = LS(); o.trErr = o.trErr || {}; if (ok) { if (o.trErr[it._k]) o.trErr[it._k] = Math.max(0, o.trErr[it._k] - 1); } else o.trErr[it._k] = (o.trErr[it._k] || 0) + 1; salvaLS(o); }
  function trGuarda(k, r) { var o = LS(); o.trFeito = o.trFeito || {}; var a = o.trFeito[k] || {}; o.trFeito[k] = { n: (a.n || 0) + 1, prec: Math.max(a.prec || 0, r.prec), xp: (a.xp || 0) + r.xp, dia: dia() }; o.trXp = (o.trXp || 0) + r.xp; salvaLS(o); }
  function trEmbaralha(L, n) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return n ? L.slice(0, n) : L; }
  function trArte(L) {  // três peças do próprio treino (de um "montar"), para o card mostrar o que vem pela frente
    var m = (L || []).filter(function (x) { return x.tipo === "montar" && x.tiles && x.tiles.every(function (t) { return String(t).length < 14; }); })[0], p = m ? m.r.slice(0, 3) : [];
    if (p.length < 3) p = ["\\(\\tfrac{3}{4}\\)", "+", "x"];
    return '<div class="tr-arte" aria-hidden="true">' + p.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>";
  }
  function trCard(id, k, tit, sub, chips, bt, L) { return '<div class="tr-card" id="' + id + '">' + trArte(L) + '<div class="tr-tx"><p class="tr-k">' + k + "</p><h3>" + tit + "</h3><p>" + sub + '</p><div class="tr-chips">' + chips.join("") + '</div><button type="button" class="dz-bt" data-tr="' + id + '">' + bt + ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></div></div>'; }
  function treinoNaAula(main) {
    var sec = main.querySelector(".au-exercicios") || main.querySelector(".au-teste"); if (!sec || !window.EN_MISSAO || !EN_MISSAO.treino) return;
    var k = aulaK();
    trJson().then(function (X) {
      var L = X[k]; if (!L || !L.length || document.getElementById("tr-aula")) return;
      var f = (LS().trFeito || {})[k], min = Math.max(2, Math.round(L.length * .4));
      var tps = {}; L.forEach(function (x) { tps[x.tipo] = 1; });
      sec.querySelector(".au-ph").insertAdjacentHTML("afterend", trCard("tr-aula", "Treino interativo", "Treino rápido", "Monte, arraste e digite. Uma questão por tela, com a resposta na hora.",
        ["<span>" + pl(L.length, "exercício") + "</span>", "<span>uns " + min + " min</span>", "<span>" + pl(Object.keys(tps).length, "tipo") + " de desafio</span>"].concat(f ? ['<span class="ok">✓ Feito ' + f.n + "× · melhor " + f.prec + "%</span>"] : []), f ? "Treinar de novo" : "Começar", L));
      if (window.EN_MISSAO && EN_MISSAO.tex) EN_MISSAO.tex(document.getElementById("tr-aula"));
      document.getElementById("tr-aula").querySelector("[data-tr]").onclick = function () {
        EN_MISSAO.treino(trItens([k], X), { titulo: C[AC].aulas[AI - 1][0], registra: trRegistra, fim: function (r) {
          trGuarda(k, r); var o_ = LS(), jaLuz = (o_.trLuz || {})[k], ganha = !jaLuz && r.prec >= 70;
          if (ganha) { o_.trLuz = o_.trLuz || {}; o_.trLuz[k] = 1; salvaLS(o_); ganhaLuz(10).catch(function () {}); }
          salvaAula(function (st) { st.pv = st.pv || {}; st.pv.treino = 1; });
          return ganha ? "+10 de luz pelo treino deste conteúdo" : jaLuz ? "" : "Acerte 70% para ganhar +10 de luz";
        }, saiu: function () { var c = document.getElementById("tr-aula"); if (c) c.remove(); treinoNaAula(main); } });
      };
    });
  }
  function treinoRevisao() {  // prática espaçada: mistura exercícios das aulas já estudadas, priorizando os que a pessoa errou
    return trJson().then(function (X) {
      var o = LS(), feitas = Object.keys(o.aula || {}).filter(function (k) { return X[k]; }), L = trItens(feitas, X), er = o.trErr || {};
      L.forEach(function (it) { it._p = (er[it._k] || 0) * 3 + Math.random() * 2; }); L.sort(function (a, b) { return b._p - a._p; });
      return { n: feitas.length, L: L.slice(0, 12) };
    });
  }
  function treinaBloco(k) {
    var b = typeof k === "object" ? k : blocoPor(k); if (!b) return;
    banco().then(function (bb) {
      var L = []; (b.pares || b.aulas.map(function (i) { return [b.c, i]; })).forEach(function (p_) { var kk = ka(p_[0], p_[1]); if (bb[kk]) bb[kk].q.forEach(function (q) { L.push({ k: kk, q: q }); }); });
      if (!L.length) return toast("Este bloco ainda não tem questões");
      for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; }
      window.scrollTo(0, 0); roda(L.slice(0, 15), "tutorado", "Treino · " + b.t);
    }).catch(erro);
  }

  // ---------- 19/12 (V25): página de acesso: login com Google + planos e valores (preços de lançamento; pagamento ainda não ativo)
  var GSVG = '<svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.1 6.6 3.6 9 3.6z"/></svg>';
  function acesso() {
    trilha([["Início", R], ["Entrar e planos"]]);
    var na = DISC_TODAS.filter(function (d) { return ASTRO_LIVRE || d.c !== "observacao"; }).length, nl = ORD.reduce(function (s, c) { return s + (c === "observacao" && !ASTRO_LIVRE ? 0 : C[c].aulas.length); }, 0), nex = 3972, nAst = C.observacao ? C.observacao.aulas.length : 0;
    var ok = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var li = function (L) { return "<ul>" + L.map(function (t) { return "<li>" + ok + "<span>" + t + "</span></li>"; }).join("") + "</ul>"; };
    var cta = eu ? '<a class="vpill ac-go" href="' + R + '">Ir para a plataforma ' + ICV.seta + "</a>" : '<button class="bt bt-g ac-g" data-entrar>' + GSVG + "Entrar com Google</button>";
    var h = '<section class="ac-hero"><div class="ac-hero-t"><span class="ac-logo">' + LOGO.h + '</span><p class="vk">Astra Academy · Estrela Negra</p><h1>Física e matemática, <em>do básico ao fim da graduação</em></h1>'
      + "<p>Conteúdos curtos com texto, exemplo resolvido, exercício com correção na hora e teste rápido. Você entra com a sua conta Google, sem senha nova, e o progresso fica salvo em qualquer aparelho.</p>"
      + '<div class="ac-cta">' + cta + '<a class="vpill lin" href="#planos">Ver planos e valores</a></div>'
      + (eu ? '<p class="ac-eu">Você está conectado como <b>' + esc(eu.displayName || eu.email || "aluno") + "</b>.</p>" : '<p class="ac-eu">Só usamos seu nome e foto para o ranking da turma. Dá para apagar tudo depois.</p>') + "</div>"
      + '<ul class="ac-n"><li><b>' + na + "</b><span>disciplinas</span></li><li><b>" + nl + "</b><span>conteúdos</span></li><li><b>" + nex.toLocaleString("pt-BR") + '</b><span>exercícios com correção</span></li><li>' + (ASTRO_LIVRE ? "<b>" + nAst + "</b><span>aulas de astronomia</span>" : "<b>+1</b><span>curso de astronomia à parte</span>") + "</li></ul></section>";
    h += '<section class="ac-planos" id="planos"><div class="ac-cab"><div><p class="vk">Planos</p><h2>Escolha como estudar</h2><p>Preços de lançamento. Por enquanto o acesso é por convite e sem cobrança; quando os planos abrirem, quem já estuda aqui garante o valor de lançamento.</p></div>'
      + '<div class="ac-per" role="radiogroup" aria-label="Período"><button role="radio" aria-checked="false" data-acp="m">Mensal</button><button role="radio" aria-checked="true" class="on" data-acp="a">Anual <small>−33%</small></button></div></div>';
    h += '<div class="ac-g">'
      + '<article class="ac-p"><p class="ac-k">Grátis</p><p class="ac-v"><b>R$ 0</b></p><p class="ac-s">Para conhecer a plataforma.</p>' + li(["O 1º conteúdo de cada disciplina", "Exercícios com correção nessas conteúdos", "Ranking e conquistas", "Flashcards do dia"]) + (eu ? '<a class="vpill lin" href="' + R + '">Continuar grátis</a>' : '<button class="vpill lin" data-entrar>Começar grátis</button>') + "</article>"
      + '<article class="ac-p ac-dest"><span class="ac-tag">Mais escolhido</span><p class="ac-k">Estudante</p><p class="ac-v" data-acv="34,90|23,25"><b>R$ <span>23,25</span></b><small>/mês</small></p><p class="ac-s" data-acs="cobrado por mês, cancele quando quiser|R$ 279 por ano, à vista ou em até 12×">R$ 279 por ano, à vista ou em até 12×</p>'
      + li(["Todas as " + nl + " conteúdos e disciplinas", "Todos os exercícios, com gráfico de desempenho", "Simulados, trilhas e plano de estudos", "Laboratório com simuladores", "Certificado por disciplina"]) + '<button class="vpill" data-assinar="estudante">Assinar</button></article>'
      + '<article class="ac-p"><p class="ac-k">Estudante de escola pública</p><p class="ac-v" data-acv="17,45|11,58"><b>R$ <span>11,58</span></b><small>/mês</small></p><p class="ac-s" data-acs="metade do preço, cobrado por mês|R$ 139 por ano, metade do preço">R$ 139 por ano, metade do preço</p>'
      + li(["Tudo do plano Estudante", "Para quem estuda em escola ou universidade pública, ou tem ProUni ou Fies", "Comprovante de matrícula uma vez por ano"]) + '<button class="vpill lin" data-assinar="publica">Pedir o desconto</button></article>'
      + "</div>"
      + '<article class="ac-p ac-extra"' + (ASTRO_LIVRE ? " hidden" : "") + '><div><p class="ac-k">Curso à parte</p><h3>Astronomia e Astrofísica</h3><p class="ac-s">' + nAst + ' conteúdos do céu a olho nu à cosmologia: astronomia de posição, mecânica celeste, estrelas, galáxias e relatividade geral. Compra separada, para somar a qualquer plano.</p></div>'
      + '<div class="ac-extra-v"><p class="ac-v" data-acv="14,90|9,92"><b>R$ <span>9,92</span></b><small>/mês</small></p><p class="ac-s" data-acs="cobrado por mês|R$ 119 por ano, à vista ou em até 12×">R$ 119 por ano, à vista ou em até 12×</p><a class="vpill lin" href="' + R + 'cursos/#c-observacao">Ver o curso</a></div></article>'
      + "</section>";
    h += '<section class="ac-esc"><div class="ac-esc-t"><p class="vk">Escolas e cursinhos</p><h2>Assine para os seus alunos</h2><p>A escola compra as vagas e cada aluno entra com o Google da escola ou o próprio. O professor acompanha a turma num painel só.</p>'
      + li(["Painel do professor com turmas, progresso e assuntos fracos", "Listas e simulados montados a partir do banco de exercícios", "Relatório mensal por turma para a coordenação", "Acesso de professores incluso, sem custo extra"]) + "</div>"
      + '<div class="ac-esc-f"><table class="ac-tb"><thead><tr><th>Alunos</th><th>Por aluno / mês</th></tr></thead><tbody>'
      + "<tr><td>50 a 149</td><td><b>R$ 19,90</b></td></tr><tr><td>150 a 499</td><td><b>R$ 16,90</b></td></tr><tr><td>500 a 999</td><td><b>R$ 14,90</b></td></tr><tr><td>1.000 ou mais, redes e prefeituras</td><td><b>sob consulta</b></td></tr></tbody></table>"
      + '<p class="ac-tb-n">Contrato anual a partir de 50 alunos, cobrado por boleto com nota fiscal. Implantação de R$ 1.500 (turmas, painel e formação dos professores), isenta no pagamento anual à vista. Escolas públicas têm 30% de desconto.</p><button class="vpill" data-assinar="escola">Quero para a minha escola</button></div></section>';
    h += '<section class="ac-faq"><p class="vk">Dúvidas</p><h2>Perguntas frequentes</h2>' + [
      ["Por que entrar com o Google?", "É mais rápido e seguro: você não cria senha nova, e o seu progresso (conteúdos, exercícios, conquistas) fica salvo na sua conta e aparece em qualquer aparelho."],
      ["Já posso pagar?", "Ainda não. Por enquanto o acesso é por convite e sem cobrança. Quando os planos abrirem, quem já estuda aqui recebe o preço de lançamento."],
      ["Posso cancelar quando quiser?", "Sim. No mensal você cancela a qualquer momento; no anual, o acesso continua até o fim do período pago."],
      ["Como funciona o desconto de escola pública?", "Você envia o comprovante de matrícula (escola, universidade pública, ProUni ou Fies) uma vez por ano e paga metade do preço."],
      ["Como funciona para escolas e cursinhos?", "A escola contrata as vagas por um ano, a partir de 50 alunos, e recebe o painel do professor com turmas, progresso e relatórios. Muitas escolas incluem a plataforma no material didático da mensalidade. Fale com a gente pelo botão Quero para a minha escola."],
      ["Os exercícios têm correção?", "Têm. Você digita a resposta, a plataforma confere na hora, mostra o gabarito e a resolução, e soma os acertos e erros no seu desempenho."]
    ].map(function (q) { return "<details><summary>" + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("") + "</section>";
    main.innerHTML = h;
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-acp]");
      if (b) { var an = b.getAttribute("data-acp") === "a"; main.querySelectorAll("[data-acp]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
        main.querySelectorAll("[data-acv]").forEach(function (v) { v.querySelector("span").textContent = v.getAttribute("data-acv").split("|")[an ? 1 : 0]; });
        main.querySelectorAll("[data-acs]").forEach(function (v) { v.textContent = v.getAttribute("data-acs").split("|")[an ? 1 : 0]; }); return; }
      b = e.target.closest("[data-assinar]");
      if (b) toast(b.getAttribute("data-assinar") === "escola" ? "Anotado! O contato com escolas abre junto com a cobrança. Por enquanto a turma pode usar tudo de graça." : "A cobrança ainda não está ativa: por enquanto o acesso é por convite e sem custo.");
    });
    // sem cartão de resumo aqui: a página já é uma vitrine
  }
  function desenha() {
    if (VIVO) setTimeout(snapGuarda, 0);
    desenhaBarra();
    var grid = document.querySelector(".pt-grid");
    if (PG === "acesso") { lado.innerHTML = ""; grid.classList.add("so"); acesso(); navCelular(); return; }
    if (!eu) { lado.innerHTML = ""; grid.classList.add("so"); trilha([["Entrar"]]); return gate(); }
    if (!LIB) { lado.innerHTML = ""; grid.classList.add("so"); trilha([["Acesso"]]); return aguarda(); }
    if (souAdm()) { var nv = document.querySelector(".pt-nav"); if (nv && !nv.querySelector(".pt-nav-adm")) { var o = nv.querySelector(".pt-orion"), h = '<span class="pt-nav-g">Administração</span><a class="pt-nav-adm' + (PG === "admin" ? " on" : "") + '" href="' + R + 'admin/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"/></svg>Liberar acessos</a>'; if (o) o.insertAdjacentHTML("beforebegin", h); else nv.insertAdjacentHTML("beforeend", h); } }
    if (PG === "admin") { grid.classList.add("so"); adminPg(); navCelular(); return; }
    if (PG === "aula") grid.classList.remove("so");
    ajustaAstro();
    if ((PG === "aula" || PG === "disciplina") && B.getAttribute("data-curso") === "observacao" && !temAstro()) { grid.classList.add("so"); lado.innerHTML = ""; astroVenda(); navCelular(); return; }
    ({ inicio: inicio, disciplinas: disciplinas, disciplina: disciplina, aula: aula, cursos: cursos, plano: plano, vestibulares: vestibulares, trilhas: trilhas, desempenho: desempenho, questoes: questoes, exercicios: exercicios, flashcards: flashcards, ranking: rankingPg, bibliografia: bibliografia, oficiais: oficiais, laboratorio: laboratorio, arcade: arcade, jornada: jornada, conquistas: conquistas, glossario: glossario, certificado: certificado, formulario: formulario }[PG] || inicio)();
    navCelular();
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.target.closest("input,textarea,select") || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var k = ev.key.toLowerCase(), n = "12345".indexOf(k) >= 0 ? +k - 1 : "abcde".indexOf(k), b;
    if (n >= 0 && (b = document.querySelectorAll(".alt[data-alt]:not([disabled])")[n])) { b.click(); return; }
    if (k === "enter" && (b = document.querySelector("[data-prox]"))) { ev.preventDefault(); b.click(); return; }
    if (k === " " && (b = document.querySelector(".fc3[data-virar]"))) { ev.preventDefault(); b.click(); return; }
    if ("123".indexOf(k) >= 0 && k && (b = document.querySelector('.fc-bt:not([hidden]) [data-nota="' + (+k - 1) + '"]'))) b.click();
  });

  document.addEventListener("click", function (ev) {
    var z;
    if ((z = ev.target.closest(".modo"))) { document.querySelectorAll(".modo").forEach(function (b) { b.classList.toggle("on", b === z); }); return; }
    if ((z = ev.target.closest(".chip[data-disc]"))) { z.classList.toggle("on"); return; }
    if ((z = ev.target.closest("[data-qn]"))) { document.getElementById("qtd").textContent = z.getAttribute("data-qn"); document.querySelectorAll("[data-qn]").forEach(function (b) { b.classList.toggle("on", b === z); }); return; }
    if ((z = ev.target.closest("[data-qtd]"))) { var el = document.getElementById("qtd"), v = +el.textContent + (z.getAttribute("data-qtd") === "+" ? 5 : -5); el.textContent = Math.max(5, Math.min(60, v)); return; }
    if (ev.target.closest("[data-comecar]")) return montaExame();
    if ((z = ev.target.closest(".alt[data-alt]"))) return responde(+z.getAttribute("data-alt"));
    if (ev.target.closest("[data-prox]")) { EX.i++; scrollTo(0, 0); return EX.i < EX.L.length ? questao() : fimExame(); }
    if ((z = ev.target.closest("[data-fc]"))) return comecaFC(z.getAttribute("data-fc"));
    if (ev.target.closest("[data-virar]")) { document.querySelector(".fc3").classList.add("v"); document.querySelector(".fc-bt").hidden = false; var fv = document.querySelector(".fc3-vira"); if (fv) fv.hidden = true; return; }
    if ((z = ev.target.closest("[data-nota]"))) return nota(+z.getAttribute("data-nota"));
    if ((z = ev.target.closest(".cd"))) { z.classList.toggle("v"); return; }
    if ((z = ev.target.closest(".alt[data-qa]"))) return marcaQuiz(+z.closest(".qz-i").getAttribute("data-qi"), +z.getAttribute("data-qa"));
    // 16/12: boas-vindas, desafio, aula guiada, laboratório e menu do celular
    if ((z = ev.target.closest("[data-obm]"))) { document.querySelectorAll("[data-obm]").forEach(function (b) { b.classList.toggle("on", b === z); }); return; }
    if (ev.target.closest("[data-ob-ok]")) { var om = document.querySelector("[data-obm].on"), oy = document.querySelector(".pt-modal [data-an].on"); if (!oy) return; var ya = anoI(oy.getAttribute("data-an")).y, oo = LS(); oo.perfil = { obj: ANO_AR[ya] ? (ya === "observacao" ? "astro" : "grad") : ya < 10 ? "fund" : "vest", d: dia(), ano: ya }; oo.meta = om ? +om.getAttribute("data-obm") : 30; salvaLS(oo); fechaModal(); toast("Pronto: a plataforma abre em " + anoI(ya).l); return desenha(); }
    if (ev.target.closest("[data-ob-pula]")) { var op = LS(); if (!op.perfil) { op.pulouOb = 1; salvaLS(op); } return fechaModal(); }
    if (ev.target.closest("[data-ob-abre]")) return onboarding(true);
    if (ev.target.closest("[data-fecha]") || ev.target.classList.contains("pt-modal")) return fechaModal();
    if ((z = ev.target.closest("[data-dz]"))) return respondeDesafio(+z.getAttribute("data-dz"));
    if ((z = ev.target.closest("[data-exr]"))) { var bx = z.closest("[data-ex]"), ei = +bx.getAttribute("data-ex"), ev_ = +z.getAttribute("data-exr"); bx.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b === z); b.classList.toggle("no", b === z && !ev_); }); var eq_ = bx.closest(".exq"); if (eq_) { eq_.classList.toggle("fez", !!ev_); eq_.classList.toggle("errou", !ev_); } return salvaAula(function (s_) { s_.ex = s_.ex || {}; s_.ex[ei] = ev_; }); }
    if (ev.target.closest("[data-qz-refaz]")) { salvaAula(function (s_) { s_.qz = {}; }); var dq = document.getElementById("pt-dados"); if (dq) { extrasAula(); notaQuiz(); } return; }
    if ((z = ev.target.closest("[data-abre-sim]"))) return abreSim(z.getAttribute("data-abre-sim"));
    if (ev.target.closest("[data-fecha-sim]")) { document.getElementById("sim-v").innerHTML = ""; document.querySelectorAll(".sim-c.on").forEach(function (c) { c.classList.remove("on"); }); history.replaceState(null, "", location.pathname); return; }
    if (ev.target.closest("[data-mais]") || ev.target.id === "pt-gaveta") { var gv = document.getElementById("pt-gaveta"); gv.hidden = !gv.hidden; document.body.classList.toggle("sem-rolar", !gv.hidden); return; }
    if (ev.target.id === "pt-gaveta") { ev.target.hidden = true; document.body.classList.remove("sem-rolar"); return; }
    if (ev.target.closest("[data-foco]")) return foco(true);
    if ((z = ev.target.closest("[data-qe]"))) { var qe = z.getAttribute("data-qe"); document.querySelectorAll(".chip[data-disc]").forEach(function (b) { var dd = b.getAttribute("data-disc").split(":"); b.classList.toggle("on", etapaDe(C[dd[0]].modulos[+dd[1]]) === qe); }); return; }
    if ((z = ev.target.closest("[data-an]"))) { var yz = z.getAttribute("data-an"); if (z.closest(".pt-modal")) { z.closest(".an-regua").querySelectorAll("[data-an]").forEach(function (b) { b.classList.toggle("on", b === z); b.setAttribute("aria-pressed", b === z); }); document.querySelector("[data-ob-ok]").disabled = false; return; } return anoVai(yz); }
    if ((z = ev.target.closest("[data-anar]"))) { AN.ar = z.getAttribute("data-anar"); return anoCorpo(""); }
    if ((z = ev.target.closest("[data-anmeu]"))) { var ym = z.getAttribute("data-anmeu"); anoSalva(ym); document.getElementById("an-reg").innerHTML = anoRegua(AN.y, AN.tipo); anoCorpo(""); return toast(ANO_AR[ym] ? anoI(ym).l + " é a sua área agora" : "Pronto: a plataforma abre no " + anoI(ym).l); }
    if ((z = ev.target.closest("[data-ansim]"))) { var ys = z.getAttribute("data-ansim"), ps = []; anoAulas(ys).forEach(function (g) { g.L.forEach(function (i) { ps.push([g.c, i]); }); }); return treinaBloco({ t: anoI(ys).l, pares: ps }); }
    if ((z = ev.target.closest("[data-antr]"))) { var yt = z.getAttribute("data-antr"), ks = []; anoAulas(yt).forEach(function (g) { g.L.forEach(function (i) { ks.push(ka(g.c, i)); }); }); trJson().then(function (X) { var L = trItens(ks, X); if (!L.length) return toast("O treino deste ano ainda não carregou"); EN_MISSAO.treino(trEmbaralha(L, 15), { titulo: anoI(yt).l, registra: trRegistra, fim: function (r) { trGuarda("ano:" + yt, r); } }); }); return; }
    if ((z = ev.target.closest("[data-xq]"))) return treinaBloco(z.getAttribute("data-xq"));
    if ((z = ev.target.closest("[data-trbl]"))) { var bk_ = z.getAttribute("data-trbl"), bb_ = blocoPor(bk_); bk_ = bk_.split("|")[0]; if (bb_) trJson().then(function (X) { EN_MISSAO.treino(trEmbaralha(trItens(bb_.aulas.map(function (i) { return ka(bb_.c, i); }), X), 15), { titulo: bb_.t, registra: trRegistra, fim: function (r) { trGuarda("bl:" + bk_, r); } }); }); return; }
    if ((z = ev.target.closest("[data-fot]"))) return foAba(z.getAttribute("data-fot"));
    if ((z = ev.target.closest("[data-fonv]"))) { document.querySelectorAll("[data-fonv]").forEach(function (b) { b.classList.toggle("on", b === z); }); return foFiltra(); }
    if ((z = ev.target.closest("[data-fo-ir]"))) { ev.preventDefault(); var al = document.getElementById(z.getAttribute("data-fo-ir")); if (al) window.scrollTo({ top: al.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); return; }
    var t = ev.target.closest("[data-entrar],[data-comprar],[data-concluir],[data-apagar],[data-sair]"); if (!t) return;
    if (t.hasAttribute("data-comprar")) return comprar(t.getAttribute("data-comprar"), t);
    if (t.hasAttribute("data-entrar")) entrar();
    else if (t.hasAttribute("data-concluir")) concluir(AC, AI, t);
    else if (t.hasAttribute("data-apagar")) apagar();
    else if (t.hasAttribute("data-sair")) auth.signOut();
  });
  var notaT = 0;
  document.addEventListener("input", function (ev) {
    if (ev.target.id === "pt-nota") { clearTimeout(notaT); var v = ev.target.value; notaT = setTimeout(function () { salvaAula(function (s_) { s_.nota = v; }); var st = document.getElementById("pt-nota-s"); if (st) st.textContent = "Salvo"; }, 500); }
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { fechaModal(); var gv = document.getElementById("pt-gaveta"); if (gv && !gv.hidden) { gv.hidden = true; document.body.classList.remove("sem-rolar"); } } });
  document.addEventListener("input", function (ev) { if (ev.target.id === "pt-busca-g") buscaG(ev.target.value); });
  document.addEventListener("focusout", function (ev) { if (ev.target.id === "pt-busca-g") setTimeout(function () { document.getElementById("pt-busca-r").hidden = true; }, 200); });

  // V39 (21/12): atalhos nos exercícios. J/K trocam de exercício, R abre a resolução; Enter confere (já era do formulário).
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var L = [].filter.call(document.querySelectorAll(".exq"), function (x) { return x.offsetParent; }); if (!L.length) return;
    var t = ev.target, emCampo = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName), noEx = t && t.closest && t.closest(".exq"), k = ev.key.toLowerCase();
    if (emCampo && !(noEx && (ev.key === "ArrowDown" || ev.key === "ArrowUp"))) return;
    var passo = k === "j" || ev.key === "ArrowDown" ? 1 : k === "k" || ev.key === "ArrowUp" ? -1 : 0;
    var at = noEx || L.filter(function (x) { var r = x.getBoundingClientRect(); return r.bottom > innerHeight * .3; })[0] || L[0];
    if (passo) {
      if (!emCampo && ev.key.indexOf("Arrow") === 0) return;
      var i = L.indexOf(at), n = noEx ? L[i + passo] : (passo > 0 ? at : L[i - 1]); if (!n) return; ev.preventDefault();
      n.scrollIntoView({ behavior: "smooth", block: "center" }); var inp = n.querySelector(".exa input:not([disabled])"); if (inp) setTimeout(function () { inp.focus({ preventScroll: true }); }, 350); else { n.setAttribute("tabindex", "-1"); n.focus({ preventScroll: true }); }
    } else if (k === "r" && at) { var dt = at.querySelector(".exa-res"); if (dt) { ev.preventDefault(); dt.open = !dt.open; } }
  });
  // ---------- V45 (22/12): página "macia". Cada aba é uma página nova; antes ela esperava Firebase, login, acesso e dados
  // (várias idas à rede) para desenhar, e o conteúdo entrava piscando. Agora desenha na hora com o último retrato salvo
  // neste aparelho (só para a mesma conta já liberada) e confere em segundo plano: só redesenha se algo mudou.
  // db provisório: grava a cadeia de chamadas (collection().orderBy().limit().get()) e repete no Firestore real quando ele chegar
  function dbTarde(c) {
    return new Proxy(function () {}, {
      get: function (t, k) { if (k === "then") return undefined; return dbTarde(c.concat([[k]])); },
      apply: function (t, th, a) {
        var cc = c.slice(); cc[cc.length - 1] = [cc[cc.length - 1][0], a]; var ult = cc[cc.length - 1][0];
        if (["get", "set", "update", "delete", "commit", "onSnapshot"].indexOf(ult) < 0) return dbTarde(cc);
        return DB_P.then(function (real) { var o = real; cc.forEach(function (x) { o = x[1] ? o[x[0]].apply(o, x[1]) : o[x[0]]; }); return o; });
      }
    });
  }
  function snapLimpa() { try { localStorage.removeItem(SNAPK); } catch (e) {} }
  function snapGuarda() {
    if (!VIVO || !eu || !LIB || !ST || !eu.uid || ST.prog == null) return;
    try { localStorage.setItem(SNAPK, JSON.stringify({ v: 1, uid: eu.uid, email: eu.email || "", nome: eu.displayName || "", foto: eu.photoURL || "", ver: eu.emailVerified !== false, st: ST })); } catch (e) {}
  }
  function vivo() {
    if (VIVO) return; VIVO = true; snapGuarda();
    if (FILA && document.contains(FILA)) { var f = FILA; FILA = null; setTimeout(function () { f.click(); }, 0); }
  }
  // enquanto o Firebase não chega, botões que gravam esperam (o clique é repetido assim que ele chegar)
  document.addEventListener("click", function (ev) {
    if (VIVO || !SNAP_ON) return;
    var b = ev.target.closest && ev.target.closest("[data-concluir],[data-comprar],[data-apagar],[data-sair],[data-entrar],.alt[data-alt],[data-nota],[data-prox],.exa button,[data-reconf]");
    if (!b) return; ev.preventDefault(); ev.stopImmediatePropagation(); FILA = b; b.classList.add("pt-espera-fb");
  }, true);
  addEventListener("pagehide", snapGuarda);
  try { cenaMonta(); } catch (e) { CENA = null; document.documentElement.classList.remove("cn-html"); document.body.classList.remove("cena"); console.warn("cena:", e); }
  if (SNAP_ON) {
    db = dbTarde([]);  // leituras feitas no desenho (ranking, pódio) esperam o Firestore de verdade
    eu = { uid: SNAP.uid, email: SNAP.email, displayName: SNAP.nome, photoURL: SNAP.foto, emailVerified: SNAP.ver };
    LIB = true; ST = SNAP.st; ST.prog = ST.prog || {}; ST.prog.aulas = ST.prog.aulas || {}; ST.prog.dias = ST.prog.dias || []; ST.mat = ST.mat || {};
    SNAP_J = JSON.stringify(ST);
    document.documentElement.classList.add("pt-ok", "pt-cache");  // sem animação de entrada: a página já nasce pronta
    try { desenha(); } catch (e) { SNAP_FALHOU = true; console.warn("retrato:", e); }
    setTimeout(function () { if (!VIVO) vivo(); }, 15000);  // sem rede: não deixa botão preso para sempre
  }
})();

/* V86 (29/12): troca de página sem piscar.
   A página nova entra pronta por cima da antiga; topo, menu e guia ficam parados; o próximo endereço é adiantado ao encostar no link. */
(function () {
  var H = document.documentElement, K = "pt_menu_y", feito = false;
  function menu() {  // o menu lateral continua onde estava
    var n = document.querySelector(".pt-nav"); if (!n) return;
    try { var y = sessionStorage.getItem(K); if (y !== null) n.scrollTop = +y; } catch (e) {}
    var a = n.querySelector("a.on");
    if (a && n.scrollHeight > n.clientHeight) { var r = a.getBoundingClientRect(), q = n.getBoundingClientRect(); if (r.top < q.top + 8) n.scrollTop -= q.top - r.top + 60; else if (r.bottom > q.bottom - 8) n.scrollTop += r.bottom - q.bottom + 60; }
    H.classList.add("menu-ok");
  }
  function guarda() { var n = document.querySelector(".pt-nav"); if (n) try { sessionStorage.setItem(K, n.scrollTop); } catch (e) {} }
  function chega() { if (feito) return; feito = true; menu(); if (H.classList.contains("pt-cache")) assenta(); }
  function assenta() {
    if (!document.getAnimations) return;
    document.getAnimations().forEach(function (a) {  // as entradas já aparecem no fim; só as contínuas seguem
      try { if (a.effect && isFinite(a.effect.getComputedTiming().endTime) && !(a.effect.pseudoElement || "").startsWith("::view-transition")) a.finish(); } catch (e) {}
    });
  }
  window.PT_ASSENTA = assenta;
  function passando(vt) { if (!vt) return; H.classList.add("pt-vt"); var fim = function () { H.classList.remove("pt-vt"); }; vt.finished.then(fim, fim); }
  addEventListener("pagereveal", function (e) { chega(); passando(e.viewTransition); });
  addEventListener("pageswap", function (e) { guarda(); passando(e.viewTransition); });
  addEventListener("pagehide", guarda);
  if (!("onpagereveal" in window)) requestAnimationFrame(chega);

  var rede = navigator.connection || {}, vistos = {};
  function adianta(a, pr) {
    if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download") || rede.saveData || /2g/.test(rede.effectiveType || "")) return;
    var u; try { u = new URL(a.href); } catch (e) { return; }
    if (u.origin !== location.origin || u.pathname === location.pathname || !/\/$/.test(u.pathname) || vistos[u.pathname]) return;
    vistos[u.pathname] = 1; fetch(u.pathname + u.search, { credentials: "same-origin", priority: pr }).catch(function () { delete vistos[u.pathname]; });
  }
  function toca(e) { adianta(e.target.closest && e.target.closest("a[href]"), "high"); }
  document.addEventListener("pointerover", toca, { passive: true }); document.addEventListener("touchstart", toca, { passive: true }); document.addEventListener("focusin", toca);
  addEventListener("load", function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () { [].slice.call(document.querySelectorAll(".pt-atalhos a,.pt-bnav a")).filter(function (a) { return a.offsetWidth; }).slice(0, 7).forEach(function (a) { adianta(a, "low"); }); }, { timeout: 4000 }); });
})();
