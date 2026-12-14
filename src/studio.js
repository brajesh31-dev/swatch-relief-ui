import {cssPalette,mixLight,palette} from './pigment.js';

const colors=[['Fired clay','#8A563B'],['Saffron stain','#D9A449'],['Pear oxide','#B7BA77'],['Moss feldspar','#4F785D'],['Canal teal','#3B7E80'],['Prussian slip','#405482'],['Plum ash','#745772'],['Chalk rose','#C4837D']];
const q=s=>document.querySelector(s),grid=q('.tiles'),vessel=q('.vessel'),name=q('#name'),tray=q('.tray'),status=q('.status'),fallback=q('textarea');
const pins=new Set();let selected=0;
const light=q('#lamp'), rule=q('#rule'), suggestions=q('.suggestions'), copyCss=q('#copy-css');
const buttons=colors.map(([name,hex],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',name+' '+hex);b.style.setProperty('--tone',hex);for(const cls of ['tile-chip','tile-mark']){const span=document.createElement('span');span.className=cls;b.append(span);}b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{const offsets={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};const step=offsets[e.key];if(step||e.key==='Home'||e.key==='End'){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?colors.length-1:(selected+step+colors.length)%colors.length;select(next);buttons[next].focus();}});grid.append(b);return b;});
function select(i){vessel.dataset.shift=i>selected?'positive':i<selected?'negative':'';selected=i;const [label,hex]=colors[i];vessel.style.setProperty('--pigment',mixLight(hex,Number(light.value)/100));name.textContent=label+' · '+hex;buttons.forEach((b,j)=>{b.tabIndex=j===i?0:-1;b.setAttribute('aria-checked',String(j===i));b.toggleAttribute('data-near',Math.abs(j-i)===1);});q('#pin').disabled=pins.has(i)||pins.size>=4;renderHarmony();}
function render(){tray.replaceChildren();if(!pins.size)tray.textContent='No pinned colors';for(const i of pins){const span=document.createElement('span'),dot=document.createElement('i');dot.style.backgroundColor=colors[i][1];span.className='pin';span.append(dot,document.createTextNode(colors[i][1]));tray.append(span);}q('#clear').disabled=q('#copy').disabled=copyCss.disabled=!pins.size;select(selected);}
q('#pin').addEventListener('click',()=>{if(pins.size<4)pins.add(selected);render();status.textContent=colors[selected][0]+' pinned.';});
q('#clear').addEventListener('click',()=>{pins.clear();render();fallback.hidden=true;status.textContent='Palette cleared.';q('#pin').focus();});
q('#copy').addEventListener('click',async()=>{const value=[...pins].map(i=>colors[i][1]).join(', ');try{await navigator.clipboard.writeText(value);fallback.hidden=true;status.textContent='Palette copied.';}catch{fallback.value=value;fallback.hidden=false;fallback.focus();fallback.select();status.textContent='Clipboard unavailable. Copy the selected values.';}});
function renderHarmony(){
 suggestions.replaceChildren();
 const reference=pins.size?colors[[...pins][0]][1]:colors[selected][1];
 for(const hex of palette(reference,rule.value)){const swatch=document.createElement('span');swatch.className='suggestion';const color=document.createElement('i');color.style.backgroundColor=hex;swatch.append(color,document.createTextNode(hex));suggestions.append(swatch);}
}
light.addEventListener('input',()=>{vessel.style.setProperty('--pigment',mixLight(colors[selected][1],Number(light.value)/100));light.setAttribute('aria-valuetext',light.value==='0'?'Neutral light':light.value<0?'Cool light':'Warm light');});
rule.addEventListener('change',renderHarmony);
copyCss.addEventListener('click',async()=>{const value=cssPalette([...pins].map(i=>colors[i][1]));try{await navigator.clipboard.writeText(value);fallback.hidden=true;status.textContent='CSS variables copied.';}catch{fallback.hidden=false;fallback.value=value;fallback.focus();fallback.select();status.textContent='Clipboard unavailable. Copy the selected CSS.';}});
select(0);render();
