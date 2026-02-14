import { useState, useEffect } from 'react';
import { api } from '../api/client';

export function TargetList({ onCollect, refresh }) {
  const [targets, setTargets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);

  const fetchTargets = async () => {
    try {
      const data = await api.getTargets();
      setTargets(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTargets();
  }, [refresh]);

  const handleScan = async () => {
    setScanning(true);
    try {
      await api.scanTargets();
      await fetchTargets();
    } catch (e) {
      console.error(e);
    } finally {
      setScanning(false);
    }
  };

  const handleCollect = async (targetId) => {
    try {
      await api.collectScience(targetId);
      onCollect?.();
      await fetchTargets();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="panel target-list">Loading targets...</div>;

  return (
    <div className="panel target-list">
      <div className="panel-header">
        <h3>Identified Targets</h3>
        <button className="btn-primary" onClick={handleScan} disabled={scanning}>
          {scanning ? 'Scanning...' : 'Scan for Targets'}
        </button>
      </div>
      <div className="target-grid">
        {targets.length === 0 ? (
          <p className="empty-state">No targets identified. Run a scan to discover science targets.</p>
        ) : (
          targets.map((t) => (
            <div key={t.id} className={`target-card priority-${t.priority}`}>
              <div className="target-header">
                <span className="target-id">{t.id}</span>
                <span className={`priority-badge ${t.priority}`}>{t.priority}</span>
              </div>
              <div className="target-body">
                <div className="target-type">{t.type.replace('_', ' ')}</div>
                <div className="target-stats">
                  <span>Confidence: {t.confidence}%</span>
                  <span>Distance: {t.distance}m</span>
                  <span>Value: {t.scienceValue}</span>
                </div>
                <div className="target-minerals">
                  {t.minerals?.map((m) => (
                    <span key={m} className="mineral-tag">{m}</span>
                  ))}
                </div>
                <button
                  className="btn-collect"
                  onClick={() => handleCollect(t.id)}
                  disabled={t.status === 'collected'}
                >
                  {t.status === 'collected' ? 'Collected' : 'Collect Data'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
