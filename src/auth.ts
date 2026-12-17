import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import type { Provider } from "next-auth/providers";
import { authConfig } from "@/auth.config";
import { getRuntimeSecret } from "@/lib/cf-env";
import { FIREBASE_CONFIG } from "@/lib/firebase-config";
import { upsertOAuthProfile, verifyUserCredentials } from "@/lib/auth-users";

interface IdentityToolkitUser {
  localId?: string;
  email?: string;
  displayName?: string;
  photoUrl?: string;
  providerUserInfo?: Array<{ providerId?: string }>;
}

async function verifyFirebaseIdToken(idToken: string): Promise<{
  email: string;
  name?: string;
  image?: string;
  provider: "google" | "facebook" | "firebase";
} | null> {
  if (!idToken) return null;
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_CONFIG.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { users?: IdentityToolkitUser[] };
    const u = data.users?.[0];
    if (!u || !u.email) return null;

    const providers = Array.isArray(u.providerUserInfo)
      ? u.providerUserInfo.map((p) => p.providerId || "")
      : [];
    const provider: "google" | "facebook" | "firebase" = providers.includes(
      "facebook.com"
    )
      ? "facebook"
      : providers.includes("google.com")
        ? "google"
        : "firebase";

    return {
      email: u.email,
      name: u.displayName || undefined,
      image: u.photoUrl || undefined,
      provider,
    };
  } catch {
    return null;
  }
}

async function verifyFirebasePassword(
  email: string,
  password: string
): Promise<{
  email: string;
  name?: string;
  image?: string;
} | null> {
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_CONFIG.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      email?: string;
      displayName?: string;
      profilePicture?: string;
    };
    if (!data.email) return null;
    return {
      email: data.email,
      name: data.displayName || undefined,
      image: data.profilePicture || undefined,
    };
  } catch {
    return null;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth(async () => {
  const [secret, googleId, googleSecret] = await Promise.all([
    getRuntimeSecret("AUTH_SECRET").then(
      (val) => val ?? getRuntimeSecret("NEXTAUTH_SECRET")
    ),
    getRuntimeSecret("AUTH_GOOGLE_ID").then(
      (val) => val ?? getRuntimeSecret("GOOGLE_CLIENT_ID")
    ),
    getRuntimeSecret("AUTH_GOOGLE_SECRET").then(
      (val) => val ?? getRuntimeSecret("GOOGLE_CLIENT_SECRET")
    ),
  ]);

  const providers: Provider[] = [
    Credentials({
      id: "credentials",
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string" ? credentials.email : "";
        const password =
          typeof credentials?.password === "string" ? credentials.password : "";

        if (!email || !password) return null;

        let user = await verifyUserCredentials(email, password);
        if (!user) {
          const fbUser = await verifyFirebasePassword(email, password);
          if (fbUser) {
            user = await upsertOAuthProfile({
              email: fbUser.email,
              name: fbUser.name,
              image: fbUser.image,
              provider: "firebase",
            });
          }
        }
        if (!user) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image ?? null,
          provider: user.provider,
        };
      },
    }),
    Credentials({
      id: "firebase",
      name: "Firebase Auth",
      credentials: {
        idToken: { label: "Firebase ID Token", type: "text" },
      },
      async authorize(credentials) {
        const idToken =
          typeof credentials?.idToken === "string" ? credentials.idToken : "";
        const verified = await verifyFirebaseIdToken(idToken);
        if (!verified) return null;

        const profile = await upsertOAuthProfile({
          email: verified.email,
          name: verified.name,
          image: verified.image,
          provider: verified.provider,
        });

        return {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          image: profile.image ?? null,
          provider: profile.provider,
        };
      },
    }),
  ];

  if (googleId && googleSecret) {
    providers.unshift(
      Google({
        clientId: googleId,
        clientSecret: googleSecret,
        authorization: {
          params: {
            prompt: "select_account",
          },
        },
      })
    );
  }

  return {
    ...authConfig,
    ...(secret ? { secret } : {}),
    providers,
    callbacks: {
      ...authConfig.callbacks,
      async signIn({ user, account }) {
        if (account?.provider === "google" && user.email) {
          await upsertOAuthProfile({
            email: user.email,
            name: user.name,
            image: user.image,
            provider: "google",
          });
        }
        return true;
      },
    },
  };
});
