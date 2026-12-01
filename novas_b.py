# Estrela Negra · site · PARTE B das páginas novas (30/11/2026): /ceu/, /ferramentas/, /glossario/, /perguntas/, /missoes/
# Executado por gera_site.py antes do sitemap. Usa cabeca/rodape/cartao/ceu_bloco definidos em gera_site.py e novas_a.py.
os.makedirs(OUT + "assets", exist_ok=True)
for _f in ("novas.css", "ceu.js", "ferramentas.js", "perguntas.js", "newsletter.js"):
    if os.path.exists(AQUI + "/comunidade/" + _f): shutil.copy(AQUI + "/comunidade/" + _f, OUT + "assets/" + _f)
FC_IMG = B + "/motion/INSTAGRAM/FOTO_DO_CEU/img/"
def pagina(rel, titulo, desc, og, ativo, corpo, raiz="../"):
    h = [cabeca(e(titulo), e(desc), URL + rel, og, "website", raiz, ativo), corpo, rodape(raiz)]
    os.makedirs(OUT + rel, exist_ok=True); open(OUT + rel + "index.html", "w", encoding="utf-8").write("\n".join(h)); NOVAS_URLS.append(URL + rel)
# ------------------------------------------------------------------ /ceu/
if _PR("ceu"):
    og_c = cartao("ceu", "O céu de hoje no Brasil", "Lua, planetas e pôr do sol para hoje à noite", FC_IMG + "f05_jupiter_webb.jpg")
    corpo = (topo_hero("O céu de hoje no Brasil", "O céu<br><span>de hoje</span>", "Fase da Lua, planetas visíveis, pôr do sol e o próximo evento, calculados agora para São Paulo, Brasília ou para onde você está.", "../img/anel_pag.jpg")
             + '<section class="escuro"><div class="w"><div class="pg-escura">%s<p class="nv-fonte">Cálculo feito no seu navegador com a biblioteca astronomy-engine (Don Cross, código aberto), que segue os modelos de posição planetária VSOP87 e o padrão de efemérides do JPL; diferença típica de menos de 1 minuto de arco. Altura e direção são aproximadas e não levam em conta prédios e morros. A sua localização só é usada se você clicar em "Usar minha localização" e não sai do seu aparelho. Eventos do mês conferidos no <a href="https://ssd.jpl.nasa.gov/horizons/" rel="nofollow">JPL Horizons (NASA)</a> e na <a href="https://eclipse.gsfc.nasa.gov/phase/phases2001.html" rel="nofollow">tabela de fases da Lua da NASA/GSFC</a>.</p></div></div></section>' % ceu_bloco("../", "completo")
             + ('<div class="w"><section class="secao"><span class="rot">Próximas datas</span><h2 class="tit2">Calendário de <span style="color:var(--rx)">missões e eventos</span></h2><p style="color:var(--mu);max-width:640px">Lançamentos, missões e eventos do céu com contagem regressiva e fonte oficial.</p><p style="margin-top:28px"><a class="bt" href="../missoes/">Ver o calendário</a></p></section></div>' if _PR("missoes") else ""))
    pagina("ceu/", "O céu de hoje no Brasil · Estrela Negra", "Fase da Lua, planetas visíveis à noite, pôr do sol e próximos eventos do céu para São Paulo, Brasília ou a sua cidade.", og_c, "ceu/", corpo)
