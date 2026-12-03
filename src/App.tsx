import {HashRouter,Route,Routes,useLocation} from 'react-router-dom'
import {Provider,useApp} from './context/store'
import Nav from './components/Nav'
import Home from './pages/Home'
import Create from './pages/Create'
import Dashboard from './pages/Dashboard'
import Activities from './pages/Activities'
import Capsule from './pages/Capsule'
import History from './pages/History'
function Shell(){const {msg}=useApp(),loc=useLocation()
 return <><Nav/><main><div className="page" key={loc.pathname}><Routes><Route path="/" element={<Home/>}/><Route path="/create" element={<Create/>}/><Route path="/journey" element={<Dashboard/>}/><Route path="/activities" element={<Activities/>}/><Route path="/capsule" element={<Capsule/>}/><Route path="/history" element={<History/>}/><Route path="/history/:id" element={<History/>}/><Route path="*" element={<Home/>}/></Routes></div></main><div id="toast" role="status" aria-live="polite" style={{display:msg?'block':'none'}}>{msg}</div></>}
export default function App(){return <HashRouter><Provider><Shell/></Provider></HashRouter>}
