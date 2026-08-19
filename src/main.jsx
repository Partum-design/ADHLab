import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const services = [
  {
    code: '01',
    title: 'Química clínica',
    description: 'Glucosa, perfil lipídico, función renal y pruebas para conocer cómo está trabajando tu organismo.',
    icon: '◌',
  },
  {
    code: '02',
    title: 'Biometría hemática',
    description: 'Un estudio completo de tus células sanguíneas para apoyar la detección y seguimiento de distintas condiciones.',
    icon: '＋',
  },
  {
    code: '03',
    title: 'Examen general de orina',
    description: 'Información útil sobre vías urinarias, hidratación y señales que conviene revisar a tiempo.',
    icon: '⌁',
  },
  {
    code: '04',
    title: 'Pruebas especiales',
    description: 'Apoyo diagnóstico para estudios hormonales, infecciosos y perfiles que requieren mayor detalle.',
    icon: '◎',
  },
]

const process = [
  ['01', 'Agenda tu visita', 'Escríbenos o llámanos para revisar el estudio que necesitas.'],
  ['02', 'Toma de muestra', 'Te atendemos con cuidado y te explicamos cada indicación.'],
  ['03', 'Recibe tus resultados', 'Consulta tus resultados de forma clara y pregunta lo que necesites.'],
]

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></>,
    phone: <><path d="M21 16.5v2a1.7 1.7 0 0 1-1.85 1.7 16.8 16.8 0 0 1-7.33-2.61 16.5 16.5 0 0 1-5.1-5.1A16.8 16.8 0 0 1 4.11 5.15 1.7 1.7 0 0 1 5.8 3.3h2a1.7 1.7 0 0 1 1.7 1.46c.1.73.27 1.45.53 2.14a1.7 1.7 0 0 1-.38 1.79L8.8 9.53a13.6 13.6 0 0 0 5.1 5.1l.84-.84a1.7 1.7 0 0 1 1.79-.38c.69.26 1.41.44 2.14.53A1.7 1.7 0 0 1 21 16.5Z" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function MolecularField() {
  const dots = Array.from({ length: 44 }, (_, index) => ({
    id: index,
    left: `${12 + ((index * 31) % 76)}%`,
    top: `${8 + ((index * 47) % 82)}%`,
    delay: `${(index % 7) * 0.35}s`,
  }))
  return (
    <div className="molecular-field" aria-hidden="true">
      <div className="molecule molecule-one"><span /><span /><span /><span /></div>
      <div className="molecule molecule-two"><span /><span /><span /><span /></div>
      <div className="molecule molecule-three"><span /><span /><span /></div>
      {dots.map((dot) => <i key={dot.id} style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }} />)}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const submitForm = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="ADH Laboratorio Clínico, inicio">
          <img src="/logos/logoacolorazul.png" alt="ADH Análisis de Diagnóstico Humano" />
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
        </button>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          <a href="#inicio" onClick={closeMenu}>Inicio</a>
          <a href="#nosotros" onClick={closeMenu}>Nosotros</a>
          <a href="#estudios" onClick={closeMenu}>Estudios</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
          <a className="nav-cta" href="tel:+524523071775" onClick={closeMenu}>Llamar ahora <Icon name="arrow" size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid texture-grid" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Laboratorio clínico en Uruapan</p>
            <h1>Conocer tu salud cambia la forma de <em>cuidarla.</em></h1>
            <p className="hero-lead">En ADH analizamos lo que tu cuerpo dice para que tomes decisiones con más claridad y acompañamiento.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#estudios">Ver estudios <Icon name="arrow" size={17} /></a>
              <a className="button button-ghost" href="#contacto">Visítanos</a>
            </div>
            <div className="hero-proof">
              <span className="proof-avatars"><b>ADH</b><b>+</b><b>✓</b></span>
              <span><strong>Atención cercana</strong><small>Resultados entendibles, sin prisas.</small></span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-label label-top"><span>ADH / Lab note</span><strong>01/24</strong></div>
            <MolecularField />
            <div className="hero-card hero-card-main">
              <div className="card-kicker"><span className="status-dot" /> Muestra en análisis</div>
              <div className="card-number">98<span>.7</span></div>
              <div className="card-meta"><span>Índice de referencia</span><span>Dentro de rango</span></div>
              <div className="card-line"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            </div>
            <div className="hero-card hero-card-small">
              <span className="mini-icon">✣</span><span>Resultados claros</span><strong>24 h</strong>
            </div>
            <div className="visual-label label-bottom"><span>Av. Lázaro Cárdenas 207</span><span>MX · URUAPAN</span></div>
          </div>
        </section>

        <section className="intro section-light" id="nosotros">
          <div className="section-number">/ 01</div>
          <div className="intro-copy">
            <p className="eyebrow eyebrow-blue">Lo que hacemos</p>
            <h2>Diagnóstico con <span>rostro humano.</span></h2>
          </div>
          <div className="intro-text">
            <p>Somos un laboratorio clínico dedicado al diagnóstico y la prevención. Cada paciente recibe atención personalizada, indicaciones sencillas y un equipo que escucha.</p>
            <a className="text-link" href="#contacto">Conoce ADH <Icon name="arrow" size={17} /></a>
          </div>
        </section>

        <section className="services section-light" id="estudios">
          <div className="section-heading">
            <div><p className="eyebrow eyebrow-blue">Estudios que puedes solicitar</p><h2>Lo que necesitas saber, <span>en un solo lugar.</span></h2></div>
            <p className="heading-note">Si no sabes qué estudio pedir, escríbenos. Te orientamos antes de tu visita.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.code}>
                <div className="service-top"><span className="service-code">{service.code}</span><span className="service-icon">{service.icon}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contacto" aria-label={`Solicitar ${service.title}`}><Icon name="arrow" size={18} /></a>
              </article>
            ))}
          </div>
          <div className="service-foot"><span>¿Buscas otro análisis?</span><a href="mailto:adh.lab.upn@gmail.com">Preguntar por disponibilidad <Icon name="arrow" size={16} /></a></div>
        </section>

        <section className="process section-dark">
          <div className="process-glow" />
          <div className="section-number section-number-light">/ 02</div>
          <div className="process-heading"><p className="eyebrow eyebrow-cyan">Así funciona tu visita</p><h2>Un proceso sencillo, de principio a <em>fin.</em></h2></div>
          <div className="process-list">
            {process.map(([number, title, copy]) => <div className="process-item" key={number}><span className="process-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><Icon name="arrow" size={19} /></div>)}
          </div>
        </section>

        <section className="trust section-light">
          <div className="trust-image">
            <div className="image-wash" />
            <div className="image-caption"><span>ADH</span><strong>La ciencia también puede sentirse cercana.</strong></div>
          </div>
          <div className="trust-copy"><p className="eyebrow eyebrow-blue">Una forma distinta de atender</p><h2>Tu muestra importa. <span>Tu pregunta también.</span></h2><p>Te explicamos qué sigue, cuándo tendrás tus resultados y a quién acudir con ellos. Porque un análisis sirve más cuando entiendes lo que estás viendo.</p><div className="trust-sign"><span className="trust-mark">✦</span><span><strong>Atención humana</strong><small>En cada visita, desde el primer saludo.</small></span></div></div>
        </section>

        <section className="contact-section section-light" id="contacto">
          <div className="contact-info"><p className="eyebrow eyebrow-blue">Estamos para ayudarte</p><h2>¿Qué estudio <span>necesitas?</span></h2><p>Cuéntanos qué buscas. Te respondemos por WhatsApp, correo o en el laboratorio.</p><div className="contact-details"><a href="tel:+524523071775"><span className="detail-icon"><Icon name="phone" size={19} /></span><span><small>Llámanos</small><strong>452 307 1775</strong></span></a><a href="mailto:adh.lab.upn@gmail.com"><span className="detail-icon"><Icon name="mail" size={19} /></span><span><small>Escríbenos</small><strong>adh.lab.upn@gmail.com</strong></span></a><div><span className="detail-icon"><Icon name="pin" size={19} /></span><span><small>Visítanos</small><strong>Av. Lázaro Cárdenas 207<br />Col. Revolución, Uruapan</strong></span></div></div></div>
          <form className="contact-form" onSubmit={submitForm}>
            {sent ? <div className="form-success"><span className="success-icon"><Icon name="check" size={25} /></span><h3>Recibimos tu mensaje.</h3><p>Gracias por escribirnos. Te contactaremos pronto.</p><button className="button button-dark" type="button" onClick={() => setSent(false)}>Enviar otro mensaje</button></div> : <><div className="form-title"><span>01</span><h3>Déjanos tus datos</h3></div><label>Nombre<input required type="text" placeholder="Tu nombre" /></label><label>Correo electrónico<input required type="email" placeholder="tu@correo.com" /></label><label>¿En qué podemos ayudarte? <textarea required rows="3" placeholder="Quiero saber sobre..." /></label><button className="button button-primary button-full" type="submit">Enviar mensaje <Icon name="arrow" size={17} /></button></>}
          </form>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#inicio"><img src="/logos/ashlogoblanco.png" alt="ADH" /></a><p>Diagnóstico que te ayuda a cuidar lo que importa.</p><div className="footer-links"><a href="#inicio">Inicio</a><a href="#estudios">Estudios</a><a href="#contacto">Contacto</a></div><span className="footer-copy">© {new Date().getFullYear()} ADH Laboratorio Clínico</span></footer>

      <div className="floating-actions"><a className="float-whatsapp" href="https://wa.me/524523071775" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><span className="wa-symbol">◔</span><span className="float-label">WhatsApp</span></a><a className="float-call" href="tel:+524523071775" aria-label="Llamar a ADH"><Icon name="phone" size={19} /></a></div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
