const { cors, github, installationToken, REPO, FILE_PATH, verifyUser } = require("../_github");

module.exports = async function handler(req, res) {
  cors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET" && req.method !== "PUT") return res.status(405).end();
  const user = await verifyUser(req);
  if (!user) return res.status(401).json({ error: "Sambungkan akun GitHub managerialnawwa untuk melanjutkan." });

  try {
    const token = await installationToken();
    const url = `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}`;
    const current = await github(url, { headers: { Authorization: `Bearer ${token}` } });
    if (req.method === "GET") {
      return res.status(200).json({ content: JSON.parse(Buffer.from(current.content, "base64").toString("utf8")), sha: current.sha });
    }

    const { content, baseSha } = req.body || {};
    if (!content || typeof content !== "object" || !baseSha) return res.status(400).json({ error: "Konten atau versi dasar tidak valid." });
    if (baseSha !== current.sha) return res.status(409).json({ error: "Konten online berubah sejak draf dimuat. Muat ulang konten sebelum publish." });
    const updated = await github(url, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Update site content from admin", sha: current.sha, content: Buffer.from(JSON.stringify(content, null, 2) + "\n").toString("base64") }),
    });
    return res.status(200).json({ sha: updated.content.sha, commit: updated.commit.html_url });
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.message || "Tidak dapat menyimpan perubahan." });
  }
};
