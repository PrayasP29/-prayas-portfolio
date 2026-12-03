import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);const read=p=>readFile(new URL(p,root),'utf8');const data=async(p,mime)=>`data:${mime};base64,${(await readFile(new URL(p,root))).toString('base64')}`;
const assets={};for(const n of ['masked.webp','unmasked.webp','portrait.webp'])assets[n]=await data('public/assets/'+n,'image/webp');
let css=(await read('src/style.css')).replace('../public/assets/contours.svg',await data('public/assets/contours.svg','image/svg+xml'));
let runtime=(await read('vendor/runtime.mjs')).replace(/\nexport \{zt as React, ub as ReactDOM, ru as gsap, Yt as ScrollTrigger\};\s*$/,'\nconst React=zt, ReactDOM=ub;\n');
let projects=(await read('src/projects.mjs')).replace('export const projects','const projects');
let reveal=(await read('src/reveal.mjs')).replace('export function createReveal','function createReveal');
let app=(await read('src/main.mjs')).replace(/^import .*;\n/gm,'').replace("const asset='./public/assets/';",'');
for(const n of Object.keys(assets)){reveal=reveal.replaceAll("'./public/assets/"+n+"'",'ASSETS['+JSON.stringify(n)+']');app=app.replaceAll("asset+'"+n+"'",'ASSETS['+JSON.stringify(n)+']');}
let html=(await read('index.html')).replace(/<link rel="stylesheet"[^>]*>/,`<style>${css}</style>`).replace(/<link rel="preload"[^>]*>/,'').replace(/<script type="module" src="[^"]+"><\/script>/,()=>`<script type="module">${runtime}\nconst ASSETS=${JSON.stringify(assets)};\n${projects}\n${reveal}\n${app}\n</script>`);
await writeFile(new URL('presentation.html',root),html);console.log('Created offline presentation.html');
