import {Link} from 'react-router-dom'
import {useApp} from '../context/store'
import Hero from '../components/Hero'
export default function Home(){const {t}=useApp();return <><section className="card hero"><div><h1>{t('slogan')}</h1><p>{t('sub')}</p><div className="row"><Link className="btn" to="/create">{t('cta1')}</Link><Link className="btn" to="/journey">{t('cta2')}</Link></div></div><Hero/></section><h2>{t('how')}</h2><div className="grid">{['h1','h2','h3','h4'].map((k,i)=><div className="card" key={k}><b>{i+1}. {t(k)}</b></div>)}</div><div className="card"><h2>⏳ {t('cap')} · 35 min</h2><p>{t('stored')}</p><Link className="btn p2" to="/capsule">{t('cap')}</Link></div></>}
