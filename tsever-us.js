import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  set,
  update,
  onValue
} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBmq0Uvqo80sLKfF-G0cDu3MsY7_9ENz3k",
  authDomain: "us-tsevershulegchiin-chat.firebaseapp.com",
  databaseURL: "https://us-tsevershulegchiin-chat-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "us-tsevershulegchiin-chat",
  storageBucket: "us-tsevershulegchiin-chat.firebasestorage.app",
  messagingSenderId: "513659178965",
  appId: "1:513659178965:web:90feb2582d9a61b547f75c",
  measurementId: "G-CTPSMHDH1C"
};

const fbApp = initializeApp(firebaseConfig);
const db = getDatabase(fbApp);

const APP_STORAGE_KEY = 'tsever_us_data_v2';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'PP Тунадас шүүгч',
    model: 'PP-5M',
    category: 'pre',
    desc: 'Зэв, элс, жижиг хэсгүүдийг шүүнэ.',
    removes: ['Зэв', 'Элс', 'Жижиг хэсэг'],
    lifespanMonths: 3,
    price: 25000,
    icon: '🧶',
    specs: [
      'Анхан шатны цэвэрлэгч',
      '5 микроны нарийвчлалтай шүүлтүүр',
      'Зэв, элс, жижиг хэсгүүдийг арилгана',
      'RO систем дээр эхний шатанд ашиглагдана'
    ],
    compatible: 'Бүх RO цэвэрлэгч систем, Undersink систем',
    replacement: '3 сарын дараа шинээр сольно уу.'
  },
  {
    id: 'p2',
    name: 'GAC Granular Carbon шүүлтүүр',
    model: 'GAC-10',
    category: 'pre',
    desc: 'Хлор, химийн бодис, үнэр, өнгийг арилгана.',
    removes: ['Хлор', 'Үнэр', 'Өнгө'],
    lifespanMonths: 6,
    price: 22000,
    icon: '🖤',
    specs: [
      'Granular Carbon шүүлтүүр',
      'Хлор, химийн бодисыг арилгана',
      'Усны өнгө, үнэрийг арилгана',
      'RO систем дээр 2-р шатанд ашиглагдана'
    ],
    compatible: 'Бүх RO цэвэрлэгч, Undersink систем',
    replacement: '6 сарын дараа сольно уу. Шаардлагатай бол эрт солих боломжтой.'
  },
  {
    id: 'p3',
    name: 'CTO Carbon Block шүүлтүүр',
    model: 'CTO-10',
    category: 'pre',
    desc: 'Хлор, өнгө, үнэр, органик бодисыг шүүнэ.',
    removes: ['Хлор', 'Өнгө', 'Үнэр', 'Органик бодис'],
    lifespanMonths: 6,
    price: 25000,
    icon: '🔲',
    specs: [
      'Carbon Block шүүлтүүр',
      'Хлор, өнгө, үнэрийг арилгана',
      'Органик бодис, пестицидийг шүүнэ',
      'RO систем дээр 3-р шатанд ашиглагдана'
    ],
    compatible: 'Бүх RO цэвэрлэгч систем',
    replacement: '6 сарын дараа сольно уу. Солихын өмнө системийг цэвэрлэнэ үү.'
  },
  {
    id: 'p4',
    name: 'RO мембран 75 GPD',
    model: 'RO-75',
    category: 'ro',
    desc: 'Хүнд металл, вирус, бактери, давсыг шүүнэ.',
    removes: ['Хүнд металл', 'Бактери', 'Вирус', 'Давс'],
    lifespanMonths: 24,
    price: 180000,
    icon: '🧪',
    specs: [
      'RO Reverse Osmosis мембран',
      '0.0001 микроны нарийвчлал',
      'Хүнд металл, вирус, бактерийг шүүнэ',
      'Давс, хольцыг арилгана'
    ],
    compatible: '75 GPD RO цэвэрлэгч систем',
    replacement: '24 сарын дараа сольно уу. Мастер суурилуулж өгнө.'
  },
  {
    id: 'p5',
    name: 'Post-Carbon Inline T33',
    model: 'T33',
    category: 'ro',
    desc: 'Усны амт, үнэрийг сайжруулна.',
    removes: ['Амт', 'Үнэр'],
    lifespanMonths: 12,
    price: 28000,
    icon: '🧴',
    specs: [
      'Post-Carbon Inline шүүлтүүр',
      'Усны амт, үнэрийг сайжруулна',
      'RO мембраны дараах сүүлийн шатанд ашиглагдана',
      'Усыг цэвэр, амттай болгоно'
    ],
    compatible: 'T33 inline холболттой RO систем',
    replacement: '12 сарын дараа сольно уу.'
  },
  {
    id: 'p6',
    name: 'Alkaline Mineral шүүлтүүр',
    model: 'ALK-10',
    category: 'mineral',
    desc: 'Эрдэс бодис нэмж, pH-ийг тохируулна.',
    removes: [],
    lifespanMonths: 12,
    price: 35000,
    icon: '⛰️',
    specs: [
      'Alkaline Mineral шүүлтүүр',
      'Эрдэс бодис нэмнэ',
      'pH-ийг тохируулна, эрүүл мэндэд ашигтай',
      'RO цэвэрлэгчийн сүүлийн шатанд ашиглагдана'
    ],
    compatible: 'ALK-10 төрлийн RO систем',
    replacement: '12 сарын дараа сольно уу.'
  },
  {
    id: 'p7',
    name: 'UV Sterilizer ламп',
    model: 'UV-11W',
    category: 'mineral',
    desc: 'Бактери, вирусийг UV туяагаар устгана.',
    removes: ['Бактери', 'Вирус'],
    lifespanMonths: 12,
    price: 65000,
    icon: '💡',
    specs: [
      'UV Sterilizer ламп',
      'Бактери, вирусийг UV туяагаар устгана',
      'Химийн бодисгүй цэвэрлэгээ',
      'RO систем дээр сүүлийн шатанд ашиглагдана'
    ],
    compatible: 'UV-11W ламптай бүх цэвэрлэгч систем',
    replacement: '12 сарын дараа лампаа сольно уу.'
  },
  {
    id: 'p8',
    name: 'UF Hollow Fiber мембран',
    model: 'UF-0.01',
    category: 'ro',
    desc: '0.01 микроны нарийвчлалтай, бактерийг шүүнэ.',
    removes: ['Бактери', 'Лайр'],
    lifespanMonths: 24,
    price: 120000,
    icon: '🕸️',
    specs: [
      'UF Hollow Fiber мембран',
      '0.01 микроны нарийвчлал',
      'Бактери, лайрыг арилгана',
      'RO эсвэл UF цэвэрлэгч системд ашиглагдана'
    ],
    compatible: 'UF-0.01 мембрантай цэвэрлэгч',
    replacement: '24 сарын дараа сольно уу. Мастер суурилуулж өгнө.'
  },
  {
    id: 'p9',
    name: 'Water Pitcher Filter',
    model: 'WP-1L',
    category: 'pre',
    desc: 'Лонхон шүүлтүүр, хлор, өнгийг арилгана.',
    removes: ['Хлор', 'Өнгө'],
    lifespanMonths: 2,
    price: 45000,
    icon: '🥛',
    specs: [
      'Лонхон шүүлтүүрийн сэлбэг',
      '1 литрийн багтаамж',
      'Хлор, өнгийг арилгана',
      'Гэртээ ашиглахад тохиромжтой'
    ],
    compatible: 'WP-1L төрлийн лонх',
    replacement: '2 сарын дараа сольно уу.'
  },
  {
    id: 'p10',
    name: 'Шүршүүрийн хлор шүүлтүүр',
    model: 'SH-10',
    category: 'accessory',
    desc: 'Шүршүүрийн хлор, өнгийг арилгаж, арьсанд зөөлөн болгоно.',
    removes: ['Хлор', 'Өнгө'],
    lifespanMonths: 3,
    price: 38000,
    icon: '🚿',
    specs: [
      'Шүршүүрийн хлор шүүлтүүр',
      'Хлор, өнгийг арилгана',
      'Арьс, үсэнд зөөлөн',
      'Шүршүүрийн толгойд холбогдоно'
    ],
    compatible: 'Стандарт шүршүүрийн систем',
    replacement: '3 сарын дараа сольно уу.'
  },
  {
    id: 'p11',
    name: 'Whole-House Pre-Filter',
    model: 'WH-20',
    category: 'accessory',
    desc: 'Гэрийн бүх усны орцыг эхлээд цэвэрлэдэг том шүүлтүүр.',
    removes: ['Зэв', 'Элс', 'Жижиг хэсэг'],
    lifespanMonths: 6,
    price: 95000,
    icon: '🏠',
    specs: [
      'Whole-House Pre-Filter',
      'Гэрийн бүх усны орцыг цэвэрлэнэ',
      'Зэв, элс, жижиг хэсгүүдийг арилгана',
      'Гэрийн хэрэглээнд зориулсан'
    ],
    compatible: 'WH-20 төрлийн гэрийн системүүд',
    replacement: '6 сарын дараа сольно уу. Мастер суурилуулж өгнө.'
  },
  {
    id: 'p12',
    name: 'Smart TDS Meter/Kit',
    model: 'TDS-01',
    category: 'accessory',
    desc: 'Усан дахь хольцын түвшинг хэмжиж мэдэгдэнэ.',
    removes: [],
    lifespanMonths: 36,
    price: 55000,
    icon: '📊',
    specs: [
      'Smart TDS Meter/Kit',
      'Усан дахь хольцын түвшинг хэмжинэ',
      'Цэвэрлэгээний түвшинг харуулна',
      'Шүүлтүүр солих шийдвэрт тусална'
    ],
    compatible: 'TDS-01 төрлийн систем',
    replacement: '36 сарын дараа сольно уу. Техникч шалгаж өгнө.'
  }
];

const PHOTO_OVERRIDES = {};

function productArt(p) {
  let n = 0, defs = '';
  const grad = (c, vertical) => {
    const id = 'g' + (n++);
    defs += '<linearGradient id="' + id + '" ' + (vertical ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" x2="1"') + '>' +
      '<stop offset="0" stop-color="' + c[0] + '"/><stop offset=".4" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient>';
    return 'url(#' + id + ')';
  };
  const R = (x, y, w, h, fill, r, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" ' + (extra || '') + '/>';
  const WHITE = ['#ffffff', '#eef2f7', '#aebacb'], CARBON = ['#6b7280', '#1f2937', '#030712'],
    BLUE = ['#7dd3fc', '#0ea5e9', '#0369a1'], GLASS = ['#f0f9ff', '#bae6fd', '#60a5fa'],
    STEEL = ['#f3f4f6', '#9ca3af', '#4b5563'], GREEN = ['#a7f3d0', '#10b981', '#047857'];
  const gloss = (x, y, h) => R(x + 9, y + 10, 7, h - 20, '#fff', 3.5, 'opacity=".5"');
  const dots = (x, y, w, h, color, count, seed) => {
    let s = '', a = seed || 7;
    for (let i = 0; i < count; i++) {
      a = (a * 9301 + 49297) % 233280;
      const px = x + 6 + (a / 233280) * (w - 12);
      a = (a * 9301 + 49297) % 233280;
      const py = y + 6 + (a / 233280) * (h - 12);
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (1.6 + (i % 3) * 0.7) + '" fill="' + color + '"/>';
    }
    return s;
  };
  const cart = (o) => {
    const w = o.w || 72, h = o.h || 190, x = 200 - w / 2, y = 150 - h / 2 - 6;
    let s = R(x, y, w, h, grad(o.c), 12);
    if (o.pat === 'lines') for (let i = 0; i < h; i += 5) s += R(x, y + i, w, 1.4, '#94a3b8', 0, 'opacity=".35"');
    if (o.pat === 'dots') s += dots(x, y, w, h, o.dot || '#111827', 70, 11);
    if (o.pat === 'fibres') for (let i = 8; i < w - 4; i += 6) s += R(x + i, y + 14, 1.6, h - 28, '#64748b', 1, 'opacity=".4"');
    if (o.label) s += R(x, y + h * 0.38, w, h * 0.24, o.label, 0) + '<text x="200" y="' + (y + h * 0.38 + h * 0.15) + '" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">' + p.model + '</text>';
    s += gloss(x, y, h);
    const cap = o.cap || BLUE;
    s += R(x - 4, y - 10, w + 8, 20, grad(cap), 6) + R(x - 4, y + h - 10, w + 8, 20, grad(cap), 6);
    if (o.nub) s += R(196, y - 24, 8, 16, grad(STEEL), 2) + R(196, y + h + 8, 8, 16, grad(STEEL), 2);
    return s;
  };

  let body = '';
  switch (p.id) {
    case 'p1': body = cart({ c: WHITE, pat: 'lines', cap: BLUE }); break;
    case 'p2': body = cart({ c: GLASS, pat: 'dots', cap: STEEL }); break;
    case 'p3': body = cart({ c: CARBON, cap: WHITE }); break;
    case 'p4': body = cart({ c: WHITE, w: 60, h: 210, cap: CARBON, label: '#0284C7' }); break;
    case 'p5': body = cart({ c: GLASS, w: 46, h: 130, pat: 'dots', dot: '#0f172a', cap: BLUE, nub: true }); break;
    case 'p6': body = cart({ c: ['#ecfdf5', '#d1fae5', '#6ee7b7'], pat: 'dots', dot: '#f8fafc', cap: GREEN }); break;
    case 'p8': body = cart({ c: WHITE, w: 66, h: 200, pat: 'fibres', cap: BLUE }); break;
    case 'p7':
      body = '<circle cx="200" cy="140" r="78" fill="#a78bfa" opacity=".18"/><circle cx="200" cy="140" r="52" fill="#c4b5fd" opacity=".25"/>' +
        R(184, 48, 32, 190, grad(['#f5f3ff', '#c4b5fd', '#7c3aed']), 16) + R(190, 60, 6, 166, '#fff', 3, 'opacity=".7"') +
        R(176, 226, 48, 26, grad(STEEL), 5) + R(176, 40, 48, 14, grad(STEEL), 5) + R(196, 252, 8, 16, grad(STEEL), 2);
      break;
    case 'p9':
      body = '<path d="M150 70 L250 70 L262 235 Q262 252 245 252 L155 252 Q138 252 138 235 Z" fill="' + grad(GLASS) + '" opacity=".92"/>' +
        '<path d="M141 160 L259 160 L262 235 Q262 252 245 252 L155 252 Q138 252 138 235 Z" fill="#38bdf8" opacity=".5"/>' +
        '<path d="M258 95 Q312 95 312 150 Q312 205 256 205" fill="none" stroke="#0ea5e9" stroke-width="14" stroke-linecap="round"/>' +
        R(144, 54, 112, 20, grad(BLUE), 8) + R(188, 44, 24, 14, grad(BLUE), 5) + R(160, 82, 7, 150, '#fff', 3, 'opacity=".55"');
      break;
    case 'p10':
      body = '<ellipse cx="200" cy="105" rx="92" ry="30" fill="' + grad(STEEL) + '"/><ellipse cx="200" cy="100" rx="82" ry="22" fill="#e5e7eb"/>' + dots(130, 88, 140, 24, '#6b7280', 22, 3) +
        R(190, 128, 20, 62, grad(STEEL), 6) + R(176, 186, 48, 48, grad(WHITE), 10) + R(176, 206, 48, 10, '#10b981', 0, 'opacity=".9"') + R(172, 232, 56, 12, grad(STEEL), 5);
      break;
    case 'p11':
      body = R(146, 100, 108, 150, grad(GLASS), 14) + R(160, 112, 8, 126, '#fff', 4, 'opacity=".55"') + R(146, 190, 108, 60, '#38bdf8', 14, 'opacity=".4"') +
        R(132, 76, 136, 34, grad(STEEL), 8) + R(100, 84, 36, 18, grad(STEEL), 5) + R(264, 84, 36, 18, grad(STEEL), 5) + R(192, 56, 16, 24, '#ef4444', 4) + R(138, 246, 124, 12, grad(STEEL), 4);
      break;
    case 'p12':
      body = R(176, 40, 48, 214, grad(WHITE), 20) + R(176, 40, 48, 40, grad(CARBON), 20) + R(184, 96, 32, 54, '#0f172a', 5) +
        '<text x="200" y="130" font-family="monospace" font-size="19" font-weight="700" fill="#34d399" text-anchor="middle">023</text>' +
        '<text x="200" y="110" font-family="Arial,sans-serif" font-size="8" fill="#94a3b8" text-anchor="middle">TDS ppm</text>' +
        '<circle cx="200" cy="184" r="9" fill="#0ea5e9"/>' + R(190, 254, 20, 22, grad(STEEL), 3) + gloss(176, 90, 150);
      break;
    default: body = cart({ c: WHITE, cap: BLUE });
  }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs>' +
    '<radialGradient id="bg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbeafe"/></radialGradient>' + defs + '</defs>' +
    '<rect width="400" height="300" fill="url(#bg)"/>' +
    '<ellipse cx="200" cy="270" rx="95" ry="10" fill="#0f172a" opacity=".16"/>' + body +
    '<text x="200" y="292" font-family="Arial,sans-serif" font-size="12" font-weight="600" fill="#64748b" text-anchor="middle">' + p.model + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const HAS_PHOTO = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p10', 'p11'];
PRODUCTS.forEach(p => {
  p.image = productArt(p);
  p.photo = PHOTO_OVERRIDES[p.id] || (HAS_PHOTO.indexOf(p.id) > -1 ? 'images/' + p.id + '.webp' : null);
});

function flowFxHTML() {
  let s = '<div class="flow-fx" aria-hidden="true"><span class="flow-wave"></span>';
  for (let i = 0; i < 6; i++) s += '<i class="dr dirty" style="--d:' + (i * 0.3).toFixed(2) + 's;--y:' + (34 + (i * 37) % 36) + '%"></i>';
  for (let i = 0; i < 6; i++) s += '<i class="dr clean" style="--d:' + (i * 0.3 + 0.45).toFixed(2) + 's;--y:' + (34 + (i * 29) % 36) + '%"></i>';
  return s + '<b class="spark s1">✦</b><b class="spark s2">✦</b><b class="spark s3">✦</b></div>';
}

function imgTag(p, cls, alt) {
  if (!p.photo) return '<img class="' + cls + ' is-art" src="' + p.image + '" alt="' + (alt || '') + '">';
  return '<img class="' + cls + '" src="' + p.photo + '" data-art="' + p.image + '" alt="' + (alt || '') + '" loading="lazy">';
}
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && t.dataset && t.dataset.art && !t.dataset.fell) {
    t.dataset.fell = '1';
    t.classList.add('is-art');
    t.src = t.dataset.art;
  }
}, true);
document.addEventListener('load', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && t.classList.contains('p-img')) t.classList.add('loaded');
}, true);

const DISTRICT_FULL = {
  bzd: 'Баянзүрх дүүрэг',
  kud: 'Хан-Уул дүүрэг',
  sbd: 'Сүхбаатар дүүрэг',
  bgd: 'Багануур дүүрэг',
  cd: 'Чингэлтэй дүүрэг',
  shd: 'Сонгинохайрхан дүүрэг'
};

let pendingCheckout = false;

let state = {
  cart: [],
  orders: [],
  families: [],
  view: 'customer',
  section: 'home',
  smsTarget: null,
  theme: 'light',
  users: [],
  messages: [],
  reviews: [],
  currentUserId: null,
  adminTab: 'families',
  chatUserId: null
};
const SESSION_KEY = 'tsever_session';

function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function parseISODate(iso) {
  return new Date(iso + 'T00:00:00');
}

function addMonthsISO(iso, months) {
  const d = parseISODate(iso);
  d.setMonth(d.getMonth() + months);
  return toISODate(d);
}

function loadState() {
  state.theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.cart = parsed.cart || [];
      state.orders = parsed.orders || [];
      state.families = parsed.families || [];
      state.theme = parsed.theme || state.theme;
      state.users = parsed.users || [];
      state.messages = parsed.messages || [];
      state.reviews = parsed.reviews || [];
    }
  } catch (e) {
    console.error('Load error', e);
  }
  applyTheme();
  seedAdmin();
  state.currentUserId = sessionStorage.getItem(SESSION_KEY) || null;
  seedFamilies();
}

function saveState() {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify({
      cart: state.cart,
      orders: state.orders,
      families: state.families,
      users: state.users,
      messages: state.messages,
      reviews: state.reviews,
      theme: state.theme
    }));
  } catch (e) {
    console.error('Save error', e);
    showToast('Хадгалах зай дүүрсэн байна. Жижиг зураг ашиглана уу.');
  }
}

/* ---------- Firebase Realtime Sync for Chat & Users ---------- */
function syncUserToFirebase(user) {
  if (!user || !user.id) return;
  set(ref(db, 'users/' + user.id), {
    id: user.id,
    role: user.role,
    name: user.name,
    phone: user.phone || '',
    username: user.username
  }).catch(err => console.error('Firebase user sync error:', err));
}

function initFirebaseChatListener() {
  // Sync registered users so Admin sees new users from other devices/browsers
  onValue(ref(db, 'users'), (snap) => {
    const val = snap.val();
    if (!val) return;
    const remoteUsers = Object.values(val);
    remoteUsers.forEach(ru => {
      const idx = state.users.findIndex(u => u.id === ru.id);
      if (idx > -1) {
        state.users[idx] = { ...state.users[idx], ...ru };
      } else {
        state.users.push(ru);
      }
    });
    saveState();
    const u = currentUser();
    if (u && u.role === 'admin') renderAdminChat(true);
  });

  // Real-time messages listener
  let initialized = false;
  onValue(ref(db, 'messages'), (snap) => {
    const val = snap.val();
    const prevCount = state.messages.length;
    const list = val
      ? Object.values(val).sort((a, b) => (a.ts || 0) - (b.ts || 0))
      : [];

    state.messages = list;
    saveState();

    const u = currentUser();
    if (initialized && u && list.length > prevCount) {
      const latest = list[list.length - 1];
      if (u.role === 'admin' && latest.from === 'user') {
        showToast('Шинэ хэрэглэгчийн зурвас ирлээ!');
      } else if (u.role === 'user' && latest.userId === u.id && latest.from === 'admin' && state.section !== 'chat') {
        showToast('Админаас шинэ зурвас ирлээ');
      }
    }
    initialized = true;
    refreshLive();
  });
}

function applyTheme() {
  document.body.classList.remove('theme-light', 'theme-dark');
  document.body.classList.add('theme-' + state.theme);
  const mini = document.getElementById('themeMini');
  if (mini) mini.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  const sun = document.querySelector('.theme-icon.sun');
  const moon = document.querySelector('.theme-icon.moon');
  if (sun && moon) {
    sun.style.display = state.theme === 'dark' ? 'none' : 'inline-block';
    moon.style.display = state.theme === 'dark' ? 'inline-block' : 'none';
  }
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme();
  saveState();
}

function seedFamilies() {
  if (state.families.length > 0) return;

  const sample = [
    { name: 'Бат-Эрдэнэ Г.', phone: '+976 9911-2233', district: 'bzd', address: '13-р хороолол, Шинэ байшин, 45 тоот', filter: 'RO мембран 75 GPD (RO-75)', installDate: '2026-06-01', lifespanMonths: 3 },
    { name: 'Сарангэрэл М.', phone: '+976 8855-6677', district: 'kud', address: '7-р хороолол, 12 тоот', filter: 'CTO Carbon Block шүүлтүүр (CTO-10)', installDate: '2026-08-01', lifespanMonths: 3 },
    { name: 'Ганзориг Б.', phone: '+976 7711-3344', district: 'sbd', address: '1-р хороо, Сүхбаатарын талбай, 8 тоот', filter: 'PP Тунадас шүүгч (PP-5M)', installDate: '2026-09-05', lifespanMonths: 3 },
    { name: 'Должин Э.', phone: '+976 9999-1122', district: 'bzd', address: '25-р хороолол, 301 тоот', filter: 'Alkaline Mineral шүүлтүүр (ALK-10)', installDate: '2026-10-10', lifespanMonths: 2 },
    { name: 'Мөнхцэцэг О.', phone: '+976 8811-5566', district: 'cd', address: '5-р хороо, 7 тоот', filter: 'Post-Carbon Inline T33 (T33)', installDate: '2026-11-05', lifespanMonths: 1 },
    { name: 'Хулан Д.', phone: '+976 7755-9900', district: 'kud', address: '14-р хороо, 22 тоот', filter: 'Whole-House Pre-Filter (WH-20)', installDate: '2026-11-01', lifespanMonths: 6 },
    { name: 'Тэмүүлэн А.', phone: '+976 9922-4466', district: 'sbd', address: '3-р хороо, Академикийн гудамж, 15 тоот', filter: 'UV Sterilizer ламп (UV-11W)', installDate: '2026-12-01', lifespanMonths: 12 },
    { name: 'Золзаяа Н.', phone: '+976 8877-3311', district: 'shd', address: '9-р хороо, 40 тоот', filter: 'GAC Granular Carbon шүүлтүүр (GAC-10)', installDate: '2026-10-01', lifespanMonths: 24 }
  ];

  state.families = sample.map(s => ({
    ...s,
    expiryDate: addMonthsISO(s.installDate, s.lifespanMonths),
    id: 'fam_' + Math.random().toString(36).slice(2)
  }));

  saveState();
}

function getStatus(family) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = parseISODate(family.expiryDate);
  const diffDays = Math.round((expiry - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { status: 'expired', label: 'Хугацаа дууссан', days: Math.abs(diffDays), class: 'status-expired' };
  if (diffDays <= 30) return { status: 'expiring', label: 'Удахгүй дуусах', days: diffDays, class: 'status-expiring' };
  return { status: 'active', label: 'Хэвийн', days: diffDays, class: 'status-active' };
}

function formatPrice(n) {
  return n.toLocaleString('en-US') + '₮';
}

function getProduct(id) { return PRODUCTS.find(p => p.id === id); }

/* ---------- Cart ---------- */

function flyToCart(srcEl) {
  try {
    const card = srcEl && srcEl.closest ? srcEl.closest('.product-card') : null;
    const img = card && card.querySelector('.product-image-container img');
    const target = document.querySelector('.cart-icon');
    if (!img || !target || !img.animate) return;
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    const f = document.createElement('img');
    f.src = img.currentSrc || img.src;
    f.className = 'fly-img';
    f.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;';
    document.body.appendChild(f);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const an = f.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 0.95 },
      { transform: 'translate(' + dx * 0.6 + 'px,' + (dy * 0.6 - 60) + 'px) scale(.45)', opacity: 0.9, offset: 0.6 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.05)', opacity: 0.2 }
    ], { duration: 750, easing: 'cubic-bezier(.5,0,.75,.4)' });
    an.onfinish = () => f.remove();
  } catch (e) {}
}

function bumpCart() {
  const b = document.querySelector('.cart-btn');
  if (!b) return;
  b.classList.remove('bump');
  void b.offsetWidth;
  b.classList.add('bump');
}

function addToCart(productId, qty = 1, srcEl) {
  const product = getProduct(productId);
  if (!product) return;
  if (srcEl) flyToCart(srcEl);
  const existing = state.cart.find(i => i.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, qty });
  }
  saveState();
  renderCartCount();
  renderOrderSummary();
  renderCartDrawer();
  setTimeout(bumpCart, srcEl ? 600 : 0);
  showToast(product.name + ' сагсанд нэмэгдлээ');
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.productId !== productId);
  saveState();
  renderCartCount();
  renderCartDrawer();
  renderOrderSummary();
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveState();
  renderCartCount();
  renderCartDrawer();
  renderOrderSummary();
}

function clearCart() {
  if (!state.cart.length) return;
  state.cart = [];
  saveState();
  renderCartCount();
  renderCartDrawer();
  renderOrderSummary();
  showToast('Сагс хоосорлоо');
}

function cartTotal() {
  return state.cart.reduce((sum, item) => {
    const p = getProduct(item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCartCount() {
  const el = document.getElementById('cartCount');
  if (!el) return;
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  el.textContent = totalQty;
  el.style.display = totalQty > 0 ? 'flex' : 'none';
}

function cartItemHTML(p, item, showPrice) {
  return '<div class="cart-item-thumb">' + imgTag(p, 'p-img', '') + '</div>' +
    '<div class="cart-item-info">' +
    '<div class="cart-item-name">' + p.name + ' (' + p.model + ')</div>' +
    '<div class="cart-item-controls">' +
    '<button class="qty-btn" onclick="app.updateCartQty(\'' + p.id + '\', -1)">−</button>' +
    '<span class="qty-value">' + item.qty + '</span>' +
    '<button class="qty-btn" onclick="app.updateCartQty(\'' + p.id + '\', 1)">+</button>' +
    '</div>' +
    (showPrice ? '<div style="font-size:0.8rem;color:var(--color-slate);margin-top:0.25rem">' + formatPrice(p.price * item.qty) + '</div>' : '') +
    '</div>' +
    '<div class="cart-item-remove" onclick="app.removeFromCart(\'' + p.id + '\')">×</div>';
}

function renderCartDrawer() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartDrawerTotal');
  if (!container || !totalEl) return;
  container.innerHTML = '';
  const cb = document.getElementById('clearCartBtn');
  if (cb) cb.classList.toggle('hidden', state.cart.length === 0);
  if (state.cart.length === 0) {
    container.innerHTML = '<p class="text-muted text-center" style="padding:2rem;">Сагс хоосон байна.</p>';
    totalEl.textContent = '0₮';
    return;
  }
  state.cart.forEach(item => {
    const p = getProduct(item.productId);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = cartItemHTML(p, item, true);
    container.appendChild(el);
  });
  totalEl.textContent = formatPrice(cartTotal());
}

function openCart() {
  renderCartDrawer();
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
}

/* ---------- Catalog ---------- */

function renderCatalog(filterCat = 'all') {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  const filtered = filterCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filterCat);
  filtered.forEach((p, idx) => {
    const el = document.createElement('div');
    el.className = 'product-card';
    el.style.setProperty('--i', idx);
    el.innerHTML =
      '<span class="product-badge badge-life">' + p.lifespanMonths + ' сар</span>' +
      '<div class="card-inner">' +
      '<div class="card-front">' +
      '<div class="product-image-container">' +
      imgTag(p, 'p-img', p.name) +
      flowFxHTML() +
      '</div>' +
      '<div class="product-content">' +
      '<h3>' + p.name + '</h3>' +
      '<div class="product-model">' + p.model + '</div>' +
      ratingHTML(p.id) +
      '<div class="product-desc">' + p.desc + '</div>' +
      '<div class="product-footer">' +
      '<span class="product-price">' + formatPrice(p.price) + '</span>' +
      '<button class="btn btn-primary" onclick="app.addToCart(\'' + p.id + '\', 1, this)">Сагсанд хийх</button>' +
      '</div>' +
      '<div class="flip-hint" onclick="toggleCardFlip(this)">Дэлгэрэнгүй</div>' +
      '</div>' +
      '</div>' +
      '<div class="card-back">' +
      '<h4>' + p.name + ' (' + p.model + ')</h4>' +
      '<ul>' +
      p.specs.map(s => '<li>' + s + '</li>').join('') +
      '</ul>' +
      '<p><strong>Тохирох систем:</strong> ' + p.compatible + '</p>' +
      '<p><strong>Солих хугацаа:</strong> ' + p.replacement + '</p>' +
      '<div class="flip-hint" style="margin-top:auto" onclick="toggleCardFlip(this)">Буцах</div>' +
      '</div>' +
      '</div>';
    grid.appendChild(el);
  });
}

window.toggleCardFlip = function (btn) {
  const card = btn.closest('.product-card');
  card.classList.toggle('flipped');
};

function initCatalogTabs() {
  document.getElementById('categoryTabs').addEventListener('click', (e) => {
    if (e.target.classList.contains('tab-btn')) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderCatalog(e.target.dataset.cat);
    }
  });
}

/* ---------- Ratings & reviews ---------- */
let reviewProductId = null, reviewRating = 0;

function ratingStats(id) {
  const rs = state.reviews.filter(r => r.productId === id);
  return { n: rs.length, avg: rs.length ? rs.reduce((s, r) => s + r.rating, 0) / rs.length : 0 };
}
function starsHTML(v) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += '<span class="star' + (v >= i - 0.25 ? ' on' : (v >= i - 0.75 ? ' half' : '')) + '">★</span>';
  return s;
}
function ratingInner(id) {
  const st = ratingStats(id);
  return starsHTML(st.avg) + '<span class="rating-text">' + (st.n ? st.avg.toFixed(1) + ' (' + st.n + ' сэтгэгдэл)' : 'Үнэлгээ өгөх') + '</span>';
}
function ratingHTML(id) {
  return '<button type="button" class="product-rating" data-pid="' + id + '" onclick="app.openReviews(\'' + id + '\')">' + ratingInner(id) + '</button>';
}
function refreshRatings() {
  document.querySelectorAll('.product-rating[data-pid]').forEach(b => { b.innerHTML = ratingInner(b.dataset.pid); });
  if ($('reviewModal').classList.contains('open')) renderReviewModal();
}
function hasBought(userId, productId) {
  return state.orders.some(o => o.userId === userId && o.items.some(i => i.productId === productId));
}

function openReviews(id) {
  reviewProductId = id;
  reviewRating = 0;
  $('reviewModal').classList.add('open');
  document.body.classList.add('modal-open');
  renderReviewModal();
}
function closeReviews() {
  $('reviewModal').classList.remove('open');
  if (!$('view-auth').classList.contains('active')) document.body.classList.remove('modal-open');
}

function setStarPick(v) {
  reviewRating = v;
  document.querySelectorAll('#starPick button').forEach(b => b.classList.toggle('on', +b.dataset.v <= v));
}

function renderReviewModal() {
  const p = getProduct(reviewProductId);
  if (!p) return;
  const u = currentUser(), isUser = u && u.role === 'user';
  const st = ratingStats(p.id);
  $('reviewTitle').textContent = p.name;
  $('reviewSummary').innerHTML = '<div class="review-avg">' + (st.n ? st.avg.toFixed(1) : '–') + '</div><div>' +
    '<div class="stars-lg">' + starsHTML(st.avg) + '</div><div class="text-muted">' + st.n + ' сэтгэгдэл</div></div>';
  const list = state.reviews.filter(r => r.productId === p.id).sort((a, b) => b.ts - a.ts);
  $('reviewList').innerHTML = list.map(r =>
    '<div class="review-item"><div class="review-top"><b>' + esc(r.name) + '</b>' +
    (hasBought(r.userId, p.id) ? '<span class="verified">✔ Худалдан авсан</span>' : '') +
    '<span class="review-date">' + new Date(r.ts).toLocaleDateString('en-CA') + '</span></div>' +
    '<div class="review-stars">' + starsHTML(r.rating) + '</div>' +
    (r.text ? '<p>' + esc(r.text) + '</p>' : '') +
    (isUser && u.id === r.userId ? '<button type="button" class="review-del" data-rid="' + esc(r.id) + '">Устгах</button>' : '') + '</div>'
  ).join('') || '<p class="text-muted text-center" style="padding:1.25rem">Сэтгэгдэл алга байна. Анхных нь болоорой!</p>';
  $('reviewForm').classList.toggle('hidden', !isUser);
  $('reviewLogin').classList.toggle('hidden', !!isUser);
  if (isUser) {
    const mine = state.reviews.find(r => r.productId === p.id && r.userId === u.id);
    if (mine && !reviewRating) { setStarPick(mine.rating); $('reviewForm').elements.text.value = mine.text || ''; }
    else setStarPick(reviewRating);
    $('reviewSubmit').textContent = mine ? 'Сэтгэгдлээ шинэчлэх' : 'Сэтгэгдэл илгээх';
  }
}

function initReviews() {
  $('reviewOverlay').addEventListener('click', closeReviews);
  $('reviewClose').addEventListener('click', closeReviews);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('reviewModal').classList.contains('open') && !$('view-auth').classList.contains('active')) closeReviews(); });
  $('starPick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setStarPick(+b.dataset.v); });
  $('reviewLoginBtn').addEventListener('click', () => openAuth('login', 'Сэтгэгдэл бичихийн тулд нэвтэрнэ үү.'));
  $('reviewList').addEventListener('click', e => {
    const d = e.target.closest('.review-del');
    if (!d) return;
    state.reviews = state.reviews.filter(r => r.id !== d.dataset.rid);
    saveState(); refreshRatings(); showToast('Сэтгэгдэл устгагдлаа');
  });
  $('reviewForm').addEventListener('submit', e => {
    e.preventDefault();
    const u = currentUser();
    if (!u || u.role !== 'user') return;
    if (!reviewRating) { showToast('Одоор үнэлгээгээ сонгоно уу'); return; }
    const text = e.target.elements.text.value.trim();
    const old = state.reviews.find(r => r.productId === reviewProductId && r.userId === u.id);
    if (old) { old.rating = reviewRating; old.text = text; old.ts = Date.now(); old.name = u.name; }
    else state.reviews.push({ id: 'r_' + Date.now() + Math.random().toString(36).slice(2, 5), productId: reviewProductId, userId: u.id, name: u.name, rating: reviewRating, text, ts: Date.now() });
    saveState();
    e.target.reset();
    reviewRating = 0;
    refreshRatings();
    showToast('Сэтгэгдэл өгсөнд баярлалаа!');
  });
}

/* ---------- Order ---------- */

function renderOrderSummary() {
  const container = document.getElementById('orderItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container || !totalEl) return;

  container.innerHTML = '';
  const co = document.getElementById('clearCartOrder');
  if (co) co.classList.toggle('hidden', state.cart.length === 0);

  if (state.cart.length === 0) {
    container.innerHTML = '<p class="text-muted" id="orderItemsEmpty">Сагс хоосон байна.</p>';
    totalEl.textContent = '0₮';
    return;
  }

  state.cart.forEach(item => {
    const p = getProduct(item.productId);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'cart-item order-summary-item';
    el.innerHTML = cartItemHTML(p, item, true);
    container.appendChild(el);
  });

  totalEl.textContent = formatPrice(cartTotal());
}

function initOrderForm() {
  const form = document.getElementById('orderForm');
  const todayISO = toISODate(new Date());
  form.elements.installDate.value = todayISO;

  renderOrderSummary();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.cart.length) { showToast('Сагс хоосон байна. Эхлээд шүүлтүүр сонгоно уу.'); return; }
    const who = currentUser();
    if (!who) {
      pendingCheckout = true;
      openAuth('register', 'Захиалгаа баталгаажуулахын тулд нэвтэрнэ үү эсвэл бүртгүүлнэ үү. Таны сагс, оруулсан мэдээлэл хадгалагдсан.');
      return;
    }
    if (who.role !== 'user') { showToast('Хэрэглэгчийн эрхээр нэвтэрч захиална уу.'); return; }
    const fd = new FormData(form);
    const installDate = fd.get('installDate');
    const serviceType = fd.get('serviceType');
    const baseTotal = cartTotal();
    const installFee = serviceType === 'install' ? 15000 : 0;
    const grandTotal = baseTotal + installFee;

    const orderItems = state.cart.map(item => {
      const p = getProduct(item.productId);
      return {
        productId: p.id,
        name: p.name,
        model: p.model,
        qty: item.qty,
        price: p.price,
        lifespanMonths: p.lifespanMonths,
        expiryDate: addMonthsISO(installDate, p.lifespanMonths)
      };
    });

    const order = {
      id: 'ord_' + Math.random().toString(36).slice(2),
      customerName: fd.get('customerName'),
      phone: fd.get('phone'),
      address: fd.get('address'),
      serviceType,
      installDate,
      paymentMethod: fd.get('paymentMethod'),
      items: orderItems,
      baseTotal,
      installFee,
      grandTotal,
      createdAt: new Date().toISOString(),
      userId: state.currentUserId,
      status: 'new'
    };

    state.orders.push(order);

    orderItems.forEach(oi => {
      state.families.push({
        id: 'fam_' + Math.random().toString(36).slice(2),
        name: order.customerName,
        phone: order.phone,
        district: extractDistrict(order.address),
        address: order.address,
        filter: oi.name + ' (' + oi.model + ')',
        installDate: order.installDate,
        lifespanMonths: oi.lifespanMonths,
        expiryDate: oi.expiryDate
      });
    });

    state.cart = [];
    saveState();
    renderCartCount();
    renderOrderSummary();
    showToast('Захиалга амжилттай бүртгэгдлээ! Нийт: ' + formatPrice(grandTotal));
    form.reset();
    form.elements.installDate.value = todayISO;
    switchSection('home');
  });
}

function extractDistrict(address) {
  const lower = address.toLowerCase();
  for (const [code, name] of Object.entries(DISTRICT_FULL)) {
    const short = name.replace(' дүүрэг', '').toLowerCase();
    if (lower.includes(short)) return code;
  }
  return 'bzd';
}

/* ---------- Admin ---------- */

function renderAdmin() {
  renderKPIs();
  renderAdminTable();
}

function renderKPIs() {
  const grid = document.getElementById('kpiGrid');
  const total = state.families.length;
  let expired = 0, expiring = 0, active = 0;
  state.families.forEach(f => {
    const s = getStatus(f);
    if (s.status === 'expired') expired++;
    else if (s.status === 'expiring') expiring++;
    else active++;
  });
  grid.innerHTML =
    '<div class="kpi-card"><div class="kpi-value">' + total + '</div><div class="kpi-label">Нийт өрх</div></div>' +
    '<div class="kpi-card expired"><div class="kpi-value">' + expired + '</div><div class="kpi-label">Хугацаа дууссан</div></div>' +
    '<div class="kpi-card expiring"><div class="kpi-value">' + expiring + '</div><div class="kpi-label">30 хоногт дуусах</div></div>' +
    '<div class="kpi-card active"><div class="kpi-value">' + active + '</div><div class="kpi-label">Хэвийн ажиллаж буй</div></div>';
}

function renderAdminTable() {
  const tbody = document.getElementById('adminTableBody');
  const statusFilter = document.getElementById('filterStatus').value;
  const districtFilter = document.getElementById('filterDistrict').value;
  const search = document.getElementById('filterSearch').value.toLowerCase();

  const rows = state.families.filter(f => {
    if (statusFilter !== 'all' && getStatus(f).status !== statusFilter) return false;
    if (districtFilter !== 'all' && f.district !== districtFilter) return false;
    if (search && !f.name.toLowerCase().includes(search) && !f.phone.includes(search)) return false;
    return true;
  });

  rows.sort((a, b) => parseISODate(a.expiryDate) - parseISODate(b.expiryDate));

  tbody.innerHTML = '';
  rows.forEach(f => {
    const s = getStatus(f);
    const districtName = DISTRICT_FULL[f.district] || f.district;
    const daysText = s.status === 'expired'
      ? s.days + ' хоног хэтэрсэн'
      : s.days + ' хоногийн дараа дуусна';
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td><div style="font-weight:600">' + esc(f.name) + '</div><a href="tel:' + esc(f.phone.replace(/\s/g, '')) + '" class="phone-link">' + esc(f.phone) + '</a></td>' +
      '<td>' + districtName + ', ' + esc(f.address) + '</td>' +
      '<td>' + esc(f.filter) + '</td>' +
      '<td>' + formatDateMongolian(f.installDate) + '</td>' +
      '<td><div style="font-weight:600">' + formatDateMongolian(f.expiryDate) + '</div>' +
      '<span class="status-pill ' + s.class + '" style="margin-top:4px;display:inline-block;">' + daysText + '</span></td>' +
      '<td><span class="status-pill ' + s.class + '">' + s.label + '</span></td>' +
      '<td>' +
      '<button class="action-btn action-sms" onclick="app.openSms(\'' + f.id + '\')">Сануулга илгээх</button>' +
      '<button class="action-btn action-reset" onclick="app.resetFilter(\'' + f.id + '\')">Шинэчилсэн</button>' +
      '</td>';
    tbody.appendChild(tr);
  });
}

function formatDateMongolian(iso) {
  const d = parseISODate(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '.' + m + '.' + day;
}

function initAdminFilters() {
  document.getElementById('filterStatus').addEventListener('change', renderAdminTable);
  document.getElementById('filterDistrict').addEventListener('change', renderAdminTable);
  document.getElementById('filterSearch').addEventListener('input', renderAdminTable);
}

function openSms(familyId) {
  const f = state.families.find(x => x.id === familyId);
  if (!f) return;
  state.smsTarget = f;
  document.getElementById('smsTarget').textContent = f.name + ' | ' + f.phone;
  const msg = 'Сайн байна уу, ' + f.name + '! Таны ' + f.filter + ' шүүлтүүрийн ашиглах хугацаа ' + formatDateMongolian(f.expiryDate) + '-нд дуусна. Шинээр сольж өгөхийг хүсвэл бидэнтэй холбогдоно уу. +976 9911-2233';
  document.getElementById('smsMessage').value = msg;
  document.getElementById('smsModal').style.display = 'block';
}

function closeSms() {
  document.getElementById('smsModal').style.display = 'none';
  state.smsTarget = null;
}

function resetFilter(familyId) {
  const f = state.families.find(x => x.id === familyId);
  if (!f) return;
  f.installDate = toISODate(new Date());
  f.expiryDate = addMonthsISO(f.installDate, f.lifespanMonths);
  saveState();
  renderAdmin();
  showToast(f.name + ' - шүүлтүүрийн хугацаа шинэчлэгдлээ');
}

/* ---------- Navigation ---------- */

function switchSection(section) {
  if (section === 'cart') {
    openCart();
    return;
  }
  state.section = section;
  document.querySelectorAll('#customerApp > section').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('view-' + section);
  if (el) el.classList.add('active');
  document.querySelectorAll('.nav-link').forEach(n => n.classList.toggle('active', n.dataset.section === section));
  document.getElementById('navLinks').classList.remove('open');
  if (section === 'catalog') renderCatalog('all');
  if (section === 'order') { renderOrderSummary(); prefillOrder(); }
  if (section === 'chat') renderCustomerChat();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ---------- Auth, orders inbox, chat ---------- */

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PAY = { qpay: 'QPay', bank: 'Дансаар', cash: 'Бэлнээр' };

function uname(s) {
  let t = String(s).trim().toLowerCase().replace(/[\s\-+]/g, '');
  if (/^\d+$/.test(t) && t.length > 8 && t.startsWith('976')) t = t.slice(3);
  return t;
}

function seedAdmin() {
  const adminUser = { id: 'u_admin', role: 'admin', name: 'Админ', username: 'admin', password: 'admin123' };
  if (!state.users.some(u => u.role === 'admin')) {
    state.users.push(adminUser);
    saveState();
  }
  syncUserToFirebase(adminUser);
}

function currentUser() { return state.users.find(u => u.id === state.currentUserId) || null; }

function route() {
  const u = currentUser();
  const role = u ? u.role : 'guest';
  const isAdmin = role === 'admin';
  $('mainHeader').style.display = isAdmin ? 'none' : 'block';
  $('customerApp').style.display = isAdmin ? 'none' : 'block';
  $('loginBtn').classList.toggle('hidden', role !== 'guest');
  $('userChip').classList.toggle('hidden', role !== 'user');
  $('logoutBtn').classList.toggle('hidden', role !== 'user');
  const a = $('view-admin');
  a.classList.toggle('hidden', !isAdmin);
  a.classList.toggle('active', isAdmin);
  closeCart();
  if (isAdmin) {
    renderAdmin(); renderAdminOrders(); renderAdminChat(); showAdminTab(state.adminTab);
  } else {
    if (u) $('userChip').textContent = u.name;
    switchSection(state.section || 'home');
  }
}
function switchView() { route(); }

function setAuthMode(mode) {
  const reg = mode === 'register';
  document.querySelectorAll('.auth-tab').forEach(x => x.classList.toggle('active', (x.dataset.auth === 'register') === reg));
  $('loginForm').classList.toggle('hidden', reg);
  $('registerForm').classList.toggle('hidden', !reg);
  $('authTitle').textContent = reg ? 'Шинээр бүртгүүлэх ✨' : 'Тавтай морил 👋';
  $('authSub').textContent = reg ? 'Хэдхэн секундэд бүртгэл үүсгээрэй.' : 'Бүртгэлээрээ нэвтэрч орно уу.';
  $('authError').textContent = '';
}

function openAuth(mode, hint) {
  setAuthMode(mode || 'login');
  const h = $('authHint');
  h.textContent = hint || '';
  h.classList.toggle('hidden', !hint);
  if (hint && pendingCheckout) {
    const of = $('orderForm');
    if (of) {
      if (of.elements.customerName.value) $('registerForm').elements.name.value = of.elements.customerName.value;
      if (of.elements.phone.value) $('registerForm').elements.phone.value = of.elements.phone.value;
    }
  }
  $('view-auth').classList.add('active');
  document.body.classList.add('modal-open');
  setTimeout(() => { const f = document.querySelector('#view-auth form:not(.hidden) input'); if (f) f.focus(); }, 60);
}

function closeAuth(cancelled) {
  $('view-auth').classList.remove('active');
  document.body.classList.remove('modal-open');
  if (cancelled) pendingCheckout = false;
}

function login(u) {
  state.currentUserId = u.id;
  sessionStorage.setItem(SESSION_KEY, u.id);
  syncUserToFirebase(u);
  $('authError').textContent = '';
  const doOrder = pendingCheckout && u.role === 'user';
  pendingCheckout = false;
  closeAuth();
  if ($('reviewModal').classList.contains('open')) renderReviewModal();
  if (u.role === 'admin') state.section = 'home';
  if (doOrder) state.section = 'order';
  route();
  if (doOrder) {
    showToast('Нэвтэрлээ. Захиалгыг баталгаажуулж байна...');
    setTimeout(() => $('orderForm').requestSubmit(), 250);
  }
}

function logout() {
  state.currentUserId = null;
  sessionStorage.removeItem(SESSION_KEY);
  state.section = 'home';
  route();
}

function prefillOrder() {
  const u = currentUser(), f = $('orderForm');
  if (!u || !f) return;
  if (!f.elements.customerName.value) f.elements.customerName.value = u.name;
  if (!f.elements.phone.value) f.elements.phone.value = u.phone || '';
}

function showAdminTab(tab) {
  state.adminTab = tab;
  document.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $('kpiGrid').classList.toggle('hidden', tab !== 'families');
  document.querySelector('.admin-filters').classList.toggle('hidden', tab !== 'families');
  $('adminTableWrapper').classList.toggle('hidden', tab !== 'families');
  $('adminOrders').classList.toggle('hidden', tab !== 'orders');
  $('adminChat').classList.toggle('hidden', tab !== 'chat');
  if (tab === 'chat') renderAdminChat();
}

function fmtDT(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-CA') + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function renderAdminOrders() {
  const list = [...state.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  $('ordersBody').innerHTML = list.map(o => {
    const done = o.status === 'done';
    return '<tr><td>' + fmtDT(o.createdAt) + '</td>' +
      '<td><b>' + esc(o.customerName) + '</b><br><a class="phone-link" href="tel:' + esc(o.phone) + '">' + esc(o.phone) + '</a></td>' +
      '<td>' + esc(o.address) + '</td>' +
      '<td>' + o.items.map(i => esc(i.name) + ' ×' + i.qty).join('<br>') + '</td>' +
      '<td>' + (o.serviceType === 'install' ? 'Мастер' : 'Хүргэлт') + '<br>' + formatDateMongolian(o.installDate) + '</td>' +
      '<td>' + (PAY[o.paymentMethod] || '') + '</td>' +
      '<td><b>' + formatPrice(o.grandTotal) + '</b></td>' +
      '<td><span class="status-pill ' + (done ? 'status-active' : 'status-expiring') + '">' + (done ? 'Баталгаажсан' : 'Шинэ') + '</span><br>' +
      '<button class="action-btn action-sms" style="margin-top:6px" onclick="app.toggleOrder(\'' + o.id + '\')">' + (done ? 'Буцаах' : 'Баталгаажуулах') + '</button></td></tr>';
  }).join('') || '<tr><td colspan="8" class="text-center text-muted" style="padding:2rem">Захиалга алга.</td></tr>';
  const n = state.orders.filter(o => o.status !== 'done').length;
  const b = $('ordersBadge');
  b.textContent = n;
  b.classList.toggle('hidden', n === 0);
}

function toggleOrder(id) {
  const o = state.orders.find(x => x.id === id);
  if (!o) return;
  o.status = o.status === 'done' ? 'new' : 'done';
  saveState();
  if (o.status === 'done' && o.userId) {
    const items = o.items.map(i => i.name + ' ×' + i.qty).join(', ');
    sendMsg(o.userId, 'admin', '✅ Таны захиалгыг баталгаажууллаа!\n' + items + '\nНийт: ' + formatPrice(o.grandTotal) +
      '\n' + (o.serviceType === 'install' ? 'Мастер ирэх' : 'Хүргэх') + ' огноо: ' + formatDateMongolian(o.installDate) + '.\nБаярлалаа 💧');
    showToast('Үйлчлүүлэгчид чатаар мэдэгдлээ');
  }
  renderAdminOrders();
}

/* ---------- Firebase Chat Functions ---------- */
function sendMsg(userId, from, text, img) {
  text = (text || '').trim();
  if ((!text && !img) || !userId) return;
  const id = 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  const m = { id, userId, from, text, ts: Date.now() };
  if (img) m.img = img;

  // Optimistic local update + Realtime DB write
  state.messages.push(m);
  saveState();
  set(ref(db, 'messages/' + id), m).catch(err => console.error('Send message error:', err));
}

const REACTS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
const hhmm = ts => new Date(ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

function toggleReaction(id, emoji, me) {
  const m = state.messages.find(x => x.id === id);
  if (!m || m.deleted) return;
  m.reactions = { ...(m.reactions || {}) };
  if (m.reactions[me] === emoji) delete m.reactions[me];
  else m.reactions[me] = emoji;
  if (!Object.keys(m.reactions).length) m.reactions = null;

  saveState();
  update(ref(db, 'messages/' + id), { reactions: m.reactions })
    .catch(err => console.error('Reaction error:', err));
}

function unsendMsg(id, me) {
  const m = state.messages.find(x => x.id === id);
  if (!m || m.from !== me || m.deleted) return;
  m.deleted = true;
  m.deletedAt = Date.now();
  delete m.text;
  delete m.img;
  delete m.reactions;

  saveState();
  set(ref(db, 'messages/' + id), {
    id: m.id,
    userId: m.userId,
    from: m.from,
    ts: m.ts,
    deleted: true,
    deletedAt: m.deletedAt
  }).catch(err => console.error('Unsend error:', err));
  showToast('Зурвас буцаагдлаа');
}

function reactionsHTML(m, me) {
  const r = m.reactions || {}, groups = {};
  Object.keys(r).forEach(who => { (groups[r[who]] = groups[r[who]] || []).push(who); });
  const ks = Object.keys(groups);
  if (!ks.length) return '';
  return '<div class="reactions">' + ks.map(e =>
    '<button type="button" class="react-chip' + (groups[e].indexOf(me) > -1 ? ' mine' : '') + '" data-emoji="' + e + '">' + e +
    (groups[e].length > 1 ? '<span>' + groups[e].length + '</span>' : '') + '</button>').join('') + '</div>';
}

function renderThread(box, userId, me, other, keep) {
  if (!box) return;
  const near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  const prev = box.scrollTop;
  const msgs = userId ? state.messages.filter(m => m.userId === userId) : [];
  box.innerHTML = msgs.map(m => {
    const mine = m.from === me;
    const side = mine ? 'me' : 'them';
    const time = '<span class="msg-time">' + hhmm(m.ts) + '</span>';
    if (m.deleted) {
      return '<div class="msg ' + side + ' is-unsent" data-id="' + esc(m.id) + '"><div class="bubble unsent">🚫 ' +
        (mine ? 'Та зурвасаа буцаалаа' : esc(other || 'Хэрэглэгч') + ' зурвасаа буцаалаа') + '</div>' + time + '</div>';
    }
    const bubble = '<div class="bubble">' + (m.img && m.img.indexOf('data:image/') === 0 ? '<img class="chat-img" src="' + m.img + '" alt="">' : '') + (m.text ? esc(m.text) : '') + '</div>';
    const actions = '<div class="msg-actions"><button type="button" class="msg-act msg-react" title="Хариу үйлдэл">😊</button>' +
      (mine ? '<button type="button" class="msg-act msg-unsend" title="Зурвасаа буцаах">↩</button>' : '') + '</div>';
    return '<div class="msg ' + side + '" data-id="' + esc(m.id) + '"><div class="msg-row">' + (mine ? actions + bubble : bubble + actions) + '</div>' +
      reactionsHTML(m, me) + time + '</div>';
  }).join('') || '<p class="text-muted text-center" style="margin:auto">Зурвас алга.</p>';
  box.scrollTop = (keep && !near) ? prev : box.scrollHeight;
}

function bindThread(box, me, rerender) {
  box.addEventListener('click', e => {
    const msgEl = e.target.closest('.msg');
    const closeBars = () => box.querySelectorAll('.react-bar').forEach(x => x.remove());
    if (!msgEl) { closeBars(); return; }
    const id = msgEl.dataset.id;
    const chip = e.target.closest('.react-chip');
    if (chip) { toggleReaction(id, chip.dataset.emoji, me); rerender(true); return; }
    const pick = e.target.closest('.react-pick');
    if (pick) { toggleReaction(id, pick.dataset.emoji, me); rerender(true); return; }
    if (e.target.closest('.msg-react')) {
      const had = msgEl.querySelector('.react-bar');
      closeBars();
      if (!had) {
        const bar = document.createElement('div');
        bar.className = 'react-bar';
        bar.innerHTML = REACTS.map(x => '<button type="button" class="react-pick" data-emoji="' + x + '">' + x + '</button>').join('');
        msgEl.querySelector('.msg-row').after(bar);
      }
      return;
    }
    if (e.target.closest('.msg-unsend')) { unsendMsg(id, me); rerender(true); return; }
    closeBars();
  });
}
document.addEventListener('click', e => {
  if (!e.target.closest('.msg')) document.querySelectorAll('.react-bar').forEach(x => x.remove());
});

function renderCustomerChat(keep) {
  const u = currentUser();
  const guest = !u || u.role !== 'user';
  $('chatGuest').classList.toggle('hidden', !guest);
  document.querySelector('#view-chat .chat-box').classList.toggle('hidden', guest);
  if (!guest) renderThread($('chatMsgs'), u.id, 'user', 'Админ', keep);
}

function renderAdminChat(keep) {
  const users = state.users.filter(u => u.role === 'user');
  const last = id => { const m = state.messages.filter(x => x.userId === id); return m[m.length - 1]; };
  users.sort((a, b) => ((last(b.id) || {}).ts || 0) - ((last(a.id) || {}).ts || 0));
  if (!state.chatUserId && users.length) state.chatUserId = users[0].id;
  $('chatUsers').innerHTML = users.map(u => {
    const l = last(u.id);
    return '<div class="chat-user' + (u.id === state.chatUserId ? ' active' : '') + '" data-uid="' + esc(u.id) + '">' +
      '<b>' + esc(u.name) + '</b><small>' + esc(u.phone) + '</small>' +
      '<small>' + (l ? esc(l.deleted ? '🚫 Зурвас буцаагдсан' : (l.text || '📷 Зураг')).slice(0, 40) : 'Зурвас алга') + '</small></div>';
  }).join('') || '<p class="text-muted" style="padding:1rem">Бүртгэлтэй хэрэглэгч алга.</p>';
  const cu = state.users.find(x => x.id === state.chatUserId);
  renderThread($('adminChatMsgs'), state.chatUserId, 'admin', cu ? cu.name : 'Хэрэглэгч', keep);
}

function refreshLive() {
  const u = currentUser();
  if (!u) return;
  if (u.role === 'admin') { renderKPIs(); renderAdminTable(); renderAdminOrders(); renderAdminChat(true); }
  else renderCustomerChat(true);
}

function initAuth() {
  document.querySelectorAll('.auth-tab').forEach(b => b.addEventListener('click', () => setAuthMode(b.dataset.auth)));
  $('loginBtn').addEventListener('click', () => openAuth('login'));
  $('authClose').addEventListener('click', () => closeAuth(true));
  $('chatLoginBtn').addEventListener('click', () => openAuth('login', 'Чатлахын тулд нэвтэрнэ үү.'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('view-auth').classList.contains('active')) closeAuth(true); });

  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const id = uname(fd.get('id'));
    const u = state.users.find(x => x.username === id && x.password === fd.get('password'));
    if (!u) { $('authError').textContent = 'Нэр эсвэл нууц үг буруу байна.'; return; }
    e.target.reset();
    login(u);
  });

  $('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const phone = String(fd.get('phone')).trim();
    const username = uname(phone);
    if (!/^\d{8,}$/.test(username)) { $('authError').textContent = 'Утасны дугаараа зөв оруулна уу.'; return; }
    if (state.users.some(x => x.username === username)) { $('authError').textContent = 'Энэ дугаараар бүртгэгдсэн байна.'; return; }
    const u = { id: 'u_' + Math.random().toString(36).slice(2), role: 'user', name: String(fd.get('name')).trim(), phone, username, password: fd.get('password') };
    state.users.push(u);
    saveState();
    syncUserToFirebase(u);
    e.target.reset();
    login(u);
  });

  document.querySelectorAll('.pw-toggle').forEach(b => b.addEventListener('click', () => {
    const inp = b.parentElement.querySelector('input');
    inp.type = inp.type === 'password' ? 'text' : 'password';
    b.style.opacity = inp.type === 'password' ? '0.6' : '1';
  }));

  $('logoutBtn').addEventListener('click', logout);
  $('adminLogout').addEventListener('click', logout);

  document.querySelectorAll('.admin-tab').forEach(b => b.addEventListener('click', () => showAdminTab(b.dataset.tab)));

  $('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const u = currentUser();
    if (!u) return;
    sendMsg(u.id, 'user', $('chatInput').value);
    $('chatInput').value = '';
    renderCustomerChat();
  });

  $('adminChatForm').addEventListener('submit', e => {
    e.preventDefault();
    sendMsg(state.chatUserId, 'admin', $('adminChatInput').value);
    $('adminChatInput').value = '';
    renderAdminChat();
  });

  bindThread($('chatMsgs'), 'user', k => renderCustomerChat(k));
  bindThread($('adminChatMsgs'), 'admin', k => renderAdminChat(k));

  $('chatUsers').addEventListener('click', e => {
    const item = e.target.closest('.chat-user');
    if (!item) return;
    state.chatUserId = item.dataset.uid;
    renderAdminChat();
  });

  enhanceChat($('chatForm'), $('chatInput'), d => {
    const u = currentUser();
    if (!u) return;
    sendMsg(u.id, 'user', '', d);
    renderCustomerChat();
  });
  enhanceChat($('adminChatForm'), $('adminChatInput'), d => {
    sendMsg(state.chatUserId, 'admin', '', d);
    renderAdminChat();
  });

  window.addEventListener('storage', e => {
    if (e.key !== APP_STORAGE_KEY || !e.newValue) return;
    try {
      const p = JSON.parse(e.newValue);
      state.orders = p.orders || [];
      state.families = p.families || [];
      state.users = p.users || state.users;
      state.reviews = p.reviews || [];
    } catch (err) { return; }
    refreshLive();
    refreshRatings();
  });
}

/* ---------- Chat tools: emoji + image ---------- */

const EMOJIS = ['😀','😂','😊','😍','😎','🤔','😢','😡','👍','👎','🙏','👏','🙌','💪','👌','✌️','❤️','💙','🔥','✨','🎉','💧','🚰','🚚','🔧','⏰','✅','❌','⚠️','📞','📍','😴'];

function readImage(file, cb) {
  if (!file || !file.type.startsWith('image/')) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 800 / Math.max(im.width, im.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k);
      cv.height = Math.round(im.height * k);
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(im, 0, 0, cv.width, cv.height);
      cb(cv.toDataURL('image/jpeg', 0.7));
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}

function enhanceChat(form, input, sendImg) {
  const box = form.parentElement;
  const emo = document.createElement('button');
  emo.type = 'button'; emo.className = 'chat-tool'; emo.textContent = '😊'; emo.title = 'Эможи';
  const pic = document.createElement('button');
  pic.type = 'button'; pic.className = 'chat-tool'; pic.textContent = '🖼️'; pic.title = 'Зураг оруулах';
  const file = document.createElement('input');
  file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
  const panel = document.createElement('div');
  panel.className = 'emoji-panel hidden';
  panel.innerHTML = EMOJIS.map(e => '<button type="button">' + e + '</button>').join('');
  form.insertBefore(emo, input);
  form.insertBefore(pic, input);
  form.appendChild(file);
  box.appendChild(panel);

  emo.addEventListener('click', () => panel.classList.toggle('hidden'));
  panel.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const s = input.selectionStart == null ? input.value.length : input.selectionStart;
    const en = input.selectionEnd == null ? s : input.selectionEnd;
    input.value = input.value.slice(0, s) + b.textContent + input.value.slice(en);
    input.focus();
    const p = s + b.textContent.length;
    input.setSelectionRange(p, p);
  });
  pic.addEventListener('click', () => file.click());
  file.addEventListener('change', () => { readImage(file.files[0], sendImg); file.value = ''; });
  form.addEventListener('submit', () => panel.classList.add('hidden'));
}

document.addEventListener('click', e => {
  const img = e.target.closest('.chat-img');
  if (!img) return;
  const ov = document.createElement('div');
  ov.className = 'lightbox';
  ov.innerHTML = '<img src="' + img.src + '" alt="">';
  ov.addEventListener('click', () => ov.remove());
  document.body.appendChild(ov);
});

const app = {
  addToCart,
  openReviews,
  clearCart,
  openAuth,
  removeFromCart,
  updateCartQty,
  openSms,
  closeSms,
  resetFilter,
  route,
  toggleOrder,
  switchSection,
  openCart,
  closeCart,
  toggleTheme
};
window.app = app;

/* ---------- Init ---------- */

function on(id, ev, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener(ev, fn);
}

document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('waterOverlay');
  setTimeout(() => {
    if (overlay) {
      overlay.classList.add('fade-out');
      setTimeout(() => { overlay.style.display = 'none'; }, 600);
    }
  }, 800);

  loadState();
  initFirebaseChatListener();
  renderCartCount();
  renderCartDrawer();
  initCatalogTabs();
  initOrderForm();
  initAdminFilters();
  initAuth();
  initReviews();

  on('cartOverlay', 'click', closeCart);
  on('themeMini', 'click', toggleTheme);
  const askClear = () => { if (state.cart.length && confirm('Сагсны бүх барааг хасах уу?')) clearCart(); };
  on('clearCartBtn', 'click', askClear);
  on('clearCartOrder', 'click', askClear);
  on('closeCart', 'click', closeCart);
  on('closeSms', 'click', closeSms);
  on('smsOverlay', 'click', closeSms);
  on('cancelSms', 'click', closeSms);
  on('sendSms', 'click', () => {
    showToast('Сануулга илгээгдлээ (демо)');
    closeSms();
  });

  on('themeToggle', 'click', (e) => {
    e.preventDefault();
    toggleTheme();
  });

  on('mobileMenuBtn', 'click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  on('contactForm', 'submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Зурвас илгээгдлээ (демо)');
  });

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(btn.dataset.view);
    });
  });

  document.querySelectorAll('[data-section]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (state.view === 'admin') return;
      switchSection(btn.dataset.section);
    });
  });

  on('checkoutBtn', 'click', (e) => {
    e.preventDefault();
    document.getElementById('orderForm').requestSubmit();
  });

  on('drawerCheckout', 'click', (e) => {
    e.preventDefault();
    closeCart();
    switchSection('order');
  });

  on('backToCustomer', 'click', (e) => {
    e.preventDefault();
    switchView('customer');
  });

  switchView('customer');
});