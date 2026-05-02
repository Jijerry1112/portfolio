import { useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Collaborative Unreal Engine Game Projects',
    type: 'Unreal Engine 5 / Gameplay Design / Level Design',
    role: 'Gameplay Designer & Blueprint Developer',
    description:
      'A collection of collaborative game projects developed in Unreal Engine 5. My work focused on supporting gameplay implementation and player-facing systems, including puzzle mechanics, GAS-based ability design, level blockout, and HUD slot system design.',
    features: [
      'Puzzle mechanic design',
      'GAS ability system support',
      'Level blockout and encounter layout',
      'HUD slot system design',
      'Blueprint gameplay prototyping',
    ],
    links: [
      {
        label: 'Gameplay Demo Video 01',
        url: 'https://youtu.be/MAVBrOdFo6Y?si=WnOs6YXQ7X3XUSvd',
      },
      {
        label: 'Gameplay Demo Video 02',
        url: 'https://youtu.be/IUIM8jVXvJc',
      },
    ],
  },
  {
    title: 'Blackjack Lite Web Game',
    type: 'React / JavaScript / Web Game',
    role: 'Frontend Developer & Game Logic Designer',
    description:
      'A React-based web game inspired by casino-style Blackjack interfaces. I implemented card logic, player actions, dealer behavior, bankroll tracking, and responsive UI components.',
    features: [
      'Card game logic',
      'Player and dealer actions',
      'Bankroll tracking',
      'Responsive interface',
    ],
    links: [
      {
        label: 'View GitHub Repository',
        url: 'https://github.com/Jijerry1112/individual-project1',
      },
    ],
  },
  {
    title: 'WTT Collaborative Project Management Web App',
    type: 'React / Project Management Web App / Mobile UI',
    role: 'Frontend Contributor',
    description:
      'A collaborative project management web application developed as part of a team. I contributed to parts of the mobile UI design and helped with debugging to improve responsive layout behavior, usability, and overall project stability.',
    features: [
      'Mobile UI contribution',
      'Responsive layout support',
      'Frontend debugging',
      'Team-based web development',
      'Project management interface',
    ],
    links: [
      {
        label: 'View GitHub Repository',
        url: 'https://github.com/Park720/WTT',
      },
    ],
  },
  {
    title: '3D Toy Table Modeling Project',
    type: 'Maya / 3D Modeling / Texturing',
    role: '3D Artist',
    description:
      'A 3D modeling project focused on creating a stylized toy table scene with finished models, UVs, materials, and presentation-ready composition. I also created a low-poly portfolio version for online viewing and faster web presentation.',
    features: [
      '3D modeling',
      'UV layout',
      'Material setup',
      'Low-poly portfolio version',
    ],
    links: [
      {
        label: 'View Low-Poly 3D Model on Sketchfab',
        url: 'https://skfb.ly/pJo87',
      },
      {
        label: 'Process screenshots coming soon',
        url: '#',
      },
    ],
  },
  {
    title: 'Drawing & Concept Art',
    type: 'Drawing / Visual Design / Concept Art',
    role: 'Visual Designer',
    description:
      'A collection of drawing and concept art studies, including environment sketches, lighting studies, seasonal concepts, and visual explorations used to support personal visual development.',
    features: [
      'Environment studies',
      'Lighting and mood exploration',
      'Concept development',
      'Personal art practice',
    ],
    coverImage: '/images/IW1.png',
    galleryImages: [
      '/images/IW1.png',
      '/images/IW2.png',
      '/images/IW3.jpg',
      '/images/RL.jpg',
    ],
    links: [
      {
        label: 'View Artwork Gallery',
        url: '#gallery',
        action: 'gallery',
      },
    ],
  },
]

const skills = [
  'Unreal Engine 5',
  'Blueprints',
  'Gameplay Ability System',
  'Puzzle Design',
  'Level Blockout',
  'HUD System Design',
  'Level Design',
  'Combat Design',
  'React',
  'JavaScript',
  'HTML / CSS',
  'Mobile UI Design',
  'Debugging',
  'Maya',
  'Photoshop',
  'Video Editing',
  'Drawing',
]

function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  if (selectedProject) {
    return (
      <div className="page">
        <nav className="navbar">
          <button className="back-button" onClick={() => setSelectedProject(null)}>
            ← Back to Portfolio
          </button>
          <div className="logo">Zhouzhou Ji</div>
        </nav>

        <main>
          <section className="detail-hero">
            <p className="eyebrow">{selectedProject.type}</p>
            <h1>{selectedProject.title}</h1>
            <p className="hero-text">{selectedProject.description}</p>

            <div className="feature-list detail-features">
              {selectedProject.features.map((feature) => (
                <span key={`${selectedProject.title}-${feature}`}>{feature}</span>
              ))}
            </div>
          </section>

          <section className="gallery-section">
            <div className="section-heading">
              <p className="section-label">Artwork Gallery</p>
              <h2>Selected Visual Studies</h2>
            </div>

            <div className="art-gallery">
              {selectedProject.galleryImages.map((image) => (
                <div className="art-gallery-item" key={image}>
                  <img src={image} alt={`${selectedProject.title} artwork`} />
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="page">
      <nav className="navbar">
        <div className="logo">Zhouzhou Ji</div>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <p className="eyebrow">Gameplay Designer / Blueprint Developer</p>
          <h1>Building gameplay systems, level experiences, and interactive web projects.</h1>
          <p className="hero-text">
            I focus on gameplay design, Unreal Engine Blueprint systems, level design,
            and web-based interactive projects. This portfolio highlights my work across
            game systems, web development, 3D modeling, and visual design.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-button">View Projects</a>
            <a href="#contact" className="secondary-button">Contact Me</a>
          </div>
        </section>

        <section className="about">
          <div>
            <p className="section-label">About Me</p>
            <h2>Zhouzhou Ji</h2>
          </div>
          <p>
            I am a game design student interested in gameplay systems, puzzle mechanics,
            combat encounters, level design, and player-facing interaction. My work combines
            Unreal Engine, Blueprints, web technologies, 3D production tools, and visual
            design practice.
          </p>
        </section>

        <section id="projects" className="projects">
          <div className="section-heading">
            <p className="section-label">Selected Work</p>
            <h2>Projects</h2>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className={`project-image ${project.coverImage ? 'has-cover' : ''}`}>
                  {project.coverImage ? (
                    <img src={project.coverImage} alt={`${project.title} cover`} />
                  ) : (
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  )}
                </div>

                <div className="project-content">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="project-role">{project.role}</p>
                  <p className="project-description">{project.description}</p>

                  <div className="feature-list">
                    {project.features.map((feature) => (
                      <span key={`${project.title}-${feature}`}>{feature}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.links.map((link) =>
                      link.action === 'gallery' ? (
                        <button
                          className="gallery-link"
                          key={`${project.title}-${link.label}`}
                          onClick={() => setSelectedProject(project)}
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.url}
                          key={`${project.title}-${link.label}`}
                          target={link.url === '#' ? undefined : '_blank'}
                          rel={link.url === '#' ? undefined : 'noreferrer'}
                        >
                          {link.label}
                        </a>
                      )
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="skills">
          <div className="section-heading">
            <p className="section-label">Toolkit</p>
            <h2>Skills</h2>
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <p className="section-label">Contact</p>
          <h2>Let’s connect.</h2>
          <p>
            I am currently updating this portfolio with screenshots, GitHub repositories,
            and project documentation.
          </p>

          <div className="contact-links">
            <a href="mailto:1844884543@qq.com">1844884543@qq.com</a>
            <a href="https://github.com/Jijerry1112" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              Resume coming soon
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App