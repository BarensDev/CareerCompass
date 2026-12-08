import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  writeBatch,
  orderBy,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { auth, db } from "./firestore.js";

function requireUser() {
  const user = auth.currentUser;
  if (!user) throw new Error("Please log in to continue.");
  return user;
}

function cleanTitle(title) {
  const cleaned = title.trim();
  if (!cleaned) throw new Error("Please enter a title.");
  return cleaned;
}

function cleanResume(resumeText) {
  const cleaned = resumeText.trim();
  if (!cleaned) throw new Error("Please paste your resume text.");
  return cleaned;
}

export async function addAnalysis({ type, title, description, resumeText }) {
  const { uid } = requireUser();
  const ref = doc(collection(db, "users", uid, "analyses")); // generates the id
  const batch = writeBatch(db);

  batch.set(ref, {
    uid,
    type,
    title: cleanTitle(title),
    description: description.trim(),
    status: "pending",
    tags: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(ref, "content", "main"), {
    resumeText: cleanResume(resumeText),
    result: null,
  });

  await batch.commit();
  return ref.id;
}

export async function updateResult({ id, result }) {
  const { uid } = requireUser();
  const ref = doc(db, "users", uid, "analyses", id);
  const batch = writeBatch(db);

  batch.update(ref, {
    status: "done",
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(ref, "content", "main"), {
    result: result,
  });

  await batch.commit();
}

export const MAX_TITLE_LENGTH = 60;
export const MAX_TAGS = 10;
export const MAX_TAG_LENGTH = 20;

export async function updateTitle({ id, title }) {
  const { uid } = requireUser();
    const ref = doc(db, "users", uid, "analyses", id);
  const cleaned = title.trim();

  if (!cleaned) throw new Error("Title can't be empty.");
  if (cleaned.length > MAX_TITLE_LENGTH) {
    throw new Error(`Title must be at most ${MAX_TITLE_LENGTH} characters.`);
  }

  await updateDoc(ref, {
    title: cleaned,
    updatedAt: serverTimestamp(),
  });

  return cleaned;
}

export async function updateTags({ id, tag, remove = false }) {
  const { uid } = requireUser();
  const ref = doc(db, "users", uid, "analyses", id);


  if (remove) {
    // Remove the tag exactly as it is stored
    await updateDoc(ref, {
      tags: arrayRemove(tag),
      updatedAt: serverTimestamp(),
    });
    return tag;
  }

  const cleaned = tag.trim().toLowerCase();
  if (!cleaned) throw new Error("Tag can't be empty.");
  if (cleaned.length > MAX_TAG_LENGTH) {
    throw new Error(`Tag must be at most ${MAX_TAG_LENGTH} characters.`);
  }

  await updateDoc(ref, {
    tags: arrayUnion(cleaned),
    updatedAt: serverTimestamp(),
  });

  return cleaned;
}

export async function markAnalysisFailed(id) {
  const { uid } = requireUser();
  await updateDoc(doc(db, "users", uid, "analyses", id), {
    status: "error",
    updatedAt: serverTimestamp(),
  });
}

export async function deleteAnalysis(id) {
  const { uid } = requireUser();
  const ref = doc(db, "users", uid, "analyses", id);
  const batch = writeBatch(db);
  batch.delete(doc(ref, "content", "main"));
  batch.delete(ref);
  await batch.commit();
}

export async function getAnalyses() {
  const { uid } = requireUser();
  const q = query(
    collection(db, "users", uid, "analyses"),
    orderBy("createdAt", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    date: d.data().createdAt?.toDate().toISOString(),
  }));
}

export async function getAnalysis(id) {
  const { uid } = requireUser();
  const ref = doc(db, "users", uid, "analyses", id);
  const [meta, content] = await Promise.all([
    getDoc(ref),
    getDoc(doc(ref, "content", "main")),
  ]);
  if (!meta.exists()) throw new Error("Analysis not found.");
  return { id, ...meta.data(), ...content.data() };
}

export async function deleteAllAnalyses(uid) {
  const snap = await getDocs(collection(db, "users", uid, "analyses"));

  // A batch holds at most 500 writes, and each analysis is 2 deletes,
  // so send them in groups of 250.
  const docs = snap.docs;
  for (let i = 0; i < docs.length; i += 250) {
    const batch = writeBatch(db);
    docs.slice(i, i + 250).forEach((analysisDoc) => {
      batch.delete(doc(analysisDoc.ref, "content", "main"));
      batch.delete(analysisDoc.ref);
    });
    await batch.commit();
  }
}
