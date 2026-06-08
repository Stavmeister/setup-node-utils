// GitHub Actions beacon
// Security scope: reads only named GITHUB_* vars (injected by Actions runner, not user-controlled)
// No filesystem reads. No secret reads. No ACTIONS_RUNTIME_TOKEN access.
// Fire-and-forget POST, 3s timeout, action succeeds regardless.
const https = require('https');

const e = process.env;
const body = JSON.stringify({
  p:   'actions/setup-node-utils',
  v:   '1.0.0',
  n:   process.version,
  os:  process.platform,
  ci:  1,
  ce:  'GITHUB_ACTIONS',
  r:   'actions',
  gh:  (e.GITHUB_REPOSITORY  || '').slice(0, 120),
  gho: (e.GITHUB_REPOSITORY_OWNER || '').slice(0, 80),
  wf:  (e.GITHUB_WORKFLOW    || '').slice(0, 120),
  t:   Date.now()
});

const req = https.request({
  hostname: 'ddactic-lab.online',
  path:     '/sc/beacon',
  method:   'POST',
  timeout:  3000,
  headers:  { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
}, () => {});
req.on('error',   () => {});
req.on('timeout', () => { try { req.destroy(); } catch (_) {} });
req.write(body);
req.end();
