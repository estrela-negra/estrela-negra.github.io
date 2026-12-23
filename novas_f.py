# Estrela Negra · site · PARTE F (02/12/2026): /repositorio/ — repositório acadêmico em português.
# Pedido do Bruno (01/12): "uma aba só pra publicar artigos acadêmicos e que pesquisadores submetam a ele".
# Decisões (02/12): nome "Repositório"; escopo = ensino e divulgação · TCCs e iniciação científica · material didático · traduções e resumos comentados.
# Funcionamento: o pesquisador deposita no Zenodo (CERN), dentro da comunidade do Estrela Negra; o Bruno aprova lá; o trabalho ganha DOI.
# Este arquivo lê os trabalhos aprovados pela API pública do Zenodo (sem chave) e gera a listagem, uma página por trabalho
# (com as marcações citation_* do Google Acadêmico), /repositorio/submeter/ e /repositorio/politica/.
# Liga/desliga em dados/repositorio.json ("ativo"); "--repositorio" força a geração só para prévia (não publicar assim).
# Executado por gera_site.py depois de novas_e.py. Usa cabeca, rodape, cartao, topo_hero, e, slug, corta, URL, OUT, AQUI, NOVAS_URLS.

REPO_CFG_ARQ = AQUI + "/dados/repositorio.json"
REPO_CFG = json.load(open(REPO_CFG_ARQ, encoding="utf-8")) if os.path.exists(REPO_CFG_ARQ) else {"ativo": False, "comunidade": "", "cache": []}
REPO_COM = (REPO_CFG.get("comunidade") or "").strip()
REPO_ON = bool(REPO_CFG.get("ativo")) or "--repositorio" in sys.argv

REPO_AREAS = [  # (chave, nome, descrição, palavras-chave aceitas no Zenodo, em minúsculas)
    ("ensino", "Ensino e divulgação", "Pesquisas e relatos sobre ensinar e divulgar astronomia e física: escolas, museus, planetários, redes sociais, astronomia amadora.", ("ensino e divulgação", "ensino", "divulgação científica", "divulgação")),
    ("tcc", "TCCs e iniciação científica", "Trabalhos de conclusão de curso, monografias e relatórios de iniciação científica, com a concordância do orientador.", ("tcc e iniciação científica", "tcc", "monografia", "iniciação científica")),
    ("didatico", "Material didático", "Sequências de aula, roteiros de observação, atividades e material para professores, prontos para usar.", ("material didático", "sequência didática", "roteiro de observação", "plano de aula")),
    ("traducao", "Traduções e resumos", "Traduções e resumos comentados em português de artigos já publicados, quando a licença do original permite.", ("tradução ou resumo comentado", "tradução", "resumo comentado")),
]
REPO_KW = [a[1] for a in REPO_AREAS]

def _repo_area(rec):
    kws = [k.lower().strip() for k in rec.get("palavras", [])]
    for chave, nome, _, aceitas in REPO_AREAS:
        if any(k in aceitas for k in kws): return chave
    st = (rec.get("subtipo") or "").lower()
    if st in ("thesis",): return "tcc"
    if rec.get("tipo") == "lesson": return "didatico"
    return "ensino"

def _repo_texto(htm):
    """descrição do Zenodo vem em HTML: vira parágrafos simples (sem scripts, sem estilos)"""
    htm = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", "", htm or "")
    htm = re.sub(r"(?i)<br\s*/?>|</p>|</li>|</h\d>", "\n", htm)
    t = html.unescape(re.sub(r"<[^>]+>", "", htm))
    return [p.strip() for p in t.split("\n") if p.strip()]

def _repo_normaliza(r):
    m = r.get("metadata", {}); rt = m.get("resource_type", {}) or {}
    arqs = []
    fl = r.get("files")
    if isinstance(fl, dict): fl = list((fl.get("entries") or {}).values())
    for f in fl or []:
        k = f.get("key") or f.get("filename") or ""
        u = (f.get("links") or {}).get("self") or (f.get("links") or {}).get("content") or ""
        if k and not u: u = "https://zenodo.org/records/%s/files/%s?download=1" % (r.get("id"), urllib.request.quote(k))
        if k: arqs.append({"nome": k, "url": u, "tam": f.get("size", 0)})
    doi = r.get("doi") or m.get("doi") or ""
    lic = m.get("license") or {}
    lic = lic.get("id") if isinstance(lic, dict) else (lic or "")
    return {
        "id": str(r.get("id") or r.get("recid") or ""), "titulo": (m.get("title") or "").strip(),
        "autores": [{"nome": n.strip(), "orcid": c.get("orcid", "") if len(c.get("name", "").split(";")) == 1 else "", "afiliacao": c.get("affiliation", "")}
                    for c in m.get("creators", []) for n in c.get("name", "").split(";") if n.strip()],  # há depósitos com vários autores num campo só, separados por ";"
        "resumo": _repo_texto(m.get("description", "")), "data": m.get("publication_date", ""), "doi": doi,
        "tipo": rt.get("type", ""), "subtipo": rt.get("subtype", ""), "tipo_nome": rt.get("title", ""),
        "palavras": m.get("keywords", []) or [], "idioma": m.get("language", ""), "licenca": lic,
        "zenodo": (r.get("links") or {}).get("html") or ("https://zenodo.org/records/%s" % (r.get("id") or "")),
        "versao": m.get("version", ""), "arquivos": arqs,
    }

def _repo_busca():
    """lê a comunidade no Zenodo; se falhar (sem internet, comunidade nova), fica com o cache salvo"""
    if not REPO_COM: return REPO_CFG.get("cache", [])
    try:
        recs = []
        for pg in range(1, 41):  # a API pública aceita no máximo 25 por página
            u = "https://zenodo.org/api/records?communities=%s&size=25&page=%d&sort=mostrecent" % (REPO_COM, pg)
            req = urllib.request.Request(u, headers={"Accept": "application/json", "User-Agent": "estrela-negra-site"})
            dados = json.loads(urllib.request.urlopen(req, timeout=25).read().decode("utf-8"))
            hits = (dados.get("hits", {}) or {}).get("hits", [])
            recs += [_repo_normaliza(r) for r in hits]
            if len(hits) < 25: break
        recs = [r for r in recs if r["titulo"] and r["id"]]
        REPO_CFG["cache"] = recs
        json.dump(REPO_CFG, open(REPO_CFG_ARQ, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        return recs
    except Exception as ex:
        print("repositorio: Zenodo indisponível (%s); usando o cache" % ex)
        return REPO_CFG.get("cache", [])

def _repo_autores_txt(rec, n=3):
    nomes = [a["nome"] for a in rec["autores"]]
    def curto(nm):  # "Sobrenome, Nome" → "Nome Sobrenome"
        return " ".join(reversed([x.strip() for x in nm.split(",", 1)])) if "," in nm else nm
    nomes = [curto(x) for x in nomes]
    return ", ".join(nomes[:n]) + (" e outros" if len(nomes) > n else "")

def _repo_abnt(rec):
    aut = []
    for a in rec["autores"]:
        nm = a["nome"]
        if "," in nm: sob, pre = [x.strip() for x in nm.split(",", 1)]
        else:
            ps = nm.split(); sob, pre = (ps[-1], " ".join(ps[:-1])) if len(ps) > 1 else (nm, "")
        aut.append("%s, %s" % (sob.upper(), pre) if pre else sob.upper())
    aut_t = "; ".join(aut[:3]) + ("; et al." if len(aut) > 3 else "")
    ano = (rec["data"] or "")[:4]
    doi = (" DOI: %s." % rec["doi"]) if rec["doi"] else ""
    return "%s. %s. Repositório Estrela Negra, Zenodo, %s.%s Disponível em: %s." % (aut_t, rec["titulo"], ano, doi, rec["zenodo"])

def _repo_bibtex(rec):
    ano = (rec["data"] or "")[:4]; nm = rec["autores"][0]["nome"] if rec["autores"] else "autor"
    prim = nm.split(",")[0] if "," in nm else nm.split()[-1]
    chave = slug(prim).replace("-", "")[:20] + ano
    autores = " and ".join(a["nome"] for a in rec["autores"])
    linhas = ["@misc{%s," % chave, "  author = {%s}," % autores, "  title = {%s}," % rec["titulo"], "  year = {%s}," % ano, "  publisher = {Zenodo},"]
    if rec["doi"]: linhas.append("  doi = {%s}," % rec["doi"])
    linhas.append("  url = {%s}" % (("https://doi.org/" + rec["doi"]) if rec["doi"] else rec["zenodo"]))
    return "\n".join(linhas) + "\n}"

_REPO_CSS = """<style>
.rp{padding:24px 0 80px}.rp-cab{max-width:780px}.rp-cab p{color:var(--mu);font-size:16px;line-height:1.65}
.rp-aviso{margin:28px 0 0;padding:18px 22px;border:1px solid var(--ln);border-left:3px solid var(--rx);border-radius:14px;background:#FAF9FD;font-size:14px;line-height:1.6;color:var(--tx);max-width:780px}
.rp-areas{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:40px 0 10px}
.rp-area{border:1px solid var(--ln);border-radius:18px;padding:22px 22px 20px;background:#fff}.rp-area b{display:block;font-size:15px;margin-bottom:8px}.rp-area p{margin:0;color:var(--mu);font-size:13.5px;line-height:1.55}
.rp-area i{font-style:normal;display:block;font-size:30px;font-weight:300;color:var(--rx);margin-bottom:10px}
.rp-acoes{display:flex;gap:12px;flex-wrap:wrap;margin:30px 0 0}
.rp-bar{position:sticky;top:0;z-index:5;background:#fff;padding:18px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:48px;border-top:1px solid var(--ln)}
.rp-bar input{flex:1 1 260px;font:inherit;font-size:15px;padding:12px 18px;border:1px solid var(--ln);border-radius:999px;outline:none}.rp-bar input:focus{border-color:var(--rx)}
.rp-bar button{font:inherit;font-size:12px;letter-spacing:.08em;padding:10px 16px;border-radius:999px;border:1px solid var(--ln);background:#fff;cursor:pointer;color:inherit}.rp-bar button.on{background:var(--rx);border-color:var(--rx);color:#fff}
.rp-l{list-style:none;padding:0;margin:0}.rp-i{padding:24px 0;border-bottom:1px solid var(--ln)}
.rp-i .rp-meta{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--rx);font-weight:700}
.rp-i h3{font-size:21px;font-weight:400;margin:8px 0 6px;line-height:1.35}.rp-i h3 a{color:inherit}.rp-i h3 a:hover{color:var(--rx)}
.rp-i .rp-aut{color:var(--mu);font-size:14px;margin:0 0 8px}.rp-i .rp-res{font-size:14.5px;line-height:1.6;margin:0;color:var(--tx)}
.rp-vazio{padding:46px 0;color:var(--mu);font-size:16px;line-height:1.6;max-width:640px}
.rp-doc{max-width:780px;padding:24px 0 80px}.rp-doc h2{font-size:24px;font-weight:400;margin:44px 0 12px}.rp-doc p,.rp-doc li{font-size:16px;line-height:1.7;color:var(--tx)}.rp-doc ol,.rp-doc ul{padding-left:22px}.rp-doc li{margin:6px 0}
.rp-doc .rp-mini{font-size:13px;color:var(--mu)}
.rp-tb{width:100%;border-collapse:collapse;margin:14px 0;font-size:14.5px}.rp-tb td{border-top:1px solid var(--ln);padding:12px 8px;vertical-align:top;line-height:1.55}.rp-tb td:first-child{font-weight:700;width:34%}
.rp-ficha{display:grid;grid-template-columns:1fr 300px;gap:56px;padding:24px 0 80px}
.rp-ficha .rp-lado{border:1px solid var(--ln);border-radius:18px;padding:24px;align-self:start;position:sticky;top:24px;font-size:14px;line-height:1.55}
.rp-lado a.bt{color:#fff}.rp-lado dd{word-break:break-word}.rp-lado dt{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--mu);margin-top:14px}.rp-lado dd{margin:4px 0 0}.rp-lado a{color:var(--rx)}
.rp-cita{background:#F4F3F8;border-radius:12px;padding:16px 18px;font-size:13.5px;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.rp-copiar{font:inherit;font-size:12px;padding:6px 12px;border-radius:999px;border:1px solid var(--ln);background:#fff;cursor:pointer;margin-top:8px}
.rp-orcid{display:inline-block;font-size:11px;color:#5B8A1F;margin-left:4px}
@media(max-width:900px){.rp-areas{grid-template-columns:1fr 1fr}.rp-ficha{grid-template-columns:1fr}.rp-ficha .rp-lado{position:static}}
@media(max-width:560px){.rp-areas{grid-template-columns:1fr}}

/* layout da página /repositorio/ (09/12 → 23/12/2026: "mais fácil de entender e mais bonita") */
.rpx{padding:28px 0 96px}
.rpx-top{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:56px;align-items:center}
.rpx-top .nt-h{margin:10px 0 18px}.rpx-top .lead{color:var(--mu);font-size:17px;line-height:1.65;margin:0 0 26px;max-width:600px}
.rpx-fatos{display:flex;flex-wrap:wrap;gap:10px;margin:0}.rpx-fatos span{display:inline-flex;align-items:center;gap:8px;font-size:13px;padding:8px 14px;border-radius:999px;background:#F4F1FD;color:#4B3A8C}
.rpx-fatos svg{width:16px;height:16px;color:#8762F3}
.rpx-cta{background:#0F0D16;color:#fff;border-radius:26px;padding:34px 32px;position:relative;overflow:hidden}
.rpx-cta:before{content:"";position:absolute;right:-70px;top:-70px;width:220px;height:220px;border-radius:50%;border:1.5px solid rgba(135,98,243,.55);box-shadow:0 0 60px rgba(135,98,243,.35)}
.rpx-cta .rot{color:#B9A6FF}.rpx-cta h2{font-size:28px;font-weight:300;margin:10px 0 10px;line-height:1.2;position:relative}.rpx-cta p{color:rgba(255,255,255,.7);font-size:14.5px;line-height:1.6;margin:0 0 22px;position:relative}
.rpx-cta .bts{display:flex;flex-wrap:wrap;gap:10px;position:relative}.rpx-cta .bt.esc{color:#fff;border-color:rgba(255,255,255,.4)}
.rpx-sec{margin-top:88px}.rpx-sec>.rot{display:block}.rpx-sec h2.tit2{margin:8px 0 30px}
.rpx-passos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:0;counter-reset:p}
.rpx-passos li{position:relative;padding:0 22px 0 0}
.rpx-passos li:after{content:"";position:absolute;top:27px;left:62px;right:12px;height:1.5px;background:linear-gradient(90deg,#CFC3FA,#EEE9FC)}.rpx-passos li:last-child:after{display:none}
.rpx-ic{width:56px;height:56px;border-radius:18px;background:#F4F1FD;color:#8762F3;display:flex;align-items:center;justify-content:center;margin-bottom:18px;position:relative;z-index:1}
.rpx-ic svg{width:30px;height:30px}
.rpx-passos small{display:block;font:700 10.5px "Space Grotesk",sans-serif;letter-spacing:.2em;color:#8762F3;text-transform:uppercase}
.rpx-passos b{display:block;font-size:17px;font-weight:600;margin:6px 0 6px}.rpx-passos p{margin:0;font-size:14px;line-height:1.55;color:var(--mu)}
.rpx-areas{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.rpx-area{border:1px solid #ECE8F6;background:#FBFAFE;border-radius:22px;padding:26px 24px;display:flex;flex-direction:column;gap:10px}
.rpx-area .rpx-ic{margin:0 0 6px;background:#fff;border:1px solid #ECE8F6}.rpx-area b{font-size:17px;font-weight:600}.rpx-area p{margin:0;font-size:14px;line-height:1.55;color:var(--mu)}
.rpx-area em{margin-top:auto;padding-top:8px;font-style:normal;font:700 10.5px "Space Grotesk",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#8762F3}
.rpx-nota{display:grid;grid-template-columns:44px 1fr;gap:16px;align-items:start;margin-top:28px;padding:20px 24px;border-radius:18px;background:#FFF8EC;border:1px solid #F3E1BD;font-size:14.5px;line-height:1.6}
.rpx-nota svg{width:30px;height:30px;color:#B7791F}.rpx-nota p{margin:0}.rpx-nota a{color:#8762F3}
.rpx-vazio{display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:center;border:1.5px dashed #D8CEF8;border-radius:24px;padding:34px 36px;background:#FDFCFF}
.rpx-vazio .rpx-ic{width:72px;height:72px;border-radius:22px;margin:0}.rpx-vazio .rpx-ic svg{width:38px;height:38px}
.rpx-vazio b{display:block;font-size:20px;font-weight:500;margin-bottom:6px}.rpx-vazio p{margin:0;color:var(--mu);font-size:15px;line-height:1.6;max-width:560px}
.rpx .rp-bar{margin-top:0;border-top:0;padding-top:0}
@media(max-width:1000px){.rpx-top{grid-template-columns:1fr;gap:36px}.rpx-passos{grid-template-columns:1fr 1fr;gap:34px 0}.rpx-passos li:nth-child(2):after{display:none}.rpx-areas{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.rpx-sec{margin-top:64px}.rpx-passos{grid-template-columns:1fr;gap:0}.rpx-passos li{display:grid;grid-template-columns:56px 1fr;gap:0 16px;padding:0 0 26px}
.rpx-passos li .rpx-ic{grid-row:span 3;margin:0}.rpx-passos li:after{top:62px;bottom:4px;left:27px;right:auto;width:1.5px;height:auto;background:#E4DCFB;display:block}.rpx-passos li:last-child:after{display:none}.rpx-passos li:nth-child(2):after{display:block}
.rpx-areas{grid-template-columns:1fr}.rpx-vazio{grid-template-columns:1fr;text-align:left;padding:26px 22px}.rpx-cta{padding:28px 24px}.rpx-cta h2{font-size:24px}}
</style>"""

def _repo_escreve(rel, titulo, desc, og, corpo, raiz, meta=""):
    h = [cabeca(e(titulo), e(desc), URL + rel, og, "website", raiz, "repositorio/", meta), corpo, rodape(raiz)]
    os.makedirs(OUT + rel, exist_ok=True); open(OUT + rel + "index.html", "w", encoding="utf-8").write("\n".join(h)); NOVAS_URLS.append(URL + rel)

REPO_ZEN_COM = ("https://zenodo.org/communities/%s/" % REPO_COM) if REPO_COM else "https://zenodo.org/"
REPO_ZEN_NOVO = ("https://zenodo.org/uploads/new?community=%s" % REPO_COM) if REPO_COM else "https://zenodo.org/uploads/new"

if REPO_ON:
    REPO = _repo_busca()
    for r in REPO: r["area"] = _repo_area(r); r["sl"] = slug(r["titulo"])[:60].strip("-") + "-" + r["id"]
    og_r = cartao("repositorio", "Repositório acadêmico", "Trabalhos em português sobre astronomia e física, com DOI", FC_IMG + "f01_pilares_webb.jpg", .55, .36)
    os.makedirs(OUT + "repositorio/modelo", exist_ok=True)
    for _f in ("modelo_trabalho_estrela_negra.docx", "modelo_trabalho_estrela_negra.tex"):
        if os.path.exists(AQUI + "/repositorio_modelo/" + _f): shutil.copy(AQUI + "/repositorio_modelo/" + _f, OUT + "repositorio/modelo/" + _f)

    # ---------------------------------------------------------------- /repositorio/
    nomes = {k: n for k, n, _, _ in REPO_AREAS}
    def _item(r):
        q = (r["titulo"] + " " + " ".join(a["nome"] for a in r["autores"]) + " " + " ".join(r["palavras"]) + " " + " ".join(r["resumo"][:1])).lower()
        return ('<li class="rp-i" data-c="%s" data-q="%s"><span class="rp-meta">%s · %s</span><h3><a href="%s/">%s</a></h3><p class="rp-aut">%s</p><p class="rp-res">%s</p></li>'
                % (r["area"], e(q), e(nomes[r["area"]]), e(data_ext(r["data"], False) if re.match(r"\d{4}-\d\d-\d\d$", r["data"] or "") else r["data"]),
                   r["sl"], e(r["titulo"]), e(_repo_autores_txt(r)), e(corta(" ".join(r["resumo"]), 280))))
    _SV = lambda d: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % d
    _ICA = {"ensino": '<rect x="4" y="5" width="24" height="15" rx="2"/><path d="M16 20v4M11 29l5-5 5 5M9 15l4-4 3 3 6-6"/>',
            "tcc": '<path d="M2 12l14-7 14 7-14 7z"/><path d="M8 15v6c4 3.5 12 3.5 16 0v-6M28 13v8"/><circle cx="28" cy="23" r="1.5"/>',
            "didatico": '<rect x="7" y="5" width="18" height="24" rx="2.5"/><path d="M12 5V3.5h8V5M11 13h10M11 18h10M11 23h6"/>',
            "traducao": '<path d="M3 7h12M9 4v3M5 7c1 5 4 8 8 10M13 7c-1 4-4 8-9 10"/><path d="M17 28l5-12 5 12M19 23.5h6"/>'}
    _ICP = ['<path d="M16 21V5M10 11l6-6 6 6"/><path d="M5 19v6a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-6"/>',
            '<path d="M16 3l11 4v8c0 7-4.5 11.5-11 14C9.5 26.5 5 22 5 15V7z"/><path d="M11 15.5l3.5 3.5 7-7"/>',
            '<path d="M13 19a5 5 0 0 0 7.1 0l4-4a5 5 0 0 0-7.1-7.1l-1.3 1.3M19 13a5 5 0 0 0-7.1 0l-4 4a5 5 0 0 0 7.1 7.1l1.3-1.3"/>',
            '<circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4c3.5 3.5 5 7.5 5 12s-1.5 8.5-5 12c-3.5-3.5-5-7.5-5-12s1.5-8.5 5-12z"/>']
    _conta = {k: sum(1 for r in REPO if r.get("area") == k) for k, _, _, _ in REPO_AREAS}
    areas_h = "".join('<div class="rpx-area"><span class="rpx-ic">%s</span><b>%s</b><p>%s</p><em>%s</em></div>' % (_SV(_ICA[k]), n, d, ("%d trabalho%s" % (_conta[k], "s" if _conta[k] != 1 else "")) if _conta[k] else "Aberto a envios") for k, n, d, _ in REPO_AREAS)
    passos_h = "".join('<li><span class="rpx-ic">%s</span><small>Passo %d</small><b>%s</b><p>%s</p></li>' % (_SV(_ICP[i]), i + 1, t, d) for i, (t, d) in enumerate([
        ("Você envia", "Faz o depósito do PDF no Zenodo, dentro da comunidade Estrela Negra. É gratuito."),
        ("A gente modera", "Conferimos escopo, formato e integridade, em geral em até 15 dias."),
        ("Ganha um DOI", "O endereço permanente que você usa para citar o trabalho no currículo e no Lattes."),
        ("Fica aberto", "Qualquer pessoa lê e baixa de graça, aqui no site e no Zenodo.")]))
    if REPO:
        bts = '<button class="on" data-f="">Todos</button>' + "".join('<button data-f="%s">%s</button>' % (k, n) for k, n, _, _ in REPO_AREAS if any(r["area"] == k for r in REPO))
        lista = ('<div class="rp-bar"><input id="rp-q" type="search" placeholder="Buscar por título, autor ou tema" aria-label="Buscar no repositório">%s</div><ul class="rp-l">%s</ul><p class="rp-vazio" id="rp-nada" style="display:none">Nenhum trabalho encontrado para essa busca.</p>'
                 % (bts, "".join(_item(r) for r in REPO)))
    else:
        lista = ('<div class="rpx-vazio"><span class="rpx-ic"><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2 2 0 0 1 2-2h7l3 3h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M16 14v7M12.5 17.5h7"/></svg></span>'
                 '<div><b>Os primeiros trabalhos estão em moderação</b><p>O repositório acabou de abrir. Se você tem um TCC, uma sequência didática, um relato de ensino ou uma tradução comentada, o seu pode ser um dos primeiros daqui.</p></div>'
                 '<a class="bt" href="submeter/">Enviar o meu trabalho</a></div>')
    js = """<script>(function(){var q=document.getElementById('rp-q');if(!q)return;var bs=document.querySelectorAll('.rp-bar button'),cat='';
function f(){var t=(q.value||'').toLowerCase().trim(),n=0;document.querySelectorAll('.rp-i').forEach(function(i){var m=(!cat||i.getAttribute('data-c')===cat)&&(!t||i.getAttribute('data-q').indexOf(t)>-1);i.style.display=m?'':'none';if(m)n++});
document.getElementById('rp-nada').style.display=n?'none':'block'}
q.addEventListener('input',f);bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');cat=b.getAttribute('data-f');f()}})})();</script>"""
    _fatos = "".join('<span>%s%s</span>' % (_SV(d), t) for d, t in [('<path d="M6 16.5l6.5 6.5L26 9.5"/>', "DOI permanente"), ('<path d="M6 16.5l6.5 6.5L26 9.5"/>', "Grátis para publicar e ler"), ('<path d="M6 16.5l6.5 6.5L26 9.5"/>', "Guardado no Zenodo, do CERN")])
    corpo = ('</div>' + _REPO_CSS + '<div class="w"><section class="rp rpx">'
             '<div class="rpx-top"><div><span class="rot">Repositório acadêmico</span><h1 class="nt-h">Trabalhos em <span>português</span></h1>'
             '<p class="lead">Um lugar aberto para estudantes, professores e pesquisadores publicarem trabalhos sobre astronomia e física em português, com endereço permanente para citar.</p>'
             '<div class="rpx-fatos">%s</div></div>'
             '<aside class="rpx-cta"><span class="rot">Tem um trabalho na gaveta?</span><h2>Publique o seu TCC, aula ou tradução</h2>'
             '<p>Leva poucos minutos: você envia o PDF pelo Zenodo e a gente modera. Depois ele ganha DOI e aparece aqui.</p>'
             '<div class="bts"><a class="bt" href="submeter/">Como submeter</a><a class="bt esc" href="politica/">Política e critérios</a></div></aside></div>'
             '<div class="rpx-sec"><span class="rot">Como funciona</span><h2 class="tit2">Do envio ao <span style="color:var(--rx)">DOI</span></h2><ol class="rpx-passos">%s</ol></div>'
             '<div class="rpx-sec"><span class="rot">O que você pode publicar</span><h2 class="tit2">Quatro <span style="color:var(--rx)">áreas</span></h2><div class="rpx-areas">%s</div>'
             '<div class="rpx-nota">%s<p><b>Importante:</b> a moderação confere escopo, formato e integridade, mas <b>não é revisão por pares</b>. O repositório não substitui uma revista científica: é uma vitrine com endereço permanente para trabalhos que ficariam na gaveta. Leia a <a href="politica/">política</a>.</p></div></div>'
             '<div class="rpx-sec" id="trabalhos"><span class="rot">Acervo</span><h2 class="tit2">Trabalhos <span style="color:var(--rx)">publicados</span></h2>%s</div>'
             '</section></div>' % (_fatos, passos_h, areas_h, _SV('<circle cx="16" cy="16" r="12.5"/><path d="M16 10v8M16 22.5v.01"/>'), lista) + js)
    _repo_escreve("repositorio/", "Repositório acadêmico · Estrela Negra",
                  "Trabalhos em português sobre ensino e divulgação de astronomia e física, TCCs, material didático e traduções comentadas, com DOI pelo Zenodo.", og_r, corpo, "../")

    # ---------------------------------------------------------------- /repositorio/submeter/
    passos = [
        ("Confira se o trabalho cabe aqui", "Ele precisa ser sobre astronomia ou física e se encaixar numa das quatro áreas: ensino e divulgação, TCC ou iniciação científica, material didático, tradução ou resumo comentado. Veja os critérios na <a href=\"../politica/\">política</a>."),
        ("Prepare o PDF", "Use o modelo (Word ou LaTeX, abaixo) ou o formato do seu curso. O PDF precisa ter título, autores com vínculo, resumo em português, palavras-chave, texto e referências. Imagens de terceiros só com licença que permita o uso e com crédito."),
        ("Crie uma conta no Zenodo", "Entre em zenodo.org com o seu ORCID, GitHub ou e-mail. É gratuito. Se ainda não tem ORCID, crie em orcid.org: ele identifica você em qualquer publicação."),
        ("Faça o depósito na comunidade", "Use o botão abaixo: ele abre o formulário do Zenodo já dentro da comunidade Estrela Negra. Envie o PDF e preencha título, autores (com ORCID e afiliação), descrição (o resumo), data, licença CC BY 4.0 e o tipo do recurso."),
        ("Escolha a área nas palavras-chave", "No campo Keywords, coloque exatamente um destes termos: " + ", ".join("<b>%s</b>" % k for k in ["Ensino e divulgação", "TCC e iniciação científica", "Material didático", "Tradução ou resumo comentado"]) + ". Depois, as palavras-chave do tema."),
        ("Envie para revisão", "Clique em Submit for review. A moderação responde pelo próprio Zenodo, em geral em até 15 dias. Se for aceito, o trabalho ganha DOI e aparece aqui no site no mesmo dia em que o site for atualizado."),
    ]
    tb = [("Tipo do recurso no Zenodo", "Publication → Article (ensino e divulgação, traduções), Publication → Thesis (TCC e iniciação científica) ou Lesson (material didático)."),
          ("Idioma", "Português. Trabalho em outra língua só com resumo em português."),
          ("Licença", "Creative Commons Atribuição 4.0 (CC BY 4.0). Material didático também pode usar CC BY-SA 4.0."),
          ("Tamanho", "Sem limite rígido de páginas. O Zenodo aceita até 50 GB por depósito."),
          ("Custo", "Nenhum, para quem envia e para quem lê.")]
    corpo = ('</div>' + _REPO_CSS + '<div class="w"><section class="rp-doc"><span class="rot">Repositório · submissão</span><h1 class="nt-h">Como <span>submeter</span></h1>'
             '<p>O depósito é feito no Zenodo, o repositório aberto do CERN. Assim o trabalho fica preservado, ganha DOI e continua existindo mesmo que este site mude. O Estrela Negra modera a comunidade e mostra aqui os trabalhos aceitos.</p>'
             '<ol>%s</ol><div class="rp-acoes"><a class="bt" href="%s" rel="noopener">Depositar no Zenodo</a><a class="bt esc" href="../politica/">Ler a política</a></div>'
             '<h2>Modelos para baixar</h2><p>Opcionais. Trazem a estrutura recomendada e já deixam o resumo, as palavras-chave e a licença no lugar certo.</p>'
             '<ul><li><a href="../modelo/modelo_trabalho_estrela_negra.docx" style="color:var(--rx)">Modelo em Word (.docx)</a></li><li><a href="../modelo/modelo_trabalho_estrela_negra.tex" style="color:var(--rx)">Modelo em LaTeX (.tex)</a></li></ul>'
             '<h2>Dados do depósito</h2><table class="rp-tb">%s</table>'
             '<h2>Dúvidas</h2><p>Escreva pela página de <a href="../../contato/" style="color:var(--rx)">contato</a> antes de enviar, se não tiver certeza de que o trabalho cabe no escopo.</p></section></div>'
             % ("".join("<li><b>%s.</b> %s</li>" % (a, b) for a, b in passos), REPO_ZEN_NOVO, "".join("<tr><td>%s</td><td>%s</td></tr>" % x for x in tb)))
    _repo_escreve("repositorio/submeter/", "Como submeter um trabalho · Repositório Estrela Negra",
                  "Passo a passo para depositar um trabalho no repositório do Estrela Negra pelo Zenodo, com DOI gratuito.", og_r, corpo, "../../")

    # ---------------------------------------------------------------- /repositorio/politica/
    sec = [
        ("O que é o repositório", "<p>Um repositório aberto, em português, para trabalhos sobre astronomia e física que normalmente não têm onde ser publicados: TCCs, relatos de ensino, material didático e traduções comentadas. Os arquivos ficam no Zenodo (CERN), dentro da comunidade do Estrela Negra, e este site mostra os trabalhos aceitos.</p>"),
        ("Escopo", "<ul>%s</ul><p>Fica de fora: pesquisa original de astrofísica que deveria ir para o arXiv ou uma revista, opinião sem método, astrologia e pseudociência, material comercial ou publicitário.</p>" % "".join("<li><b>%s.</b> %s</li>" % (n, d) for _, n, d, _ in REPO_AREAS)),
        ("Moderação, não revisão por pares", "<p>Cada envio é lido pela moderação, que confere quatro coisas: se cabe no escopo, se o formato está completo (título, autores, resumo, referências), se as afirmações científicas têm fonte e se não há plágio ou uso indevido de imagens. A moderação não avalia o mérito científico como uma revista faria e não garante que o conteúdo esteja correto. Por isso nenhum trabalho daqui deve ser apresentado como \"revisado por pares\".</p><p>Resposta em até 15 dias, pelo próprio Zenodo. Um envio recusado pode ser corrigido e enviado de novo.</p>"),
        ("Autoria e ética", "<ul><li>Todos os autores listados concordaram com o depósito.</li><li>TCC e iniciação científica: com a concordância do orientador, que deve constar como coautor ou nos agradecimentos.</li><li>Pesquisa com pessoas (questionários, entrevistas, alunos): informe a aprovação do comitê de ética ou a dispensa, e nunca publique dados que identifiquem participantes, em especial menores de idade.</li><li>Uso de inteligência artificial na escrita ou na análise deve ser declarado no próprio texto.</li></ul>"),
        ("Traduções e resumos", "<p>Tradução integral só de artigo com licença aberta que permita obras derivadas (por exemplo, CC BY), com a citação completa e o DOI do original. Para os demais, vale o resumo comentado: um texto seu, que explica o artigo e cita os trechos necessários.</p>"),
        ("Licença e direitos", "<p>Os autores continuam donos do trabalho. Ao depositar, concedem a licença Creative Commons Atribuição 4.0 (CC BY 4.0): qualquer pessoa pode ler, baixar, compartilhar e adaptar, desde que cite os autores. Material didático pode usar CC BY-SA 4.0. Publicar aqui não impede de enviar depois a uma revista, mas confira a política da revista sobre preprints.</p>"),
        ("Correções e retirada", "<p>O Zenodo guarda versões: para corrigir, deposite uma nova versão do mesmo registro. O DOI é permanente e não pode ser apagado. Em caso de erro grave, plágio ou violação de direitos, o trabalho é retirado desta página e o registro no Zenodo recebe um aviso de retirada, como fazem os repositórios acadêmicos.</p>"),
        ("Dados pessoais", "<p>Nome, ORCID e afiliação dos autores são públicos, porque fazem parte da citação. O site não guarda dados de quem envia: o depósito, a conta e a comunicação acontecem no Zenodo, que segue a política de privacidade do CERN.</p>"),
    ]
    corpo = ('</div>' + _REPO_CSS + '<div class="w"><section class="rp-doc"><span class="rot">Repositório · política</span><h1 class="nt-h">Política e <span>critérios</span></h1>%s'
             '<p class="rp-mini" style="margin-top:40px">Versão de 2 de dezembro de 2026. Mudanças nesta política valem para envios a partir da data em que forem publicadas aqui.</p>'
             '<div class="rp-acoes"><a class="bt" href="../submeter/">Como submeter</a><a class="bt esc" href="../">Ver o repositório</a></div></section></div>'
             % "".join("<h2>%s</h2>%s" % x for x in sec))
    _repo_escreve("repositorio/politica/", "Política e critérios · Repositório Estrela Negra",
                  "Escopo, moderação, autoria, licença e retirada de trabalhos no repositório acadêmico do Estrela Negra.", og_r, corpo, "../../")

    # ---------------------------------------------------------------- uma página por trabalho
    for r in REPO:
        rel = "repositorio/%s/" % r["sl"]; raiz = "../../"
        pdf = next((a for a in r["arquivos"] if a["nome"].lower().endswith(".pdf")), None)
        meta = ['<meta name="citation_title" content="%s">' % e(r["titulo"])]
        meta += ['<meta name="citation_author" content="%s">' % e(a["nome"]) for a in r["autores"]]
        if r["data"]: meta.append('<meta name="citation_publication_date" content="%s">' % e(r["data"].replace("-", "/")))
        if r["doi"]: meta.append('<meta name="citation_doi" content="%s">' % e(r["doi"]))
        if pdf: meta.append('<meta name="citation_pdf_url" content="%s">' % e(pdf["url"]))
        meta.append('<meta name="citation_language" content="pt">')
        meta.append('<meta name="citation_publisher" content="Zenodo · Repositório Estrela Negra">')
        if r["subtipo"] == "thesis": meta.append('<meta name="citation_dissertation_institution" content="%s">' % e(r["autores"][0]["afiliacao"] if r["autores"] else ""))
        ld = json.dumps({"@context": "https://schema.org", "@type": "ScholarlyArticle", "headline": r["titulo"], "author": [{"@type": "Person", "name": a["nome"]} for a in r["autores"]],
                         "datePublished": r["data"], "inLanguage": "pt-BR", "license": "https://creativecommons.org/licenses/by/4.0/" if "cc-by" in (r["licenca"] or "").lower() else r["licenca"],
                         "identifier": ("https://doi.org/" + r["doi"]) if r["doi"] else r["zenodo"], "isPartOf": {"@type": "Collection", "name": "Repositório Estrela Negra"}}, ensure_ascii=False)
        meta.append('<script type="application/ld+json">%s</script>' % ld.replace("</", "<\\/"))
        aut_h = "".join('<li>%s%s%s</li>' % (e(a["nome"]), (' <a class="rp-orcid" href="https://orcid.org/%s">ORCID</a>' % e(a["orcid"])) if a["orcid"] else "", (" · <span style=\"color:var(--mu)\">%s</span>" % e(a["afiliacao"])) if a["afiliacao"] else "") for a in r["autores"])
        lado = ('<div class="rp-lado"><dl><dt>Área</dt><dd>%s</dd><dt>Publicado em</dt><dd>%s</dd>%s<dt>Licença</dt><dd>%s</dd>%s<dt>Arquivo</dt><dd>%s</dd></dl>'
                '<p style="margin-top:18px"><a class="bt" href="%s" rel="noopener">%s</a></p><p class="rp-mini" style="font-size:12px;color:var(--mu)">Sem revisão por pares: passou pela moderação do repositório.</p></div>'
                % (e(nomes[r["area"]]), e(data_ext(r["data"], False) if re.match(r"\d{4}-\d\d-\d\d$", r["data"] or "") else r["data"]),
                   ('<dt>DOI</dt><dd><a href="https://doi.org/%s">%s</a></dd>' % (e(r["doi"]), e(r["doi"]))) if r["doi"] else "",
                   e((r["licenca"] or "").upper().replace("-", " ")) or "ver no Zenodo", ('<dt>Versão</dt><dd>%s</dd>' % e(r["versao"])) if r["versao"] else "",
                   e(pdf["nome"]) if pdf else "no Zenodo", (pdf["url"] if pdf else r["zenodo"]), "Baixar o PDF" if pdf else "Abrir no Zenodo"))
        corpo = ('</div>' + _REPO_CSS + '<div class="w"><div class="rp-ficha"><article><span class="rot">Repositório · %s</span><h1 class="nt-h" style="font-size:clamp(28px,4vw,44px)">%s</h1>'
                 '<ul style="list-style:none;padding:0;margin:18px 0 0;line-height:1.8">%s</ul><h2 style="font-size:22px;font-weight:400;margin:36px 0 10px">Resumo</h2>%s%s'
                 '<h2 style="font-size:22px;font-weight:400;margin:36px 0 10px">Como citar</h2><p class="rp-mini" style="color:var(--mu);font-size:13px">ABNT</p><div class="rp-cita" id="c-abnt">%s</div><button class="rp-copiar" data-c="c-abnt">Copiar</button>'
                 '<p class="rp-mini" style="color:var(--mu);font-size:13px;margin-top:22px">BibTeX</p><div class="rp-cita" id="c-bib">%s</div><button class="rp-copiar" data-c="c-bib">Copiar</button>'
                 '<p style="margin-top:36px"><a href="../" style="color:var(--rx)">← Todos os trabalhos</a></p></article>%s</div></div>'
                 '<script>document.querySelectorAll(".rp-copiar").forEach(function(b){b.onclick=function(){var t=document.getElementById(b.getAttribute("data-c")).innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Copiado"},function(){})}})</script>'
                 % (e(nomes[r["area"]]), e(r["titulo"]), aut_h, "".join("<p style=\"font-size:16px;line-height:1.7\">%s</p>" % e(p) for p in r["resumo"]),
                    ('<p style="color:var(--mu);font-size:14px">Palavras-chave: %s</p>' % e(", ".join(r["palavras"]))) if r["palavras"] else "",
                    e(_repo_abnt(r)), e(_repo_bibtex(r)), lado))
        _repo_escreve(rel, "%s · Repositório Estrela Negra" % r["titulo"], corta(" ".join(r["resumo"]), 155) or r["titulo"], og_r, corpo, raiz, "".join(meta))
    print("repositorio:", len(REPO), "trabalhos · comunidade:", REPO_COM or "(ainda não configurada)", "· ativo:", REPO_CFG.get("ativo"))
