import { useState, useEffect } from 'react';
import { api } from '../api/client';

export function ScienceData({ refresh }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const result = await api.getScienceData();
      setData(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  if (loading) return <div className="panel science-data">Loading science data...</div>;

  return (
    <div className="panel science-data">
      <h3>Science Data Collected</h3>
      <div className="science-list">
        {data.length === 0 ? (
          <p className="empty-state">No science data yet. Collect data from identified targets.</p>
        ) : (
          data.map((d) => (
            <div key={d.id} className="science-card">
              <div className="science-header">
                <span className="science-id">{d.id}</span>
                <span className="downlink-priority">P{d.downlinkPriority}</span>
              </div>
              <div className="science-body">
                <span className="target-type">{d.targetType}</span>
                <div className="instruments">{d.instruments?.join(', ')}</div>
                <div className="spectra">
                  {d.spectra?.map((s, i) => (
                    <span key={i} className="spectrum-tag">
                      {s.mineral}: {s.intensity?.toFixed(0)}%
                    </span>
                  ))}
                </div>
                <span className="timestamp">{new Date(d.collectedAt).toLocaleTimeString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
