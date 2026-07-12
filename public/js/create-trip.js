document.addEventListener("DOMContentLoaded", async () => {
  const vehicle = document.getElementById("vehicle-select");
  const driver = document.getElementById("driver");
  const dispatchBtn = document.getElementById("btn-dispatch");

  // Load Vehicles
  const vehicles = await fetch("/api/vehicles").then((r) => r.json());

  vehicle.innerHTML = `<option value="">Select Vehicle</option>`;

  vehicles.forEach((v) => {
    vehicle.innerHTML += `
            <option value="${v.vehicle_id}">
                ${v.registration_number}
            </option>
        `;
  });

  // Load Drivers
  const drivers = await fetch("/api/drivers").then((r) => r.json());

  driver.innerHTML = `<option value="">Select Driver</option>`;

  drivers.forEach((d) => {
    driver.innerHTML += `
            <option value="${d.driver_id}">
                ${d.driver_name}
            </option>
        `;
  });

  dispatchBtn.addEventListener("click", async () => {
    const body = {
      vehicle_id: vehicle.value,

      driver_id: driver.value,

      source: document.getElementById("source").value,

      destination: document.getElementById("destination").value,

      cargo_weight: document.getElementById("cargo-weight").value,

      planned_distance_km: document.getElementById("planned_distance").value,

      dispatch_date: document.getElementById("dispatch_date").value,
    };

    const res = await fetch("/api/trips", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(body),
    });

    if (res.ok) {
      alert("Trip Created Successfully");

      location.reload();
    } else {
      alert("Error");
    }
  });
});
