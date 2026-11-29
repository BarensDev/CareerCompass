import { Link } from "react-router-dom";
import {formatDate} from "../utils/utils.js"
import styles from "./HistoryList.module.css";

function HistoryListItems({ filteredAnalyses }) {
  return (
    <tbody>
      {filteredAnalyses.map((analysis) => (
        <tr key={analysis.id}>
          <td>
            <div className={styles.titleCell}>
              <img src={analysis.icon} alt="" className={styles.fileIcon} />
              <div>
                <p className={styles.rowTitle}>{analysis.title}</p>
                <p className={styles.rowDescription}>{analysis.description}</p>
              </div>
            </div>
          </td>
          <td className={styles.type}>{analysis.type}</td>
          <td>
            <div className={styles.tags}>
              {analysis.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`${styles.tag} ${styles[tag.color]}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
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
                onClick={() => {
                  // Implement delete functionality here
                  console.log(`Delete analysis with ID: ${analysis.id}`);
                }}
              >Delete
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  );
}

export default HistoryListItems;
