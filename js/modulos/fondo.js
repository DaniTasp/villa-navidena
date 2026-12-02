import * as THREE from 'three';

export class fondo {
    constructor() {

        this.fondo = new THREE.Group();
        const grupo = this.fondo;


        // video 1

        const video1 = document.createElement('video');
        video1.src = './texturas/fondo1.mp4';
        video1.loop = true;
        video1.muted = true;
        video1.playsInline = true;
        video1.play().catch(() => {});

        const textura1 = new THREE.VideoTexture(video1);


        // video 2

        const video2 = document.createElement('video');
        video2.src = './texturas/fondo2.mp4';
        video2.loop = true;
        video2.muted = true;
        video2.playsInline = true;
        video2.play().catch(() => {});

        const textura2 = new THREE.VideoTexture(video2);


        // video 3

        const video3 = document.createElement('video');
        video3.src = './texturas/fondo3.mp4';
        video3.loop = true;
        video3.muted = true;
        video3.playsInline = true;
        video3.play().catch(() => {});

        const textura3 = new THREE.VideoTexture(video3);


        // video 4

        const video4 = document.createElement('video');
        video4.src = './texturas/fondo4.mp4';
        video4.loop = true;
        video4.muted = true;
        video4.playsInline = true;
        video4.play().catch(() => {});

        const textura4 = new THREE.VideoTexture(video4);


        // video 5

        const video5 = document.createElement('video');
        video5.src = './texturas/fondo5.mp4';
        video5.loop = true;
        video5.muted = true;
        video5.playsInline = true;
        video5.play().catch(() => {});

        const textura5 = new THREE.VideoTexture(video5);


        // materiales

        const material1 = new THREE.MeshBasicMaterial({
            map: textura1,
            side: THREE.BackSide
        });

        const material2 = new THREE.MeshBasicMaterial({
            map: textura2,
            side: THREE.BackSide
        });

        const material3 = new THREE.MeshBasicMaterial({
            map: textura3,
            side: THREE.BackSide
        });

        const material4 = new THREE.MeshBasicMaterial({
            map: textura4,
            side: THREE.BackSide
        });

        const material5 = new THREE.MeshBasicMaterial({
            map: textura5,
            side: THREE.BackSide
        });


        // fondo de atras

        const geometriaPlano1 = new THREE.PlaneGeometry(34, 10);
        const plano1 = new THREE.Mesh(geometriaPlano1, material1);
        plano1.position.set(0, 5, -9.5);
        plano1.rotation.y = Math.PI;
        grupo.add(plano1);


        // fondo izquierdo

        const geometriaPlano2 = new THREE.PlaneGeometry(19, 10);
        const plano2 = new THREE.Mesh(geometriaPlano2, material2);
        plano2.position.set(-17, 5, 0);
        plano2.rotation.y = -Math.PI / 2;
        grupo.add(plano2);


        // fondo derecho

        const geometriaPlano3 = new THREE.PlaneGeometry(19, 10);
        const plano3 = new THREE.Mesh(geometriaPlano3, material3);
        plano3.position.set(17, 5, 0);
        plano3.rotation.y = Math.PI / 2;
        grupo.add(plano3);


        // fondo de enfrente

        const geometriaPlano4 = new THREE.PlaneGeometry(34, 10);
        const plano4 = new THREE.Mesh(geometriaPlano4, material4);
        plano4.position.set(0, 5, 9.5);
        grupo.add(plano4);


        // techo

        const geometriaPlano5 = new THREE.PlaneGeometry(34, 19);
        const plano5 = new THREE.Mesh(geometriaPlano5, material5);
        plano5.position.set(0, 10, 0);
        plano5.rotation.x = -Math.PI / 2;
        grupo.add(plano5);

    }
}