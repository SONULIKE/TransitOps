document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/analytics");

    const result = await response.json();

    if (!result.success) return;

    const data = result.analytics;

    document.getElementById("fuelEfficiency").textContent = data.fuelEfficiency;

    document.getElementById("fleetUtilization").textContent =
      data.fleetUtilization + "%";

    document.getElementById("operationalCost").textContent =
      "₹" + data.operationalCost;

    document.getElementById("vehicleROI").textContent = data.vehicleROI + "%";
  } catch (err) {
    console.error(err);
  }
});
