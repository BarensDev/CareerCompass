import { useState, useEffect } from "react";
import { getAnalyses, deleteAnalysis } from "../../services/historyService";
import {
  addIconToAnalysis,
  searchInTitleDescriptionTags,
  orderAnalysesByDate,
} from "../../utils/utils";
import { TABS } from "../../storage/placeholders";

import sunOrbit from "../../assets/svg/05-history/history-progress-orbit.svg";

import styles from "./History.module.css";
import ErrorMessage from "../../components/ErrorMessage.jsx";

import HistoryList from "./components/HistoryList.jsx";
import HistoryToolbar from "./components/HistoryToolbar.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import modalStyles from "../../components/ConfirmModal.module.css";
import Loader from "../../components/Loader.jsx";

function History() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [analyses, setAnalyses] = useState([]); // Initialize with the static analyses array
  const [orderList, setOrderList] = useState("desc"); // Placeholder for noResults state

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function fetchAnalyses() {
      setLoading(true);
      setError(null);

      try {
        const analysesData = await getAnalyses();
        const analysesWithIcons = addIconToAnalysis(analysesData);
        setAnalyses(analysesWithIcons);
      } catch (err) {
        console.error("Error fetching analyses:", err);
        setError("We couldn't load your analyses. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    }
    fetchAnalyses();
  }, []);

  // ── Delete flow (same behaviour as "Delete account") ──
  const [analysisToDelete, setAnalysisToDelete] = useState(null); // null = modal closed
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  function openDeleteModal(analysis) {
    setDeleteError("");
    setAnalysisToDelete(analysis);
  }

  function closeDeleteModal() {
    if (deleting) return;
    setAnalysisToDelete(null);
  }

  async function handleDeleteAnalysis() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteAnalysis(analysisToDelete.id);
      setAnalyses((prev) => prev.filter((a) => a.id !== analysisToDelete.id));
      setAnalysisToDelete(null);
    } catch (err) {
      console.error("Error deleting analysis:", err);
      setDeleteError("Couldn't delete this analysis. Please try again.");
    } finally {
      setDeleting(false);
    }
  }

  function handleCount(tabId) {
    if (tabId === "all") {
      return analyses.length;
    }
    return analyses.reduce(
      (count, analysis) => (analysis.type === tabId ? count + 1 : count),
      0,
    );
  }

  const filteredAnalyses =
    activeTab === "all"
      ? orderAnalysesByDate(
          searchInTitleDescriptionTags(searchTerm, analyses),
          orderList,
        )
      : orderAnalysesByDate(
          searchInTitleDescriptionTags(
            searchTerm,
            analyses.filter((analysis) => analysis.type === activeTab),
          ),
          orderList,
        );

  return (
    <div className={styles.page}>
      <img src={sunOrbit} alt="" className={styles.decoration} />

      <header className={styles.header}>
        <p className={styles.eyebrow}>History</p>
        <h1 className={styles.title}>
          Your work,
          <br />
          seen <em>more clearly</em>.
        </h1>
        <p className={styles.description}>
          Return to your saved career analyses whenever you need them. Review,
          edit or delete previous results to keep your career insights
          organized.
        </p>
      </header>

      <nav className={styles.tabs}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={
              activeTab === tab.id
                ? `${styles.tab} ${styles.tabActive}`
                : styles.tab
            }
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} ({handleCount(tab.id)})
          </button>
        ))}
      </nav>

      <HistoryToolbar
        search={searchTerm}
        onSearch={setSearchTerm}
        noResults={filteredAnalyses.length === 0 && searchTerm.trim() !== ""}
      />
      {loading ? (
        <Loader size={120} />
      ) : error ? (
        <ErrorMessage message={error} className={styles.error} />
      ) : (
        <HistoryList
          analyses={filteredAnalyses}
          orderList={orderList}
          onOrderChange={setOrderList}
          onDelete={openDeleteModal}
        />
      )}

      {analysisToDelete && (
        <ConfirmModal
          title="Delete this analysis?"
          error={deleteError}
          pending={deleting}
          confirmLabel="Delete analysis"
          onConfirm={handleDeleteAnalysis}
          onCancel={closeDeleteModal}
        >
          <p className={modalStyles.modalText}>
            &ldquo;{analysisToDelete.title}&rdquo; and its original resume will
            be permanently deleted. This can&apos;t be undone.
          </p>
        </ConfirmModal>
      )}
    </div>
  );
}

export default History;
