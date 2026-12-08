import Greeting from '../components/greeting/Greeting';
import Summary from '../components/summary/Summary';
import { useLanguage } from '../i18n/LanguageContext';

const AboutPage = () => {
    const { t } = useLanguage();
    return (
        <div>
            <h1 id='about-me'>{t.about.heading}</h1>
            <Greeting />
            <Summary />
        </div>
    )
}

export default AboutPage