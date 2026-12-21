import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { rutaActual } from './lib/rutas'
import { iniciarTracking } from './lib/tracking'

const raiz = document.getElementById('root')
const ruta = raiz.dataset.ruta || rutaActual()
const app = (
  <StrictMode>
    <App ruta={ruta} />
  </StrictMode>
)

// Las páginas vienen pre-renderizadas (HTML completo para Google): se "hidratan".
// En desarrollo (npm run dev) #root llega vacío y se renderiza de cero.
if (raiz.hasChildNodes()) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)

iniciarTracking()
