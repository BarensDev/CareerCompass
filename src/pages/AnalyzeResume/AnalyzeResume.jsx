import compass from "../../assets/svg/04-analyze/compass-small.svg";
import sparkle from "../../assets/svg/07-icons/white/sparkle.svg";
import arrowRight from "../../assets/svg/07-icons/white/arrow-right.svg";
import lockIcon from "../../assets/svg/07-icons/navy/lock.svg";
import styles from "./AnalyzeResume.module.css";
import AnalysisSelect from "../../components/AnalysisSelect";

import { useState } from "react";

const exampleResume = `Jordan Davis
Marketing Professional

PROFESSIONAL SUMMARY
Marketing professional with 5+ years of experience in digital campaigns, content creation and performance analysis...`;

function AnalyzeResume() {
  const [analysisType, setAnalysisType] = useState({
    id: "strengths-weaknesses",
  });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <p className={styles.eyebrow}>Analyze resume</p>
          <h1 className={styles.title}>
            Read your resume differently<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.description}>
            Get a clear, structured analysis of your experience, with practical
            guidance to help you prepare for what&apos;s next.
          </p>
        </div>
        <img src={compass} alt="" className={styles.compass} />
      </header>

      <form className={styles.form}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1 / Choose analysis type</h2>
          <AnalysisSelect value={analysisType} onChange={setAnalysisType} />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            2 / Choose analysis title and description
          </h2>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="analysisTitle" className={styles.label}>
                Analysis title
              </label>
              <input
                id="analysisTitle"
                type="text"
                className={styles.input}
                placeholder="e.g. Marketing resume review"
                maxLength={60}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="analysisDescription" className={styles.label}>
                Description <span className={styles.optional}>(optional)</span>
              </label>
              <input
                id="analysisDescription"
                type="text"
                className={styles.input}
                placeholder="e.g. Review of current resume for marketing roles"
                maxLength={120}
              />
              <p className={styles.hint}>Helps you find this analysis later in your history.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>3 / Paste your resume text</h2>
            <button type="button" className={styles.linkButton}>
              Use an example
            </button>
          </div>

          <textarea
            className={styles.textarea}
            defaultValue={exampleResume}
            placeholder="Paste your resume here..."
            rows={9}
          />

          <div className={styles.counter}>
            <span>1,249 characters</span>
            <span>10,000 max</span>
          </div>
        </section>

        <button type="submit" className={styles.submit}>
          <img src={sparkle} alt="" />
          Analyze resume
          <img src={arrowRight} alt="" />
        </button>

        <p className={styles.privacy}>
          <img src={lockIcon} alt="" />
          Your resume content is used only to generate your analysis and is not
          shared with third parties.
        </p>
      </form>
    </div>
  );
}

export default AnalyzeResume;
