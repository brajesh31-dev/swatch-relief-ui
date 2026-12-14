// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function parseHex(text){let s=String(text).trim();if(!/^#[\da-f]{6}$/i.test(s))throw new RangeError('Use a six-digit RGB hex value');return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);}
export function mixLight(color,kelvinOffset=0){const out=parseHex(color).map((v,i)=>v*(1+clamp(kelvinOffset,-1,1)*([.20,.025,-.20][i])));return '#'+out.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join('').toUpperCase();}
