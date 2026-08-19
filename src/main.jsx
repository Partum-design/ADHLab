import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const navItems = [
  { path: '/', label: 'Inicio' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/estudios', label: 'Estudios' },
  { path: '/contacto', label: 'Contacto' },
]

const studies = [
  { name: 'Biometría hemática', category: 'Hematología', note: 'Conteo de células sanguíneas y sus principales indicadores.' },
  { name: 'Química sanguínea', category: 'Química clínica', note: 'Glucosa, colesterol, triglicéridos y función renal.' },
  { name: 'Examen general de orina', category: 'Análisis general', note: 'Revisión física, química y microscópica de la orina.' },
  { name: 'Perfil tiroideo', category: 'Hormonas', note: 'Pruebas para conocer el funcionamiento de la tiroides.' },
  { name: 'Pruebas de embarazo', category: 'Pruebas especiales', note: 'Detección cualitativa y cuantitativa de hCG.' },
  { name: 'Perfil hepático', category: 'Química clínica', note: 'Marcadores que ayudan a revisar la función del hígado.' },
]

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
    phone: <><path d="M21 16.5v2a1.7 1.7 0 0 1-1.85 1.7 16.8 16.8 0 0 1-7.33-2.61 16.5 16.5 0 0 1-5.1-5.1A16.8 16.8 0 0 1 4.11 5.15 1.7 1.7 0 0 1 5.8 3.3h2a1.7 1.7 0 0 1 1.7 1.46c.1.73.27 1.45.53 2.14a1.7 1.7 0 0 1-.38 1.79L8.8 9.53a13.6 13.6 0 0 0 5.1 5.1l.84-.84a1.7 1.7 0 0 1 1.79-.38c.69.26 1.41.44 2.14.53A1.7 1.7 0 0 1 21 16.5Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M3 7h18M3 12h18M3 17h18" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function useRoute() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/')

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname.replace(/\/$/, '') || '/')
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPath) => {
    if (nextPath === path) return
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { path, navigate }
}

function useReveal(path) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    }), { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [path])
}

function Header({ path, navigate }) {
  const [open, setOpen] = useState(false)
  const go = (nextPath) => { setOpen(false); navigate(nextPath) }
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand-button" type="button" onClick={() => go('/')} aria-label="Ir a inicio"><img src="/logos/ashlogoblanco.png" alt="ADH Análisis de Diagnóstico Humano" /></button>
        <div className="header-location">URUAPAN, MICHOACÁN <span>·</span> LABORATORIO CLÍNICO</div>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Navegación principal">
          {navItems.map((item) => <button key={item.path} className={path === item.path ? 'active' : ''} type="button" onClick={() => go(item.path)}>{item.label}</button>)}
          <a className="header-call" href="tel:+524523071775"><span>452 307 1775</span><Icon name="phone" size={15} /></a>
        </nav>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}><Icon name={open ? 'close' : 'menu'} size={23} /></button>
      </div>
    </header>
  )
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-top"><img className="footer-logo" src="/logos/ashlogoblanco.png" alt="ADH Análisis de Diagnóstico Humano" /><p>Diagnóstico claro para<br />cuidar lo que importa.</p><div className="footer-address"><span>ADH / 2026</span><strong>Av. Lázaro Cárdenas 207<br />Col. Revolución, Uruapan</strong></div></div>
      <div className="footer-bottom"><span>© ADH Laboratorio Clínico</span><nav>{navItems.map((item) => <button key={item.path} type="button" onClick={() => navigate(item.path)}>{item.label}</button>)}</nav><span className="footer-social">IG @adhuruapan · FB Laboratorio ADH</span></div>
    </footer>
  )
}

function FloatingActions() {
  return <div className="floating-actions"><a className="floating-whatsapp" href="https://wa.me/524523071775" target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"><span>WhatsApp</span><b>↗</b></a><a className="floating-phone" href="tel:+524523071775" aria-label="Llamar a ADH"><Icon name="phone" size={20} /></a></div>
}

function Reveal({ children, className = '', delay = 0 }) {
  return <div className={`reveal ${className}`} data-reveal style={{ '--delay': `${delay}ms` }}>{children}</div>
}

function ParallaxSpecimen() {
  const [scroll, setScroll] = useState(0)
  useEffect(() => {
    let frame
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => setScroll(window.scrollY)) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll) }
  }, [])
  return <div className="specimen-wrap" style={{ transform: `translate3d(0, ${Math.min(scroll * 0.12, 46)}px, 0)` }} aria-hidden="true"><div className="specimen-rings"><i /><i /><i /><i /><i /><i /></div><div className="specimen-core"><span className="core-mark">ADH</span><span className="core-label">MUESTRA<br />EN OBSERVACIÓN</span></div><div className="specimen-tag specimen-tag-top">BIO · 24</div><div className="specimen-tag specimen-tag-bottom">01 / CLÍNICA</div></div>
}

function ArrowLink({ children, onClick, light = false }) {
  return <button className={`arrow-link ${light ? 'arrow-link-light' : ''}`} type="button" onClick={onClick}>{children}<Icon name="arrow" size={17} /></button>
}

function Home({ navigate }) {
  return <main>
    <section className="home-hero"><div className="hero-rule hero-rule-left" /><div className="hero-rule hero-rule-right" /><div className="home-hero-inner"><Reveal className="hero-copy"><p className="kicker kicker-mint"><span /> Laboratorio clínico · Uruapan</p><h1>Lo que tu cuerpo<br /><i>dice.</i></h1><p className="hero-description">Análisis de diagnóstico humano para cuidar tu salud con información que sí puedes entender.</p><div className="hero-buttons"><ArrowLink onClick={() => navigate('/estudios')} light>Ver estudios</ArrowLink><ArrowLink onClick={() => navigate('/contacto')} light>Agendar visita</ArrowLink></div></Reveal><Reveal className="hero-specimen" delay={180}><ParallaxSpecimen /><p className="hero-side-note">Hay información que<br />conviene mirar a tiempo.</p></Reveal></div><div className="hero-bottom"><span>ADH / Análisis de Diagnóstico Humano</span><span>24° 01' 12" N · 102° 03' 08" O</span><span>Scroll para conocer más ↓</span></div></section>
    <section className="home-introduction page-pad"><div className="section-index">01 <span>/</span> Nosotros</div><Reveal className="intro-statement"><h2>Un resultado no debería dejarte con <em>más preguntas.</em></h2><p>Somos un laboratorio dedicado al diagnóstico y la prevención. Antes de tomar la muestra te explicamos qué sigue, cuándo tendrás tus resultados y a quién puedes consultarlos.</p><ArrowLink onClick={() => navigate('/nosotros')}>Conocer ADH</ArrowLink></Reveal></section>
    <section className="home-studies page-pad"><div className="section-heading-row"><div><div className="section-index">02 <span>/</span> Estudios</div><h2>Lo que podemos<br /><em>revisar juntos.</em></h2></div><p>Desde una biometría hasta pruebas especiales. Si no sabes cuál necesitas, te orientamos antes de tu visita.</p></div><div className="study-list">{studies.slice(0, 4).map((study, index) => <button className="study-row" type="button" key={study.name} onClick={() => navigate('/estudios')} data-reveal><span className="study-number">0{index + 1}</span><span className="study-name">{study.name}</span><span className="study-category">{study.category}</span><span className="study-arrow">↗</span></button>)}</div><div className="list-footer"><span>Más de nuestros estudios</span><ArrowLink onClick={() => navigate('/estudios')}>Ver catálogo completo</ArrowLink></div></section>
    <section className="home-note"><div className="home-note-line" /><div className="home-note-inner page-pad"><div className="section-index light-index">03 <span>/</span> Nuestra forma de atender</div><Reveal><p className="note-big">Antes de empezar,<br /><em>te explicamos qué sigue.</em></p></Reveal><div className="note-detail"><span className="note-cross">+</span><p>Te decimos qué necesitas, cuándo estarán tus resultados y con quién puedes revisarlos.</p></div></div></section>
    <section className="home-contact page-pad"><Reveal className="contact-banner"><div><p className="kicker kicker-blue">Estamos en Uruapan</p><h2>¿Tienes una duda<br /><em>sobre tu estudio?</em></h2></div><ArrowLink onClick={() => navigate('/contacto')}>Escríbenos</ArrowLink><img src="/logos/logoacolorazul.png" alt="ADH" /></Reveal></section>
  </main>
}

function PageHero({ index, label, title, accent, children, dark = false }) {
  return <section className={`page-hero ${dark ? 'page-hero-dark' : ''}`}><div className="page-hero-mark">{index}<span>/</span></div><div className="page-hero-copy"><p className={`kicker ${dark ? 'kicker-mint' : 'kicker-blue'}`}><span /> {label}</p><h1>{title}<br /><em>{accent}</em></h1>{children}</div><div className="page-hero-vertical">ADH · {label.toUpperCase()}</div></section>
}

function Nosotros({ navigate }) {
  return <main><PageHero index="01" label="Nosotros" title="Te explicamos" accent="antes de empezar."><p className="page-hero-lead">En ADH creemos que el diagnóstico empieza antes de la muestra: cuando alguien te recibe, te escucha y explica lo que sigue.</p></PageHero><section className="about-manifesto page-pad"><div className="section-index">/ ADH 01</div><Reveal className="manifesto-copy"><p className="manifesto-label">Una empresa dedicada al diagnóstico y la prevención</p><h2>La ciencia importa. <em>La forma de atender también.</em></h2><p>Desde Uruapan atendemos a personas que quieren saber más sobre su salud. Nuestro trabajo es hacer bien cada análisis y acompañar el proceso con respeto, claridad y cuidado.</p></Reveal><div className="blue-logo-stamp"><img src="/logos/logoacolorazul.png" alt="ADH Análisis de Diagnóstico Humano" /><span>Laboratorio clínico<br />desde Uruapan</span></div></section><section className="about-principles page-pad"><div className="section-index">/ Cómo trabajamos</div><div className="principle-grid">{[['01', 'Escuchamos', 'Antes de tomar una muestra, resolvemos tus dudas y te damos indicaciones claras.'], ['02', 'Cuidamos el proceso', 'Seguimos cada paso con orden y atención para que tu estudio sea confiable.'], ['03', 'Explicamos', 'Tus resultados no deberían sentirse como un idioma aparte. Te ayudamos a leerlos.']].map(([number, title, text], index) => <Reveal className="principle" delay={index * 100} key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></section><section className="about-quote"><div className="quote-orbit" /><Reveal><p>“La calidad se nota en el resultado, pero también en la forma de atender.”</p><span>ADH / Equipo de laboratorio</span></Reveal></section><section className="about-next page-pad"><Reveal><p className="kicker kicker-blue">¿Qué necesitas revisar?</p><h2>Vamos paso a paso.</h2><ArrowLink onClick={() => navigate('/estudios')}>Ver estudios</ArrowLink></Reveal></section></main>
}

function Estudios({ navigate }) {
  const [filter, setFilter] = useState('Todos')
  const filters = ['Todos', 'Química clínica', 'Hematología', 'Hormonas', 'Análisis general', 'Pruebas especiales']
  const visibleStudies = filter === 'Todos' ? studies : studies.filter((study) => study.category === filter)
  return <main><PageHero index="02" label="Estudios" title="Información para" accent="decidir mejor." dark><p className="page-hero-lead">Estos son algunos de los estudios que realizamos. Si buscas uno distinto, llámanos y revisamos su disponibilidad.</p></PageHero><section className="studies-catalog page-pad"><div className="catalog-head"><div><div className="section-index">/ Catálogo ADH</div><h2>Encuentra el estudio<br /><em>que buscas.</em></h2></div><p>Los estudios pueden variar según la indicación de tu médico. Escríbenos si necesitas orientación.</p></div><div className="filter-bar">{filters.map((item) => <button key={item} className={filter === item ? 'selected' : ''} type="button" onClick={() => setFilter(item)}>{item}</button>)}</div><div className="catalog-list">{visibleStudies.map((study, index) => <Reveal className="catalog-row" delay={index * 60} key={study.name}><span className="catalog-count">{String(index + 1).padStart(2, '0')}</span><div><h3>{study.name}</h3><p>{study.note}</p></div><span className="catalog-category">{study.category}</span><button className="catalog-request" type="button" onClick={() => navigate('/contacto')} aria-label={`Preguntar por ${study.name}`}>Preguntar <Icon name="arrow" size={17} /></button></Reveal>)}</div></section><section className="studies-callout"><div className="page-pad studies-callout-inner"><div className="callout-stamp">ADH<br /><small>CLÍNICO</small></div><div><p className="kicker kicker-mint">¿No encuentras el tuyo?</p><h2>Pregúntanos antes<br />de venir.</h2></div><ArrowLink onClick={() => navigate('/contacto')} light>Contactar</ArrowLink></div></section></main>
}

function Contacto() {
  const [sent, setSent] = useState(false)
  return <main><PageHero index="03" label="Contacto" title="Hablemos de tu" accent="próximo estudio."><p className="page-hero-lead">Llámanos, escríbenos o visita el laboratorio. Una persona del equipo te orientará.</p></PageHero><section className="contact-page page-pad"><div className="contact-page-info"><div className="section-index">/ Encuéntranos</div><Reveal><h2>Estamos aquí<br /><em>para ayudarte.</em></h2><p>Av. Lázaro Cárdenas 207<br />Colonia Revolución<br />Uruapan, Michoacán</p><div className="contact-page-links"><a href="tel:+524523071775"><span>Teléfono</span><strong>452 307 1775</strong></a><a href="mailto:adh.lab.upn@gmail.com"><span>Correo</span><strong>adh.lab.upn@gmail.com</strong></a><a href="https://wa.me/524523071775" target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>Escribir ahora ↗</strong></a></div></Reveal></div><Reveal className="contact-form-wrap" delay={160}><div className="form-logo"><img src="/logos/logoacolorazul.png" alt="ADH" /><span>ADH / CONTACTO</span></div>{sent ? <div className="form-sent"><span><Icon name="check" size={26} /></span><h3>Mensaje enviado.</h3><p>Gracias por escribirnos. Te contactaremos pronto.</p><button type="button" className="form-button" onClick={() => setSent(false)}>Enviar otro mensaje</button></div> : <form onSubmit={(event) => { event.preventDefault(); setSent(true) }}><label>Tu nombre<input required placeholder="Escribe tu nombre" /></label><label>Correo electrónico<input required type="email" placeholder="tu@correo.com" /></label><label>¿Qué necesitas saber?<textarea required rows="4" placeholder="Quiero información sobre..." /></label><button className="form-button" type="submit">Enviar mensaje <Icon name="arrow" size={17} /></button></form>}</Reveal></section><section className="contact-map"><div className="map-grid" /><div className="map-pin"><span>ADH</span><b>Estamos aquí</b></div><div className="map-label map-label-a">REVOLUCIÓN</div><div className="map-label map-label-b">LÁZARO CÁRDENAS</div><div className="map-note">Lun a Vie<br /><strong>08:00 a 18:00</strong></div></section></main>
}

function NotFound({ navigate }) {
  return <main className="not-found page-pad"><p className="section-index">/ 404</p><h1>Esta página no está<br /><em>en la muestra.</em></h1><ArrowLink onClick={() => navigate('/')}>Volver al inicio</ArrowLink></main>
}

function App() {
  const { path, navigate } = useRoute()
  useReveal(path)
  const page = path === '/' ? <Home navigate={navigate} /> : path === '/nosotros' ? <Nosotros navigate={navigate} /> : path === '/estudios' ? <Estudios navigate={navigate} /> : path === '/contacto' ? <Contacto /> : <NotFound navigate={navigate} />
  return <div className="app"><Header path={path} navigate={navigate} />{page}<Footer navigate={navigate} /><FloatingActions /></div>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
