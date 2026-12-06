'use client';
import {useEffect,useState} from 'react';
export default function DesktopGate({children}){
 const [Showcase,setShowcase]=useState(null);
 const [desktop,setDesktop]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  let alive=true;
  const sync=()=>{setDesktop(media.matches);if(media.matches)import('./Showcase').then(m=>{if(alive&&media.matches)setShowcase(()=>m.default)}).catch(()=>{});};
  sync();
  if(media.addEventListener)media.addEventListener('change',sync);else media.addListener(sync);
  return()=>{alive=false;if(media.removeEventListener)media.removeEventListener('change',sync);else media.removeListener(sync)};
 },[]);
 return desktop&&Showcase?<Showcase/>:children;
}
