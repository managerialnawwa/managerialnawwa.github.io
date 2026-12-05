const crypto = require("node:crypto");

const API = "https://api.github.com";
const REPO = "managerialnawwa/managerialnawwa.github.io";
const FILE_PATH = "data/site-content.json";
const ACCOUNT = "managerialnawwa";

function cors(req, res) {
  const allowed = process.env.SITE_ORIGIN || "https://managerialnawwa.github.io";
  const origin = req.headers.origin;
  if (origin === allowed) {
    res.setHeader("Access-Control-Allow-Origin", allowed);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
  res.setHeader("Access-Control-Max-Age", "600");
  res.setHeader("Cache-Control", "no-store");
}

function cookies(req) {
  return Object.fromEntries((req.headers.cookie || "").split(";").map((part) => {
    const [key, ...value] = part.trim().split("=");
    return [key, decodeURIComponent(value.join("="))];
  }).filter(([key]) => key));
}

function base64url(value) {
  return Buffer.from(value).toString("base64url");
}

function makeAppJwt() {
  const issued = Math.floor(Date.now() / 1000) - 30;
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64url(JSON.stringify({ iat: issued, exp: issued + 540, iss: process.env.GITHUB_APP_ID }));
  const content = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(content);
  signer.end();
  const signature = signer.sign(process.env.GITHUB_APP_PRIVATE_KEY.replace(/\\n/g, "\n")).toString("base64url");
  return `${content}.${signature}`;
}

async function github(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {}),
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || `GitHub API returned ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return payload;
}

async function verifyUser(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  try {
    const user = await github(`${API}/user`, { headers: { Authorization: `Bearer ${token}` } });
    return user.login === ACCOUNT ? user : null;
  } catch { return null; }
}

async function installationToken() {
  const jwt = makeAppJwt();
  const installations = await github(`${API}/app/installations`, { headers: { Authorization: `Bearer ${jwt}` } });
  const installation = installations.find((item) => item.account?.login?.toLowerCase() === ACCOUNT);
  if (!installation) {
    const error = new Error("GitHub App belum dipasang ke akun managerialnawwa.");
    error.status = 409;
    throw error;
  }
  const token = await github(`${API}/app/installations/${installation.id}/access_tokens`, {
    method: "POST",
    headers: { Authorization: `Bearer ${jwt}`, "Content-Type": "application/json" },
    body: JSON.stringify({ repositories: ["managerialnawwa.github.io"], permissions: { contents: "write" } }),
  });
  return token.token;
}

module.exports = { ACCOUNT, API, FILE_PATH, REPO, cors, cookies, github, installationToken, verifyUser };
