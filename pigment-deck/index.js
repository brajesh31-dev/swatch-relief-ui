// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
const Base=globalThis.HTMLElement??class {};
const tag="swatch-pigment-deck";
const link=new URL("./styles.css",import.meta.url).href;
const register=(target=globalThis.customElements)=>{if(!target||target.get(tag))return false;target.define(tag,PigmentDeck);return true};
export {register};
export const defaultPigments=Object.freeze([
 ["Fired clay","#8A563B"],["Saffron stain","#D9A449"],["Pear oxide","#B7BA77"],["Moss feldspar","#4F785D"],["Canal teal","#3B7E80"],["Prussian slip","#405482"],["Plum ash","#745772"],["Chalk rose","#C4837D"]
].map(([label,hex])=>Object.freeze({label,hex})));
const hexOk=h=>/^#[\da-f]{6}$/i.test(h);
export class PigmentDeck extends Base{
 #colors=[...defaultPigments];#index=0;
 connectedCallback(){if(!this.shadowRoot)this.attachShadow({mode:"open"});this.render()}
 get pigment(){return {...this.#colors[this.#index]}}
 get pigments(){return this.#colors.map(p=>({...p}))}
 set pigments(list){
  if(!Array.isArray(list)||!list.length||list.length>24||list.some(p=>!p||!hexOk(p.hex)||typeof p.label!=="string"||!p.label.trim()))throw new TypeError("Use 1–24 named RGB pigments");
  this.#colors=list.map(({label,hex})=>({label,hex:hex.toUpperCase()}));this.#index=0;if(this.isConnected)this.render();
 }
 choose(index,notify=false){
  if(!Number.isInteger(index)||index<0||index>=this.#colors.length)return false;
  const before=this.#index;this.#index=index;const pigment=this.pigment;
  this.shadowRoot?.querySelectorAll("button").forEach((b,i)=>{b.tabIndex=i===index?0:-1;b.setAttribute("aria-checked",String(i===index));b.toggleAttribute("data-near",Math.abs(i-index)===1)});
  const title=this.shadowRoot?.querySelector(".name");if(title)title.textContent=pigment.label+" · "+pigment.hex;
  if(notify&&before!==index)this.dispatchEvent(new CustomEvent("swatch-select",{detail:{...pigment,index,direction:Math.sign(index-before)},bubbles:true,composed:true}));return true;
 }
 render(){
  this.shadowRoot.innerHTML='<link rel="stylesheet" href="'+link+'"><div class="tiles" role="radiogroup" aria-label="Glaze pigments"></div><output class="name" aria-hidden="true"></output>';
  const grid=this.shadowRoot.querySelector(".tiles");grid.style.setProperty("--columns",Math.min(8,this.#colors.length));
  this.#colors.forEach(({label,hex},i)=>{
   const b=document.createElement("button");b.type="button";b.setAttribute("role","radio");b.setAttribute("aria-label",label+" "+hex);b.style.setProperty("--tone",hex);
   b.innerHTML='<span class="tile-chip" aria-hidden="true"></span><span class="tile-mark" aria-hidden="true"></span>';
   b.addEventListener("click",()=>this.choose(i,true));b.addEventListener("keydown",e=>{
    const direction=({ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1})[e.key];
    if(typeof direction!=="number"&&e.key!=="Home"&&e.key!=="End")return;
    e.preventDefault();const n=this.#colors.length,next=e.key==="Home"?0:e.key==="End"?n-1:(i+direction+n)%n;
    this.choose(next,true);grid.children[next].focus()
   });grid.append(b);
  });this.choose(this.#index);
 }
}
register();
