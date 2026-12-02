
import * as THREE from 'three';

export class muneco {
    constructor() {

        this.muneco = new THREE.Group();
        const grupo = this.muneco;

        const blanco = new THREE.MeshBasicMaterial({color: 0xf5f8ff});
        const negro = new THREE.MeshBasicMaterial({color: 0x25272b});
        const rojo = new THREE.MeshBasicMaterial({color: 0xa32b35});
        const naranja = new THREE.MeshBasicMaterial({color: 0xe68b32});
        const cafe = new THREE.MeshBasicMaterial({color: 0x62432d});
        const dorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});


        // cuerpo

        const geometriaCuerpo = new THREE.SphereGeometry(0.75, 24, 16);
        const cuerpo = new THREE.Mesh(geometriaCuerpo, blanco);
        cuerpo.position.set(0, 0.7, 0);
        grupo.add(cuerpo);


        // pecho

        const geometriaPecho = new THREE.SphereGeometry(0.55, 24, 16);
        const pecho = new THREE.Mesh(geometriaPecho, blanco);
        pecho.position.set(0, 1.65, 0);
        grupo.add(pecho);


        // cabeza

        const geometriaCabeza = new THREE.SphereGeometry(0.4, 24, 16);
        const cabeza = new THREE.Mesh(geometriaCabeza, blanco);
        cabeza.position.set(0, 2.4, 0);
        grupo.add(cabeza);


        // base del sombrero

        const geometriaBase = new THREE.CylinderGeometry(0.53, 0.53, 0.08, 24);
        const base = new THREE.Mesh(geometriaBase, negro);
        base.position.set(0, 2.72, 0);
        grupo.add(base);


        // sombrero

        const geometriaSombrero = new THREE.CylinderGeometry(0.3, 0.34, 0.48, 24);
        const sombrero = new THREE.Mesh(geometriaSombrero, negro);
        sombrero.position.set(0, 2.98, 0);
        grupo.add(sombrero);


        // cinta del sombrero

        const geometriaCinta = new THREE.CylinderGeometry(0.343, 0.35, 0.1, 24);
        const cinta = new THREE.Mesh(geometriaCinta, rojo);
        cinta.position.set(0, 2.81, 0);
        grupo.add(cinta);


        // ojo 1

        const geometriaOjo = new THREE.SphereGeometry(0.045, 12, 8);

        const ojo1 = new THREE.Mesh(geometriaOjo, negro);
        ojo1.position.set(-0.13, 2.49, 0.365);
        grupo.add(ojo1);


        // ojo 2

        const ojo2 = new THREE.Mesh(geometriaOjo, negro);
        ojo2.position.set(0.13, 2.49, 0.365);
        grupo.add(ojo2);


        // nariz

        const geometriaNariz = new THREE.ConeGeometry(0.075, 0.32, 12);
        const nariz = new THREE.Mesh(geometriaNariz, naranja);
        nariz.rotation.x = Math.PI / 2;
        nariz.position.set(0, 2.4, 0.51);
        grupo.add(nariz);


        // boca

        const geometriaBoca = new THREE.SphereGeometry(0.025, 8, 8);

        const boca1 = new THREE.Mesh(geometriaBoca, negro);
        boca1.position.set(-0.14, 2.31, 0.365);
        grupo.add(boca1);

        const boca2 = new THREE.Mesh(geometriaBoca, negro);
        boca2.position.set(-0.07, 2.27, 0.372);
        grupo.add(boca2);

        const boca3 = new THREE.Mesh(geometriaBoca, negro);
        boca3.position.set(0, 2.25, 0.375);
        grupo.add(boca3);

        const boca4 = new THREE.Mesh(geometriaBoca, negro);
        boca4.position.set(0.07, 2.27, 0.372);
        grupo.add(boca4);

        const boca5 = new THREE.Mesh(geometriaBoca, negro);
        boca5.position.set(0.14, 2.31, 0.365);
        grupo.add(boca5);


        // bufanda

        const geometriaBufanda = new THREE.CylinderGeometry(0.38, 0.42, 0.18, 24);
        const bufanda = new THREE.Mesh(geometriaBufanda, rojo);
        bufanda.position.set(0, 2.09, 0);
        grupo.add(bufanda);


        // boton 1

        const geometriaBoton = new THREE.SphereGeometry(0.065, 12, 8);

        const boton1 = new THREE.Mesh(geometriaBoton, negro);
        boton1.position.set(0, 1.85, 0.52);
        grupo.add(boton1);


        // boton 2

        const boton2 = new THREE.Mesh(geometriaBoton, negro);
        boton2.position.set(0, 1.6, 0.55);
        grupo.add(boton2);


        // brazo 1

        const geometriaBrazo = new THREE.CylinderGeometry(0.035, 0.055, 0.85, 8);

        const brazo1 = new THREE.Mesh(geometriaBrazo, cafe);
        brazo1.position.set(-0.75, 1.8, 0);
        brazo1.rotation.z = 1;
        grupo.add(brazo1);


        // brazo 2

        const brazo2 = new THREE.Mesh(geometriaBrazo, cafe);
        brazo2.position.set(0.75, 1.8, 0);
        brazo2.rotation.z = -1;
        grupo.add(brazo2);


        // rama 1

        const geometriaRama = new THREE.CylinderGeometry(0.02, 0.03, 0.3, 8);

        const rama1 = new THREE.Mesh(geometriaRama, cafe);
        rama1.position.set(-1.04, 2.1, 0);
        rama1.rotation.z = 0.3;
        grupo.add(rama1);


        // rama 2

        const rama2 = new THREE.Mesh(geometriaRama, cafe);
        rama2.position.set(-1.15, 1.98, 0);
        rama2.rotation.z = 1.5;
        grupo.add(rama2);


        // rama 3

        const rama3 = new THREE.Mesh(geometriaRama, cafe);
        rama3.position.set(1.04, 2.1, 0);
        rama3.rotation.z = -0.3;
        grupo.add(rama3);


        // rama 4

        const rama4 = new THREE.Mesh(geometriaRama, cafe);
        rama4.position.set(1.15, 1.98, 0);
        rama4.rotation.z = -1.5;
        grupo.add(rama4);

    }
}
