import Header from './components/Header'
import Hero from './components/Hero'
import Carrusel from './components/Carrusel'
import BannerPrecios from './components/BannerPrecios'
import {
  Beneficios,
  Servicios,
  ComoTrabajamos,
  Calculadora,
  Preguntas,
  Contacto,
  Footer,
  WhatsAppFlotante,
  Destacados,
  Paquetes,
  Testimonio,
  ContenidoPagina,
  Migas,
} from './components/Secciones'
import { paginaPorRuta } from './data/paginas'
import { preguntas } from './data/site'

// "ruta" llega desde el HTML generado (data-ruta en #root) o desde el prerender.
export default function App({ ruta = '/' }) {
  const pagina = paginaPorRuta(ruta)
  const esInicio = pagina.tipo === 'inicio'

  return (
    <>
      <Header />
      <main>
        <BannerPrecios />
        {!esInicio && <Migas pagina={pagina} />}
        <Hero pagina={esInicio ? undefined : pagina} />
        <Destacados />
        {esInicio ? (
          <>
            <Beneficios />
            <Servicios />
          </>
        ) : (
          <ContenidoPagina pagina={pagina} />
        )}
        <Paquetes />
        <Testimonio />
        <Carrusel />
        <ComoTrabajamos />
        <Calculadora />
        <Preguntas items={esInicio ? preguntas : pagina.faqs} />
        {!esInicio && <Servicios />}
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
