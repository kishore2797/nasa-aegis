const API_BASE = '/api';

async function fetchApi(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const api = {
  getMissionStatus: () => fetchApi('/mission/status'),
  getMissionSummary: () => fetchApi('/mission/summary'),
  getDecisionLog: () => fetchApi('/mission/decisions'),
  setRoverMode: (mode) => fetchApi('/mission/mode', { method: 'PUT', body: JSON.stringify({ mode }) }),
  getTargets: () => fetchApi('/targets'),
  scanTargets: () => fetchApi('/targets/scan', { method: 'POST' }),
  getScienceData: () => fetchApi('/science/data'),
  getDownlinkPriorities: () => fetchApi('/science/priorities'),
  collectScience: (targetId) => fetchApi(`/science/collect/${targetId}`, { method: 'POST' }),
};
