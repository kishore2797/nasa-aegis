import { useState } from 'react';
import { RoverStatus } from './components/RoverStatus';
import { TargetList } from './components/TargetList';
import { ScienceData } from './components/ScienceData';
import { MissionControl } from './components/MissionControl';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCollect = () => setRefreshKey((k) => k + 1);

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🛸</span>
          <div>
            <h1>AEGIS</h1>
            <p>Autonomous Exploration for Gathering Increased Science</p>
          </div>
        </div>
        <div className="header-badge">MISSION CONTROL</div>
      </header>

      <main className="main">
        <section className="rover-section">
          <RoverStatus />
        </section>

        <section className="targets-section">
          <TargetList onCollect={handleCollect} refresh={refreshKey} />
        </section>

        <section className="science-section">
          <ScienceData refresh={refreshKey} />
        </section>

        <section className="control-section">
          <MissionControl />
        </section>
      </main>

      <footer className="footer">
        <span>NASA AEGIS Simulation</span>
        <span>Inspired by Perseverance Rover • Mars 2020</span>
      </footer>
    </div>
  );
}

export default App;
