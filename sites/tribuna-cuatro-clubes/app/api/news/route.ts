import {getPress} from '../../../lib/news';
import {clubs} from '../../../lib/club-catalog';
export async function GET(request:Request){const club=new URL(request.url).searchParams.get('club')||'';if(!clubs[club])return Response.json({error:'Club no encontrado'},{status:404});try{return Response.json(await getPress(club),{headers:{'Cache-Control':'public, max-age=120'}})}catch{return Response.json({error:'No se pudieron consultar los medios',news:[]},{status:502})}}
