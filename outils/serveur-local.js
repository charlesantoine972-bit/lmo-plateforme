// Petit serveur local pour la démonstration (aucune dépendance) : node outils/serveur-local.js app → http://localhost:8765/
// N'écoute que sur cette machine (127.0.0.1) et ne sert que les fichiers du dossier donné.
const http=require('http'),fs=require('fs'),path=require('path');
const racine=path.resolve(process.argv[2]);const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml'};
http.createServer((q,r)=>{let u;try{u=decodeURIComponent(q.url.split("?")[0])}catch{r.writeHead(400);return r.end()}if(u.includes("\0")){r.writeHead(400);return r.end()}if(u.endsWith("/"))u+="index.html";const p=path.join(racine,u);if(p!==racine&&!p.startsWith(racine+path.sep)){r.writeHead(403);return r.end()}
fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);return r.end('404')}r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(8765,'127.0.0.1',()=>console.log('Démonstration : http://localhost:8765/'));
