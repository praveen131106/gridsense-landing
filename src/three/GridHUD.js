/**
 * GridHUD - Full-Site Interactive 3D Control Panel Overlay & Telemetry Inspector
 */

export function attach3DHUD(container, fullWorldSceneInstance) {
  // Global 3D Status Beacon & Floating Controls Header
  const hud = document.createElement('div');
  hud.className = 'grid-3d-hud-global';

  hud.innerHTML = `
    <!-- Floating 3D Control Bar -->
    <div class="hud-top-bar-global">
      <div class="hud-title">
        <span class="hud-live-beacon"></span>
        <span class="hud-heading">3D REAL-TIME GRID ENGINE</span>
      </div>

      <div class="hud-presets">
        <button class="hud-btn active" data-view="overview" title="Full Grid Perspective">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          Grid View
        </button>
        <button class="hud-btn" data-view="sensorNode" title="Zoom to Clamp-on Sensor">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          Sensor Node
        </button>
        <button class="hud-btn" data-view="lossZone" title="Focus Feeder Loss Zone">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          </svg>
          Loss Section
        </button>
        <button class="hud-btn" data-view="transformer" title="Inspect Distribution Transformer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="7" width="20" height="14" rx="2"></rect>
          </svg>
          Transformer DT-014
        </button>
      </div>

      <div class="hud-sim-toggle">
        <button class="hud-btn hud-btn-alert" id="toggleFaultBtnGlobal">
          ⚡ Simulate Feeder Loss
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(hud);

  // Wire preset camera event handlers
  const presetButtons = hud.querySelectorAll('.hud-btn[data-view]');
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      presetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-view');
      fullWorldSceneInstance.setPresetView(view);
    });
  });

  const toggleFaultBtn = hud.querySelector('#toggleFaultBtnGlobal');
  let faultActive = false;

  toggleFaultBtn.addEventListener('click', () => {
    faultActive = !faultActive;
    toggleFaultBtn.classList.toggle('active', faultActive);
    toggleFaultBtn.innerHTML = faultActive ? '🚨 Stop Fault Simulation' : '⚡ Simulate Feeder Loss';
    fullWorldSceneInstance.toggleFaultSimulation(faultActive);

    const telemetryStatus = document.getElementById('telemetryStatus');
    const telemetryTitle = document.getElementById('telemetryTitle');
    const statFeeder = document.getElementById('statFeeder');
    const statImbalance = document.getElementById('statImbalance');

    if (telemetryStatus && telemetryTitle) {
      if (faultActive) {
        telemetryTitle.textContent = 'UNEXPLAINED LOSS DETECTED: SECTION B-C';
        telemetryStatus.textContent = 'CRITICAL ALERT';
        telemetryStatus.className = 'hud-status-chip critical';
        if (statFeeder) statFeeder.textContent = 'Feeder F-07 (Section B to C)';
        if (statImbalance) {
          statImbalance.textContent = 'Delta 18.4A (Loss Zone)';
          statImbalance.className = 'value ember';
        }
      } else {
        telemetryTitle.textContent = 'TELEMETRY STREAM: NORMAL';
        telemetryStatus.textContent = 'ACTIVE STREAM';
        telemetryStatus.className = 'hud-status-chip normal';
        if (statFeeder) statFeeder.textContent = 'Feeder F-07 (LT 415V)';
        if (statImbalance) {
          statImbalance.textContent = '2.4% (Normal)';
          statImbalance.className = 'value amber';
        }
      }
    }
  });

  return {
    updateTelemetry(data) {
      const telemetryTitle = document.getElementById('telemetryTitle');
      const telemetryStatus = document.getElementById('telemetryStatus');
      const statFeeder = document.getElementById('statFeeder');

      if (data && telemetryTitle) {
        telemetryTitle.textContent = (data.name || 'INSPECTED 3D NODE').toUpperCase();
        if (telemetryStatus) telemetryStatus.textContent = data.status || 'ONLINE';
        if (statFeeder) statFeeder.textContent = `Feeder F-07 (${data.nodeId || 'Telemetry'})`;
      }
    }
  };
}
