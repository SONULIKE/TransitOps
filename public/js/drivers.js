const drivers = [
  {
    id: "EMP-001",
    name: "Rahul Sharma",
    licenseNumber: "WB2025001245",
    category: "HMV",
    expiry: "12 Jan 2028",
    contact: "+91 9876543210",
    trip: "Kolkata → Delhi",
    safety: 95,
    status: "Available",
  },

  {
    id: "EMP-002",
    name: "Amit Roy",
    licenseNumber: "WB2025002458",
    category: "Trailer",
    expiry: "19 Aug 2027",
    contact: "+91 9831012345",
    trip: "Mumbai → Chennai",
    safety: 89,
    status: "On Trip",
  },

  {
    id: "EMP-003",
    name: "Raj Singh",
    licenseNumber: "DL2024012458",
    category: "HMV",
    expiry: "05 Jan 2029",
    contact: "+91 9810011223",
    trip: "Delhi → Jaipur",
    safety: 98,
    status: "Available",
  },

  {
    id: "EMP-004",
    name: "Sourav Das",
    licenseNumber: "WB2023125487",
    category: "LMV",
    expiry: "16 Feb 2026",
    contact: "+91 7003123456",
    trip: "Idle",
    safety: 82,
    status: "Leave",
  },
];

const tbody = document.getElementById("drivers-table-body");

renderDrivers(drivers);

function renderDrivers(driverList) {
  tbody.innerHTML = "";

  driverList.forEach((driver) => {
    let statusClass = "";

    switch (driver.status) {
      case "Available":
        statusClass = "bg-green-500/10 text-green-400";
        break;

      case "On Trip":
        statusClass = "bg-blue-500/10 text-blue-400";
        break;

      case "Leave":
        statusClass = "bg-yellow-500/10 text-yellow-400";
        break;

      default:
        statusClass = "bg-red-500/10 text-red-400";
    }

    tbody.innerHTML += `

<tr class="hover:bg-white/[0.02] transition-all group">

<td class="px-6 py-5">

<div class="flex items-center gap-3">

<div class="w-11 h-11 rounded-full bg-[#F59E0B]/10 flex items-center justify-center">

<iconify-icon
icon="solar:user-linear"
class="text-[#F59E0B]"
width="22">
</iconify-icon>

</div>

<div>

<p class="text-sm font-semibold text-white">
${driver.name}
</p>

<p class="text-xs text-neutral-500">
${driver.id}
</p>

</div>

</div>

</td>

<td class="px-6 py-5">

<p class="text-sm text-white">

${driver.licenseNumber}

</p>

</td>

<td class="px-6 py-5">

<span
class="px-2 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs">

${driver.category}

</span>

</td>

<td class="px-6 py-5">

${driver.expiry}

</td>

<td class="px-6 py-5">

${driver.contact}

</td>

<td class="px-6 py-5">

${driver.trip}

</td>

<td class="px-6 py-5">

<div class="flex items-center gap-3">

<div class="w-24 bg-white/10 rounded-full h-2">

<div
class="bg-green-500 h-2 rounded-full"
style="width:${driver.safety}%">
</div>

</div>

<span class="text-xs">

${driver.safety}%

</span>

</div>

</td>

<td class="px-6 py-5">

<span
class="inline-flex items-center px-3 py-1 rounded-full text-xs ${statusClass}">

${driver.status}

</span>

</td>

</tr>

`;
  });
}
