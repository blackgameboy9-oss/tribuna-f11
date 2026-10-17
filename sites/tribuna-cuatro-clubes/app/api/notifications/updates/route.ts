import {clubs} from '../../../../lib/club-catalog';
import {matchSnapshots} from '../../../../lib/notifications';
export async function GET(request:Request){const keys=(new URL(request.url).searchParams.get('clubs')||'').split(',').filter(Boolean);if(!keys.length||keys.length>4||keys.some(k=>!clubs[k]))return Response.json({error:'Elegí de uno a cuatro clubes válidos.'},{status:400});return Response.json(await matchSnapshots(keys),{headers:{'Cache-Control':'no-store'}});}
