import React from 'react'
import ReactDOM from 'react-dom/client'
import Home from './pages/Home'
import Download from './pages/Download'
import LicensePage from './pages/License'
import ThirdParty from './pages/ThirdParty'
import Credits from './pages/Credits'
import { Shell } from './components/Layout'
import './styles.css'

function App(){
 const path=window.location.pathname.replace(/\/+$/,'')||'/'
 const pages:Record<string,React.ReactNode>={'/':<Home/>,'/download':<Download/>,'/license':<LicensePage/>,'/third-party-licenses':<ThirdParty/>,'/credits':<Credits/>}
 const page=pages[path]??<div className="not-found"><span className="eyebrow-small">404 / LOST PETAL</span><h1>This path has<br/><em>drifted away.</em></h1><p>The page you're looking for doesn't exist.</p><a className="button button-primary" href="/">Return home</a></div>
 return <Shell>{page}</Shell>
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
