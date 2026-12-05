import { Link } from "react-router-dom";
import searchIcon from "../../../assets/svg/07-icons/navy/search.svg";
import plusIcon from "../../../assets/svg/07-icons/white/plus.svg";
import styles from "./HistoryToolbar.module.css";

function HistoryToolbar({ onSearch, search, noResults }) {
  function handleSearchChange(event) {
    onSearch(event.target.value);
  }

  return (
    <div className={styles.toolbar}>
      <label className={`${styles.search} ${noResults ? styles.noResults : ""}`}>
        <img src={searchIcon} alt="" />
        <input
          type="search"
          placeholder="Search your analyses..."
          onChange={handleSearchChange}
          value={search}
        />
      </label>

      <Link to="/analyze" className={styles.newButton}>
        <img src={plusIcon} alt="" />
        New analysis
      </Link>
    </div>
  );
}

export default HistoryToolbar;
