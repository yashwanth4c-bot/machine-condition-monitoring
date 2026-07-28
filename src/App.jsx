import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const TEMPERATURE_THRESHOLD = 70;
  const CONSECUTIVE_LIMIT = 3;

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/machineData.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load data");
        }
        return res.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setError("Error loading data");
        setLoading(false);
      });
  }, []);

  // Calculate alert status based on consecutive readings
  const processedData = data.map((item, index) => {
    let status = "Normal";

    if (item.temperature > TEMPERATURE_THRESHOLD) {
      let count = 1;

      for (
        let i = index - 1;
        i >= 0 &&
        data[i].machine_id === item.machine_id;
        i--
      ) {
        if (data[i].temperature > TEMPERATURE_THRESHOLD) {
          count++;
        } else {
          break;
        }
      }

      if (count >= CONSECUTIVE_LIMIT) {
        status = "Warning";
      }
    }

    return {
      ...item,
      status,
    };
  });

  const filteredData = processedData.filter((item) => {
    const searchMatch = item.machine_id
      .toLowerCase()
      .includes(search.toLowerCase());

    const filterMatch =
      filter === "All"
        ? true
        : item.status === filter;

    return searchMatch && filterMatch;
  });

  const totalMachines = filteredData.length;

  const warningCount = filteredData.filter(
    (item) => item.status === "Warning"
  ).length;

  const avgTemperature =
    filteredData.length > 0
      ? (
          filteredData.reduce(
            (sum, item) => sum + item.temperature,
            0
          ) / filteredData.length
        ).toFixed(1)
      : 0;

  const avgVibration =
    filteredData.length > 0
      ? (
          filteredData.reduce(
            (sum, item) => sum + item.vibration,
            0
          ) / filteredData.length
        ).toFixed(1)
      : 0;

  if (loading) {
    return (
      <div className="container">
        <h2 style={{ textAlign: "center" }}>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h2 style={{ color: "red", textAlign: "center" }}>
          {error}
        </h2>
      </div>
    );
  }
    return (
    <div className="container">
      <h1>Machine Condition Monitoring</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search Machine ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Normal">Normal</option>
          <option value="Warning">Warning</option>
        </select>
      </div>

      <div className="dashboard">
        <div className="card">
          <h3>Total Readings</h3>
          <h2>{totalMachines}</h2>
        </div>

        <div className="card">
          <h3>Warnings</h3>
          <h2>{warningCount}</h2>
        </div>

        <div className="card">
          <h3>Avg Temperature</h3>
          <h2>{avgTemperature}°C</h2>
        </div>

        <div className="card">
          <h3>Avg Vibration</h3>
          <h2>{avgVibration}</h2>
        </div>
      </div>

      <p>
        <b>Showing {filteredData.length} Records</b>
      </p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Machine</th>
            <th>Vibration</th>
            <th>Temperature (°C)</th>
            <th>Alert</th>
            <th>Recorded At</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <tr key={item.reading_id}>
                <td>{item.reading_id}</td>
                <td>{item.machine_id}</td>
                <td>{item.vibration}</td>
                <td>{item.temperature}</td>

                <td
                  className={
                    item.status === "Warning"
                      ? "warning"
                      : "normal"
                  }
                >
                  {item.status}
                </td>

                <td>{item.recorded_at}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-records">
                No Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;