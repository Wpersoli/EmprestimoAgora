import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import test from "node:test";
const script=readFileSync(new URL("../assets/orcamento.js",import.meta.url),"utf8");
function exercise(values){
  let submit,reset;
  const form={addEventListener(type,cb){if(type==="submit")submit=cb;else if(type==="reset")reset=cb;}};
  const out={textContent:"",children:[],replaceChildren(...children){this.children=children;}};
  const document={getElementById(id){if(id==="budget-calculator")return form;if(id==="budget-result")return out;return {value:values[id]??""};},createElement(){return {textContent:""};}};
  runInNewContext(script,{document,Intl});
  submit({preventDefault(){}});
  return {out,reset,text:out.children.map(p=>p.textContent).join(" ")};
}
test("budget and debt ratio",()=>{const r=exercise({income:"2000",essentials:"1500","current-debt":"100",reserve:"100",installment:"150"});assert.match(r.text,/300,00/);assert.match(r.text,/150,00/);assert.match(r.text,/12,5%/);});
test("negative budget warning",()=>assert.match(exercise({income:"1000",essentials:"1500"}).text,/ficaria negativo/));
test("zero balance with decimal cents",()=>assert.match(exercise({income:"0.3",essentials:"0.1",installment:"0.2"}).text,/Não sobraria margem/));
test("invalid income",()=>assert.match(exercise({income:"0"}).out.textContent,/renda maior que zero/));
test("optional fields and reset",()=>{const r=exercise({income:"100"});assert.match(r.text,/100,00/);r.reset();assert.match(r.out.textContent,/Preencha os valores/);});

const analytics=readFileSync(new URL("../assets/site.js",import.meta.url),"utf8").split("// GA4: only after affirmative consent.")[1];
function gaScenario({saved=null,dnt="0",webdriver=false,gpc=false}={}){
 const controls=[{dataset:{choice:"accepted"}},{dataset:{choice:"denied"}}];
 const status={textContent:""};
 const listeners={},appended=[],storage=new Map();
 if(saved)storage.set("ea_analytics_consent_v1",saved);
 for(const c of controls)c.addEventListener=(name,fn)=>c.click=fn;
 const panel={setAttribute(){},querySelector(s){return s===".ea-consent-state"?status:controls[0]},querySelectorAll(){return controls}};
 const document={referrer:"https://www.google.com/search?q=private",cookie:"",querySelector(){return {prepend(){}}},createElement(tag){return tag==="section"?panel:{}},head:{appendChild(s){appended.push(s)}}};
 const window={addEventListener(n,f){listeners[n]=f}};
 const localStorage={getItem(k){return storage.get(k)},setItem(k,v){storage.set(k,v)}};
 runInNewContext("//"+analytics,{window,document,localStorage,navigator:{webdriver,doNotTrack:dnt,userAgent:"Mozilla",globalPrivacyControl:gpc},location:{hostname:"emprestimo-agora.vercel.app",origin:"https://emprestimo-agora.vercel.app",pathname:"/"},URL,Date});
 return {window,controls,appended,listeners,status,storage};
}
test("GA4 inactive before explicit consent; sanitized manual page and referral event",()=>{
 const s=gaScenario();
 assert.equal(s.appended.length,0);
 s.controls[0].click();
 assert.equal(s.appended.length,1);
 const args=Array.from(s.window.dataLayer,x=>Array.from(x));
 assert.equal(args.find(x=>x[0]==="config")[2].send_page_view,false);
 assert.equal(args.find(x=>x[0]==="event")[2].page_referrer,"https://www.google.com/");
 s.listeners["referral:click"]({detail:{partner:"facio",placement:"partner-card",email:"not-sent",link_url:"not-sent"}});
 const event=Array.from(s.window.dataLayer.at(-1));
 assert.equal(event[1],"referral_click");assert.equal(event[2].partner,"facio");
 assert.equal(event[2].email,undefined);assert.equal(event[2].link_url,undefined);
 s.controls[1].click();
 assert.equal(s.window["ga-disable-G-SYVQTXZ90J"],true);
 const len=s.window.dataLayer.length;
 s.listeners["referral:click"]({detail:{partner:"facio"}});
 assert.equal(s.window.dataLayer.length,len);
});
test("GA4 honors denial and privacy signals",()=>{
 for(const setup of [{saved:"denied"},{saved:"accepted",dnt:"1"},{saved:"accepted",gpc:true},{saved:"accepted",webdriver:true}]){
  const s=gaScenario(setup);assert.equal(s.appended.length,0);
 }
});
