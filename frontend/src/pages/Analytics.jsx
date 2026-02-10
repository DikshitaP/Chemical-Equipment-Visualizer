import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function Analytics() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/analytics/${id}/`
        );
        setData(res.data);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      }
    };

    fetchAnalytics();
  }, [id]);

  if (!data) return <p style={{ color: "white" }}>Loading...</p>;

  // Pie Chart Data
  const pieData = {
    labels: Object.keys(data.type_distribution),
    datasets: [
      {
        label: "Equipment Types",
        data: Object.values(data.type_distribution),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
        ],
        borderWidth: 1,
      },
    ],
  };

  // Bar Chart Data
  const barData = {
    labels: ["Flowrate", "Pressure", "Temperature"],
    datasets: [
      {
        label: "Average Values",
        data: [
          data.avg_flowrate,
          data.avg_pressure,
          data.avg_temperature,
        ],
        backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56"],
      },
    ],
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      padding: "40px",
      backgroundColor: "#121212",
      color: "#ffffff",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <h1 style={{ marginBottom: "20px" }}>Analytics Dashboard</h1>

    <div style={{ marginBottom: "20px", fontSize: "18px" }}>
      <p><strong>Total Equipment:</strong> {data.total_equipment}</p>
      <p><strong>Average Flowrate:</strong> {data.avg_flowrate}</p>
      <p><strong>Average Pressure:</strong> {data.avg_pressure}</p>
      <p><strong>Average Temperature:</strong> {data.avg_temperature}</p>
    </div>

    <div style={{ width: "400px", marginTop: "30px" }}>
      <h2>Equipment Type Distribution</h2>
      <Pie data={pieData} />
    </div>

    <div style={{ width: "500px", marginTop: "50px" }}>
      <h2>Average Metrics Comparison</h2>
      <Bar data={barData} />
    </div>
  </div>
);

}

export default Analytics;
