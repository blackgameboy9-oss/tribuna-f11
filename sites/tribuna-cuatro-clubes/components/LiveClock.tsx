'use client';
import {useEffect,useState} from 'react';
import {matchClock} from '../lib/live-clock';
export default function LiveClock({event,observedAt,compact=false}:{event:any;observedAt?:string;compact?:boolean}){const [now,setNow]=useState(Date.now());useEffect(()=>{if(event.status!=='in')return;const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer)},[event.status]);const clock=matchClock(event,now,observedAt);return <span className={'live-clock'+(compact?' compact':'')} title={clock.estimated?'Reloj estimado entre consultas a la fuente; puede diferir del reloj oficial.':undefined}><b>{clock.text}</b>{!compact&&clock.estimated&&<small>{clock.waiting?'Esperando actualización':'Reloj estimado · sincronización cada 30 s'}</small>}</span>}
