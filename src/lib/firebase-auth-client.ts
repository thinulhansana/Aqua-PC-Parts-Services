"use client";

import { FIREBASE_CDN_BASE, FIREBASE_CONFIG } from "@/lib/firebase-config";

export type FirebaseSocialProvider = "google" | "facebook";

interface FirebaseUserLike {
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  getIdToken: (forceRefresh?: boolean) => Promise<string>;
}

interface FirebaseAuthSdk {
  getAuth: (app: unknown) => unknown;
  GoogleAuthProvider: new () => {
    setCustomParameters: (params: Record<string, string>) => void;
  };
  FacebookAuthProvider: new () => {
    addScope: (scope: string) => void;
  };
  signInWithPopup: (
    auth: unknown,
    provider: unknown
  ) => Promise<{ user: FirebaseUserLike }>;
  signInWithRedirect: (auth: unknown, provider: unknown) => Promise<void>;
  getRedirectResult: (
    auth: unknown
  ) => Promise<{ user: FirebaseUserLike } | null>;
}

interface FirebaseAppSdk {
  getApps: () => unknown[];
  initializeApp: (config: typeof FIREBASE_CONFIG) => unknown;
}

const REDIRECT_META_KEY = "aqua-next-firebase-redirect-v1";

let sdkPromise: Promise<{
  auth: unknown;
  authMod: FirebaseAuthSdk;
  googleProvider: InstanceType<FirebaseAuthSdk["GoogleAuthProvider"]>;
  facebookProvider: InstanceType<FirebaseAuthSdk["FacebookAuthProvider"]>;
}> | null = null;

async function ensureFirebaseAuthClient() {
  if (sdkPromise) return sdkPromise;
  sdkPromise = (async () => {
    const [appMod, authMod] = (await Promise.all([
      import(/* webpackIgnore: true */ `${FIREBASE_CDN_BASE}/firebase-app.js`),
      import(/* webpackIgnore: true */ `${FIREBASE_CDN_BASE}/firebase-auth.js`),
    ])) as [FirebaseAppSdk, FirebaseAuthSdk];

    const existing = appMod.getApps();
    const app = existing.length > 0 ? existing[0] : appMod.initializeApp(FIREBASE_CONFIG);
    const auth = authMod.getAuth(app);

    const googleProvider = new authMod.GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });

    const facebookProvider = new authMod.FacebookAuthProvider();
    facebookProvider.addScope("email");

    return { auth, authMod, googleProvider, facebookProvider };
  })().catch((err) => {
    sdkPromise = null;
    throw err;
  });
  return sdkPromise;
}

function extractErrorCode(err: unknown): string {
  if (err && typeof err === "object" && "code" in err) {
    return String((err as { code?: unknown }).code || "");
  }
  return "";
}

function shouldFallbackToRedirect(code: string): boolean {
  return (
    code === "auth/popup-blocked" ||
    code === "auth/operation-not-supported-in-this-environment" ||
    code === "auth/cancelled-popup-request"
  );
}

export function mapFirebaseAuthError(
  err: unknown,
  providerLabel: string
): string {
  const code = extractErrorCode(err);
  if (
    code === "auth/popup-closed-by-user" ||
    code === "auth/cancelled-popup-request"
  ) {
    return `${providerLabel} sign-in popup was closed before completing. Click Continue with ${providerLabel} to try again.`;
  }
  if (code === "auth/popup-blocked") {
    return `Your browser blocked the ${providerLabel} sign-in popup. Please allow popups for this site or sign in with Email & Password below.`;
  }
  if (code === "auth/unauthorized-domain") {
    const host =
      typeof window !== "undefined" ? window.location.hostname : "this domain";
    return `Domain '${host}' is not authorized in Firebase Console (Project ${FIREBASE_CONFIG.projectId} → Authentication → Settings → Authorized domains). Add '${host}' there or use Email & Password below.`;
  }
  if (code === "auth/operation-not-allowed") {
    return `${providerLabel} Login is not enabled in Firebase Console (Project ${FIREBASE_CONFIG.projectId} → Authentication → Sign-in method → ${providerLabel}). Use Google or Email & Password until enabled.`;
  }
  if (code === "auth/account-exists-with-different-credential") {
    return "An account already exists with this email using another sign-in method. Please sign in with that method.";
  }
  if (code === "auth/network-request-failed") {
    return `Network error during ${providerLabel} sign-in. Check your connection and try again.`;
  }
  return `Unable to complete ${providerLabel} sign-in${code ? ` (${code})` : ""}. Please try again.`;
}

export async function signInWithFirebaseProvider(
  provider: FirebaseSocialProvider,
  callbackUrl: string
): Promise<
  | { status: "success"; idToken: string; provider: FirebaseSocialProvider }
  | { status: "redirecting" }
> {
  const { auth, authMod, googleProvider, facebookProvider } =
    await ensureFirebaseAuthClient();
  const providerObj =
    provider === "facebook" ? facebookProvider : googleProvider;

  try {
    const cred = await authMod.signInWithPopup(auth, providerObj);
    const idToken = await cred.user.getIdToken();
    return { status: "success", idToken, provider };
  } catch (err) {
    const code = extractErrorCode(err);
    if (shouldFallbackToRedirect(code)) {
      try {
        sessionStorage.setItem(
          REDIRECT_META_KEY,
          JSON.stringify({ provider, callbackUrl, ts: Date.now() })
        );
      } catch {
        // ignore storage restrictions
      }
      await authMod.signInWithRedirect(auth, providerObj);
      return { status: "redirecting" };
    }
    throw err;
  }
}

export async function consumeFirebaseRedirectResult(): Promise<{
  idToken: string;
  provider: FirebaseSocialProvider;
  callbackUrl?: string;
} | null> {
  let savedMeta: { provider?: FirebaseSocialProvider; callbackUrl?: string } | null =
    null;
  try {
    const raw = sessionStorage.getItem(REDIRECT_META_KEY);
    if (raw) {
      savedMeta = JSON.parse(raw) as {
        provider?: FirebaseSocialProvider;
        callbackUrl?: string;
      };
    }
  } catch {
    savedMeta = null;
  }

  try {
    const { auth, authMod } = await ensureFirebaseAuthClient();
    const res = await authMod.getRedirectResult(auth);
    try {
      sessionStorage.removeItem(REDIRECT_META_KEY);
    } catch {
      // ignore
    }
    if (!res || !res.user) return null;
    const idToken = await res.user.getIdToken();
    return {
      idToken,
      provider: savedMeta?.provider === "facebook" ? "facebook" : "google",
      callbackUrl: savedMeta?.callbackUrl,
    };
  } catch (err) {
    try {
      sessionStorage.removeItem(REDIRECT_META_KEY);
    } catch {
      // ignore
    }
    if (savedMeta) {
      throw err;
    }
    return null;
  }
}

