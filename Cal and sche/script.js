const enterBtn = document.getElementById("enterBtn");
const calendarSection = document.getElementById("calendarSection");
const calendarGrid = document.getElementById("calendarGrid");
const schedule = document.getElementById("schedule");

const eventDates = {
  "2025-06-01": {
    title: "Tech Symposium",
    time: "10:00 AM - 4:00 PM",
    venue: "Gm Hallamma Auditorium",
    desc: "An event showcasing technical projects and presentations."
  },
  "2025-06-05": {
    title: "Art & Culture Show",
    time: "1:00 PM - 6:00 PM",
    venue: "Seminar hall",
    desc: "Celebration of art, music, and culture by students."
  },
  "2025-06-10": {
    title: "Guest Lecture on AI",
    time: "3:00 PM - 5:00 PM",
    venue: "Room 49, A Block",
    desc: "Talk by industry expert on latest AI trends."
  },
  "2025-06-12": {
    title: "Coding Hackathon",
    time: "9:00 AM - 9:00 PM",
    venue: "Computer Lab",
    desc: "24-hour coding competition for all students."
  },
  "2025-06-15": {
    title: "Annual Sports Day",
    time: "9:00 AM - 5:00 PM",
    venue: "GMU quadrangle",
    desc: "Track and field events, team games, and awards."
  },
  "2025-06-18": {
    title: "Drama Club Play",
    time: "6:00 PM - 8:00 PM",
    venue: "Auditorium",
    desc: "A theatrical performance by the drama club."
  },
  "2025-06-22": {
    title: "Environmental Awareness Workshop",
    time: "11:00 AM - 2:00 PM",
    venue: "Seminar Hall",
    desc: "Interactive session on sustainability and environment."
  },
  "2025-06-30": {
    title: "Graduation Ceremony",
    time: "2:00 PM - 6:00 PM",
    venue: "G M Hallamma Auditorium",
    desc: "Celebration of graduating students."
  }
};

enterBtn.addEventListener("click", () => {
  document.querySelector(".welcome-card").classList.add("hidden");
  calendarSection.classList.remove("hidden");
  generateCalendar();
  displaySchedule();
});

function generateCalendar() {
  const daysInMonth = 30;
  calendarGrid.innerHTML = "";

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  dayNames.forEach(day => {
    const dayName = document.createElement("div");
    dayName.className = "day-name";
    dayName.textContent = day;
    calendarGrid.appendChild(dayName);
  });

  for (let i = 1; i <= daysInMonth; i++) {
    const date = `2025-06-${i.toString().padStart(2, "0")}`;
    const day = document.createElement("div");
    day.className = "day";
    day.textContent = i;

    if (eventDates[date]) {
      day.classList.add("event-day");
      day.title = eventDates[date].title;
      day.addEventListener("click", () => showPopup(date));
    }
    calendarGrid.appendChild(day);
  }
}

function displaySchedule() {
  schedule.innerHTML = "";
  for (const [date, event] of Object.entries(eventDates)) {
    const item = document.createElement("div");
    item.className = "event-item";
    item.innerHTML = `
      <div class="event-title">${event.title}</div>
      <div class="event-date-time">${date} | ${event.time}</div>
      <div class="event-venue">📍 ${event.venue}</div>
      <div class="event-desc">${event.desc}</div>
      <button class="add-calendar-btn" onclick='downloadICS(${JSON.stringify(event)}, "${date}")'>
        Add to Calendar
      </button>
    `;
    schedule.appendChild(item);
  }
}

function showPopup(date) {
  const event = eventDates[date];
  alert(`Event: ${event.title}\nDate: ${date}\nTime: ${event.time}\nVenue: ${event.venue}`);
}

function downloadICS(event, date) {
  const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${event.title}
DTSTART:${formatDateToICS(date, event.time.split(" - ")[0])}
DTEND:${formatDateToICS(date, event.time.split(" - ")[1])}
LOCATION:${event.venue}
DESCRIPTION:${event.desc}
END:VEVENT
END:VCALENDAR`.trim();

  const blob = new Blob([icsContent], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.title.replace(/\s+/g, "_")}.ics`;
  a.click();

  URL.revokeObjectURL(url);
}

function formatDateToICS(dateStr, timeStr) {
  const [year, month, day] = dateStr.split("-");
  const [hourStr, minuteStr] = timeStr.match(/\d{1,2}:\d{2}/)[0].split(":");
  let hour = parseInt(hourStr, 10);
  let minute = parseInt(minuteStr, 10);

  if (timeStr.toLowerCase().includes("pm") && hour < 12) hour += 12;
  if (timeStr.toLowerCase().includes("am") && hour === 12) hour = 0;

  return `${year}${month}${day}T${hour.toString().padStart(2, "0")}${minute.toString().padStart(2, "0")}00`;
}
