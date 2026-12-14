
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const out="site", catalog=JSON.parse(fs.readFileSync("component-pack-map.json"));
const commit=process.env.GITHUB_SHA||null;
if(commit!==null)assert.match(commit,/^[a-f0-9]{40}$/);
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
for(const f of ["index.html","workbench.css","workbench.js","pigment-core.js","swatch-relief.js","component-pack-map.json","custom-elements.json","llms.txt","llm.txt"])fs.copyFileSync(f,path.join(out,f));
fs.cpSync("assets",path.join(out,"assets"),{recursive:true});
for(const {directory,files} of catalog.components){
 assert.match(directory,/^[a-z][a-z-]+$/);
 fs.mkdirSync(path.join(out,directory));
 for(const f of files)fs.copyFileSync(path.join(directory,f),path.join(out,directory,f));
}
const legacy=path.join(out,"src");fs.mkdirSync(legacy);
fs.writeFileSync(path.join(legacy,"pigment.js"),'export * from "../pigment-core.js";\n');
fs.writeFileSync(path.join(legacy,"studio.js"),'import "../workbench.js";\n');
fs.writeFileSync(path.join(out,".nojekyll"),"");
fs.writeFileSync(path.join(out,"version.json"),JSON.stringify({commit})+"\n");
if(fs.existsSync("component-dist/index.json")){
 const index=JSON.parse(fs.readFileSync("component-dist/index.json"));
 assert.equal(index.components.length,catalog.components.length);
 const downloads=path.join(out,"downloads","components");fs.mkdirSync(downloads,{recursive:true});
 for(const item of index.components){
  const pin=catalog.components.find(x=>x.slug===item.slug);assert.equal(item.packageName,pin?.packageName);
  const manifest=JSON.parse(fs.readFileSync(path.join(pin.directory,"package.json")));assert.equal(item.version,manifest.version);
  assert.match(item.filename,/^[\w.-]+\.tgz$/);
  const file=fs.readFileSync(path.join("component-dist",item.filename));
  assert.equal(createHash("sha256").update(file).digest("hex"),item.sha256);
  fs.writeFileSync(path.join(downloads,item.filename),file);
 }
 for(const f of ["index.json","SHA256SUMS"])fs.copyFileSync(path.join("component-dist",f),path.join(downloads,f));
}
console.log("Built the full workbench, four standalone components, and virtual legacy Page routes.");
