import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginWithGoogle, registerUser } from "../../services/authService";
import { validateformData, getAuthErrorMessage } from "../../utils/utils";

import illustration from "../../assets/svg/02-register/register-illustration.svg";
import googleIcon from "../../assets/svg/00-shared/google-g.svg";
import eyeIcon from "../../assets/svg/07-icons/navy/eye.svg";
import styles from "./Register.module.css";
import ErrorMessage from "../../components/ErrorMessage.jsx";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    const isPassword = id === "password" || id === "passwordConfirm";
    setFormData((prev) => ({
      ...prev,
      [id]: isPassword ? value : value.trim(),
    }));

    setFieldErrors((prev) => ({ ...prev, [id]: undefined }));
    setError("");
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

    const formErrors = validateformData(formData, {
      requiredNames: true,
      requiredConfirm: true,
    });
    setFieldErrors(formErrors);
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    try {
      setError("");
      setLoading(true);
      await registerUser(formData);
      navigate("/analyze");
    } catch (err) {
      const errorMessage = getAuthErrorMessage(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.step}>
          <span className={styles.stepNumber}>01</span>
          <span className={styles.stepLine} />
        </div>

        <h1 className={styles.title}>Start building a clearer future.</h1>

        <p className={styles.description}>
          Create an account to analyze your resume, save your results and return
          whenever you need to.
        </p>

        <div className={styles.visual}>
          <img src={illustration} alt="" className={styles.illustration} />
          <p className={styles.note}>Your career journey in focus.</p>
        </div>
      </section>

      <section className={styles.cardWrapper}>
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
          <h2 className={styles.cardTitle}>Create your account</h2>
          <p className={styles.cardSubtitle}>
            Start building a clearer picture of your career.
          </p>

          <label className={styles.field} htmlFor="firstName">
            <span className={styles.label}>First Name</span>
            <input
              id="firstName"
              type="text"
              placeholder="Jordan"
              className={styles.input}
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            {fieldErrors?.firstName && (
              <span id="firstName-error" className={styles.fieldError}>
                {fieldErrors?.firstName}
              </span>
            )}
          </label>

          <label className={styles.field} htmlFor="lastName">
            <span className={styles.label}>Last Name</span>
            <input
              id="lastName"
              type="text"
              placeholder="Davis"
              className={styles.input}
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            {fieldErrors?.lastName && (
              <span id="lastName-error" className={styles.fieldError}>
                {fieldErrors?.lastName}
              </span>
            )}
          </label>

          <label className={styles.field} htmlFor="email">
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

          <label className={styles.field} htmlFor="password">
            <span className={styles.label}>Password</span>
            <span className={styles.inputWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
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
          <label className={styles.field} htmlFor="passwordConfirm">
            <span className={styles.label}>Confirm Password</span>
            <span className={styles.inputWrapper}>
              <input
                id="passwordConfirm"
                type={showPasswordConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                className={styles.input}
                value={formData.passwordConfirm}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className={styles.eyeButton}
                aria-label={
                  showPasswordConfirm ? "Hide password" : "Show password"
                }
                onClick={() => setShowPasswordConfirm((prev) => !prev)}
              >
                <img src={eyeIcon} alt="" />
              </button>
            </span>
            {fieldErrors?.passwordConfirm && (
              <span id="passwordConfirm-error" className={styles.fieldError}>
                {fieldErrors?.passwordConfirm}
              </span>
            )}
          </label>

          <ErrorMessage message={error} className={styles.formError} />

          <button
            type="submit"
            className={styles.primaryButton}
            disabled={loading}
          >
            {loading ? "Creating account…" : "Create account"}
          </button>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogle}
            disabled={loading}
          >
            <img src={googleIcon} alt="" />
            Continue with Google
          </button>

          <p className={styles.switch}>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </section>
    </div>
  );
}

export default Register;
