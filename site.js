// Store links. Leave a link empty and the page shows "Coming soon"; paste the address and it becomes a button.
const STORES = {
  apple: "",   // https://apps.apple.com/app/id...
  android: ""  // https://play.google.com/store/apps/details?id=dev.umari.tananeen
};

const TEXTS = {
  ar: {
    title: "تنانين",
    lead: "أربعة تنانين، وكومة بالونات ماء، وشاشة واحدة للجميع.",
    play: "العب في المتصفح",
    promise: "بلا إعلانات، بلا حساب، وبلا جمع بيانات.",
    getTitle: "احصل على اللعبة",
    apple: "آيفون وآيباد وApple TV",
    android: "هواتف وأجهزة أندرويد اللوحية",
    web: "الويب",
    webNote: "تعمل في المتصفح، بلا تثبيت",
    soon: "قريبًا",
    now: "العب الآن",
    get: "تنزيل",
    roundTitle: "كيف تسير الجولة",
    rule1: "<b>ضع بالونًا واهرب.</b> ينفجر بعد لحظات ويرشّ الماء في أربعة اتجاهات.",
    rule2: "<b>افتح الصناديق.</b> بعضها يخبّئ بالونات أكثر، أو رشّة أكبر، أو سرعة إضافية، أو قلبًا.",
    rule3: "<b>انتهت قلوبك؟ تابع اللعب.</b> تعود فقاعةً طافية وتواصل رمي البالونات.",
    help: "المساعدة",
    privacy: "الخصوصية",
    whoTitle: "من لاعب إلى أربعة",
    who: "يلعب الجميع على الشاشة نفسها، ويمكن للكمبيوتر أن يأخذ الأماكن الفارغة. على لوحة المفاتيح لكل تنين أزراره:",
    keys1: "الأسهم + Enter",
    keys2: "WASD + المسافة",
    other: "وتعمل أيضًا أيدي التحكم واللمس. وعلى Apple TV يكفي الريموت: الأسهم للحركة والزر الأوسط للبالون.",
    alt: { art: "أربعة تنانين ملوّنة على أمواج البحر، والأصفر يحمل بالون ماء", shot: "جولة من اللعبة على لوحة فيها صناديق وأعمدة", yellow: "التنين الأصفر", blue: "التنين الأزرق", red: "التنين الأحمر", green: "التنين الأخضر" }
  },
  en: {
    title: "Tananeen",
    lead: "Four dragons, a pile of water balloons, one screen for everybody.",
    play: "Play in your browser",
    promise: "No ads, no account, no data collected.",
    getTitle: "Get the game",
    apple: "iPhone, iPad and Apple TV",
    android: "Android phones and tablets",
    web: "Web",
    webNote: "Runs in the browser, nothing to install",
    soon: "Coming soon",
    now: "Play now",
    get: "Download",
    roundTitle: "How a round goes",
    rule1: "<b>Drop a balloon and run.</b> It bursts after a moment and splashes in four directions.",
    rule2: "<b>Open the crates.</b> Some hide more balloons, a bigger splash, extra speed or a heart.",
    rule3: "<b>Out of hearts? Keep playing.</b> You float back in as a bubble and go on dropping balloons.",
    help: "Help",
    privacy: "Privacy",
    whoTitle: "One to four players",
    who: "Everyone shares the same screen, and the computer can take the empty seats. On a keyboard, each dragon has its own keys:",
    keys1: "Arrows + Enter",
    keys2: "WASD + Space",
    other: "Game controllers and touch work too. On Apple TV, the remote is enough: arrows to move, middle button for a balloon.",
    alt: { art: "Four colorful dragons on ocean waves, the yellow one holding a water balloon", shot: "A round of the game on a board with crates and pillars", yellow: "Yellow dragon", blue: "Blue dragon", red: "Red dragon", green: "Green dragon" }
  },
  de: {
    title: "Tananeen",
    lead: "Vier Drachen, ein Haufen Wasserballons, ein Bildschirm für alle.",
    play: "Im Browser spielen",
    promise: "Keine Werbung, kein Konto, keine Datensammlung.",
    getTitle: "Das Spiel holen",
    apple: "iPhone, iPad und Apple TV",
    android: "Android-Handys und -Tablets",
    web: "Web",
    webNote: "Läuft im Browser, ohne Installation",
    soon: "Kommt bald",
    now: "Jetzt spielen",
    get: "Laden",
    roundTitle: "So läuft eine Runde",
    rule1: "<b>Ballon ablegen und weg.</b> Er platzt nach kurzer Zeit und spritzt in vier Richtungen.",
    rule2: "<b>Kisten öffnen.</b> In manchen stecken mehr Ballons, ein größerer Platsch, mehr Tempo oder ein Herz.",
    rule3: "<b>Keine Herzen mehr? Weiterspielen.</b> Du schwebst als Blase zurück und legst weiter Ballons.",
    help: "Hilfe",
    privacy: "Datenschutz",
    whoTitle: "Für eine bis vier Personen",
    who: "Alle spielen am selben Bildschirm, und der Computer kann freie Plätze übernehmen. An der Tastatur hat jeder Drache eigene Tasten:",
    keys1: "Pfeile + Enter",
    keys2: "WASD + Leertaste",
    other: "Controller und Touch gehen auch. Am Apple TV reicht die Fernbedienung: Pfeile zum Laufen, die Mitte für den Ballon.",
    alt: { art: "Vier bunte Drachen auf Meereswellen, der gelbe hält einen Wasserballon", shot: "Eine Spielrunde auf einem Feld mit Kisten und Säulen", yellow: "Gelber Drache", blue: "Blauer Drache", red: "Roter Drache", green: "Grüner Drache" }
  }
};

function show(lang) {
  const t = TEXTS[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => { e.innerHTML = t[e.dataset.t]; });
  document.querySelectorAll("[data-only]").forEach(e => { e.hidden = e.dataset.only !== lang; });
  document.querySelectorAll("[data-alt]").forEach(e => { e.alt = t.alt[e.dataset.alt]; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.querySelectorAll("[data-store]").forEach(a => {
    const link = STORES[a.dataset.store];
    if (!link) return;
    a.href = link;
    a.querySelector("em").textContent = t.get;
  });
}

function remembered() { try { return localStorage.getItem("tananeen-language"); } catch { return null; } }

const wanted = [new URLSearchParams(location.search).get("lang"), remembered(), ...navigator.languages.map(l => l.slice(0, 2))];
show(wanted.find(l => Object.hasOwn(TEXTS, l)) || "en");

document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
  try { localStorage.setItem("tananeen-language", b.dataset.lang); } catch { /* private window */ }
  show(b.dataset.lang);
}));
