import * as THREE from 'three';

export class arbusto {
    constructor() {

        this.arbusto = new THREE.Group();
        const grupo = this.arbusto;


        // materiales

        const verde = new THREE.MeshBasicMaterial({
            color: 0x254b36,
            side: THREE.DoubleSide
        });

        const blanco = new THREE.MeshBasicMaterial({
            color: 0xf5f8ff,
            side: THREE.DoubleSide
        });


        // forma

        const forma = new THREE.Shape();

        forma.absarc(
            0, 0, 5.8,
            -Math.PI / 2 + 0.22,
            Math.PI * 1.5 - 0.22,
            false
        );

        forma.absarc(
            0, 0, 5.15,
            Math.PI * 1.5 - 0.22,
            -Math.PI / 2 + 0.22,
            true
        );

        forma.closePath();


        // arbusto

        const geometriaArbusto = new THREE.ExtrudeGeometry(forma, {
            depth: 0.45,
            bevelEnabled: false,
            curveSegments: 48
        });

        const arbusto = new THREE.Mesh(geometriaArbusto, verde);
        arbusto.rotation.x = -Math.PI / 2;
        arbusto.rotation.z = Math.PI;
        arbusto.position.set(0, 0, 0);
        grupo.add(arbusto);


        // nieve

        const geometriaNieve = new THREE.ExtrudeGeometry(forma, {
            depth: 0.08,
            bevelEnabled: false,
            curveSegments: 48
        });

        const nieve = new THREE.Mesh(geometriaNieve, blanco);
        nieve.rotation.x = -Math.PI / 2;
        nieve.rotation.z = Math.PI;
        nieve.position.set(0, 0.45, 0);
        grupo.add(nieve);

    }
}