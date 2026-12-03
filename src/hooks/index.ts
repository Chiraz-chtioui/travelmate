import {useEffect,useState} from 'react'
export function useCacheReady(){const [r,set]=useState(false);useEffect(()=>{if(!('caches' in window))return;const chk=()=>caches.keys().then(k=>set(k.some(x=>x.startsWith('travelmate-')))).catch(()=>{});chk();navigator.serviceWorker?.ready.then(chk)},[]);return r}
export function useInstall(){const [ev,set]=useState<any>(null);useEffect(()=>{const h=(e:Event)=>{e.preventDefault();set(e)};addEventListener('beforeinstallprompt',h);return()=>removeEventListener('beforeinstallprompt',h)},[]);return ev?()=>{ev.prompt();set(null)}:null}
