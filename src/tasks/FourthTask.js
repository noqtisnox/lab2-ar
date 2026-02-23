import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export class FourthTask {
    constructor(scene, renderer) {
        this.scene = scene;
        this.renderer = renderer;
        this.reticle = null;
        this.hitTestSource = null;
        this.localSpace = null;
        this.hitTestSourceInitialized = false;
        this.loadedModel = null;

        this.init();
    }

    async init() {
        // Lighting
        const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
        this.scene.add(light);
        const dirLight = new THREE.DirectionalLight(0xffffff, 2);
        dirLight.position.set(1, 2, 1);
        this.scene.add(dirLight);

        // Reticle
        this.reticle = new THREE.Mesh(
            new THREE.RingGeometry(0.15, 0.2, 32).rotateX(-Math.PI / 2),
            new THREE.MeshBasicMaterial()
        );
        this.reticle.matrixAutoUpdate = false;
        this.reticle.visible = false;
        this.scene.add(this.reticle);

        // Model Loading
        const loader = new GLTFLoader();
        loader.load('/models/night-chair/scene.gltf', (gltf) => {
            this.loadedModel = gltf.scene;

            const box = new THREE.Box3().setFromObject(this.loadedModel);
            const size = box.getSize(new THREE.Vector3());
            const maxAxis = Math.max(size.x, size.y, size.z);
            this.loadedModel.scale.multiplyScalar(0.2 / maxAxis);

            console.log("Model loaded for Task 4");
        });

        // Controller
        this.controller = this.renderer.xr.getController(0);
        this.controller.addEventListener('select', () => this.onSelect());
        this.scene.add(this.controller);
    }

    async initializeHitTestSource() {
        const session = this.renderer.xr.getSession();
        const viewerSpace = await session.requestReferenceSpace("viewer");
        this.hitTestSource = await session.requestHitTestSource({ space: viewerSpace });
        this.localSpace = await session.requestReferenceSpace("local");
        this.hitTestSourceInitialized = true;
    }

    onSelect() {
        if (this.reticle.visible && this.loadedModel) {
            // on touch, clones the model
            const modelClone = this.loadedModel.clone();

            modelClone.position.setFromMatrixPosition(this.reticle.matrix);
            modelClone.quaternion.setFromRotationMatrix(this.reticle.matrix);

            this.scene.add(modelClone);
        }
    }

    update(frame) {
        if (!frame) return;
        if (!this.hitTestSourceInitialized) this.initializeHitTestSource();

        if (this.hitTestSourceInitialized) {
            const hitTestResults = frame.getHitTestResults(this.hitTestSource);
            if (hitTestResults.length > 0) {
                const hit = hitTestResults[0];
                const pose = hit.getPose(this.localSpace);
                this.reticle.visible = true;
                this.reticle.matrix.fromArray(pose.transform.matrix);
            } else {
                this.reticle.visible = false;
            }
        }
    }

    destroy() {
        this.scene.remove(this.reticle);
        this.scene.remove(this.controller);
    }
}