import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class SecondTask {
    constructor(scene) {
        this.scene = scene;
        this.model = null;
        this.init();
    }

    init() {
        const loader = new GLTFLoader();

        loader.load('/models/mana-lantern/scene.gltf', (gltf) => {
            this.model = gltf.scene;

            const box = new THREE.Box3().setFromObject(this.model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());

            const maxAxis = Math.max(size.x, size.y, size.z);
            this.model.scale.multiplyScalar(0.5 / maxAxis);

            this.model.position.x -= center.x * this.model.scale.x;
            this.model.position.y -= center.y * this.model.scale.y;
            this.model.position.z -= center.z * this.model.scale.z;

            this.scene.add(this.model);
            console.log("Model successfully added to scene");
        });
    }

    update() {
        if (this.model) this.model.rotation.y += 0.01;
    }

    destroy() {
        if (this.model) {
            this.scene.remove(this.model);
            this.model.traverse((child) => {
                if (child.isMesh) {
                    child.geometry.dispose();
                    child.material.dispose();
                }
            });
        }
    }
}