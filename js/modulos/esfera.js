import * as THREE from 'three';

export class esfera {

    constructor() {

        this.esfera = new THREE.Group();
        const grupo = this.esfera;

        // textura
        const lienzo = document.createElement('canvas');
        lienzo.width = 1024;
        lienzo.height = 512;

        const dibujo = lienzo.getContext('2d');

        dibujo.fillStyle = '#efad20';
        dibujo.fillRect(0, 0, 1024, 512);

        const colores = ['#6439a5', '#ef4935', '#139e9c',
                         '#f04b79', '#c52e68', '#258c48'];

        // flores
        for (let j = 0; j < 4; j++) {

            dibujo.save();
            dibujo.translate(128 + j * 256, 256);

            for (let i = 0; i < 6; i++) {

                dibujo.save();
                dibujo.rotate(i * 1.0472);

                dibujo.beginPath();
                dibujo.moveTo(0, -17);
                dibujo.quadraticCurveTo(-38, -50, 0, -100);
                dibujo.quadraticCurveTo(38, -50, 0, -17);
                dibujo.fillStyle = colores[i];
                dibujo.fill();
                dibujo.strokeStyle = '#ffd877';
                dibujo.lineWidth = 4;
                dibujo.stroke();

                dibujo.beginPath();
                dibujo.moveTo(0, -32);
                dibujo.quadraticCurveTo(-15, -55, 0, -80);
                dibujo.quadraticCurveTo(15, -55, 0, -32);
                dibujo.fillStyle = '#24392e';
                dibujo.fill();

                dibujo.restore();
            }

            dibujo.beginPath();
            dibujo.arc(0, 0, 21, 0, 6.2832);
            dibujo.fillStyle = '#df3445';
            dibujo.fill();
            dibujo.strokeStyle = '#ffdc76';
            dibujo.lineWidth = 5;
            dibujo.stroke();

            dibujo.beginPath();
            dibujo.arc(0, 0, 10, 0, 6.2832);
            dibujo.fillStyle = '#244c32';
            dibujo.fill();

            dibujo.restore();
        }

        // puntos
        for (let i = 0; i < 240; i++) {

            const x = (i * 137) % 1024;
            const y = (i * 73) % 512;

            dibujo.beginPath();
            dibujo.arc(x, y, 2 + i % 3, 0, 6.2832);
            dibujo.fillStyle = '#fff2cf';
            dibujo.fill();
        }

        const textura = new THREE.CanvasTexture(lienzo);

        // materiales
        const amarillo = new THREE.MeshBasicMaterial({map: textura});
        const dorado = new THREE.MeshBasicMaterial({color: 0xd9a52f});
        const oro = new THREE.MeshBasicMaterial({color: 0xffdf82});

        // esfera
        const geometriaEsfera = new THREE.SphereGeometry(0.35, 32, 24);
        const cuerpo = new THREE.Mesh(geometriaEsfera, amarillo);
        grupo.add(cuerpo);

        // tapa
        const geometriaTapa = new THREE.CylinderGeometry(0.11, 0.13, 0.1, 16);
        const tapa = new THREE.Mesh(geometriaTapa, dorado);
        tapa.position.set(0, 0.37, 0);
        grupo.add(tapa);

        // borde
        const geometriaBorde = new THREE.TorusGeometry(0.11, 0.015, 8, 24);
        const borde = new THREE.Mesh(geometriaBorde, oro);
        borde.position.set(0, 0.42, 0);
        borde.rotation.x = 1.57;
        grupo.add(borde);

        // aro
        const geometriaAro = new THREE.TorusGeometry(0.045, 0.012, 8, 20);
        const aro = new THREE.Mesh(geometriaAro, oro);
        aro.position.set(0, 0.47, 0);
        grupo.add(aro);

    }

}