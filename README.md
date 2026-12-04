# 🖥️ Server Monitoring System

## 📌 Project Overview
The Server Monitoring System is a real-time web-based dashboard developed using Python, Flask, HTML, CSS, and JavaScript. It monitors server health and displays important system performance metrics through an interactive dashboard.

## 🎯 Objectives
- Monitor CPU utilization.
- Track memory usage.
- Monitor disk usage.
- Display server uptime.
- Monitor network upload and download speeds.
- Visualize server performance through graphical charts.

## 🛠️ Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- Chart.js
- Docker
- Git and GitHub

## ✨ Key Features

- Real-time CPU usage monitoring.
- Memory utilization tracking.
- Disk usage monitoring.
- Server uptime calculation.
- Network upload and download speed monitoring.
- Interactive CPU and memory performance graphs.
- Automatic dashboard updates.
- Docker container support.
- Dark-themed user interface.

-Server-Monitoring-System/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── app.py
├── requirements.txt
├── Dockerfile
├── README.md
└── .gitignore

## 🚀 How to Run the Project

### Step 1: Clone the repository

```bash
git clone https://github.com/Gaganam2006/Server-Monitoring-System.git
```

### Step 2: Open the project folder

```bash
cd Server-Monitoring-System
```

### Step 3: Install dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Run the application

```bash
python app.py
```

### Step 5: Open in browser

```text
http://127.0.0.1:5000
```

## 🐳 Run Using Docker

Build the Docker image:

```bash
docker build -t server-monitoring .
```

Run the container:

```bash
docker run -d -p 5000:5000 --name server-monitor server-monitoring
```

Open:

```text
http://localhost:5000
```

## 👩‍💻 Developer

**Gagana M**

GitHub: Gaganam2006

## 📌 Conclusion

This project provides a simple and interactive solution for monitoring server performance. It helps users understand system resource utilization and network activity through real-time visualization.
## 📸 Dashboard Screenshots

### Dashboard Overview
![Dashboard Top](dashboard-top.png.png)

### Network Monitoring and Performance
![Dashboard Bottom](dashboard-bottom.png.png)
