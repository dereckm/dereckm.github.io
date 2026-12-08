import styles from './Greeting.module.css';
import { IconBrandLinkedin, IconBrandGithub, IconMail } from '@tabler/icons-react';
import { useLanguage } from '../../i18n/LanguageContext';

const Greeting = () => {
    const { t } = useLanguage();
    return (
        <div className={styles['hero-container']}>
            <span className={styles['overline']}>{t.about.overline}</span>
            <h1 className={styles['name']}>Dereck Melancon</h1>
            <h2 className={styles['subtitle']}>{t.about.subtitle}</h2>
            <p className={styles['tagline']}>
                {t.about.tagline}
            </p>
            <div className={styles['social-links']}>
                <a href="https://www.linkedin.com/in/dereck-melancon/" target="_blank" rel="noreferrer" className={styles['social-button']} title="LinkedIn">
                    <IconBrandLinkedin size={18} />
                    <span>LinkedIn</span>
                </a>
                <a href="https://github.com/dereckm" target="_blank" rel="noreferrer" className={styles['social-button']} title="GitHub">
                    <IconBrandGithub size={18} />
                    <span>GitHub</span>
                </a>
                <a href="mailto:dereck.melancon@gmail.com" className={styles['social-button']} title={t.contact.emailMe}>
                    <IconMail size={18} />
                    <span>{t.contact.emailMe}</span>
                </a>
            </div>
        </div>
    )
}

export default Greeting