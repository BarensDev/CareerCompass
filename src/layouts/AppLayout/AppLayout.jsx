import { Link, NavLink, Outlet } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import {
  logoutUser,
  isGoogleUser,
  deleteAccount,
  subscribeToUserData,
} from "../../services/authService";
import { getAuthErrorMessage } from "../../utils/utils";
import logo from "../../assets/svg/00-shared/logo-full.svg";
import orbitDecoration from "../../assets/svg/00-shared/sidebar-orbit-decoration.svg";
import divider from "../../assets/svg/00-shared/sidebar-divider.svg";
import homeNavy from "../../assets/svg/07-icons/navy/home.svg";
import homeBlue from "../../assets/svg/07-icons/blue/home.svg";
import documentNavy from "../../assets/svg/07-icons/navy/document.svg";
import documentBlue from "../../assets/svg/07-icons/blue/document.svg";
import historyNavy from "../../assets/svg/07-icons/navy/history-clock.svg";
import historyBlue from "../../assets/svg/07-icons/blue/history-clock.svg";
import chevronDown from "../../assets/svg/07-icons/navy/chevron-down.svg";
import trashIcon from "../../assets/svg/07-icons/navy/trash.svg";
import logoutIcon from "../../assets/svg/07-icons/navy/logout.svg";
import styles from "./AppLayout.module.css";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  { to: "/", label: "Home", icon: homeNavy, activeIcon: homeBlue, end: true },
  {
    to: "/analyze",
    label: "Analyze Resume",
    icon: documentNavy,
    activeIcon: documentBlue,
  },
  {
    to: "/history",
    label: "History",
    icon: historyNavy,
    activeIcon: historyBlue,
  },
];

const navLinkClass = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

function AppLayout() {
  const { user } = useAuth();
  const [userData, setUserData] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [password, setPassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  let googleUser = false;
  if (user) {
    googleUser = isGoogleUser(user);
  }

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToUserData(user.uid, setUserData, (err) =>
      console.error("Error loading profile:", err),
    );
    return unsubscribe;
  }, [user]);

  // Close the menu when clicking outside or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  async function handleLogout() {
    setMenuOpen(false);

    try {
      await logoutUser();
    } catch (err) {
      console.error("Error logging out:", err);
    }
  }

  function openDeleteModal() {
    setMenuOpen(false);
    setPassword("");
    setDeleteError("");
    setShowDeleteModal(true);
  }

  function closeDeleteModal() {
    if (deleting) return;
    setShowDeleteModal(false);
  }

  async function handleDeleteAccount() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteAccount(password);
      // user is signed out → ProtectedRoute redirects to /login
    } catch (err) {
      if (err.code === "auth/popup-closed-by-user") {
        // user cancelled: no message
      } else if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password"
      ) {
        setDeleteError("Incorrect password. Please try again.");
      } else if (err.code === "auth/user-mismatch") {
        setDeleteError(
          "Please choose the same Google account you're logged in with.",
        );
      } else {
        setDeleteError(getAuthErrorMessage(err));
      }
      setDeleting(false);
    }
  }

  const fullName = userData
    ? `${userData.firstName} ${userData.lastName}`
    : (user?.email ?? "");
  const initials = userData
    ? `${userData.firstName?.charAt(0) ?? ""}${userData.lastName?.charAt(0) ?? ""}`
    : (user?.email?.charAt(0).toUpperCase() ?? "");

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="CareerCompass" />
        </Link>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive ? item.activeIcon : item.icon}
                    alt=""
                    className={styles.navIcon}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className={styles.decoration}>
          <img src={orbitDecoration} alt="" className={styles.orbit} />
          <img src={divider} alt="" className={styles.divider} />
          <p className={styles.tagline}>
            A clearer direction for what&apos;s next.
          </p>
        </div>

        <div className={styles.user} ref={menuRef}>
          <span className={styles.avatar}>{initials}</span>
          <div className={styles.userInfo}>
            <button
              type="button"
              className={styles.userName}
              onClick={() => setMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls="user-menu"
            >
              {fullName}
              <img
                src={chevronDown}
                alt=""
                className={`${styles.chevron} ${menuOpen ? styles.chevronOpen : ""}`}
              />
            </button>
          </div>
          {menuOpen && (
            <div id="user-menu" role="menu" className={styles.menu}>
              <button
                type="button"
                role="menuitem"
                className={styles.menuItem}
                onClick={handleLogout}
              >
                <img src={logoutIcon} alt="" />
                Log out
              </button>
              <button
                type="button"
                role="menuitem"
                className={`${styles.menuItem} ${styles.menuItemDanger}`}
                onClick={openDeleteModal}
              >
                <img src={trashIcon} alt="" />
                Delete account
              </button>
            </div>
          )}
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      {showDeleteModal && (
        <div className={styles.backdrop} onClick={closeDeleteModal}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-title" className={styles.modalTitle}>
              Delete your account?
            </h2>
            <p className={styles.modalText}>
              This permanently deletes your account and your saved analyses.
              This can&apos;t be undone.
            </p>

            {googleUser ? (
              <p className={styles.modalText}>
                You&apos;ll be asked to confirm with Google.
              </p>
            ) : (
              <label className={styles.modalField}>
                <span>Confirm your password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  autoFocus
                />
              </label>
            )}

            {deleteError && (
              <p className={styles.modalError} role="alert">
                {deleteError}
              </p>
            )}

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.dangerButton}
                onClick={handleDeleteAccount}
                disabled={deleting || (!googleUser && !password)}
              >
                {deleting ? "Deleting…" : "Delete account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppLayout;
