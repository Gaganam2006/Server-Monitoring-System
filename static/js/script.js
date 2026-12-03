
// Store chart history
const labels = [];
const cpuData = [];
const memoryData = [];

// Create CPU chart
const cpuChart = new Chart(
    document.getElementById("cpuChart"),
    {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "CPU Usage (%)",
                data: cpuData,
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.15)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    min: 0,
                    max: 100
                }
            }
        }
    }
);

// Create memory chart
const memoryChart = new Chart(
    document.getElementById("memoryChart"),
    {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Memory Usage (%)",
                data: memoryData,
                borderColor: "#4ade80",
                backgroundColor: "rgba(74, 222, 128, 0.15)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    min: 0,
                    max: 100
                }
            }
        }
    }
);


// Function to get server information
async function updateDashboard() {

    try {

        const response = await fetch("/api/metrics");

        if (!response.ok) {
            throw new Error("Unable to fetch server information");
        }

        const data = await response.json();

        // Update CPU
        document.getElementById("cpu").innerText =
            data.cpu + "%";

        // Update memory
        document.getElementById("memory").innerText =
            data.memory + "%";

        document.getElementById("memory-details").innerText =
            data.memory_used + " GB / " +
            data.memory_total + " GB";

        // Update disk
        document.getElementById("disk").innerText =
            data.disk + "%";

        document.getElementById("disk-details").innerText =
            data.disk_used + " GB / " +
            data.disk_total + " GB";

        // Update uptime
        document.getElementById("uptime").innerText =
            data.uptime;

        // Update network
        document.getElementById("upload").innerText =
            data.upload + " KB/s";

        document.getElementById("download").innerText =
            data.download + " KB/s";

        // Update time
        document.getElementById("lastUpdated").innerText =
            data.time;

        // Add graph values
        const currentTime = data.time;

        labels.push(currentTime);
        cpuData.push(data.cpu);
        memoryData.push(data.memory);

        // Keep only the latest 10 readings
        if (labels.length > 10) {
            labels.shift();
            cpuData.shift();
            memoryData.shift();
        }

        cpuChart.update();
        memoryChart.update();

    } catch (error) {

        console.error("Dashboard error:", error);

    }
}


// Update dashboard every 3 seconds
updateDashboard();
setInterval(updateDashboard, 3000);
