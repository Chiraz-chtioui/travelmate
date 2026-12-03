import {Link,useNavigate} from 'react-router-dom'
import {useApp,histOf} from '../context/store'
import {useCacheReady} from '../hooks'
import Status from '../components/Status'
import DemoPanel from '../components/DemoPanel'
export default function Dashboard(){const {s,t,up}=useApp(),nav=useNavigate(),sw=useCacheReady(),j=s.j
 if(!j)return <div className="card">{t('noj')}<p><Link className="btn p2" to="/create">{t('start')}</Link></p></div>
 const n=s.cap.frag.reduce((a,b)=>a+b,0),chk=[true,sw,true,s.cap.items.length>0,sw]
 return <><Status/><div className="card"><h2>{j.name}</h2><p>{j.from} → {j.to} · {t(j.type)} · {j.date} · {j.dur} {t('min')} · {j.trav} {t('trav').toLowerCase()}</p><progress max={6} value={s.step} style={{width:'100%'}}/><p>{j.notes}</p><p>{t('pf')}: <span className="badge">{n}/3</span> {s.cap.sealed&&<span className="badge">{t('sealed')}</span>}</p></div>
 <div className="card"><h3>{t('ready')}</h3>{chk.map((c,i)=><div key={i}>{c?'✅':'⬜'} {t('r'+(i+1))}</div>)}</div><DemoPanel/>
 <div className="row"><Link className="btn p2" to="/capsule">{t('cap')}</Link><Link className="btn" to="/activities">{t('act')}</Link><button onClick={()=>{up(p=>({...p,ended:true,hist:histOf({...p,ended:true})}));nav('/capsule')}}>{t('end')}</button></div></>}
