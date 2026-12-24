import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECTS } from './data/portfolio';
import type { ProjectItem } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoLightbox } from './components/VideoLightbox';
import { CameraFlashIntro } from './components/CameraFlashIntro';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedIndex = selectedProjectId
    ? PROJECTS.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProjectId(project.id);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedProjectId((prevId) => {
      if (!prevId) return null;
      const idx = PROJECTS.findIndex((p) => p.id === prevId);
      const nextIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx].id;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedProjectId((prevId) => {
      if (!prevId) return null;
      const idx = PROJECTS.findIndex((p) => p.id === prevId);
      const nextIdx = (idx + 1) % PROJECTS.length;
      return PROJECTS[nextIdx].id;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-ivory">
        {/* One-time cinematic camera flash reveal */}
        <CameraFlashIntro />

        {/* Subtle 35mm analog film grain texture */}
        <div className="film-grain" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero />
          <SelectedWork onSelectProject={handleSelectProject} />
          <About />
          <Skills />
          <Contact />
        </main>

        <Footer />

        <VideoLightbox
          project={selectedProject}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
          currentIndex={selectedIndex >= 0 ? selectedIndex : 0}
          totalCount={PROJECTS.length}
        />
      </div>
    </MotionConfig>
  );
}
