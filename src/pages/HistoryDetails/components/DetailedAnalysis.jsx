import Card from "./Card";

import styles from "./DetailedAnalysis.module.css";

// Turns "**text**" into <strong>text</strong>; everything else stays as plain text.
function renderBold(text) {
  if (!text) return null;

  // The capture group ( ) keeps the bold parts in the result:
  // "a **b** c" → ["a ", "b", " c"]  → odd indexes are the bold parts
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
  );
}

function DetailedAnalysis({ analysis }) {
  return (
    <Card title="Detailed analysis">
      <p className={styles.paragraph}>{renderBold(analysis)}</p>
    </Card>
  );
}

export default DetailedAnalysis;
