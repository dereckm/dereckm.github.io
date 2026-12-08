import { Board } from "../projects/chess/BoardView"
import FormBuilder from "../projects/form-builder/FormBuilder"
import BedrockCalculator from "../projects/bedrock-calculator/BedrockCalculator"
import styles from "./ProjectsPage.module.css"
import { IconBrandGithub } from "@tabler/icons-react"
import { useLanguage } from "../i18n/LanguageContext"

const ProjectsPage = () => {
    const { t } = useLanguage();
    return (
        <div className={styles['projects-container']}>
            <h1 id='projects'>{t.projects.heading}</h1>
            
            <div className={styles['project-card']}>
                <div className={styles['project-header']}>
                    <div className={styles['project-title-area']}>
                        <h2>{t.projects.chess.title}</h2>
                        <p className={styles['project-description']}>
                            {t.projects.chess.description}
                        </p>
                        <div className={styles['tech-tags']}>
                            {t.projects.chess.tags.map(tag => (
                                <span key={tag} className={styles['tech-tag']}>{tag}</span>
                            ))}
                        </div>
                    </div>
                    <a href="https://github.com/dereckm/dereckm.github.io/tree/master/devapp/src/projects/chess" target="_blank" rel="noreferrer" className={styles['github-link']}>
                        <IconBrandGithub size={18} />
                        <span>{t.projects.sourceCode}</span>
                    </a>
                </div>
                <div className={styles['demo-container']}>
                    <Board />
                </div>
            </div>

            <div className={styles['project-card']}>
                <div className={styles['project-header']}>
                    <div className={styles['project-title-area']}>
                        <h2>{t.projects.formBuilder.title}</h2>
                        <p className={styles['project-description']}>
                            {t.projects.formBuilder.description}
                        </p>
                        <div className={styles['tech-tags']}>
                            {t.projects.formBuilder.tags.map(tag => (
                                <span key={tag} className={styles['tech-tag']}>{tag}</span>
                            ))}
                        </div>
                    </div>
                    <a href="https://github.com/dereckm/dereckm.github.io/tree/master/devapp/src/projects/form-builder" target="_blank" rel="noreferrer" className={styles['github-link']}>
                        <IconBrandGithub size={18} />
                        <span>{t.projects.sourceCode}</span>
                    </a>
                </div>
                <div className={styles['demo-container']}>
                    <FormBuilder />
                </div>
            </div>

            <div className={styles['project-card']}>
                <div className={styles['project-header']}>
                    <div className={styles['project-title-area']}>
                        <h2>{t.projects.bedrock.title}</h2>
                        <p className={styles['project-description']}>
                            {t.projects.bedrock.description}
                        </p>
                        <div className={styles['tech-tags']}>
                            {t.projects.bedrock.tags.map(tag => (
                                <span key={tag} className={styles['tech-tag']}>{tag}</span>
                            ))}
                        </div>
                    </div>
                    <a href="https://github.com/dereckm/dereckm.github.io/tree/master/devapp/src/projects/bedrock-calculator" target="_blank" rel="noreferrer" className={styles['github-link']}>
                        <IconBrandGithub size={18} />
                        <span>{t.projects.sourceCode}</span>
                    </a>
                </div>
                <div className={styles['demo-container']}>
                    <BedrockCalculator />
                </div>
            </div>
        </div>
    )
}

export default ProjectsPage