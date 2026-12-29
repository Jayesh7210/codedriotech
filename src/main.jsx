import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/site.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>
if (root.firstElementChild) hydrateRoot(root, app) // prerendered build
else createRoot(root).render(app) // dev server
