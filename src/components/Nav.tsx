import {NavLink} from 'react-router-dom'
import {Sun,Moon,MonitorSmartphone,Download,Waves} from 'lucide-react'
import {useApp} from '../context/store'
import {useInstall} from '../hooks'
export default function Nav(){const {t,lang,setLang,theme,setTheme}=useApp(),inst=useInstall();const next=theme==='auto'?'light':theme==='light'?'dark':'auto',Ic=theme==='auto'?MonitorSmartphone:theme==='light'?Sun:Moon
 return <nav aria-label="Main"><b><Waves size={18} style={{verticalAlign:'-3px'}}/> TRAVELMATE</b>{([['/','home'],['/journey','journey'],['/activities','act'],['/capsule','cap'],['/history','hist']] as const).map(([p,k])=><NavLink key={p} to={p} end className="btn">{t(k)}</NavLink>)}
 <select aria-label={t('lang')} value={lang} onChange={e=>setLang(e.target.value as 'fr'|'en')} style={{width:'auto'}}><option value="fr">FR</option><option value="en">EN</option></select>
 <button aria-label={t('theme')+': '+theme} title={t('theme')+': '+theme} onClick={()=>setTheme(next)}><Ic size={18}/></button>
 {inst&&<button onClick={inst}><Download size={16}/> {t('install')}</button>}<NavLink to="/create" className="btn p2">{t('start')}</NavLink></nav>}
