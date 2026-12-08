import styles from "./ContactPage.module.css"
import { IconBrandLinkedin, IconMail } from "@tabler/icons-react"
import { useLanguage } from "../i18n/LanguageContext"

const ContactPage = () => {
    const { t } = useLanguage();
    return (
        <div className={styles['contact-container']}>
            <h1 id='contact'>{t.contact.heading}</h1>
            <div className={styles['contact-card']}>
                <p>{t.contact.description}</p>
                <div className={styles['contact-methods']}>
                    <a href="mailto:dereck.melancon@gmail.com" className={styles['contact-btn']}>
                        <IconMail size={20} />
                        <span>{t.contact.emailMe}</span>
                    </a>
                    <a href="https://www.linkedin.com/in/dereck-melancon/" target="_blank" rel="noreferrer" className={styles['contact-btn']}>
                        <IconBrandLinkedin size={20} />
                        <span>{t.contact.linkedin}</span>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ContactPage