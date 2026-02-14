import { useState, useEffect } from 'react';
import { api } from '../api/client';

export function RoverStatus() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await api.getMissionStatus();
        setStatus(data);
        setError(null);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    const id = setInterval(fetch, 5000);
    return () => clearInterval(id);
  }, []);

  const setMode = async (mode) => {
    try {
      await api.setRoverMode(mode);
      setStatus((s) => ({ ...s, mode }));
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <div className="panel rover-status">Loading rover status...</div>;
  if (error) return <div className="panel rover-status error">API Error: {error}</div>;

  return (
    <div className="panel rover-status">
      <h3>Rover Status</h3>
      <div className="rover-grid">
        <div className="rover-item">
          <span className="label">Rover ID</span>
          <span className="value">{status.id}</span>
        </div>
        <div className="rover-item">
          <span className="label">Status</span>
          <span className="value status-badge active">{status.status}</span>
        </div>
        <div className="rover-item">
          <span className="label">Sol</span>
          <span className="value">{status.sol}</span>
        </div>
        <div className="rover-item">
          <span className="label">Power</span>
          <span className="value">
            <span className="power-bar">
              <span className="power-fill" style={{ width: `${status.power}%` }} />
            </span>
            {status.power}%
          </span>
        </div>
        <div className="rover-item">
          <span className="label">Position</span>
          <span className="value">{status.position?.x?.toFixed(4)}, {status.position?.y?.toFixed(4)}</span>
        </div>
        <div className="rover-item">
          <span className="label">Heading</span>
          <span className="value">{status.heading}°</span>
        </div>
        <div className="rover-item">
          <span className="label">Mode</span>
          <span className="value mode-buttons">
            <button
              className={status.mode === 'science_driven' ? 'active' : ''}
              onClick={() => setMode('science_driven')}
            >
              Science
            </button>
            <button
              className={status.mode === 'efficiency_driven' ? 'active' : ''}
              onClick={() => setMode('efficiency_driven')}
            >
              Efficiency
            </button>
          </span>
        </div>
      </div>
      <div className="rover-metrics">
        <span>Targets: {status.targetsIdentified}</span>
        <span>Data: {status.dataCollected}</span>
      </div>
    </div>
  );
}
