import Card from "./Card";

import keyInsightsIcon from "../../../assets/svg/06-history-details/key-insights-icon.svg";

import styles from "./KeyInsights.module.css";

function KeyInsights({ insights }) {
  return (
    <Card title='Key insights' imageIcon={keyInsightsIcon}>
      <div className={styles.insights}>
        {insights.map((insight) => (
          <div key={insight.title} className={styles.insight}>
            <h3 className={styles.insightTitle}>
              <img src={insight.icon} alt="" />
              {insight.title}
            </h3>
            <ul className={styles.insightList}>
              {insight.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default KeyInsights;
