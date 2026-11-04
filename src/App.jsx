import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { artworks, projects, skillGroups } from './data'
import DesignPreview from './DesignPreview'
import './App.css'

const directions = ['studio', 'minimal', 'editorial']
const themeStorageKey = 'zhouzhou-portfolio-theme'

function getInitialStyle() {
  const requestedStyle = new URLSearchParams(window.location.search).get('style')
  if (directions.includes(requestedStyle)) return requestedStyle
  try {
    const savedStyle = window.localStorage.getItem(themeStorageKey)
    if (savedStyle === 'studio' || savedStyle === 'minimal') return savedStyle
  } catch {
    // The switch still works when browser storage is unavailable.
  }
  return 'studio'
}

function syncStyleUrl(style) {
  const url = new URL(window.location.href)
  if (url.searchParams.has('style') && url.searchParams.get('style') !== style) {
    url.searchParams.set('style', style)
    window.history.replaceState(window.history.state, '', url)
  }
}

function ThemeSwitch({ style, onToggle }) {
  const isDark = style === 'studio'
  return (
    <button type="button" className="theme-switch" role="switch" aria-label="Dark mode" aria-checked={isDark} onClick={onToggle}>
      <span className="theme-switch-label" aria-hidden="true">{isDark ? 'Dark' : 'Light'}</span>
      <span className="theme-switch-track" aria-hidden="true">
        <span className="theme-switch-thumb">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {isDark ? <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
          </svg>
        </span>
      </span>
    </button>
  )
}

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

function ExternalLink({ href, children, className = '' }) {
  return <a href={href} className={`text-link ${className}`} target="_blank" rel="noopener noreferrer">{children}<Arrow /></a>
}

function ProjectDetails({ project }) {
  return (
    <details className="project-details">
      <summary>My contributions <span aria-hidden="true">+</span></summary>
      <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </details>
  )
}

function FeaturedProject() {
  const project = projects[0]
  return (
    <article className="featured-project" aria-labelledby="featured-title">
      <a className="featured-media" href={project.links[0].url} target="_blank" rel="noopener noreferrer" aria-label="Watch Unreal Engine gameplay demo 01 on YouTube">
        <img src="/images/unreal-demo.jpg" alt="Gameplay demo thumbnail showing a top-down combat scene with the title The City Is Falling" width="480" height="360" fetchPriority="high" />
        <div className="media-topline"><span>UNREAL ENGINE 5</span><span>GAMEPLAY DEMO 01</span></div>
        <span className="play-button" aria-hidden="true">▶</span>
        <span className="media-caption">Watch gameplay <Arrow /></span>
      </a>
      <div className="featured-content">
        <p className="project-kicker"><span>01</span> / FEATURED WORK</p>
        <h3 id="featured-title">Gameplay, from<br />system to scene.</h3>
        <p className="project-name">{project.title}</p>
        <p className="project-description">{project.description}</p>
        <p className="role-label"><span>MY ROLE</span>{project.role}</p>
        <ProjectDetails project={project} />
        <div className="project-actions">
          <ExternalLink href={project.links[0].url}>Watch demo 01</ExternalLink>
          <ExternalLink href={project.links[1].url}>Demo 02</ExternalLink>
        </div>
      </div>
    </article>
  )
}

function WebProject({ project, number }) {
  const isBlackjack = project.id === 'blackjack'
  return (
    <article className={`web-project ${project.id}`}>
      <div className="project-identity" aria-hidden="true">
        <span className="identity-caption">{isBlackjack ? 'A STUDY IN PLAY' : 'A SPACE TO COLLABORATE'}</span>
        <span className="identity-type">{isBlackjack ? '21' : 'wtt.'}</span>
        <span className="identity-footer">{isBlackjack ? 'BLACKJACK LITE' : 'PROJECT MANAGEMENT'}<span>↗</span></span>
      </div>
      <div className="web-content">
        <p className="project-kicker"><span>{number}</span> / {isBlackjack ? 'WEB GAME' : 'COLLABORATIVE WEB APP'}</p>
        <h3>{project.shortTitle}</h3>
        <p className="project-description">{project.description}</p>
        <p className="role-label"><span>MY ROLE</span>{project.role}</p>
        <ProjectDetails project={project} />
        <ExternalLink href={project.links[0].url}>Explore repository</ExternalLink>
      </div>
    </article>
  )
}

function VisualProjects({ onGalleryOpen, galleryLinkRef }) {
  const model = projects[3]
  const art = projects[4]
  return (
    <div className="visual-projects">
      <article className="model-project">
        <p className="project-kicker"><span>04</span> / 3D MODELING</p>
        <div className="model-wordmark" aria-hidden="true">3D<span>MAYA<br />UVs<br />MATERIALS</span></div>
        <h3>{model.shortTitle}</h3>
        <p className="project-description">{model.description}</p>
        <ProjectDetails project={model} />
        <ExternalLink href={model.links[0].url}>View model on Sketchfab</ExternalLink>
      </article>
      <article className="art-project" id="visual-studies">
        <a className="art-preview" href="#gallery" onClick={onGalleryOpen} aria-label="Open the drawing and concept art gallery">
          <img src={artworks[0].src} alt={artworks[0].alt} loading="lazy" width="388" height="562" />
          <img src={artworks[3].src} alt={artworks[3].alt} loading="lazy" width="1634" height="1080" />
          <span className="art-preview-label">SELECTED VISUAL STUDIES <Arrow /></span>
        </a>
        <div className="art-copy">
          <div><p className="project-kicker"><span>05</span> / VISUAL EXPLORATION</p><h3>{art.shortTitle}</h3></div>
          <p className="project-description">{art.description}</p>
          <a className="text-link art-open" href="#gallery" onClick={onGalleryOpen} ref={galleryLinkRef}>Explore the gallery <Arrow /></a>
        </div>
      </article>
    </div>
  )
}

function Gallery({ onBack, titleRef }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const dialogRef = useRef(null)
  const active = activeIndex === null ? null : artworks[activeIndex]

  useEffect(() => {
    if (activeIndex !== null && !dialogRef.current.open) dialogRef.current.showModal()
  }, [activeIndex])

  const closeImage = () => dialogRef.current.close()
  return (
    <>
      <main className="portfolio-main gallery-main" id="main-content" tabIndex="-1">
        <header className="gallery-intro">
          <p className="eyebrow">DRAWING / LIGHT / ATMOSPHERE</p>
          <h1 ref={titleRef} tabIndex="-1">A different<br /><em>way of seeing.</em></h1>
          <div className="gallery-description"><p>{projects[4].description}</p><span>04 SELECTED STUDIES</span></div>
        </header>
        <div className="art-gallery">
          {artworks.map((artwork, index) => (
            <figure key={artwork.src}>
              <button className="artwork-button" onClick={() => setActiveIndex(index)} aria-label={`Enlarge ${artwork.title}`}>
                <img src={artwork.src} alt={artwork.alt} loading={index > 1 ? 'lazy' : 'eager'} />
                <span className="artwork-zoom" aria-hidden="true">↗</span>
              </button>
              <figcaption><span>{artwork.title}</span><span>VISUAL STUDY</span></figcaption>
            </figure>
          ))}
        </div>
        <button className="text-link gallery-return" onClick={onBack}>← Back to selected work</button>
      </main>
      <dialog className="art-lightbox" ref={dialogRef} onClose={() => setActiveIndex(null)} onClick={event => { if (event.target === event.currentTarget) closeImage() }} onKeyDown={event => {
        if (event.key === 'ArrowRight') setActiveIndex(index => (index + 1) % artworks.length)
        if (event.key === 'ArrowLeft') setActiveIndex(index => (index + artworks.length - 1) % artworks.length)
      }} aria-label={active ? `${active.title} full artwork` : 'Artwork viewer'}>
        {active && <div className="lightbox-inner">
          <div className="lightbox-bar"><span>{active.title} / {String(activeIndex + 1).padStart(2, '0')} OF 04</span><button onClick={closeImage} aria-label="Close artwork viewer" autoFocus>Close ×</button></div>
          <img src={active.src} alt={active.alt} />
          <div className="lightbox-navigation"><button onClick={() => setActiveIndex(index => (index + artworks.length - 1) % artworks.length)}>← Previous</button><button onClick={() => setActiveIndex(index => (index + 1) % artworks.length)}>Next →</button></div>
        </div>}
      </dialog>
    </>
  )
}

function Portfolio() {
  const [style, setStyle] = useState(getInitialStyle)
  const [isGallery, setIsGallery] = useState(window.location.hash === '#gallery')
  const returnScroll = useRef(null)
  const wasGallery = useRef(false)
  const galleryTitleRef = useRef(null)
  const galleryLinkRef = useRef(null)

  useEffect(() => {
    const onNavigate = () => {
      syncStyleUrl(style)
      setIsGallery(window.location.hash === '#gallery')
    }
    window.addEventListener('hashchange', onNavigate)
    window.addEventListener('popstate', onNavigate)
    return () => {
      window.removeEventListener('hashchange', onNavigate)
      window.removeEventListener('popstate', onNavigate)
    }
  }, [style])

  useEffect(() => {
    const background = { studio: '#171a18', minimal: '#fafafa', editorial: '#f3efe5' }[style]
    document.documentElement.style.colorScheme = style === 'studio' ? 'dark' : 'light'
    document.documentElement.style.backgroundColor = background
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
  }, [style])

  useLayoutEffect(() => {
    let restoreFrame
    if (isGallery && !wasGallery.current) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      galleryTitleRef.current?.focus({ preventScroll: true })
    } else if (!isGallery && wasGallery.current) {
      // Restore after the browser finishes its own history/fragment scrolling.
      restoreFrame = window.requestAnimationFrame(() => {
        if (returnScroll.current?.style === style) window.scrollTo({ top: returnScroll.current.y, behavior: 'instant' })
        else document.getElementById('visual-studies')?.scrollIntoView({ behavior: 'instant', block: 'center' })
        galleryLinkRef.current?.focus({ preventScroll: true })
      })
    }
    wasGallery.current = isGallery
    return () => { if (restoreFrame !== undefined) window.cancelAnimationFrame(restoreFrame) }
  }, [isGallery, style])

  useEffect(() => {
    document.title = isGallery ? 'Visual Studies — Zhouzhou Ji' : 'Zhouzhou Ji — Gameplay Designer & Blueprint Developer'
  }, [isGallery])

  const toggleTheme = () => {
    const nextStyle = style === 'studio' ? 'minimal' : 'studio'
    setStyle(nextStyle)
    syncStyleUrl(nextStyle)
    try {
      window.localStorage.setItem(themeStorageKey, nextStyle)
    } catch {
      // Browsers that block storage can still switch themes for this visit.
    }
  }
  const openGallery = () => { returnScroll.current = { y: window.scrollY, style } }
  const leaveGallery = () => {
    if (returnScroll.current !== null) window.history.back()
    else window.location.hash = 'visual-studies'
  }

  return (
    <div className={`portfolio theme-${style}`}>
      <a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="wordmark" href={`/?style=${style}`} aria-label="Zhouzhou Ji home"><span className="monogram" aria-hidden="true">zj.</span><span>Zhouzhou Ji<span className="wordmark-subtitle">DESIGN & DEVELOPMENT</span></span></a>
          <div className="nav-actions">
            {isGallery ? <button className="back-button" onClick={leaveGallery}>← Back to portfolio</button> : <div className="nav-links"><a href="#projects">Work</a><a href="#about">About</a><a href="#contact">Let’s talk <Arrow /></a></div>}
            <ThemeSwitch style={style} onToggle={toggleTheme} />
          </div>
        </nav>
      </header>

      {isGallery ? <Gallery onBack={leaveGallery} titleRef={galleryTitleRef} /> : <main className="portfolio-main" id="main-content" tabIndex="-1">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> GAMEPLAY DESIGNER & BLUEPRINT DEVELOPER</p>
            <h1 id="hero-title">Designed<br />{' '}to be <em>played.</em></h1>
            <p className="hero-description">I’m Zhouzhou, a game design student building gameplay systems, level experiences, and interactive projects.</p>
            <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="text-link" href="#about">A little about me <Arrow /></a></div>
          </div>
          <aside className="hero-index" aria-label="Practice areas">
            <p className="index-label">THINK. BUILD. PLAY.</p>
            <a href="#projects"><span>01</span><div>Gameplay<br /><small>Systems & level experiences</small></div><Arrow /></a>
            <a href="#web-projects"><span>02</span><div>Interaction<br /><small>Web development & interfaces</small></div><Arrow /></a>
            <a href="#visual-studies"><span>03</span><div>Visual craft<br /><small>3D, drawing & atmosphere</small></div><Arrow /></a>
            <p className="index-note">From how it works<br />to how it feels.</p>
          </aside>
        </section>

        <section className="work-section" id="projects" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">Selected work<span className="heading-period">.</span></h2><p>GAMES, INTERFACES & VISUAL EXPLORATIONS <span>01—05</span></p></div>
          <FeaturedProject />
          <div className="web-grid" id="web-projects"><WebProject project={projects[1]} number="02" /><WebProject project={projects[2]} number="03" /></div>
          <VisualProjects onGalleryOpen={openGallery} galleryLinkRef={galleryLinkRef} />
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-intro"><p className="eyebrow">A LITTLE ABOUT ME</p><h2 id="about-title">Curious about<br />the <em>player’s side.</em></h2></div>
          <div className="about-copy"><p>I’m interested in the decisions, systems, and small details that shape a player’s experience.</p><p>My work brings together gameplay design, Unreal Engine Blueprints, web development, and visual practice. I enjoy exploring puzzle mechanics, combat encounters, level layouts, and player-facing interactions.</p><a className="text-link" href="mailto:1844884543@qq.com">Get in touch <Arrow /></a></div>
          <div className="skill-groups" id="skills">{skillGroups.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2 id="contact-title">Let’s make<br /><em>something play.</em></h2></div><div className="contact-actions"><a className="button-primary" href="mailto:1844884543@qq.com">Say hello <Arrow /></a><a className="contact-email" href="mailto:1844884543@qq.com">1844884543@qq.com</a><ExternalLink href="https://github.com/Jijerry1112">Find me on GitHub</ExternalLink></div></section>
      </main>}

      <footer className="site-footer"><span>Zhouzhou Ji <span className="footer-dot">/</span> Portfolio</span><span>GAMEPLAY · INTERACTION · VISUAL CRAFT</span><a href={isGallery ? '#gallery' : '#main-content'} onClick={isGallery ? event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) } : undefined}>Back to top ↑</a></footer>
    </div>
  )
}

export default function App() {
  return window.location.pathname.replace(/\/$/, '') === '/design-preview' ? <DesignPreview /> : <Portfolio />
}
