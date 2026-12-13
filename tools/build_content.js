// Rebuilds content.json from vocab/*.js (run: node tools/build_content.js).
// content.json is what an existing device downloads to get new default words; it must equal DEF_BI.
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=path.join(__dirname,'..'),ctx={};vm.createContext(ctx);
const html=fs.readFileSync(path.join(R,'index.html'),'utf8');
const files=[...html.matchAll(/<script src="(vocab\/[^"]+)"/g)].map(m=>m[1]);
for(const f of files)vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx);
const d=vm.runInContext('DEF_BI',ctx),out=JSON.stringify(d);
if(process.argv[2]=='--check'){const cur=JSON.stringify(JSON.parse(fs.readFileSync(path.join(R,'content.json'),'utf8')));console.log(cur==out?'content.json is up to date':'content.json differs from vocab/');process.exit(cur==out?0:1)}
fs.writeFileSync(path.join(R,'content.json'),out);console.log('content.json written,',files.length,'files, v =',d.v);
