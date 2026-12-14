import "./swatch-relief.js";
const deck=document.querySelector("swatch-pigment-deck"),light=document.querySelector("swatch-studio-light"),harmony=document.querySelector("swatch-harmony-picker"),palette=document.querySelector("swatch-palette-tray");
function sync(pigment,direction=0){palette.selected=pigment;light.setPigment(pigment.hex,direction);harmony.color=palette.pins[0]?.hex??pigment.hex;}
if(deck&&light&&harmony&&palette){
deck.addEventListener("swatch-select",({detail})=>sync(detail,detail.direction));
palette.addEventListener("swatch-palette",()=>{harmony.color=palette.pins[0]?.hex??deck.pigment.hex});
sync(deck.pigment);
}
