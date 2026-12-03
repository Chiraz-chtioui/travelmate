import {ChangeEvent,useEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {useApp,blankCap,histOf} from '../context/store'
import Reveal from '../features/time-capsule/Reveal'
export default function Capsule(){const {s,up,t,toast}=useApp(),c=s.cap,n=c.frag.reduce((a,b)=>a+b,0)
 const [f,setF]=useState({a:'',m:'',p:'',q:'',n:''}),[name,setName]=useState(c.name),[err,setErr]=useState('')
 const cv=useRef<HTMLCanvasElement>(null),drawn=useRef(false)
 useEffect(()=>{const el=cv.current;if(!el)return;const x=el.getContext('2d')!;x.lineWidth=3;x.lineCap='round';x.strokeStyle='#0a4d8c';let on=false
  const p=(e:PointerEvent)=>{const r=el.getBoundingClientRect();return [(e.clientX-r.left)*el.width/r.width,(e.clientY-r.top)*el.height/r.height] as const}
  el.onpointerdown=e=>{on=true;const [a,b]=p(e);x.beginPath();x.moveTo(a,b)};el.onpointermove=e=>{if(on){const [a,b]=p(e);x.lineTo(a,b);x.stroke();drawn.current=true}};el.onpointerup=el.onpointerleave=()=>{on=false}},[c.sealed,c.opened])
 const ch=(k:string)=>(e:ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setF({...f,[k]:e.target.value})
 const add=()=>{if(!f.a.trim())return setErr(t('req'));setErr('');up(p=>({...p,cap:{...p.cap,items:[...p.cap.items,{...f,a:f.a.trim(),d:drawn.current?cv.current!.toDataURL('image/png'):''}]}}));setF({a:'',m:'',p:'',q:'',n:''});drawn.current=false;cv.current!.getContext('2d')!.clearRect(0,0,320,140)}
 const seal=()=>{if(!c.items.length)return toast(t('req')+': '+t('author'));up(p=>({...p,cap:{...p.cap,name:name.trim()||'Capsule',sealed:true}}));toast('🔒 '+t('sealed'))}
 const open=()=>up(p=>{const x={...p,cap:{...p.cap,opened:true}};return {...x,hist:histOf(x)}})
 const imp=(e:ChangeEvent<HTMLInputElement>)=>{const fl=e.target.files?.[0];if(!fl)return;fl.text().then(x=>{try{const o=JSON.parse(x);if(!Array.isArray(o.items))throw 0;up(p=>({...p,cap:{...blankCap(),...o,preds:Array.isArray(o.preds)?o.preds:[]}}))}catch{toast(t('badfile'))}})}
 if(c.opened)return <Reveal cap={c} j={s.j}/>
 if(c.sealed)return <div className="card"><h2>🔒 {t('locktxt')}: {c.name}</h2><p>{t('pf')}: <span className="badge">{n}/3 {t('frag')}</span> ({t('f1')} {c.frag[0]?'✅':'⬜'} · {t('f2')} {c.frag[1]?'✅':'⬜'} · {t('f3')} {c.frag[2]?'✅':'⬜'})</p><p className="mut">{t('stored')}</p>{s.ended&&n===3?<button className="p" onClick={open}>{t('open')}</button>:<p>{t('locked')}</p>}<p className="row"><Link className="btn" to="/activities">{t('act')}</Link><Link className="btn" to="/journey">{t('journey')}</Link></p></div>
 return <div className="card"><h2>⏳ {t('cap')}</h2><p className="mut">{t('stored')}</p>
 <label htmlFor="cn">{t('capname')}</label><input id="cn" value={name} onChange={e=>setName(e.target.value)}/>
 <label htmlFor="au">{t('author')}</label><input id="au" value={f.a} onChange={ch('a')}/><div className="err">{err}</div>
 <label htmlFor="ms">{t('msg')}</label><textarea id="ms" value={f.m} onChange={ch('m')}/><label htmlFor="pr">{t('pred')}</label><input id="pr" value={f.p} onChange={ch('p')}/>
 <label htmlFor="qq">{t('q')}</label><input id="qq" value={f.q} onChange={ch('q')}/><label htmlFor="nt">{t('note')}</label><textarea id="nt" value={f.n} onChange={ch('n')}/>
 <label>{t('draw')}</label><canvas ref={cv} width={320} height={140}/>
 <p className="row"><button onClick={()=>{cv.current!.getContext('2d')!.clearRect(0,0,320,140);drawn.current=false}}>{t('clear')}</button><button className="p" onClick={add}>{t('add')}</button></p>
 {c.items.map((x,i)=><div className="mut" key={i}>• {x.a}: {x.m}</div>)}{!c.items.length&&<p className="mut">{t('empty')}</p>}
 <p className="row"><button className="p" onClick={seal}>{t('seal')}</button><label className="mut" style={{margin:0}}>{t('imp')} <input type="file" accept=".json" onChange={imp} style={{width:'auto'}}/></label></p></div>}
