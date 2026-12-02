import * as THREE from 'three';
import {serie} from 'serie';

export class kiosco {
    constructor() {

        this.kiosco = new THREE.Group();
        const grupo = this.kiosco;


       const cafe = new THREE.MeshBasicMaterial({color: 0x795039});
       const cafe2 = new THREE.MeshBasicMaterial({color: 0xc5a17a});
       const rojo = new THREE.MeshBasicMaterial({color: 0x982b35});
       const dorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
       const amarillo = new THREE.MeshBasicMaterial({color: 0xffd477});

        amarillo.userData.luz = true;


        // bases

        const geometriaBase1 = new THREE.CylinderGeometry(2.5, 2.5, 0.2, 8);
        const base1 = new THREE.Mesh(geometriaBase1, cafe);
        base1.position.set(0, 0.1, 0);
        grupo.add(base1);


        const geometriaBase2 = new THREE.CylinderGeometry(2.25, 2.25, 0.2, 8);
        const base2 = new THREE.Mesh(geometriaBase2, cafe2);
        base2.position.set(0, 0.3, 0);
        grupo.add(base2);


        const geometriaBase3 = new THREE.CylinderGeometry(2, 2, 0.2, 8);
        const base3 = new THREE.Mesh(geometriaBase3, cafe);
        base3.position.set(0, 0.5, 0);
        grupo.add(base3);


        const geometriaBase4 = new THREE.CylinderGeometry(1.95, 1.95, 0.1, 8);
        const base4 = new THREE.Mesh(geometriaBase4, cafe2);
        base4.position.set(0, 0.65, 0);
        grupo.add(base4);


        // palos

        const geometriaPalo = new THREE.CylinderGeometry(0.09, 0.13, 2.3, 8);


        const palo2 = new THREE.Mesh(geometriaPalo, dorado);
        palo2.position.set(1.27, 1.85, 1.27);
        grupo.add(palo2);


        const palo3 = new THREE.Mesh(geometriaPalo, dorado);
        palo3.position.set(1.8, 1.85, 0);
        grupo.add(palo3);


        const palo4 = new THREE.Mesh(geometriaPalo, dorado);
        palo4.position.set(1.27, 1.85, -1.27);
        grupo.add(palo4);


        const palo5 = new THREE.Mesh(geometriaPalo, dorado);
        palo5.position.set(0, 1.85, -1.8);
        grupo.add(palo5);


        const palo6 = new THREE.Mesh(geometriaPalo, dorado);
        palo6.position.set(-1.27, 1.85, -1.27);
        grupo.add(palo6);


        const palo7 = new THREE.Mesh(geometriaPalo, dorado);
        palo7.position.set(-1.8, 1.85, 0);
        grupo.add(palo7);


        const palo8 = new THREE.Mesh(geometriaPalo, dorado);
        palo8.position.set(-1.27, 1.85, 1.27);
        grupo.add(palo8);


        // paredes

        const geometriaPared = new THREE.BoxGeometry(1.35, 0.65, 0.1);


        const pared1 = new THREE.Mesh(geometriaPared, rojo);
        pared1.position.set(1.53, 1.02, 0.63);
        pared1.rotation.y = 1.18;
        grupo.add(pared1);


        const pared2 = new THREE.Mesh(geometriaPared, rojo);
        pared2.position.set(1.53, 1.02, -0.63);
        pared2.rotation.y = -1.18;
        grupo.add(pared2);


        const pared3 = new THREE.Mesh(geometriaPared, rojo);
        pared3.position.set(0.63, 1.02, -1.53);
        pared3.rotation.y = -0.39;
        grupo.add(pared3);


        const pared4 = new THREE.Mesh(geometriaPared, rojo);
        pared4.position.set(-0.63, 1.02, -1.53);
        pared4.rotation.y = 0.39;
        grupo.add(pared4);


        const pared5 = new THREE.Mesh(geometriaPared, rojo);
        pared5.position.set(-1.53, 1.02, -0.63);
        pared5.rotation.y = 1.18;
        grupo.add(pared5);


        const pared6 = new THREE.Mesh(geometriaPared, rojo);
        pared6.position.set(-1.53, 1.02, 0.63);
        pared6.rotation.y = -1.18;
        grupo.add(pared6);


        // techo

        const geometriaTecho1 = new THREE.CylinderGeometry(2.25, 2.25, 0.15, 8);
        const techo1 = new THREE.Mesh(geometriaTecho1, dorado);
        techo1.position.set(0, 3.05, 0);
        grupo.add(techo1);


        const geometriaTecho2 = new THREE.CylinderGeometry(0.65, 2.2, 1.25, 8);
        const techo2 = new THREE.Mesh(geometriaTecho2, rojo);
        techo2.position.set(0, 3.75, 0);
        grupo.add(techo2);


        const geometriaTecho3 = new THREE.CylinderGeometry(0.7, 0.7, 0.12, 8);
        const techo3 = new THREE.Mesh(geometriaTecho3, dorado);
        techo3.position.set(0, 4.4, 0);
        grupo.add(techo3);


        const geometriaTecho4 = new THREE.ConeGeometry(0.7, 0.9, 8);
        const techo4 = new THREE.Mesh(geometriaTecho4, rojo);
        techo4.position.set(0, 4.9, 0);
        grupo.add(techo4);


        // punta

        const geometriaEsfera = new THREE.SphereGeometry(0.17, 12, 8);
        const esfera = new THREE.Mesh(geometriaEsfera, dorado);
        esfera.position.set(0, 5.45, 0);
        grupo.add(esfera);


        const geometriaPunta = new THREE.ConeGeometry(0.1, 0.35, 8);
        const punta = new THREE.Mesh(geometriaPunta, dorado);
        punta.position.set(0, 5.7, 0);
        grupo.add(punta);


        // bolas

        const geometriaBola = new THREE.SphereGeometry(0.09, 8, 8);


        const bola2 = new THREE.Mesh(geometriaBola, amarillo);
        bola2.position.set(1.52, 2.93, 1.52);
        grupo.add(bola2);


        const bola3 = new THREE.Mesh(geometriaBola, amarillo);
        bola3.position.set(2.15, 2.93, 0);
        grupo.add(bola3);


        const bola4 = new THREE.Mesh(geometriaBola, amarillo);
        bola4.position.set(1.52, 2.93, -1.52);
        grupo.add(bola4);


        const bola5 = new THREE.Mesh(geometriaBola, amarillo);
        bola5.position.set(0, 2.93, -2.15);
        grupo.add(bola5);


        const bola6 = new THREE.Mesh(geometriaBola, amarillo);
        bola6.position.set(-1.52, 2.93, -1.52);
        grupo.add(bola6);


        const bola7 = new THREE.Mesh(geometriaBola, amarillo);
        bola7.position.set(-2.15, 2.93, 0);
        grupo.add(bola7);


        const bola8 = new THREE.Mesh(geometriaBola, amarillo);
        bola8.position.set(-1.52, 2.93, 1.52);
        grupo.add(bola8);


        // cable

        const materialCable = new THREE.MeshBasicMaterial({color: 0x193b25});

        const geometriaCable = new THREE.TorusGeometry(2.27, 0.012, 6, 8);

        const cable = new THREE.Mesh(geometriaCable, materialCable);
        cable.position.set(0, 2.96, 0);
        cable.rotation.x = 1.57;
        grupo.add(cable);


        // focos

        const focoRojo = new serie(0xff2424);
        const focoVerde = new serie(0x24ff49);
        const focoAmarillo = new serie(0xffe52c);
        const focoAzul = new serie(0x2584ff);

        const focos = [
            focoRojo.serie,
            focoVerde.serie,
            focoAmarillo.serie,
            focoAzul.serie
        ];


        // serie

        const lucesBorde = new THREE.Group();

        for (let i = 0; i < 8; i++) {

            const angulo1 = i * 0.785398;
            const angulo2 = (i + 1) * 0.785398;

            const x1 = Math.sin(angulo1) * 2.27;
            const z1 = Math.cos(angulo1) * 2.27;

            const x2 = Math.sin(angulo2) * 2.27;
            const z2 = Math.cos(angulo2) * 2.27;

            for (let j = 0; j < 12; j++) {

                const distancia = j / 12;

                const foco = focos[j % 4].clone();

                foco.position.set(
                    x1 + (x2 - x1) * distancia,
                    2.96,
                    z1 + (z2 - z1) * distancia
                );

                foco.rotation.z = 3.14;
                foco.scale.set(0.65, 0.65, 0.65);

                lucesBorde.add(foco);

            }

        }

        grupo.add(lucesBorde);

    }
}