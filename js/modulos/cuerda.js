import * as THREE from 'three';

export class cuerda {
    constructor() {

        this.cuerda = new THREE.Group();
        const grupo = this.cuerda;

        const cafe = new THREE.MeshBasicMaterial({color: 0xb59a70});


        // amarre kiosco

        const geometriaAro = new THREE.TorusGeometry(0.32, 0.035, 12, 32);
        const aro = new THREE.Mesh(geometriaAro, cafe);
        aro.position.set(0, 9.81, 0);
        aro.rotation.x = Math.PI / 2;
        grupo.add(aro);


        // cuerda casa grande

        const grande = new THREE.Group();


        // amarre chimenea

        const geometriaLado1 = new THREE.BoxGeometry(0.54, 0.06, 0.06);

        const lado1 = new THREE.Mesh(geometriaLado1, cafe);
        lado1.position.set(1.12, 6, -14.38);
        grande.add(lado1);

        const lado2 = new THREE.Mesh(geometriaLado1, cafe);
        lado2.position.set(1.12, 6, -14.92);
        grande.add(lado2);


        const geometriaLado2 = new THREE.BoxGeometry(0.06, 0.06, 0.6);

        const lado3 = new THREE.Mesh(geometriaLado2, cafe);
        lado3.position.set(0.87, 6, -14.65);
        grande.add(lado3);

        const lado4 = new THREE.Mesh(geometriaLado2, cafe);
        lado4.position.set(1.37, 6, -14.65);
        grande.add(lado4);


        // nudo chimenea

        const geometriaNudo = new THREE.SphereGeometry(0.055, 12, 8);

        const nudoCasa1 = new THREE.Mesh(geometriaNudo, cafe);
        nudoCasa1.position.set(0.87, 6, -14.38);
        grande.add(nudoCasa1);


        // cuerda de la casa

        const geometriaCuerda1 = new THREE.CylinderGeometry(0.035, 0.035, 6.5087, 12);
        const cuerda1 = new THREE.Mesh(geometriaCuerda1, cafe);
        cuerda1.position.set(0.435, 6.475, -11.19);
        cuerda1.rotation.order = 'YXZ';
        cuerda1.rotation.x = 1.42432;
        cuerda1.rotation.y = -0.13553;
        grande.add(cuerda1);


        // cuerda del kiosco

        const geometriaCuerda2 = new THREE.CylinderGeometry(0.035, 0.035, 8.1952, 12);
        const cuerda2 = new THREE.Mesh(geometriaCuerda2, cafe);
        cuerda2.position.set(0, 8.38, -4.16);
        cuerda2.rotation.x = 1.21431;
        grande.add(cuerda2);


        // nudo central

        const nudo1 = new THREE.Mesh(geometriaNudo, cafe);
        nudo1.position.set(0, 6.95, -8);
        grande.add(nudo1);


        // cuerda vertical

        const geometriaVertical1 = new THREE.CylinderGeometry(0.025, 0.025, 0.4, 12);
        const vertical1 = new THREE.Mesh(geometriaVertical1, cafe);
        vertical1.position.set(0, 6.75, -8);
        grande.add(vertical1);


        // amarre piñata

        const geometriaAmarre = new THREE.TorusGeometry(0.045, 0.018, 12, 24);

        const amarre1 = new THREE.Mesh(geometriaAmarre, cafe);
        amarre1.position.set(0, 6.55, -8);
        amarre1.rotation.y = Math.PI / 2;
        grande.add(amarre1);


        // cuerda casa 1

        grupo.add(grande);


        // cuerda casa 3

        const grande2 = grande.clone();
        grande2.rotation.y = -Math.PI / 3 * 2;
        grupo.add(grande2);


        // cuerda casa 5

        const grande3 = grande.clone();
        grande3.rotation.y = Math.PI / 3 * 2;
        grupo.add(grande3);


        // cuerda casa pequeña

        const pequena = new THREE.Group();


        // amarre chimenea

        const lado5 = new THREE.Mesh(geometriaLado1, cafe);
        lado5.position.set(0.9, 4.45, -14.38);
        pequena.add(lado5);

        const lado6 = new THREE.Mesh(geometriaLado1, cafe);
        lado6.position.set(0.9, 4.45, -14.92);
        pequena.add(lado6);

        const lado7 = new THREE.Mesh(geometriaLado2, cafe);
        lado7.position.set(0.65, 4.45, -14.65);
        pequena.add(lado7);

        const lado8 = new THREE.Mesh(geometriaLado2, cafe);
        lado8.position.set(1.15, 4.45, -14.65);
        pequena.add(lado8);


        // nudo chimenea

        const nudoCasa2 = new THREE.Mesh(geometriaNudo, cafe);
        nudoCasa2.position.set(0.65, 4.45, -14.38);
        pequena.add(nudoCasa2);


        // cuerda de la casa

        const geometriaCuerda3 = new THREE.CylinderGeometry(0.035, 0.035, 6.8474, 12);
        const cuerda3 = new THREE.Mesh(geometriaCuerda3, cafe);
        cuerda3.position.set(0.325, 5.65, -11.19);
        cuerda3.rotation.order = 'YXZ';
        cuerda3.rotation.x = 1.21269;
        cuerda3.rotation.y = -0.10153;
        pequena.add(cuerda3);


        // cuerda del kiosco

        const geometriaCuerda4 = new THREE.CylinderGeometry(0.035, 0.035, 8.2307, 12);
        const cuerda4 = new THREE.Mesh(geometriaCuerda4, cafe);
        cuerda4.position.set(0, 8.33, -4.16);
        cuerda4.rotation.x = 1.20292;
        pequena.add(cuerda4);


        // nudo central

        const nudo2 = new THREE.Mesh(geometriaNudo, cafe);
        nudo2.position.set(0, 6.85, -8);
        pequena.add(nudo2);


        // cuerda vertical

        const geometriaVertical2 = new THREE.CylinderGeometry(0.025, 0.025, 0.3, 12);
        const vertical2 = new THREE.Mesh(geometriaVertical2, cafe);
        vertical2.position.set(0, 6.7, -8);
        pequena.add(vertical2);


        // amarre piñata

        const amarre2 = new THREE.Mesh(geometriaAmarre, cafe);
        amarre2.position.set(0, 6.55, -8);
        amarre2.rotation.y = Math.PI / 2;
        pequena.add(amarre2);


        // cuerda casa 2

        pequena.rotation.y = -Math.PI / 3;
        grupo.add(pequena);


        // cuerda casa 4

        const pequena2 = pequena.clone();
        pequena2.rotation.y = Math.PI;
        grupo.add(pequena2);


        // cuerda casa 6

        const pequena3 = pequena.clone();
        pequena3.rotation.y = Math.PI / 3;
        grupo.add(pequena3);

    }
}