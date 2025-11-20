'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  AuthError
} from 'firebase/auth';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance).catch((error: AuthError) => {
    console.error("Anonymous sign-in error:", error);
    // Optionally, you can use a global error handler here
  });
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, displayName: string): void {
  createUserWithEmailAndPassword(authInstance, email, password)
  .then((userCredential) => {
    // Once user is created, update their profile with the displayName
    if (userCredential.user) {
      return updateProfile(userCredential.user, { displayName });
    }
  })
  .catch((error: AuthError) => {
    console.error("Sign-up error:", error);
    // This allows the onAuthStateChanged error listener in the component to catch it.
    authInstance.dispatchEvent(new Event('error'));
  });
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password).catch((error: AuthError) => {
    console.error("Sign-in error:", error);
    // This allows the onAuthStateChanged error listener in the component to catch it.
    authInstance.dispatchEvent(new Event('error'));
  });
}
