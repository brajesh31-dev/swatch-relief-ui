// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
import {mixLight} from "./mix.js";
export {mixLight};
const Base=globalThis.HTMLElement??class {};
const tag="swatch-studio-light";
const link=new URL("./styles.css",import.meta.url).href;
const register=(target=globalThis.customElements)=>{if(!target||target.get(tag))return false;target.define(tag,StudioLight);return true};
export {register};
export class StudioLight extends Base{
 #color="#8A563B";#temperature=0;#direction=0;
 connectedCallback(){
  if(!this.shadowRoot)this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML='<link rel="stylesheet" href="'+link+'"><div class="scene"><div class="vessel" aria-hidden="true"></div><span class="meter" aria-hidden="true"></span></div><label for="lamp">Studio light</label><input type="range" id="lamp" min="-100" max="100" value="0">';
  this.shadowRoot.querySelector("input").addEventListener("input",e=>{this.temperature=e.target.valueAsNumber;this.dispatchEvent(new CustomEvent("swatch-light",{detail:{temperature:this.temperature,pigment:this.color,glaze:this.glaze},bubbles:true,composed:true}))});this.reflect();
 }
 get color(){return this.#color}
 set color(value){this.setPigment(value)}
 setPigment(value,direction=0){this.#color=mixLight(value);this.#direction=Math.sign(direction)||0;this.reflect()}
 get temperature(){return this.#temperature}
 set temperature(value){const n=Number(value);if(!Number.isFinite(n))throw new TypeError("Use a finite temperature offset");this.#temperature=Math.max(-100,Math.min(100,Math.round(n)));this.reflect()}
 get glaze(){return mixLight(this.#color,this.#temperature/100)}
 reflect(){
  const vessel=this.shadowRoot?.querySelector(".vessel");if(!vessel)return;
  const range=this.shadowRoot.querySelector("input");
  range.value=this.#temperature;const tone=this.#temperature===0?"Neutral light":this.#temperature<0?"Cool light":"Warm light";
  range.setAttribute("aria-valuetext",tone+(this.#temperature===0?"":", "+Math.abs(this.#temperature)+" percent"));
  this.shadowRoot.querySelector(".meter").textContent=this.glaze;
  vessel.style.setProperty("--pigment",this.glaze);vessel.dataset.shift=this.#direction>0?"positive":this.#direction<0?"negative":"";
  this.shadowRoot.querySelector(".scene").style.setProperty("--angle",(110+this.#temperature*.24)+"deg");
 }
}
register();
