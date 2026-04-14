const http = require("http");
const { parse } = require("querystring");
const cookie = require("cookie");
const crypto = require("crypto");

const sessions = new Map();

const generateSessionId = () => crypto.randomBytes(16).toString("hex");

const getSession = (req, res) => {
  const cookies = cookie.parse(req.headers.cookie || "");
  let sessionId = cookies.sessionId;
  if (!sessionId || !sessions.has(sessionId)) {
    sessionId = generateSessionId();
    sessions.set(sessionId, { visits: 0, history: [] });
    res.setHeader("Set-Cookie", cookie.serialize("sessionId", sessionId, { path: "/", httpOnly: true }));
  }
  return sessions.get(sessionId);
};

const server = http.createServer((req, res) => {
  const session = getSession(req, res);
  session.visits += 1;
  session.history.push({ path: req.url, time: new Date().toISOString() });

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>Session Tracker</h1>
      <p style="margin-bottom:1rem;color:#0f172a;">Roll No: 24WH1A05T3 (h3)</p>
      <p>You have visited this page ${session.visits} times.</p>
      <p>History:</p>
      <pre>${JSON.stringify(session.history.slice(-5), null, 2)}</pre>
    `);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});

server.listen(3000, () => console.log("Session tracker running at http://localhost:3000"));
