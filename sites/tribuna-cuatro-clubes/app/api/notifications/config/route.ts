import {backgroundStatus,pushEnv} from '../../../../lib/push-server';
export async function GET(){const e=pushEnv();return Response.json({publicKey:e.NOTIFY_VAPID_PUBLIC||null,backgroundReady:await backgroundStatus()},{headers:{'Cache-Control':'no-store'}});}
