import styles from './Summary.module.css'
import { useLanguage } from '../../i18n/LanguageContext'

const Summary = () => {
    const { t } = useLanguage();

    return (
        <div>
            <div className={styles['summary-content']}>
                <p>
                    {t.about.summaryPart1}
                    <a href='https://help.ubisoft.com' target='_blank' rel="noreferrer">help.ubisoft.com</a>
                    {t.about.summaryPart2}
                </p>
                <p>
                    {t.about.summaryPart3}
                </p>
            </div>
        </div>
    )
}

export default Summary