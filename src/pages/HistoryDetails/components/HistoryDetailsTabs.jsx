import styles from "./HistoryDetailsTabs.module.css";

const tabs = [
  { id: "analysis", label: "Analysis" },
  { id: "original-resume", label: "Original resume" },
];

function HistoryDetailsTabs({ activeTab, onTabChange }) {
  return (
    <nav className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`${styles.tab} ${tab.id === activeTab ? styles.tabActive : ""}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

export default HistoryDetailsTabs;
