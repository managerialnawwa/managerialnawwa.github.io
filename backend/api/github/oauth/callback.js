const { cors, cookies, github } = require("../../_github");
const { installationToken } = require("../../_github");

module.exports = async function handler(req, res) {
  cors(req, res);
  const jar = cookies(req);
  const secure = "; Secure";
  const clear = ["nawwa_oauth_state", "nawwa_oauth_verifier"].map((key) => `${key}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  res.setHeader("Set-Cookie", clear);
  const siteOrigin = process.env.SITE_ORIGIN || "https://managerialnawwa.github.io";
  if (req.query.error) return res.redirect(`${siteOrigin}/admin/?connect=cancelled`);
  if (!req.query.code || !req.query.state || req.query.state !== jar.nawwa_oauth_state || !jar.nawwa_oauth_verifier) {
    return res.status(400).send("GitHub connection expired. Return to the admin page and try again.");
  }

  try {
    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.GITHUB_APP_CLIENT_ID,
        client_secret: process.env.GITHUB_APP_CLIENT_SECRET,
        code: String(req.query.code),
        redirect_uri: process.env.GITHUB_REDIRECT_URI,
        code_verifier: jar.nawwa_oauth_verifier,
      }),
    });
    const tokens = await response.json();
    if (!response.ok || tokens.error || !tokens.access_token) throw new Error(tokens.error_description || "GitHub authorization failed.");
    const userResponse = await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${tokens.access_token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" } });
    const user = await userResponse.json();
    if (!userResponse.ok || user.login?.toLowerCase() !== "managerialnawwa") throw new Error("Gunakan akun GitHub managerialnawwa untuk menyambungkan admin.");
    res.setHeader("Set-Cookie", [
      ...clear,
      `nawwa_pending_access=${encodeURIComponent(tokens.access_token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
      `nawwa_pending_refresh=${encodeURIComponent(tokens.refresh_token || "")}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
      `nawwa_pending_access_exp=${encodeURIComponent(String(tokens.expires_in || 28800))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
      `nawwa_pending_refresh_exp=${encodeURIComponent(String(tokens.refresh_token_expires_in || 15552000))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secure}`,
    ]);
    try {
      await installationToken();
    } catch {
      const slug = process.env.GITHUB_APP_SLUG;
      if (!slug) throw new Error("GitHub App belum dipasang ke managerialnawwa.");
      return res.redirect(302, `https://github.com/apps/${slug}/installations/new`);
    }
    const payload = Buffer.from(JSON.stringify({
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      expiresIn: tokens.expires_in,
      refreshTokenExpiresIn: tokens.refresh_token_expires_in,
      login: user.login,
    })).toString("base64url");
    res.setHeader("Set-Cookie", [...clear, "nawwa_pending_access=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure", "nawwa_pending_refresh=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure", "nawwa_pending_access_exp=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure", "nawwa_pending_refresh_exp=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure"]);
    return res.redirect(302, `${siteOrigin}/admin/oauth-complete.html#${payload}`);
  } catch (error) {
    const message = Buffer.from(error.message || "GitHub connection failed.").toString("base64url");
    return res.redirect(302, `${siteOrigin}/admin/oauth-complete.html#error=${message}`);
  }
};
