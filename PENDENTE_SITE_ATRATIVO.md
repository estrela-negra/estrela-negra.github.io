# Site atrativo · o que ficou pendente (execução de 30/11–01/12/2026)

## Já no ar (commits c20699d → d456884, GitHub Pages)
1. O céu de hoje no Brasil: bloco na home + /ceu/ (astronomy-engine 2.1.19 fixo no jsdelivr; SP, Brasília ou localização só ao clicar). Eventos: site/dados/ceu_eventos.json (CEU_202612) + eventos do céu visíveis do Brasil em dados/missoes.json.
2. /ferramentas/ com 3 ferramentas (peso, escala do Sistema Solar, viagem da luz), fonte em cada uma; link nas matérias Voyager, BepiColombo, Kamo'oalewa, 3I/ATLAS (e Lua, quando a matéria for publicada).
3. /glossario/ com 33 termos ilustrados + "onde aparece"; 1ª ocorrência de cada termo nas matérias vira link.
5. Quiz de 3 perguntas no fim de cada matéria (site/materias/quiz/<slug>.json, trecho literal conferido contra o texto). Matéria nova precisa de quiz novo (sem arquivo = sem quiz).
6. /missoes/ com contagem regressiva, "já aconteceu" automático e fonte oficial por item (site/dados/missoes.json, conferido em 30/11). Fora por falta de data oficial: Chang'e 7, chegada da MMX, dia da chegada da Hera, oposição de Marte 2027.
8. Cartão de compartilhamento LUZ 1200x630 por matéria (img/og/m_*.jpg), jornal e páginas novas; títulos longos não são mais cortados; og:url + twitter:* em todas as páginas.
Menu: Jornal · Episódios · Matérias · Fotos do céu · Céu · Ferramentas · (Perguntas) · Mais ▾ (Discussões, Sobre, Glossário, Missões, Contato). Rodapé com links; Sobre com "Mais do que vídeos".

## PENDENTE 1 · Publicar as regras novas do Firestore (itens 4 e 7)
Motivo: o Chrome do canal (045025f4 "Mac mini de Bruno") ficou desconectado a execução toda; pela regra, não usei outro navegador.
- Regras prontas em site/comunidade/firestore.rules (cópia da versão no ar: firestore.rules.antes_perguntas). Acrescentam: perguntas/{id} (só o autor cria a própria; voto 1 por usuário via perguntas/{id}/votos/{uid} no mesmo lote do contador; admin marca "virou vídeo"; autor/admin removem) e newsletter/{id} (só criação pública com consentimento=true; leitura/edição/remoção só admin). Comentários, tópicos e denúncias: sem mudança.
- Passos: console Firebase › projeto estrela--site › Firestore › Regras › colar o arquivo › SIMULADOR: (a) create em /perguntas/x autenticado com uid igual = permitido; uid diferente = negado; (b) create em /newsletter/x sem login com consentimento true = permitido; get em /newsletter/x sem login = negado; (c) get em /comentarios/x = permitido (nada quebrou). Só então Publicar.
- Depois: criar o arquivo vazio site/comunidade/REGRAS_PUBLICADAS e rodar `python3 gera_site.py` → liga /perguntas/, o item "Perguntas" no menu, o bloco da newsletter (home, fim das matérias, Sobre) e o novo texto da política de privacidade (seção Newsletter). Testar no site real: enviar pergunta, votar/desvotar, inscrever e-mail.
- Código já commitado e desligado: comunidade/perguntas.js, comunidade/newsletter.js (commit 8e7c5ed).

## PENDENTE 2 · Newsletter: escolher o serviço (decisão do Bruno)
Nenhuma conta criada. Opções: Buttondown (simples, bom para texto, plano grátis até 100 inscritos), Brevo (grátis até 300 e-mails/dia, editor visual, servidores na UE), Mailchimp (grátis até 500 contatos, mais recursos e mais caro depois).
Falta para começar a enviar: criar a conta; exportar os e-mails da coleção newsletter (só admin lê) e importar como "consentimento já dado"; configurar remetente e link de descadastro; atualizar a política de privacidade com o nome do serviço; definir o dia do envio semanal.
Ebook "Como estudar astronomia": NÃO oferecido como presente (ebook.json está "ativo": false e arte/ebook só tem capa/amostras, sem o PDF final). Ligar quando o Bruno aprovar.

## PENDENTE 3 · Search Console (item 9)
Não feito: Chrome do canal desconectado. Próxima vez: Google Analytics (propriedade do site) › recomendação "Associe a sua propriedade do Search Console https://estrela-negra.github.io/" › associar; se pedir termos/senha/verificação, parar. Depois enviar https://estrela-negra.github.io/sitemap.xml no Search Console (o sitemap já inclui as páginas novas).

## Observações
- Gravação local: o gerador às vezes demora vários minutos lendo imagens (disco), mas termina; não rodar duas cópias ao mesmo tempo.
- Conferência visual feita com Chrome headless (desktop 1300–1400 px e iframe de 375 px), porque o servidor local no navegador embutido foi recusado.
