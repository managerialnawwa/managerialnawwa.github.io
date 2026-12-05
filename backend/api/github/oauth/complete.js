const { cors, cookies, github, installationToken } = require("../../_github");

module.exports = async function handler(req, res) {
  cors(req, res);
  const jar = cookies(req);
  const clear = ["nawwa_pending_access", "nawwa_pending_refresh", "nawwa_pending_access_exp", "nawwa_pending_refresh_exp"].map((key) => `${key}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure`);
  res.setHeader("Set-Cookie", clear);
  const siteOrigin = process.env.SITE_ORIGIN || "https://managerialnawwa.github.io";
  try {
    if (!req.query.installation_id || req.query.setup_action !== "install" || !jar.nawwa_pending_access) throw new Error("Instalasi GitHub tidak berhasil. Silakan ulangi koneksi.");
    const user = await github("https://api.github.com/user", { headers: { Authorization: `Bearer ${jar.nawwa_pending_access}` } });
    if (user.login?.toLowerCase() !== "managerialnawwa") throw new Error("Gunakan akun GitHub managerialnawwa.");
    await installationToken();
    const payload = Buffer.from(JSON.stringify({
      accessToken: jar.nawwa_pending_access,
      refreshToken: jar.nawwa_pending_refresh,
      expiresIn: Number(jar.nawwa_pending_access_exp || 28800),
      refreshTokenExpiresIn: Number(jar.nawwa_pending_refresh_exp || 15552000),
      login: user.login,
    })).toString("base64url");
    return res.redirect(302, `${siteOrigin}/admin/oauth-complete.html#${payload}`);
  } catch (error) {
    const message = Buffer.from(error.message || "GitHub connection failed.").toString("base64url");
    return res.redirect(302, `${siteOrigin}/admin/oauth-complete.html#error=${message}`);
  }
};
