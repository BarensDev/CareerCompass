import { useState } from "react";

import Card from "./Card";
import closeIcon from "../../../assets/svg/07-icons/navy/close-x.svg";
import plusIcon from "../../../assets/svg/07-icons/navy/plus.svg";
import {
  MAX_TITLE_LENGTH,
  MAX_TAGS,
  MAX_TAG_LENGTH,
} from "../../../services/historyService";

import styles from "./TitleAndTags.module.css";

/**
 * "Title and tags" card.
 * The parent saves to Firestore through the async callbacks:
 *   onSaveTitle(title), onAddTag(tag), onRemoveTag(tag)
 * Each one must throw if saving fails, so this card can show the error.
 */
function TitleAndTags({ title, tags = [], onSaveTitle, onAddTag, onRemoveTag }) {
  // ── Title ──
  const [titleInput, setTitleInput] = useState(title ?? "");
  const [savingTitle, setSavingTitle] = useState(false);
  const [titleError, setTitleError] = useState("");
  const [titleSaved, setTitleSaved] = useState(false);

  // ── Tags ──
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [savingTag, setSavingTag] = useState(false);
  const [tagError, setTagError] = useState("");

  const trimmedTitle = titleInput.trim();
  const titleChanged = trimmedTitle !== (title ?? "");
  const canAddMoreTags = tags.length < MAX_TAGS;

  async function handleSaveTitle(e) {
    e.preventDefault();
    if (!trimmedTitle) {
      setTitleError("Title can't be empty.");
      return;
    }
    if (!titleChanged) return;

    setSavingTitle(true);
    setTitleError("");
    setTitleSaved(false);
    try {
      await onSaveTitle(trimmedTitle);
      setTitleInput(trimmedTitle);
      setTitleSaved(true);
    } catch (err) {
      console.error("Error saving title:", err);
      setTitleError("Couldn't save the title. Please try again.");
    } finally {
      setSavingTitle(false);
    }
  }

  async function handleAddTag(e) {
    e.preventDefault(); // it's a form: stop the page reload
    const tag = newTag.trim().toLowerCase(); // tags are stored in lowercase
    if (!tag) return;

    if (tags.includes(tag)) {
      setTagError("This tag already exists.");
      return;
    }

    setSavingTag(true);
    setTagError("");
    try {
      await onAddTag(tag);
      setNewTag("");
      setIsAddingTag(false);
    } catch (err) {
      console.error("Error adding tag:", err);
      setTagError("Couldn't add the tag. Please try again.");
    } finally {
      setSavingTag(false);
    }
  }

  async function handleRemoveTag(tag) {
    setTagError("");
    try {
      await onRemoveTag(tag);
    } catch (err) {
      console.error("Error removing tag:", err);
      setTagError("Couldn't remove the tag. Please try again.");
    }
  }

  function cancelAddTag() {
    setNewTag("");
    setTagError("");
    setIsAddingTag(false);
  }

  return (
    <Card title="Title and tags">
      {/* Title */}
      <form className={styles.editRow} onSubmit={handleSaveTitle}>
        <input
          type="text"
          className={`${styles.input} ${titleError ? styles.inputError : ""}`}
          aria-label="Analysis title"
          aria-invalid={Boolean(titleError)}
          value={titleInput}
          onChange={(e) => {
            setTitleInput(e.target.value);
            setTitleError("");
            setTitleSaved(false);
          }}
          maxLength={MAX_TITLE_LENGTH}
          disabled={savingTitle}
        />
        <button
          type="submit"
          className={styles.saveButton}
          disabled={savingTitle || !titleChanged || !trimmedTitle}
        >
          {savingTitle ? "Saving…" : "Save changes"}
        </button>
      </form>
      {titleError && <p className={styles.error}>{titleError}</p>}
      {titleSaved && <p className={styles.success}>Title saved.</p>}

      {/* Tags */}
      <div className={styles.tags}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
            <button
              type="button"
              className={styles.removeTag}
              aria-label={`Remove ${tag}`}
              onClick={() => handleRemoveTag(tag)}
            >
              <img src={closeIcon} alt="" />
            </button>
          </span>
        ))}

        {isAddingTag ? (
          <form className={styles.addTagForm} onSubmit={handleAddTag}>
            <input
              type="text"
              value={newTag}
              onChange={(e) => {
                setNewTag(e.target.value);
                setTagError("");
              }}
              onKeyDown={(e) => e.key === "Escape" && cancelAddTag()}
              placeholder="New tag"
              aria-label="New tag"
              maxLength={MAX_TAG_LENGTH}
              autoFocus
              disabled={savingTag}
            />
            <button
              type="submit"
              className={styles.addTagSubmit}
              disabled={savingTag || !newTag.trim()}
            >
              {savingTag ? "Adding…" : "Add"}
            </button>
            <button
              type="button"
              className={styles.addTag}
              onClick={cancelAddTag}
              disabled={savingTag}
            >
              Cancel
            </button>
          </form>
        ) : canAddMoreTags ? (
          <button
            type="button"
            className={styles.addTag}
            onClick={() => setIsAddingTag(true)}
          >
            <img src={plusIcon} alt="" />
            Add tag
          </button>
        ) : (
          <span className={styles.hint}>Maximum of {MAX_TAGS} tags.</span>
        )}
      </div>
      {tagError && <p className={styles.error}>{tagError}</p>}
    </Card>
  );
}

export default TitleAndTags;
