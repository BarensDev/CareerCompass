import Card from "./Card";
import styles from "./TopicsToPractice.module.css";

const typeLabels = { experience: "Experience", technical: "Technical", behavioral: "Behavioral" };
const priorityLabels = { high: "High", medium: "Med", low: "Low" };

function TopicsToPractice({ topics }) {
  const total = topics.reduce((sum, t) => sum + t.questions.length, 0);

  return (
    <Card title="Topics to practice">
      <p className={styles.count}>{topics.length} topics · {total} questions</p>

      <div className={styles.topics}>
        {topics.map((topic) => (
          <details key={topic.id} className={styles.topic} open={topic.priority === "high"}>
            <summary className={styles.topicHeader}>
              <span className={`${styles.priority} ${styles[topic.priority]}`}>
                {priorityLabels[topic.priority]}
              </span>
              <span className={styles.topicName}>{topic.name}</span>
              <span className={styles.topicCount}>{topic.questions.length} Qs</span>
            </summary>

            <p className={styles.why}>{topic.whyItMatters}</p>

            <ol className={styles.questions}>
              {topic.questions.map((q, i) => (
                <li key={q.id} className={styles.question}>
                  <div className={styles.questionMeta}>
                    <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.type}>{typeLabels[q.type]}</span>
                  </div>
                  <p className={styles.questionText}>{q.question}</p>
                  <details className={styles.tips}>
                    <summary>How to answer</summary>
                    <ul>
                      {q.tips.map((tip) => <li key={tip}>{tip}</li>)}
                    </ul>
                  </details>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
    </Card>
  );
}

export default TopicsToPractice;