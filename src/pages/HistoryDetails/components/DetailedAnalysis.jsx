import Card from "./Card";

import styles from "./DetailedAnalysis.module.css";

function DetailedAnalysis({ analyses }) {
  return (
    <Card title="Detailed analysis">
      <p className={styles.paragraph}>
        {analyses}
      </p>
    </Card>
  );
}

export default DetailedAnalysis;
