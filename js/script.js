
const busTimetables = [
    {
        from: "Balangoda",
        to: "Colombo",
        type: "Normal",
        departure: "05:30 AM",
        arrival: "08:30 AM"
    },
    {
        from: "Balangoda",
        to: "Colombo",
        type: "Semi Luxury",
        departure: "06:00 AM",
        arrival: "08:45 AM"
    },
    {
        from: "Balangoda",
        to: "Ratnapura",
        type: "Normal",
        departure: "07:00 AM",
        arrival: "08:15 AM"
    }
];

function searchBuses() {
    const from = document.getElementById("from").value.trim().toLowerCase();
    const to = document.getElementById("to").value.trim().toLowerCase();
    const results = document.getElementById("results");

    if (!from || !to) {
        results.innerHTML = "<p>Please enter both destinations.</p>";
        return;
    }

    const matchingBuses = busTimetables.filter(bus =>
        bus.from.toLowerCase() === from &&
        bus.to.toLowerCase() === to
    );

    if (matchingBuses.length === 0) {
        results.innerHTML = "<p>No buses found for this route.</p>";
        return;
    }

    results.innerHTML = "<h2>Available Buses</h2>";

    matchingBuses.forEach(bus => {
        results.innerHTML += `
            <div class="bus-result">
                <h3>${bus.from} → ${bus.to}</h3>
                <p>Bus Type: ${bus.type}</p>
                <p>Departure: ${bus.departure}</p>
                <p>Arrival: ${bus.arrival}</p>
            </div>
        `;
    });
}

