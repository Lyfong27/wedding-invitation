const config = window.INVITATION_CONFIG;
if (!config) throw new Error("site-config.js did not load.");
document.body.dataset.template = config.templateStyle || "classic_khmer";
document.querySelector("#story-groom").textContent = config.groomName;
document.querySelector("#story-bride").textContent = config.brideName;
const templateSelect = document.querySelector("#template-select");
templateSelect.value = config.templateStyle || "classic_khmer";
templateSelect.addEventListener("change", () => {
  document.body.dataset.template = templateSelect.value;
});

const weddingDate = new Date(config.weddingDate);
if (Number.isNaN(weddingDate.getTime())) {
  throw new Error("Set a valid weddingDate in site-config.js.");
}

let language = "km";
const englishText = [...document.querySelectorAll("[data-english]")].map((element) => {
  element.dataset.khmer = element.textContent.trim();
  return element;
});
const placeholderFields = [...document.querySelectorAll("[data-english-placeholder]")].map((field) => {
  field.dataset.khmerPlaceholder = field.placeholder;
  return field;
});

function getDateParts(date = weddingDate) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Phnom_Penh",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date).reduce((parts, part) => {
    parts[part.type] = part.value;
    return parts;
  }, {});
  if (language === "en") return parts;

  const khmerWeekdays = {
    Sunday: "អាទិត្យ",
    Monday: "ចន្ទ",
    Tuesday: "អង្គារ",
    Wednesday: "ពុធ",
    Thursday: "ព្រហស្បតិ៍",
    Friday: "សុក្រ",
    Saturday: "សៅរ៍",
  };
  const khmerMonths = {
    January: "មករា",
    February: "កុម្ភៈ",
    March: "មីនា",
    April: "មេសា",
    May: "ឧសភា",
    June: "មិថុនា",
    July: "កក្កដា",
    August: "សីហា",
    September: "កញ្ញា",
    October: "តុលា",
    November: "វិច្ឆិកា",
    December: "ធ្នូ",
  };
  const toKhmerDigits = (value) => value.replace(/\d/g, (digit) => "០១២៣៤៥៦៧៨៩"[Number(digit)]);
  parts.weekday = khmerWeekdays[parts.weekday];
  parts.month = khmerMonths[parts.month];
  ["day", "year", "hour", "minute"].forEach((key) => {
    parts[key] = toKhmerDigits(parts[key]);
  });
  parts.dayPeriod = parts.dayPeriod === "AM" ? "ព្រឹក" : "ល្ងាច";
  return parts;
}

function formattedEventDate() {
  const parts = getDateParts();
  if (language === "en") {
    return `${parts.weekday}, ${parts.month} ${parts.day}, ${parts.year} · ${parts.hour}:${parts.minute} ${parts.dayPeriod}`;
  }
  return `ថ្ងៃ${parts.weekday} ទី${parts.day} ខែ${parts.month} ឆ្នាំ${parts.year} · ម៉ោង ${parts.hour}:${parts.minute} ${parts.dayPeriod}`;
}

function formattedScheduleDate(date) {
  const parts = getDateParts(date);
  if (language === "en") {
    return `${parts.weekday} · ${parts.month} ${parts.day}, ${parts.year}`;
  }
  return `ថ្ងៃ${parts.weekday} · ទី${parts.day} ខែ${parts.month} ឆ្នាំ${parts.year}`;
}

function updateDateCard() {
  const parts = getDateParts();
  document.querySelector("#date-weekday").textContent = language === "km" ? `ថ្ងៃ${parts.weekday}` : parts.weekday;
  document.querySelector("#date-day").textContent = parts.day;
  document.querySelector("#date-month").textContent = language === "km"
    ? `ខែ${parts.month} · ${parts.year}`
    : `${parts.month} · ${parts.year}`;
  document.querySelector("#date-time").textContent = language === "km"
    ? `ម៉ោង ${parts.hour}:${parts.minute} ${parts.dayPeriod}`
    : `${parts.hour}:${parts.minute} ${parts.dayPeriod}`;
}

function updateCountdown() {
  const fields = {
    days: document.querySelector("#days"),
    hours: document.querySelector("#hours"),
    minutes: document.querySelector("#minutes"),
    seconds: document.querySelector("#seconds"),
  };
  const note = document.querySelector("#countdown-note");
  const remaining = weddingDate.getTime() - Date.now();

  if (remaining <= 0) {
    Object.values(fields).forEach((field) => {
      field.textContent = "0";
    });
    note.textContent = language === "km"
      ? "សូមអបអរសាទរ! ថ្ងៃពិសេសរបស់យើងបានមកដល់ហើយ។"
      : "Congratulations! Our special day is here.";
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  fields.days.textContent = String(Math.floor(seconds / 86400));
  fields.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  fields.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  fields.seconds.textContent = String(seconds % 60).padStart(2, "0");
  note.textContent = formattedEventDate();
}

function applyLanguage() {
  document.documentElement.lang = language;
  englishText.forEach((element) => {
    element.textContent = language === "en" ? element.dataset.english : element.dataset.khmer;
  });
  placeholderFields.forEach((field) => {
    field.placeholder = language === "en"
      ? field.dataset.englishPlaceholder
      : field.dataset.khmerPlaceholder;
  });

  const languageButton = document.querySelector("#language-toggle");
  languageButton.textContent = language === "km" ? "English" : "ភាសាខ្មែរ";
  languageButton.setAttribute("aria-label", language === "km" ? "Switch to English" : "ប្តូរទៅភាសាខ្មែរ");

  document.querySelector("#hero-date").textContent = formattedEventDate();
  document.querySelector("#hero-location").textContent = language === "km"
    ? config.venueKhmer
    : config.venueEnglish;
  document.title = `${config.groomName} & ${config.brideName} | ${
    language === "km" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Wedding invitation"
  }`;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = language === "km"
    ? `សូមចូលរួមអបអរសាទរថ្ងៃពិសេសរបស់ ${config.groomName} និង ${config.brideName}។`
    : `Join ${config.groomName} and ${config.brideName} to celebrate their wedding.`;
  const dayBefore = new Date(weddingDate.getTime() - 24 * 60 * 60 * 1000);
  document.querySelector("#schedule-day-before").textContent = formattedScheduleDate(dayBefore);
  document.querySelector("#schedule-day-of").textContent = formattedScheduleDate(weddingDate);
  document.querySelector("#venue-address").textContent = config.venueAddress
    || (language === "km" ? config.venueKhmer : config.venueEnglish);
  document.querySelector("#maps-link").href = config.mapsUrl;
  document.querySelector("#rsvp-note").textContent = config.googleSheetsUrl
    ? (language === "km" ? "ការឆ្លើយតបនឹងត្រូវបានផ្ញើទៅ Google Sheets។" : "Your response will be sent to Google Sheets.")
    : (language === "km" ? "សារត្រូវរក្សាទុកក្នុងកម្មវិធីរុករកនេះប៉ុណ្ណោះ រហូតដល់កំណត់ Google Sheets។" : "Responses stay in this browser until Google Sheets is configured.");

  updateDateCard();
  updateCountdown();
  updateMusicLabel();
  renderWishes();
}

document.querySelector("#groom-name").textContent = config.groomName;
document.querySelector("#bride-name").textContent = config.brideName;
document.querySelector("#groom-name-detail").textContent = config.groomName;
document.querySelector("#bride-name-detail").textContent = config.brideName;
document.querySelector("#footer-groom").textContent = config.groomName;
document.querySelector("#footer-bride").textContent = config.brideName;
document.querySelector("#maps-link").href = config.mapsUrl;

document.querySelector("#language-toggle").addEventListener("click", () => {
  language = language === "km" ? "en" : "km";
  applyLanguage();
});

const shareButton = document.querySelector("#share-button");
const shareStatus = document.querySelector("#share-status");
let shareStatusTimer;

function showShareStatus(message) {
  shareStatus.textContent = message;
  shareStatus.classList.add("is-visible");
  window.clearTimeout(shareStatusTimer);
  shareStatusTimer = window.setTimeout(() => {
    shareStatus.classList.remove("is-visible");
  }, 3500);
}

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: language === "km"
      ? `សូមចូលរួមអបអរសាទរពិធីអាពាហ៍ពិពាហ៍របស់ ${config.groomName} និង ${config.brideName}។`
      : `Join us to celebrate the wedding of ${config.groomName} and ${config.brideName}.`,
    url: window.location.href.split("?")[0],
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Could not share the invitation.", error);
        showShareStatus(language === "km" ? "មិនអាចចែករំលែកបានទេ។" : "Could not share the invitation.");
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(shareData.url);
    showShareStatus(language === "km" ? "បានចម្លងតំណលិខិតអញ្ជើញហើយ។" : "Invitation link copied.");
  } catch (error) {
    console.error("Could not copy the invitation link.", error);
    showShareStatus(`${language === "km" ? "ចម្លងតំណនេះ៖" : "Copy this link:"} ${shareData.url}`);
  }
});

const audio = document.querySelector("#background-music");
const musicButton = document.querySelector("#music-toggle");
let musicContext;
let musicTimer;
let musicStarted = false;

function playOriginalInstrumental() {
  musicContext = musicContext || new (window.AudioContext || window.webkitAudioContext)();
  const master = musicContext.createGain();
  master.gain.setValueAtTime(0.0001, musicContext.currentTime);
  master.gain.exponentialRampToValueAtTime(0.075, musicContext.currentTime + 0.8);
  master.connect(musicContext.destination);

  const melody = [261.63, 293.66, 329.63, 392.00, 349.23, 329.63, 293.66, 261.63];
  let step = 0;

  const scheduleNote = () => {
    if (!musicStarted) return;
    const note = melody[step % melody.length];
    const oscillator = musicContext.createOscillator();
    const gain = musicContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(note, musicContext.currentTime);
    gain.gain.setValueAtTime(0.0001, musicContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, musicContext.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, musicContext.currentTime + 1.25);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    oscillator.stop(musicContext.currentTime + 1.3);

    step += 1;
  };

  scheduleNote();
  musicTimer = window.setInterval(scheduleNote, 1500);
  musicStarted = true;
  master.gain.cancelScheduledValues(musicContext.currentTime);
  master.gain.setValueAtTime(0.075, musicContext.currentTime);
  return master;
}

let musicMaster;
musicButton.disabled = false;

function updateMusicLabel() {
  const playing = musicStarted;
  musicButton.textContent = playing
    ? (language === "km" ? "♫ បិទតន្ត្រី" : "♫ Pause music")
    : (language === "km" ? "♫ បើកតន្ត្រី" : "♫ Play music");
  musicButton.setAttribute("aria-pressed", String(playing));
}

musicButton.addEventListener("click", async () => {
  try {
    if (!musicStarted) {
      musicMaster = playOriginalInstrumental();
      updateMusicLabel();
      return;
    }

    musicStarted = false;
    window.clearInterval(musicTimer);
    if (musicMaster) {
      musicMaster.gain.cancelScheduledValues(musicContext.currentTime);
      musicMaster.gain.setValueAtTime(
        Math.max(0.0001, musicMaster.gain.value),
        musicContext.currentTime
      );
      musicMaster.gain.exponentialRampToValueAtTime(
        0.0001,
        musicContext.currentTime + 0.35
      );
    }
    updateMusicLabel();
  } catch (error) {
    console.error("Could not play the original instrumental.", error);
    window.alert(language === "km"
      ? "កម្មវិធីទូរស័ព្ទបានទប់ស្កាត់សំឡេង។ សូមចុចប៊ូតុងម្តងទៀត។"
      : "Your browser blocked the music. Tap the button again.");
  }
});

document.querySelector("#calendar-button").addEventListener("click", () => {
  const toIcsUtc = (date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const endDate = new Date(weddingDate.getTime() + 3 * 60 * 60 * 1000);
  const escapeIcs = (value) => String(value).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
  const calendarEvent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//KM",
    "BEGIN:VEVENT",
    `DTSTART:${toIcsUtc(weddingDate)}`,
    `DTEND:${toIcsUtc(endDate)}`,
    `SUMMARY:${escapeIcs(`Wedding celebration: ${config.groomName} & ${config.brideName}`)}`,
    `LOCATION:${escapeIcs(config.venueAddress || config.venueKhmer)}`,
    "DESCRIPTION:Join us to celebrate our wedding.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const file = new Blob([calendarEvent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "wedding-invitation.ics";
  link.click();
  URL.revokeObjectURL(url);
});

const galleryButtons = [...document.querySelectorAll("[data-photo-index]")];
const photoUrls = Array.isArray(config.photoUrls) ? config.photoUrls : [];
const photoViewer = document.querySelector("#photo-viewer");
const photoViewerImage = document.querySelector("#photo-viewer-image");

galleryButtons.forEach((button, index) => {
  const photoUrl = photoUrls[index];
  if (!photoUrl) return;

  const image = document.createElement("img");
  image.src = photoUrl;
  image.alt = language === "km"
    ? `រូបថតកូនប្រុស ${config.groomName} ${index + 1}`
    : `Portrait ${index + 1} of ${config.groomName}`;
  image.loading = "lazy";
  button.prepend(image);
  button.disabled = false;
  button.addEventListener("click", () => {
    photoViewerImage.src = photoUrl;
    photoViewerImage.alt = image.alt;
    photoViewer.showModal();
  });
});

document.querySelector("#photo-viewer-close").addEventListener("click", () => photoViewer.close());
photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

document.querySelector("#venue-map").src =
  `https://maps.google.com/maps?q=${encodeURIComponent(config.venueAddress || config.venueEnglish)}&output=embed`;

const form = document.querySelector("#rsvp-form");
const wishesList = document.querySelector("#wishes-list");
const storageKey = "wedding-invitation-wishes";

if (config.googleSheetsUrl) {
  form.action = config.googleSheetsUrl;
  form.method = "post";
  form.target = "_blank";
}

function readWishes() {
  try {
    const savedWishes = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(savedWishes) ? savedWishes : [];
  } catch (error) {
    console.error("Could not read saved wishes.", error);
    return [];
  }
}

function renderWishes() {
  wishesList.replaceChildren();
  readWishes().slice().reverse().forEach((wish) => {
    const article = document.createElement("article");
    article.className = "wish";
    const name = document.createElement("strong");
    name.textContent = wish.name;
    const meta = document.createElement("span");
    meta.className = "wish-meta";
    meta.textContent = `· ${wish.attendance === "yes"
      ? (language === "km" ? "ចូលរួម" : "Attending")
      : (language === "km" ? "មិនអាចចូលរួម" : "Unable to attend")}`;
    const message = document.createElement("p");
    message.textContent = wish.message;
    article.append(name, meta, message);
    wishesList.append(article);
  });
}

if (!config.googleSheetsUrl) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const wish = {
      name: String(formData.get("name")).trim(),
      attendance: String(formData.get("attendance")),
      message: String(formData.get("message")).trim(),
    };
    if (!wish.name || !wish.message) return;

    try {
      const wishes = readWishes();
      wishes.push(wish);
      localStorage.setItem(storageKey, JSON.stringify(wishes));
      form.reset();
      renderWishes();
    } catch (error) {
      console.error("Could not save your wish.", error);
      window.alert(language === "km"
        ? "មិនអាចរក្សាទុកសារបានទេ។ សូមព្យាយាមម្តងទៀត។"
        : "Your wish could not be saved. Please try again.");
    }
  });
}

applyLanguage();
