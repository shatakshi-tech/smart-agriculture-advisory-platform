
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout, ArrowLeft } from "lucide-react";
import API from "../services/api";

function CropRecommendation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const payload = Object.fromEntries(
        Object.entries(formData).map(([key, value]) => [
          key,
          Number(value),
        ])
      );

      const response = await API.post(
        "/api/crops/recommend",
        payload
      );

      setResult(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.detail?.[0]?.msg ||
        err.response?.data?.message ||
        "Unable to generate recommendation. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "N", label: "Nitrogen (N)", min: 0, max: 200, step: 1 },
    { name: "P", label: "Phosphorus (P)", min: 0, max: 200, step: 1 },
    { name: "K", label: "Potassium (K)", min: 0, max: 250, step: 1 },
    { name: "temperature", label: "Temperature (°C)", min: -10, max: 60, step: 0.1 },
    { name: "humidity", label: "Humidity (%)", min: 0, max: 100, step: 0.1 },
    { name: "ph", label: "Soil pH", min: 0, max: 14, step: 0.1 },
    { name: "rainfall", label: "Rainfall (mm)", min: 0, max: 1000, step: 0.1 },
  ];

  return (
    <div className="app-container">
      <header className="recommendation-header">
        <button className="back-button" onClick={() => navigate("/")}>
          <ArrowLeft size={18} /> Dashboard
        </button>
        <h1>Crop Recommendation</h1>
        <p>Enter soil and environmental parameters to get an AI-powered crop prediction.</p>
      </header>

      <main className="recommendation-container">
        <form className="recommendation-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <Sprout size={25} />
            <div>
              <h2>Soil & Environmental Details</h2>
              <p>Enter all seven parameters below.</p>
            </div>
          </div>

          <div className="form-grid">
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>
                <input
                  id={field.name}
                  type="number"
                  name={field.name}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={`Enter ${field.label}`}
                  required
                />
              </div>
            ))}
          </div>

          <button
            className="recommend-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Get Crop Recommendation"}
          </button>

          {error && <p className="error-message">{error}</p>}
        </form>

        {result && (
          <section className="result-card">
            <Sprout size={35} />
            <h2>Recommended Crop</h2>
            <h1>{result.recommended_crop}</h1>
            <p>
              Model confidence: {result.model_confidence_percent}%
            </p>
            <small>
              This is a model prediction, not a guarantee of field suitability.
            </small>
          </section>
        )}
      </main>
    </div>
  );
}

export default CropRecommendation;
