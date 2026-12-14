// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
import {cssPalette} from "./format.js";
export {cssPalette};
const Base=globalThis.HTMLElement??class {};
const tag="swatch-palette-tray";
const link=new URL("./styles.css",import.meta.url).href;
const register=(target=globalThis.customElements)=>{if(!target||target.get(tag))return false;target.define(tag,PaletteTray);return true};
export {register};
export class PaletteTray extends Base{
 #pins=[];#epoch=0;#current={label:"Fired clay",hex:"#8A563B"};
 connectedCallback(){
  if(!this.shadowRoot)this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML='<link rel="stylesheet" href="'+link+'"><div class="controls"><button type="button" id="pin">Pin color</button><button type="button" id="clear">Clear</button><button type="button" id="copy">Copy palette</button><button type="button" id="copy-css">Copy CSS variables</button></div><div class="tray" aria-label="Pinned pigments"></div><p class="status" role="status"></p><textarea hidden aria-label="Palette values" readonly></textarea>';
  const q=s=>this.shadowRoot.querySelector(s);
  q("#pin").addEventListener("click",()=>this.pin(this.#current));q("#clear").addEventListener("click",()=>{this.clear();q("#pin").focus()});q("#copy").addEventListener("click",()=>this.copy("plain"));q("#copy-css").addEventListener("click",()=>this.copy("css"));this.render();
 }
 disconnectedCallback(){this.#epoch+=1}
 get pins(){return this.#pins.map(item=>({...item}))}
 set selected({label,hex}){cssPalette([hex]);this.#current={label:String(label),hex:hex.trim().toUpperCase()};this.render()}
 pin(item){const {label,hex}=item;cssPalette([hex]);const value=hex.trim().toUpperCase();if(this.#pins.length>=4||this.#pins.some(p=>p.hex===value))return false;this.#pins.push({label:String(label),hex:value});this.changed(label+" pinned.");return true}
 remove(hex){const index=this.#pins.findIndex(p=>p.hex===String(hex).toUpperCase());if(index<0)return false;const [gone]=this.#pins.splice(index,1);this.changed(gone.label+" removed.");return true}
 clear(){if(!this.#pins.length)return;this.#pins=[];this.changed("Palette cleared.")}
 serialize(format="plain"){const values=this.#pins.map(p=>p.hex);if(format==="css")return cssPalette(values);if(format==="plain")return values.join(", ");throw new RangeError("Unknown export format")}
 changed(message){this.#epoch+=1;this.render();if(this.shadowRoot){this.shadowRoot.querySelector("textarea").hidden=true;this.shadowRoot.querySelector(".status").textContent=message}this.dispatchEvent(new CustomEvent("swatch-palette",{detail:{pins:this.pins},bubbles:true,composed:true}))}
 async copy(format){
  if(!this.#pins.length)return;
  const epoch=++this.#epoch,text=this.serialize(format),area=this.shadowRoot.querySelector("textarea"),status=this.shadowRoot.querySelector(".status");
  try{await navigator.clipboard.writeText(text);if(epoch!==this.#epoch)return;area.hidden=true;status.textContent=format==="css"?"CSS variables copied.":"Palette copied."}
  catch{if(epoch!==this.#epoch)return;area.value=text;area.hidden=false;area.focus();area.select();status.textContent="Clipboard unavailable. Copy the selected "+(format==="css"?"CSS.":"values.")}
 }
 render(){
  const tray=this.shadowRoot?.querySelector(".tray");if(!tray)return;
  tray.replaceChildren();
  if(!this.#pins.length)tray.textContent="No pinned colors";
  for(const {label,hex} of this.#pins){const chip=document.createElement("span"),ink=document.createElement("i"),remove=document.createElement("button");chip.className="pin";ink.style.backgroundColor=hex;ink.setAttribute("aria-hidden","true");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove "+label+" "+hex);remove.onclick=()=>{this.remove(hex);this.shadowRoot.querySelector("#pin").disabled?this.shadowRoot.querySelector("#clear").focus():this.shadowRoot.querySelector("#pin").focus()};chip.append(ink,document.createTextNode(hex),remove);tray.append(chip)}
  const q=s=>this.shadowRoot.querySelector(s);q("#pin").disabled=this.#pins.length>=4||this.#pins.some(p=>p.hex===this.#current.hex);q("#clear").disabled=q("#copy").disabled=q("#copy-css").disabled=!this.#pins.length;
 }
}
register();
