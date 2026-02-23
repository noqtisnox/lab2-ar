import * as THREE from "three"

export class ThirdTask {
    constructor(scene, renderer) {
        this.scene = scene;
        this.renderer = renderer;
        this.reticle = null;
        this.hitTestSource = null;
        this.localSpace = null;
        this.hitTestSourceInitialized = false;

        this.init();
    }

    init() {
        // Lighting
        const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
        light.position.set(0.5, 1, 0.25);
        this.scene.add(light);

        // Reticle with AxesHelper
        const geometry = new THREE.RingGeometry(0.15, 0.2, 32).rotateX(-Math.PI / 2);
        const material = new THREE.MeshBasicMaterial();
        this.reticle = new THREE.Mesh(geometry, material);
        this.reticle.matrixAutoUpdate = false;
        this.reticle.visible = false;
        this.reticle.add(new THREE.AxesHelper(1));
        this.scene.add(this.reticle);

        // Controller for Interaction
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

        session.addEventListener("end", () => {
            this.hitTestSourceInitialized = false;
            this.hitTestSource = null;
        });
    }

    onSelect() {
        if (this.reticle.visible) {
            // TorusGeometry
            const geometry = new THREE.TorusGeometry(0.05, 0.02, 16, 32);
            const material = new THREE.MeshStandardMaterial({
                color: Math.random() * 0xffffff,
                metalness: 0.7,
                roughness: 0.2,
            });
            const mesh = new THREE.Mesh(geometry, material);

            // Match position/rotation to the floor marker
            mesh.position.setFromMatrixPosition(this.reticle.matrix);
            mesh.quaternion.setFromRotationMatrix(this.reticle.matrix);

            this.scene.add(mesh);
        }
    }

    update(frame) {
        if (!frame) return;

        if (!this.hitTestSourceInitialized) {
            this.initializeHitTestSource();
        }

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