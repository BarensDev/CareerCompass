import { useState } from "react";
import {
  searchInTitleAndDescription,
  orderAnalysesByDate,
} from "../utils/utils.js";

import HistoryListItems from "./HistoryListItems.jsx";
import HistoryToolbar from "./HistoryToolbar.jsx";

import styles from "./HistoryList.module.css";

function HistoryList({ analyses, activeTab }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [orderList, setOrderList] = useState("desc"); // Placeholder for noResults state

  const filteredAnalyses =
    activeTab === "all"
      ? orderAnalysesByDate(
          searchInTitleAndDescription(searchTerm, analyses),
          orderList,
        )
      : orderAnalysesByDate(
          searchInTitleAndDescription(
            searchTerm,
            analyses.filter((analysis) => analysis.idType === activeTab),
          ),
          orderList,
        );

  return (
    <>
      <HistoryToolbar
        search={searchTerm}
        onSearch={setSearchTerm}
        noResults={filteredAnalyses.length === 0}
      />
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Analysis type</th>
              <th>Tags</th>
              <th>
                <button
                  onClick={() =>
                    setOrderList(orderList === "asc" ? "desc" : "asc")
                  }
                  className={styles.sortButton}
                >
                  Date {orderList === "asc" ? "↑" : "↓"}
                </button>
              </th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          {filteredAnalyses.length > 0 ? (
            <HistoryListItems filteredAnalyses={filteredAnalyses} />
          ) : (
            <tbody>
              <tr>
                <td colSpan="5" className={styles.noResults}>
                  No analyses found.
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
    </>
  );
}

export default HistoryList;
