import compassBase from "../assets/svg/04-analyze/compass-base.svg";
import compassNeedle from "../assets/svg/04-analyze/compass-needle.svg";

import styles from "./Loader.module.css";

/**
 * Loading indicator: an animated compass.
 * - Default: centered inside its parent (e.g. a card or a section).
 * - fullPage: centered on the whole screen (used while checking the session).
 * - label: text read by screen readers (the compass itself is decorative).
 */
function Loader({
  size = 120,
  spinning = true,
  fullPage = false,
  label = "Loading…",
}) {
  return (
    <div
      className={`${styles["cc-center"]} ${fullPage ? styles["is-full-page"] : ""}`}
      role="status"
      aria-label={label}
    >
      <div
        className={`${styles["cc-compass"]} ${spinning ? styles["is-spinning"] : ""}`}
        style={{ "--cc-size": `${size}px` }}
        aria-hidden="true"
      >
        <img
          src={compassBase}
          alt=""
          className={styles["cc-compass__base"]}
          draggable="false"
        />
        <img
          src={compassNeedle}
          alt=""
          className={styles["cc-compass__needle"]}
          draggable="false"
        />
      </div>
    </div>
  );
}

export default Loader;
