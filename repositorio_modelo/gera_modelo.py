"""Modelos de trabalho do Repositório Estrela Negra (Word e LaTeX). uso: python3 gera_modelo.py"""
import os
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
AQUI = os.path.dirname(os.path.abspath(__file__))
AREAS = "Ensino e divulgação · TCC e iniciação científica · Material didático · Tradução ou resumo comentado"
SECOES = [("1 Introdução", "Apresente o tema, o problema e o objetivo do trabalho. Diga por que ele importa para o ensino, a divulgação ou a pesquisa em astronomia e física."),
          ("2 Fundamentação", "Resuma o que já se sabe sobre o tema, com referências a artigos revisados por pares, livros e publicações de instituições científicas."),
          ("3 Metodologia ou desenvolvimento", "Explique como o trabalho foi feito: dados, instrumentos, atividade aplicada, público, etapas. Num material didático, descreva a sequência e o tempo de cada etapa. Numa tradução, cite o original completo, com DOI e licença."),
          ("4 Resultados e discussão", "Mostre o que foi obtido e discuta os limites. Separe o que é medido do que é interpretação."),
          ("5 Considerações finais", "Retome o objetivo, resuma as conclusões e indique próximos passos.")]
DECL = [("Autoria", "Todos os autores leram e aprovaram este depósito. [Em TCC ou iniciação científica: nome do orientador e concordância.]"),
        ("Ética", "[Se houve pesquisa com pessoas: número do parecer do comitê de ética ou justificativa da dispensa. Nenhum participante é identificável.]"),
        ("Uso de inteligência artificial", "[Diga se e como ferramentas de IA foram usadas na escrita, na tradução ou na análise. Se não foram, escreva \"Não foram usadas\".]"),
        ("Financiamento e conflitos", "[Bolsas e apoios. Conflitos de interesse, ou \"Não há\".]")]
# ------------------------------------------------------------------ Word
d = Document()
for s in d.sections: s.left_margin = s.right_margin = Cm(2.5); s.top_margin = s.bottom_margin = Cm(2.5)
st = d.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(11.5)
def p(t, tam=11.5, neg=False, cor=None, al=None, it=False, antes=0, depois=6):
    x = d.add_paragraph(); r = x.add_run(t); r.font.size = Pt(tam); r.bold = neg; r.italic = it
    if cor: r.font.color.rgb = RGBColor.from_string(cor)
    if al: x.alignment = al
    x.paragraph_format.space_before = Pt(antes); x.paragraph_format.space_after = Pt(depois); return x
p("REPOSITÓRIO ESTRELA NEGRA · MODELO DE TRABALHO", 9, True, "5B3FD6")
p("Apague os textos entre colchetes e as instruções em cinza antes de gerar o PDF.", 9, cor="8E8A99", it=True, depois=18)
p("[Título do trabalho: claro, informativo, até 20 palavras]", 18, True, depois=10)
p("[Nome Sobrenome¹, Nome Sobrenome²]", 12)
p("¹ [Instituição, cidade, país · ORCID 0000-0000-0000-0000 · e-mail]", 9.5, cor="55515F", depois=0)
p("² [Instituição, cidade, país · ORCID 0000-0000-0000-0000]", 9.5, cor="55515F", depois=14)
p("Área: [escolha uma: %s]" % AREAS, 10, True, depois=14)
p("Resumo", 12, True, antes=6)
p("[Até 250 palavras: objetivo, método, principais resultados e conclusão, sem citações.]")
p("Palavras-chave: [3 a 6 termos, separados por ponto e vírgula]", 10.5, depois=10)
p("Abstract (opcional)", 12, True, antes=6)
p("[Resumo em inglês, se quiser ampliar o alcance.]", it=True)
for t, txt in SECOES:
    p(t, 13, True, antes=14); p("[%s]" % txt)
p("Declarações", 13, True, antes=14)
for t, txt in DECL: p("%s. %s" % (t, txt), 10.5)
p("Referências", 13, True, antes=14)
p("[Normas da ABNT (NBR 6023). Exemplo de artigo: SOBRENOME, Nome. Título do artigo. Nome da Revista, v. 10, n. 2, p. 1-20, 2025. DOI: 10.xxxx/xxxxx.]", 10.5)
p("[Exemplo de página institucional: NASA. Título da página. Washington, DC, 2025. Disponível em: https://... Acesso em: 2 dez. 2026.]", 10.5)
p("Licença: este trabalho é distribuído sob a licença Creative Commons Atribuição 4.0 Internacional (CC BY 4.0).", 9, cor="55515F", antes=20)
d.save(AQUI + "/modelo_trabalho_estrela_negra.docx")
# ------------------------------------------------------------------ LaTeX
sec = "\n\n".join("\\section{%s}\n%% %s\n" % (t.split(" ", 1)[1], txt) for t, txt in SECOES)
decl = "\n".join("\\noindent\\textbf{%s.} %s\\par\\smallskip" % (t, txt.replace("\"", "``", 1).replace("\"", "''", 1)) for t, txt in DECL)
tex = r"""%% Repositório Estrela Negra · modelo de trabalho (LaTeX). Compile com pdflatex ou no Overleaf.
\documentclass[11pt,a4paper]{article}
\usepackage[utf8]{inputenc}\usepackage[T1]{fontenc}\usepackage[brazil]{babel}
\usepackage[margin=2.5cm]{geometry}\usepackage{graphicx}\usepackage[hidelinks]{hyperref}\usepackage{amsmath}
\title{[Título do trabalho: claro, informativo, até 20 palavras]}
\author{[Nome Sobrenome]\thanks{[Instituição, cidade, país. ORCID 0000-0000-0000-0000. E-mail.]} \and [Nome Sobrenome]\thanks{[Instituição. ORCID.]}}
\date{}
\begin{document}
\maketitle
\noindent\textbf{Área:} [escolha uma: %s]

\begin{abstract}
[Até 250 palavras: objetivo, método, principais resultados e conclusão, sem citações.]

\medskip\noindent\textbf{Palavras-chave:} [3 a 6 termos; separados por ponto e vírgula]
\end{abstract}

%s

\section*{Declarações}
%s

\section*{Referências}
%% Normas da ABNT (NBR 6023). Pode usar o pacote abntex2cite, se preferir.
\noindent SOBRENOME, Nome. Título do artigo. \textit{Nome da Revista}, v. 10, n. 2, p. 1--20, 2025. DOI: 10.xxxx/xxxxx.

\vfill\noindent{\small Licença: Creative Commons Atribuição 4.0 Internacional (CC BY 4.0).}
\end{document}
""" % (AREAS, sec, decl)
open(AQUI + "/modelo_trabalho_estrela_negra.tex", "w", encoding="utf-8").write(tex)
print("ok")
