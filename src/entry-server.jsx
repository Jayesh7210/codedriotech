import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { routes, notFound } from './routes'
export { site } from './data/site'
export const render = (url) => renderToString(<App url={url} />)
