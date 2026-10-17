import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {resolve,dirname,extname} from 'node:path';
const modules=new Map();
export async function loadTS(path){
 const absolute=resolve(path);
 if(!modules.has(absolute))modules.set(absolute,compile(absolute));
 return import(await modules.get(absolute));
}
async function moduleURL(path){
 if(!modules.has(path))modules.set(path,compile(path));
 return modules.get(path);
}
async function compile(path){
 let source=await readFile(path,'utf8');
 if(path.endsWith('.json'))source='export default '+source;
 else if(path.endsWith('.tsx')){const {transformWithEsbuild}=await import('vite');source=(await transformWithEsbuild(source,path,{loader:'tsx',jsx:'automatic',format:'esm'})).code;}
 else source=stripTypeScriptTypes(source);
 const imports=[...source.matchAll(/(?:from\s*|import\s*)['"]([^'"]+)['"]/g)];
 for(const match of imports){const specifier=match[1];let url;if(specifier.startsWith('.')){let dependency=resolve(dirname(path),specifier);if(!extname(dependency))dependency+=existsSync(dependency+'.ts')?'.ts':'.tsx';url=await moduleURL(dependency)}else{url=import.meta.resolve(specifier)}source=source.replaceAll(JSON.stringify(specifier),JSON.stringify(url)).replaceAll("'"+specifier+"'",JSON.stringify(url));}
 return 'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
}
