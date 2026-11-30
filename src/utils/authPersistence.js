// FILE: src/utils/authPersistence.js
import { setPersistence, browserLocalPersistence, browserSessionPersistence } from "firebase/auth";
import { auth } from "../firebase";

/*
 * "Remember me" for login.
 *  - Checked:   the session survives closing the browser (Firebase's local persistence).
 *  - Unchecked: the session ends when the browser/tab is closed (session persistence).
 * Call applyPersistence() right BEFORE signInWithEmailAndPassword().
 * Never store passwords anywhere. Only the email address is remembered, for prefilling.
 */

const EMAIL_KEY = "rememberedEmail";
const REMEMBER_KEY = "rememberMe";

export async function applyPersistence(remember) {
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
  try {
    localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
}

export const getRememberMe = () => {
  try {
    return localStorage.getItem(REMEMBER_KEY) !== "0"; // on by default
  } catch {
    return true;
  }
};

export const getRememberedEmail = () => {
  try {
    return localStorage.getItem(EMAIL_KEY) || "";
  } catch {
    return "";
  }
};

export const rememberEmail = (email, remember) => {
  try {
    if (remember && email) localStorage.setItem(EMAIL_KEY, email.trim());
    else localStorage.removeItem(EMAIL_KEY);
  } catch {
    /* storage unavailable */
  }
};