import React, { useEffect, useState } from 'react'
import { IconSparkles } from '@tabler/icons-react'

import PersonIcon  from './person.svg?react'
import ResumeIcon from './resume.svg?react'
import ProjectsIcon from './projects.svg?react'
import ContactIcon from './contact.svg?react'

import styles from './Menu.module.css'
import MenuItem from './MenuItem'
import { useLanguage } from '../../i18n/LanguageContext'

let visibleEntries: string[] = []
const sections = ['about-me', 'resume', 'projects', 'contact'];

const Menu = ({ selectedMenuItem, setSelectedMenuItem, isChatOpen, onToggleChat }: MenuProps) => {
    const [isScrolling, setIsScrolling] = useState(false)
    const { language, toggleLanguage, t } = useLanguage()
    useEffect(() => {
        const observer = new IntersectionObserver(
          (entries) => {
            if (isScrolling) return; // prevent switching during triggered scroll
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                visibleEntries.push(entry.target.id)
              } else {
                visibleEntries = visibleEntries.filter(v => v !== entry.target.id)
              }
            });
            if (visibleEntries.length > 0) {
                setSelectedMenuItem(visibleEntries.sort((a, b) => {
                    const indexA = sections.indexOf(a);
                    const indexB = sections.indexOf(b);
                
                    return indexA - indexB;
                  })[0]);
            }
          },
          { threshold: 0 }
        );
    
        sections.forEach((id) => {
          const element = document.getElementById(id);
          if (element) observer.observe(element);
        });
    
        // Cleanup the observer on component unmount
        return () => observer.disconnect();
      }, [setSelectedMenuItem, isScrolling]);

      useEffect(() => {
        let scrollTimeout: NodeJS.Timeout;
        const onScroll = () => {
          clearTimeout(scrollTimeout)
          scrollTimeout = setTimeout(() => {
            setIsScrolling(false)
          }, 100)
        }
        window.addEventListener('scroll', onScroll)
        return () => {
          clearTimeout(scrollTimeout)
          window.removeEventListener('scroll', onScroll)
        }
      }, [])


    const handleClick = (key: string) => () => {
        setIsScrolling(true)
        setSelectedMenuItem(key)
        const element = document.getElementById(key);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }
    const check = (key: string) => selectedMenuItem === key
    return (
        <div className={styles['menu-container']}>
            <MenuItem icon={<PersonIcon />} title={t.nav.about} onClick={handleClick('about-me')} isSelected={check('about-me')} />
            <MenuItem icon={<ResumeIcon />} title={t.nav.resume} onClick={handleClick('resume')} isSelected={check('resume')} />
            <MenuItem icon={<ProjectsIcon />} title={t.nav.projects} onClick={handleClick('projects')} isSelected={check('projects')} />
            <MenuItem icon={<ContactIcon />} title={t.nav.contact} onClick={handleClick('contact')} isSelected={check('contact')} />
            <div className={styles['menu-divider']} />
            <button
                type='button'
                className={`${styles['ai-toggle']} ${isChatOpen ? styles['ai-toggle-active'] : ''}`}
                onClick={onToggleChat}
                title={t.chat.title}
                aria-label={t.chat.title}
                aria-expanded={isChatOpen}
            >
                <IconSparkles size={17} />
                <span className={styles['ai-label']}>{t.chat.launcherLabel}</span>
            </button>
            <button
                type='button'
                className={styles['lang-toggle']}
                onClick={toggleLanguage}
                title={t.nav.switchLangLabel}
                aria-label={t.nav.switchLangLabel}
            >
                {language === 'en' ? 'FR' : 'EN'}
            </button>
        </div>
        
    )
}

type MenuProps = {
    selectedMenuItem: string
    setSelectedMenuItem: (key: string) => void
    isChatOpen: boolean
    onToggleChat: () => void
}


export default Menu