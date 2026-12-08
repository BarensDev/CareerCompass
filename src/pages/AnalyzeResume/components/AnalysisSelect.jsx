import { useState, useRef, useEffect } from "react";
import strengthsIcon from "../../../assets/svg/04-analyze/strengths-weaknesses-navy.svg";
import resumeReviewIcon from "../../../assets/svg/04-analyze/resume-review-navy.svg";
import interviewPrepIcon from "../../../assets/svg/04-analyze/interview-preparation-navy.svg";
import chevronDown from "../../../assets/svg/07-icons/navy/chevron-down.svg";

import styles from "./AnalysisSelect.module.css";

const options = [
  {
    id: "strengths-weaknesses",
    title: "Resume strengths and weaknesses",
    description: "Identify key strengths, potential gaps and areas to improve.",
    img: strengthsIcon,
  },
  {
    id: "resume-review",
    title: "Resume review",
    description:
      "Evaluate clarity, structure, and impact. Return suggestions for concrete improvements.",
    img: resumeReviewIcon,
  },
  {
    id: "interview-preparation",
    title: "Interview preparation",
    description:
      "Suggest questions and points to prepare based on experience described in the curriculum.",
    img: interviewPrepIcon,
  },
];

function AnalysisSelect({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((item) => item.id === value) ?? options[0];
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      if (!wrapperRef.current.contains(e.target)) setIsOpen(false);
    };
    const handleKey = (e) => e.key === "Escape" && setIsOpen(false);

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  return (
    <div className={styles.selectWrapper} ref={wrapperRef}>
      <button
        className={styles.selectButton}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <AnalysisSelectOption option={selected} />
        <img
          src={chevronDown}
          alt=""
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
        />
      </button>

      {isOpen && (
        <div className={styles.selectMenu}>
          {options.map((option) => (
            <button
              key={option.id}
              className={styles.option}
              type="button"
              onClick={() => {
                onChange(option.id);

                setIsOpen(false);
              }}
            >
              <AnalysisSelectOption option={option} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AnalysisSelectOption({ option }) {
  return (
    <>
      <img src={option.img} alt="" className={styles.selectIcon} />
      <span className={styles.selectText}>
        <span className={styles.selectTitle}>{option.title}</span>
        <span className={styles.selectDescription}>{option.description}</span>
      </span>
    </>
  );
}

export default AnalysisSelect;
