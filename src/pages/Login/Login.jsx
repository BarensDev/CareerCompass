import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginWithGoogle, loginUser, resetPassword } from "../../services/authService";
import { validateformData, getAuthErrorMessage } from "../../utils/utils";

import illustration from "../../assets/svg/03-login/login-illustration.svg";
import cornerDecoration from "../../assets/svg/03-login/login-corner-decoration.svg";
import googleIcon from "../../assets/svg/00-shared/google-g.svg";
import eyeIcon from "../../assets/svg/07-icons/navy/eye.svg";
import styles from "./Login.module.css";
import ErrorMessage from "../../components/ErrorMessage.jsx";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [info, setInfo] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value.trim(),
    }));
    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
    setError("");
    setInfo("");
  };

  async function handleGoogle() {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate("/analyze");
    } catch (err) {
      if (
        err.code !== "auth/popup-closed-by-user" &&
        err.code !== "auth/cancelled-popup-request"
      ) {
        setError(getAuthErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setInfo("");

    const formErrors = validateformData(formData);
    setFieldErrors(formErrors);
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    try {
      setError("");
      setLoading(true);
      await loginUser(formData);
      navigate("/analyze");
    } catch (err) {
      const errorMessage = getAuthErrorMessage(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setInfo("");

    const email = formData.email.trim();
    if (!email) {
      setFieldErrors({
        email: "Enter your email first, then click Forgot password.",
      });
      return;
    }

    try {
      await resetPassword(email);
      setInfo(
        "If an account exists for this email, you'll receive a reset link shortly. Check your spam folder too.",
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  }

  return (
    <div className={styles.page}>
      <img src={cornerDecoration} alt="" className={styles.corner} />

      <section className={styles.intro}>
        <div className={styles.step}>
          <span className={styles.stepNumber}>01</span>
          <span className={styles.stepLine} />
        </div>

        <h1 className={styles.title}>Continue your journey.</h1>

        <p className={styles.description}>
          Log in to access your saved analyses and keep making progress.
        </p>

        <div className={styles.visual}>
          <img src={illustration} alt="" className={styles.illustration} />
          <p className={styles.note}>Same goals. A clearer path forward.</p>
        </div>
      </section>

      <section className={styles.cardWrapper}>
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
          <h2 className={styles.cardTitle}>Log in to your account</h2>
          <p className={styles.cardSubtitle}>Continue where you left off.</p>

          <label className={styles.field}>
            <span className={styles.label}>Email address</span>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={styles.input}
              value={formData.email}
              onChange={handleChange}
              required
            />
            {fieldErrors?.email && (
              <span id="email-error" className={styles.fieldError}>
                {fieldErrors?.email}
              </span>
            )}
          </label>

          <label className={`${styles.field} ${styles.passwordField}`}>
            <span className={styles.label}>Password</span>
            <span className={styles.inputWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={styles.input}
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className={styles.eyeButton}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <img src={eyeIcon} alt="" />
              </button>
            </span>
            {fieldErrors?.password && (
              <span id="password-error" className={styles.fieldError}>
                {fieldErrors?.password}
              </span>
            )}
          </label>

          <button
            type="button"
            className={styles.forgot}
            onClick={handleForgotPassword}
            disabled={loading}
          >
            {loading ? "Sending reset link…" : "Forgot password?"}
          </button>

          {info && (
            <p className={styles.formInfo} role="status">
              {info}
            </p>
          )}

          <ErrorMessage message={error} className={styles.formError} />

          <button
            type="submit"
            className={styles.primaryButton}
            disabled={loading}
          >
            {loading ? "Logging in…" : "Log in"}
          </button>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogle}
          >
            <img src={googleIcon} alt="" />
            Continue with Google
          </button>

          <p className={styles.switch}>
            New to CareerCompass? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </section>
    </div>
  );
}

export default Login;
