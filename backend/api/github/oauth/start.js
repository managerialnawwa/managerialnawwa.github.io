const crypto = require("node:crypto");
const { cors } = require("../../_github");

module.exports = async function handler(req, res) {
  cors(req, res);
  if (req.method !== "GET") return res.status(405).end();
  const state = crypto.randomBytes(32).toString("base64url");
  const verifier = crypto.randomBytes(48).toString("base64url");
  const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", [
    `nawwa_oauth_state=${encodeURIComponent(state)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
    `nawwa_oauth_verifier=${encodeURIComponent(verifier)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
  ]);
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", process.env.GITHUB_APP_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", process.env.GITHUB_REDIRECT_URI);
  authorize.searchParams.set("state", state);
  authorize.searchParams.set("code_challenge", challenge);
  authorize.searchParams.set("code_challenge_method", "S256");
  res.redirect(302, authorize.toString());
};
