import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  getAdditionalUserInfo,
  sendPasswordResetEmail,
  deleteUser,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  EmailAuthProvider,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";
import { auth, db, googleProvider } from "./firestore.js";

export async function registerUser({ email, password, firstName, lastName }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;

  try {
    await setDoc(doc(db, "users", uid), {
      uid,
      email,
      firstName,
      lastName,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.error("Error creating user document:", err);
    throw new Error(
      "A conta foi criada e a sessão está activa, mas o perfil não foi criado." +
        " Por favor, tente novamente mais tarde.",
      err.message,
    );
  }

  return cred.user;
}

export async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, googleProvider);
  const user = cred.user;

  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    const profile = getAdditionalUserInfo(cred)?.profile ?? {};
    const [first = "", ...rest] = (user.displayName ?? "").split(" ");

    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      firstName: profile.given_name ?? first,
      lastName: profile.family_name ?? rest.join(" "),
      createdAt: serverTimestamp(),
    });
  }

  return user;
}

export async function loginUser({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email, {
    url: `${window.location.origin}/login`,
  });
}

export function isGoogleUser(user) {
  return user?.providerData.some((p) => p.providerId === "google.com");
}

export async function getUserData(uid) {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);

  return snap.exists() ? snap.data() : null;
}

export function subscribeToUserData(uid, onData, onError) {
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => onData(snap.exists() ? snap.data() : null),
    onError,
  );
}

export async function deleteAccount(password) {
  const user = auth.currentUser;
  if (!user) throw new Error("No user is signed in.");

  // 1. Re-authenticate (Firebase requires a recent login to delete)
  if (isGoogleUser(user)) {
    await reauthenticateWithPopup(user, googleProvider);
  } else {
    const credential = EmailAuthProvider.credential(user.email, password);
    await reauthenticateWithCredential(user, credential);
  }

  // 2. Delete Firestore data first: once the Auth user is gone,
  //    your security rules will no longer allow this write
  await deleteDoc(doc(db, "users", user.uid));

  // 3. Delete the Auth account (this signs the user out)
  await deleteUser(user);
}
