import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=resolve('public');
http.createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;
if(['/download','/api/download','/api/release'].includes(path)){res.status=n=>{res.statusCode=n;return res};res.json=value=>res.end(JSON.stringify(value));res.send=value=>res.end(value);res.redirect=(status,url)=>{res.writeHead(status,{Location:url});res.end()};return await require(path==='/api/release'?'../api/release.js':'../api/download.js')(req,res);}
const file=resolve(root,'.'+decodeURIComponent(path==='/'?'/index.html':path));if(!file.startsWith(root+'/')){res.writeHead(403);return res.end()};const bytes=await readFile(file);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'})[extname(file)]||'application/octet-stream');res.end(bytes);
}catch{res.writeHead(404);res.end('Not found')}}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
