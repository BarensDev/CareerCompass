import styles from "./ErrorMessage.module.css";

/**
 * Red error box for form-level and page-level errors.
 * Renders nothing when there is no message, so you can always render it:
 *   <ErrorMessage message={error} />
 *
 * - className: extra class from the page, used for spacing (margins).
 * - onRetry:   optional; shows a "Try again" button.
 */
function ErrorMessage({ message, className = "", onRetry }) {
  if (!message) return null;

  return (
    <div className={`${styles.error} ${className}`} role="alert">
      <p className={styles.text}>{message}</p>
      {onRetry && (
        <button type="button" className={styles.retry} onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
