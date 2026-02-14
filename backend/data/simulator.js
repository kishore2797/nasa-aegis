/**
 * AEGIS Simulator - Autonomous Exploration for Gathering Increased Science
 * Simulates rover AI behavior for target identification, prioritization, and data collection
 */

const TARGET_TYPES = ['basalt', 'clay', 'sulfate', 'iron_oxide', 'carbonate', 'silicate'];
const MINERALS = ['olivine', 'pyroxene', 'plagioclase', 'hematite', 'gypsum', 'jarosite', 'calcite', 'chloride'];

let missionState = {
  rover: {
    id: 'PERSEVERANCE-AEGIS',
    status: 'active',
    position: { x: 18.4447, y: 77.4508 },
    heading: 45,
    power: 87,
    sol: 1427,
    mode: 'science_driven',
    lastContact: new Date().toISOString(),
  },
  targets: [],
  scienceData: [],
  decisionLog: [],
  missionStart: new Date().toISOString(),
};

function generateTargetId() {
  return `TGT-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateScienceId() {
  return `SCI-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function addDecision(action, rationale, targetId = null) {
  missionState.decisionLog.unshift({
    id: `DEC-${Date.now()}`,
    timestamp: new Date().toISOString(),
    action,
    rationale,
    targetId,
  });
  if (missionState.decisionLog.length > 50) missionState.decisionLog.pop();
}

export function getMissionStatus() {
  return {
    ...missionState.rover,
    targetsIdentified: missionState.targets.length,
    dataCollected: missionState.scienceData.length,
    lastDecision: missionState.decisionLog[0] || null,
  };
}

export function getMissionSummary() {
  const highPriority = missionState.targets.filter((t) => t.priority === 'high').length;
  const mediumPriority = missionState.targets.filter((t) => t.priority === 'medium').length;
  return {
    missionStart: missionState.missionStart,
    sol: missionState.rover.sol,
    totalTargets: missionState.targets.length,
    highPriorityTargets: highPriority,
    mediumPriorityTargets: mediumPriority,
    dataCollected: missionState.scienceData.length,
    decisionsMade: missionState.decisionLog.length,
    efficiencyScore: Math.min(100, Math.round((missionState.scienceData.length / Math.max(1, missionState.targets.length)) * 40 + 60)),
  };
}

export function getTargets() {
  return missionState.targets;
}

export function scanForTargets() {
  addDecision('SCAN_INITIATED', 'Autonomous target identification cycle started. Analyzing terrain imagery.');

  const numTargets = 2 + Math.floor(Math.random() * 4);
  const newTargets = [];

  for (let i = 0; i < numTargets; i++) {
    const type = TARGET_TYPES[Math.floor(Math.random() * TARGET_TYPES.length)];
    const confidence = 60 + Math.floor(Math.random() * 40);
    const distance = 2 + Math.random() * 15;
    const scienceValue = 50 + Math.floor(Math.random() * 50);
    const priority = confidence >= 85 ? 'high' : confidence >= 70 ? 'medium' : 'low';

    const target = {
      id: generateTargetId(),
      type,
      confidence,
      distance: Math.round(distance * 10) / 10,
      scienceValue,
      priority,
      status: 'identified',
      minerals: MINERALS.slice(0, 2 + Math.floor(Math.random() * 3))
        .sort(() => Math.random() - 0.5)
        .slice(0, 3),
      discoveredAt: new Date().toISOString(),
    };

    newTargets.push(target);
    missionState.targets.unshift(target);
  }

  addDecision(
    'TARGETS_IDENTIFIED',
    `AI identified ${numTargets} targets. Prioritization based on mineral diversity and habitability indicators.`,
    newTargets[0]?.id
  );

  return newTargets;
}

export function collectScienceData(targetId) {
  const target = missionState.targets.find((t) => t.id === targetId);
  if (!target) return { error: 'Target not found' };
  if (target.status === 'collected') return { error: 'Data already collected from this target' };

  addDecision(
    'DATA_COLLECTION',
    `Initiating adaptive sampling on ${target.type} target. Positioning spectrometer at optimal distance.`,
    targetId
  );

  const spectra = target.minerals.map((m) => ({
    mineral: m,
    intensity: 70 + Math.random() * 30,
    wavelength: 400 + Math.random() * 400,
  }));

  const scienceRecord = {
    id: generateScienceId(),
    targetId,
    targetType: target.type,
    instruments: ['PIXL', 'SHERLOC'],
    spectra,
    thumbnail: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect fill="%23333" width="64" height="64"/><text x="32" y="36" fill="%23fff" text-anchor="middle" font-size="10">${target.type}</text></svg>`,
    collectedAt: new Date().toISOString(),
    downlinkPriority: target.priority === 'high' ? 1 : target.priority === 'medium' ? 2 : 3,
  };

  target.status = 'collected';
  missionState.scienceData.unshift(scienceRecord);

  addDecision('COLLECTION_COMPLETE', `Successfully collected ${target.minerals.length} mineral spectra. Data queued for downlink.`, targetId);

  return scienceRecord;
}

export function getScienceData() {
  return missionState.scienceData;
}

export function getDownlinkPriorities() {
  return missionState.scienceData
    .map((d) => ({
      id: d.id,
      targetType: d.targetType,
      priority: d.downlinkPriority,
      collectedAt: d.collectedAt,
    }))
    .sort((a, b) => a.priority - b.priority);
}

export function getDecisionLog() {
  return missionState.decisionLog;
}

export function setRoverMode(mode) {
  if (['science_driven', 'efficiency_driven'].includes(mode)) {
    missionState.rover.mode = mode;
    addDecision('MODE_CHANGE', `Rover mode set to ${mode.replace('_', ' ')}.`);
    return missionState.rover;
  }
  return { error: 'Invalid mode' };
}
