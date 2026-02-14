import { useState, useEffect } from 'react';
import { api } from '../api/client';

export function MissionControl() {
  const [summary, setSummary] = useState(null);
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [s, d] = await Promise.all([api.getMissionSummary(), api.getDecisionLog()]);
        setSummary(s);
        setDecisions(d);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    const id = setInterval(fetch, 8000);
    return () => clearInterval(id);
  }, []);

  if (loading) return <div className="panel mission-control">Loading...</div>;

  return (
    <div className="mission-control-grid">
      <div className="panel summary-panel">
        <h3>Mission Summary</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-value">{summary?.sol}</span>
            <span className="summary-label">Sol</span>
          </div>
          <div className="summary-item">
            <span className="summary-value">{summary?.totalTargets}</span>
            <span className="summary-label">Targets</span>
          </div>
          <div className="summary-item">
            <span className="summary-value">{summary?.highPriorityTargets}</span>
            <span className="summary-label">High Priority</span>
          </div>
          <div className="summary-item">
            <span className="summary-value">{summary?.dataCollected}</span>
            <span className="summary-label">Data Collected</span>
          </div>
          <div className="summary-item">
            <span className="summary-value">{summary?.efficiencyScore}%</span>
            <span className="summary-label">Efficiency</span>
          </div>
        </div>
      </div>
      <div className="panel decisions-panel">
        <h3>AEGIS Decision Log</h3>
        <div className="decisions-list">
          {decisions.slice(0, 8).map((d) => (
            <div key={d.id} className="decision-item">
              <span className="decision-action">{d.action}</span>
              <span className="decision-rationale">{d.rationale}</span>
              <span className="decision-time">{new Date(d.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
