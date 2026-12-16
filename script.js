const weddingDate = new Date("2026-12-16T17:00:00+07:00");
const countdownFields = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};
const countdownNote = document.querySelector("#countdown-note");

function updateCountdown() {
  const remaining = weddingDate.getTime() - Date.now();

  if (remaining <= 0) {
    Object.values(countdownFields).forEach((field) => {
      field.textContent = "0";
    });
    countdownNote.textContent = "សូមអបអរសាទរ! ថ្ងៃពិសេសរបស់យើងបានមកដល់ហើយ។";
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  countdownFields.days.textContent = String(Math.floor(seconds / 86400));
  countdownFields.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownFields.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownFields.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

document.querySelector("#calendar-button").addEventListener("click", () => {
  const start = "20261216T100000Z";
  const end = "20261216T130000Z";
  const calendarEvent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//KM",
    "BEGIN:VEVENT",
    `DTSTART:${start}`,
    `DTEND:${end}`,
    "SUMMARY:សិរីមង្គលអាពាហ៍ពិពាហ៍ សុខជា និង ស្រីនូ",
    "LOCATION:ភ្នំពេញ\\, កម្ពុជា",
    "DESCRIPTION:សូមចូលរួមអបអរសាទរពិធីអាពាហ៍ពិពាហ៍",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const file = new Blob([calendarEvent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "wedding-invitation.ics";
  link.click();
  URL.revokeObjectURL(link.href);
});

const form = document.querySelector("#rsvp-form");
const wishesList = document.querySelector("#wishes-list");
const storageKey = "wedding-invitation-wishes";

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
    meta.textContent = `· ${wish.attendance}`;
    const message = document.createElement("p");
    message.textContent = wish.message;
    article.append(name, meta, message);
    wishesList.append(article);
  });
}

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
    window.alert("មិនអាចរក្សាទុកសារបានទេ។ សូមព្យាយាមម្តងទៀត។");
  }
});

renderWishes();
