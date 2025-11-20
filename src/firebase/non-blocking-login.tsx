'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  AuthError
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

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string, displayName: string, callback: AuthCallback): void {
  createUserWithEmailAndPassword(authInstance, email, password)
  .then((userCredential) => {
    // Once user is created, update their profile with the displayName
    if (userCredential.user) {
      updateProfile(userCredential.user, { displayName })
        .then(() => {
            // Profile updated successfully
            callback();
        })
        .catch((error: AuthError) => {
            // This is an error in updating the profile, not creating the user
            console.error("Profile update error:", error);
            callback(error);
        });
    } else {
        callback(); // Proceed even if user object is not available for profile update
    }
  })
  .catch((error: AuthError) => {
    console.error("Sign-up error:", error);
    callback(error); // Pass the error back to the component
  });
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string, callback: AuthCallback): void {
  signInWithEmailAndPassword(authInstance, email, password)
    .then(() => {
        callback();
    })
    .catch((error: AuthError) => {
        console.error("Sign-in error:", error);
        callback(error);
  });
}
