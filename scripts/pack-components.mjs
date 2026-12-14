
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const npm=process.platform==="win32"?"npm.cmd":"npm";
const cfg=JSON.parse(fs.readFileSync(path.join(root,"component-pack-map.json")));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"swatch-component-pack-"));
const archives=path.join(tmp,"archives");fs.mkdirSync(archives);
const run=(args,cwd)=>execFileSync(npm,args,{cwd,encoding:"utf8"});
const verified=[];
try{
 for(const item of cfg.components){
   assert.match(item.directory,/^[a-z][a-z-]+$/);
   const manifest=JSON.parse(fs.readFileSync(path.join(root,item.directory,"package.json")));
   assert.equal(manifest.name,item.packageName);
   assert.deepEqual(Object.keys(manifest.dependencies||{}),[]);
   const [pack]=JSON.parse(run(["pack","--json","--ignore-scripts","--pack-destination",archives],path.join(root,item.directory)));
   assert.equal(pack.name,item.packageName);assert.equal(pack.version,manifest.version);
   assert.deepEqual(pack.files.map(f=>f.path).sort(),[...item.files,'package.json'].sort());
   const install=fs.mkdtempSync(path.join(tmp,item.slug+"-"));
   const artifact=path.join(archives,pack.filename);
   run(["install","--offline","--ignore-scripts","--no-audit","--no-fund",artifact],install);
   const probe=`
      import assert from "node:assert/strict";
      import fs from "node:fs";
      import {fileURLToPath} from "node:url";
      const [name,tag]=process.argv.slice(1);
      const tags=new Map();
      globalThis.customElements={get:tags.get.bind(tags),define:tags.set.bind(tags)};
      await import(name);
      assert.deepEqual([...tags.keys()],[tag]);
      assert(fs.existsSync(fileURLToPath(import.meta.resolve(name+"/styles.css"))));
      assert(fs.existsSync(fileURLToPath(import.meta.resolve(name+"/demo"))));
   `;
   execFileSync(process.execPath,["--input-type=module","-e",probe,item.packageName,item.tag],{cwd:install,stdio:"inherit"});
   const sha256=createHash("sha256").update(fs.readFileSync(artifact)).digest("hex");
   verified.push({...item,version:pack.version,filename:pack.filename,sha256});
   console.log("Independently installed "+item.packageName+"@"+pack.version+" and registered only "+item.tag+".");
 }
 const out=path.join(root,"component-dist");fs.mkdirSync(out,{recursive:true});
 for(const item of verified)fs.copyFileSync(path.join(archives,item.filename),path.join(out,item.filename));
 fs.writeFileSync(path.join(out,"index.json"),JSON.stringify({version:1,components:verified},null,2)+"\n");
 fs.writeFileSync(path.join(out,"SHA256SUMS"),verified.map(x=>x.sha256+"  "+x.filename).join("\n")+"\n");
 console.log("Verified "+verified.length+" tarballs, component-dist/index.json and SHA256SUMS.");
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
