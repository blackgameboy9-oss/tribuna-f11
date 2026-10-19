'use client';
import {useEffect} from 'react';

// Wait for each request before scheduling another. Refresh immediately on
// returning to the tab/network; discard requests from a previous selection.
export function useLivePolling(load:(signal:AbortSignal)=>Promise<void>,dependencies:any[],enabled=true,interval=10000){
 useEffect(()=>{
  if(!enabled)return;
  let stopped=false,running=false,again=false,timer:ReturnType<typeof setTimeout>;
  const controller=new AbortController();
  async function run(){
   clearTimeout(timer);
   if(stopped||document.visibilityState==='hidden')return;
   if(running){again=true;return;}
   running=true;
   try{await load(controller.signal);}catch{/* The caller owns its error message. */}
   finally{running=false;if(!stopped){const delay=again?0:interval;again=false;timer=setTimeout(run,delay);}}
  }
  const resume=()=>{if(document.visibilityState!=='hidden')void run()};
  void run();document.addEventListener('visibilitychange',resume);window.addEventListener('online',resume);
  return()=>{stopped=true;controller.abort();clearTimeout(timer);document.removeEventListener('visibilitychange',resume);window.removeEventListener('online',resume)};
 },[...dependencies,enabled,interval]);
}
