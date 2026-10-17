import {getStandings} from '../../../lib/standings';
import {clubs} from '../../../lib/football';
export async function GET(request:Request){const club=new URL(request.url).searchParams.get('club')||'';if(!clubs[club])return Response.json({error:'Club no encontrado'},{status:404});try{return Response.json(await getStandings(club),{headers:{'Cache-Control':'no-store'}})}catch(e:any){return Response.json({error:e.message||'No se pudieron consultar las tablas.'},{status:502,headers:{'Cache-Control':'no-store'}})}}
