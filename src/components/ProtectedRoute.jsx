import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import compassBase from "../assets/svg/04-analyze/compass-base.svg";
import compassNeedle from "../assets/svg/04-analyze/compass-needle.svg";

import styles from "./ProtectedRoute.module.css";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return <AnimatedCompass size={240} spinning />;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export function AnimatedCompass({ size = 120, spinning = false }) {
  return (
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
  );
}

export default ProtectedRoute;
