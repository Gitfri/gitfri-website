// merrowby's home page and its phone version as design layers, for the stills (shots-charcoal/stills.js, features.js).
// The films use the plainer home page in merrowby-canvas.js.
const IMG = n => `http://127.0.0.1:8123/img/${n}.webp`, INK = '#111111', SOFT = '#6b6b66', BLUE = '#2b6fd6', AMBER = '#f2c063', MIST = '#f6f5f2';
const T = (name, text, o = {}) => ({ type: 'text', name, text, color: INK, fontFamily: 'Inter Tight', fontSize: 15, ...o });
const F = (name, o, children) => ({ type: 'frame', name, width: 'hug', height: 'hug', layout: 'row', gap: 0, ...o, children });
const pill = (name, label, dark, o = {}, size = 16) => F(name, { fill: dark ? INK : '#f0f0ee', padding: [14, 24], radius: 999, ...o }, [T(label, label, { color: dark ? '#ffffff' : INK, fontSize: size, fontWeight: 600 })]);
const MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0v24H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7z" fill="#111111"/><path d="M12 1.5h5A5.5 5.5 0 0 1 22.500 7v10a5.500 5.500 0 0 1-5.500 5.500h-5z" fill="none" stroke="#111111" stroke-width="3"/></svg>';
const logo = () => F('Logo', { align: 'center', gap: 9 }, [{ type: 'shape', shape: 'svg', name: 'Mark', width: 20, height: 20, svg: MARK }, T('merrowby', 'merrowby', { fontSize: 20, fontWeight: 700, letterSpacing: -.7 })]);
const plan = (title, p, per, img, bullets, h, pop) => F(title, { width: 'fill', clip: true, fill: pop ? INK : MIST, layout: 'column', radius: 18 }, [
  { type: 'image', name: `${title} picture`, width: 'fill', height: h, fit: 'cover', src: IMG(img) },
  F('Body', { width: 'fill', gap: 10, layout: 'column', padding: 24 }, [
    F('Row', { width: 'fill', align: 'center', justify: 'between' }, [T(title, title, { color: pop ? AMBER : BLUE, fontSize: 17, fontWeight: 600 }), ...(pop ? [F('Badge', { fill: AMBER, padding: [4, 10], radius: 999 }, [T('Most picked', 'Most picked', { fontSize: 12, fontWeight: 600 })])] : [])]),
    T(p, p, { color: pop ? '#ffffff' : INK, fontSize: 48, fontWeight: 600, letterSpacing: -2, lineHeight: 1 }), T('per', per, { color: pop ? '#b9b9b4' : SOFT }),
    T(bullets[0], bullets.join('\n'), { color: pop ? '#ededea' : '#3b3b38', lineHeight: 1.7, list: 'bullet', width: 'fill' })])]);
const PLANS = h => [plan('Just me', '€0', 'for as long as you like', 'paint-sea', ['One week, one page', 'Your own notes'], h),
  plan('Small team', '€9', 'a person, each month', 'paint-field', ['A week everyone can see', 'See who has room'], h, true),
  plan('Everyone', '€14', 'a person, each month', 'paint-dawn', ['Single sign-on', 'Every team, one Monday'], h)];
const HEAD = 'One calm plan for the whole team.', SUB = 'Merrowby turns scattered to-dos into one week everyone can see. Three things on Monday, nothing on Friday.';
const desktop = halftone => F('Home', { width: 1280, clip: true, fill: '#ffffff', layout: 'column', x: 0, y: 0 }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between', padding: [20, 56] }, [logo(), F('Links', { gap: 30 }, ['Product', 'Teams', 'Helpers', 'Pricing'].map(l => T(l, l, { fontWeight: 500 }))), pill('Try button', 'Try merrowby', true, { padding: [10, 18] }, 15)]),
  F('Hero', { width: 'fill', align: 'center', gap: 56, padding: [44, 56, 64, 56] }, [
    F('Hero text', { width: 'fill', gap: 24, layout: 'column' }, [
      T('Headline', HEAD, { fontSize: 78, fontWeight: 600, letterSpacing: -3.8, lineHeight: .98, width: 'fill' }),
      T('Intro', SUB, { color: SOFT, fontSize: 18, lineHeight: 1.5, width: 'fill' }),
      F('Buttons', { gap: 8 }, [pill('Plan button', 'Plan this week', true), pill('Tour button', 'See a real week', false)])]),
    F('Hero picture', { width: 540, height: 460, clip: true, layout: 'column', radius: 24 }, [{ type: 'image', name: 'This week', width: 'fill', height: 'fill', fit: 'cover', src: IMG(halftone ? 'paint-sea' : 'mw-week'), ...(halftone ? { look: { contrast: 15, filter: { amount: 100, colors: ['#1d4e89', '#f4f1ea'], kind: 'halftone', size: 38 } } } : {}) }])]),
  F('Pricing', { width: 'fill', gap: 28, layout: 'column', padding: [8, 56, 72, 56] }, [
    F('Section head', { width: 'fill', align: 'end', justify: 'between' }, [T('One price a person', 'One price a person.', { fontSize: 42, fontWeight: 600, letterSpacing: -1.8 }), T('Quiet Fridays', 'Quiet Fridays included.', { color: SOFT })]),
    F('Plans', { width: 'fill', align: 'stretch', gap: 20 }, PLANS(120))])]);
const phone = () => F('Home — Phone', { width: 402, height: 874, clip: true, fill: '#ffffff', layout: 'column', x: 1400, y: 0, device: 'iphone-16-pro', deviceFinish: 'natural' }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between', padding: [58, 20, 12, 20] }, [logo(), pill('Try button', 'Try merrowby', true, { padding: [9, 15] }, 14)]),
  F('Hero', { width: 'fill', align: 'stretch', gap: 22, layout: 'column', padding: [14, 20, 28, 20] }, [
    F('Hero text', { width: 'fill', gap: 16, layout: 'column' }, [
      T('Headline', HEAD, { fontSize: 48, fontWeight: 600, letterSpacing: -2.2, lineHeight: .98, width: 'fill' }),
      T('Intro', 'One week everyone can see. Three things on Monday, nothing on Friday.', { color: SOFT, fontSize: 16, lineHeight: 1.5, width: 'fill' }), pill('Plan button', 'Plan this week', true)]),
    F('Hero picture', { width: 'fill', height: 290, clip: true, layout: 'column', radius: 20 }, [{ type: 'image', name: 'This week', width: 'fill', height: 'fill', fit: 'cover', src: IMG('mw-week') }])]),
  F('Pricing', { width: 'fill', gap: 16, layout: 'column', padding: [8, 20, 32, 20] }, [T('One price a person', 'One price a person.', { fontSize: 28, fontWeight: 600, letterSpacing: -1 }), F('Plans', { width: 'fill', align: 'stretch', gap: 12, layout: 'column' }, PLANS(90))])]);
const card = ({ img = 'mw-week', fill = MIST, h = 'One calm plan for the whole team.', ink = INK, soft = SOFT, tag = BLUE } = {}) => F('Team card', { x: 0, y: 0, width: 420, layout: 'column', fill, clip: true, padding: [0, 0, 12, 0] }, [
  { type: 'image', name: 'Photo', src: IMG(img), width: 'fill', height: 270, fit: 'cover' },
  F('Words', { layout: 'column', gap: 14, padding: 32, width: 'fill' }, [T('Eyebrow', 'For teams', { fontSize: 15, fontWeight: 600, color: tag }), T('Headline', h, { fontSize: 42, fontWeight: 600, lineHeight: 1, letterSpacing: -1.9, color: ink, width: 'fill' }), T('Intro', 'Free for teams of five.', { fontSize: 16, color: soft, width: 'fill' }),
    F('Join', { padding: [14, 24], radius: 999, fill: ink }, [T('Plan this week', 'Plan this week', { fontSize: 15, fontWeight: 600, color: fill.startsWith('#1') ? '#15131f' : '#ffffff' })])])]);
module.exports = { desktop, phone, card, schools: () => plan('Schools', '€3', 'a person, each month', 'paint-night', ['Term time only', 'Every class, one page'], 120), T, F, pill, logo, IMG, MARK };
