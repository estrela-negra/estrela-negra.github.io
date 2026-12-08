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
