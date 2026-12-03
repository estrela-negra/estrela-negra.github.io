# Estrela Negra · site · PARTE H (03/12/2026): podcast "Resumo da semana".
# Pedido do Bruno: "Crie uma aba no site para o Podcast e coloque o CTA na Home, a página do Podcast deve falar que em breve estará no ar."
# Executado por gera_site.py logo depois de novas_a.py. Menu (novas_a._menus) e rodapé (novas_d.rodape) já têm o item "Podcast".
# Quando o programa estiver no ar: cole o link do Spotify em dados/podcast.json ("spotify") e gere o site de novo.
POD = json.load(open(AQUI + "/dados/podcast.json", encoding="utf-8")) if os.path.exists(AQUI + "/dados/podcast.json") else {}
POD_URL = (POD.get("spotify") or "").strip()
POD_NO_AR = bool(POD_URL)
shutil.copy(AQUI + "/arte/podcast_capa.jpg", OUT + "img/podcast_capa.jpg")
POD_DESC = ("Toda semana, as notícias de astronomia que importaram, explicadas sem pressa e com a fonte de cada informação. "
            "Na voz do Bruno Porciúncula, estudante de Física.")

def _pod_selo():
    return '<span class="pod-selo%s">%s</span>' % ("" if POD_NO_AR else " breve", "No ar no Spotify" if POD_NO_AR else "Em breve no ar")

def podcast_home():
    """CTA da home para /podcast/"""
    bt = ('<a class="bt" href="%s" rel="noopener">Ouvir no Spotify</a><a class="bt lin" href="podcast/">Conhecer o podcast</a>' % e(POD_URL)) if POD_NO_AR \
        else '<a class="bt" href="podcast/">Conhecer o podcast</a>'
    return ('<div class="w"><section class="pod-home"><div class="pod-home-t">%s<span class="rot">Podcast · Resumo da semana</span>'
            '<h2 class="tit">A semana no universo, <span>em áudio</span></h2><p>%s</p><div class="pod-bts">%s</div></div>'
            '<a class="pod-capa" href="podcast/"><img src="img/podcast_capa.jpg" alt="Capa do podcast Estrela Negra" width="900" height="900" loading="lazy"></a></section></div>'
            % (_pod_selo(), e(POD_DESC), bt))

def podcast_pagina():
    os.makedirs(OUT + "podcast", exist_ok=True)
    tit = "Podcast · Estrela Negra"
    desc = "O resumo da semana em astronomia, em áudio, com a fonte de cada informação." + ("" if POD_NO_AR else " Em breve no ar.")
    h = [cabeca(tit, desc, URL + "podcast/", URL + "img/podcast_capa.jpg", "website", "../", "podcast/")]
    if POD_NO_AR:
        acao = '<a class="bt" href="%s" rel="noopener">Ouvir no Spotify</a><a class="bt lin" href="../jornal/">Ler as fontes no Jornal</a>' % e(POD_URL)
        aviso = "O programa já está no Spotify. Siga por lá para receber cada episódio novo."
    else:
        acao = '<a class="bt" href="%s" rel="noopener">Seguir no Instagram</a><a class="bt lin" href="%s?sub_confirmation=1" rel="noopener">Inscrever no YouTube</a>' % (INSTA, YT)
        aviso = "O programa está sendo preparado e estará no ar em breve no Spotify. Siga o Estrela Negra nas redes para saber quando sair o primeiro episódio."
    h.append('<div class="w"><section class="pod-topo"><div>%s<span class="rot">Podcast</span><h1 class="marca-h">Resumo<br><span>da semana</span></h1>'
             '<p class="lead">%s</p><p class="pod-aviso">%s</p><div class="pod-bts">%s</div></div>'
             '<div class="pod-capa"><img src="../img/podcast_capa.jpg" alt="Capa do podcast Estrela Negra" width="900" height="900"></div></section></div>'
             % (_pod_selo(), e(POD_DESC), e(aviso), acao))
    itens = (("01", "As notícias que importaram", "Uma seleção das descobertas e missões da semana, as mesmas que saem no Jornal do Estrela Negra."),
             ("02", "Explicado do começo", "Antes de cada notícia, o básico para entender: o que é, por que importa e como foi medido."),
             ("03", "Fato, hipótese ou debate", "Cada assunto vem com o grau de certeza, e a lista de fontes de cada episódio fica no site."))
    h.append('<section class="escuro"><div class="w"><div class="metodo"><span class="rot">Como vai ser</span><h2 class="tit">Um episódio <span>por semana</span></h2>'
             '<div class="passos">%s</div></div></div></section>' % "".join('<div><i>%s</i><b>%s</b>%s</div>' % (n, e(t), e(d)) for n, t, d in itens))
    h.append('<div class="w"><section class="pod-volta"><span class="rot">De volta às origens</span><h2 class="tit">O Estrela Negra <span>nasceu como podcast</span></h2>'
             '<p>Antes do canal de vídeo, o projeto começou em áudio. O Resumo da semana é a volta a esse formato, agora com o mesmo cuidado com as fontes dos vídeos.</p>'
             '<p style="margin-top:32px"><a class="bt" href="../jornal/">Ler o Jornal diário</a><a class="bt lin" style="margin-left:12px" href="../episodios/">Ver os episódios</a></p></section></div>')
    h.append(rodape("../"))
    open(OUT + "podcast/index.html", "w", encoding="utf-8").write("\n".join(h))
    NOVAS_URLS.append(URL + "podcast/")
