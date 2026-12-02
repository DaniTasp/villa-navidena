
import * as THREE from 'three';

export class mono {
    constructor() {

        // grupo del moño
        this.mono = new THREE.Group();
        const grupo = this.mono;

        // materiales
        const rojo = new THREE.MeshBasicMaterial({color: 0xc90016, side: THREE.DoubleSide});
        const rojoOscuro = new THREE.MeshBasicMaterial({color: 0x970014});

        // triangulo izquierdo
        const geometriaIzquierda = new THREE.CylinderGeometry(0.34, 0.34, 0.06, 3);
        const izquierda = new THREE.Mesh(geometriaIzquierda, rojo);
        izquierda.rotation.x = Math.PI / 2;
        izquierda.rotation.y = Math.PI / 2;
        izquierda.position.set(-0.23, 0, 0);
        grupo.add(izquierda);

        // triangulo derecho
        const geometriaDerecha = new THREE.CylinderGeometry(0.34, 0.34, 0.06, 3);
        const derecha = new THREE.Mesh(geometriaDerecha, rojo);
        derecha.rotation.x = Math.PI / 2;
        derecha.rotation.y = -Math.PI / 2;
        derecha.position.set(0.23, 0, 0);
        grupo.add(derecha);

       // nudo del centro
       const geometriaCentro = new THREE.BoxGeometry(0.12, 0.18, 0.04);
       const centro = new THREE.Mesh(geometriaCentro, rojoOscuro);
       centro.position.set(0, 0, 0.035);
       grupo.add(centro);

        // caida izquierda
        const geometriaCaidaIzq = new THREE.BoxGeometry(0.18, 1.45, 0.05);
        const caidaIzq = new THREE.Mesh(geometriaCaidaIzq, rojo);
        caidaIzq.position.set(-0.13, -0.82, 0);
        caidaIzq.rotation.z = -0.04;
        grupo.add(caidaIzq);

        // caida derecha
        const geometriaCaidaDer = new THREE.BoxGeometry(0.18, 1.45, 0.05);
        const caidaDer = new THREE.Mesh(geometriaCaidaDer, rojo);
        caidaDer.position.set(0.13, -0.82, 0);
        caidaDer.rotation.z = 0.04;
        grupo.add(caidaDer);

        // punta izquierda
        const geometriaPuntaIzq = new THREE.BoxGeometry(0.20, 0.18, 0.05);
        const puntaIzq = new THREE.Mesh(geometriaPuntaIzq, rojo);
        puntaIzq.position.set(-0.16, -1.55, 0);
        puntaIzq.rotation.z = -0.08;
        grupo.add(puntaIzq);

        // punta derecha
        const geometriaPuntaDer = new THREE.BoxGeometry(0.20, 0.18, 0.05);
        const puntaDer = new THREE.Mesh(geometriaPuntaDer, rojo);
        puntaDer.position.set(0.16, -1.55, 0);
        puntaDer.rotation.z = 0.08;
        grupo.add(puntaDer);

    }
}
