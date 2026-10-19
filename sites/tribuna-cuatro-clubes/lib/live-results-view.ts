// Live first, followed clubs next, then the nearest kickoffs. No hidden slice.
export function orderAgenda(events:any[],favoriteIds:string[]=[],now=Date.now()){
 const rank=(e:any)=>e.status==='in'?0:e.status==='pre'?1:2;
 return [...events].sort((a,b)=>rank(a)-rank(b)||Number(b.teams.some((t:any)=>favoriteIds.includes(String(t.id))))-Number(a.teams.some((t:any)=>favoriteIds.includes(String(t.id))))||(a.status==='post'?Date.parse(b.date)-Date.parse(a.date):Math.abs(Date.parse(a.date)-now)-Math.abs(Date.parse(b.date)-now))||String(a.id).localeCompare(String(b.id)));
}
