'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  AuthError,
  UserCredential
} from 'firebase/auth';

type AuthCallback = (error?: AuthError) => void;

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth, callback: AuthCallback): void {
  signInAnonymously(authInstance)
    .then(() => {
        callback();
    })
    .catch((error: AuthError) => {
        console.error("Anonymous sign-in error:", error);
        callback(error);
  });
}

/** Initiate email/password sign-up and returns a promise. */
export async function initiateEmailSignUp(authInstance: Auth, email: string, password: string, displayName: string): Promise<UserCredential> {
  const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
  if (userCredential.user) {
    await updateProfile(userCredential.user, { displayName });
  }
  return userCredential;
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string, callback: AuthCallback): void {
  signInWithEmailAndPassword(authInstance, email, password)
    .then(() => {
        callback();
    })
    .catch((error: AuthError) => {
        // The calling component will handle the error toast.
        callback(error);
  });
}
