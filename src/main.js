import './style.css';
import * as THREE from 'three';
import { ARButton, OrbitControls } from "three/addons";

import { FirstTask as Task1 } from './tasks/FirstTask.js';
import { SecondTask as Task2 } from './tasks/SecondTask.js';
import { ThirdTask as Task3 } from './tasks/ThirdTask.js';
import { FourthTask as Task4 } from './tasks/FourthTask.js';

let scene, camera, renderer, controls;
let currentTask = null;

init();

function init() {
    // Create Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.xr.enabled = true;
    document.body.appendChild(renderer.domElement);

    // Set up ARButton with Hit Test settings
    const sessionInit = {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay'],
        domOverlay: { root: document.body }
    };
    const arButton = ARButton.createButton(renderer, sessionInit);
    document.body.appendChild(arButton);

    // Set up Scene and Camera
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 40);
    camera.position.z = 1.5;

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    const directional = new THREE.DirectionalLight(0xffffff, 3);
    directional.position.set(2, 2, 2);
    scene.add(ambient, directional);

    // Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // UI and Initial Task
    setupGUI();
    switchTask(1);

    // Event Listeners and single Animation Loop
    window.addEventListener('resize', onWindowResize);
    renderer.setAnimationLoop(render);
}

function setupGUI() {
    const container = document.createElement('div');
    container.className = 'gui-container';
    document.body.appendChild(container);

    const btn1 = document.createElement('button');
    btn1.innerText = 'Task 1: Geometry';
    btn1.onclick = () => switchTask(1);

    const btn2 = document.createElement('button');
    btn2.innerText = 'Task 2: GLTF Model';
    btn2.onclick = () => switchTask(2);

    const btn3 = document.createElement('button');
    btn3.innerText = 'Task 3: WebXR Hit Test';
    btn3.onclick = () => switchTask(3);

    const btn4 = document.createElement('button');
    btn4.innerText = 'Task 4: Furniture';
    btn4.onclick = () => switchTask(4);

    container.appendChild(btn1);
    container.appendChild(btn2);
    container.appendChild(btn3);
    container.appendChild(btn4);
}

function switchTask(id) {
    if (currentTask) currentTask.destroy();
    if (id === 1) currentTask = new Task1(scene);
    if (id === 2) currentTask = new Task2(scene);
    if (id === 3) currentTask = new Task3(scene, renderer);
    if (id === 4) currentTask = new Task4(scene, renderer);
}

function render(timestamp, frame) {
    controls.update();
    if (!renderer.xr.isPresenting) {
        controls.update();
    }

    if (currentTask && currentTask.update) {
        currentTask.update(frame);
    }

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}