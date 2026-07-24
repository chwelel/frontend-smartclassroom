const API_URL = "http://127.0.0.1:8000/api/attendance/sensor-data/";

export async function fetchLatestSensorData() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (Array.isArray(data) && data.length > 0) {
      return data[0];
    }

    return null;
  } catch (error) {
    console.error("Latest sensor error:", error);
    return null;
  }
}

export async function fetchSensorHistory() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (Array.isArray(data)) {
      return data.slice(0, 20);
    }

    return [];
  } catch (error) {
    console.error("Sensor history error:", error);
    return [];
  }
}