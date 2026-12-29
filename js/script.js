
const busTimetables = [

    // BALANGODA - COLOMBO
    { destination: "Colombo", fromBalangoda: "03.20", fromDestination: "08.10", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "03.50", fromDestination: "17.45", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "04.00", fromDestination: "16.40", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "04.20", fromDestination: "14.10", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "04.30", fromDestination: "10.15", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "04.40", fromDestination: "14.40", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "04.50", fromDestination: "10.45", route: "New Road" },
    { destination: "Colombo", fromBalangoda: "05.00", fromDestination: "00.30", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "05.35", fromDestination: "11.00", route: "New Road" },
    { destination: "Colombo", fromBalangoda: "05.50", fromDestination: "17.20", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "06.20", fromDestination: "11.50", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "06.55", fromDestination: "12.40", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "07.00", fromDestination: "16.00", route: "New Road" },
    { destination: "Colombo", fromBalangoda: "07.45", fromDestination: "13.10", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "08.00", fromDestination: "14.30", route: "New Road" },
    { destination: "Colombo", fromBalangoda: "08.30", fromDestination: "13.30", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "09.00", fromDestination: "14.15", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "10.15", fromDestination: "15.20", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "11.00", fromDestination: "16.00", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "11.50", fromDestination: "17.00", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "12.30", fromDestination: "07.20", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "13.00", fromDestination: "06.15", route: "Old Road" },
    { destination: "Colombo", fromBalangoda: "13.50", fromDestination: "09.20", route: "Old Road" },

    // BALANGODA - GALLE
    { destination: "Galle", fromBalangoda: "05.20", fromDestination: "13.20" },
    { destination: "Galle", fromBalangoda: "13.40", fromDestination: "07.00" },

    // BALANGODA - ALUTHGAMA
    { destination: "Aluthgama", fromBalangoda: "06.25", fromDestination: "13.30" },
    { destination: "Aluthgama", fromBalangoda: "12.20", fromDestination: "06.20" },

    // BALANGODA - KURUNEGALA
    { destination: "Kurunegala", fromBalangoda: "06.10", fromDestination: "12.20" },

    // BALANGODA - KANDY
    { destination: "Kandy", fromBalangoda: "06.50", fromDestination: "12.45" },
    { destination: "Kandy", fromBalangoda: "Around 14.30", fromDestination: "08.50",
      note: "This service goes only up to Avissawella." },

    // BALANGODA - MAWANELLA
    { destination: "Mawanella", fromBalangoda: "13.10",
      fromDestination: "05.45",
      note: "Return service starts from Warakapola via Ruwanwella." },

    // BALANGODA - KEGALLE
    { destination: "Kegalle", fromBalangoda: "06.45", fromDestination: "14.00" },
    { destination: "Kegalle", fromBalangoda: "07.20", fromDestination: "12.00" },

    // BALANGODA - BADULLA
    { destination: "Badulla", fromBalangoda: "06.30", fromDestination: "11.30" },

    // BALANGODA - KATARAGAMA
    { destination: "Kataragama", fromBalangoda: "13.30", fromDestination: "07.20" },

    // BALANGODA - ANURADHAPURA
    { destination: "Anuradhapura", fromBalangoda: "Saturday 06.15",
      fromDestination: "Sunday 08.30" },

    // BALANGODA - EMBILIPITIYA
    { destination: "Embilipitiya", fromBalangoda: "05.30", fromDestination: "07.55" },
    { destination: "Embilipitiya", fromBalangoda: "06.15", fromDestination: "08.55" },
    { destination: "Embilipitiya", fromBalangoda: "07.15", fromDestination: "13.30" },
    { destination: "Embilipitiya", fromBalangoda: "11.00", fromDestination: "15.35" },
    { destination: "Embilipitiya", fromBalangoda: "13.00", fromDestination: "16.45" },
    { destination: "Embilipitiya", fromBalangoda: "15.50", fromDestination: "-" },

    // BALANGODA - HATTON
    { destination: "Hatton", fromBalangoda: "06.15", fromDestination: "10.30" },
    { destination: "Hatton", fromBalangoda: "07.15", fromDestination: "11.30" },
    { destination: "Hatton", fromBalangoda: "08.30", fromDestination: "13.00" },
    { destination: "Hatton", fromBalangoda: "09.30", fromDestination: "14.00" },
    { destination: "Hatton", fromBalangoda: "10.30", fromDestination: "13.45" },
    { destination: "Hatton", fromBalangoda: "11.30", fromDestination: "15.50" },
    { destination: "Hatton", fromBalangoda: "12.30", fromDestination: "08.30" },
    { destination: "Hatton", fromBalangoda: "13.45", fromDestination: "09.30" },
    { destination: "Hatton", fromBalangoda: "15.50", fromDestination: "05.45" }
];


// CREATE CITY SUGGESTIONS AUTOMATICALLY
const cities = [
    "Balangoda",
    ...new Set(busTimetables.map(bus => bus.destination))
];

const cityList = document.getElementById("cities");

if (cityList) {
    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        cityList.appendChild(option);
    });
}


// SEARCH BUS TIMETABLE
function searchBuses() {

    const fromInput = document.getElementById("from").value.trim();
    const toInput = document.getElementById("to").value.trim();
    const results = document.getElementById("results");

    const from = cities.find(city =>
        city.toLowerCase() === fromInput.toLowerCase()
    );

    const to = cities.find(city =>
        city.toLowerCase() === toInput.toLowerCase()
    );

    if (!from || !to) {
        results.innerHTML = "<p>Please select valid cities from the suggestions.</p>";
        return;
    }

    if (from === to) {
        results.innerHTML = "<p>Please select two different cities.</p>";
        return;
    }

    let matchingBuses = [];
    let direction = "";

    if (from === "Balangoda") {
        direction = "fromBalangoda";
    } else if (to === "Balangoda") {
        direction = "fromDestination";
    } else {
        results.innerHTML = "<p>Timetable information is not available for this route.</p>";
        return;
    }

    matchingBuses = busTimetables
        .filter(bus => bus.destination === (from === "Balangoda" ? to : from))
        .map(bus => ({
            time: bus[direction],
            route: bus.route,
            note: bus.note
        }))
        .filter(bus => bus.time && bus.time !== "-");

    if (matchingBuses.length === 0) {
        results.innerHTML = "<p>No buses found for this route.</p>";
        return;
    }

    // Sort services by departure time
    matchingBuses.sort((a, b) => {
        const getMinutes = value => {
            const match = value.match(/(\d{1,2})\.(\d{2})/);
            return match ? Number(match[1]) * 60 + Number(match[2]) : Infinity;
        };

        return getMinutes(a.time) - getMinutes(b.time);
    });

    results.innerHTML = `<h2>Available Buses: ${from} to ${to}</h2>`;

    matchingBuses.forEach(bus => {
        const result = document.createElement("div");
        result.className = "bus-result";

        const heading = document.createElement("h3");
        heading.textContent = "Departure: " + bus.time;
        result.appendChild(heading);

        if (bus.route) {
            const routeText = document.createElement("p");
            routeText.textContent = "Route: " + bus.route;
            result.appendChild(routeText);
        }

        if (bus.note) {
            const noteText = document.createElement("p");
            noteText.textContent = bus.note;
            result.appendChild(noteText);
        }

        results.appendChild(result);
    });
}
