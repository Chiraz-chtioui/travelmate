import {Link,useParams} from 'react-router-dom'
import {useApp} from '../context/store'
import Reveal from '../features/time-capsule/Reveal'
export default function History(){const {s,t}=useApp(),{id}=useParams(),st=(o:{cap:{opened:boolean;sealed:boolean}})=>t(o.cap.opened?'opened':o.cap.sealed?'sealed':'draft')
 if(id){const h=s.hist.find(x=>String(x.id)===id);if(!h)return <div className="card">{t('empty')}</div>;return <><p><Link className="btn" to="/history">← {t('hist')}</Link></p>{h.cap.opened?<Reveal cap={h.cap} j={h.j}/>:<div className="card">{h.j.name} · {st(h)}</div>}</>}
 return <><h2>{t('hist')}</h2>{s.hist.length===0&&<div className="card">{t('nohist')}</div>}{s.hist.map(h=><div className="card" key={h.id}><b>{h.j.name}</b><p>{h.j.from} → {h.j.to} · {h.j.date} · {h.j.dur} {t('min')}</p><p>{t('cap')}: <span className="badge">{st(h)}</span></p><Link className="btn" to={'/history/'+h.id}>{t('reopen')}</Link></div>)}</>}
