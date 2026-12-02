import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { CircuitCursorAndEnergy } from './components/CircuitCursorAndEnergy';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function VoltageScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 right-0 left-0 z-50 h-[3px] bg-gradient-to-r from-[#05080B] via-[#0E1A24] to-[#00B4F0] shadow-[0_0_10px_rgba(0,180,240,0.5)]"
    />
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4FAFF] text-[#05080B]">
        <VoltageScrollBar />
        <CircuitCursorAndEnergy />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
