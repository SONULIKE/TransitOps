document.addEventListener("DOMContentLoaded", async () => {
  const btn = document.getElementById("saveSettings");

  btn.addEventListener("click", async () => {
    const body = {
      depotName: document.getElementById("depotName").value,

      organizationName: document.getElementById("organizationName").value,

      currency: document.getElementById("currency").value,

      distanceUnit: document.getElementById("distanceUnit").value,

      weightUnit: document.getElementById("weightUnit").value,

      fuelUnit: document.getElementById("fuelUnit").value,

      timezone: document.getElementById("timezone").value,

      language: document.getElementById("language").value,
    };

    const response = await fetch("/api/settings", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(body),
    });

    const result = await response.json();

    alert(result.message);
  });
});
