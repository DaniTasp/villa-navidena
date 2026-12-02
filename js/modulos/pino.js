import * as THREE from 'three';

export class pino {
    constructor() {

        this.pino = new THREE.Group();
        const grupo = this.pino;

        const cafe = new THREE.MeshBasicMaterial({color: 0x62432d});
        const verde = new THREE.MeshBasicMaterial({color: 0x254b36});
        const verde2 = new THREE.MeshBasicMaterial({color: 0x193b29});
        const blanco = new THREE.MeshBasicMaterial({color: 0xf5f8ff});

        // tronco
        const geometriaTronco = new THREE.CylinderGeometry(0.15, 0.22, 0.9, 8);
        const tronco = new THREE.Mesh(geometriaTronco, cafe);
        tronco.position.set(0, 0.45, 0);
        grupo.add(tronco);

        // cono 1
        const geometriaCono1 = new THREE.ConeGeometry(1.15, 1.5, 12);
        const cono1 = new THREE.Mesh(geometriaCono1, verde2);
        cono1.position.set(0, 1.25, 0);
        grupo.add(cono1);

        const geometriaNieve1 = new THREE.ConeGeometry(0.96, 1.3, 12);
        const nieve1 = new THREE.Mesh(geometriaNieve1, blanco);
        nieve1.position.set(0, 1.48, 0);
        grupo.add(nieve1);

        // cono 2
        const geometriaCono2 = new THREE.ConeGeometry(0.94, 1.45, 12);
        const cono2 = new THREE.Mesh(geometriaCono2, verde);
        cono2.position.set(0, 1.95, 0);
        cono2.rotation.y = 0.2;
        grupo.add(cono2);

        const geometriaNieve2 = new THREE.ConeGeometry(0.79, 1.25, 12);
        const nieve2 = new THREE.Mesh(geometriaNieve2, blanco);
        nieve2.position.set(0, 2.16, 0);
        nieve2.rotation.y = 0.2;
        grupo.add(nieve2);

        // cono 3
        const geometriaCono3 = new THREE.ConeGeometry(0.72, 1.35, 12);
        const cono3 = new THREE.Mesh(geometriaCono3, verde2);
        cono3.position.set(0, 2.65, 0);
        cono3.rotation.y = 0.4;
        grupo.add(cono3);

        const geometriaNieve3 = new THREE.ConeGeometry(0.60, 1.15, 12);
        const nieve3 = new THREE.Mesh(geometriaNieve3, blanco);
        nieve3.position.set(0, 2.84, 0);
        nieve3.rotation.y = 0.4;
        grupo.add(nieve3);

        // cono 4
        const geometriaCono4 = new THREE.ConeGeometry(0.48, 1.25, 12);
        const cono4 = new THREE.Mesh(geometriaCono4, verde);
        cono4.position.set(0, 3.28, 0);
        grupo.add(cono4);

        const geometriaNieve4 = new THREE.ConeGeometry(0.38, 1.05, 12);
        const nieve4 = new THREE.Mesh(geometriaNieve4, blanco);
        nieve4.position.set(0, 3.47, 0);
        grupo.add(nieve4);

    

    }
}