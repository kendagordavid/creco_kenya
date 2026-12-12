export async function register() {
  // Some local networks resolve Google's IPv6 address but cannot connect to it,
  // which makes the Google sign-in token request time out (ETIMEDOUT).
  // Prefer IPv4 in local dev only; production on Vercel is unaffected.
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "development") {
    const dns = await import("node:dns");
    dns.setDefaultResultOrder("ipv4first");
  }
}
