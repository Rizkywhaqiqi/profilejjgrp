import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
const root=join(process.cwd(),'public','brands');
const logos=[["jojo","LOGO JOJO 01.png"],["jly","logo jly.png"],["guulak","Logo Guulak.PNG"],["ana","logo ana 1.png"]];
await mkdir(join(root,'optimized'),{recursive:true});
for(const [id,file] of logos){const input=join(root,file);const output=join(root,'optimized',id+'.webp');const info=await sharp(input).rotate().resize({width:640,height:360,fit:'inside',withoutEnlargement:true}).webp({quality:90,alphaQuality:100}).toFile(output);console.log(id,info.width+'x'+info.height,info.size+' bytes');}
