// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
function parseHex(text){let s=String(text).trim();if(!/^#[\da-f]{6}$/i.test(s))throw new RangeError('Use a six-digit RGB hex value');return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);}
export function cssPalette(pins){return ':root {\n'+pins.map((color,i)=>'  --pigment-'+(i+1)+': '+(parseHex(color),color.toUpperCase())+';').join('\n')+'\n}';}
