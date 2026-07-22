import WebConfigurator from "./WebConfigurator";

const whatsapp = "https://wa.me/5493416171435?text=Hola%20Gesti%C3%B3n%20Pro%2C%20quiero%20consultar%20por%20una%20p%C3%A1gina%20web";

const projects = [
  { name: "Magia Negra Vudú", type: "Servicios", url: "https://www.magianegravudu.online/", image: "/projects/magia-negra.png", logo: null },
  { name: "LM Productos", type: "Catálogo de productos", url: "https://www.lmproductos.online/", image: "/projects/lm-productos.png", logo: "/projects/logo-lm-productos.png" },
  { name: "Grupo Vial del Plata", type: "Web corporativa", url: "https://www.grupovialdelplata.com/", image: "/projects/grupo-vial.png", logo: "/projects/logo-grupo-vial.jpg" },
  { name: "Renta Drive", type: "Alquiler de vehículos", url: "https://www.rentadrive.online/", image: "/projects/renta-drive.png", logo: "/projects/logo-renta-drive.jpg" },
  { name: "Drive Up", type: "Servicios automotores", url: "https://www.driveup.site/", image: "/projects/drive-up.png", logo: "/projects/logo-drive-up.png" },
  { name: "Hogar González", type: "Catálogo para el hogar", url: "https://v0-hogar-gonzalez.vercel.app/", image: "/projects/hogar-gonzalez.png", logo: "/projects/logo-hogar-gonzalez.png" },
  { name: "Distribuidora Filcam", type: "Distribuidora", url: "https://www.distribuidorafilcam.com/", image: "/projects/filcam.png", logo: "/projects/logo-filcam.png" },
  { name: "Prode Libre", type: "Plataforma informativa", url: "https://prodelibreinfo.vercel.app/", image: "/projects/prode-libre-info.png", logo: "/projects/logo-prode-libre-info.png" },
  { name: "Prode Libre App", type: "Aplicación web", url: "https://prode-libre-three.vercel.app/", image: "/projects/prode-libre-app.png", logo: "/projects/logo-prode-libre-app.png" },
  { name: "T&T Soluciones", type: "Servicios profesionales", url: "https://www.tytsoluciones.com.ar/", image: "/projects/tyt-soluciones.png", logo: "/projects/logo-tyt-soluciones.png" },
  { name: "Grupo Englot Seguros", type: "Seguros", url: "https://grupoenglotseguros.vercel.app/", image: "/projects/englot-seguros.png", logo: "/projects/logo-englot-seguros.png" },
  { name: "Estilo Vale 4", type: "Tienda y catálogo", url: "https://www.estilovale4.com/", image: "/projects/estilo-vale.png", logo: "/projects/logo-estilo-vale.png" },
];

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label="Gestión Pro, inicio">
          <img src="/logonuevo.png" alt="Logo Gestión Pro" />
          <span>Gestión Pro<small>Soluciones digitales</small></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a><a href="#crea-tu-web">Creá tu web</a><a href="#trabajos">Trabajos</a>
        </nav>
        <a className="button button-small nav-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><img src="/whatsapp.svg" alt="" /> WhatsApp</a>
      </header>

      <section className="hero shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><i /> Tu negocio merece estar online</div>
          <h1>Tu página web<br />lista para <em>crecer.</em></h1>
          <p>Diseñamos webs profesionales, rápidas y adaptadas a celulares. Con tu propio dominio, hosting y conexión directa a WhatsApp.</p>
          <div className="hero-actions">
            <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Quiero mi página <span>→</span></a>
            <a className="text-link" href="#trabajos">Ver trabajos <span>↓</span></a>
          </div>
          <div className="hero-proof"><span className="big-proof">+50</span><span><strong>trabajos realizados</strong><small>Negocios que ya confiaron en nosotros</small></span></div>
        </div>
        <div className="hero-visual" aria-label="Ejemplo de sitio web responsive">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="browser-card">
            <div className="browser-bar"><span /><span /><span /><i>tusitio.com.ar</i></div>
            <div className="mock-nav"><b>tu marca</b><span>Inicio&nbsp;&nbsp; Servicios&nbsp;&nbsp; Contacto</span></div>
            <div className="mock-content"><div><small>BIENVENIDOS</small><strong>Todo lo que<br />necesitás,<br /><em>en un lugar.</em></strong><i>Conocer más&nbsp; →</i></div><div className="mock-art"><span>✦</span></div></div>
          </div>
          <div className="phone-card"><div className="phone-speaker" /><b>tu marca</b><div className="phone-art">✦</div><strong>Todo lo que<br />necesitás.</strong><span>Conocer más</span></div>
          <div className="floating-badge badge-domain"><b>✓</b><span>Dominio propio<small>tumarca.com</small></span></div>
          <div className="floating-badge badge-mobile"><b>▣</b><span>100% adaptable<small>Celular y tablet</small></span></div>
        </div>
      </section>

      <section className="trust"><div className="shell trust-row"><span>Todo incluido para empezar</span><b>✓ Diseño a medida</b><b>✓ Dominio propio</b><b>✓ Hosting seguro</b><b>✓ Soporte personalizado</b></div></section>

      <section className="section shell" id="servicios">
        <div className="section-heading"><span className="section-number">01 — QUÉ HACEMOS</span><h2>Una web pensada para<br /><em>tu negocio.</em></h2><p>Elegí la opción que mejor se adapte a lo que necesitás. Nosotros nos encargamos del resto.</p></div>
        <div className="service-grid">
          <article className="service-card featured"><div className="service-icon">Aa</div><span className="tag">IDEAL PARA SERVICIOS</span><h3>Web informativa</h3><p>Presentá tu negocio, contá qué hacés y recibí consultas directas de nuevos clientes.</p><ul><li>Diseño moderno y profesional</li><li>Secciones de servicios y contacto</li><li>Botón directo a WhatsApp</li><li>Enlaces a tus redes sociales</li></ul><a href={whatsapp} target="_blank" rel="noreferrer">Quiero esta opción <span>→</span></a></article>
          <article className="service-card"><div className="service-icon">▦</div><span className="tag">IDEAL PARA PRODUCTOS</span><h3>Catálogo de productos</h3><p>Mostrá todos tus productos online con fotos, descripción y una forma simple de consultar.</p><ul><li>Catálogo organizado por categorías</li><li>Fotos y detalle de cada producto</li><li>Pedidos y consultas por WhatsApp</li><li>Fácil de navegar desde el celular</li></ul><a href={whatsapp} target="_blank" rel="noreferrer">Quiero esta opción <span>→</span></a></article>
        </div>
      </section>

      <section className="definitions" id="proceso"><div className="shell definitions-inner">
        <div><span className="section-number light">02 — SIN PALABRAS RARAS</span><h2>¿Dominio y hosting?<br /><em>Te lo explicamos fácil.</em></h2><p>No necesitás saber de tecnología. Te acompañamos en todo el proceso y dejamos tu web funcionando.</p></div>
        <div className="definition-list">
          <article><span>01</span><div><div className="definition-icon">www.</div><h3>Dominio</h3><p>Es la dirección de tu web en internet, como <strong>tunegocio.com.ar</strong>. Verificamos que esté disponible y te ayudamos a registrarlo.</p></div></article>
          <article><span>02</span><div><div className="definition-icon">☁</div><h3>Hosting</h3><p>Es el lugar seguro donde vive tu página para que esté online y disponible las 24 horas, todos los días.</p></div></article>
          <article><span>03</span><div><div className="definition-icon">◎</div><h3>Nosotros lo resolvemos</h3><p>Configuramos todo por vos. Al finalizar recibís tu web lista, rápida y accesible desde cualquier dispositivo.</p></div></article>
        </div>
      </div></section>

      <section className="builder-section" id="crea-tu-web"><div className="shell">
        <div className="section-heading builder-heading"><span className="section-number">03 — PROBÁ TU IDEA</span><h2>Creá una idea para<br /><em>tu próxima web.</em></h2><p>Elegí cómo te gustaría que se vea. Al terminar, mandanos tu diseño por WhatsApp y lo convertimos en una web profesional.</p></div>
        <WebConfigurator />
      </div></section>

      <section className="section shell portfolio" id="trabajos">
        <div className="section-heading portfolio-heading"><div><span className="section-number">04 — NUESTROS TRABAJOS</span><h2>Proyectos que hablan<br /><em>por nosotros.</em></h2></div><p>Cada negocio es distinto. Por eso creamos sitios únicos, pensados para sus clientes.</p></div>
        <div className="project-grid">{projects.map((project, index) => <a className="project" href={project.url} target="_blank" rel="noreferrer" key={project.name}><div className="project-preview real-preview"><img className="project-shot" src={project.image} alt={`Captura de ${project.name}`} loading="lazy" /><span className="project-num">{String(index + 1).padStart(2, "0")}</span><span className="project-logo">{project.logo ? <img src={project.logo} alt={`Logo de ${project.name}`} loading="lazy" /> : <strong>{project.name}</strong>}</span><span className="project-visit">Ver sitio ↗</span></div><h3>{project.name}<span>↗</span></h3><p>{project.type}</p></a>)}</div>
      </section>

      <section className="cta"><div className="shell cta-inner"><div><span className="section-number light">EMPECEMOS HOY</span><h2>Tu próximo cliente<br />te está buscando <em>online.</em></h2></div><div><p>Contanos sobre tu negocio y te asesoramos sin compromiso.</p><a className="button button-white" href={whatsapp} target="_blank" rel="noreferrer">Escribinos por WhatsApp <span>↗</span></a></div></div></section>

      <footer className="footer shell"><a className="brand" href="#inicio"><img src="/logonuevo.png" alt="" /><span>Gestión Pro<small>Soluciones digitales</small></span></a><div><strong>Contacto</strong><a href={whatsapp} target="_blank" rel="noreferrer">+54 9 341 617-1435</a><a href="https://www.gestionpro.pro/" target="_blank" rel="noreferrer">www.gestionpro.pro</a></div><div><strong>Navegación</strong><a href="#servicios">Servicios</a><a href="#trabajos">Trabajos</a></div><p>© {new Date().getFullYear()} Gestión Pro.<br />Todos los derechos reservados.</p></footer>

      <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp"><span><img src="/whatsapp.svg" alt="" /></span><i>WhatsApp</i></a>
    </main>
  );
}
