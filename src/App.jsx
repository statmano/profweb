import './App.css'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'

const highlights = [
  'Product-minded development with a strong design and strategic sensibility',
  'Experience in helping build and scale web communities and internal tools',
  'Collaborative approach to planning, implementation, and iteration',
]

const timeline = [
  {
    title: 'Product Manager (Developer Experience)',
    company: 'Fastly / Glitch',
    period: '2022 — 2026',
    description: [
      'Optimized analytics and reporting.',
      'Improved developer experience for internal and external users.',
      'Led entire product lifecycle and prioritized backlog for multiple teams.',
      'Collaborated with cross-functional teams to deliver high-quality products.',
    ],
  },
  {
    title: 'Associate Product Manager, Operations Specialist II, Sales and Support',
    company: 'Fog Creek Software Glitch',
    period: '2017 — 2022',
    description: [
      'Oversaw Operations for a company that went from a small startup to Series A and eventual acquisition by Fastly.',
      'Managed and improved internal tools and processes for Sales, Support, and Operations teams.',
      'Developed systems and processes to improve customer experience and internal efficiency.',
    ],
  },
  {
    title: 'The Kitchen Sink',
    company: 'Various Companies',
    period: '2001 — 2016',
    description: [
      'Gathered diverse experiences across various roles and industries.',
      'From helping run small businesses to working on teams at large enterprises.',
      'Use a wide range of experiences to approach problems from multiple perspectives, challenge norms, and find creative solutions.',
    ],
  },
]

const projects = [
  {
    title: 'Compute Localization',
    summary:
      'A full demo of customizing an e-commerce site at the edge for accept-language and localization changes.\n(Demo controls at bottom)',
    link: 'https://heavily-winning-dove.edgecompute.app/',
    tags: ['Edge Computing', 'Localization', 'Language'],

  },
  {
    title: 'Tiny Demo: Park Locator at the Edge',
    summary:
      'A demonstration of Fastly Compute\'s edge computing capabilities for a locator application.',
    link: 'https://statmano.github.io/locator-frontend/',
    tags: ['Edge Computing', 'Location', 'Maps'],
  },
  {
    title: 'Tiny Demo: Compute Localization',
    summary:
      'A quick demo of customization capabilities of Fastly Compute\'s localization features.',
    link: 'https://statmano.github.io/weathertest/',
    tags: ['Edge Computing', 'Localization', 'Language'],
  },
]

function App() {
  return (
    <div className="page-shell">
      <HeroSection />

      <main>
        <AboutSection highlights={highlights} />
        <ExperienceSection timeline={timeline} />
        <ProjectsSection projects={projects} />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
