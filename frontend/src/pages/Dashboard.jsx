
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

import {
  Sprout,
  CloudRain,
  Thermometer,
  Droplets
} from "lucide-react";

function Dashboard() {
  return (
    <div className="app-container">
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <main className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <h1>Dashboard</h1>
              <p>
                Welcome to your Smart Agriculture Advisory Platform.
              </p>
            </div>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Crop Recommendations"
              value="22"
              description="Crop categories supported"
              icon={Sprout}
            />

            <StatCard
              title="Soil Nutrients"
              value="N, P, K"
              description="Essential soil parameters"
              icon={Droplets}
            />

            <StatCard
              title="Weather Factors"
              value="3"
              description="Temperature, humidity and rainfall"
              icon={CloudRain}
            />

            <StatCard
              title="Soil pH"
              value="0–14"
              description="Input parameter range"
              icon={Thermometer}
            />
          </div>

          <section className="welcome-card">
            <div>
              <span className="welcome-tag">AI POWERED AGRICULTURE</span>
              <h2>Make smarter farming decisions</h2>
              <p>
                Get crop recommendations using soil nutrients,
                temperature, humidity, pH and rainfall data.
              </p>
            </div>

            <Sprout size={90} />
          </section>

          <section className="dashboard-section">
            <h2>Getting Started</h2>
            <p>
              Navigate to Crop Recommendation to enter your
              soil and environmental parameters.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
