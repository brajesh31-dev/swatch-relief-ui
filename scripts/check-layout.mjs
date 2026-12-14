
import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";
const map=JSON.parse(fs.readFileSync("component-pack-map.json"));
assert.equal(map.components.length,4);
assert(!fs.existsSync("src"),"Root src is generated for Pages only");
assert.equal(new Set(map.components.map(x=>x.tag)).size,4);
const custom=JSON.parse(fs.readFileSync("custom-elements.json"));
assert.deepEqual(custom.modules.map(x=>x.declarations[0].tagName),map.components.map(x=>x.tag));
for(const item of map.components){
 const {slug,directory,tag,packageName,files}=item;assert.equal(directory,slug);assert.equal(tag,"swatch-"+slug);assert.match(slug,/^[a-z][a-z-]+$/);
 const base=directory+"/",p=JSON.parse(fs.readFileSync(base+"package.json"));
 assert.equal(p.name,packageName);assert.equal(packageName,"@brajesh31-dev/swatch-relief-ui-"+slug);
 assert.equal(p.license,"MIT");assert.equal(p.type,"module");assert.deepEqual(p.files,files);
 for(const f of p.files)assert(fs.statSync(base+f).isFile(),base+f);
 assert.equal(Object.keys(p.dependencies||{}).length,0);
 for(const f of files.filter(x=>x.endsWith(".js"))){
  const source=fs.readFileSync(base+f,"utf8");
  for(const m of source.matchAll(/(?:import|export)[^\n]*?from\s*["']([^"']+)/g)){assert(m[1].startsWith("./")&&files.includes(m[1].slice(2)),"Standalone entry may import only its own support files");}
  execFileSync(process.execPath,["--check",base+f],{stdio:"inherit"});
 }
 assert.match(fs.readFileSync(base+"index.html","utf8"),new RegExp("<"+tag+"(?:\\s|>)"));
}
for(const x of ["pigment-core.js","swatch-relief.js","workbench.js"])execFileSync(process.execPath,["--check",x],{stdio:"inherit"});
console.log("Four isolated Swatch Relief components, manifests, and umbrella compatibility source verified.");
