import {isBarcelonaFootballNews,isClubNews} from './news-relevance';
import {clubs} from './club-catalog';
export type Article={id:string;title:string;date:string|null;image?:string;url:string;source:string;originalTitle?:string;translated?:boolean;language?:string};
type Feed={source:string;url:string;language?:string;filter?:RegExp;kind?:'tyc'|'ascenso';publisherTag?:boolean};
export const feeds:Record<string,Feed[]>={
 barcelona:[{source:'Mundo Deportivo',url:'https://www.mundodeportivo.com/rss/futbol/fc-barcelona.xml'},{source:'AS',url:'https://feeds.as.com/mrss-s/list/as/site/as.com/tag/fc_barcelona_a/'}],
 arsenal:[{source:'BBC Sport',url:'https://feeds.bbci.co.uk/sport/football/teams/arsenal/rss.xml',language:'en'},{source:'The Guardian',url:'https://www.theguardian.com/football/arsenal/rss',language:'en'},{source:'Sky Sports',url:'https://www.skysports.com/rss/0,20514,11670,00.xml',language:'en'}],
 river:[{source:'TyC Sports',url:'https://www.tycsports.com/river-plate.html',kind:'tyc'},{source:'La Nación',url:'https://www.lanacion.com.ar/arc/outboundfeeds/rss/category/deportes/?outputType=xml',filter:/\briver\b/i}],
 olimpo:[{source:'La Brújula 24',url:'https://www.labrujula24.com/?s=olimpo&feed=rss2',filter:/\bolimpo\b/i},{source:'Ascenso del Interior',url:'https://ascensodelinterior.com.ar/equipos/42/olimpo-%28bb%29/pagina1',kind:'ascenso'}]
};
export function feedsForClub(key:string):Feed[]{
 if(feeds[key])return feeds[key];
 const club=clubs[key];if(!club)return [];
 const q='"'+(club.newsQuery||club.name)+'" fútbol -baloncesto -basketball -balonmano when:30d';
 return [{source:'Prensa deportiva',url:'https://news.google.com/rss/search?'+new URLSearchParams({q,hl:'es-419',gl:'AR',ceid:'AR:es-419'}),publisherTag:true}];
}
const entities:Record<string,string>={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',aacute:'á',eacute:'é',iacute:'í',oacute:'ó',uacute:'ú',ntilde:'ñ',Aacute:'Á',Eacute:'É',Iacute:'Í',Oacute:'Ó',Uacute:'Ú',Ntilde:'Ñ',uuml:'ü',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…'};
export function plain(s:string){return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,'').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi,(all,key)=>{if(key[0]==='#'){const n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));return Number.isFinite(n)&&n>0&&n<=0x10ffff?String.fromCodePoint(n):''}return entities[key]??all}).replace(/\s+/g,' ').trim()}
const tag=(s:string,name:string)=>plain(s.match(new RegExp('<'+name+'(?:\\s[^>]*)?>([\\s\\S]*?)<\\/'+name+'>','i'))?.[1]||'');
const dateISO=(s:string)=>{const n=Date.parse(s.replace(/\bBST\b/,'+0100'));return Number.isFinite(n)?new Date(n).toISOString():null};
const safe=(s:string)=>{try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch{return ''}};
// MRSS content can be a video. Prefer its thumbnail, never its MP4 URL.
const attribute=(tag:string,name:string)=>tag.match(new RegExp('(?:^|\\s)'+name+'=["\']([^"\']+)["\']','i'))?.[1]||'';
export function feedImage(item:string):string|undefined {
 const candidates=[
  ...Array.from(item.matchAll(/<media:thumbnail\b[^>]*>/gi),m=>({tag:m[0],attr:'url',image:true})),
  ...Array.from(item.matchAll(/<(?:media:content|enclosure)\b[^>]*>/gi),m=>({tag:m[0],attr:'url',image:false})),
  ...Array.from(item.matchAll(/<img\b[^>]*>/gi),m=>({tag:m[0],attr:'src',image:true}))
 ];
 for(const c of candidates){
  const url=safe(plain(attribute(c.tag,c.attr))),type=attribute(c.tag,'type').toLowerCase(),medium=attribute(c.tag,'medium').toLowerCase();
  if(!url||/^(?:video|audio)\//.test(type)||/^(?:video|audio)$/.test(medium)||/\.(?:mp4|webm|mov|m4v|mp3|m4a|ogg|m3u8)(?:[?#]|$)/i.test(url))continue;
  if(c.image||type.startsWith('image/')||medium==='image'||/\.(?:jpe?g|png|webp|gif|avif)(?:[?#]|$)/i.test(url))return url;
 }
}
export function parseFeed(xml:string,feed:Feed):Article[]{const list=[];for(const x of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)){const s=x[1],title=tag(s,'title'),url=safe(tag(s,'link'));if(!title||!url||feed.filter&&!feed.filter.test(title))continue;if(feed.source==='La Brújula 24'&&/b[aá]squet|liga de oro|lbb|triunfazo ante villa mitre|nacional de b[aá]squet/i.test(title+' '+tag(s,'description')))continue;const image=feedImage(s);list.push({id:url,title,url,date:dateISO(tag(s,'pubDate')||tag(s,'dc:date')),image,source:feed.publisherTag?(tag(s,'source')||feed.source):feed.source,language:feed.language||'es'});}return list;}
export function parseTyC(html:string):Article[]{const out:Article[]=[];for(const x of html.matchAll(/<div class="card\s[^>]*>\s*<a href="([^\"]+)"([\s\S]*?)<h2[^>]*class\s*=\s*"cardTitle"[^>]*>([\s\S]*?)<\/h2>/g)){const url=new URL(x[1],'https://www.tycsports.com').href,title=plain(x[3]);if(!title||!url.includes('/river-plate/'))continue;const img=x[2].match(/(?:data-src|src)="(https:\/\/media\.tycsports\.com[^\"]+)"/);out.push({id:url,title,url,source:'TyC Sports',image:img?.[1],date:null});if(out.length===5)break}return out;}
export function parseAscenso(html:string):Article[]{const out:Article[]=[];const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];for(const x of html.matchAll(/<h2><a href="([^\"]*\/noticias\/[^\"]+)"[^>]*>([\s\S]*?)<\/a><\/h2>([\s\S]*?)<p class="fecha">([^<]+)<\/p>/g)){const title=plain(x[2]);if(!/olimpo/i.test(title))continue;const d=plain(x[4]).match(/(\d+) de (\w+) de (\d{4}), (\d{2}):(\d{2})/),mo=d?months.indexOf(d[2]):-1;const image=x[3].match(/<img[^>]*src="([^\"]+)"/)?.[1];const url=new URL(x[1],'https://ascensodelinterior.com.ar').href;out.push({id:url,title,url,source:'Ascenso del Interior',image:image?new URL(image,'https://ascensodelinterior.com.ar').href:undefined,date:d&&mo>=0?`${d[3]}-${String(mo+1).padStart(2,'0')}-${d[1].padStart(2,'0')}T${d[4]}:${d[5]}:00-03:00`:null});if(out.length===5)break}return out;}
const memo=new Map<string,{at:number,data:any}>(),pending=new Map<string,Promise<any>>();
async function cached(key:string,ttl:number,fn:()=>Promise<any>){const old=memo.get(key);if(old&&Date.now()-old.at<ttl*1000)return old.data;const running=pending.get(key);if(running)return running;const job=(async()=>{const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))).map(x=>x.toString(16).padStart(2,'0')).join('');const req=new Request('https://tribuna-cache.invalid/v2/'+hash);const edge=(globalThis.caches as any)?.default;try{const hit=await edge?.match(req);if(hit){const d=await hit.json();memo.set(key,{at:Date.now(),data:d});return d}}catch{}
try{const data=await fn();memo.set(key,{at:Date.now(),data});try{await edge?.put(req,Response.json(data,{headers:{'Cache-Control':`public, max-age=${ttl}`}}))}catch{}return data}catch(e){if(old)return old.data;throw e}finally{pending.delete(key)}})();pending.set(key,job);return job.finally(()=>pending.delete(key));}
async function translate(title:string){return cached('translation:'+title,604800,async()=>{if(new TextEncoder().encode(title).length>500)throw Error('Titular demasiado largo');const r=await fetch('https://api.mymemory.translated.net/get?'+new URLSearchParams({q:title,langpair:'en|es'}),{signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error('Traducción no disponible');const j:any=await r.json();if(j.responseStatus!==200||j.quotaFinished||!j.responseData?.translatedText)throw Error('Traducción no disponible');const text=plain(j.responseData.translatedText);if(/MYMEMORY WARNING|QUERY LENGTH|MAX ALLOWED|INVALID LANGUAGE|USED ALL AVAILABLE/i.test(text))throw Error('Traducción no disponible');return text})}
export async function getPress(club:string){const groups=await Promise.allSettled(feedsForClub(club).map(f=>cached('feed:v6:'+club+':'+f.url,300,async()=>{const r=await fetch(f.url,{signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error('Medio no disponible');const text=await r.text();const rows=f.kind==='tyc'?parseTyC(text):f.kind==='ascenso'?parseAscenso(text):parseFeed(text,f);if(!rows.length)throw Error('Sin titulares disponibles');return rows.filter(a=>(feeds[club]?club!=='barcelona'||isBarcelonaFootballNews(a):isClubNews(a,clubs[club]))&&(!a.date||Date.parse(a.date)>Date.now()-45*86400000)).slice(0,f.language==='en'?4:8)})));
const news=groups.flatMap(r=>r.status==='fulfilled'?r.value.filter((a:Article)=>feeds[club]?club!=='barcelona'||isBarcelonaFootballNews(a):isClubNews(a,clubs[club])).map((a:Article)=>({...a})):[]);if(club==='arsenal')await Promise.all(news.map(async(a,i)=>{try{a.originalTitle=a.title;a.title=await translate(a.title);a.translated=true}catch{a.translated=false}}));return {news,partial:groups.some(r=>r.status==='rejected'),updatedAt:new Date().toISOString()};}
