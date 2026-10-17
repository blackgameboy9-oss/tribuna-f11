export const FOLLOWED_MATCHES_KEY='tribuna-followed-matches-v1';
export const MAX_FOLLOWED_MATCHES=8;
export function validFollowedMatches(raw:unknown):any[]{if(!Array.isArray(raw))return [];return [...new Map(raw.filter(e=>e&&/^\d{6,12}$/.test(String(e.id))&&Number.isFinite(Date.parse(e.date))&&Array.isArray(e.teams)&&e.teams.length===2&&e.teams.every((t:any)=>t&&typeof t.name==='string')).map(e=>[String(e.id),e])).values()].slice(0,MAX_FOLLOWED_MATCHES);}
