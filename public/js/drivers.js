document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/drivers");

    const drivers = await response.json();

    const tbody = document.getElementById("drivers-table-body");

    tbody.innerHTML = "";

    drivers.forEach((driver) => {
      tbody.innerHTML += `

          <tr class="hover:bg-white/[0.02]">

              <td class="px-6 py-4 font-medium text-white">
                  ${driver.driver_name}
              </td>

              <td class="px-6 py-4">
                  ${driver.license_number}
              </td>

              <td class="px-6 py-4">
                  ${driver.license_category}
              </td>

              <td class="px-6 py-4">
                  ${driver.license_expiry}
              </td>

              <td class="px-6 py-4">
                  ${driver.phone}
              </td>

              <td class="px-6 py-4 text-right">
                  -
              </td>

              <td class="px-6 py-4 text-right">
                  ${driver.safety_score}%
              </td>

              <td class="px-6 py-4 text-right">

                  <span class="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs">

                      ${driver.status_name}

                  </span>

              </td>

          </tr>

          `;
    });
  } catch (err) {
    console.error(err);
  }
});
