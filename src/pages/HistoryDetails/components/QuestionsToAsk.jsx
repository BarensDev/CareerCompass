import Card from "./Card";
import styles from "./QuestionsToAsk.module.css";

function QuestionsToAsk({ questions }) {
  if (!questions?.length) return null;

  return (
    <Card title="Questions to ask the interviewer">
      <p className={styles.intro}>
        Finish strong. Asking good questions shows you are thinking beyond the
        job description.
      </p>

      <ol className={styles.list}>
        {questions.map((item, i) => (
          <li key={item.id} className={styles.item}>
            <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
            <div className={styles.body}>
              <p className={styles.question}>“{item.question}”</p>
              <p className={styles.why}>{item.why}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export default QuestionsToAsk;
