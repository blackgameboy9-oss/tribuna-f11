'use client';
import {useState} from 'react';

export default function NewsImage({src}:{src?:string}) {
  const [failed,setFailed]=useState<string>();
  if(!src||failed===src)return null;
  return <img key={src} src={src} alt="" loading="lazy" decoding="async" onError={()=>setFailed(src)}/>;
}
