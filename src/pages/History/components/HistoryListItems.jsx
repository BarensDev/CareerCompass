import { Link } from "react-router-dom";
import { formatDate } from "../../../utils/utils.js";
import styles from "./HistoryList.module.css";
import { STATUS_LIST_COLOR, TABS } from "../../../storage/placeholders.js";

function HistoryListItems({ filteredAnalyses, onDelete }) {
  return (
    <tbody>
      {filteredAnalyses.map((analysis) => {
        const { color, text } = STATUS_LIST_COLOR.find(
          (s) => s.id === analysis.status,
        ) ?? { color: "gray", text: "Unknown" };
        return (
          <tr key={analysis.id}>
            <td>
              <div className={styles.titleCell}>
                <img src={analysis.icon} alt="" className={styles.fileIcon} />
                <div>
                  <p className={styles.rowTitle}>{analysis.title}</p>
                  <p className={styles.rowDescription}>
                    {analysis.description}
                  </p>
                </div>
              </div>
            </td>
            <td className={styles.type}>
              {TABS.find((t) => t.id === analysis.type)?.label ?? analysis.type}
            </td>
            <td>
              <div className={styles.tags}>
                {analysis.tags.map((tag, index) => (
                  <span
                    key={`${analysis.id}-tag-${index}`}
                    className={`${styles.tag} ${styles.gray}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </td>
            <td>
              <span className={`${styles.tag} ${styles[color]}`}>{text}</span>
            </td>
            <td className={styles.date}>{formatDate(analysis.date)}</td>
            <td>
              <div className={styles.actions}>
                <Link to={`/history/${analysis.id}`} className={styles.view}>
                  View
                </Link>
                <button
                  type="button"
                  className={styles.viewDelete}
                  onClick={() => onDelete(analysis)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}

export default HistoryListItems;
