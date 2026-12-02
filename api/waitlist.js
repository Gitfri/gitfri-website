// POST /api/waitlist  { email, company? }
// Saves the email to the gitfri Supabase `waitlist` table, then sends emails through Resend:
//   1. a "you're in" email to the person who signed up
//   2. a short "new signup" note to WAITLIST_NOTIFY (optional, comma-separated addresses)
// Env (Vercel → gitfri-website → Settings → Environment Variables):
//   RESEND_API_KEY   required for emails (without it signups still save, no emails go)
//   WAITLIST_FROM    optional, default "gitfri <hello@gitfri.com>" (domain must be verified in Resend)
//   WAITLIST_NOTIFY  optional, who hears about new signups
//   WAITLIST_REPLY_TO optional reply-to for the welcome email

const SUPABASE_URL = 'https://gsvcbbgcuxeujmyehddv.supabase.co/rest/v1/waitlist';
const SUPABASE_KEY = 'sb_publishable_70ioJLbS3k7MU3PFk-LiTA_XXpsnGi1'; // public; the table is insert-only

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const welcomeHtml = () => `<!doctype html><html><body style="margin:0;background:#f4f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Arial,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#fff;border-radius:16px;border:1px solid #e6e6ea">
<tr><td style="padding:36px 36px 8px"><img src="https://www.gitfri.com/brand/gitfri-logomark-512.png" width="44" height="44" alt="gitfri" style="display:block;border-radius:10px"></td></tr>
<tr><td style="padding:16px 36px 0"><h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-.01em">you’re in! 🎉</h1></td></tr>
<tr><td style="padding:14px 36px 0;font-size:15px;line-height:1.6;color:#3a3a40">
<p style="margin:0 0 14px">thanks for joining the gitfri waitlist. your spot is saved.</p>
<p style="margin:0 0 14px">gitfri is a design canvas for your website, right on your github repo: design on your real pages, let fri do the busywork, and go live in one click.</p>
<p style="margin:0 0 14px">we’re letting people in from the waitlist in order. we’ll send one email when it’s your turn. zero spam, pinky promise.</p>
<p style="margin:0">got a site you’d love to try it on? just reply and tell us. we read every email.</p>
</td></tr>
<tr><td style="padding:28px 36px 36px"><a href="https://www.gitfri.com" style="display:inline-block;background:#2f6bff;color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:12px 20px;border-radius:999px">see what’s coming</a></td></tr>
</table>
<p style="margin:18px 0 0;font-size:12px;color:#8a8a92">you got this because you joined the waitlist at gitfri.com. <a href="https://www.gitfri.com/privacy" style="color:#8a8a92">privacy</a></p>
</td></tr></table></body></html>`;

const welcomeText = `you're in!

thanks for joining the gitfri waitlist. your spot is saved.

gitfri is a design canvas for your website, right on your github repo: design on your real pages, let fri do the busywork, and go live in one click.

we're letting people in from the waitlist in order. we'll send one email when it's your turn. zero spam, pinky promise.

got a site you'd love to try it on? just reply and tell us.

https://www.gitfri.com`;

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

  const key = process.env.RESEND_API_KEY;
  let emailed = false;
  if (key) {
    const from = process.env.WAITLIST_FROM || 'gitfri <hello@gitfri.com>';
    const replyTo = process.env.WAITLIST_REPLY_TO;
    const jobs = [send(key, { from, to: [email], subject: 'you’re on the gitfri waitlist 🎉', html: welcomeHtml(), text: welcomeText, ...(replyTo ? { reply_to: replyTo } : {}) })];
    const notify = (process.env.WAITLIST_NOTIFY || '').split(',').map(s => s.trim()).filter(Boolean);
    if (notify.length) jobs.push(send(key, { from, to: notify, subject: `new waitlist signup: ${email}`, text: `${email} just joined the gitfri waitlist.\n\nsee everyone: Supabase → Table Editor → waitlist` }));
    try { emailed = (await Promise.all(jobs))[0]; } catch (e) { console.error('resend', e); }
  } else {
    console.warn('RESEND_API_KEY is not set: signup saved, no emails sent');
  }
  return res.status(200).json({ ok: true, status: 'added', emailed });
};
