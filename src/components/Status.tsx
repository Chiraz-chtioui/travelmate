import {useApp} from '../context/store'
export default function Status(){const {t,conn,simulated}=useApp();const cls=conn==='online'?'':conn==='unstable'?'unstable':'off'
 return <div className="card row" role="status"><div className={'pulse '+cls} aria-hidden="true"/><div><b>{t('pul')}</b><br/>{t(conn)}<br/><span className="mut">{simulated?t('sim'):t('real')}</span></div></div>}
