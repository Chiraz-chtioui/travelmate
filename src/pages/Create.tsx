import {FormEvent,useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useApp,blankCap} from '../context/store'
const F=[['name','name','text'],['from','from','text'],['to','to','text'],['date','date','date'],['dur','dur','number'],['trav','trav','number']] as const
export default function Create(){const {t,up}=useApp(),nav=useNavigate(),[v,setV]=useState<Record<string,string>>({type:'train'}),[e,setE]=useState<Record<string,string>>({})
 const submit=(ev:FormEvent)=>{ev.preventDefault();const er:Record<string,string>={};F.forEach(([id,,ty])=>{const x=(v[id]||'').trim();if(!x)er[id]=t('req');else if(ty==='number'&&!(+x>0))er[id]=t('num')});setE(er);if(Object.keys(er).length)return
  up(p=>({...p,j:{id:Date.now(),name:v.name.trim(),from:v.from.trim(),to:v.to.trim(),date:v.date,dur:+v.dur,trav:+v.trav,type:v.type,notes:(v.notes||'').trim()},cap:blankCap(),step:0,ended:false}));nav('/journey')}
 return <form className="card" onSubmit={submit} noValidate><h2>{t('journey')}</h2>{F.map(([id,k,ty])=><div key={id}><label htmlFor={id}>{t(k)}</label><input id={id} type={ty} min={ty==='number'?1:undefined} value={v[id]||''} onChange={x=>setV({...v,[id]:x.target.value})}/><div className="err">{e[id]}</div></div>)}
 <label htmlFor="type">{t('type')}</label><select id="type" value={v.type} onChange={x=>setV({...v,type:x.target.value})}>{['train','plane','bus','car','other'].map(x=><option key={x} value={x}>{t(x)}</option>)}</select>
 <label htmlFor="notes">{t('notes')}</label><textarea id="notes" value={v.notes||''} onChange={x=>setV({...v,notes:x.target.value})}/><p><button className="p">{t('save')}</button></p></form>}
