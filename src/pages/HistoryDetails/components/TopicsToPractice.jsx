import Card from "./Card";
import styles from "./TopicsToPractice.module.css";

const priorityLabels = { high: "High", medium: "Med", low: "Low" };
const typeLabels = {
  experience: "Experience",
  technical: "Technical",
  behavioral: "Behavioral",
};

// The AI should send "high" | "medium" | "low", but may send
// "High", "medium-high", "Alta"... → map anything to one of the three.
function normalizePriority(value) {
  const text = String(value ?? "").toLowerCase();
  if (text.includes("high") || text.includes("alta")) return "high";
  if (text.includes("low") || text.includes("baixa")) return "low";
  return "medium"; // unknown or missing → neutral
}

// Same for the question type. Returns null when it can't be recognised.
function normalizeType(value) {
  const text = String(value ?? "").toLowerCase();
  if (text.startsWith("behav") || text.startsWith("comport")) return "behavioral";
  if (text.startsWith("tech") || text.startsWith("técn") || text.startsWith("tecn")) return "technical";
  if (text.startsWith("exp")) return "experience";
  return null;
}

function TopicsToPractice({ topics }) {
  const total = topics.reduce(
    (sum, t) => sum + (Array.isArray(t.questions) ? t.questions.length : 0),
    0,
  );

  return (
    <Card title="Topics to practice">
      <p className={styles.count}>
        {topics.length} topics · {total} questions
      </p>

      <div className={styles.topics}>
        {topics.map((topic, topicIndex) => {
          const priority = normalizePriority(topic.priority);
          const questions = Array.isArray(topic.questions) ? topic.questions : [];

          return (
            <details
              key={topic.id ?? topicIndex}
              className={styles.topic}
              open={priority === "high"}
            >
              <summary className={styles.topicHeader}>
                <span className={`${styles.priority} ${styles[priority]}`}>
                  {priorityLabels[priority]}
                </span>
                <span className={styles.topicName}>{topic.name}</span>
                <span className={styles.topicCount}>{questions.length} Qs</span>
              </summary>

              <p className={styles.why}>{topic.whyItMatters}</p>

              <ol className={styles.questions}>
                {questions.map((q, i) => {
                  const type = normalizeType(q.type);
                  // tips should be an array, but accept a single string too
                  const tips = Array.isArray(q.tips) ? q.tips : q.tips ? [q.tips] : [];

                  return (
                    <li key={q.id ?? i} className={styles.question}>
                      <div className={styles.questionMeta}>
                        <span className={styles.number}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {type && (
                          <span className={styles.type}>{typeLabels[type]}</span>
                        )}
                      </div>
                      <p className={styles.questionText}>{q.question}</p>
                      {tips.length > 0 && (
                        <details className={styles.tips}>
                          <summary>How to answer</summary>
                          <ul>
                            {tips.map((tip, tipIndex) => (
                              <li key={tipIndex}>{tip}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </li>
                  );
                })}
              </ol>
            </details>
          );
        })}
      </div>
    </Card>
  );
}

export default TopicsToPractice;
