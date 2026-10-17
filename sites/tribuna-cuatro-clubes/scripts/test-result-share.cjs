const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let copied,shared,download;
const element=tag=>({tag,children:[],textContent:'',className:'',append(...els){this.children.push(...els)},appendChild(el){this.children.push(el)},querySelector(sel){return this.children.find(c=>sel==='textarea'?c.tag==='textarea':c.className==='tribuna-share-card')||null},setAttribute(){},remove(){},focus(){},select(){},click(){download=this.download}});
const root=element('root');const draw={createLinearGradient:()=>({addColorStop(){}}),fillRect(){},strokeRect(){},fillText(){}};
const context={window:{},document:{createElement:tag=>tag==='canvas'?{getContext:()=>draw,toBlob:fn=>fn({})}:element(tag)},navigator:{share:async data=>{shared=data},clipboard:{writeText:async text=>{copied=text}}},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},setTimeout:fn=>fn()};vm.createContext(context);vm.runInContext(readFileSync('../tribuna-desafio/dist/result-share.js','utf8'),context);
context.window.TribunaShare.mount(root,{title:'La Fecha',subtitle:'2026-10-17',lines:['River: ✓ ✕ ·','Boca: ✓ ✓ ·'],text:'Resultado sin respuestas'});
const card=root.children[0],buttons=card.children[1].children;
(async()=>{await buttons[0].onclick();assert.equal(shared.text,'Resultado sin respuestas');await buttons[1].onclick();assert.equal(copied,'Resultado sin respuestas');await buttons[2].onclick();assert.equal(download,'tribuna-resultado.png');console.log('Compartir nativo, copiar y descargar tarjeta PNG: OK')})().catch(e=>{console.error(e);process.exitCode=1});
