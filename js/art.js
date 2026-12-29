// All pictures are drawn here so they look the same on every device.
const svg = (body, box = '0 0 100 100') => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const eyes = (x1, x2, y, r = 4) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#22304f"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#22304f"/>`;
export const COLORS = { red: '#ec4141', blue: '#2f7fe8', yellow: '#ffcf2e', green: '#36b257', purple: '#8a55d7', orange: '#ff8a1f' };
const starPath = 'M50 8l12.500 27 29.500 3.500-21.800 20.200 5.800 29.300L50 73.500 24 88l5.800-29.300L8 38.500 37.500 35z';

export const things = {
  apple: () => svg(`<path d="M50 32c-10-9-36-6-36 22 0 22 16 38 27 38 4 0 6-2 9-2s5 2 9 2c11 0 27-16 27-38 0-28-26-31-36-22z" fill="#e8413c"/><path d="M50 32c0-9 2-16 7-22" stroke="#7a4a25" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 22c5-11 17-13 25-11-2 10-13 17-25 11z" fill="#4fb84d"/><ellipse cx="30" cy="50" rx="5" ry="10" fill="#fff" opacity=".45"/>`),
  banana: () => svg(`<path d="M22 14c-2 40 18 66 58 66 6 0 10-4 8-9-28-3-46-24-52-56-1-6-14-7-14-1z" fill="#ffd23b"/><path d="M29 24c4 30 22 50 50 52" stroke="#e8ac17" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 16l2-9h9l3 9z" fill="#7a5a25"/><circle cx="85" cy="76" r="5" fill="#7a5a25"/>`),
  strawberry: () => svg(`<path d="M50 94C28 82 12 58 16 38c3-13 20-15 34-9 14-6 31-4 34 9 4 20-12 44-34 56z" fill="#ef3f58"/><path d="M50 34L28 38l5-13-13-7 18-2L50 6l12 10 18 2-13 7 5 13z" fill="#43ad4b"/><g fill="#ffe08a"><circle cx="34" cy="50" r="3"/><circle cx="50" cy="48" r="3"/><circle cx="66" cy="50" r="3"/><circle cx="42" cy="64" r="3"/><circle cx="58" cy="64" r="3"/><circle cx="50" cy="78" r="3"/></g>`),
  carrot: () => svg(`<path d="M30 40c10-14 34-14 40 0 5 14-12 44-20 56-8-12-25-42-20-56z" fill="#ff8a1f"/><path d="M50 34C40 26 30 20 28 8c10 0 16 6 19 13 0-8 0-14 3-19 3 5 3 11 3 19 3-7 9-13 19-13-2 12-12 18-22 26z" fill="#43ad4b"/><path d="M34 50h12M54 60h11M42 74h9" stroke="#d96a08" stroke-width="4" stroke-linecap="round"/>`),
  cookie: () => svg(`<circle cx="50" cy="50" r="41" fill="#d99a4e"/><circle cx="50" cy="50" r="41" fill="none" stroke="#b97830" stroke-width="5"/><g fill="#5b3418"><circle cx="35" cy="34" r="7"/><circle cx="62" cy="30" r="6"/><circle cx="70" cy="54" r="7"/><circle cx="46" cy="55" r="6"/><circle cx="28" cy="62" r="6"/><circle cx="56" cy="76" r="7"/></g>`),
  fish: () => svg(`<path d="M68 50l26-23c4 14 4 32 0 46z" fill="#ff8a1f"/><ellipse cx="42" cy="50" rx="36" ry="27" fill="#ffa63d"/><path d="M42 23c8 16 8 38 0 54M58 27c6 14 6 32 0 46" stroke="#fff" stroke-width="7" fill="none"/><circle cx="24" cy="44" r="8" fill="#fff"/><circle cx="23" cy="44" r="4" fill="#22304f"/><path d="M12 60q8 5 14 0" stroke="#22304f" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  duck: () => svg(`<path d="M10 58c8 4 16 2 24-2 14-6 34-2 52-16 10 28-6 48-34 48S12 78 10 58z" fill="#ffd23b"/><circle cx="34" cy="34" r="22" fill="#ffd23b"/><path d="M16 32L0 38l16 8z" fill="#ff8a1f"/><circle cx="28" cy="29" r="4.500" fill="#22304f"/><path d="M46 66q16 10 28-8" stroke="#e8ac17" stroke-width="6" fill="none" stroke-linecap="round"/>`),
  cat: () => svg(`<path d="M16 12l22 16h24l22-16v44c0 22-16 34-34 34S16 78 16 56z" fill="#8d97ad"/><path d="M23 25l10 7-9 7zM77 25l-10 7 9 7z" fill="#f4a6b8"/>${eyes(35, 65, 52, 6)}<path d="M45 62h10l-5 6z" fill="#f07f98"/><path d="M50 68q-7 9-13 3M50 68q7 9 13 3" stroke="#22304f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4 58l18 4M4 72l18-3M96 58l-18 4M96 72l-18-3" stroke="#5d6780" stroke-width="3" stroke-linecap="round"/>`),
  star: () => svg(`<path d="${starPath}" fill="#ffcf2e" stroke="#f0a90f" stroke-width="5" stroke-linejoin="round"/>`),
  ball: () => svg(`<circle cx="50" cy="50" r="42" fill="#fff"/><path d="M50 8a42 42 0 0 1 36 21L50 50z" fill="#ec4141"/><path d="M86 71a42 42 0 0 1-36 21V50z" fill="#2f7fe8"/><path d="M14 71a42 42 0 0 1 0-42l36 21z" fill="#36b257"/><circle cx="50" cy="50" r="42" fill="none" stroke="#22304f" stroke-opacity=".25" stroke-width="4"/><circle cx="50" cy="50" r="9" fill="#ffcf2e"/>`),
  flower: () => svg(`<path d="M50 50v46" stroke="#36a34f" stroke-width="7" stroke-linecap="round"/><path d="M50 84c4-14 16-16 26-14-3 12-14 18-26 14z" fill="#4fc065"/><g fill="#f0639c"><circle cx="50" cy="18" r="15"/><circle cx="71" cy="33" r="15"/><circle cx="63" cy="57" r="15"/><circle cx="37" cy="57" r="15"/><circle cx="29" cy="33" r="15"/></g><circle cx="50" cy="39" r="13" fill="#ffcf2e"/>`),
  car: () => svg(`<path d="M6 68V54c0-6 4-9 10-10l12-3 11-15c2-3 5-4 8-4h18c4 0 7 2 9 5l9 15c8 1 12 5 12 12v14z" fill="#2f7fe8"/><path d="M38 41l8-11h8v11zM60 30h6l7 11H60z" fill="#d9f0ff"/><circle cx="28" cy="70" r="13" fill="#22304f"/><circle cx="74" cy="70" r="13" fill="#22304f"/><circle cx="28" cy="70" r="5" fill="#dfe6f2"/><circle cx="74" cy="70" r="5" fill="#dfe6f2"/><circle cx="90" cy="54" r="4" fill="#ffe08a"/>`),
  balloon: (c = COLORS.red) => svg(`<path d="M50 72q-10 10 0 24" stroke="#8792a8" stroke-width="3" fill="none"/><path d="M50 4c20 0 32 15 32 32 0 19-16 32-32 32S18 55 18 36C18 19 30 4 50 4z" fill="${c}"/><path d="M43 74l7-9 7 9z" fill="${c}"/><ellipse cx="36" cy="26" rx="6" ry="10" fill="#fff" opacity=".5" transform="rotate(20 36 26)"/>`),
  hat: () => svg(`<path d="M50 8L20 82h60z" fill="#8a55d7"/><path d="M41 31l20 4M33 50l37 6M26 68l50 7" stroke="#ffcf2e" stroke-width="8"/><circle cx="50" cy="10" r="9" fill="#f0639c"/><rect x="12" y="78" width="76" height="13" rx="6.500" fill="#f0639c"/>`),
};

// Viddy, the play-button friend
export const viddy = () => svg(`<g class="viddy"><path d="M58 24Q62 8 78 8" stroke="#17315c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="80" cy="9" r="8" fill="#ff7a59"/><path d="M30 25c0-9 9-14 17-9l55 34c8 5 8 15 0 20l-55 34c-8 5-17 0-17-9z" fill="#ffcf2e" stroke="#f0a90f" stroke-width="4"/><g class="blink"><circle cx="50" cy="52" r="10" fill="#fff"/><circle cx="76" cy="52" r="10" fill="#fff"/>${eyes(52, 74, 53, 5)}</g><path d="M50 69q12 13 25 0z" fill="#a8323e"/><circle cx="41" cy="68" r="5" fill="#ff9f7a"/></g>`, '14 0 104 116');

const planet = (c, d, inner) => svg(`<circle cx="50" cy="50" r="38" fill="${c}"/><path d="M50 88a38 38 0 0 0 34-55c-2 30-24 46-54 49a38 38 0 0 0 20 6z" fill="${d}"/><path d="M14 62C-6 76 4 84 50 68s54-40 34-38" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/><g transform="translate(25 23) scale(.5)">${inner}</g>`);
const inside = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
export const worldIcon = {
  songs: planet('#ff7a59', '#db5636', `<path d="M36 76V20l46-10v56" stroke="#fff" stroke-width="10" fill="none" stroke-linejoin="round"/><ellipse cx="25" cy="78" rx="16" ry="12" fill="#fff"/><ellipse cx="71" cy="68" rx="16" ry="12" fill="#fff"/>`),
  animals: planet('#39b56a', '#23894b', inside(things.cat())),
  numbers: planet('#ffc02e', '#dd960d', `<g fill="#17315c"><rect x="6" y="56" width="24" height="36" rx="5"/><rect x="38" y="32" width="24" height="60" rx="5"/><rect x="70" y="8" width="24" height="84" rx="5"/></g>`),
  letters: planet('#2f9be8', '#1674bb', `<circle cx="28" cy="30" r="22" fill="#ffcf2e"/><rect x="54" y="8" width="40" height="40" rx="6" fill="#fff"/><path d="M50 54l26 40H24z" fill="#ff7a59"/>`),
  stories: planet('#e8609a', '#bd3b74', `<path d="M50 24C36 12 18 12 4 18v62c14-6 32-6 46 6 14-12 32-12 46-6V18c-14-6-32-6-46 6z" fill="#fff"/><path d="M50 24v62" stroke="#e8609a" stroke-width="6"/>`),
  move: planet('#ff9430', '#d86d0c', `<circle cx="50" cy="14" r="13" fill="#fff"/><path d="M12 22l38 20 38-20M50 40v26M50 64L26 94M50 64l26 28" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  science: planet('#7a5cd6', '#573bae', `<path d="M50 2c20 16 24 40 18 66H32C26 42 30 18 50 2z" fill="#fff"/><circle cx="50" cy="36" r="10" fill="#2f9be8"/><path d="M31 48L14 74l18-4zM69 48l17 26-18-4z" fill="#ff7a59"/><path d="M40 72h20L50 98z" fill="#ffcf2e"/>`),
};

const line = (d, w = 11) => svg(`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
export const icon = {
  play: svg('<path d="M30 18c0-6 6-9 11-6l44 31c5 3 5 11 0 14L41 88c-5 3-11 0-11-6z" fill="currentColor"/>'),
  pause: svg('<rect x="20" y="14" width="22" height="72" rx="8" fill="currentColor"/><rect x="58" y="14" width="22" height="72" rx="8" fill="currentColor"/>'),
  home: svg('<path d="M50 10L8 48h12v36c0 4 3 6 6 6h16V64h16v26h16c3 0 6-2 6-6V48h12z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>'),
  up: line('M18 64l32-32 32 32', 15), down: line('M18 36l32 32 32-32', 15),
  next: svg('<path d="M14 20c0-5 5-8 9-5l40 28c5 3 5 10 0 14L23 85c-4 3-9 0-9-5z" fill="currentColor"/><rect x="72" y="14" width="15" height="72" rx="7" fill="currentColor"/>'),
  sound: svg('<path d="M10 36h18l24-20v68L28 64H10z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><path d="M66 36q10 14 0 28M78 24q20 26 0 52" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>'),
  lock: svg('<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="currentColor" stroke-width="11"/><rect x="16" y="44" width="68" height="48" rx="12" fill="currentColor"/><circle cx="50" cy="66" r="8" fill="#ffcf2e"/>'),
  plus: line('M50 16v68M16 50h68', 17), minus: line('M16 50h68', 17), equals: line('M18 34h64M18 66h64', 15),
  ask: line('M32 34c0-24 38-24 38 0 0 16-20 16-20 32M50 86v.1', 14),
};
