import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
let html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
html=html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,(_,p)=>'<script type="module">'+fs.readFileSync(path.join(root,'dist',p),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
html=html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/,(_,p)=>'<style>'+fs.readFileSync(path.join(root,'dist',p),'utf8')+'</style>');
fs.mkdirSync(path.join(root,'docs'),{recursive:true});
fs.writeFileSync(path.join(root,'docs/index.html'),html);
console.log('GitHub Pages build ready: docs/index.html');
