'use client';
import {useEffect,useState} from 'react';
type InstallEvent=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:'accepted'|'dismissed'}>};
export default function InstallApp(){
 const [offer,setOffer]=useState<InstallEvent|null>(null),[installed,setInstalled]=useState(true),[help,setHelp]=useState(false),[ios,setIos]=useState(false),[banner,setBanner]=useState(false),[busy,setBusy]=useState(false);
 useEffect(()=>{const mode=matchMedia('(display-mode: standalone)'),standalone=()=>mode.matches||(navigator as any).standalone===true;setInstalled(standalone());setIos(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
  const before=(event:Event)=>{event.preventDefault();setOffer(event as InstallEvent);try{setBanner(Date.now()-Number(localStorage.getItem('tribuna-install-dismissed')||0)>7*86400000)}catch{setBanner(true)}};
  const done=()=>{setInstalled(true);setOffer(null);setBanner(false);setHelp(false)};const change=()=>setInstalled(standalone());window.addEventListener('beforeinstallprompt',before);window.addEventListener('appinstalled',done);mode.addEventListener('change',change);
  if('serviceWorker' in navigator&&window.isSecureContext)void navigator.serviceWorker.register('/tribuna-sw.js',{scope:'/'}).catch(()=>{});
  return()=>{window.removeEventListener('beforeinstallprompt',before);window.removeEventListener('appinstalled',done);mode.removeEventListener('change',change)};
 },[]);
 async function install(){if(!offer){setHelp(v=>!v);return;}setBusy(true);try{await offer.prompt();const choice=await offer.userChoice;if(choice.outcome==='accepted')setInstalled(true);setOffer(null);setBanner(false);}catch{setOffer(null);setBanner(false);setHelp(true);}finally{setBusy(false)}}
 function dismiss(){setBanner(false);try{localStorage.setItem('tribuna-install-dismissed',String(Date.now()))}catch{}}
 if(installed)return null;
 return <div className="install-web"><button className="install-web-button" onClick={install} disabled={busy} aria-expanded={help} aria-controls="install-help"><span aria-hidden="true">↓</span> {busy?'Abriendo…':'Instalar Tribuna'}</button>{help&&<div className="install-help" id="install-help" role="status"><b>Tribuna en tu pantalla de inicio</b><p>{ios?'En Safari, tocá Compartir y elegí «Agregar a inicio».':'En Chrome, abrí el menú ⋮ y buscá «Instalar aplicación» o «Agregar a la pantalla principal». Si todavía no aparece, navegá un momento y volvé a intentarlo.'}</p><small>Se abre en su propia ventana. Los resultados y las noticias necesitan conexión.</small><button onClick={()=>setHelp(false)} aria-label="Cerrar ayuda de instalación">×</button></div>}{banner&&offer&&<aside className="install-banner" aria-label="Instalar Tribuna"><img src="/icons/tribuna-192.png" width="44" height="44" alt=""/><div><b>Tu tribuna, a un toque</b><span>Agregala a tu teléfono o computadora.</span></div><button onClick={install} disabled={busy}>Instalar</button><button className="install-dismiss" onClick={dismiss} aria-label="Cerrar invitación a instalar">×</button></aside>}</div>;
}
