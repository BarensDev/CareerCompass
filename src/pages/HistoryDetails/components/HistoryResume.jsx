import { useState } from "react";

import Card from "./Card";

import styles from "./HistoryResume.module.css";

function HistoryResume({ resume, submittedAt }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(resume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); fail silently
    }
  }

  return (
    <Card>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Original resume</h2>
          <p className={styles.meta}>
            <span>Submitted {submittedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{resume.length.toLocaleString("en-US")} characters</span>
          </p>
        </div>

        <button type="button" className={styles.copyButton} onClick={handleCopy}>
          {copied ? "Copied!" : "Copy text"}
        </button>
      </div>

      <pre className={styles.resume}>{resume}</pre>

      <p className={styles.note}>
        This is the text you submitted for this analysis. To analyze a new
        version, start a new analysis.
      </p>
    </Card>
  );
}

export default HistoryResume;
