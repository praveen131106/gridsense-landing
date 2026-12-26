// ==========================================================================
// GridSense — Main Interactivity Script with Dual 3D WebGL Engines
// ==========================================================================

import { FullWorld3DScene, GridScene } from './three/GridScene.js';
import { attach3DHUD } from './three/GridHUD.js';

document.addEventListener('DOMContentLoaded', () => {

  // 1. Initialize Full-Site 3D WebGL Background Canvas & Scroll Trajectory Engine
  const bg3dCanvas = document.getElementById('bg3dCanvas');
  let fullWorldScene = null;
  if (bg3dCanvas) {
    // Without WebGL the constructor throws. Before this check, that stopped the
    // menu, dashboard and form below from working too.
    try {
      fullWorldScene = new FullWorld3DScene(bg3dCanvas);
    } catch (err) {
      console.warn('3D background is off:', err.message);
      bg3dCanvas.style.display = 'none';
    }
  }

  // 2. Initialize Dedicated 3D Interactive Inspector in System Visualization Section
  const grid3dContainer = document.getElementById('grid3dContainer');
  let gridInspectorScene = null;
  let hudController = null;

  if (grid3dContainer) {
    try {
      gridInspectorScene = new GridScene(grid3dContainer, (nodeData) => {
        if (hudController) {
          hudController.updateTelemetry(nodeData);
        }
      });

      hudController = attach3DHUD(document.body, gridInspectorScene);
    } catch (err) {
      console.warn('3D inspector is off:', err.message);
      const note = document.createElement('p');
      note.textContent = 'The 3D view needs WebGL, which this browser does not provide.';
      note.style.padding = '2rem';
      grid3dContainer.replaceChildren(note);
    }
  }

  // 3. Mobile Menu Drawer Toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
      mobileDrawer.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Interactive Dashboard Preview Feeder Switching
  const feederItems = document.querySelectorAll('.feeder-item');
  const activeFeederTitle = document.getElementById('activeFeederTitle');

  const feederData = {
    'F-04': { title: 'FEEDER F-04 DIAGRAM', statusText: 'BALANCED OPERATIONAL STATE', statusColor: 'var(--success-emerald)' },
    'F-07': { title: 'FEEDER F-07 DIAGRAM', statusText: 'UNEXPLAINED LOSS DETECTED', statusColor: 'var(--warning-amber)' },
    'F-11': { title: 'FEEDER F-11 DIAGRAM', statusText: 'NORMAL TELEMETRY STREAM', statusColor: 'var(--success-emerald)' },
    'F-15': { title: 'FEEDER F-15 DIAGRAM', statusText: 'CRITICAL PHASE IMBALANCE', statusColor: 'var(--critical-ember)' }
  };

  feederItems.forEach(item => {
    item.addEventListener('click', () => {
      feederItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const feederId = item.getAttribute('data-feeder');
      if (feederData[feederId] && activeFeederTitle) {
        activeFeederTitle.textContent = feederData[feederId].title;
      }
    });
  });

  // 5. Pilot CTA Form Validation & Submission
  const pilotForm = document.getElementById('pilotForm');
  const formSuccess = document.getElementById('formSuccess');

  if (pilotForm && formSuccess) {
    const fullNameInput = document.getElementById('fullName');
    const orgInput = document.getElementById('organization');
    const emailInput = document.getElementById('officialEmail');

    const groupFullName = document.getElementById('groupFullName');
    const groupOrg = document.getElementById('groupOrganization');
    const groupEmail = document.getElementById('groupEmail');

    const validateEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    pilotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      if (!fullNameInput.value.trim()) {
        groupFullName.classList.add('has-error');
        isValid = false;
      } else {
        groupFullName.classList.remove('has-error');
      }

      if (!orgInput.value.trim()) {
        groupOrg.classList.add('has-error');
        isValid = false;
      } else {
        groupOrg.classList.remove('has-error');
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        groupEmail.classList.add('has-error');
        isValid = false;
      } else {
        groupEmail.classList.remove('has-error');
      }

      if (isValid) {
        pilotForm.style.display = 'none';
        formSuccess.style.display = 'block';
      }
    });
  }
});
