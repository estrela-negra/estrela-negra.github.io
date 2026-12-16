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
- Regras do SVG: `viewBox` com largura 640 (altura 220–360), sem width/height fixos, fundo transparente, sem <script>, sem imagens externas, sem <style>, sem fontes externas. Traço principal `#1B1726` 1.5px; destaque roxo `#8762F3`; secundárias `#E0663F` (laranja) e `#2E7FC4` (azul); preenchimentos leves com fill-opacity ≤ 0.15; texto `font-family="Space Grotesk, sans-serif"` 13–14px `fill="#2A2732"`; setas com <marker>. Estilo minimalista, linhas finas, muito respiro. Gráficos de função: gere os pontos do path com Python (valores corretos), eixos rotulados.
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
