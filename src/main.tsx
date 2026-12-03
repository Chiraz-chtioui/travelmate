import {createRoot} from 'react-dom/client'
import App from './App'
import {registerSW} from './services/sw'
import './styles/global.css'
createRoot(document.getElementById('root')!).render(<App/>)
registerSW()
