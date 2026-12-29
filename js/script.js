
const busTimetables = [
    { balangoda: "03.20", colombo: "08.10", route: "Old Road" },
    { balangoda: "03.50", colombo: "17.45", route: "Old Road" },
    { balangoda: "04.00", colombo: "16.40", route: "Old Road" },
    { balangoda: "04.20", colombo: "14.10", route: "Old Road" },
    { balangoda: "04.30", colombo: "10.15", route: "Old Road" },
    { balangoda: "04.40", colombo: "14.40", route: "Old Road" },
    { balangoda: "04.50", colombo: "10.45", route: "New Road" },
    { balangoda: "05.00", colombo: "00.30", route: "Old Road" },
    { balangoda: "05.35", colombo: "11.00", route: "New Road" },
    { balangoda: "05.50", colombo: "17.20", route: "Old Road" },
    { balangoda: "06.20", colombo: "11.50", route: "Old Road" },
    { balangoda: "06.55", colombo: "12.40", route: "Old Road" },
    { balangoda: "07.00", colombo: "16.00", route: "New Road" },
    { balangoda: "07.45", colombo: "13.10", route: "Old Road" },
    { balangoda: "08.00", colombo: "14.30", route: "New Road" },
    { balangoda: "08.30", colombo: "13.30", route: "Old Road" },
    { balangoda: "09.00", colombo: "14.15", route: "Old Road" },
    { balangoda: "10.15", colombo: "15.20", route: "Old Road" },
    { balangoda: "11.00", colombo: "16.00", route: "Old Road" },
    { balangoda: "11.50", colombo: "17.00", route: "Old Road" },
    { balangoda: "12.30", colombo: "07.20", route: "Old Road" },
    { balangoda: "13.00", colombo: "06.15", route: "Old Road" },
    { balangoda: "13.50", colombo: "09.20", route: "Old Road" }
];

function searchBuses() {
    const from = document.getElementById("from").value.trim().toLowerCase();
    const to = document.getElementById("to").value.trim().toLowerCase();
    const results = document.getElementById("results");

    if (!from || !to) {
        results.innerHTML = "<p>Please enter both destinations.</p>";
        return;
    }

    let matchingBuses = [];

    if (from === "balangoda" && to === "colombo") {
        matchingBuses = busTimetables.map(bus => ({
            time: bus.balangoda,
            route: bus.route
        }));
    } 
    else if (from === "colombo" && to === "balangoda") {
        matchingBuses = busTimetables.map(bus => ({
            time: bus.colombo,
            route: bus.route
        }));
    }

    if (matchingBuses.length === 0) {
        results.innerHTML = "<p>No buses found for this route.</p>";
        return;
    }

    matchingBuses.sort((a, b) => {
        const toMinutes = time => {
            const [hours, minutes] = time.split(".").map(Number);
            return hours * 60 + minutes;
        };
        return toMinutes(a.time) - toMinutes(b.time);
    });

    results.innerHTML = `<h2>Available Buses: ${from} to ${to}</h2>`;

    matchingBuses.forEach(bus => {
        results.innerHTML += `
            <div class="bus-result">
                <h3>Departure: ${bus.time}</h3>
                <p>Route: <strong>${bus.route}</strong></p>
            </div>
        `;
    });
}
