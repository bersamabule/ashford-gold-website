import crypto from "crypto";

const secret = process.env.AG_DOWNLOAD_TOKEN_SECRET || "dev-secret";

export function signPayload(payload: string) {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function createDownloadToken(email: string, ttlSeconds: number = 7 * 24 * 3600) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const data = JSON.stringify({ email, exp });
  const sig = signPayload(data);
  const token = Buffer.from(JSON.stringify({ d: data, s: sig })).toString("base64url");
  return token;
}

export function verifyDownloadToken(token: string) {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64url").toString());
    const { d, s } = decoded;
    const expected = signPayload(d);
    if (expected !== s) return { ok: false, reason: "bad-signature" };
    const { email, exp } = JSON.parse(d);
    const now = Math.floor(Date.now() / 1000);
    if (now > exp) return { ok: false, reason: "expired" };
    return { ok: true, email };
  } catch {
    return { ok: false, reason: "invalid-token" };
  }
}
