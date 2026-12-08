import React from 'react'
import styles from './Skills.module.css'
import { IconCode, IconLayersIntersect, IconCloud, IconTerminal2, IconBrain } from '@tabler/icons-react'
import { useLanguage } from '../../i18n/LanguageContext'

const categoryIcons: Record<string, React.ReactNode> = {
    languages: <IconCode size={20} />,
    frameworks: <IconLayersIntersect size={20} />,
    cloud: <IconCloud size={20} />,
    tools: <IconTerminal2 size={20} />,
    concepts: <IconBrain size={20} />,
}

const Skills = () => {
    const { t } = useLanguage();

    return (
        <div className={styles['skills-container']}>
            <h2>{t.resume.skillsHeading}</h2>
            <div className={styles['skills-grid']}>
                {t.resume.skillCategories.map((cat) => (
                    <div key={cat.key} className={styles['skill-card']}>
                        <div className={styles['card-header']}>
                            <span className={styles['card-icon']}>{categoryIcons[cat.key]}</span>
                            <h3>{cat.title}</h3>
                        </div>
                        <div className={styles['skills-list']}>
                            {cat.skills.map((skill, sIdx) => (
                                <span key={sIdx} className={styles['skill-pill']}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Skills