import * as THREE from 'three';
import { nochebuena } from 'nochebuena';

export class casa1Nacimiento {

    constructor() {

        this.casa1Nacimiento = new THREE.Group();
        const grupo = this.casa1Nacimiento;

        const madera = new THREE.MeshBasicMaterial({ color: 0x795039 });
        const maderaOscura = new THREE.MeshBasicMaterial({ color: 0x57392d });
        const maderaClara = new THREE.MeshBasicMaterial({ color: 0xb99870 });
        const paja = new THREE.MeshBasicMaterial({ color: 0xc7a46a });
        const pajaOscura = new THREE.MeshBasicMaterial({ color: 0xb59258 });
        const dorado = new THREE.MeshBasicMaterial({ color: 0xd3ad60 });

        // base
        const geometriaBase = new THREE.BoxGeometry(3.2, 0.12, 0.85);
        const base = new THREE.Mesh(geometriaBase, maderaOscura);
        base.position.set(0, 0.06, 0);
        grupo.add(base);

        // piso
        const geometriaPiso = new THREE.BoxGeometry(3.14, 0.04, 0.79);
        const piso = new THREE.Mesh(geometriaPiso, madera);
        piso.position.set(0, 0.14, 0);
        grupo.add(piso);

        // lineas del piso
        for (let i = 0; i < 5; i++) {
            const geometriaLinea = new THREE.BoxGeometry(3.12, 0.005, 0.008);
            const linea = new THREE.Mesh(geometriaLinea, maderaOscura);
            linea.position.set(0, 0.162, -0.32 + i * 0.16);
            grupo.add(linea);
        }

        // pared trasera
        const geometriaPared = new THREE.BoxGeometry(2.9, 1.25, 0.06);
        const pared = new THREE.Mesh(geometriaPared, maderaClara);
        pared.position.set(0, 0.785, -0.36);
        grupo.add(pared);

        // tablas de madera
        for (let i = 0; i < 20; i++) {
            const geometriaTabla = new THREE.BoxGeometry(0.008, 1.25, 0.008);
            const tabla = new THREE.Mesh(geometriaTabla, madera);
            tabla.position.set(-1.4 + i * 0.147, 0.785, -0.325);
            grupo.add(tabla);
        }

        // columna izquierda
        const geometriaColumna1 = new THREE.BoxGeometry(0.1, 1.3, 0.1);
        const columna1 = new THREE.Mesh(geometriaColumna1, madera);
        columna1.position.set(-1.45, 0.81, 0.02);
        grupo.add(columna1);

        // columna derecha
        const geometriaColumna2 = new THREE.BoxGeometry(0.1, 1.3, 0.1);
        const columna2 = new THREE.Mesh(geometriaColumna2, madera);
        columna2.position.set(1.45, 0.81, 0.02);
        grupo.add(columna2);

        // columna trasera izquierda
        const geometriaColumna3 = new THREE.BoxGeometry(0.1, 1.3, 0.1);
        const columna3 = new THREE.Mesh(geometriaColumna3, madera);
        columna3.position.set(-1.45, 0.81, -0.36);
        grupo.add(columna3);

        // columna trasera derecha
        const geometriaColumna4 = new THREE.BoxGeometry(0.1, 1.3, 0.1);
        const columna4 = new THREE.Mesh(geometriaColumna4, madera);
        columna4.position.set(1.45, 0.81, -0.36);
        grupo.add(columna4);

        // techo izquierdo
        const geometriaTecho1 = new THREE.BoxGeometry(1.66, 0.06, 0.55);
        const techo1 = new THREE.Mesh(geometriaTecho1, paja);
        techo1.position.set(-0.78, 1.67, -0.17);
        techo1.rotation.z = 0.32;
        grupo.add(techo1);

        // techo derecho
        const geometriaTecho2 = new THREE.BoxGeometry(1.66, 0.06, 0.55);
        const techo2 = new THREE.Mesh(geometriaTecho2, pajaOscura);
        techo2.position.set(0.78, 1.67, -0.17);
        techo2.rotation.z = -0.32;
        grupo.add(techo2);

        // viga izquierda
        const geometriaViga1 = new THREE.BoxGeometry(1.66, 0.07, 0.07);
        const viga1 = new THREE.Mesh(geometriaViga1, maderaOscura);
        viga1.position.set(-0.78, 1.63, 0.09);
        viga1.rotation.z = 0.32;
        grupo.add(viga1);

        // viga derecha
        const geometriaViga2 = new THREE.BoxGeometry(1.66, 0.07, 0.07);
        const viga2 = new THREE.Mesh(geometriaViga2, maderaOscura);
        viga2.position.set(0.78, 1.63, 0.09);
        viga2.rotation.z = -0.32;
        grupo.add(viga2);

        // paja izquierda
        for (let i = 0; i < 12; i++) {
            const geometriaPaja = new THREE.BoxGeometry(1.66, 0.012, 0.012);
            const detallePaja = new THREE.Mesh(geometriaPaja, pajaOscura);
            detallePaja.position.set(-0.78, 1.71, -0.42 + i * 0.045);
            detallePaja.rotation.z = 0.32;
            grupo.add(detallePaja);
        }

        // paja derecha
        for (let i = 0; i < 12; i++) {
            const geometriaPaja = new THREE.BoxGeometry(1.66, 0.012, 0.012);
            const detallePaja = new THREE.Mesh(geometriaPaja, paja);
            detallePaja.position.set(0.78, 1.71, -0.42 + i * 0.045);
            detallePaja.rotation.z = -0.32;
            grupo.add(detallePaja);
        }

        // estrella
        const formaEstrella = new THREE.Shape();

        formaEstrella.moveTo(0, 0.16);
        formaEstrella.lineTo(0.045, 0.05);
        formaEstrella.lineTo(0.15, 0.05);
        formaEstrella.lineTo(0.065, -0.025);
        formaEstrella.lineTo(0.095, -0.14);
        formaEstrella.lineTo(0, -0.075);
        formaEstrella.lineTo(-0.095, -0.14);
        formaEstrella.lineTo(-0.065, -0.025);
        formaEstrella.lineTo(-0.15, 0.05);
        formaEstrella.lineTo(-0.045, 0.05);
        formaEstrella.closePath();

        const geometriaEstrella = new THREE.ExtrudeGeometry(formaEstrella, {
            depth: 0.025,
            bevelEnabled: false
        });

        const estrella = new THREE.Mesh(geometriaEstrella, dorado);
        estrella.position.set(0, 1.63, 0.15);
        grupo.add(estrella);

        // nochebuena grande izquierda
        const flor1 = new nochebuena();
        flor1.nochebuena.position.set(-1.45, 0.34, 0.11);
        flor1.nochebuena.scale.set(0.24, 0.24, 0.24);
        grupo.add(flor1.nochebuena);

        // nochebuena pequeña izquierda
        const flor2 = new nochebuena();
        flor2.nochebuena.position.set(-1.45, 0.76, 0.11);
        flor2.nochebuena.scale.set(0.17, 0.17, 0.17);
        grupo.add(flor2.nochebuena);

        // nochebuena grande derecha
        const flor3 = new nochebuena();
        flor3.nochebuena.position.set(1.45, 0.34, 0.11);
        flor3.nochebuena.scale.set(0.24, 0.24, 0.24);
        grupo.add(flor3.nochebuena);

        // nochebuena pequeña derecha
        const flor4 = new nochebuena();
        flor4.nochebuena.position.set(1.45, 0.76, 0.11);
        flor4.nochebuena.scale.set(0.17, 0.17, 0.17);
        grupo.add(flor4.nochebuena);

        // imagen del nacimiento
        const texturaNacimiento = new THREE.TextureLoader().load('./texturas/nacimiento.png');
        texturaNacimiento.colorSpace = THREE.SRGBColorSpace;

        const materialNacimiento = new THREE.MeshBasicMaterial({
            map: texturaNacimiento,
            transparent: true,
            side: THREE.DoubleSide,
            alphaTest: 0.05
        });

        const geometriaNacimiento = new THREE.PlaneGeometry(2.76, 1.18);
        const nacimiento = new THREE.Mesh(geometriaNacimiento, materialNacimiento);
        nacimiento.position.set(0, 0.77, -0.31);
        grupo.add(nacimiento);

    }

}