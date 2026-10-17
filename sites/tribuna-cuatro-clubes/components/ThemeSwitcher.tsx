'use client';
import {useEffect,useState} from 'react';
type Theme='purple'|'dark'|'pitch';
const key='tribuna-theme';
export default function ThemeSwitcher(){
 const read=(value:string|null):Theme=>value==='pitch'?'pitch':value==='dark'?'dark':'purple';
 const [theme,setTheme]=useState<Theme>('purple');
 function apply(value:Theme){document.documentElement.dataset.theme=value;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',value==='pitch'?'#102b1c':value==='dark'?'#111111':'#1c1137');setTheme(value);}
 useEffect(()=>{let initial:Theme=document.documentElement.dataset.theme==='pitch'?'pitch':document.documentElement.dataset.theme==='dark'?'dark':'purple';try{initial=read(localStorage.getItem(key))}catch{}apply(initial);const sync=(event:StorageEvent)=>{if(event.key===key)apply(read(event.newValue))};window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync)},[]);
 function choose(value:Theme){apply(value);try{localStorage.setItem(key,value)}catch{}}
 return <label className="theme-picker"><span>Tema</span><select aria-label="Tema de colores" value={theme} onChange={event=>choose(read(event.target.value))}><option value="purple">Morado</option><option value="dark">Noche</option><option value="pitch">Cancha</option></select></label>;
}
