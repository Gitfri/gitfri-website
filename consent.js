/*
 * gitfri.com cookie banner + PostHog (EU cloud). Loaded on every page with <script defer src="/consent.js">.
 *
 * Nothing loads and nothing is sent until someone says yes. "no thanks", or a browser that sends Global Privacy
 * Control, keeps PostHog off. The answer is the `gf_consent` cookie (yes | no, 180 days). Only the website uses it:
 * the app (app.gitfri.com) has no analytics.
 * "./cookies" in the footer, and any element with data-cookie-settings, opens the banner again.
 *
 * PostHog goes through /ingest on this site (vercel.json rewrites to eu.i.posthog.com), so the browser only talks
 * to gitfri.com and the CSP stays 'self'.
 *
 * POSTHOG_KEY: PostHog → Project settings → Project API key (phc_…, made to be public). Empty = no banner at all.
 */
(function () {
  var POSTHOG_KEY = "";
  var NAME = "gf_consent";
  var DAYS = 180;

  function read() {
    var m = document.cookie.match(/(?:^|;\s*)gf_consent=(yes|no)(?:;|$)/);
    return m ? m[1] : null;
  }
  function write(v) {
    document.cookie =
      NAME + "=" + v + "; Path=/; Max-Age=" + DAYS * 86400 + "; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  }
  function forget() {
    document.cookie.split(";").forEach(function (p) {
      var n = p.split("=")[0].trim();
      if (n.indexOf("ph_") !== 0) return;
      document.cookie = n + "=; Path=/; Max-Age=0";
      document.cookie = n + "=; Path=/; Max-Age=0; Domain=.gitfri.com";
    });
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf("ph_") === 0) localStorage.removeItem(k); });
      Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf("ph_") === 0) sessionStorage.removeItem(k); });
    } catch (e) {}
  }

  // Only utm_* and ref stay in addresses (an email in a link, say, never leaves the browser).
  function cleanUrl(v) {
    try {
      var u = new URL(v), q = new URLSearchParams();
      u.searchParams.forEach(function (val, k) { if (/^(utm_[a-z_]+|ref)$/.test(k)) q.set(k, val); });
      var s = q.toString();
      return u.origin + u.pathname + (s ? "?" + s : "");
    } catch (e) { return v; }
  }
  function clean(ev) {
    if (!ev || !ev.properties) return ev;
    Object.keys(ev.properties).forEach(function (k) {
      if (/(url|referrer|href)$/i.test(k) && typeof ev.properties[k] === "string") ev.properties[k] = cleanUrl(ev.properties[k]);
    });
    return ev;
  }

  var loading = false;
  function start() {
    if (loading || !POSTHOG_KEY) return;
    loading = true;
    var ph = (window.posthog = window.posthog || []);
    var s = document.createElement("script");
    s.src = "/ingest/static/array.js";
    s.async = true;
    s.onload = function () {
      window.posthog.init(POSTHOG_KEY, {
        api_host: "/ingest",
        ui_host: "https://eu.posthog.com",
        defaults: "2026-08-30",
        person_profiles: "identified_only",
        capture_pageview: true,
        capture_pageleave: true,
        cross_subdomain_cookie: false,
        session_recording: { maskAllInputs: true },
        capture_exceptions: false,
        disable_surveys: true,
        disable_web_experiments: true,
        before_send: clean,
      });
    };
    document.head.appendChild(s);
    return ph;
  }
  function stop() {
    if (window.posthog && window.posthog.opt_out_capturing) {
      window.posthog.opt_out_capturing();
      if (window.posthog.stopSessionRecording) window.posthog.stopSessionRecording();
      if (window.posthog.set_config) window.posthog.set_config({ disable_persistence: true });
    }
    setTimeout(forget, 500);
  }

  // the glass and grain of kit.css, written out because the home page doesn't load kit.css.
  var css =
    ".gck{position:fixed;right:24px;bottom:24px;z-index:60;width:340px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:20px;border:1px solid rgba(255,255,255,.1);border-radius:8px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.1 -.2'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E\"),rgba(40,40,40,.82);background-blend-mode:soft-light,normal;-webkit-backdrop-filter:blur(28px) saturate(1.3);backdrop-filter:blur(28px) saturate(1.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 30px 80px -20px rgba(0,0,0,.7);font:400 14px/1.5 Inter,system-ui,sans-serif;color:#c9c9c9;opacity:0;transform:translateY(12px);transition:opacity .45s cubic-bezier(.22,.61,.36,1),transform .45s cubic-bezier(.22,.61,.36,1)}" +
    ".gck.on{opacity:1;transform:none}" +
    ".gck .gck-h{margin:0 0 6px;font-size:16px;font-weight:600;letter-spacing:-.01em;color:#f2f2f2}" +
    ".gck p{margin:0;font-size:14px;line-height:1.5}.gck a{color:#7aa6ff;text-decoration:none}.gck a:hover{text-decoration:underline}" +
    ".gck .gck-now{margin-top:8px;font-size:13px;color:#a6a6a6}" +
    ".gck-b{display:flex;gap:8px;margin-top:16px}" +
    ".gck-b button{flex:1;height:40px;border:1px solid rgba(255,255,255,.14);border-radius:8px;background:rgba(255,255,255,.06);color:#f2f2f2;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;transition:background .2s,border-color .2s}" +
    ".gck-b button:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.24)}" +
    ".gck-b button:focus-visible{outline:2px solid #7aa6ff;outline-offset:2px}" +
    "@media (max-width:600px){.gck{right:16px;left:16px;bottom:16px;width:auto}}" +
    "@media (prefers-reduced-motion:reduce){.gck{transition:none}}";

  var box = null;
  function show(settings) {
    if (!POSTHOG_KEY) return;
    if (box) box.remove();
    if (!document.getElementById("gck-css")) {
      var st = document.createElement("style");
      st.id = "gck-css";
      st.textContent = css;
      document.head.appendChild(st);
    }
    var now = read();
    box = document.createElement("div");
    box.className = "gck";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "cookies");
    box.setAttribute("data-cookie-banner", settings ? "settings" : "ask");
    box.innerHTML =
      '<p class="gck-h">' + (settings ? "cookie settings" : "cookies? only the useful kind") + "</p>" +
      "<p>with your ok we count which pages you visit and what you click, and record visits to see where people get stuck. no ads, no selling, ever. <a href=\"/privacy#cookies\">privacy</a></p>" +
      (settings ? '<p class="gck-now">right now: ' + (now === "yes" ? "allowed" : "not allowed") + ".</p>" : "") +
      // both answers look the same on purpose: no is as easy as yes.
      '<div class="gck-b"><button type="button" data-cookie-no>no thanks</button><button type="button" data-cookie-yes>sure</button></div>';
    document.body.appendChild(box);
    box.querySelector("[data-cookie-no]").addEventListener("click", function () { answer("no"); });
    box.querySelector("[data-cookie-yes]").addEventListener("click", function () { answer("yes"); });
    box.addEventListener("keydown", function (e) { if (e.key === "Escape" && settings) hide(); });
    requestAnimationFrame(function () { box.classList.add("on"); if (settings) box.querySelector("button").focus(); });
  }
  function hide() {
    if (!box) return;
    var b = box;
    box = null;
    b.classList.remove("on");
    setTimeout(function () { b.remove(); }, 450);
  }
  function answer(v) {
    write(v);
    hide();
    if (v === "yes") {
      if (window.posthog && window.posthog.opt_in_capturing) window.posthog.opt_in_capturing();
      start();
    } else stop();
  }

  // "./cookies" next to privacy in the footer, and any data-cookie-settings element on the page.
  function wire() {
    // the home page has its own footer, with a line break between links.
    var all = document.querySelectorAll('.gfoot-r a[href="/privacy"]');
    if (!all.length) all = document.querySelectorAll('a[href="/privacy"]');
    var legal = all[all.length - 1];
    if (POSTHOG_KEY && legal && !legal.parentNode.querySelector("[data-cookie-settings]")) {
      var a = document.createElement("a");
      a.href = "#cookies";
      a.textContent = "./cookies";
      a.setAttribute("data-cookie-settings", "");
      var next = legal.nextSibling;
      legal.parentNode.insertBefore(a, next);
      if (next && next.nodeName === "BR") legal.parentNode.insertBefore(document.createElement("br"), a);
    }
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest && e.target.closest("[data-cookie-settings]");
      if (!t) return;
      e.preventDefault();
      show(true);
    });
    var only = document.querySelectorAll("[data-cookie-settings-only]");
    for (var i = 0; i < only.length; i++) only[i].hidden = !POSTHOG_KEY;
  }

  window.gitfriCookies = { open: function () { show(true); } };

  function boot() {
    wire();
    if (!POSTHOG_KEY) return;
    var c = read();
    var gpc = navigator.globalPrivacyControl === true;
    if (c === "yes") start();
    else {
      if (c === "no" || gpc) forget();
      if (!c && !gpc) setTimeout(function () { show(false); }, 800);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
