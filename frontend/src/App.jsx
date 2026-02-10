import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHistory, uploadFile } from "./services/api";

function App() {
  const [history, setHistory] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await getHistory();
      setHistory(res.data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    try {
      await uploadFile(selectedFile);
      alert("File uploaded successfully!");
      setSelectedFile(null);
      fetchHistory();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed!");
    }
  };

  const handleViewAnalytics = (id) => {
    navigate(`/analytics/${id}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>
        ⚙️ Chemical Equipment Visualizer
      </h1>

      {/* Upload Section */}
      <div
        style={{
          backgroundColor: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px"
        }}
      >
        <h2>Upload CSV File</h2>

        <input type="file" onChange={handleFileChange} />

        <button
          onClick={handleUpload}
          style={{
            marginLeft: "10px",
            padding: "6px 12px",
            backgroundColor: "#22c55e",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            color: "white"
          }}
        >
          Upload
        </button>
      </div>

      {/* History Section */}
      <div
        style={{
          backgroundColor: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}
      >
        <h2>Upload History</h2>

        {history.length === 0 ? (
          <p>No uploads yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {history.map((item) => (
              <li
                key={item.id}
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  backgroundColor: "#334155",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <strong>{item.file_name}</strong>
                  <br />
                  <small>
                    {new Date(item.uploaded_at).toLocaleString()}
                  </small>
                </div>

                <button
                  onClick={() => handleViewAnalytics(item.id)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#3b82f6",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    color: "white"
                  }}
                >
                  View Analytics
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
