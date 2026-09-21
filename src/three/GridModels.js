import * as THREE from 'three';

/**
 * GridModels - Procedural 3D Geometry & Shader Materials generator for GridSense
 */

// Colors matching GridSense Design System
export const PALETTE = {
  navy: 0x0A1930,
  navyDark: 0x061021,
  navySurface: 0x102A4C,
  navyBorder: 0x1E3E68,
  cyan: 0x22D3EE,
  cyanDim: 0x06B6D4,
  amber: 0xF59E0B,
  ember: 0xDC4B3F,
  emerald: 0x10B981,
  metal: 0x334155,
  metalLight: 0x64748B,
  wire: 0x475569
};

/**
 * Creates a utility pole with crossarms, insulators, and mounting brackets
 */
export function createUtilityPole(x, z, height = 18) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  // Main Concrete Pole (tapered cylinder)
  const poleGeo = new THREE.CylinderGeometry(0.35, 0.55, height, 16);
  const poleMat = new THREE.MeshStandardMaterial({
    color: PALETTE.navySurface,
    roughness: 0.7,
    metalness: 0.3,
  });
  const pole = new THREE.Mesh(poleGeo, poleMat);
  pole.position.y = height / 2;
  pole.castShadow = true;
  pole.receiveShadow = true;
  group.add(pole);

  // Ground base ring
  const baseGeo = new THREE.CylinderGeometry(0.7, 0.8, 0.4, 16);
  const baseMat = new THREE.MeshStandardMaterial({ color: PALETTE.navyBorder, roughness: 0.9 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = 0.2;
  group.add(base);

  // Crossarms (Upper and Lower LT crossarms)
  const crossarmMat = new THREE.MeshStandardMaterial({
    color: PALETTE.metal,
    metalness: 0.8,
    roughness: 0.3
  });

  // Top Crossarm
  const arm1Geo = new THREE.BoxGeometry(6.5, 0.3, 0.3);
  const arm1 = new THREE.Mesh(arm1Geo, crossarmMat);
  arm1.position.set(0, height - 1.5, 0);
  group.add(arm1);

  // Lower Crossarm
  const arm2Geo = new THREE.BoxGeometry(5.2, 0.25, 0.25);
  const arm2 = new THREE.Mesh(arm2Geo, crossarmMat);
  arm2.position.set(0, height - 3.5, 0);
  group.add(arm2);

  // Insulators on crossarms
  const insulatorMat = new THREE.MeshStandardMaterial({
    color: 0x1E293B,
    roughness: 0.2,
    metalness: 0.5
  });

  const insulatorPositionsTop = [-2.8, -0.9, 0.9, 2.8];
  const insulators = [];

  insulatorPositionsTop.forEach(pos => {
    // Ribbed insulator body
    const insGroup = new THREE.Group();
    insGroup.position.set(pos, height - 1.25, 0);

    const bodyGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.5, 12);
    const body = new THREE.Mesh(bodyGeo, insulatorMat);
    insGroup.add(body);

    const ringGeo = new THREE.TorusGeometry(0.22, 0.05, 8, 16);
    const ring1 = new THREE.Mesh(ringGeo, insulatorMat);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 0.1;
    insGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, insulatorMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = -0.1;
    insGroup.add(ring2);

    group.add(insGroup);
    insulators.push(insGroup);
  });

  return { group, height, insulators };
}

/**
 * Creates 3D Catenary Curved LT Power Wires between poles
 */
export function createPowerLines(startPoint, endPoint, lineCount = 4, sag = 1.2) {
  const lineGroup = new THREE.Group();
  const wires = [];

  const offsets = [
    { x: -2.8, y: 0 },
    { x: -0.9, y: 0.05 },
    { x: 0.9, y: 0.05 },
    { x: 2.8, y: 0 }
  ];

  for (let i = 0; i < Math.min(lineCount, offsets.length); i++) {
    const offset = offsets[i];
    const p1 = new THREE.Vector3(startPoint.x + offset.x, startPoint.y + offset.y, startPoint.z);
    const p2 = new THREE.Vector3(endPoint.x + offset.x, endPoint.y + offset.y, endPoint.z);

    // Midpoint with natural wire sag
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2 - sag;
    const midZ = (p1.z + p2.z) / 2;
    const pMid = new THREE.Vector3(midX, midY, midZ);

    const curve = new THREE.QuadraticBezierCurve3(p1, pMid, p2);
    const geometry = new THREE.TubeGeometry(curve, 40, 0.05, 8, false);

    const material = new THREE.MeshStandardMaterial({
      color: PALETTE.wire,
      metalness: 0.6,
      roughness: 0.4
    });

    const wireMesh = new THREE.Mesh(geometry, material);
    lineGroup.add(wireMesh);

    wires.push({ mesh: wireMesh, curve });
  }

  return { lineGroup, wires };
}

/**
 * Creates a Clamp-on Sensor Node attached to a power line
 */
export function createSensorNode(nodeId, name, position) {
  const group = new THREE.Group();
  group.position.copy(position);

  // Main Sensor Enclosure
  const bodyGeo = new THREE.BoxGeometry(0.9, 0.6, 0.6);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: PALETTE.navySurface,
    metalness: 0.8,
    roughness: 0.2,
    emissive: PALETTE.navySurface,
    emissiveIntensity: 0.2
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  group.add(body);

  // Metallic Clamp Loop
  const clampGeo = new THREE.TorusGeometry(0.32, 0.06, 12, 24, Math.PI);
  const clampMat = new THREE.MeshStandardMaterial({
    color: PALETTE.cyan,
    metalness: 0.9,
    roughness: 0.1
  });
  const clamp = new THREE.Mesh(clampGeo, clampMat);
  clamp.rotation.z = Math.PI;
  clamp.position.y = 0.3;
  group.add(clamp);

  // Glowing Telemetry Status Indicator LED
  const ledGeo = new THREE.SphereGeometry(0.12, 16, 16);
  const ledMat = new THREE.MeshBasicMaterial({ color: PALETTE.cyan });
  const led = new THREE.Mesh(ledGeo, ledMat);
  led.position.set(0, 0, 0.31);
  group.add(led);

  // Outer Aura Glow Ring
  const ringGeo = new THREE.RingGeometry(0.45, 0.55, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color: PALETTE.cyan,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.6
  });
  const glowRing = new THREE.Mesh(ringGeo, ringMat);
  glowRing.position.z = 0.32;
  group.add(glowRing);

  // Floating Label Tag
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0A1930';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#22D3EE';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);
  ctx.fillStyle = '#22D3EE';
  ctx.font = 'bold 26px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 32);

  const texture = new THREE.CanvasTexture(canvas);
  const labelMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(labelMat);
  sprite.scale.set(2.2, 0.55, 1);
  sprite.position.set(0, 0.85, 0);
  group.add(sprite);

  // Tag metadata for raycasting / inspection
  group.userData = {
    isSensorNode: true,
    nodeId,
    name,
    status: 'Normal',
    ledMat,
    glowRing,
    sprite
  };

  return group;
}

/**
 * Creates a Distribution Transformer Unit (3D metal tank, cooling fins, bushings)
 */
export function createTransformerUnit(x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  // Transformer Main Body Tank
  const tankGeo = new THREE.BoxGeometry(2.8, 3.2, 2.2);
  const tankMat = new THREE.MeshStandardMaterial({
    color: 0x102A4C,
    metalness: 0.7,
    roughness: 0.3
  });
  const tank = new THREE.Mesh(tankGeo, tankMat);
  tank.position.y = 1.6;
  tank.castShadow = true;
  group.add(tank);

  // Cooling Radiator Fins (Side panels)
  const finMat = new THREE.MeshStandardMaterial({ color: 0x1E3E68, metalness: 0.8, roughness: 0.4 });
  for (let i = -1.0; i <= 1.0; i += 0.25) {
    const finGeo = new THREE.BoxGeometry(0.08, 2.6, 2.6);
    const leftFin = new THREE.Mesh(finGeo, finMat);
    leftFin.position.set(-1.5, 1.6, 0 + i * 0.1);
    group.add(leftFin);

    const rightFin = new THREE.Mesh(finGeo, finMat);
    rightFin.position.set(1.5, 1.6, 0 + i * 0.1);
    group.add(rightFin);
  }

  // Top High Voltage Bushings
  const bushingMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.2 });
  const bushingPositions = [-0.8, 0, 0.8];
  bushingPositions.forEach(bx => {
    const bGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.9, 12);
    const bMesh = new THREE.Mesh(bGeo, bushingMat);
    bMesh.position.set(bx, 3.65, 0);
    group.add(bMesh);

    // Glowing Cap
    const capGeo = new THREE.SphereGeometry(0.1, 12, 12);
    const capMat = new THREE.MeshBasicMaterial({ color: PALETTE.amber });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.set(bx, 4.15, 0);
    group.add(cap);
  });

  // Digital Status Screen on Front Panel
  const screenGeo = new THREE.PlaneGeometry(1.4, 0.8);
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#061021';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#F59E0B';
  ctx.font = 'bold 24px "IBM Plex Mono", monospace';
  ctx.fillText('DT-014', 15, 35);
  ctx.fillStyle = '#22D3EE';
  ctx.font = '20px "IBM Plex Mono", monospace';
  ctx.fillText('LOAD: 92%', 15, 75);
  ctx.fillStyle = '#10B981';
  ctx.fillText('THD: 4.8%', 15, 110);

  const screenTex = new THREE.CanvasTexture(canvas);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(0, 1.8, 1.11);
  group.add(screen);

  group.userData = {
    isTransformer: true,
    name: 'DT-014 Distribution Transformer',
    load: '92%',
    status: 'High Load Warning'
  };

  return group;
}

/**
 * Creates the Telemetry Gateway Box mounted near the base of a pole
 */
export function createGatewayUnit(x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const boxGeo = new THREE.BoxGeometry(1.2, 1.5, 0.8);
  const boxMat = new THREE.MeshStandardMaterial({
    color: 0x0A1930,
    metalness: 0.9,
    roughness: 0.2
  });
  const box = new THREE.Mesh(boxGeo, boxMat);
  box.position.y = 0.75;
  group.add(box);

  // Antenna
  const antGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8);
  const antMat = new THREE.MeshStandardMaterial({ color: PALETTE.cyan, metalness: 1 });
  const ant = new THREE.Mesh(antGeo, antMat);
  ant.position.set(0.4, 2.1, 0);
  group.add(ant);

  // Pulsing Signal Waves Ring
  const waveGeo = new THREE.RingGeometry(0.2, 0.3, 16);
  const waveMat = new THREE.MeshBasicMaterial({
    color: PALETTE.cyan,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8
  });
  const wave = new THREE.Mesh(waveGeo, waveMat);
  wave.position.set(0.4, 2.7, 0);
  group.add(wave);

  group.userData = {
    isGateway: true,
    name: 'GW-01 Telemetry Gateway',
    status: 'Connected 4G/NB-IoT',
    wave
  };

  return group;
}

/**
 * Creates Cyber Grid Floor with illuminated grid & fog horizon
 */
export function createCyberGridFloor() {
  const group = new THREE.Group();

  // Grid Helper
  const grid = new THREE.GridHelper(120, 60, PALETTE.cyan, PALETTE.navyBorder);
  grid.position.y = 0;
  if (grid.material) {
    grid.material.opacity = 0.35;
    grid.material.transparent = true;
  }
  group.add(grid);

  // Ground plane reflector base
  const planeGeo = new THREE.PlaneGeometry(200, 200);
  const planeMat = new THREE.MeshStandardMaterial({
    color: PALETTE.navyDark,
    roughness: 0.9,
    metalness: 0.2
  });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -0.05;
  plane.receiveShadow = true;
  group.add(plane);

  return group;
}

/**
 * Creates Traveling Data Pulse Particles flowing along curves
 */
export function createPulseParticles(curve, count = 8, color = PALETTE.cyan) {
  const particles = [];
  const particleGroup = new THREE.Group();

  const pGeo = new THREE.SphereGeometry(0.16, 16, 16);

  for (let i = 0; i < count; i++) {
    const pMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9
    });
    const mesh = new THREE.Mesh(pGeo, pMat);
    const progress = i / count;
    const point = curve.getPoint(progress);
    mesh.position.copy(point);
    particleGroup.add(mesh);

    particles.push({
      mesh,
      progress,
      speed: 0.003 + Math.random() * 0.002
    });
  }

  return { particleGroup, particles };
}
