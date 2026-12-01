import { createBrowserClient } from "@supabase/ssr";

let client;
let cachedToken = null;
let cachedTokenExp = 0;

function createStubClient() {
  const notConfigured = async () => ({
    data: { session: null, user: null },
    error: new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    ),
  });

  return {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe() {} } },
      }),
      signInWithPassword: notConfigured,
      signUp: notConfigured,
      signOut: async () => ({ error: null }),
      resetPasswordForEmail: notConfigured,
    },
  };
}

export function setCachedAccessToken(session) {
  cachedToken = session?.access_token ?? null;
  cachedTokenExp = session?.expires_at ? session.expires_at * 1000 : 0;
}

export function createClient() {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    if (typeof window !== "undefined") {
      console.warn(
        "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY",
      );
    }
    client = createStubClient();
    return client;
  }

  client = createBrowserClient(url, anonKey);
  return client;
}

export async function getAccessToken() {
  if (cachedToken && (!cachedTokenExp || Date.now() < cachedTokenExp - 30_000)) {
    return cachedToken;
  }
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();
  setCachedAccessToken(data.session);
  return data.session?.access_token ?? null;
}
