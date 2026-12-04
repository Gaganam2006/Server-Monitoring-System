
from flask import Flask, render_template, jsonify
import psutil
import time
from datetime import datetime

app = Flask(__name__)

# Get server starting information
boot_time = psutil.boot_time()

# Store previous network information
previous_sent = psutil.net_io_counters().bytes_sent
previous_recv = psutil.net_io_counters().bytes_recv
previous_time = time.time()


# Home page
@app.route("/")
def dashboard():
    return render_template("index.html")


# Collect server information
@app.route("/api/metrics")
def metrics():

    global previous_sent, previous_recv, previous_time

    # CPU usage
    cpu = psutil.cpu_percent(interval=0.5)

    # Memory usage
    memory = psutil.virtual_memory()

    # Disk usage
    disk = psutil.disk_usage("/")

    # Server uptime
    uptime_seconds = int(time.time() - boot_time)

    days = uptime_seconds // 86400
    hours = (uptime_seconds % 86400) // 3600
    minutes = (uptime_seconds % 3600) // 60
    seconds = uptime_seconds % 60

    uptime = f"{days}d {hours}h {minutes}m {seconds}s"

    # Network information
    network = psutil.net_io_counters()

    current_time = time.time()
    elapsed = current_time - previous_time

    if elapsed > 0:
        upload_speed = (
            network.bytes_sent - previous_sent
        ) / elapsed

        download_speed = (
            network.bytes_recv - previous_recv
        ) / elapsed
    else:
        upload_speed = 0
        download_speed = 0

    previous_sent = network.bytes_sent
    previous_recv = network.bytes_recv
    previous_time = current_time

    # Return information to dashboard
    return jsonify({
        "cpu": cpu,
        "memory": memory.percent,
        "memory_used": round(memory.used / (1024 ** 3), 2),
        "memory_total": round(memory.total / (1024 ** 3), 2),
        "disk": disk.percent,
        "disk_used": round(disk.used / (1024 ** 3), 2),
        "disk_total": round(disk.total / (1024 ** 3), 2),
        "uptime": uptime,
        "upload": round(upload_speed / 1024, 2),
        "download": round(download_speed / 1024, 2),
        "time": datetime.now().strftime("%H:%M:%S")
    })


# Run application
import os

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
