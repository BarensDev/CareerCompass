import HistoryListItems from "./HistoryListItems.jsx";

import styles from "./HistoryList.module.css";

function HistoryList({
  analyses,
  onOrderChange,
  orderList,
  onDelete,
}) {

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Analysis type</th>
            <th>Tags</th>
            <th>Status</th>
            <th>
              <button
                onClick={() =>
                  onOrderChange(orderList === "asc" ? "desc" : "asc")
                }
                className={styles.sortButton}
              >
                Date {orderList === "asc" ? "↑" : "↓"}
              </button>
            </th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        {analyses.length > 0 ? (
          <HistoryListItems filteredAnalyses={analyses} onDelete={onDelete} />
        ) : (
          <tbody>
            <tr>
              <td colSpan="6" className={styles.noResults}>
                No analyses found.
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </div>
  );
}

export default HistoryList;
