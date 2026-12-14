// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
export const RULES={analogous:[-28,0,28],complement:[0,180],triad:[0,120,240],split:[0,154,206]};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));const wrap=h=>((h%360)+360)%360;
export function parseHex(text){let s=String(text).trim();if(!/^#[\da-f]{6}$/i.test(s))throw new RangeError('Use a six-digit RGB hex value');return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);}
export function rgbToHsl(rgb){const [r,g,b]=rgb;let max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)*.5,h=0,s=0;
 if(d){s=d/(1-Math.abs(2*l-1));if(max===r)h=(g-b)/d;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;}
 return [wrap(h*60),s,l];}
export function hslToHex(h,s,l){const a=s*Math.min(l,1-l);const step=n=>{const k=(n+wrap(h)/30)%12;return Math.round(clamp(l-a*Math.max(-1,Math.min(k-3,9-k,1)),0,1)*255).toString(16).padStart(2,'0');};return ('#'+step(0)+step(8)+step(4)).toUpperCase();}
export function palette(color,rule='analogous'){const offsets=RULES[rule];if(!offsets)throw new RangeError('Unknown harmony');const [h,s,l]=rgbToHsl(parseHex(color));return offsets.map((v,i)=>hslToHex(h+v,clamp(s*(i===0?1:.93),0,1),clamp(l+(i===2?.035:0),.1,.9)));}
export function mixLight(color,kelvinOffset=0){const out=parseHex(color).map((v,i)=>v*(1+clamp(kelvinOffset,-1,1)*([.20,.025,-.20][i])));return '#'+out.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join('').toUpperCase();}
export function cssPalette(pins){return ':root {\n'+pins.map((color,i)=>'  --pigment-'+(i+1)+': '+(parseHex(color),color.toUpperCase())+';').join('\n')+'\n}';}
