import {cp, mkdir, rm, copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));const dist=path.join(root,'dist');await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});for(const d of ['src','public','vendor'])await cp(path.join(root,d),path.join(dist,d),{recursive:true});await copyFile(path.join(root,'index.html'),path.join(dist,'index.html'));console.log('Built static React distribution in dist/ (no network or install required).');
