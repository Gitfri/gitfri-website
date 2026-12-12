// POST /api/waitlist  { email, company? }
// Saves the email to the gitfri Supabase `waitlist` table, then sends emails through Resend:
//   1. a "you're in" email to the person who signed up
//   2. a short "new signup" note to WAITLIST_NOTIFY (optional, comma-separated addresses)
// Env (Vercel → gitfri-website → Settings → Environment Variables):
//   RESEND_API_KEY   required for emails (without it signups still save, no emails go)
//   WAITLIST_FROM    optional, default "gitfri <hello@gitfri.com>" (domain must be verified in Resend)
//   WAITLIST_NOTIFY  optional, who hears about new signups
//   WAITLIST_REPLY_TO optional reply-to for the welcome email
//   APP_URL          optional, default https://app.gitfri.com (asked to send the access link at once)

const SUPABASE_URL = 'https://gsvcbbgcuxeujmyehddv.supabase.co/rest/v1/waitlist';
const APP_URL = (process.env.APP_URL || 'https://app.gitfri.com').replace(/\/+$/, '');
const SUPABASE_KEY = 'sb_publishable_70ioJLbS3k7MU3PFk-LiTA_XXpsnGi1'; // public; the table is insert-only

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// The welcome email, in the website's look: grey page, a little mac window (README style), lowercase and a bit cheeky.
const FONT = "-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
const welcomeHtml = () => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>you’re in</title></head>
<body style="margin:0;padding:0;background:#f3f3f5;font-family:${FONT};color:#111111;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">your spot is saved. one email when it’s your turn, pinky promise.&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f3f5"><tr><td align="center" style="padding:44px 16px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">

<tr><td align="center" style="padding:0 0 28px"><a href="https://www.gitfri.com" style="text-decoration:none"><img src="https://www.gitfri.com/brand/gitfri-logo-dark.png" width="112" height="44" alt="gitfri" style="display:block;border:0"></a></td></tr>

<tr><td align="center" style="padding:0 0 20px"><span style="display:inline-block;padding:7px 14px;border-radius:999px;background:#f3ecff;border:1px solid #d9c7fb;color:#8250df;font-family:${MONO};font-size:12px;font-weight:600">⑂ you → waitlist · merged ✓</span></td></tr>

<tr><td style="background:#ffffff;border:1px solid #c9c9cf;border-radius:10px;box-shadow:0 18px 40px rgba(17,24,39,.14),0 2px 6px rgba(17,24,39,.08)">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  <tr><td style="background:#f5efd9;border-bottom:1px solid #d4d4d9;border-radius:10px 10px 0 0;padding:9px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="60" style="font-size:0;line-height:0"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff5f57"></span><span style="display:inline-block;width:6px"></span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#febc2e"></span><span style="display:inline-block;width:6px"></span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#28c840"></span></td>
      <td align="center" style="font-size:11px;font-weight:500;color:#86868b">waitlist.md</td>
      <td width="60"></td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:28px 32px 8px;font-size:16px;line-height:1.6;color:#55555a">
    <h1 style="margin:0 0 14px;font-size:28px;line-height:1.2;font-weight:700;letter-spacing:-.02em;color:#111111">you’re in! 🎉</h1>
    <p style="margin:0 0 14px;color:#111111;font-weight:500">thanks for joining the gitfri waitlist. <span style="background:#fff3a8;color:#111111;font-weight:600;padding:0 4px">your spot is saved.</span></p>
    <p style="margin:0 0 14px">gitfri is a design canvas for your real website, right on your github repo. design on your actual pages, let your own claude do the busywork, and go live in one click. no handoff. no “final_v7_REAL”.</p>
    <p style="margin:0 0 14px">we’re letting people in from the waitlist in order. when it’s your turn, you get one email. zero spam, pinky promise.</p>
    <p style="margin:0 0 22px">got a site you’d love to try it on? just hit reply and tell us about it. a real human reads every email (usually with coffee).</p>
    <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:999px;border:2px solid #001657;background:#cfe6ff;background-image:linear-gradient(180deg,#ffffff 14%,#ffffff 32%,#2997ff 100%)">
      <a href="https://www.gitfri.com/#next" style="display:inline-block;padding:11px 22px;font-size:15px;font-weight:600;color:#111111;text-decoration:none">see what’s coming →</a>
    </td></tr></table>
  </td></tr>
  <tr><td style="padding:22px 32px 26px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px dashed #d4d4d9"><tr><td style="padding-top:16px;font-size:14px;line-height:1.4;color:#111111;font-weight:600">the gitfri team<br><span style="font-weight:400;color:#86868b;font-size:13px">builders, mostly caffeinated</span></td></tr></table>
  </td></tr>
  </table>
</td></tr>

<tr><td align="center" style="padding:26px 12px 0;font-size:12px;line-height:1.6;color:#86868b">
  you got this because you joined the waitlist at <a href="https://www.gitfri.com" style="color:#86868b">gitfri.com</a>.<br>
  changed your mind? reply “remove me” and you’re off the list. <a href="https://www.gitfri.com/privacy" style="color:#86868b">privacy</a><br>
  © gitfri 2026 · made with too much coffee
</td></tr>

</table></td></tr></table></body></html>`;

const welcomeText = `you're in! 🎉

thanks for joining the gitfri waitlist. your spot is saved.

gitfri is a design canvas for your real website, right on your github repo. design on your actual pages, let your own claude do the busywork, and go live in one click. no handoff. no "final_v7_REAL".

we're letting people in from the waitlist in order. when it's your turn, you get one email. zero spam, pinky promise.

got a site you'd love to try it on? just hit reply and tell us about it. a real human reads every email (usually with coffee).

see what's coming: https://www.gitfri.com/#next

the gitfri team
builders, mostly caffeinated

you got this because you joined the waitlist at gitfri.com. changed your mind? reply "remove me".`;

async function send(key, body) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) console.error('resend', r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  if (body.company) return res.status(200).json({ ok: true, status: 'added' }); // honeypot: pretend it worked
  const email = String(body.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) return res.status(400).json({ ok: false, error: 'invalid' });

  let status = 0;
  try {
    const r = await fetch(SUPABASE_URL, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ email, source: 'gitfri.com' }),
    });
    status = r.status;
    if (status !== 201 && status !== 409) console.error('supabase', status, (await r.text()).slice(0, 300));
  } catch (e) { console.error('supabase', e); }

  if (status === 409) return res.status(200).json({ ok: true, status: 'already' });
  if (status !== 201) return res.status(502).json({ ok: false, error: 'save' });

  // Ask the app to send the access link straight away (it does while fewer than 20 went out in the last day).
  // When it did, that email is the welcome: skip the "you're on the list" one.
  let invited = false;
  try {
    const r = await fetch(`${APP_URL}/api/waitlist/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(8000),
    });
    invited = r.ok && (await r.json()).invited === true;
  } catch (e) { console.error('app invite', e); }

  const key = process.env.RESEND_API_KEY;
  let emailed = invited;
  if (key) {
    const from = process.env.WAITLIST_FROM || 'gitfri <hello@gitfri.com>';
    const replyTo = process.env.WAITLIST_REPLY_TO;
    const jobs = invited ? [Promise.resolve(true)] : [send(key, { from, to: [email], subject: 'you’re in 🎉 welcome to the gitfri waitlist', html: welcomeHtml(), text: welcomeText, ...(replyTo ? { reply_to: replyTo } : {}) })];
    const notify = (process.env.WAITLIST_NOTIFY || '').split(',').map(s => s.trim()).filter(Boolean);
    if (notify.length) jobs.push(send(key, { from, to: notify, subject: `new waitlist signup: ${email}`, text: `${email} just joined the gitfri waitlist${invited ? ' and got their app link right away' : ' (today’s 20 links are used up, so their link goes out with the next daily batch)'}.\n\nsee everyone: Supabase → Table Editor → waitlist` }));
    try { emailed = (await Promise.all(jobs))[0]; } catch (e) { console.error('resend', e); }
  } else {
    console.warn('RESEND_API_KEY is not set: signup saved, no emails sent');
  }
  return res.status(200).json({ ok: true, status: 'added', emailed, invited });
};
