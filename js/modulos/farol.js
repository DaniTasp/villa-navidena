
import * as THREE from 'three';

export class farol {
    constructor() {

        // grupo del farol
        this.farol = new THREE.Group();
        const grupo = this.farol;

        // materiales
        const negro = new THREE.MeshBasicMaterial({color: 0x30343a});
        const amarillo = new THREE.MeshBasicMaterial({color: 0xffd477});

        // base
        const geometriaBase = new THREE.CylinderGeometry(0.22, 0.28, 0.16, 8);
        const base = new THREE.Mesh(geometriaBase, negro);
        base.position.set(0, 0.08, 0);
        grupo.add(base);

        // poste
        const geometriaPoste = new THREE.CylinderGeometry(0.065, 0.10, 2.1, 8);
        const poste = new THREE.Mesh(geometriaPoste, negro);
        poste.position.set(0, 1.15, 0);
        grupo.add(poste);

        // base de la lampara
        const geometriaBaseLampara = new THREE.BoxGeometry(0.43, 0.09, 0.43);
        const baseLampara = new THREE.Mesh(geometriaBaseLampara, negro);
        baseLampara.position.set(0, 2.22, 0);
        grupo.add(baseLampara);

        // vidrio amarillo
        const geometriaVidrio = new THREE.BoxGeometry(0.31, 0.43, 0.31);
        const vidrio = new THREE.Mesh(geometriaVidrio, amarillo);
        vidrio.position.set(0, 2.48, 0);
        grupo.add(vidrio);

        // barras de la lampara
        const geometriaBarra = new THREE.BoxGeometry(0.045, 0.48, 0.045);

        // barra delantera izquierda
        const barra1 = new THREE.Mesh(geometriaBarra, negro);
        barra1.position.set(-0.17, 2.48, 0.17);
        grupo.add(barra1);

        // barra delantera derecha
        const barra2 = new THREE.Mesh(geometriaBarra, negro);
        barra2.position.set(0.17, 2.48, 0.17);
        grupo.add(barra2);

        // barra trasera izquierda
        const barra3 = new THREE.Mesh(geometriaBarra, negro);
        barra3.position.set(-0.17, 2.48, -0.17);
        grupo.add(barra3);

        // barra trasera derecha
        const barra4 = new THREE.Mesh(geometriaBarra, negro);
        barra4.position.set(0.17, 2.48, -0.17);
        grupo.add(barra4);

        // techo de la lampara
        const geometriaTecho = new THREE.ConeGeometry(0.36, 0.28, 4);
        const techo = new THREE.Mesh(geometriaTecho, negro);
        techo.position.set(0, 2.84, 0);
        techo.rotation.y = Math.PI / 4;
        grupo.add(techo);

        // punta del farol
        const geometriaPunta = new THREE.SphereGeometry(0.07, 8, 6);
        const punta = new THREE.Mesh(geometriaPunta, negro);
        punta.position.set(0, 3.0, 0);
        grupo.add(punta);

    }
}
