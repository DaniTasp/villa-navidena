import * as THREE from 'three';

export class camino {
    constructor() {

        this.camino = new THREE.Group();
        const grupo = this.camino;


        // materiales

        const beige = new THREE.MeshBasicMaterial({color: 0xc8b7a4});
        const piedra = new THREE.MeshBasicMaterial({color: 0xb5a292});
        const gris = new THREE.MeshBasicMaterial({color: 0xad9c8c});


        // circulo

        const geometriaCircular = new THREE.BoxGeometry(0.86, 0.06, 1.9);

        const materiales = [beige, piedra, gris];

        for (let i = 0; i < 48; i++) {

            const angulo = i * Math.PI / 24;

            const loseta = new THREE.Mesh(
                geometriaCircular,
                materiales[i % 3]
            );

            loseta.position.set(
                Math.sin(angulo) * 7.5,
                0.03,
                Math.cos(angulo) * 7.5
            );

            loseta.rotation.y = angulo;

            grupo.add(loseta);

        }


        // camino grande

        const caminoGrande = new THREE.Group();

        const geometriaLoseta = new THREE.BoxGeometry(1.6, 0.08, 0.95);


        // loseta 1

        const loseta1 = new THREE.Mesh(geometriaLoseta, beige);
        loseta1.position.set(0, 0.04, -9);
        caminoGrande.add(loseta1);


        // loseta 2

        const loseta2 = new THREE.Mesh(geometriaLoseta, piedra);
        loseta2.position.set(0, 0.04, -10.1);
        caminoGrande.add(loseta2);


        // loseta 3

        const loseta3 = new THREE.Mesh(geometriaLoseta, gris);
        loseta3.position.set(0, 0.04, -11.2);
        caminoGrande.add(loseta3);


        // entrada

        const geometriaEntradaGrande = new THREE.BoxGeometry(1.6, 0.08, 0.12);

        const entradaGrande = new THREE.Mesh(geometriaEntradaGrande, beige);
        entradaGrande.position.set(0, 0.04, -11.7);
        caminoGrande.add(entradaGrande);


        // camino 1

        grupo.add(caminoGrande);


        // camino 3

        const caminoGrande2 = caminoGrande.clone();
        caminoGrande2.rotation.y = -Math.PI / 3 * 2;
        grupo.add(caminoGrande2);


        // camino 5

        const caminoGrande3 = caminoGrande.clone();
        caminoGrande3.rotation.y = Math.PI / 3 * 2;
        grupo.add(caminoGrande3);


        // camino pequeño

        const caminoPequeno = new THREE.Group();


        // loseta 4

        const loseta4 = new THREE.Mesh(geometriaLoseta, beige);
        loseta4.position.set(0, 0.04, -9);
        caminoPequeno.add(loseta4);


        // loseta 5

        const loseta5 = new THREE.Mesh(geometriaLoseta, piedra);
        loseta5.position.set(0, 0.04, -10.1);
        caminoPequeno.add(loseta5);


        // loseta 6

        const loseta6 = new THREE.Mesh(geometriaLoseta, gris);
        loseta6.position.set(0, 0.04, -11.2);
        caminoPequeno.add(loseta6);


        // loseta 7

        const geometriaEntrada = new THREE.BoxGeometry(1.6, 0.08, 0.45);

        const loseta7 = new THREE.Mesh(geometriaEntrada, beige);
        loseta7.position.set(0, 0.04, -11.9);
        caminoPequeno.add(loseta7);


        // camino 2

        caminoPequeno.rotation.y = -Math.PI / 3;
        grupo.add(caminoPequeno);


        // camino 4

        const caminoPequeno2 = caminoPequeno.clone();
        caminoPequeno2.rotation.y = Math.PI;
        grupo.add(caminoPequeno2);


        // camino 6

        const caminoPequeno3 = caminoPequeno.clone();
        caminoPequeno3.rotation.y = Math.PI / 3;
        grupo.add(caminoPequeno3);


        // camino kiosco

        const geometriaLosetaKiosco = new THREE.BoxGeometry(1.8, 0.08, 0.9);


        // loseta 8

        const losetaKiosco1 = new THREE.Mesh(geometriaLosetaKiosco, beige);
        losetaKiosco1.position.set(0, 0.04, -5);
        grupo.add(losetaKiosco1);


        // loseta 9

        const losetaKiosco2 = new THREE.Mesh(geometriaLosetaKiosco, piedra);
        losetaKiosco2.position.set(0, 0.04, -6);
        grupo.add(losetaKiosco2);

    }
}