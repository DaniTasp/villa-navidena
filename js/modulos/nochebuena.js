import * as THREE from 'three';

export class nochebuena {
    constructor() {

        this.nochebuena = new THREE.Group();
        const grupo = this.nochebuena;


        // materiales

        const verde = new THREE.MeshBasicMaterial({color: 0x176b32});
        const rojo = new THREE.MeshBasicMaterial({color: 0xd51e32});
        const rojo2 = new THREE.MeshBasicMaterial({color: 0xb91729});
        const amarillo = new THREE.MeshBasicMaterial({color: 0xe9bf49});


        // hojas

        // hoja 1
        const geometriaHoja1 = new THREE.SphereGeometry(1, 8, 6);
        const hoja1 = new THREE.Mesh(geometriaHoja1, verde);
        hoja1.position.set(0, 0.48, 0);
        hoja1.scale.set(0.19, 0.42, 0.045);
        grupo.add(hoja1);


        // hoja 2
        const geometriaHoja2 = new THREE.SphereGeometry(1, 8, 6);
        const hoja2 = new THREE.Mesh(geometriaHoja2, verde);
        hoja2.position.set(0.34, 0.34, 0);
        hoja2.scale.set(0.19, 0.42, 0.045);
        hoja2.rotation.z = -Math.PI / 4;
        grupo.add(hoja2);


        // hoja 3
        const geometriaHoja3 = new THREE.SphereGeometry(1, 8, 6);
        const hoja3 = new THREE.Mesh(geometriaHoja3, verde);
        hoja3.position.set(0.48, 0, 0);
        hoja3.scale.set(0.19, 0.42, 0.045);
        hoja3.rotation.z = -Math.PI / 2;
        grupo.add(hoja3);


        // hoja 4
        const geometriaHoja4 = new THREE.SphereGeometry(1, 8, 6);
        const hoja4 = new THREE.Mesh(geometriaHoja4, verde);
        hoja4.position.set(0.34, -0.34, 0);
        hoja4.scale.set(0.19, 0.42, 0.045);
        hoja4.rotation.z = -Math.PI / 4 * 3;
        grupo.add(hoja4);


        // hoja 5
        const geometriaHoja5 = new THREE.SphereGeometry(1, 8, 6);
        const hoja5 = new THREE.Mesh(geometriaHoja5, verde);
        hoja5.position.set(0, -0.48, 0);
        hoja5.scale.set(0.19, 0.42, 0.045);
        grupo.add(hoja5);


        // hoja 6
        const geometriaHoja6 = new THREE.SphereGeometry(1, 8, 6);
        const hoja6 = new THREE.Mesh(geometriaHoja6, verde);
        hoja6.position.set(-0.34, -0.34, 0);
        hoja6.scale.set(0.19, 0.42, 0.045);
        hoja6.rotation.z = Math.PI / 4 * 3;
        grupo.add(hoja6);


        // hoja 7
        const geometriaHoja7 = new THREE.SphereGeometry(1, 8, 6);
        const hoja7 = new THREE.Mesh(geometriaHoja7, verde);
        hoja7.position.set(-0.48, 0, 0);
        hoja7.scale.set(0.19, 0.42, 0.045);
        hoja7.rotation.z = Math.PI / 2;
        grupo.add(hoja7);


        // hoja 8
        const geometriaHoja8 = new THREE.SphereGeometry(1, 8, 6);
        const hoja8 = new THREE.Mesh(geometriaHoja8, verde);
        hoja8.position.set(-0.34, 0.34, 0);
        hoja8.scale.set(0.19, 0.42, 0.045);
        hoja8.rotation.z = Math.PI / 4;
        grupo.add(hoja8);


        // petalos

        // petalo 1
        const geometriaPetalo1 = new THREE.SphereGeometry(1, 8, 6);
        const petalo1 = new THREE.Mesh(geometriaPetalo1, rojo);
        petalo1.position.set(0.14, 0.34, 0.06);
        petalo1.scale.set(0.17, 0.37, 0.055);
        petalo1.rotation.z = -Math.PI / 8;
        grupo.add(petalo1);


        // petalo 2
        const geometriaPetalo2 = new THREE.SphereGeometry(1, 8, 6);
        const petalo2 = new THREE.Mesh(geometriaPetalo2, rojo2);
        petalo2.position.set(0.34, 0.14, 0.06);
        petalo2.scale.set(0.17, 0.37, 0.055);
        petalo2.rotation.z = -Math.PI / 8 * 3;
        grupo.add(petalo2);


        // petalo 3
        const geometriaPetalo3 = new THREE.SphereGeometry(1, 8, 6);
        const petalo3 = new THREE.Mesh(geometriaPetalo3, rojo);
        petalo3.position.set(0.34, -0.14, 0.06);
        petalo3.scale.set(0.17, 0.37, 0.055);
        petalo3.rotation.z = -Math.PI / 8 * 5;
        grupo.add(petalo3);


        // petalo 4
        const geometriaPetalo4 = new THREE.SphereGeometry(1, 8, 6);
        const petalo4 = new THREE.Mesh(geometriaPetalo4, rojo2);
        petalo4.position.set(0.14, -0.34, 0.06);
        petalo4.scale.set(0.17, 0.37, 0.055);
        petalo4.rotation.z = -Math.PI / 8 * 7;
        grupo.add(petalo4);


        // petalo 5
        const geometriaPetalo5 = new THREE.SphereGeometry(1, 8, 6);
        const petalo5 = new THREE.Mesh(geometriaPetalo5, rojo);
        petalo5.position.set(-0.14, -0.34, 0.06);
        petalo5.scale.set(0.17, 0.37, 0.055);
        petalo5.rotation.z = Math.PI / 8 * 7;
        grupo.add(petalo5);


        // petalo 6
        const geometriaPetalo6 = new THREE.SphereGeometry(1, 8, 6);
        const petalo6 = new THREE.Mesh(geometriaPetalo6, rojo2);
        petalo6.position.set(-0.34, -0.14, 0.06);
        petalo6.scale.set(0.17, 0.37, 0.055);
        petalo6.rotation.z = Math.PI / 8 * 5;
        grupo.add(petalo6);


        // petalo 7
        const geometriaPetalo7 = new THREE.SphereGeometry(1, 8, 6);
        const petalo7 = new THREE.Mesh(geometriaPetalo7, rojo);
        petalo7.position.set(-0.34, 0.14, 0.06);
        petalo7.scale.set(0.17, 0.37, 0.055);
        petalo7.rotation.z = Math.PI / 8 * 3;
        grupo.add(petalo7);


        // petalo 8
        const geometriaPetalo8 = new THREE.SphereGeometry(1, 8, 6);
        const petalo8 = new THREE.Mesh(geometriaPetalo8, rojo2);
        petalo8.position.set(-0.14, 0.34, 0.06);
        petalo8.scale.set(0.17, 0.37, 0.055);
        petalo8.rotation.z = Math.PI / 8;
        grupo.add(petalo8);


        // centro

        // esfera 1
        const geometriaEsfera1 = new THREE.SphereGeometry(0.075, 8, 6);
        const esfera1 = new THREE.Mesh(geometriaEsfera1, amarillo);
        esfera1.position.set(0, 0.07, 0.12);
        grupo.add(esfera1);


        // esfera 2
        const geometriaEsfera2 = new THREE.SphereGeometry(0.075, 8, 6);
        const esfera2 = new THREE.Mesh(geometriaEsfera2, amarillo);
        esfera2.position.set(0.07, 0, 0.12);
        grupo.add(esfera2);


        // esfera 3
        const geometriaEsfera3 = new THREE.SphereGeometry(0.075, 8, 6);
        const esfera3 = new THREE.Mesh(geometriaEsfera3, amarillo);
        esfera3.position.set(0, -0.07, 0.12);
        grupo.add(esfera3);


        // esfera 4
        const geometriaEsfera4 = new THREE.SphereGeometry(0.075, 8, 6);
        const esfera4 = new THREE.Mesh(geometriaEsfera4, amarillo);
        esfera4.position.set(-0.07, 0, 0.12);
        grupo.add(esfera4);


        // esfera 5
        const geometriaEsfera5 = new THREE.SphereGeometry(0.065, 8, 6);
        const esfera5 = new THREE.Mesh(geometriaEsfera5, amarillo);
        esfera5.position.set(0, 0, 0.17);
        grupo.add(esfera5);

    }
}