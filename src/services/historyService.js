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
} from "firebase/firestore";
import { auth, db } from "./firestore.js";

function requireUser() {
  const user = auth.currentUser;
  if (!user) throw new Error("Inicia sessão para continuar.");
  return user;
}

function cleanTitle(title) {
  const cleaned = title.trim();
  if (!cleaned) throw new Error("Escreve um título.");
  return cleaned;
}

function cleanResume(resumeText) {
  const cleaned = resumeText.trim();
  if (!cleaned) throw new Error("Escreve um resumo.");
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
  console.log("entrei no update");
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
