import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  PALETTE,
  createUtilityPole,
  createPowerLines,
  createSensorNode,
  createTransformerUnit,
  createGatewayUnit,
  createCyberGridFloor,
  createPulseParticles
} from './GridModels.js';

/**
 * Dedicated Interactive 3D WebGL Inspector Engine (Mounted inside #grid3dContainer)
 */
export class GridScene {
  constructor(containerElement, onNodeSelectCallback) {
    this.container = containerElement;
    this.onNodeSelect = onNodeSelectCallback;

    this.isFaultSimulated = false;
    this.targetCameraPos = new THREE.Vector3(0, 14, 38);
    this.targetLookAt = new THREE.Vector3(0, 8, 0);
    this.animatingCamera = false;

    this.initScene();
    this.initLights();
    this.buildGridNetwork();
    this.initControls();
    this.initRaycaster();

    this.animate = this.animate.bind(this);
    this.onWindowResize = this.onWindowResize.bind(this);

    window.addEventListener('resize', this.onWindowResize);
    this.animate();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(PALETTE.navyDark);
    this.scene.fog = new THREE.FogExp2(PALETTE.navyDark, 0.015);

    const aspect = this.container.clientWidth / this.container.clientHeight || 1;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 300);
    this.camera.position.set(0, 16, 42);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Clear and append dedicated 3D canvas inside container
    const existingCanvas = this.container.querySelector('canvas');
    if (existingCanvas) existingCanvas.remove();
    this.container.appendChild(this.renderer.domElement);
  }

  initLights() {
    const ambientLight = new THREE.AmbientLight(0x1E293B, 1.4);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(PALETTE.cyan, 2.2);
    dirLight.position.set(25, 40, 20);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    const cyanPoint = new THREE.PointLight(PALETTE.cyan, 4, 40);
    cyanPoint.position.set(0, 15, 10);
    this.scene.add(cyanPoint);

    this.amberPoint = new THREE.PointLight(PALETTE.amber, 0, 30);
    this.amberPoint.position.set(0, 14, 0);
    this.scene.add(this.amberPoint);
  }

  buildGridNetwork() {
    const floor = createCyberGridFloor();
    this.scene.add(floor);

    const p1 = createUtilityPole(-24, 0, 18);
    const p2 = createUtilityPole(0, 0, 18);
    const p3 = createUtilityPole(24, 0, 18);

    this.scene.add(p1.group);
    this.scene.add(p2.group);
    this.scene.add(p3.group);

    const topWirePos1 = { x: -24, y: 16.6, z: 0 };
    const topWirePos2 = { x: 0, y: 16.6, z: 0 };
    const topWirePos3 = { x: 24, y: 16.6, z: 0 };

    this.linesAB = createPowerLines(topWirePos1, topWirePos2, 4, 1.2);
    this.scene.add(this.linesAB.lineGroup);

    this.linesBC = createPowerLines(topWirePos2, topWirePos3, 4, 1.4);
    this.scene.add(this.linesBC.lineGroup);

    const nodeA = createSensorNode('NODE_01', 'NODE #01 (Feeder A)', new THREE.Vector3(-12, 15.6, 0));
    const nodeB = createSensorNode('NODE_02', 'NODE #02 (Feeder B)', new THREE.Vector3(0, 15.6, 0));
    const nodeC = createSensorNode('NODE_03', 'NODE #03 (Feeder C)', new THREE.Vector3(12, 15.5, 0));

    this.scene.add(nodeA);
    this.scene.add(nodeB);
    this.scene.add(nodeC);

    this.sensorNodes = [nodeA, nodeB, nodeC];

    this.transformer = createTransformerUnit(24, 0, 3.2);
    this.scene.add(this.transformer);

    this.gateway = createGatewayUnit(0, 0, 2.5);
    this.scene.add(this.gateway);

    this.pulseAB = createPulseParticles(this.linesAB.wires[0].curve, 10, PALETTE.cyan);
    this.scene.add(this.pulseAB.particleGroup);

    this.pulseBC = createPulseParticles(this.linesBC.wires[0].curve, 10, PALETTE.cyan);
    this.scene.add(this.pulseBC.particleGroup);
  }

  initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 80;
    this.controls.target.set(0, 8, 0);
  }

  initRaycaster() {
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    const onPointerClick = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const interactables = [];

      this.scene.traverse((obj) => {
        if (obj.userData && (obj.userData.isSensorNode || obj.userData.isTransformer || obj.userData.isGateway)) {
          interactables.push(obj);
        }
      });

      const intersects = this.raycaster.intersectObjects(interactables, true);

      if (intersects.length > 0) {
        let rootObj = intersects[0].object;
        while (rootObj.parent && !rootObj.userData.isSensorNode && !rootObj.userData.isTransformer && !rootObj.userData.isGateway) {
          rootObj = rootObj.parent;
        }

        if (this.onNodeSelect) {
          this.onNodeSelect(rootObj.userData);
        }
        this.focusOnObject(rootObj.position);
      }
    };

    this.renderer.domElement.addEventListener('click', onPointerClick);
  }

  focusOnObject(position) {
    this.targetCameraPos.set(position.x, position.y + 4, position.z + 14);
    this.targetLookAt.set(position.x, position.y + 1, position.z);
    this.animatingCamera = true;
  }

  setCameraView(viewName) {
    this.animatingCamera = true;
    switch (viewName) {
      case 'overview':
        this.targetCameraPos.set(0, 16, 42);
        this.targetLookAt.set(0, 8, 0);
        break;
      case 'sensorNode':
        this.targetCameraPos.set(0, 17, 7);
        this.targetLookAt.set(0, 15.6, 0);
        break;
      case 'lossZone':
        this.targetCameraPos.set(6, 14, 18);
        this.targetLookAt.set(6, 12, 0);
        break;
      case 'transformer':
        this.targetCameraPos.set(24, 6, 14);
        this.targetLookAt.set(24, 2, 3);
        break;
    }
  }

  toggleFaultSimulation(enableFault) {
    this.isFaultSimulated = enableFault;
    const bcColor = enableFault ? PALETTE.amber : PALETTE.wire;
    const pulseColor = enableFault ? PALETTE.amber : PALETTE.cyan;

    this.linesBC.wires.forEach((w) => {
      w.mesh.material.color.setHex(bcColor);
      w.mesh.material.emissive.setHex(enableFault ? PALETTE.amber : 0x000000);
      w.mesh.material.emissiveIntensity = enableFault ? 0.4 : 0;
    });

    this.pulseBC.particles.forEach((p) => {
      p.mesh.material.color.setHex(pulseColor);
    });

    if (this.sensorNodes[1] && this.sensorNodes[1].userData.ledMat) {
      this.sensorNodes[1].userData.ledMat.color.setHex(enableFault ? PALETTE.amber : PALETTE.cyan);
      this.sensorNodes[1].userData.glowRing.material.color.setHex(enableFault ? PALETTE.amber : PALETTE.cyan);
    }

    this.amberPoint.intensity = enableFault ? 5 : 0;
  }

  animate() {
    this.requestID = requestAnimationFrame(this.animate);
    const time = performance.now() * 0.001;

    this.pulseAB.particles.forEach((p) => {
      p.progress = (p.progress + p.speed) % 1;
      const point = this.linesAB.wires[0].curve.getPoint(p.progress);
      p.mesh.position.copy(point);
    });

    this.pulseBC.particles.forEach((p) => {
      p.progress = (p.progress + p.speed) % 1;
      const point = this.linesBC.wires[0].curve.getPoint(p.progress);
      p.mesh.position.copy(point);
    });

    this.sensorNodes.forEach((node, idx) => {
      if (node.userData.sprite) {
        node.userData.sprite.position.y = 0.85 + Math.sin(time * 2 + idx) * 0.08;
      }
    });

    if (this.animatingCamera) {
      this.camera.position.lerp(this.targetCameraPos, 0.05);
      this.controls.target.lerp(this.targetLookAt, 0.05);

      if (this.camera.position.distanceTo(this.targetCameraPos) < 0.2) {
        this.animatingCamera = false;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    if (!this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  destroy() {
    if (this.requestID) cancelAnimationFrame(this.requestID);
    window.removeEventListener('resize', this.onWindowResize);
    this.renderer.dispose();
  }
}

/**
 * FullWorld3DScene - Immersive 3D WebGL Background Canvas driving the entire GridSense website scroll trajectory
 */
export class FullWorld3DScene {
  constructor(canvasElement, onNodeSelectCallback) {
    this.canvas = canvasElement;
    this.onNodeSelect = onNodeSelectCallback;

    this.isFaultSimulated = false;
    this.scrollProgress = 0;
    this.mouse = new THREE.Vector2(0, 0);
    this.mouseTarget = new THREE.Vector2(0, 0);

    this.waypoints = [
      { pos: new THREE.Vector3(0, 18, 48), lookAt: new THREE.Vector3(0, 10, 0) },
      { pos: new THREE.Vector3(26, 6, 16), lookAt: new THREE.Vector3(24, 3, 3) },
      { pos: new THREE.Vector3(-12, 18, 12), lookAt: new THREE.Vector3(-12, 15.6, 0) },
      { pos: new THREE.Vector3(0, 15, 34), lookAt: new THREE.Vector3(0, 8, 0) },
      { pos: new THREE.Vector3(0, 17, 8), lookAt: new THREE.Vector3(0, 15.6, 0) },
      { pos: new THREE.Vector3(-18, 12, 28), lookAt: new THREE.Vector3(10, 6, 0) },
      { pos: new THREE.Vector3(0, 24, 60), lookAt: new THREE.Vector3(0, 6, -20) }
    ];

    this.currentCamPos = this.waypoints[0].pos.clone();
    this.currentLookAt = this.waypoints[0].lookAt.clone();

    this.initScene();
    this.initLights();
    this.buildWorld();
    this.initParticleField();

    this.animate = this.animate.bind(this);
    this.onWindowResize = this.onWindowResize.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);

    window.addEventListener('resize', this.onWindowResize);
    window.addEventListener('scroll', this.onScroll);
    window.addEventListener('mousemove', this.onMouseMove);

    this.animate();
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(PALETTE.navyDark);
    this.scene.fog = new THREE.FogExp2(PALETTE.navyDark, 0.012);

    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 400);
    this.camera.position.copy(this.currentCamPos);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  initLights() {
    const ambientLight = new THREE.AmbientLight(0x1E293B, 1.4);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(PALETTE.cyan, 2.0);
    dirLight.position.set(30, 50, 25);
    this.scene.add(dirLight);

    const cyanLight1 = new THREE.PointLight(PALETTE.cyan, 4, 50);
    cyanLight1.position.set(-24, 15, 5);
    this.scene.add(cyanLight1);

    const cyanLight2 = new THREE.PointLight(PALETTE.cyan, 4, 50);
    cyanLight2.position.set(0, 15, 5);
    this.scene.add(cyanLight2);

    this.amberPoint = new THREE.PointLight(PALETTE.amber, 0, 40);
    this.amberPoint.position.set(12, 14, 0);
    this.scene.add(this.amberPoint);
  }

  buildWorld() {
    const floor = createCyberGridFloor();
    this.scene.add(floor);

    this.poles = [];
    const polePositions = [-60, -40, -20, 0, 20, 40, 60];

    polePositions.forEach((px) => {
      const pole = createUtilityPole(px, 0, 18);
      this.scene.add(pole.group);
      this.poles.push(pole);
    });

    this.wireSections = [];
    this.pulseSections = [];

    for (let i = 0; i < polePositions.length - 1; i++) {
      const pStart = { x: polePositions[i], y: 16.6, z: 0 };
      const pEnd = { x: polePositions[i + 1], y: 16.6, z: 0 };
      const wires = createPowerLines(pStart, pEnd, 4, 1.3);
      this.scene.add(wires.lineGroup);
      this.wireSections.push(wires);

      const pulse = createPulseParticles(wires.wires[0].curve, 8, PALETTE.cyan);
      this.scene.add(pulse.particleGroup);
      this.pulseSections.push(pulse);
    }

    this.sensorNodes = [
      createSensorNode('NODE_01', 'NODE #01 (Substation North)', new THREE.Vector3(-40, 15.6, 0)),
      createSensorNode('NODE_02', 'NODE #02 (Feeder Section A)', new THREE.Vector3(-20, 15.6, 0)),
      createSensorNode('NODE_03', 'NODE #03 (Feeder Section B)', new THREE.Vector3(0, 15.6, 0)),
      createSensorNode('NODE_04', 'NODE #04 (Feeder Section C)', new THREE.Vector3(20, 15.6, 0)),
      createSensorNode('NODE_05', 'NODE #05 (Substation South)', new THREE.Vector3(40, 15.6, 0))
    ];

    this.sensorNodes.forEach(node => this.scene.add(node));

    this.transformer = createTransformerUnit(20, 0, 3.5);
    this.scene.add(this.transformer);

    this.gateway = createGatewayUnit(0, 0, 2.5);
    this.scene.add(this.gateway);
  }

  initParticleField() {
    const particleCount = 400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 160;
      positions[i + 1] = Math.random() * 40;
      positions[i + 2] = (Math.random() - 0.5) * 160;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: PALETTE.cyan,
      size: 0.35,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    this.particleField = new THREE.Points(geometry, material);
    this.scene.add(this.particleField);
  }

  onMouseMove(e) {
    this.mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
    this.mouseTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  onScroll() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight <= 0) return;
    this.scrollProgress = Math.max(0, Math.min(1, window.scrollY / scrollHeight));
  }

  getInterpolatedWaypoint() {
    const total = this.waypoints.length - 1;
    const indexFloat = this.scrollProgress * total;
    const index = Math.floor(indexFloat);
    const fraction = indexFloat - index;

    if (index >= total) return this.waypoints[total];

    const w1 = this.waypoints[index];
    const w2 = this.waypoints[index + 1];

    const pos = new THREE.Vector3().lerpVectors(w1.pos, w2.pos, fraction);
    const lookAt = new THREE.Vector3().lerpVectors(w1.lookAt, w2.lookAt, fraction);

    return { pos, lookAt };
  }

  toggleFaultSimulation(enableFault) {
    this.isFaultSimulated = enableFault;
    const sectionIndex = 3;

    if (this.wireSections[sectionIndex]) {
      this.wireSections[sectionIndex].wires.forEach(w => {
        w.mesh.material.color.setHex(enableFault ? PALETTE.amber : PALETTE.wire);
        w.mesh.material.emissive.setHex(enableFault ? PALETTE.amber : 0x000000);
        w.mesh.material.emissiveIntensity = enableFault ? 0.5 : 0;
      });
    }

    if (this.pulseSections[sectionIndex]) {
      this.pulseSections[sectionIndex].particles.forEach(p => {
        p.mesh.material.color.setHex(enableFault ? PALETTE.amber : PALETTE.cyan);
      });
    }

    if (this.sensorNodes[2] && this.sensorNodes[2].userData.ledMat) {
      this.sensorNodes[2].userData.ledMat.color.setHex(enableFault ? PALETTE.amber : PALETTE.cyan);
      this.sensorNodes[2].userData.glowRing.material.color.setHex(enableFault ? PALETTE.amber : PALETTE.cyan);
    }

    this.amberPoint.intensity = enableFault ? 5 : 0;
  }

  setPresetView(presetKey) {
    switch (presetKey) {
      case 'overview':
        this.currentCamPos.set(0, 18, 48);
        this.currentLookAt.set(0, 10, 0);
        break;
      case 'sensorNode':
        this.currentCamPos.set(0, 17, 7);
        this.currentLookAt.set(0, 15.6, 0);
        break;
      case 'lossZone':
        this.currentCamPos.set(10, 14, 18);
        this.currentLookAt.set(10, 12, 0);
        break;
      case 'transformer':
        this.currentCamPos.set(20, 6, 14);
        this.currentLookAt.set(20, 2, 3);
        break;
    }
  }

  animate() {
    this.requestID = requestAnimationFrame(this.animate);
    const time = performance.now() * 0.001;

    this.mouse.x += (this.mouseTarget.x - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouseTarget.y - this.mouse.y) * 0.05;

    const targetTarget = this.getInterpolatedWaypoint();
    const parallaxPos = targetTarget.pos.clone().add(new THREE.Vector3(this.mouse.x * 2.5, -this.mouse.y * 1.5, 0));

    this.currentCamPos.lerp(parallaxPos, 0.06);
    this.currentLookAt.lerp(targetTarget.lookAt, 0.06);

    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);

    this.pulseSections.forEach((pulseSet, sIdx) => {
      const curve = this.wireSections[sIdx].wires[0].curve;
      pulseSet.particles.forEach(p => {
        p.progress = (p.progress + p.speed) % 1;
        const point = curve.getPoint(p.progress);
        p.mesh.position.copy(point);
      });
    });

    if (this.particleField) {
      this.particleField.rotation.y = time * 0.03;
    }

    this.sensorNodes.forEach((node, idx) => {
      if (node.userData.sprite) {
        node.userData.sprite.position.y = 0.85 + Math.sin(time * 2.5 + idx) * 0.07;
      }
    });

    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  destroy() {
    if (this.requestID) cancelAnimationFrame(this.requestID);
    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.renderer.dispose();
  }
}
