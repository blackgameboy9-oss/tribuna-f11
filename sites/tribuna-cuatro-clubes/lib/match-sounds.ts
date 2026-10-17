export type MatchSound='penalty'|'red'|'goal';
export const matchSoundAssets:Record<MatchSound,string>={penalty:'/sounds/penalty-whistle-v2.mp3',red:'/sounds/red-referee-v3.mp3',goal:'/sounds/goal-maradona-suarez-v4.mp3'};
export function soundPattern(kind:MatchSound){return kind==='red'?[0,.91]:kind==='penalty'?[0]:[];}
export function soundDuration(kind:MatchSound){return kind==='goal'?4.5:kind==='red'?1.9:.75;}
const buffers=new WeakMap<AudioContext,Map<MatchSound,Promise<AudioBuffer>>>();
function recording(context:AudioContext,kind:MatchSound){
 let cache=buffers.get(context);if(!cache){cache=new Map();buffers.set(context,cache)}
 let pending=cache.get(kind);if(!pending){pending=fetch(matchSoundAssets[kind],{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Audio no disponible');return r.arrayBuffer()}).then(bytes=>context.decodeAudioData(bytes)).catch(error=>{cache!.delete(kind);throw error});cache.set(kind,pending)}
 return pending;
}
export function preloadMatchSounds(context:AudioContext){return Promise.allSettled((Object.keys(matchSoundAssets) as MatchSound[]).map(kind=>recording(context,kind)));}
export async function playMatchSound(context:AudioContext,kind:MatchSound,at=context.currentTime){
 if(context.state!=='running')return;
 try{const buffer=await recording(context,kind);if(context.state!=='running')return;
 const start=Math.max(at,context.currentTime+.015),source=context.createBufferSource(),gain=context.createGain();
 source.buffer=buffer;gain.gain.value=.78;source.connect(gain);gain.connect(context.destination);
 source.onended=()=>{source.disconnect();gain.disconnect()};source.start(start);
 }catch{/* Keep the match usable if the network or device blocks audio. */}
}
