// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
import {palette,RULES} from "./math.js";
export {palette,RULES,parseHex,rgbToHsl,hslToHex} from "./math.js";
const Base=globalThis.HTMLElement??class {};
const tag="swatch-harmony-picker";
const link=new URL("./styles.css",import.meta.url).href;
const register=(target=globalThis.customElements)=>{if(!target||target.get(tag))return false;target.define(tag,HarmonyPicker);return true};
export {register};
const label={analogous:"Analogous",complement:"Complement",triad:"Triad",split:"Split complement"};
export class HarmonyPicker extends Base{
 #color="#8A563B";#rule="analogous";
 connectedCallback(){
  if(!this.shadowRoot)this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML='<link rel="stylesheet" href="'+link+'"><label for="rule">Harmony</label><select id="rule">'+Object.keys(RULES).map(key=>'<option value="'+key+'">'+label[key]+'</option>').join("")+'</select><div class="suggestions" aria-label="Suggested palette"></div>';
  this.shadowRoot.querySelector("select").addEventListener("change",e=>{this.rule=e.target.value;this.dispatchEvent(new CustomEvent("swatch-harmony",{detail:{color:this.color,rule:this.rule,colors:this.colors},bubbles:true,composed:true}))});this.reflect();
 }
 get color(){return this.#color}
 set color(value){palette(value,this.#rule);this.#color=String(value).trim().toUpperCase();this.reflect()}
 get rule(){return this.#rule}
 set rule(value){palette(this.#color,value);this.#rule=value;this.reflect()}
 get colors(){return palette(this.#color,this.#rule)}
 reflect(){
  const list=this.shadowRoot?.querySelector(".suggestions");if(!list)return;
  this.shadowRoot.querySelector("select").value=this.#rule;
  list.replaceChildren(...this.colors.map(hex=>{const span=document.createElement("span"),ink=document.createElement("i");span.className="suggestion";ink.style.backgroundColor=hex;ink.setAttribute("aria-hidden","true");span.append(ink,document.createTextNode(hex));return span}));
 }
}
register();
