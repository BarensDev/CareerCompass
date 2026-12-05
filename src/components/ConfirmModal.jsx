import { useEffect } from "react";
import styles from "./ConfirmModal.module.css";

/**
 * Confirmation dialog for destructive actions (same look as "Delete account").
 *
 * - Clicking the backdrop, "Cancel" or pressing Escape calls onCancel,
 *   except while `pending` is true (the action is running).
 * - `children` goes between the title and the buttons (extra text, inputs...).
 */
function ConfirmModal({
  title,
  children,
  error,
  pending = false,
  confirmLabel = "Delete",
  pendingLabel = "Deleting…",
  confirmDisabled = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && !pending) onCancel();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [pending, onCancel]);

  function handleCancel() {
    if (!pending) onCancel();
  }

  return (
    <div className={styles.backdrop} onClick={handleCancel}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-modal-title" className={styles.modalTitle}>
          {title}
        </h2>

        {children}

        {error && (
          <p className={styles.modalError} role="alert">
            {error}
          </p>
        )}

        <div className={styles.modalActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleCancel}
            disabled={pending}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.dangerButton}
            onClick={onConfirm}
            disabled={pending || confirmDisabled}
          >
            {pending ? pendingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
