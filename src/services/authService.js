import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  signInWithPopup,
  getAdditionalUserInfo,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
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
        // Google returns the name split into given_name / family_name
        const profile = getAdditionalUserInfo(cred)?.profile ?? {};
        const [first = "", ...rest] = (user.displayName ?? "").split(" ");
        
        await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            firstName: profile.given_name ?? first,
            lastName: profile.family_name ?? rest.join(" "),
            provider: "google",
            createdAt: serverTimestamp(),
        });
    }
    
    return cred.user;
}


export async function loginUser({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}


export async function logoutUser() {
  await signOut(auth);
}
