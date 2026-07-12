document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch("/api/dashboard", {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!result.success) {
      alert(result.message);

      return;
    }

    const data = result.dashboard;

    document.getElementById("activeVehicles").textContent = data.activeVehicles;

    document.getElementById("activeTrips").textContent = data.activeTrips;

    document.getElementById("vehiclesInShop").textContent = data.vehiclesInShop;

    document.getElementById("fleetUtilization").textContent =
      data.fleetUtilization + "%";

    document.getElementById("driversOnDuty").textContent = data.driversOnDuty;

    document.getElementById("pendingTrips").textContent = data.pendingTrips;

    document.getElementById("availableVehicles").textContent =
      data.availableVehicles;
  } catch (err) {
    console.error(err);
  }
});
