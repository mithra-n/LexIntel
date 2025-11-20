'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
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
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password).catch((error: AuthError) => {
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
