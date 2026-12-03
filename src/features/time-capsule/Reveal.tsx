import {useApp} from '../../context/store'
import {downloadJSON} from '../../utils/file'
import type {Cap,Journey} from '../../types'
export default function Reveal({cap,j}:{cap:Cap;j:Journey|null}){const {t}=useApp()
 return <div className="reveal"><div className="card" style={{textAlign:'center'}}><h1>✨ {t('fin')}</h1><p>{cap.name} · {j?.to} · {j?.date}</p></div>
 {cap.items.map((x,i)=><div className="card" key={i}><b>{x.a}</b><p>{x.m}</p><p>🔮 {x.p}</p><p>❓ {x.q}</p><p>📝 {x.n}</p>{x.d.startsWith('data:image/png')&&<img alt="" src={x.d} style={{maxWidth:'100%',border:'1px solid var(--bd)',borderRadius:10}}/>}</div>)}
 {cap.preds.length>0&&<div className="card"><h3>🔮 {t('preds')}</h3>{cap.preds.map((p,i)=><p key={i}><b>{p.a}</b> · {t(p.k)}: {p.v}</p>)}</div>}
 <button onClick={()=>downloadJSON(cap,'capsule.json')}>{t('exp')}</button></div>}
