import React from 'react'
import styles from './Experiences.module.css'
import { useLanguage } from '../../i18n/LanguageContext'

const Experiences = () => {
    const { t } = useLanguage();
    return (
        <div className={styles['experiences-container']}>
            <h2>{t.resume.experiencesHeading}</h2>
            <div className={styles['timeline-container']}>
                {t.resume.experiences.map((exp, idx) => (
                    <Experience
                        key={`${exp.date}-${idx}`}
                        title={exp.title}
                        employer={exp.employer}
                        date={exp.date}
                        tasks={exp.tasks}
                    />
                ))}
            </div>
        </div>
    )
}

type ExperienceProps = {
    title: string
    employer: string
    tasks: string[]
    date: string
}

const Experience = ({ title, employer, date, tasks }: ExperienceProps) => {
    return (
        <div className={styles['timeline-element-container']}>
            <div className={styles['timeline-dot']}></div>
            <div className={styles['timeline-card']}>
                <div className={styles['card-header']}>
                    <div className={styles['employer-info']}>
                        <h3 className={styles['experience-title']}>{title}</h3>
                        <span className={styles['experience-employer']}>{employer}</span>
                    </div>
                    <span className={styles['experience-date']}>{date}</span>
                </div>
                <ul className={styles['tasks-list']}>
                    {tasks.map((task, i) => <li key={i} className={styles['task-item']}>{task}</li>)}
                </ul>
            </div>
        </div>
    )
}

export default Experiences