# Estrela Negra · site · PARTE E (02/12/2026): /fontes/ — todas as fontes já usadas nos vídeos, matérias, jornal e fotos do céu,
# organizadas por tipo de instituição, sem repetição, cada uma com os links de onde foi citada.
# Pedido do Bruno: "Dentro do site, coloque uma aba organizando todas as fontes já utilizadas de todas as matérias e vídeos".
# Executado por gera_site.py depois de novas_c.py. Usa DADOS, MATERIAS, JORNAL, FOTOS, legenda_partes, ed_url, cabeca/rodape/pagina.
import collections as _col

_FO_CATS = [
    ("artigos", "Artigos científicos", "Revisados por pares em periódicos acadêmicos. Preprints do arXiv aparecem com o aviso de que estão em revisão."),
    ("agencias", "Agências espaciais", "Comunicados, bancos de dados e páginas oficiais de missões."),
    ("observatorios", "Observatórios e telescópios", "Os grupos que operam os instrumentos e divulgam as observações."),
    ("universidades", "Universidades e institutos", "Grupos de pesquisa e comunicados das instituições dos autores."),
    ("outros", "Sociedades científicas e outras instituições", "União Astronômica Internacional, sociedades científicas e outras publicações institucionais."),
]
_FO_REVISTA = r"(ApJL?|ApJS|AJ|PSJ|A&A|MNRAS|Nature(?: Astronomy| Communications| Physics)?|Science(?: Advances)?|PRL|PRD|Phys\.? ?Rev\.? ?[A-Z]+|Physical Review(?: Letters| [A-Z]+)?|JCAP|Icarus|PNAS|Annu\.? Rev\.?[^,]*)"
_FO_REF = re.compile(_FO_REVISTA + r"\s*,?\s*(\d{1,4})\s*,\s*([A-Z]{0,2}\d+)")
_FO_ARX = re.compile(r"arxiv(?:\.org/abs/|:|/)\s*(\d{4}\.\d{4,5})", re.I)
_FO_PER = re.compile(r"(\bdoi:|\bApJ|\bA&A\b|\bMNRAS\b|Astronomical Journal|Astrophysical Journal|Space Science Reviews|Communications Earth|Sitzungsberichte|\bIcarus\b|Physical Review|\bPRL\b|Nature (?:Astronomy|Communications|Physics)|\bNature,? \d|\bNature \(|\bScience,? \d|Annual Review|Planetary Science Journal|\bJCAP\b)")
_FO_URL = re.compile(r"(https?://[^\s<>)\"]+)")

def _fo_cat(t, u):
    s = (t + " " + u).lower()
    if _FO_REF.search(t + " ") or _FO_PER.search(t) or _FO_ARX.search(s) or any(k in s for k in ("doi.org", "iopscience", "nature.com", "science.org", "aanda.org", "academic.oup.com", "journals.aps.org", "adsabs", "sciencedirect", "springer", "pnas.org", "annualreviews", "arxiv")):
        return "artigos"
    if re.search(r"\b(nasa|esa|jaxa|jpl|isro|cnsa|csa)\b", s) or any(k in s for k in ("nasa.gov", "esa.int", "jaxa.jp", "asc-csa", "isro.gov")):
        return "agencias"
    if re.search(r"\b(eso|noirlab|stsci|ligo|virgo|kagra|alma|nrao|keck|gemini|rubin|chandra|nanograv|eht|event horizon|hubble|webb|jwst|euclid|gaia|vera)\b", s) or any(k in s for k in ("eso.org", "noirlab", "stsci", "webbtelescope", "hubblesite", "ligo", "almaobservatory", "nrao.edu", "cfa.harvard")):
        return "observatorios"
    if re.search(r"observatory|observatório|observatorio", s) and "observatoire" not in s:
        return "observatorios"
    if re.search(r"(\.edu\b|\.ac\.uk|usp\.br|unicamp|ufscar|ufrj|mpg\.de|caltech|universit|instituto|institute|max planck|observatoire|\bucl\b|radboud|\banu\b|breakthrough listen)", s):
        return "universidades"
    return "outros"

def _fo_chave(t, u):
    m = _FO_REF.search(t + " ")
    if m: return "ref:%s|%s|%s" % (re.sub(r"[^a-z]", "", m.group(1).lower()), m.group(2), m.group(3).lower())
    m = _FO_ARX.search(t + " " + u)
    if m: return "arx:" + m.group(1)
    m = re.search(r"\b(eso\d{4}|LA-\d+)", t, re.I)
    if m: return "id:" + m.group(1).lower()
    m = re.search(r"nobel[^0-9]{0,40}(\d{4})", t, re.I)
    if m: return "nobel:" + m.group(1)
    if u: return "url:" + re.sub(r"^https?://(www\.)?", "", u.rstrip("/.").lower())
    return "txt:" + slug(t)

FO = _col.OrderedDict()
def _fo_add(texto, url, onde):
    texto = texto.strip(); url = (url or "").strip().rstrip(".,;")
    if not url:
        m = _FO_URL.search(texto)
        if m: url = m.group(1).rstrip(".,;"); texto = texto.replace(m.group(0), "").strip().rstrip(":—-·").strip()
    if not texto and not url: return
    if texto.startswith(("▶", "#")) or "youtu" in url or "youtube" in texto.lower(): return  # links de outros episódios, não são fonte
    if texto.lower().startswith(("imagem", "imagens", "crédito", "credito", "mesmo artigo")): return
    k = _fo_chave(texto, url)
    f = FO.setdefault(k, dict(t=texto, u=url, onde=[]))
    if len(texto) > len(f["t"]): f["t"] = texto          # fica com a citação mais completa
    if url and not f["u"]: f["u"] = url
    if onde not in f["onde"]: f["onde"].append(onde)

for _d in DADOS:
    for _f in _d["fontes"]: _fo_add(_f, "", ("Vídeo", _d["titulo"], _d["sl"] + "/"))
for _m in MATERIAS:
    for _n, _u in _m["fontes"]: _fo_add(_n, _u, ("Matéria", _m["titulo"], "materias/%s/" % _m["slug"]))
for _n in JORNAL:
    for _f in _n.get("fontes", []): _fo_add(_f.get("nome", ""), _f.get("url", ""), ("Jornal", _n["titulo"], ed_url(_n)))
for _x in FOTOS:
    for _l in legenda_partes(_x.get("legenda", ""))[1]: _fo_add(_l, "", ("Foto do céu", _x["titulo"].split("(")[0].strip(), "fotos/%s/" % _x["sl"]))

for _f in FO.values(): _f["c"] = _fo_cat(_f["t"], _f["u"])
_POR = _col.defaultdict(list)
for _f in FO.values(): _POR[_f["c"]].append(_f)
for _c in _POR: _POR[_c].sort(key=lambda f: (-len(f["onde"]), f["t"].lower()))

def _fo_item(f, raiz):
    tit = '<a href="%s" rel="nofollow">%s</a>' % (e(f["u"]), e(f["t"])) if f["u"] else e(f["t"])
    pre = ' <span class="fo-pre">em revisão</span>' if ("arxiv" in (f["t"] + f["u"]).lower() and not _FO_REF.search(f["t"] + " ")) else ""
    onde = "".join('<a class="fo-o" href="%s%s"><b>%s</b>%s</a>' % (raiz, u, e(tp), e(corta(ti, 70))) for tp, ti, u in f["onde"])
    q = (f["t"] + " " + f["u"] + " " + " ".join(ti for _, ti, _ in f["onde"])).lower()
    return '<li class="fo-i" data-q="%s"><p class="fo-t">%s%s</p><div class="fo-on"><span>Citada em</span>%s</div></li>' % (e(q), tit, pre, onde)

if FO:
    _n_ped = len(_POR.get("artigos", []))
    _n_ondes = len({o[2] for f in FO.values() for o in f["onde"]})
    _css = """<style>
.fo{padding:24px 0 80px}.fo-cab{max-width:760px}.fo-cab p{color:var(--mu);font-size:16px;line-height:1.6}
.fo-num{display:flex;gap:48px;flex-wrap:wrap;margin:36px 0 8px;padding:26px 0;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln)}
.fo-num b{display:block;font-size:44px;font-weight:300;line-height:1}.fo-num span{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--mu)}
.fo-bar{position:sticky;top:0;z-index:5;background:#fff;padding:18px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.fo-bar input{flex:1 1 260px;font:inherit;font-size:15px;padding:12px 18px;border:1px solid var(--ln);border-radius:999px;outline:none}.fo-bar input:focus{border-color:var(--rx)}
.fo-bar button{font:inherit;font-size:12px;letter-spacing:.08em;padding:10px 16px;border-radius:999px;border:1px solid var(--ln);background:#fff;cursor:pointer;color:inherit}
.fo-bar button.on{background:var(--rx);border-color:var(--rx);color:#fff}
.fo-sec{margin-top:48px}.fo-sec h2{font-size:26px;font-weight:400;margin:0}.fo-sec h2 small{font-size:13px;color:var(--mu);margin-left:10px;letter-spacing:.1em}
.fo-sec>p{color:var(--mu);font-size:14px;margin:6px 0 10px}
.fo-l{list-style:none;padding:0;margin:0}.fo-i{padding:18px 0;border-bottom:1px solid var(--ln)}
.fo-t{margin:0 0 10px;font-size:15px;line-height:1.5}.fo-t a{color:inherit;text-decoration:underline;text-decoration-color:rgba(91,63,214,.35);text-underline-offset:3px}.fo-t a:hover{color:var(--rx)}
.fo-pre{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#9A6B12;border:1px solid #E8D3A6;border-radius:999px;padding:2px 8px;margin-left:6px;white-space:nowrap}
.fo-on{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.fo-on>span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mu);margin-right:4px}
.fo-o{font-size:12px;padding:4px 10px;border-radius:999px;background:#F4F3F8;color:inherit;text-decoration:none}.fo-o b{font-weight:700;color:var(--rx);margin-right:6px}.fo-o:hover{background:#ECE8F7}
.fo-vazio{display:none;color:var(--mu);padding:30px 0}
</style>"""
    _secs = "".join('<section class="fo-sec" data-c="%s"><h2>%s<small>%d</small></h2><p>%s</p><ul class="fo-l">%s</ul></section>' % (k, nome, len(_POR[k]), desc, "".join(_fo_item(f, "../") for f in _POR[k]))
                    for k, nome, desc in _FO_CATS if _POR.get(k))
    _bts = '<button class="on" data-f="">Todas</button>' + "".join('<button data-f="%s">%s</button>' % (k, nome) for k, nome, _ in _FO_CATS if _POR.get(k))
    _js = """<script>(function(){var q=document.getElementById('fo-q'),bs=document.querySelectorAll('.fo-bar button'),cat='';
function f(){var t=(q.value||'').toLowerCase().trim(),n=0;document.querySelectorAll('.fo-sec').forEach(function(s){var ok=!cat||s.getAttribute('data-c')===cat,v=0;
s.querySelectorAll('.fo-i').forEach(function(i){var m=ok&&(!t||i.getAttribute('data-q').indexOf(t)>-1);i.style.display=m?'':'none';if(m)v++});s.style.display=v?'':'none';n+=v});
document.querySelector('.fo-vazio').style.display=n?'none':'block'}
q.addEventListener('input',f);bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');cat=b.getAttribute('data-f');f()}})})();</script>"""
    _corpo = ('</div>' + _css + '<div class="w"><section class="fo"><div class="fo-cab"><span class="rot">Transparência</span><h1 class="nt-h">Todas as <span>fontes</span></h1>'
              '<p>Cada número que aparece nos vídeos, matérias, no jornal e nas fotos do céu vem de algum lugar. Aqui estão todas as fontes já usadas pelo canal, sem repetição, organizadas por tipo de instituição e com os links de onde cada uma foi citada.</p></div>'
              '<div class="fo-num"><div><b>%d</b><span>Fontes</span></div><div><b>%d</b><span>Artigos científicos</span></div><div><b>%d</b><span>Páginas que as citam</span></div></div>'
              '<div class="fo-bar"><input id="fo-q" type="search" placeholder="Buscar por autor, revista, instituição ou tema" aria-label="Buscar fontes">%s</div>%s<p class="fo-vazio">Nenhuma fonte encontrada para essa busca.</p></section></div>'
              % (len(FO), _n_ped, _n_ondes, _bts, _secs) + _js)
    pagina("fontes/", "Todas as fontes · Estrela Negra", "Todas as fontes usadas pelo Estrela Negra em vídeos, matérias, jornal e fotos do céu: artigos científicos, NASA, ESA, ESO e observatórios, com os links de onde cada uma foi citada.",
           cartao("fontes", "Transparência", "Todas as fontes do canal", FC_IMG + "f15_smacs0723_webb.jpg"), "fontes/", _corpo)
    print("fontes:", len(FO), "únicas ·", {k: len(v) for k, v in _POR.items()})
