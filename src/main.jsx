import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {href,routeFor,routes} from './routes'

const root=document.getElementById('root')
const oldRoute=location.hash.slice(1).split('/')[0]
if(location.pathname==='/' && Object.hasOwn(routes,oldRoute)){
  location.replace(href(location.hash))
}
const app=<StrictMode><App page={routeFor(location.pathname)}/></StrictMode>
if(root.hasChildNodes()) hydrateRoot(root,app)
else createRoot(root).render(app)
