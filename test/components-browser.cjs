
const {chromium}=require(process.env.SWATCH_PLAYWRIGHT_PATH||"playwright-core");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const path=require("node:path");
const catalog=JSON.parse(fs.readFileSync("component-pack-map.json","utf8")).components;
const tags=catalog.map(x=>x.tag);
const url=p=>pathToFileURL(path.join(process.cwd(),p)).href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_BIN,headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--allow-file-access-from-files"]});
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:1100,height:850}});
  page.setDefaultTimeout(6500);page.on("pageerror",error=>errors.push(error.message));
  await page.addInitScript(()=>{Object.defineProperty(navigator,"clipboard",{value:{writeText:()=>Promise.reject(new Error("Clipboard blocked in fixture"))}})});
  await page.goto(url("site/index.html"));
  const deck=page.locator("swatch-pigment-deck"), light=page.locator("swatch-studio-light"), harmony=page.locator("swatch-harmony-picker"), palette=page.locator("swatch-palette-tray");
  await deck.getByRole("radio",{name:/Fired clay/}).press("ArrowRight");
  assert.equal(await deck.getByRole("radio",{name:/Saffron stain/}).getAttribute("aria-checked"),"true");
  assert.equal(await light.evaluate(e=>e.color),"#D9A449");
  await light.getByRole("slider",{name:"Studio light"}).press("End");
  assert.notEqual(await light.evaluate(e=>e.glaze),"#D9A449");
  await palette.getByRole("button",{name:"Pin color"}).click();
  assert.equal(await palette.evaluate(e=>e.pins[0].hex),"#D9A449");
  await deck.getByRole("radio",{name:/Saffron stain/}).press("ArrowRight");
  assert.equal(await light.evaluate(e=>e.color),"#B7BA77");assert.equal(await harmony.evaluate(e=>e.color),"#D9A449");
  await harmony.getByRole("combobox",{name:"Harmony"}).selectOption("complement");assert.equal(await harmony.locator(".suggestion").count(),2);
  await palette.getByRole("button",{name:"Copy CSS variables"}).click();
  const copy=palette.getByRole("textbox",{name:"Palette values"});
  assert.match(await copy.inputValue(),/--pigment-1: #D9A449/);
  assert.equal(await copy.evaluate(e=>e===e.getRootNode().activeElement),true);
  await palette.getByRole("button",{name:/Remove Saffron stain/}).click();assert.equal(await palette.evaluate(e=>e.pins.length),0);
  assert.equal(await harmony.evaluate(e=>e.color),"#B7BA77");
  const legacy=await page.evaluate(async target=>{const old=await import(target);return [old.mixLight("#8A563B",0),old.palette("#FF0000","complement").length]},url("site/src/pigment.js"));
  assert.deepEqual(legacy,["#8A563B",2]);
  await page.evaluate(async target=>{await import(target)},url("site/src/studio.js"));
  for(const {slug,tag} of catalog){
   const mobile=await browser.newPage({viewport:{width:375,height:740},isMobile:true,hasTouch:true,reducedMotion:"reduce"});
   mobile.setDefaultTimeout(6500);mobile.on("pageerror",error=>errors.push(error.message));
   await mobile.goto(url("site/"+slug+"/index.html"));await mobile.waitForFunction(tag=>!!customElements.get(tag),tag);
   assert.deepEqual(await mobile.evaluate(tags=>tags.filter(t=>customElements.get(t)),tags),[tag]);
   assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,slug+" mobile width");
   const host=mobile.locator(tag);
   switch(slug){
    case "pigment-deck": {
     const radio=host.getByRole("radio",{name:/Canal teal/});await radio.tap();assert.equal(await radio.getAttribute("aria-checked"),"true");assert.equal(await radio.evaluate(e=>getComputedStyle(e).transitionDuration),"0s");break;
    }
    case "studio-light": await host.getByRole("slider").press("Home");assert.notEqual(await host.evaluate(e=>e.glaze),await host.evaluate(e=>e.color));break;
    case "harmony-picker": await host.getByRole("combobox").selectOption("triad");assert.equal(await host.locator(".suggestion").count(),3);break;
    case "palette-tray": await host.getByRole("button",{name:"Pin color"}).tap();assert.equal(await host.evaluate(e=>e.pins.length),1);await host.getByRole("button",{name:"Clear"}).tap();assert.match(await host.getByRole("status").textContent(),/Palette cleared/);break;
   }
   await mobile.close();
  }
  assert.deepEqual(errors,[]);
  console.log("Verified integrated pigment, light, first-pin harmony, original CSS clipboard fallback and removal; four independent real-browser tabs at 375px with reduced motion, isolated registrations, and both generated compatibility entrypoints.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
