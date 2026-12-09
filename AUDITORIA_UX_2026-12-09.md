# Auditoria de usabilidade · Estrela Negra · 09/12/2026

Pedido do Bruno: "melhore toda a usabilidade do site, ele deve ficar mais bonito e mais intuitivo!"
Páginas vistas em 1440 px e 375 px: início, notícias, jornal (edição), matérias (lista e matéria), episódios (lista e episódio), podcast, fotos (lista e foto), céu, ferramentas (lista e ferramenta), estudos, glossário, missões, sobre, contato, fontes, discussões, repositório, equipamentos, privacidade, 404, menu, "Mais" e gaveta do celular.

Formato: **problema** · página · correção. [feito] = corrigido nesta rodada.

## Alta prioridade

- **Menu com 7 itens + "Mais" escondendo 8 páginas** (Glossário, Missões, Fontes, Contato...) · todas · seis seções no topo (Notícias, Episódios, Céu, Estudos, Ferramentas, Sobre), sem "Mais"; cada seção tem subnav com as páginas dela. URLs iguais. [feito]
- **Gaveta do celular era uma lista plana de 15 itens em caixa alta**, sem grupos, sem busca, sobreposta pelo aviso de cookies · celular · gaveta em tela cheia com os mesmos grupos do topo, páginas como pílulas, campo "Buscar no site" no alto, trava a rolagem do fundo, fecha ao tocar num link, com Esc ou ao voltar ao desktop; o aviso de cookies some enquanto ela está aberta. [feito]
- **Aviso de cookies grande**: 460 px no desktop cobria o começo da coluna de texto; no celular ocupava ~130 px e tapava o botão de voltar ao topo · todas · caixa de 340 px no canto (não toca a coluna de texto em 1440), botões de 42 px no celular, botão de topo sobe acima do aviso e o fim da página ganha respiro. Mesmas escolhas e mesmo Consent Mode (analytics.js não mudou). [feito]
- **Sem "você está em" nas páginas internas** (matéria, edição do jornal, foto, episódio, ferramenta): só dava para voltar pelo menu · trilha discreta "Início / Seção / Página / Título" na faixa clara. [feito]
- **Páginas de lista e de seção terminavam sem próximo passo** (notícias, episódios, fotos, céu, ferramentas, estudos, glossário, missões, sobre, contato...) · bloco "Continue explorando" com 3 caminhos ligados à seção, antes do rodapé (não aparece onde já há "Leia também" ou anterior/próximo). [feito]
- **Alvos de toque abaixo de 44 px no celular**: pílulas do subnav (37), compartilhar (38), paginação (38), botão EN (32), logo (33×28), letras do glossário, botões do cookie (33) · celular · mínimo de 44 px (40 no EN). [feito]

## Média prioridade

- **Busca escondida num ícone** · topo · pílula "Buscar /" no desktop; no celular a busca também está na gaveta. [feito]
- **Item ativo do menu pouco visível** · topo · traço roxo sob a seção atual (e meio traço no hover); `aria-current` no item. [feito]
- **Foco de teclado em roxo claro (#A88BFF) quase some no fundo branco** · partes claras · contorno #8762F3 com halo nas partes claras, roxo claro mantido no escuro. [feito]
- **Texto pequeno demais no celular** (créditos 9 px, selos 9,5 px, contadores 10 px, pílulas 10 px) · várias · mínimo de 11 px. [feito]
- **Ritmo irregular entre seções da home no celular** (48, 56, 64, 96, 120 px) · início · 64 px entre seções. [feito]
- **Abertura da matéria alta demais no celular** (72 px de respiro; linha fina de 22 px maior que o corpo de 17 px) · matérias e jornal · 40 px e linha fina de 19 px. [feito]
- **Subnav do podcast seria jogado para o fim da página** (a página toda fica dentro do topo escuro) · /podcast/ · lá o subnav fica no escuro, junto do topo. [feito]
- **Player do episódio cobria a faixa clara** (margem negativa de -60 px) · episódios · player começa logo abaixo da faixa. [feito]

## Baixa prioridade / para o Bruno decidir

- **"Início" saiu do menu do desktop** (o logo leva à home; na gaveta do celular "Início" continua). Se preferir com o item, é uma linha em `novas_a.py` (`_secoes`).
- **Cursos (/plataforma-teste/)** aparece na home como "novo", mas não está no menu: a plataforma é de teste e é cuidada em outra sessão. Entra em "Estudos" quando for publicada.
- **Equipamentos** foi para o grupo "Céu" (como na home); Discussões, Fontes, Repositório e Contato ficam em "Sobre".
- **Episódios em lista longa sem filtros por ano**: a paginação de 20 resolve por enquanto.
- **Glossário**: as letras A–Z poderiam ficar fixas ao rolar (não mexi para não mudar o layout aprovado).
- **Contraste do texto secundário cinza (#6F6B77 sobre branco ≈ 5:1)** passa no AA; os rótulos de 10–11 px em caixa alta ainda são pequenos no desktop, mas são parte da identidade.
- **Largura do texto**: matérias e jornal ~64 caracteres por linha, episódios ~72, entrelinha 1,5–1,8. Dentro do ideal; não mudei.
