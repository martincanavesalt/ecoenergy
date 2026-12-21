import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { paginas } from './data/paginas'
export { site, preguntas, reels } from './data/site'

export function render(ruta) {
  return renderToString(<App ruta={ruta} />)
}
