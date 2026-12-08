import Experiences from '../components/experiences/Experiences'
import Skills from '../components/skills/Skills'
import { useLanguage } from '../i18n/LanguageContext'

const ResumePage = () => {
    const { t } = useLanguage();
    return (
        <div>
            <h1 id='resume'>{t.resume.heading}</h1>
            <Skills />
            <Experiences />
        </div>
    )
}

export default ResumePage