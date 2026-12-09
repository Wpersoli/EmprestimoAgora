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
