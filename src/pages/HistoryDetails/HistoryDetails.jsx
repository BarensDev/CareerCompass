import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  deleteAnalysis,
  getAnalysis,
  updateTags,
  updateTitle,
} from "../../services/historyService";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import modalStyles from "../../components/ConfirmModal.module.css";

import arrowLeft from "../../assets/svg/07-icons/blue/arrow-left.svg";
import styles from "./HistoryDetails.module.css";
import ErrorMessage from "../../components/ErrorMessage.jsx";
import Loader from "../../components/Loader.jsx";
import HistoryDetailsTabs from "./components/HistoryDetailsTabs";
import HistoryResume from "./components/HistoryResume";
import HistoryAnalysis from "./components/HistoryAnalysis";
import { formatDate } from "../../utils/utils";
import { TABS } from "../../storage/placeholders.js";

function HistoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("analysis");
  const [analysis, setAnalysis] = useState(null); // null = not loaded yet
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState("");

  // ── Delete flow (same behaviour as "Delete account") ──
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        setErrors("");
        setLoading(true);
        const data = await getAnalysis(id);
        setAnalysis(data);
      } catch (err) {
        console.error("Error fetching analysis:", err);
        setErrors("We couldn't load this analysis. It may have been deleted.");
      } finally {
        setLoading(false);
      }
    }

    fetchAnalysis();
  }, [id]);

  function openDeleteModal() {
    setDeleteError("");
    setShowDeleteModal(true);
  }

  function closeDeleteModal() {
    if (deleting) return;
    setShowDeleteModal(false);
  }

  async function handleDeleteAnalysis() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteAnalysis(id);
      navigate("/history", { replace: true });
    } catch (err) {
      console.error("Error deleting analysis:", err);
      setDeleteError("Couldn't delete this analysis. Please try again.");
      setDeleting(false);
    }
  }

  // These throw on failure, so TitleAndTags can show the error
  async function handleSaveTitle(title) {
    const saved = await updateTitle({ id, title });
    setAnalysis((prev) => ({ ...prev, title: saved })); // also updates the <h1>
  }

  async function handleAddTag(tag) {
    const saved = await updateTags({ id, tag });
    setAnalysis((prev) =>
      prev.tags.includes(saved)
        ? prev
        : { ...prev, tags: [...prev.tags, saved] },
    );
  }

  async function handleRemoveTag(tag) {
    await updateTags({ id, tag, remove: true });
    setAnalysis((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  }

  const typeLabel = TABS.find((t) => t.id === analysis?.type)?.label ?? "";

  return (
    <div className={styles.page}>
      <Link to="/history" className={styles.back}>
        <img src={arrowLeft} alt="" />
        Back to history
      </Link>

      {loading ? (
        <Loader size={120} label="Loading analysis…" />
      ) : errors ? (
        <ErrorMessage message={errors} className={styles.error} />
      ) : analysis && (
        <>
          <header className={styles.header}>
            <div>
              <h1 className={styles.title}>{analysis.title}</h1>
              <p className={styles.meta}>
                <span>{typeLabel}</span>
                <span className={styles.metaDot}>·</span>
                <span>{formatDate(analysis.createdAt, "long")}</span>
              </p>
            </div>

            <button
              type="button"
              className={styles.deleteButton}
              onClick={openDeleteModal}
            >
              <span className={styles.trashIcon} aria-hidden="true" />
              Delete
            </button>
          </header>

          <HistoryDetailsTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {activeTab === "original-resume" ? (
            <HistoryResume
              resume={analysis.resumeText}
              submittedAt={formatDate(analysis.createdAt, "long")}
            />
          ) : (
            <HistoryAnalysis
              analysis={analysis}
              onSaveTitle={handleSaveTitle}
              onAddTag={handleAddTag}
              onRemoveTag={handleRemoveTag}
            />
          )}
        </>
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Delete this analysis?"
          error={deleteError}
          pending={deleting}
          confirmLabel="Delete analysis"
          onConfirm={handleDeleteAnalysis}
          onCancel={closeDeleteModal}
        >
          <p className={modalStyles.modalText}>
            &ldquo;{analysis?.title}&rdquo; and its original resume will be
            permanently deleted. This can&apos;t be undone.
          </p>
        </ConfirmModal>
      )}
    </div>
  );
}

export default HistoryDetails;
