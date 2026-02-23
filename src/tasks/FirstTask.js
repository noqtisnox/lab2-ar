import * as THREE from 'three';
import { createExtrudeGeometry } from "../basicGeometry/extrudeGeometry.js";
import { createShapeGeometry } from "../basicGeometry/shapeGeometry.js";
import { createBoxGeometry } from "../basicGeometry/boxGeometry.js";

export class FirstTask {
    constructor(scene) {
        this.scene = scene;
        this.meshes = [];
        this.init();
    }

    init() {
        // Define Materials
        const materials = {
            glass: new THREE.MeshPhysicalMaterial({
                color: 0x87CEEB, transparent: true, opacity: 0.5, transmission: 0.8, thickness: 0.5
            }),
            emissive: new THREE.MeshStandardMaterial({
                color: 0xff4500, emissive: 0xff4500, emissiveIntensity: 1, metalness: 0.5, roughness: 0.2
            }),
            gold: new THREE.MeshStandardMaterial({
                color: 0xffd700, metalness: 1, roughness: 0.3
            })
        };

        // Create Meshes
        this.extrudeMesh = new THREE.Mesh(createExtrudeGeometry(), materials.glass);

        this.shapeMesh = new THREE.Mesh(createShapeGeometry(), materials.emissive);
        this.shapeMesh.rotation.z = Math.PI;

        this.boxMesh = new THREE.Mesh(createBoxGeometry(), materials.gold);

        // Layout
        this.extrudeMesh.position.set(-0.4, 0, 0);
        this.shapeMesh.position.set(0.1, 0.2, 0);
        this.boxMesh.position.set(0.4, 0, 0);

        // Uniform scaling for all
        [this.extrudeMesh, this.shapeMesh, this.boxMesh].forEach(m => {
            m.scale.set(0.2, 0.2, 0.2);
            this.scene.add(m);
            this.meshes.push(m);
        });
    }

    update() {
        this.extrudeMesh.rotation.y -= 0.01;
        this.shapeMesh.rotation.x += 0.01;
        this.boxMesh.rotation.z += 0.01;
    }

    destroy() {
        this.meshes.forEach(mesh => {
            this.scene.remove(mesh);

            if (mesh.geometry) mesh.geometry.dispose();
            if (mesh.material) {
                if (Array.isArray(mesh.material)) {
                    mesh.material.forEach(m => m.dispose());
                } else {
                    mesh.material.dispose();
                }
            }
        });
        this.meshes = [];
    }
}