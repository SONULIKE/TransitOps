const $=id=>document.getElementById(id);

let backup={};

document.addEventListener("DOMContentLoaded",()=>{

    loadSettings();

    $("btnSaveSettings").onclick=saveSettings;

    $("btnResetSettings").onclick=()=>fillForm(backup);

});

async function loadSettings(){

    const res=await fetch("/api/settings",{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("token")}`
        }
    });

    const r=await res.json();

    if(!r.success){
        alert(r.message);
        return;
    }

    backup=r.data.settings;

    fillForm(r.data.settings);

    loadRoles(r.data.roles);

}

function fillForm(s){

    $("depotName").value=s.depot_name;

    $("organizationName").value=s.organization_name;

    $("currency").value=s.currency;

    $("distanceUnit").value=s.distance_unit;

    $("weightUnit").value=s.weight_unit;

    $("fuelUnit").value=s.fuel_unit;

    $("timezone").value=s.timezone;

    $("language").value=s.language;

}

function icon(v){

    if(v==="full")
        return `<iconify-icon icon="solar:check-circle-bold" class="text-[#22C55E] text-lg"></iconify-icon>`;

    if(v==="view")
        return `<iconify-icon icon="solar:eye-bold" class="text-[#3B82F6] text-lg"></iconify-icon>`;

    return `<iconify-icon icon="solar:minus-circle-bold" class="text-neutral-600 text-lg"></iconify-icon>`;

}

function loadRoles(list){

    const tbody=$("rolesTable");

    tbody.innerHTML="";

    list.forEach(r=>{

        tbody.innerHTML+=`

        <tr class="hover:bg-white/[0.02]">

        <td class="px-6 py-4 font-medium text-white">${r.role_name}</td>

        <td class="text-center">${icon(r.fleet)}</td>

        <td class="text-center">${icon(r.drivers)}</td>

        <td class="text-center">${icon(r.trips)}</td>

        <td class="text-center">${icon(r.maintenance)}</td>

        <td class="text-center">${icon(r.expenses)}</td>

        <td class="text-center">${icon(r.analytics)}</td>

        <td class="text-center">${icon(r.settings)}</td>

        </tr>

        `;

    });

}

async function saveSettings(){

    const body={

        depot_name:$("depotName").value,

        organization_name:$("organizationName").value,

        currency:$("currency").value,

        distance_unit:$("distanceUnit").value,

        weight_unit:$("weightUnit").value,

        fuel_unit:$("fuelUnit").value,

        timezone:$("timezone").value,

        language:$("language").value

    };

    const res=await fetch("/api/settings",{

        method:"PUT",

        headers:{

            "Content-Type":"application/json",

            Authorization:`Bearer ${localStorage.getItem("token")}`

        },

        body:JSON.stringify(body)

    });

    const r=await res.json();

    alert(r.message);

    if(r.success)
        backup=body;

}