import * as THREE from "three";

export function createShapeGeometry() {
    const x = 0, y = 0;
    const shape = new THREE.Shape();

    shape.moveTo( x + 0.25, y + 0.25 );

    shape.bezierCurveTo( x + 0.25, y + 0.25, x + 0.2, y, x, y );
    shape.bezierCurveTo( x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35 );
    shape.bezierCurveTo( x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95 );

    shape.bezierCurveTo( x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35 );
    shape.bezierCurveTo( x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y );
    shape.bezierCurveTo( x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25 );

    return new THREE.ShapeGeometry(shape, 12);
}