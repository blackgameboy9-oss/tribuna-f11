import catalogData from './catalog-data.json';
export type Club={key:string;id:number;name:string;shortName?:string;abbreviation?:string;city:string;color:string;official:string;logo?:string;league:string;leagueName:string;country:string;nickname?:string;newsQuery?:string};
export const leagues=[
 {id:'arg.1',name:'Liga Profesional',country:'Argentina',flag:'🇦🇷'},
 {id:'esp.1',name:'LaLiga',country:'España',flag:'🇪🇸'},
 {id:'eng.1',name:'Premier League',country:'Inglaterra',flag:'⚑'},
 {id:'ger.1',name:'Bundesliga',country:'Alemania',flag:'🇩🇪'},
 {id:'ita.1',name:'Serie A',country:'Italia',flag:'🇮🇹'},
 {id:'fra.1',name:'Ligue 1',country:'Francia',flag:'🇫🇷'},
 {id:'bra.1',name:'Brasileirão',country:'Brasil',flag:'🇧🇷'},
 {id:'arg.federal',name:'Federal A · Olimpo',country:'Argentina',flag:'🇦🇷'}
];
const overrides:Record<string,Partial<Club>>={
 river:{name:'River Plate',city:'Buenos Aires, Argentina',color:'#e85659',official:'https://www.cariverplate.com.ar/',nickname:'El Millonario',newsQuery:'River Plate'},
 barcelona:{name:'FC Barcelona',city:'Barcelona, España',color:'#b49bff',official:'https://www.fcbarcelona.es/',nickname:'El Barça',newsQuery:'FC Barcelona'},
 arsenal:{city:'Londres, Inglaterra',color:'#ff7b6d',official:'https://www.arsenal.com/',nickname:'The Gunners',newsQuery:'Arsenal fútbol'}
};
export const clubList:Club[]=[...catalogData.map(c=>({...c,...overrides[c.key]})),{key:'olimpo',id:2636,name:'Olimpo',shortName:'Olimpo',city:'Bahía Blanca, Argentina',color:'#e9cc59',official:'https://www.instagram.com/clubolimpo/',league:'arg.federal',leagueName:'Federal A',country:'Argentina',nickname:'El Aurinegro',newsQuery:'Olimpo Bahía Blanca'}];
export const clubs:Record<string,Club>=Object.assign(Object.create(null),Object.fromEntries(clubList.map(c=>[c.key,c])));
export const MAX_CLUBS=4;
export const FAVORITES_KEY='tribuna-favorites-v1';
export const normalizeSearch=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function searchClubs(query:string,league='all'){
 const words=normalizeSearch(query).split(/\s+/).filter(Boolean);
 return clubList.filter(c=>(league==='all'||c.league===league)&&words.every(w=>normalizeSearch([c.name,c.shortName,c.abbreviation,c.country,c.leagueName,c.nickname,c.key==='barcelona'?'Barça Barca':'',c.key==='ger.1:132'?'Bayern München Munchen':''].join(' ')).includes(w))).sort((a,b)=>a.name.localeCompare(b.name,'es'));
}
export function validFavorites(value:unknown):string[]{
 if(!Array.isArray(value))return [];
 return [...new Set(value.filter((key):key is string=>typeof key==='string'&&Object.hasOwn(clubs,key)))].slice(0,MAX_CLUBS);
}
export function readFavorites(value:string|null):string[]{try{return validFavorites(JSON.parse(value||'null'))}catch{return []}}
export function toggleFavorite(selected:string[],key:string):string[]{
 const current=validFavorites(selected);
 if(!Object.hasOwn(clubs,key))return current;
 return current.includes(key)?current.filter(s=>s!==key):current.length<MAX_CLUBS?[...current,key]:current;
}
