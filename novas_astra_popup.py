# Pop-up da Astra na home (21/12/2026, pedido do Bruno): convite para conhecer a plataforma, com a Lyra e CTA para /plataforma/.
# Aparece depois de 5 s ou de rolar 35% da página; some por 7 dias se a pessoa fechar e por 30 dias se clicar no CTA.
# Usado só na home, antes do rodapé (gera_site.py). Identidade da Astra: Space Grotesk, preto com gradiente roxo, lilás #B9A2FF.
def _axp_logo():
    p = AQUI + "/../DA/ASTRA_LOGO/oficial/astra_horizontal_fundo_escuro.svg"
    if os.path.exists(p):
        return re.sub(r"<\?xml[^>]*\?>", "", open(p, encoding="utf-8").read()).replace("<svg ", '<svg role="img" aria-label="Astra Academy" ', 1)
    return "<b>astra</b>"

def astra_popup(raiz):
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    return ('<div class="axp" id="axp" role="dialog" aria-modal="true" aria-labelledby="axp-t" hidden><div class="axp-fundo" data-axp-x></div>'
            '<div class="axp-c"><button type="button" class="axp-x" data-axp-x aria-label="Fechar">×</button>'
            '<div class="axp-a"><img src="%sastra/personagens/traco/lyra.webp" alt="Lyra, tripulante da Astra" width="702" height="1100" loading="lazy"></div>'
            '<div class="axp-t"><span class="axp-logo">%s</span><p class="axp-k">Novo · Astra Academy</p>'
            '<h2 id="axp-t">Matemática e física <em>do 6º ano à faculdade.</em></h2>'
            '<p class="axp-p">Conheça a Astra, a plataforma de estudos do Estrela Negra: matemática e física explicadas passo a passo, exercícios que corrigem na hora e missões que transformam o estudo em jogo.</p>'
            '<ul class="axp-l"><li>Grátis para começar</li><li>Do reforço escolar ao ENEM e à faculdade</li></ul>'
            '<div class="axp-cta"><a class="axp-bt" href="%splataforma/" data-axp-ok>Conhecer a plataforma %s</a><button type="button" class="axp-nao" data-axp-x>Agora não</button></div></div></div></div>'
            % (raiz, _axp_logo(), raiz, seta)
            + "<style>" + _AXP_CSS + "</style><script>" + _AXP_JS + "</script>")

_AXP_CSS = """
.axp{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;font-family:"Space Grotesk",system-ui,sans-serif}
.axp[hidden]{display:none}
.axp-fundo{position:absolute;inset:0;background:rgba(8,7,12,.62);backdrop-filter:blur(4px);opacity:0;transition:opacity .35s}
.axp-c{position:relative;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);width:min(860px,100%);border-radius:24px;overflow:hidden;color:#F1EEE9;
 background:radial-gradient(70% 90% at 22% 70%,rgba(122,92,240,.55),rgba(91,63,208,.12) 55%,rgba(18,16,25,0) 80%),#121019;box-shadow:0 60px 120px -40px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08);
 opacity:0;transform:translateY(24px) scale(.98);transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1)}
.axp.on .axp-fundo{opacity:1}.axp.on .axp-c{opacity:1;transform:none}
.axp-a{position:relative;display:flex;align-items:flex-end;justify-content:center;min-height:440px}
.axp-a img{width:auto;height:112%;max-height:520px;margin-bottom:-6%;filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))}
.axp-t{padding:48px 48px 44px 8px;display:flex;flex-direction:column;justify-content:center}
.axp-logo svg{display:block;height:26px;width:auto}
.axp-k{display:flex;align-items:center;gap:9px;margin:26px 0 12px;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#B9A2FF}
.axp-k:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg)}
.axp h2{margin:0;font:500 clamp(26px,3.2vw,36px)/1.08 "Space Grotesk",system-ui,sans-serif;letter-spacing:-.03em;color:#F1EEE9}.axp h2 em{font-style:normal;color:#B9A2FF}
.axp-p{margin:16px 0 0;font-size:15.5px;line-height:1.6;color:#B5B0C5}
.axp-l{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:8px}
.axp-l li{display:flex;align-items:center;gap:10px;font-size:14px;color:#E8E4F0}
.axp-l li:before{content:"";width:16px;height:16px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3 3 7-7' fill='none' stroke='%23B9A2FF' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat}
.axp-cta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:28px}
.axp-bt{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:14px 26px;border-radius:999px;background:#5B3FD0;color:#fff!important;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;transition:transform .2s,box-shadow .2s}
.axp-bt svg{width:16px;height:16px}.axp-bt:hover{transform:translateY(-1px);box-shadow:0 24px 48px -18px rgba(135,98,243,.85)}
.axp-nao{border:0;background:none;padding:8px 2px;font:500 14px "Space Grotesk",system-ui,sans-serif;color:#8F89A3;cursor:pointer}.axp-nao:hover{color:#F1EEE9}
.axp-x{position:absolute;z-index:2;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(18,16,25,.5);color:#F1EEE9;font-size:22px;line-height:1;cursor:pointer}.axp-x:hover{border-color:#B9A2FF}
@media(max-width:700px){.axp{align-items:end;padding:0}.axp-c{grid-template-columns:minmax(0,1fr);border-radius:22px 22px 0 0;max-height:92vh;overflow-y:auto}
 .axp-a{min-height:0;height:210px;overflow:hidden}.axp-a img{height:auto;width:200px;max-height:none;margin:0;align-self:flex-start;margin-top:14px}
 .axp-t{padding:6px 22px 28px}.axp-k{margin-top:18px}.axp-cta .axp-bt{flex:1 1 100%;justify-content:center}.axp-nao{margin:0 auto}}
@media(prefers-reduced-motion:reduce){.axp-c,.axp-fundo{transition:none}}
"""
_AXP_JS = r"""(function(){var K="astraPopAte",d=document.getElementById("axp");if(!d)return;try{if(+localStorage.getItem(K)>Date.now())return}catch(e){}
var aberto=false,foco;function abre(){if(aberto)return;aberto=true;foco=document.activeElement;d.hidden=false;requestAnimationFrame(function(){d.classList.add("on")});var b=d.querySelector(".axp-bt");b&&b.focus({preventScroll:true});limpa()}
function fecha(dias){try{localStorage.setItem(K,Date.now()+dias*864e5)}catch(e){}d.classList.remove("on");setTimeout(function(){d.hidden=true},400);document.removeEventListener("keydown",esc);foco&&foco.focus&&foco.focus({preventScroll:true})}
function esc(e){if(e.key==="Escape")fecha(7)}document.addEventListener("keydown",esc);
d.addEventListener("click",function(e){if(e.target.closest("[data-axp-x]"))fecha(7);else if(e.target.closest("[data-axp-ok]"))fecha(30)});
var t=setTimeout(abre,5000);function rola(){if(scrollY>(document.body.scrollHeight-innerHeight)*.35)abre()}addEventListener("scroll",rola,{passive:true});
function limpa(){clearTimeout(t);removeEventListener("scroll",rola)}})()"""

# Seção da Astra na home (21/12/2026, Bruno): substitui o antigo bloco "Aprenda do começo" de /estudos/, que virou a Astra.
def astra_home(raiz):
    seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    P = raiz + "astra/personagens/"
    IT = [("Do 6º ano à faculdade", "Matemática na ordem da escola, do reforço ao ENEM e ao começo da graduação. A física vem junto."),
          ("Aula ilustrada, exercício corrigido", "Cenas e slides explicam a ideia. No exercício, você sabe na hora se acertou e vê o caminho certo quando erra."),
          ("Estudar vira jogo", "Um Modo História com vídeos animados, missões, medalhas e um tripulante que estuda com você.")]
    med = "".join('<img src="%smedalhas/md-%s.webp" alt="" loading="lazy">' % (P, m) for m in ("bronze", "prata", "ouro", "platina", "estelar"))
    return ('<div class="w"><section class="axh"><div class="axh-t"><span class="axh-logo">%s</span><p class="axh-k"><span>Novo · a plataforma de matemática do Estrela Negra</span></p>'
            '<h2>Matemática explicada <em>até fazer sentido.</em></h2>'
            '<ul class="axh-l">%s</ul>'
            '<div class="axh-cta"><a class="axh-bt" href="%splataforma/">Conhecer a plataforma %s</a><a class="axh-ln" href="%splataforma/#planos">Ver planos</a></div>'
            '<p class="axh-g">Grátis para começar</p></div>'
            '<div class="axh-a"><img src="%straco/lyra.webp" alt="Lyra, tripulante da Astra" width="702" height="1100" loading="lazy"><div class="axh-m">%s</div></div></section></div>'
            % (_axp_logo(), "".join('<li><b>%s</b><span>%s</span></li>' % x for x in IT), raiz, seta, raiz, P, med)
            + "<style>" + _AXH_CSS + "</style>")

_AXH_CSS = """
.axh{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:stretch;margin:24px 0;border-radius:28px;overflow:hidden;color:#F1EEE9;font-family:"Space Grotesk",system-ui,sans-serif;
 background:radial-gradient(55% 75% at 78% 62%,rgba(122,92,240,.55),rgba(91,63,208,.14) 55%,rgba(18,16,25,0) 80%),#121019;box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.axh-t{padding:72px 24px 72px 72px;display:flex;flex-direction:column;justify-content:center}
.axh-logo svg{display:block;height:30px;width:auto}
.axh-k{display:flex;align-items:center;gap:10px;margin:30px 0 14px;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#B9A2FF}
.axh-k:before{content:"";width:6px;height:6px;background:currentColor;transform:rotate(45deg);flex:none}
.axh h2{margin:0;font:500 clamp(30px,3.6vw,48px)/1.06 "Space Grotesk",system-ui,sans-serif;letter-spacing:-.03em;color:#F1EEE9;max-width:560px}.axh h2 em{font-style:normal;color:#B9A2FF}
.axh-l{list-style:none;margin:32px 0 0;padding:0;display:grid;gap:0;max-width:520px;border-top:1px solid rgba(255,255,255,.1)}
.axh-l li{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:20px;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.1)}
.axh-l b{font-weight:500;font-size:15.5px;color:#F1EEE9}.axh-l span{font-size:14px;line-height:1.5;color:#B5B0C5}
.axh-cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px;margin-top:34px}
.axh-bt{display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:15px 28px;border-radius:999px;background:#5B3FD0;color:#fff!important;font:500 15px/1 "Space Grotesk",system-ui,sans-serif;text-decoration:none;transition:transform .2s,box-shadow .2s}
.axh-bt svg{width:16px;height:16px}.axh-bt:hover{transform:translateY(-1px);box-shadow:0 24px 48px -18px rgba(135,98,243,.85)}
.axh-ln{font-weight:500;font-size:15px;color:#F1EEE9!important;text-decoration:none;border-bottom:1px solid rgba(241,238,233,.4);padding-bottom:3px}.axh-ln:hover{border-color:#B9A2FF}
.axh-g{margin:18px 0 0;font-size:13px;color:#8F89A3}
.axh-a{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:560px}
.axh-a img{width:auto;height:92%;max-height:600px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.4))}
.axh-m{position:absolute;bottom:36px;display:flex;gap:10px;padding:10px 16px;border-radius:999px;background:rgba(18,16,25,.6);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px)}
.axh-m img{width:40px;height:40px;filter:none}
@media(max-width:900px){.axh{grid-template-columns:minmax(0,1fr)}.axh-t{padding:48px 24px 8px}.axh-a{min-height:0;height:420px}.axh-a img{height:100%}}
@media(max-width:560px){.axh{border-radius:22px}.axh-t{padding:40px 20px 4px}.axh-l li{grid-template-columns:minmax(0,1fr);gap:4px}.axh-bt{flex:1 1 100%;justify-content:center}.axh-a{height:360px}.axh-m img{width:32px;height:32px}}
"""
