import Cursor from './components/Cursor'
import BackgroundCanvas from './components/BackgroundCanvas'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      {/* Custom cursor */}
      <Cursor />

      {/* Three.js animated background */}
      <BackgroundCanvas />

      {/* App shell */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar />

        <main>
          <HeroSection />

          <div className="divider" />
          <AboutSection />

          <div className="divider" />
          <SkillsSection />

          <div className="divider" />
          <ExperienceSection />

          <div className="divider" />
          <ProjectsSection />

          <div className="divider" />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  )
}
