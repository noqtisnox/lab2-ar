import * as THREE from 'three';

export function createExtrudeGeometry() {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, 0.5);
    shape.lineTo(0.5, 0.5);
    shape.lineTo(0.5, 0);
    shape.lineTo(0, 0);

    const extrudeSettings = {
        steps: 2,           // Number of points along the depth
        depth: 0.2,         // How far to push the shape (Z-axis)
        bevelEnabled: true, // Smooth edges
        bevelThickness: 0.1,
        bevelSize: 0.1,
        bevelSegments: 3
    };

    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
}