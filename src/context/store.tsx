import {createContext,useCallback,useContext,useEffect,useRef,useState,ReactNode} from 'react'
import {loadState,saveState} from '../database/db'
import {D} from '../translations'
import type {State,Cap,Lang} from '../types'
export const blankCap=():Cap=>({name:'',items:[],preds:[],sealed:false,frag:[0,0,0],opened:false})
export const blank=():State=>({j:null,cap:blankCap(),step:0,ended:false,hist:[],prog:{det:0,detScore:0,riddles:[],mem:{},fam:[]}})
type Ctx={s:State;up:(f:(s:State)=>State)=>void;t:(k:string)=>string;lang:Lang;setLang:(l:Lang)=>void;conn:'online'|'unstable'|'offline';simulated:boolean;toast:(m:string)=>void;msg:string;theme:string;setTheme:(t:string)=>void;goStep:(n:number)=>boolean;award:(i:number)=>void;resetJourney:()=>void}
const C=createContext<Ctx>(null!)
export const useApp=()=>useContext(C)
export function histOf(s:State){if(!s.j)return s.hist;const e={id:s.j.id,j:s.j,cap:s.cap,ended:Date.now()};return s.hist.some(h=>h.id===e.id)?s.hist.map(h=>h.id===e.id?e:h):[e,...s.hist]}
export function Provider({children}:{children:ReactNode}){
 const [s,set]=useState<State>(blank()),[ready,setReady]=useState(false),[lang,sl]=useState<Lang>((localStorage.getItem('tm-lang') as Lang)||'fr'),[theme,sth]=useState(localStorage.getItem('tm-theme')||'auto'),[real,setReal]=useState(navigator.onLine),[msg,setMsg]=useState(''),[shake,setShake]=useState(0)
 const tt=useRef<number|undefined>(undefined)
 const toast=useCallback((m:string)=>{setMsg(m);clearTimeout(tt.current);tt.current=window.setTimeout(()=>setMsg(''),4000)},[])
 useEffect(()=>{loadState().then(x=>{if(x)set({...blank(),...x,cap:{...blankCap(),...x.cap},prog:{...blank().prog,...x.prog}});setReady(true)})},[])
 const up=useCallback((f:(s:State)=>State)=>set(p=>{const n=f(p);saveState(n);return n}),[])
 const setLang=(l:Lang)=>{sl(l);localStorage.setItem('tm-lang',l);document.documentElement.lang=l}
 const setTheme=(v:string)=>{sth(v);localStorage.setItem('tm-theme',v)}
 useEffect(()=>{document.documentElement.lang=lang;const on=()=>{setReal(true);toast(D[lang].online)},off=()=>{setReal(false);toast(D[lang].offline)};addEventListener('online',on);addEventListener('offline',off);return()=>{removeEventListener('online',on);removeEventListener('offline',off)}},[lang,toast])
 useEffect(()=>{const dk=s.step>=3,r=document.documentElement,v=dk?'dark':theme==='auto'?'':theme;if(v)r.dataset.theme=v;else delete r.dataset.theme;document.body.dataset.theme=dk?'dark':''},[s.step,theme])
 useEffect(()=>{if(!shake)return;const r=document.getElementById('root')!;r.classList.remove('shake');void r.offsetWidth;r.classList.add('shake')},[shake])
 const goStep=(n:number)=>{n=Math.max(0,Math.min(6,n));const live=n>s.step;let l=lang;if(n===4)l='en';else if(s.step===4||n===5)l='fr';if(l!==lang)setLang(l);up(p=>({...p,step:n}));if(live){toast(D[l]['n'+n]);if(n===2)setShake(x=>x+1)}return live&&n===6}
 const award=(i:number)=>{if(!s.cap.sealed){toast(D[lang].need);return}if(s.cap.frag[i])return;up(p=>({...p,cap:{...p.cap,frag:p.cap.frag.map((v,k)=>k===i?1:v)}}));toast(D[lang].good)}
 const resetJourney=()=>{setLang('fr');up(p=>({...blank(),hist:p.hist,prog:p.prog}))}
 const conn=!real?'offline':s.step>=1?'unstable':'online'
 if(!ready)return null
 return <C.Provider value={{s,up,t:k=>D[lang][k]??k,lang,setLang,conn,simulated:real&&s.step>=1,toast,msg,theme,setTheme,goStep,award,resetJourney}}>{children}</C.Provider>
}
