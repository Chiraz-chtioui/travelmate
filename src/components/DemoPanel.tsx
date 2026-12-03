import {useNavigate} from 'react-router-dom'
import {useApp} from '../context/store'
export default function DemoPanel(){const {s,t,goStep,resetJourney}=useApp(),nav=useNavigate()
 const go=(n:number)=>{if(goStep(n))nav('/activities')}
 return <div className="card"><h3>{t('demo')} ({s.step}/6)</h3><div className="row">{[1,2,3,4,5,6].map(i=><button key={i} className={s.step===i?'p':''} onClick={()=>go(i)}>{i}. {t('e'+i)}</button>)}</div>
 <p className="row"><button className="p" onClick={()=>go(s.step===0?1:s.step+1)}>{s.step===0?t('startsim'):t('next')}</button><button onClick={()=>go(s.step-1)}>{t('prev')}</button><button onClick={()=>go(0)}>{t('restart')}</button><button onClick={()=>{if(confirm(t('confirm')))resetJourney()}}>{t('reset')}</button></p></div>}
