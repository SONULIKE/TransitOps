document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/trips");

    const trips = await response.json();

    const tbody = document.getElementById("tripTableBody");

    tbody.innerHTML = "";

    trips.forEach((trip) => {
      tbody.innerHTML += `

            <tr class="hover:bg-white/[0.02]">

                <td class="px-6 py-4 font-medium text-white">
                    TR${trip.trip_id}
                </td>

                <td class="px-6 py-4">
                    ${trip.source}
                </td>

                <td class="px-6 py-4">
                    ${trip.destination}
                </td>

                <td class="px-6 py-4">
                    ${trip.registration_number}
                </td>

                <td class="px-6 py-4">
                    ${trip.driver_name}
                </td>

                <td class="px-6 py-4">
                    ${trip.cargo_weight} kg
                </td>

                <td class="px-6 py-4">
                    ${trip.planned_distance_km} km
                </td>

                <td class="px-6 py-4">
                    ${new Date(trip.dispatch_date).toLocaleDateString()}
                </td>

                <td class="px-6 py-4">
                    -
                </td>

                <td class="px-6 py-4">
                    ${trip.status_name}
                </td>

                <td class="px-6 py-4">
                    -
                </td>

            </tr>

            `;
    });
  } catch (err) {
    console.error(err);
  }
});
