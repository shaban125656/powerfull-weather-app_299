const API_KEY = "f9c3add971bd42429b0160556250111";
const BASE = "https://api.weatherapi.com/v1/current.json";

const qEl = document.getElementById("q");
const go = document.getElementById("go");
const out = document.getElementById("out");
const status = document.getElementById("status");

async function fetchWeather(query) {
  if (!query) return showError("Please enter a location.");
  showStatus("Loading...", true);
  clearOut();
  try {
    const url = `${BASE}?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=yes`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    render(data);
  } catch (err) {
    showError("Could not fetch weather. " + err.message);
  } finally {
    showStatus("");
  }
}

function showStatus(text, busy) {
  if (!text) {
    status.innerHTML = "";
    go.disabled = false;
    return;
  }
  status.innerHTML = busy
    ? `<span class="loader"></span> ${text}`
    : text;
  go.disabled = !!busy;
}

function clearOut() {
  out.innerHTML = "";
}

function showError(msg) {
  out.innerHTML = `<div class="error">${msg}</div>`;
}

function render(d) {
  if (!d || !d.location || !d.current) return showError("Invalid response from API.");
  const loc = d.location;
  const cur = d.current;
  const iconUrl = cur.condition?.icon ? "https:" + cur.condition.icon : "";

  out.innerHTML = `
    <div class="result">
      <div class="icon">
        ${iconUrl ? `<img src="${iconUrl}" alt="${cur.condition.text}" />` : ""}
      </div>
      <div class="meta">
        <div class="temp">${Math.round(cur.temp_c)}°C / ${Math.round(cur.temp_f)}°F</div>
        <div class="desc">${cur.condition.text}</div>
        <div class="small">Location: ${loc.name}, ${loc.country}</div>
        <div class="small">Humidity: ${cur.humidity}% | Wind: ${cur.wind_kph} kph</div>
        <div class="small">Feels like: ${cur.feelslike_c}°C</div>
      </div>
    </div>
  `;
}

go.addEventListener("click", () => fetchWeather(qEl.value.trim()));
qEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather(qEl.value.trim());
});
