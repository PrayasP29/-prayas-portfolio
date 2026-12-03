import http from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(fileURLToPath(new URL(process.argv.includes('--preview')?'../dist/':'../',import.meta.url)));
const port=Number(process.env.PORT||5173);
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer(async(req,res)=>{
 try {
  const u=new URL(req.url,'http://localhost');
  let f=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  const relative=path.relative(root,f);
  if(relative==='..'||relative.startsWith('..'+path.sep)||path.isAbsolute(relative)){res.writeHead(403).end('Forbidden');return;}
  let s=await stat(f);
  if(s.isDirectory()){f=path.join(f,'index.html');s=await stat(f);}
  if(!s.isFile()){res.writeHead(404).end('Not found');return;}
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache','Content-Length':s.size});
  if(req.method==='HEAD'){res.end();return;}
  createReadStream(f).pipe(res);
 }catch{res.writeHead(404).end('Not found');}
});
server.on('error',err=>{console.error(err.code==='EADDRINUSE'?`Port ${port} is busy. Stop the other server or set PORT to another number.`:err.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`Portfolio ready: http://127.0.0.1:${port} (http://localhost:${port})`));
