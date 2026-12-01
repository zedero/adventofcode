// Dev-server proxy for adventofcode.com.
//
// adventofcode.com does not send CORS headers, so the browser can never call
// it directly from http://localhost:4200. Routing the request through this
// proxy means the actual HTTP call happens inside the dev-server (Node),
// which is not subject to CORS, and lets us attach the AoC session cookie
// without exposing it to client-side JS.
//
// Provide your session token one of two ways:
//   1. Environment variable before running `ng serve`:
//        PowerShell:  $env:AOC_SESSION = "xxxxxxxx"; npm start
//   2. A gitignored `aoc-session.local.json` file in the project root:
//        { "session": "xxxxxxxx" }
//
const fs = require('fs');
const path = require('path');

function readLocalSession() {
  try {
    const file = path.join(__dirname, 'aoc-session.local.json');
    const raw = fs.readFileSync(file, 'utf-8');
    return JSON.parse(raw).session;
  } catch {
    return undefined;
  }
}

const session = process.env['AOC_SESSION'] || readLocalSession();

if (!session) {
  console.warn(
    '[proxy.conf.js] No AoC session token found. Set AOC_SESSION env var or create aoc-session.local.json ' +
      'with { "session": "..." } to authenticate requests proxied to adventofcode.com.'
  );
}

module.exports = {
  '/aoc-api/**': {
    target: 'https://adventofcode.com',
    changeOrigin: true,
    secure: true,
    pathRewrite: { '^/aoc-api': '' },
    headers: {
      Cookie: session ? `session=${session}` : '',
      'User-Agent': 'adventofcode-local-dev (github.com/zedero)',
    },
  },
};
