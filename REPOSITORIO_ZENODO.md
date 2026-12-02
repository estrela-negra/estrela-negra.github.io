# Repositório acadêmico · como ligar e moderar

**Estado em 02/12/2026:** o código está pronto, mas desligado. `dados/repositorio.json` tem `"ativo": false` e `"comunidade": ""`. Enquanto isso, nada aparece no site.

Decisões do Bruno (02/12):
- **Nome da aba:** Repositório.
- **Escopo:** ensino e divulgação · TCCs e iniciação científica · material didático · traduções e resumos comentados.

## Como funciona

1. A pessoa deposita o PDF no **Zenodo** (repositório aberto do CERN), dentro da comunidade do Estrela Negra.
2. O Bruno aprova ou recusa no próprio Zenodo. Se aprovar, o trabalho ganha **DOI** gratuito e permanente.
3. O `gera_site.py` (pelo `novas_f.py`) lê os trabalhos aprovados pela API pública do Zenodo, sem chave, e gera:
   - `/repositorio/`: listagem com busca e filtro por área;
   - `/repositorio/<trabalho>/`: resumo, autores, DOI, PDF, "como citar" em ABNT e BibTeX, e as marcações `citation_*` que o Google Acadêmico lê;
   - `/repositorio/submeter/`: passo a passo e modelos em Word e LaTeX;
   - `/repositorio/politica/`: escopo, moderação (sem revisão por pares), ética, licença e retirada.
4. Se o Zenodo estiver fora do ar, o gerador usa a cópia guardada em `"cache"`.

O site não guarda nenhum dado de quem envia.

## O que o Bruno faz uma vez

Os nomes dos menus do Zenodo podem mudar um pouco.

1. **ORCID:** crie o seu em orcid.org (gratuito). Ele identifica você como pesquisador.
2. **Conta no Zenodo:** em zenodo.org → Log in → entre com o ORCID. Use o e-mail do canal ou o pessoal, mas anote qual foi.
3. **Comunidade:** zenodo.org → Communities → **New community**.
   - Identificador (vai no endereço): `estrela-negra`. Se já existir, use `estrela-negra-repositorio`.
   - Nome: `Repositório Estrela Negra`. Visibilidade: Pública.
4. **Perfil** (Settings → Profile):
   - **Descrição:** "Repositório aberto, em português, de trabalhos sobre ensino e divulgação de astronomia e física, TCCs e iniciação científica, material didático e traduções comentadas. Moderação de escopo, formato e integridade, sem revisão por pares."
   - **Site:** https://estrela-negra.github.io/repositorio/
   - **Logo:** `assets/marca/avatar_instagram_1080.png`
5. **Revisão** (Settings → Privileges ou Review policy):
   - Submissões abertas a qualquer pessoa.
   - Todo envio passa por revisão (Review all submissions).
6. **Páginas** (Settings → Pages):
   - **Curation policy:** cole o texto de https://estrela-negra.github.io/repositorio/politica/ ou o link.
   - **About:** a descrição acima.
7. **Segundo curador** (Members → Invite): convide a outra conta sua como Curator ou Manager. Assim a comunidade não depende de um login só.
8. **Ligar no site:** em `site/dados/repositorio.json`, ponha o identificador em `"comunidade"` e troque `"ativo"` para `true`. Depois rode `python3 gera_site.py` e publique (`git add -A`, `git commit`, `git push`).
9. **Divulgar:** convide professores e orientadores que você conhece para fazer os primeiros depósitos. Uma página vazia não atrai ninguém.

## Moderação (rotina)

**Onde aprovar:** Zenodo → a comunidade → **Requests**. Abra o envio e confira o checklist abaixo.

| Confere | O que olhar |
|---|---|
| Escopo | Astronomia ou física, numa das 4 áreas; nada de pseudociência nem publicidade |
| Formato | Título, autores com afiliação, resumo, palavras-chave, referências; PDF abre |
| Área | Uma das palavras-chave exatas: `Ensino e divulgação`, `TCC e iniciação científica`, `Material didático`, `Tradução ou resumo comentado` (é por ela que o site separa as abas) |
| Fontes | Afirmações científicas com referência |
| Integridade | Sem plágio (copie um parágrafo no Google entre aspas); imagens de terceiros com licença e crédito |
| Ética | Pesquisa com pessoas: parecer de comitê ou dispensa; nenhum participante identificável |
| TCC | Orientador como coautor ou nos agradecimentos |
| Tradução | Original com licença que permita obra derivada (CC BY etc.) e DOI citado |

**Decidir:** Accept, ou Decline com um comentário curto dizendo o que corrigir. Prazo prometido no site: até 15 dias.

**Depois de aceitar:** o trabalho aparece no site na próxima vez que o site for gerado (a tarefa `site-diario` faz isso todo dia às 18:25; à mão, rode `gera_site.py`).

**Retirar um trabalho** (erro grave, plágio):
- No Zenodo, remova o registro da comunidade e peça a retirada pelo suporte do Zenodo. O DOI continua existindo, com aviso.
- No site, ele some na próxima geração.

## Arquivos

- `novas_f.py`: gerador das páginas. É chamado pelo `gera_site.py`, depois do `novas_e.py`.
- `dados/repositorio.json`: liga/desliga, identificador da comunidade e cache dos trabalhos.
- `repositorio_modelo/gera_modelo.py`: gera os modelos `.docx` e `.tex`. Precisa de `pip3 install python-docx`.
- Menu "Mais" (`novas_a.py`) e rodapé (`novas_d.py`): o item "Repositório" só aparece com `"ativo": true`.
- **Prévia sem publicar:**
  - `python3 gera_site.py --repositorio` força as páginas mesmo desligadas.
  - Nunca publique essa versão sem a comunidade criada: o botão "Depositar" apontaria para o Zenodo genérico.
