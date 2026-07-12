const timeElement = document.getElementById("current-time");
const dateElement = document.getElementById("current-date");

function updateTime() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours || 12;

  timeElement.textContent = `${hours}:${minutes} ${ampm}`;

  dateElement.textContent = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

updateTime();

setInterval(updateTime, 1000);
