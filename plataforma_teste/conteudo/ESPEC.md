# Conteúdo das disciplinas · Monitoria Exatas (Estrela Negra) · especificação

Plataforma de monitoria para estudantes de Exatas (física, matemática, astronomia), do básico ao fim da graduação.
Cada disciplina vira um arquivo `conteudo/<slug>.json`, lido por `novas_i.py` e pelo `pt.js`.

## Formato do arquivo (JSON válido, UTF-8)

```json
{
  "slug": "calculo-i",
  "resumo": "1 frase sobre o que a disciplina cobre e para quem é.",
  "aulas": [
    {
      "t": "Limites e continuidade",
      "min": 22,
      "intro": "1–2 frases que abrem a aula (o porquê do assunto, onde aparece).",
      "secoes": [
        {"h": "Subtítulo da seção", "p": ["parágrafo", "parágrafo"]}
      ],
      "formulas": [{"f": "lim<sub>x→a</sub> f(x) = L", "d": "o que significa, em 1 linha"}],
      "exemplos": [{"q": "enunciado", "r": "resolução passo a passo"}],
      "erros": ["erro comum e como evitar"],
      "exercicios": [{"nivel": "fácil", "q": "enunciado", "r": "resposta com a resolução curta"}],
      "questoes": [{"q": "enunciado", "alts": ["A", "B", "C", "D", "E"], "c": 2, "com": "comentário: por que a certa é certa e a pegadinha"}],
      "cards": [{"f": "frente (pergunta curta)", "v": "verso (resposta curta)"}],
      "le": "Leitura indicada: livro + capítulo/seção (use os livros da lista do curso).",
      "video": ""
    }
  ]
}
```

## Quantidades por aula
- **5 aulas por disciplina**, em ordem didática, do começo ao fim da disciplina (cobrir a ementa típica de uma universidade brasileira).
- `secoes`: 3 a 4 seções, cada uma com 2 a 3 parágrafos. Texto total da aula ≈ 700–1000 palavras. Explique com intuição primeiro, depois a matemática, depois uma aplicação concreta (de preferência ligada a física/astronomia/engenharia).
- `formulas`: 2 a 5 fórmulas-chave.
- `exemplos`: 2 exemplos resolvidos, passo a passo, com números.
- `erros`: 2 a 3 erros comuns.
- `exercicios`: 3, níveis "fácil", "médio", "difícil", com resposta e resolução curta.
- `questoes`: 4 de múltipla escolha, 5 alternativas, `c` = índice (0–4) da correta (varie a posição), `com` com o comentário.
- `cards`: 5 flashcards curtos (conceito, definição, fórmula, unidade, ordem de grandeza).
- `min`: duração estimada de estudo da aula (15 a 30).

## Estilo e regras
- Português do Brasil, tom de monitor experiente: claro, direto, sem enrolação, sem frases de efeito vazias. Nada de "Neste artigo veremos". Pode usar "você".
- Rigor: física e matemática corretas, unidades no SI, valores numéricos conferidos. Nada inventado; constantes com valores aceitos (CODATA/IAU).
- HTML permitido dentro das strings: `<b>`, `<i>`, `<sub>`, `<sup>`, e fórmulas inline em `<span class="f">…</span>` (fonte mono). Use símbolos Unicode (∫ ∑ √ π θ ω Δ ∂ ∇ → ≈ ≤ ≥ ×  ·). Sem LaTeX, sem Markdown.
- Escape correto de JSON (aspas duplas dentro de string como `\"`). Valide o arquivo com `python3 -c "import json;json.load(open('ARQ'))"` antes de terminar.
- Não usar numeração de episódio nem citar o canal. Não citar Wikipédia nem blogs; leituras só dos livros indicados do curso (lista abaixo) ou de referências clássicas equivalentes.

## Livros do curso (para o campo `le`)
- Física: Halliday/Resnick/Walker (Fundamentos de Física); Moysés Nussenzveig (Curso de Física Básica); Tipler & Llewellyn (Física Moderna); Eisberg & Resnick (Física Quântica); Taylor (Mecânica Clássica); Griffiths (Eletrodinâmica e Mecânica Quântica); Salinas (Introdução à Física Estatística); Feynman (Lições de Física).
- Matemática: Iezzi (Fundamentos de Matemática Elementar); Stewart (Cálculo); Guidorizzi (Um Curso de Cálculo); Boldrini (Álgebra Linear); Strang (Álgebra Linear e Aplicações); Boyce & DiPrima (Equações Diferenciais Elementares); Butkov (Física Matemática); Brown & Churchill (Variáveis Complexas).
- Astronomia: Kepler & Saraiva (Astronomia e Astrofísica, UFRGS); Friaça et al. (Astronomia: uma visão geral do Universo, Edusp); Carroll & Ostlie (An Introduction to Modern Astrophysics); Ryden (Introduction to Cosmology).

## Revisão 08/12 · cursos completos + referências
- Cada disciplina passa a ter **8 aulas** (as 5 que existem + 3 novas no fim, ou intercaladas onde fizer sentido didático) cobrindo a ementa inteira de uma universidade brasileira (USP/Unicamp/UFRJ/UFSCar como modelo). Disciplinas novas: 6 a 8 aulas.
- Texto de cada aula nova: 4 seções, ≈ 1000–1400 palavras, com intuição → matemática → aplicação (engenharia, física, astronomia).
- **Campo novo obrigatório em TODA aula (inclusive as antigas): `"refs"`**, lista de 3 a 5 referências:
  `{"tipo": "livro" | "aberto" | "artigo" | "dados", "t": "Autor(es). Título, vol., ed., editora, ano, cap. N (seções)", "url": "https://..."}`
  - `livro`: livro-texto da lista do curso, sempre com capítulo/seção específicos. Pelo menos 2 por aula. Sem url.
  - `aberto`: material aberto e confiável com url: OpenStax (openstax.org/books/...), MIT OpenCourseWare (ocw.mit.edu/courses/...), Feynman Lectures online (feynmanlectures.caltech.edu), e-Disciplinas/Apostilas de universidades públicas brasileiras, Khan Academy só para o médio.
  - `artigo`/`dados`: artigos revisados por pares (com DOI) ou NASA/ESA/ESO/BIPM/NIST/CODATA/IAU.
  - **Toda url precisa ser conferida (abrir a página e ver que existe e é do assunto). Se não conseguir conferir, deixe sem url.** Nunca Wikipédia, blog ou vídeo de canal.
- Mantenha `le` (leitura principal, 1 linha) e `video: ""`.

## Revisão 08/12 (noite) · ilustrações e revisão
- **Campo novo `figs`** em cada aula: 1 a 2 ilustrações SVG que expliquem de verdade (diagrama de forças, circuito, gráfico de função com eixos e escala, órbita, raio de luz numa lente, histograma, malha de iteração…). Formato:
  `{"s": 0, "svg": "<svg viewBox=\"0 0 640 300\" ...>...</svg>", "leg": "Legenda de 1 frase que diz o que olhar."}` — `s` = índice (0-based) da seção depois da qual a figura entra.
- Regras do SVG: `viewBox` com largura 640 (altura 220–360), sem width/height fixos, fundo transparente, sem <script>, sem imagens externas, sem <style>, sem fontes externas. Traço principal `#1B1726` 1.5px; destaque roxo `#8762F3`; secundárias `#D99A1E` (dourado) e `#3D2A9E` (índigo); preenchimentos leves com fill-opacity ≤ 0.15; texto `font-family="Space Grotesk, sans-serif"` 13–14px `fill="#2A2732"`; setas com <marker>. Estilo minimalista, linhas finas, muito respiro. Gráficos de função: gere os pontos do path com Python (valores corretos), eixos rotulados.
- Confira cada SVG: parseie com `xml.etree.ElementTree.fromstring` e (se possível) renderize com `rsvg-convert`/`cairosvg` para ver se está legível. Nada de texto sobreposto.
- **Revisão**: refaça em Python as contas dos exemplos, exercícios e questões; corrija erros. Aulas com menos de 1000 palavras somando as seções: aprofunde até ~1100–1300 (mais intuição, mais uma aplicação, mais um passo da dedução). Não mude a quantidade nem a ordem das aulas.

## Revisão 08/12 (noite) · matemática em LaTeX (OBRIGATÓRIO)
O Bruno pediu a escrita matemática "como fica no LaTeX". Toda matemática passa a ser TeX, renderizada com KaTeX na geração do site.
- Inline: `\(...\)`  ·  Em destaque (bloco): `\[...\]`. Nunca use `$`. Nada de `<span class="f">` nem de `<sub>/<sup>`/Unicode para matemática.
- Em JSON a barra é escapada (`\\(`), mas escrevendo com Python `json.dump` basta usar strings Python normais: `r"\(\nabla^2 f\)"`.
- `formulas[].f`: TeX em bloco, ex.: `r"\[\nabla^2 f=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial f}{\partial\theta}\right)+\frac{1}{r^2\sin^2\theta}\frac{\partial^2 f}{\partial\varphi^2}\]"`.
- Use `\frac`, `\sqrt`, `\int_a^b`, `\sum`, `\lim_{x\to a}`, `\vec{F}`, `\mathbf{}`, `\,\mathrm{m/s}` para unidades (`\mathrm{}` com espaço fino), `\operatorname{sen}` para seno em português (e `\cos`, `\ln`, `\log`, `\tan` → `\operatorname{tg}`), vírgula decimal como `{,}` (ex.: `9{,}8`).
- Fórmula longa (mais de ~60 caracteres) vai em `\[...\]`, nunca inline. Dentro de \[ \] pode usar `\begin{aligned}...\end{aligned}` para quebrar em linhas.
- Questões, alternativas, cards, exemplos, exercícios e comentários também em TeX.
- Teste cada string com KaTeX: `~/.local/node/bin/node /Users/porciuncula/Desktop/BRUNO/estrela-negra/site/plataforma_teste/katex_check.js ARQ.json` (lista as fórmulas que não compilam). Corrija até dar 0 erros.

## Revisão 16/12 · aulas inseridas e chave estável
O progresso do aluno (Firestore `progresso_teste`, questões e cards) usa a chave `<curso>-<id>`. Por padrão o id é a posição antiga da aula no curso.
**Toda aula nova inserida no meio de uma disciplina precisa de `"id"` fixo no JSON**, maior que o maior id já usado no curso (hoje: Física 88, Matemática 80, Astronomia 40). Sem isso, as chaves das aulas seguintes mudam e os alunos perdem o progresso. Aulas já existentes nunca ganham nem trocam `id`.

## Missões da Educação Básica (campo `missao`, desde 18/12/2026)

Só nas disciplinas da etapa Escola (Fundamental e Médio). O motor é `plataforma_teste/escola.js`; o conteúdo vai em `missao` dentro de cada aula do JSON e é gravado por um script `missoes/<slug>.py` (modelo: `missoes/fracoes-e-numeros-decimais.py`). Confira com `python3 missoes/valida.py <slug>` e com o checador de KaTeX.

Princípios (Brilliant, CRA concreto → desenho → símbolo, prática espaçada): o aluno faz antes de ler tudo; blocos curtos; resposta na hora; errar não tira ponto, só explica. Linguagem de 11 a 17 anos, "você", frases curtas, situações do dia a dia brasileiro (feira, ônibus, futebol, celular, receita, mesada, skate, games em geral sem citar marca). Nada de "EP." nem de piadas forçadas. Matemática SEMPRE em TeX `\( \)`, nunca `$`. Números com vírgula decimal.

```
"missao": {
  "gancho": {"h": "título curto e curioso", "p": "situação-problema de 1 a 3 frases",
             "palpite": {"q": "pergunta", "alts": ["..",".."], "c": 1, "rev": "resposta explicada (aparece no fim, depois do Desafio)"}},
  "sabia": "curiosidade verdadeira de 1 frase (história, natureza, tecnologia)",
  "checks": [ {"apos": 0, ...item}, ... ],      // 2 a nºseções+1 itens; "apos" = índice da seção (0..n-1) depois da qual aparece
  "brinque": [ {"w": "componente", "cfg": {...}, "missao": "objetivo em 1 frase", "dica": "opcional", "fim": "o que a pessoa acabou de ver"} ],  // 1 a 4
  "relampago": [ ...5 a 8 itens, pelo menos 3 tipos diferentes ]
}
```

Itens (`tipo`):
- `escolha` {q, alts[2-5], c, com} · `vf` {q, v: true/false, com} · `numero` {q, r, tol?, un?, com} (aceita "3/4" e vírgula; 2 tentativas)
- `ordem` {q, itens[3-5] JÁ na ordem certa (o motor embaralha), com} · `pares` {q, pares[[esq, dir]] 3-4 pares, lados direitos distintos, com}
- `estima` {q, min, max, passo?, r, tol, un?, com} (régua deslizante: bom para ordem de grandeza)
- `com` é a explicação curta do porquê (sempre). Erros comuns entram como alternativas erradas plausíveis.

Componentes do Brinque (`w` e `cfg`). O alvo nunca pode ser igual ao valor inicial; a missão só conta depois que o aluno mexe.
- `fracao` {forma: "barra"|"pizza", n, alvo:[num,den], exato?, ajustaN?, maxN?, pct?}: pintar partes.
- `reta` {min, max, passo, marcas, alvo, ini?, un?}: levar um ponto até um número (inteiros, decimais, negativos).
- `balanca` {a, b, c}: resolver a·x + b = c tirando pesos dos dois lados (a, b, c inteiros ≥ 0; (c−b)/a inteiro; c ≤ 12).
- `grafico` {tipo: "linear"|"quad"|"exp"|"seno", alvo:{a,b[,c]}, ini?, faixas?:{a:[min,max,passo]}, xr?, yr?}: acertar a curva-alvo com sliders. Padrões: linear a∈[-4,4] passo .5, b∈[-5,5] .5; quad a∈[-2,2] .25, b∈[-4,4] .5, c∈[-5,5] .5; exp a∈[.5,4] .5, b∈[.5,3] .25; seno a∈[0,4] .5, b∈[.5,3] .5, c∈[-3,3] .5. O alvo precisa cair nos passos.
- `retangulo` {alvo:{area?, perim?}, max?}: malha de quadradinhos (área × perímetro).
- `arranjo` {prod, jeitos, max?}: linhas × colunas de bolinhas; achar `jeitos` fatorações diferentes de `prod`.
- `crivo` {ate: 30..100}: crivo de Eratóstenes.
- `receita` {base, alvo, ing:[[nome, qtd, un]], passo?}: escalar uma receita (proporção). qtd·alvo/base precisa cair no passo (padrão 0,5).
- `angulo` {alvo?, trig?: true, max?, passo?}: ângulo no círculo; com trig mostra seno e cosseno. Alvo múltiplo do passo (padrão 5).
- `triangulo` {alvo:{c}} ou {alvo:{a,b}}: Pitágoras com quadrados nos lados (catetos 1..12 inteiros).
- `plano` {pontos:[[x,y],...], lim?: 5}: marcar pontos no plano cartesiano.
- `potencias` {alvo: n}: escala 10^n m do núcleo atômico (−15) ao Universo (26).
- `movimento` {alvo:{s, t}, vmax?, passo?}: escolher v para chegar em s metros em t segundos (s/t múltiplo do passo, padrão 5).
- `forca` {alvo:{a}, mu?, Fmax?, passoF?, mmax?}: F, m e atrito (g = 10). F padrão 0–100 passo 2, m 1–20.
- `queda` {alvo:{v}, hmax?}: altura h (inteira) com v = √(2·10·h) no chão. Ex.: v 10 → h 5; v 20 → h 20; v 30 → h 45.
- `circuito` {alvo:{i}, Umax?, Rmax?}: U (1–24 V) e R (1–60 Ω), I = U/R.
- `termometro` {alvo:{C|F|K}}: °C, °F e K lado a lado (C inteiro de −40 a 120).
- `onda` {alvo:{lambda}, fmax?, passoF?, vmax?, v0?}: λ = v/f (f passo .5, v inteiro).
- `lente` {f, alvo:{pi}, pmax?}: lente convergente, 1/f = 1/p + 1/p' (p inteiro).
- `dados` {n: 1|2|3, meta?}: rolar dados e comparar frequência com probabilidade.

Se nenhum componente servir para uma aula, use 1 componente próximo (ex.: `reta`, `grafico`, `estima` no relâmpago) e capriche nos checks. Não invente componente novo.

## Treino interativo (campo `treino`, estilo Duolingo, desde 18/12/2026)

Lista de 7 a 10 itens por aula da Escola, gravada por `missoes/treino_<slug>.py` (modelo: `missoes/treino_fracoes-e-numeros-decimais.py`). O aluno faz um item por tela: monta, toca, arrasta, digita; aperta Verificar; vê a faixa verde/lilás com `com`; o que errou volta no fim. Confira com `python3 missoes/valida.py --treino <slug>`.

Regras: pelo menos 5 tipos diferentes e pelo menos 5 itens de manipular (montar, lacuna, numero, reta, widget, pares, ordem). Comece fácil e suba a dificuldade. Enunciado curto (uma frase, cabe no celular). Frações, contas e unidades em TeX `\( \)`. `com` explica em 1–2 frases o porquê (aparece acertando ou errando). Use figuras SVG simples quando ajudarem (cores #8762F3 roxo, #D99A1E dourado, #3D2A9E índigo, contorno `currentColor`, viewBox pequeno, sem texto longo dentro).

Tipos (além de `escolha`, `vf`, `numero`, `ordem`, `pares` das missões):
- `escolha` pode ter SVG nas alternativas (ex.: "qual barra mostra 3/4?", "qual gráfico é de uma função crescente?"). Campo `svg` opcional no enunciado em qualquer tipo.
- `numero` {q, r, tol?, un?, fracao?: true para liberar a tecla "/"} → teclado na tela, aceita "3/4", vírgula e negativo.
- `montar` {q, tiles[], r[]} → o aluno toca as peças na ordem para montar uma expressão, uma fração, uma conta, uma unidade ou uma frase curta. `r` é a sequência certa de peças (strings iguais às das tiles); `ou` opcional = lista de outras sequências aceitas (ex.: comutativa). Tiles = peças de r + pelo menos 2 distratores plausíveis. Peças curtas: "3", "x", "+", "=", "\\(\\frac{1}{2}\\)", "m/s", "km".
- `lacuna` {q, txt com "[]" nas lacunas, tiles[], r[] (uma peça por lacuna, na ordem)} → ex.: "2x + 3 = 11 → 2x = [] → x = []". O txt pode ter TeX entre as lacunas (cada pedaço de TeX completo entre \( \); não corte uma fórmula no meio com []).
- `reta` {q, min, max, passo, marcas, r, tol?, ini?, rotulos?} → arrastar o ponto até r (r múltiplo do passo, até 80 passos; nunca igual a ini, que por padrão é min).
- `widget` {q, w, cfg, resp, com} → um componente do Brinque com alvo (mesmas regras da seção Missões); `resp` diz em texto curto o que era para fazer ("2 fatias de 6").

## Padrão cursinho (desde 18/12/2026 · pedido do Bruno)
A plataforma passa a servir também a quem faz **cursinho pré-vestibular**, além de Ensino Básico e graduação em Exatas. Na interface, "aula" virou **"Conteúdo de apoio"** (só texto visível; URLs `/aula/`, campos e chaves continuam iguais). Piloto pronto: `cinematica.json` (conteúdo novo id 154 "Vetores e composição de movimentos" + seção "Como cai na prova" no conteúdo 1).

**Cada conteúdo (Escola e cursinho):**
- 5 a 6 seções, ≈ 1100–1600 palavras: intuição com exemplo do dia a dia → definição → matemática passo a passo → casos que a prova cobra → **"Como cai na prova"** (penúltima ou última seção: em que tipo de questão aparece, as pegadinhas mais comuns, um hábito que evita erro) → parágrafo final **"<b>Resumo para revisar</b>: …"** com as fórmulas e regras em uma frase cada.
- `exemplos`: 3, resolvidos em passos ("Passo 1: …"), com conferência no fim quando der.
- `exercicios`: **9, sendo 3 fáceis, 3 médios e 3 difíceis**, todos com `gab` (correção automática). Fácil = aplicação direta, um passo. Médio = dois ou três passos. Difícil = nível de vestibular (contexto, interpretação, pegadinha), pode levar "(Estilo vestibular)" ou "(Estilo ENEM)". **Nunca** escrever "(FUVEST 2019)" etc. sem a questão ser a original, conferida na prova oficial publicada pela banca.
- `questoes`: 5 de múltipla escolha, `com` explicando a certa e a pegadinha.
- `erros`: 3 a 4. `cards`: 5. `figs`: pelo menos 1 SVG que explique de verdade.
- Exercícios novos entram **sempre no fim da lista** (a chave do exercício resolvido é a posição). Não reordenar.
- Conteúdo novo numa disciplina: **no fim da lista** de `aulas`, com `id` fixo maior que o maior do curso (em 18/12: Física 154, Matemática 174, Astronomia 40). Os scripts `missoes/<slug>.py` e `missoes/treino_<slug>.py` casam missões por posição e têm `assert len(...)`: ao acrescentar conteúdo, acrescente também a missão/treino dele no script (ou o script para com erro, o que é o esperado).

**Referências (`refs` e `le`) — só o que se usa de verdade em escola, cursinho e faculdade:**
- Ensino Médio / cursinho, Física: Ramalho, Ferraro e Soares, *Os Fundamentos da Física* (Moderna); Helou, Gualter e Newton, *Tópicos de Física* (Saraiva); Calçada e Sampaio, *Física Clássica* (Atual); Gaspar, *Compreendendo a Física* (Ática); Hewitt, *Física Conceitual* (Bookman).
- Ensino Médio / cursinho, Matemática: Iezzi et al., *Fundamentos de Matemática Elementar* (Atual, 11 volumes); Iezzi et al., *Matemática: Ciência e Aplicações* (Saraiva); Paiva, *Matemática* (Moderna); Dante, *Matemática: Contexto & Aplicações* (Ática); Morgado et al., *Análise Combinatória e Probabilidade* (SBM).
- Graduação: a lista "Livros do curso" acima (Halliday, Nussenzveig, Stewart, Guidorizzi etc.).
- Provas: as provas e resoluções oficiais publicadas pelas bancas (INEP para o ENEM, Fuvest, Comvest/Unicamp, Vunesp) podem ser citadas como `{"tipo": "dados", "t": "INEP. Provas e gabaritos do ENEM", "url": "https://www.gov.br/inep/..."}` só com url conferida.
- **Apostilas de sistemas de ensino (ETAPA, Anglo, Objetivo, Poliedro, Bernoulli, Farias Brito) são material próprio e pago: servem de régua de profundidade e de ordem dos tópicos, mas não se copia texto, exercício nem figura delas, e não se citam como referência.** Nada de blog, Wikipédia, Brasil Escola, Toda Matéria, Mundo Educação.
