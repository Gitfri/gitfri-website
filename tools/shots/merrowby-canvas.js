// merrowby's home page as design layers (for studio.js).
const IMG = n => `http://127.0.0.1:8123/img/${n}.webp`, INK = '#111111', SOFT = '#6b6b66';
const T = (text, o = {}) => ({ type: 'text', name: text, text, color: INK, fontFamily: 'Inter Tight', fontSize: 16, ...o });
const F = (name, o, children) => ({ type: 'frame', name, width: 'hug', height: 'hug', layout: 'row', gap: 0, ...o, children });
const pill = (label, dark, size = 17) => F(label, { fill: dark ? INK : '#f0f0ee', padding: size > 15 ? [15, 24] : [10, 18], radius: 999 }, [T(label, { color: dark ? '#ffffff' : INK, fontSize: size, fontWeight: 600 })]);
const mark = () => F('Logo', { align: 'center', gap: 9 }, [{ type: 'shape', shape: 'svg', name: 'Mark', width: 20, height: 20, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0v24H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7z" fill="#111111"/><path d="M12 0h5a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7h-5z" fill="#bdbdb8"/></svg>' }, T('merrowby', { fontSize: 20, fontWeight: 600, letterSpacing: -.7 })]);
exports.desktop = () => F('Home', { width: 1280, clip: true, fill: '#ffffff', layout: 'column', x: 0, y: 0 }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between', padding: [18, 40] }, [mark(), F('Links', { gap: 28 }, ['Product', 'Teams', 'Helpers', 'Pricing'].map(l => T(l, { fontWeight: 500 }))), pill('Try merrowby', true, 15)]),
  F('Hero', { width: 'fill', layout: 'column', align: 'center', gap: 24, padding: [64, 40, 52, 40] }, [
    T('One calm plan for\nthe whole team.', { name: 'Headline', fontSize: 84, fontWeight: 600, letterSpacing: -4.2, lineHeight: 1, align: 'center' }),
    T('Merrowby turns scattered to-dos into one week everyone can see.', { name: 'Intro', color: '#3b3b38', fontSize: 18 }),
    F('Buttons', { gap: 8 }, [pill('Plan this week', true), pill('See a real week', false)])]),
  F('Pictures', { width: 'fill', gap: 18, padding: [0, 40, 48, 40] }, ['mw-week', 'mw-launch', 'mw-team'].map(n => ({ type: 'image', name: n, width: 'fill', height: 388, fit: 'cover', radius: 20, src: IMG(n) })))]);
