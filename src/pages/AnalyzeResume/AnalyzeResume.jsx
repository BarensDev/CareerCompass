import compass from "../../assets/svg/04-analyze/compass-small.svg";
import sparkle from "../../assets/svg/07-icons/white/sparkle.svg";
import arrowRight from "../../assets/svg/07-icons/white/arrow-right.svg";
import lockIcon from "../../assets/svg/07-icons/navy/lock.svg";
import styles from "./AnalyzeResume.module.css";
import AnalysisSelect from "./components/AnalysisSelect";
import { EXAMPLE_RESUME } from "../../storage/placeholders";
import {
  addAnalysis,
  updateResult,
  markAnalysisFailed,
} from "../../services/historyService";
import { validateAnalysis } from "../../utils/utils";
import { askDeepSeek } from "../../services/deepseekService";

import { useState } from "react";

const exampleResume = EXAMPLE_RESUME; // Placeholder resume text

function AnalyzeResume() {
  const [analysis, setAnalysis] = useState({
    title: "",
    description: "",
    resumeText: "",
    type: "strengths-weaknesses",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleAnalysisChange(e) {
    let { id, value } = e.id === "type" ? e : e.target;

    setAnalysis((prev) => ({
      ...prev,
      ...{ [id]: value },
    }));

    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    let result = null;
    const analysisErrors = validateAnalysis(analysis);
    setFieldErrors(analysisErrors);

    if (Object.keys(analysisErrors).length > 0) {
      return;
    }

    try {
      setError("");
      setLoading(true);
      const analysisId = await addAnalysis(analysis);
      if (analysisId) {
        result = await handleAnalyze();
      }else {
        await markAnalysisFailed(analysisId);
      }

      if (result && analysisId) {
        console.log("estou a fazer os updates.");
        await updateResult({ id: analysisId,  });
      } else {
        await markAnalysisFailed(analysisId);
      }
    } catch (err) {
      setError("Error adding analysis:" + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAnalyze() {
    let analysisData = null;
    if (loading) return;
    setLoading(true);
    setError("");
    const input = {
      resumeText: analysis.resumeText.trim(),
      analysisType: analysis.type,
    };
    try {
      analysisData = await askDeepSeek(input.resumeText, input.analysisType);
      console.log(analysisData);
    } catch (err) {
      setError(err.message);
    }
    return analysisData;
  }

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

      <form className={styles.form} onSubmit={handleSubmit}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1 / Choose analysis type</h2>
          <AnalysisSelect
            id="type"
            value={analysis.type}
            onChange={(value) => handleAnalysisChange({ id: "type", value })}
          />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            2 / Choose analysis title and description
          </h2>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="title" className={styles.label}>
                Analysis title
              </label>
              <input
                id="title"
                type="text"
                className={`${styles.input} ${fieldErrors?.title ? styles.inputError : ""}`}
                aria-invalid={Boolean(fieldErrors?.title)}
                aria-describedby={
                  fieldErrors?.title ? "title-error" : undefined
                }
                placeholder="e.g. Marketing resume review"
                maxLength={60}
                value={analysis.title}
                onChange={(e) => handleAnalysisChange(e)}
              />
              {fieldErrors?.title && (
                <span id="title-error" className={styles.fieldError}>
                  {fieldErrors?.title}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="description" className={styles.label}>
                Description <span className={styles.optional}>(optional)</span>
              </label>
              <input
                id="description"
                type="text"
                className={styles.input}
                placeholder="e.g. Review of current resume for marketing roles"
                maxLength={120}
                value={analysis.description}
                onChange={(e) => handleAnalysisChange(e)}
              />
              <p className={styles.hint}>
                Helps you find this analysis later in your history.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>3 / Paste your resume text</h2>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() =>
                setAnalysis((prev) => ({ ...prev, resumeText: exampleResume }))
              }
            >
              Use an example
            </button>
          </div>

          <textarea
            id="resumeText"
            className={`${styles.textarea} ${fieldErrors?.resumeText ? styles.inputError : ""}`}
            aria-invalid={Boolean(fieldErrors?.resumeText)}
            aria-describedby={
              fieldErrors?.resumeText ? "resumeText-error" : undefined
            }
            value={analysis.resumeText}
            onChange={(e) => handleAnalysisChange(e)}
            placeholder="Paste your resume here..."
            rows={9}
          />
          {fieldErrors?.resumeText && (
            <span id="resumeText-error" className={styles.fieldError}>
              {fieldErrors?.resumeText}
            </span>
          )}

          <div className={styles.counter}>
            <span>1,249 characters</span>
            <span>10,000 max</span>
          </div>
        </section>

        {loading ? (
          <button type="submit" className={styles.submit} disabled>
            <img src={sparkle} alt="" />
            Analyzing resume...
          </button>
        ) : (
          <button type="submit" className={styles.submit}>
            <img src={sparkle} alt="" />
            Analyze resume
            <img src={arrowRight} alt="" />
          </button>
        )}

        {error && (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        )}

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
