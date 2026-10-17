type NewsCandidate={title?:string;headline?:string;url?:string;source?:string};
const otherSports=/\b(?:baloncesto|basquet(?:bol)?|basket(?:ball)?|euroliga|nba|acb|palau|canasta|balonmano|handbol|hockey|futsal|futbol sala)\b/i;
const barcaSubject=/\b(?:barca|barcelona|blaugranas?|azulgranas?|cules?|barcelonismo|barcelonistas?|lamine(?: yamal)?|pedri|gavi|flick|laporta|cubarsi|fermin lopez|la masia)\b/i;
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ç/g,'c');
export function isBarcelonaFootballNews(article:NewsCandidate){
 const title=normalize(article.title||article.headline||'');
 if(!title||otherSports.test(title)||/\b(?:barcelona (?:sc|sporting|de guayaquil)|guayaquil)\b/i.test(title))return false;
 // Mundo Deportivo's football/FC Barcelona section is specific enough to
 // retain opinion and player headlines that do not repeat the club name.
 try{const u=new URL(article.url||'');if(/^(?:www\.)?mundodeportivo\.com$/i.test(u.hostname)&&u.pathname.startsWith('/futbol/fc-barcelona/'))return true;}catch{}
 // A broad club tag or incidental mention in a feed description is not proof
 // that an article concerns the team. Require the headline to identify it.
 return barcaSubject.test(title);
}

export function isClubNews(article:NewsCandidate,club:{key:string;name:string;shortName?:string;abbreviation?:string}){
 if(club.key==='barcelona')return isBarcelonaFootballNews(article);
 const title=normalize(article.title||article.headline||'').toLowerCase();
 if(!title||otherSports.test(title))return false;
 const aliases=[club.name,club.shortName,club.name.replace(/^(?:FC|AC|AS|AFC|RC|SC)\s+/i,''),club.abbreviation&&club.abbreviation.length>=3?club.abbreviation:'',club.key==='river'?'River Plate':'',club.key==='olimpo'?'Olimpo':''];
 return aliases.some(name=>{if(!name||name.length<3)return false;const words=normalize(name).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(?:^|[^a-z0-9])'+words+'(?:$|[^a-z0-9])','i').test(title)});
}
