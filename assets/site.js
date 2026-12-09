(()=>{const btn=document.querySelector('.menu');const nav=document.querySelector('.nav');if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='☰'}));}
const sendReferralEvent=(link)=>{const partner=link.dataset.referral;if(!partner)return;const payload={partner,page:location.pathname,placement:link.dataset.placement||'partner-card'};try{window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'referral_click',...payload});window.dispatchEvent(new CustomEvent('referral:click',{detail:payload}));const body=JSON.stringify(payload);const fallback=()=>fetch('/api/referral-click',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'}).catch(()=>{});if(!navigator.sendBeacon||!navigator.sendBeacon('/api/referral-click',new Blob([body],{type:'application/json'})))fallback();}catch(_){}};
document.querySelectorAll('[data-referral]').forEach(link=>link.addEventListener('click',()=>sendReferralEvent(link)));

// Assistente local por regras: não envia mensagens nem dados pessoais a serviços externos.
const referrals={
 facio:{label:'Facio — indicação',url:'https://facio.com.br/indicacao/?amigo=5fb39b16-4201-4cf0-8d7d-d2a9d6d35a81&data=eyJwdWJsaWNJZCI6IjVmYjM5YjE2LTQyMDEtNGNmMC04ZDdkLWQyYTlkNmQzNWE4MSIsImZpcnN0TmFtZSI6IndhZ25lciJ9&utm_source=referral-webview&utm_campaign=referral-lp'},
 jeitto:{label:'Jeitto',url:'https://jeitto.onelink.me/QMGg/pkimsnrv'},
 recargapay:{label:'RecargaPay',url:'https://recargapay.com.br/r/xc30676090-pl9'},
 velotax:{label:'Velotax',url:'https://velot.onelink.me/jmbQ/indicacao'},
 supersim:{label:'SuperSim',url:'https://susim.co/LdVZWvnaIlpYCrfczapHZw=='}
};
const guide={label:'Guia: compare o CET',url:'/custo-efetivo-total.html'};
const answers=[
 {keys:['facio','indicação','indicacao'],text:'A indicação Facio leva você ao ambiente da empresa. Lá você pode consultar as etapas e verificar se há uma oferta disponível. A indicação não garante aprovação; a análise e as condições são definidas pela Facio.',partners:['facio'],guide:{label:'Como funciona a indicação Facio',url:'/como-funciona-facio.html'}},
 {keys:['negativ','nome sujo','restrição','restricao','serasa','spc'],text:'Pessoas com restrição no CPF podem encontrar empresas que avaliam solicitações, mas a aprovação não é garantida. Confira os critérios, o custo total e evite pagar qualquer taxa antecipada.',partners:['facio','supersim','jeitto'],guide:{label:'Cuidados para quem está negativado',url:'/emprestimo-para-negativado.html'}},
 {keys:['fgts','antecipação','antecipacao','saque-aniversário','saque aniversario'],text:'A antecipação do FGTS usa valores futuros do saque-aniversário como garantia e pode reduzir o saldo disponível nos próximos anos. Verifique taxa, CET, número de parcelas/saques comprometidos e regras atuais antes de contratar.',partners:['velotax'],guide:{label:'Guia sobre antecipação do FGTS',url:'/antecipacao-fgts.html'}},
 {keys:['urgente','emergência','emergencia','hoje','rápido','rapido','dinheiro'],text:'Se precisa de dinheiro com urgência, compare primeiro o valor líquido recebido, o CET, o total a pagar e a data da primeira parcela. Não faça Pix ou depósito antecipado para liberar empréstimo.',partners:['facio','jeitto','supersim'],guide:{label:'Alternativas e cuidados para dinheiro urgente',url:'/dinheiro-urgente.html'}},
 {keys:['golpe','seguro','taxa antecipada','pix','depósito','deposito','fraude'],text:'Sinais de alerta: cobrança antecipada para liberar crédito, promessa de aprovação garantida, contato por perfil não oficial ou pressão para decidir. Confirme o domínio/app oficial e nunca compartilhe senhas ou códigos.',partners:['facio'],guide:{label:'Como reconhecer golpes de empréstimo',url:'/golpe-do-emprestimo.html'}},
 {keys:['juros','cet','custo','taxa','parcel','compar'],text:'Compare propostas pelo Custo Efetivo Total (CET), não apenas pela taxa anunciada. Confira valor líquido, número e valor das parcelas, tarifas, seguros e total final. Só contrate se a parcela couber no orçamento.',partners:['facio','jeitto','recargapay','supersim'],guide},
 {keys:['recargapay','recarga pay'],text:'A RecargaPay reúne serviços de pagamento e pode apresentar opções de crédito conforme análise e disponibilidade. Consulte as condições no aplicativo/site oficial e compare o CET antes de aceitar.',partners:['recargapay'],guide},
 {keys:['jeitto'],text:'O Jeitto oferece serviços digitais e pode disponibilizar opções de crédito conforme os critérios da empresa. Consulte o aplicativo oficial para verificar elegibilidade, custos e condições.',partners:['jeitto'],guide},
 {keys:['velotax','código','codigo','9uxh7x'],text:'A Velotax disponibiliza consulta de soluções ligadas a crédito e antecipação. Para antecipação do FGTS, confira o saldo comprometido, o custo total e as regras antes de autorizar.',partners:['velotax'],guide:{label:'Guia sobre antecipação do FGTS',url:'/antecipacao-fgts.html'}},
 {keys:['supersim','super sim'],text:'A SuperSim é uma opção de empréstimo pessoal para consultar. A disponibilidade, a taxa, o prazo e a aprovação dependem da análise feita pela própria empresa.',partners:['supersim'],guide},
 {keys:['document','cpf','dados','senha'],text:'Consulte quais documentos são exigidos somente no canal oficial do parceiro. Não envie CPF, senha, foto de documento ou dados bancários neste chat; ele não coleta nem analisa dados pessoais.',partners:['facio'],guide:{label:'Empréstimo online seguro',url:'/emprestimo-online-seguro.html'}},
 {keys:['parceiro','opções','opcoes','qual','melhor','começar','comecar'],text:'As opções têm critérios e produtos diferentes. Abra os canais oficiais, confira se há oferta para seu perfil e compare CET, prazo e valor total. Não existe parceiro com aprovação garantida.',partners:['facio','jeitto','recargapay','velotax','supersim'],guide}
];
const chat=document.createElement('section');chat.className='ea-chat';chat.setAttribute('aria-label','Assistente de crédito');chat.innerHTML='<button class="ea-chat-launch" type="button" aria-expanded="false" aria-controls="ea-chat-panel"><span aria-hidden="true">▤</span><span> tirar dúvidas</span></button><div class="ea-chat-panel" id="ea-chat-panel" hidden><div class="ea-chat-head"><div><strong>Assistente Empréstimo Agora</strong><small>Orientação rápida sobre parceiros e crédito</small></div><button type="button" class="ea-chat-close" aria-label="Fechar chat">×</button></div><div class="ea-chat-messages" aria-live="polite"><div class="ea-chat-bubble bot">Olá. Posso explicar as opções, os parceiros, o CET e cuidados contra golpes. Não faço análise de crédito nem garanto aprovação. O que você deseja saber?</div></div><div class="ea-chat-suggestions"><button type="button">Quero comparar opções</button><button type="button">Estou negativado</button><button type="button">Antecipação do FGTS</button></div><form class="ea-chat-form"><label class="ea-sr-only" for="ea-chat-input">Digite sua dúvida</label><input id="ea-chat-input" name="message" maxlength="400" placeholder="Digite sua dúvida..." autocomplete="off" required><button type="submit" aria-label="Enviar mensagem">Enviar</button></form><p class="ea-chat-disclaimer">Assistente automático com respostas orientativas. Não informe dados pessoais.</p></div>';
document.body.appendChild(chat);
const launch=chat.querySelector('.ea-chat-launch'),panel=chat.querySelector('.ea-chat-panel'),close=chat.querySelector('.ea-chat-close'),messages=chat.querySelector('.ea-chat-messages'),form=chat.querySelector('.ea-chat-form'),input=chat.querySelector('input');
const toggleChat=(open)=>{panel.hidden=!open;launch.setAttribute('aria-expanded',String(open));if(open)input.focus();};
launch.addEventListener('click',()=>toggleChat(panel.hidden));close.addEventListener('click',()=>toggleChat(false));
document.addEventListener('pointerdown',event=>{if(!panel.hidden&&!chat.contains(event.target))toggleChat(false);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden)toggleChat(false);});
const addMessage=(text,kind)=>{const node=document.createElement('div');node.className='ea-chat-bubble '+kind;node.textContent=text;messages.appendChild(node);return node;};
const addLinks=(node,items)=>{const wrap=document.createElement('div');wrap.className='ea-chat-links';items.forEach(item=>{const a=document.createElement('a');a.textContent=item.label;a.href=item.url;a.target='_blank';a.rel='sponsored nofollow noopener';if(item.partner){a.dataset.referral=item.partner;a.dataset.placement='chat-assistant';a.addEventListener('click',()=>sendReferralEvent(a));}if(item.url.startsWith('/')){a.target='_blank';a.rel='noopener'}wrap.appendChild(a);});node.appendChild(wrap);};
const answer=(raw)=>{const q=raw.toLocaleLowerCase('pt-BR');let found=answers.find(item=>item.keys.some(k=>q.includes(k)));if(!found)found={text:'Posso orientar sobre empréstimo pessoal, comparação de custos, negativação, antecipação do FGTS e prevenção a golpes. Para uma resposta mais precisa, diga qual desses assuntos está buscando. A análise e a aprovação são sempre do parceiro.',partners:['facio','jeitto','supersim'],guide};const node=addMessage(found.text,'bot');const links=(found.partners||['facio']).map(k=>({...referrals[k],partner:k})).filter(item=>item.url);if(!links.some(x=>x.url===referrals.facio.url))links.unshift(referrals.facio);if(found.guide)links.push(found.guide);addLinks(node,links);messages.scrollTop=messages.scrollHeight;};
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value.trim();if(!value)return;addMessage(value,'user');input.value='';answer(value);messages.scrollTop=messages.scrollHeight;});
chat.querySelectorAll('.ea-chat-suggestions button').forEach(b=>b.addEventListener('click',()=>{const value=b.textContent;addMessage(value,'user');answer(value);}));
const topButton=document.createElement('button');topButton.type='button';topButton.className='ea-back-top';topButton.setAttribute('aria-label','Voltar ao topo');topButton.title='Voltar ao topo';topButton.textContent='↑';document.body.appendChild(topButton);
const updateTop=()=>topButton.classList.toggle('visible',window.scrollY>420);window.addEventListener('scroll',updateTop,{passive:true});updateTop();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
})();
(function(){
"use strict";
if(navigator.webdriver || navigator.doNotTrack==="1" || navigator.globalPrivacyControl===true || /bot|crawl|spider|headless|lighthouse|playwright/i.test(navigator.userAgent))return;
const site=location.hostname==="emprestimo-agora.vercel.app"?"ea":location.hostname==="valora-credito-one.vercel.app"?"valora":"";
if(!site)return;
const allowed=site==="ea"?["/","/emprestimo-pessoal-online.html","/dinheiro-urgente.html","/como-funciona-facio.html","/custo-efetivo-total.html","/emprestimo-para-negativado.html","/golpe-do-emprestimo.html","/guias-de-credito.html","/emprestimo-online-seguro.html","/antecipacao-fgts.html","/calculadora-orcamento.html","/sobre.html"]:["/","/emprestimo-pessoal-online","/valora-credito-como-funciona","/quem-somos","/metodologia-editorial","/blog","/blog/credito-pessoal-online-seguro","/blog/como-simular-emprestimo-rapido","/blog/como-comparar-taxas-de-credito","/blog/erros-ao-pedir-emprestimo","/blog/microemprestimo-online-seguro"];
const page=location.pathname;
if(!allowed.includes(page))return;
function channel(){
 if(!document.referrer)return "direct";
 try{
 const h=new URL(document.referrer).hostname.toLowerCase();
 if(h===location.hostname||["emprestimo-agora.vercel.app","valora-credito-one.vercel.app","emprestimoagora.wordpress.com"].includes(h))return "internal";
 if(/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com|search\.brave\.com|yandex\.[a-z.]+)$/.test(h))return "search";
 if(/(^|\.)(facebook\.com|instagram\.com|tiktok\.com|linkedin\.com|youtube\.com|whatsapp\.com|x\.com|twitter\.com|t\.co)$/.test(h))return "social";
 }catch{}
 return "other";
}
const source=channel(),url="https://valora-credito-one.vercel.app/api/metric";
function send(event,partner=""){
 fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({event,page,channel:source,partner}),keepalive:true,credentials:"omit",referrerPolicy:"no-referrer"}).catch(()=>{});
}
if(document.visibilityState==="visible")send("page_view");else{
 const visible=()=>{if(document.visibilityState==="visible"){document.removeEventListener("visibilitychange",visible);send("page_view");}};
 document.addEventListener("visibilitychange",visible);
}
if(site==="ea")document.addEventListener("click",ev=>{if(!ev.isTrusted)return;const a=ev.target.closest?.("[data-referral]");if(a)send("partner_click",a.dataset.referral);});
})();


// GA4: only after affirmative consent. No full outbound URL or personal fields.
(function(){
"use strict";
const id="G-SYVQTXZ90J",key="ea_analytics_consent_v1",disabledKey="ga-disable-"+id;
const eligible=location.hostname==="emprestimo-agora.vercel.app"&&!navigator.webdriver&&!/bot|crawl|spider|headless|lighthouse|playwright/i.test(navigator.userAgent);
if(!eligible)return;
const privacySignal=navigator.doNotTrack==="1"||navigator.globalPrivacyControl===true;
let consent="unset",loaded=false;
try{consent=localStorage.getItem(key)||"unset";}catch{}
if(privacySignal)consent="denied";
window[disabledKey]=true;
const footer=document.querySelector("footer");
if(!footer)return;
const panel=document.createElement("section");
panel.className="ea-analytics-preferences";
panel.id="ea-analytics-preferences";
panel.setAttribute("aria-labelledby","ea-analytics-title");
panel.innerHTML='<div class="wrap"><h2 id="ea-analytics-title">Preferências de privacidade</h2><p>Você pode permitir a medição de audiência pelo Google Analytics. A escolha não altera seu acesso aos conteúdos nem às opções de crédito.</p><div class="ea-consent-actions"><button type="button" data-choice="accepted">Permitir medição</button><button type="button" data-choice="denied">Não permitir</button><a href="/politica-de-privacidade.html">Política de privacidade</a></div><p role="status" class="ea-consent-state"></p></div>';
footer.prepend(panel);
const status=panel.querySelector(".ea-consent-state");
function updateStatus(){status.textContent=privacySignal?"Sua preferência de privacidade do navegador é respeitada. Medição Google desativada.":consent==="accepted"?"Medição Google permitida. Você pode alterar a escolha a qualquer momento.":consent==="denied"?"Medição Google desativada.":"Medição Google desativada até sua escolha.";panel.querySelector('[data-choice="accepted"]').disabled=privacySignal;}
const page=location.origin+location.pathname;
let referrer="";
try{if(document.referrer)referrer=new URL(document.referrer).origin+"/";}catch{}
function load(){
 if(loaded||privacySignal||consent!=="accepted")return;
 loaded=true;
 window[disabledKey]=false;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments);};
 window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 window.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 window.gtag("js",new Date());
 window.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:page,page_referrer:referrer});
 window.gtag("event","page_view",{send_to:id,page_location:page,page_referrer:referrer});
 const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(script);
}
function choose(value){
 if(privacySignal&&value==="accepted")return;
 consent=value;try{localStorage.setItem(key,value);}catch{}
 if(value==="accepted"){
  window[disabledKey]=false;
  if(loaded)window.gtag?.("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  else load();
 }else{
  window[disabledKey]=true;
  if(loaded)window.gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  for(const cookie of document.cookie.split(";")){
   const name=cookie.split("=")[0].trim();
   if(/^_ga(?:_|$)/.test(name)){document.cookie=name+"=; Max-Age=0; path=/; SameSite=Lax; Secure";document.cookie=name+"=; Max-Age=0; path=/; domain="+location.hostname+"; SameSite=Lax; Secure";}
  }
 }
 updateStatus();
}
panel.querySelectorAll("button[data-choice]").forEach(button=>button.addEventListener("click",()=>choose(button.dataset.choice)));
window.addEventListener("referral:click",event=>{
 if(!loaded||consent!=="accepted"||privacySignal)return;
 const d=event.detail||{},partners=["facio","jeitto","recargapay","velotax","supersim"];
 if(!partners.includes(d.partner))return;
 const placement=["article-content","partner-card","chat-assistant"].includes(d.placement)?d.placement:"other";
 window.gtag("event","referral_click",{send_to:id,partner:d.partner,placement,page_location:page});
});
updateStatus();load();
})();
