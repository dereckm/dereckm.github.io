import React, { useState } from 'react';
import styles from './App.module.css'

import { LanguageProvider } from './i18n/LanguageContext';
import Menu from './components/menu/Menu';
import AboutPage from './pages/AboutPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import ProjectsPage from './pages/ProjectsPage';
import AskDereckChat from './components/chat/AskDereckChat';


function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState<string>('about-me')
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false)

  return (
    <LanguageProvider>
      <div className={styles['App']}>
        <div className={styles['glow-blob-1']}></div>
        <div className={styles['glow-blob-2']}></div>
        <Menu
          selectedMenuItem={selectedMenuItem}
          setSelectedMenuItem={setSelectedMenuItem}
          isChatOpen={isChatOpen}
          onToggleChat={() => setIsChatOpen((prev) => !prev)}
        />
        <div className={styles['pages-container']}>
          <AboutPage />
          <ResumePage />
          <ProjectsPage />
          <ContactPage />
        </div>
        <AskDereckChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </LanguageProvider>
  )
}

export default App;
