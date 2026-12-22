// The bread club page and its phone version, as they are in the "moonbake" project on gitfri (for moonbake.js).
const IMG = n => `http://127.0.0.1:8123/img/${n}.jpg`;
const PAPER = '#f7f2ea', INK = '#1d1a16', CRUST = '#c2692b', MUTED = '#7a7268', GOLD = '#e8a25e';
const T = (name, text, o = {}) => ({ type: 'text', name, text, color: INK, fontFamily: 'Inter', fontSize: 14, ...o });
const F = (name, o, children) => ({ type: 'frame', name, width: 'hug', height: 'hug', layout: 'row', ...o, children });
const pill = (ref, name, label, dark, o = {}, size = 15) => F(name, { ref, fill: dark ? INK : '#ffffff', padding: [14, 24], radius: 999, ...(dark ? {} : { stroke: '#e4dccf', strokeWidth: 1 }), ...o }, [T(label, label, { color: dark ? '#ffffff' : INK, fontSize: size, fontWeight: 600 })]);
const photo = (o, img, name, extra = {}) => F('Photo', { width: 'fill', clip: true, fill: '#e9dcc8', layout: 'column', ...o }, [{ type: 'image', name, width: 'fill', height: 'fill', fit: 'cover', src: IMG(img), ...extra }]);
const oven = y => F('Out of the oven', { absolute: true, align: 'center', bgBlur: 12, fill: 'rgba(255,255,255,0.92)', gap: 10, padding: [10, 16, 10, 10], radius: 14, shadow: '0 10px 24px rgba(30,20,10,0.18)', x: y > 200 ? 24 : 12, y }, [
  { type: 'shape', name: 'Live', shape: 'ellipse', width: 10, height: 10, fill: '#3fb950' },
  F('Text', { gap: 2, layout: 'column' }, [T('Out of the oven at 7:00', 'Out of the oven at 7:00', { fontSize: 13, fontWeight: 600 }), T('Sourdough · rye · focaccia', 'Sourdough · rye · focaccia', { color: MUTED, fontSize: 12 })])]);
const price = (p, dark) => T(`${p} per week`, `${p} per week`, { color: dark ? '#ffffff' : INK, fontSize: 15, fontWeight: 600, runs: [{ color: dark ? GOLD : CRUST, fontFamily: 'Fraunces', fontSize: 30, from: 0, to: p.length }] });
const plan = (ref, name, title, p, img, bullets, h, dark) => {
  const tag = T(name.toUpperCase(), name.toUpperCase(), { color: dark ? GOLD : CRUST, fontSize: 11, fontWeight: 700, letterSpacing: 1.6 });
  return F(name, { ref, width: 'fill', clip: true, fill: dark ? INK : '#ffffff', gap: 0, layout: 'column', radius: 16, shadow: dark ? '0 18px 40px rgba(30,20,10,0.25)' : '0 10px 30px rgba(60,40,20,0.08)' }, [
    photo({ height: h, ...(dark ? { fill: '#3a3027' } : {}) }, img, name),
    F('Body', { width: 'fill', gap: 10, layout: 'column', padding: 24 }, [
      dark ? F('Row', { width: 'fill', align: 'center', justify: 'between' }, [tag, F('Badge', { fill: GOLD, padding: [4, 10], radius: 999 }, [T('Most loved', 'Most loved', { fontSize: 11, fontWeight: 700 })])]) : tag,
      T(title, title, { color: dark ? '#ffffff' : INK, fontFamily: 'Fraunces', fontSize: 24, fontWeight: 500 }), price(p, dark),
      T(bullets[0], bullets.join('\n'), { color: dark ? '#cfc6ba' : MUTED, lineHeight: 1.7, list: 'bullet', width: 'fill' })])]);
};
const PLANS = h => [plan('', 'Weekly loaf', 'Just for me', '€9', 'bun', ['One loaf of your choice', 'Pick up any morning', 'Swap or skip online'], h),
  plan('', 'Family table', 'For the house', '€19', 'focaccia', ['Three loaves + six buns', 'Skip a week any time', 'First pick of specials'], h, true),
  plan('', 'Office drop', 'For the team', '€45', 'counter', ['Delivered by 8am', 'Pastries for twelve', 'Invoice monthly'], h)].map(({ ref, ...p }) => p);
const logo = () => F('Logo', { align: 'center', gap: 8 }, [{ type: 'shape', name: 'Moon', shape: 'ellipse', width: 18, height: 18, fill: 'linear-gradient(135deg, #e8a25e, #b5561f)' }, T('moonbake', 'moonbake', { fontFamily: 'Fraunces', fontSize: 19, fontWeight: 600 })]);
const eyebrow = () => T('THE BREAD CLUB', 'THE BREAD CLUB', { color: CRUST, fontSize: 12, fontWeight: 700, letterSpacing: 2 });
const HEAD = 'A loaf every Saturday, kept for you.', SUB = 'Pick a plan, choose your loaf the night before, and skip the queue. Baked at 4am in Alfama, ready by 7.';
const HALFTONE = { look: { contrast: 15, filter: { amount: 100, colors: ['#2b1a12', '#f3d9b8'], kind: 'halftone', size: 38 } } };

const desktop = halftone => F('Bread club', { ref: 'page', width: 1280, clip: true, fill: PAPER, gap: 0, layout: 'column', x: 0, y: 0 }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between', padding: [22, 64] }, [logo(),
    F('Links', { gap: 32 }, ['Menu', 'Bread club', 'Visit us', 'Our story'].map(l => T(l, l, l === 'Bread club' ? { fontWeight: 600 } : {}))),
    pill('order', 'Order button', 'Order ahead', true, { padding: [11, 20] }, 14)]),
  F('Hero', { ref: 'hero', width: 'fill', align: 'center', gap: 56, padding: [48, 64, 72, 64] }, [
    F('Hero text', { ref: 'text', width: 'fill', gap: 22, layout: 'column' }, [eyebrow(),
      T('Headline', HEAD, { ref: 'head', fontFamily: 'Fraunces', fontSize: 64, fontWeight: 500, letterSpacing: -1.5, lineHeight: 1.02, width: 'fill' }),
      T('Intro', SUB, { ref: 'sub', color: MUTED, fontSize: 17, lineHeight: 1.55, width: 'fill' }),
      F('Buttons', { gap: 12 }, [pill('join', 'Join button', 'Join the club', true), pill('menu', 'Menu button', "See this week's menu", false)]),
      T('Rating', '★ 4.9  ·  1,200 members in Lisbon', { color: MUTED, fontSize: 13 })]),
    F('Hero photo', { ref: 'photo', width: 520, height: 440, clip: true, fill: '#e9dcc8', layout: 'column', radius: 24 }, [
      { type: 'image', name: 'Loaf', width: 'fill', height: 'fill', fit: 'cover', src: IMG('loaf'), ...(halftone ? HALFTONE : {}) }, oven(360)])]),
  F('Three ways to join', { ref: 'ways', width: 'fill', gap: 28, layout: 'column', padding: [24, 64, 88, 64] }, [
    F('Section head', { width: 'fill', align: 'end', justify: 'between' }, [T('Three ways to join', 'Three ways to join', { fontFamily: 'Fraunces', fontSize: 36, fontWeight: 500, letterSpacing: -0.6 }), T('Cancel or pause', 'Cancel or pause whenever you like.', { color: MUTED })]),
    F('Plans', { ref: 'plans', width: 'fill', align: 'stretch', gap: 24 }, PLANS(150))])]);

const phone = () => F('Bread club — Phone', { ref: 'phone', width: 402, height: 874, clip: true, fill: PAPER, gap: 0, layout: 'column', x: 1400, y: 0, device: 'iphone-16-pro', deviceFinish: 'desert' }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between', padding: [56, 20, 12, 20] }, [logo(), pill('porder', 'Order button', 'Order ahead', true, { padding: [8, 14] }, 13)]),
  F('Hero', { ref: 'phero', width: 'fill', align: 'stretch', gap: 20, layout: 'column', padding: [12, 20, 28, 20] }, [
    F('Hero text', { width: 'fill', gap: 14, layout: 'column' }, [eyebrow(),
      T('Headline', HEAD, { ref: 'phead', fontFamily: 'Fraunces', fontSize: 38, fontWeight: 500, letterSpacing: -0.8, lineHeight: 1.02, width: 'fill' }),
      T('Intro', SUB, { ref: 'psub', color: MUTED, fontSize: 15, lineHeight: 1.55, width: 'fill' }), pill('pjoin', 'Join button', 'Join the club', true)]),
    F('Hero photo', { width: 'fill', height: 230, clip: true, fill: '#e9dcc8', layout: 'column', radius: 18 }, [{ type: 'image', name: 'Loaf', width: 'fill', height: 'fill', fit: 'cover', src: IMG('loaf') }, oven(168)])]),
  F('Three ways to join', { width: 'fill', gap: 16, layout: 'column', padding: [8, 20, 32, 20] }, [
    T('Three ways to join', 'Three ways to join', { fontFamily: 'Fraunces', fontSize: 26, fontWeight: 500, letterSpacing: -0.6 }),
    F('Plans', { width: 'fill', align: 'stretch', gap: 14, layout: 'column' }, (([w, f, o]) => [f, w, o])(PLANS(110)))])]);

module.exports = { desktop, phone, cafe: () => plan('cafe', 'Café box', 'For cafés', '€79', 'rye', ['Twenty loaves at 6am', 'Croissants by the tray', 'Pause in August'], 150) };
