const FRAMES = [
  {
    src: "assets/01-bedtime.jpg",
    caption: "Ночь перед Новым годом. Димочка уже почти спал… и вдруг у кровати появился Снеговичок со звёздным шаром!",
    alt: "Димочка в кровати и Снеговичок со снежным шаром"
  },
  {
    src: "assets/02-portal.jpg",
    caption: "— Димочка, скорее! Дед Мороз зовёт тебя в волшебную дверь!",
    alt: "Снеговичок с крыльями зовёт Димочку в сияющую дверь"
  },
  {
    src: "assets/03-workshop.jpg",
    caption: "Они попали в мастерскую чудес. Снеговичок протянул Диме сияющий подарок.",
    alt: "Димочка держит волшебный подарок в мастерской"
  },
  {
    src: "assets/04-elf.jpg",
    caption: "Весёлый эльф запутался в золотых лентах — и все рассмеялись!",
    alt: "Димочка смеётся вместе с эльфом в лентах"
  },
  {
    src: "assets/05-mirror.jpg",
    caption: "Дед Мороз показал Зеркало талантов: кем вырастет Димочка.",
    alt: "Зеркало талантов с боксом, плаванием, наукой и семьёй"
  },
  {
    src: "assets/06-scientist.jpg",
    caption: "Вот он — учёный, который открывает чудеса!",
    alt: "Димочка в белом халате с зелёной колбой"
  },
  {
    src: "assets/07-swimmer.jpg",
    caption: "Вот он — пловец с золотой медалью!",
    alt: "Димочка-пловец в волшебном зеркале"
  },
  {
    src: "assets/08-boxer.jpg",
    caption: "А вот он — чемпион по боксу!",
    alt: "Димочка-боксёр с поясом чемпиона"
  },
  {
    src: "assets/09-family.jpg",
    caption: "А самое главное сокровище — мама и папа, которые всегда рядом.",
    alt: "В зеркале мама, папа и Димочка обнимаются"
  },
  {
    src: "assets/10-gift-frame.jpg",
    caption: "В зеркале вспыхнул волшебный подарок…",
    alt: "Сияющая красная коробка в золотой раме"
  },
  {
    src: "assets/11-envelope.jpg",
    caption: "Дед Мороз протянул золотой конверт: — Это секрет, Димочка.",
    alt: "Дед Мороз дарит Димочке золотой конверт"
  },
  {
    src: "assets/12-fridge.jpg",
    caption: "— Ищи письмо в холодильнике, на средней полке!",
    alt: "Димочка находит волшебный конверт в холодильнике"
  },
  {
    src: "assets/13-letter.jpg",
    caption: "Димочка! С Новым 2027 годом! Ты — самое дорогое сокровище мамы и папы!",
    alt: "Димочка читает письмо от Деда Мороза"
  },
  {
    src: "assets/14-gift-hold.jpg",
    caption: "Димочка обнял подарок. Сердце стучало от счастья.",
    alt: "Димочка держит сияющий подарок рядом с Дедом Морозом и Снеговичком"
  },
  {
    src: "assets/15-finale.jpg",
    caption: "С Новым 2027 годом, Димочка! Ты — самый лучший в мире!",
    alt: "Семья обнимается под ёлкой"
  }
];

const screens = {
  cover: document.getElementById("cover"),
  characters: document.getElementById("characters"),
  story: document.getElementById("story"),
  end: document.getElementById("end")
};

const frameEl = document.getElementById("frame");
const captionEl = document.getElementById("caption");
const dotsEl = document.getElementById("dots");
const speakBtn = document.getElementById("btn-speak");
const autoBtn = document.getElementById("btn-auto");

let index = 0;
let autoplay = false;
let speaking = true;
let autoTimer = null;

FRAMES.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("on");
  dotsEl.appendChild(dot);
});

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });
}

function stopSpeech() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function speak(text) {
  if (!speaking || !window.speechSynthesis) return;
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ru-RU";
  u.rate = 0.95;
  const voices = window.speechSynthesis.getVoices();
  const ru = voices.find((v) => v.lang.startsWith("ru"));
  if (ru) u.voice = ru;
  window.speechSynthesis.speak(u);
}

function render() {
  const frame = FRAMES[index];
  frameEl.src = frame.src;
  frameEl.alt = frame.alt;
  captionEl.textContent = frame.caption;
  [...dotsEl.children].forEach((dot, i) => dot.classList.toggle("on", i === index));
  speak(frame.caption);
  scheduleAuto();
}

function scheduleAuto() {
  clearTimeout(autoTimer);
  if (!autoplay) return;
  autoTimer = setTimeout(() => next(), 7200);
}

function next() {
  if (index >= FRAMES.length - 1) {
    autoplay = false;
    autoBtn.classList.remove("on");
    stopSpeech();
    showScreen("end");
    return;
  }
  index += 1;
  render();
}

function prev() {
  if (index <= 0) return;
  index -= 1;
  render();
}

function startStory() {
  index = 0;
  showScreen("story");
  render();
}

document.getElementById("btn-start").addEventListener("click", startStory);
document.getElementById("btn-chars").addEventListener("click", () => showScreen("characters"));
document.getElementById("btn-chars-back").addEventListener("click", () => showScreen("cover"));
document.getElementById("btn-next").addEventListener("click", next);
document.getElementById("btn-prev").addEventListener("click", prev);
document.getElementById("btn-home").addEventListener("click", () => {
  autoplay = false;
  autoBtn.classList.remove("on");
  stopSpeech();
  showScreen("cover");
});
document.getElementById("btn-again").addEventListener("click", startStory);
document.getElementById("btn-end-home").addEventListener("click", () => showScreen("cover"));

speakBtn.addEventListener("click", () => {
  speaking = !speaking;
  speakBtn.classList.toggle("on", speaking);
  speakBtn.textContent = speaking ? "Озвучить" : "Без голоса";
  if (!speaking) stopSpeech();
  else speak(FRAMES[index].caption);
});
speakBtn.classList.add("on");

autoBtn.addEventListener("click", () => {
  autoplay = !autoplay;
  autoBtn.classList.toggle("on", autoplay);
  autoBtn.textContent = autoplay ? "Авто: вкл" : "Авто";
  scheduleAuto();
});

frameEl.addEventListener("click", next);

let touchX = null;
document.getElementById("story").addEventListener("touchstart", (e) => {
  touchX = e.changedTouches[0].clientX;
}, { passive: true });
document.getElementById("story").addEventListener("touchend", (e) => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (dx < -40) next();
  if (dx > 40) prev();
}, { passive: true });

document.addEventListener("keydown", (e) => {
  if (!screens.story.classList.contains("active")) return;
  if (e.key === "ArrowRight" || e.key === " ") {
    e.preventDefault();
    next();
  }
  if (e.key === "ArrowLeft") prev();
});

FRAMES.forEach((frame) => {
  const img = new Image();
  img.src = frame.src;
});

if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
}
