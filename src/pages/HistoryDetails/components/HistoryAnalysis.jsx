import closeIcon from '../../../assets/svg/07-icons/navy/close-x.svg'
import plusIcon from '../../../assets/svg/07-icons/navy/plus.svg'
import DetailedAnalysis from './DetailedAnalysis'

import styles from './HistoryAnalysis.module.css'
import KeyInsights from './KeyInsights'
import TopicsToPractice from './TopicsToPractice'
import QuestionsToAsk from './QuestionsToAsk'



function HistoryAnalysis({insights, tags, analyses, topics, questionsToAsk}) {
    return (
        <>
              {/*Toda esta parte será condicional conforme o tipo de analyse
              
              
              <KeyInsights insights={insights} />
        
              <DetailedAnalysis analyses={analyses} />

              <TopicsToPractice topics={topics} />

              <QuestionsToAsk questions={questionsToAsk} />*/}
        
              <section className={styles.card}>
                <h2 className={styles.cardTitle}>Title and tags</h2>
        
                <div className={styles.editRow}>
                  <input
                    type="text"
                    defaultValue="Marketing resume review"
                    className={styles.input}
                    aria-label="Analysis title"
                  />
                  <button type="button" className={styles.saveButton}>
                    Save changes
                  </button>
                </div>
        
                <div className={styles.tags}>
                  {tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                      <button type="button" className={styles.removeTag} aria-label={`Remove ${tag}`}>
                        <img src={closeIcon} alt="" />
                      </button>
                    </span>
                  ))}
                  <button type="button" className={styles.addTag}>
                    <img src={plusIcon} alt="" />
                    Add tag
                  </button>
                </div>
              </section>
              </>
    )
}

export default HistoryAnalysis