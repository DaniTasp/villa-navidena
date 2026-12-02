import * as THREE from 'three';

export class pinata {
    constructor(
        colorCentro = 0x843b98,
        colorPico1 = 0xe52d36,
        colorPico2 = 0x2354b5,
        colorPico3 = 0x19b5d4,
        colorAros = 0x80d43c,
        colorTiras = 0xf34285
    ) {

        this.pinata = new THREE.Group();
        const grupo = this.pinata;


        // materiales

        const morado = new THREE.MeshBasicMaterial({color: colorCentro});
        const rojo = new THREE.MeshBasicMaterial({color: colorPico1});
        const azul = new THREE.MeshBasicMaterial({color: colorPico2});
        const celeste = new THREE.MeshBasicMaterial({color: colorPico3});
        const verde = new THREE.MeshBasicMaterial({color: colorAros});
        const rosa = new THREE.MeshBasicMaterial({color: colorTiras});
        const amarillo = new THREE.MeshBasicMaterial({color: 0xffcf24});
        const blanco = new THREE.MeshBasicMaterial({color: 0xfff5e9});


        // centro

        const geometriaCentro = new THREE.SphereGeometry(0.6, 32, 32);
        const centro = new THREE.Mesh(geometriaCentro, morado);
        centro.position.set(0, 0, 0);
        grupo.add(centro);


        // picos

        // pico 1
        const geometriaPico1 = new THREE.ConeGeometry(0.34, 0.9, 32);
        const pico1 = new THREE.Mesh(geometriaPico1, rojo);
        pico1.position.set(0, 0.9, 0);
        grupo.add(pico1);


        // pico 2
        const geometriaPico2 = new THREE.ConeGeometry(0.34, 0.9, 32);
        const pico2 = new THREE.Mesh(geometriaPico2, celeste);
        pico2.position.set(0.856, 0.278, 0);
        pico2.rotation.z = -1.257;
        grupo.add(pico2);


        // pico 3
        const geometriaPico3 = new THREE.ConeGeometry(0.34, 0.9, 32);
        const pico3 = new THREE.Mesh(geometriaPico3, azul);
        pico3.position.set(0.529, -0.728, 0);
        pico3.rotation.z = -2.513;
        grupo.add(pico3);


        // pico 4
        const geometriaPico4 = new THREE.ConeGeometry(0.34, 0.9, 32);
        const pico4 = new THREE.Mesh(geometriaPico4, azul);
        pico4.position.set(-0.529, -0.728, 0);
        pico4.rotation.z = 2.513;
        grupo.add(pico4);


        // pico 5
        const geometriaPico5 = new THREE.ConeGeometry(0.34, 0.9, 32);
        const pico5 = new THREE.Mesh(geometriaPico5, celeste);
        pico5.position.set(-0.856, 0.278, 0);
        pico5.rotation.z = 1.257;
        grupo.add(pico5);


        // aros

        // aro 1
        const geometriaAro1 = new THREE.TorusGeometry(0.34, 0.045, 12, 32);
        const aro1 = new THREE.Mesh(geometriaAro1, verde);
        aro1.position.set(0, 0.49, 0);
        aro1.rotation.x = Math.PI / 2;
        grupo.add(aro1);


        // aro 2
        const geometriaAro2 = new THREE.TorusGeometry(0.34, 0.045, 12, 32);
        const aro2 = new THREE.Mesh(geometriaAro2, verde);
        aro2.position.set(0.466, 0.151, 0);
        aro2.rotation.order = 'ZYX';
        aro2.rotation.x = Math.PI / 2;
        aro2.rotation.z = -1.257;
        grupo.add(aro2);


        // aro 3
        const geometriaAro3 = new THREE.TorusGeometry(0.34, 0.045, 12, 32);
        const aro3 = new THREE.Mesh(geometriaAro3, verde);
        aro3.position.set(0.288, -0.396, 0);
        aro3.rotation.order = 'ZYX';
        aro3.rotation.x = Math.PI / 2;
        aro3.rotation.z = -2.513;
        grupo.add(aro3);


        // aro 4
        const geometriaAro4 = new THREE.TorusGeometry(0.34, 0.045, 12, 32);
        const aro4 = new THREE.Mesh(geometriaAro4, verde);
        aro4.position.set(-0.288, -0.396, 0);
        aro4.rotation.order = 'ZYX';
        aro4.rotation.x = Math.PI / 2;
        aro4.rotation.z = 2.513;
        grupo.add(aro4);


        // aro 5
        const geometriaAro5 = new THREE.TorusGeometry(0.34, 0.045, 12, 32);
        const aro5 = new THREE.Mesh(geometriaAro5, verde);
        aro5.position.set(-0.466, 0.151, 0);
        aro5.rotation.order = 'ZYX';
        aro5.rotation.x = Math.PI / 2;
        aro5.rotation.z = 1.257;
        grupo.add(aro5);


        // flor

        // petalo 1
        const geometriaPetalo1 = new THREE.SphereGeometry(0.1, 16, 16);
        const petalo1 = new THREE.Mesh(geometriaPetalo1, blanco);
        petalo1.position.set(0, 0.16, 0.577);
        petalo1.scale.set(0.65, 1.1, 0.2);
        petalo1.rotation.x = -0.27;
        grupo.add(petalo1);


        // petalo 2
        const geometriaPetalo2 = new THREE.SphereGeometry(0.1, 16, 16);
        const petalo2 = new THREE.Mesh(geometriaPetalo2, blanco);
        petalo2.position.set(0.152, 0.049, 0.577);
        petalo2.scale.set(0.65, 1.1, 0.2);
        petalo2.rotation.order = 'ZYX';
        petalo2.rotation.x = -0.27;
        petalo2.rotation.z = -1.257;
        grupo.add(petalo2);


        // petalo 3
        const geometriaPetalo3 = new THREE.SphereGeometry(0.1, 16, 16);
        const petalo3 = new THREE.Mesh(geometriaPetalo3, blanco);
        petalo3.position.set(0.094, -0.129, 0.577);
        petalo3.scale.set(0.65, 1.1, 0.2);
        petalo3.rotation.order = 'ZYX';
        petalo3.rotation.x = -0.27;
        petalo3.rotation.z = -2.513;
        grupo.add(petalo3);


        // petalo 4
        const geometriaPetalo4 = new THREE.SphereGeometry(0.1, 16, 16);
        const petalo4 = new THREE.Mesh(geometriaPetalo4, blanco);
        petalo4.position.set(-0.094, -0.129, 0.577);
        petalo4.scale.set(0.65, 1.1, 0.2);
        petalo4.rotation.order = 'ZYX';
        petalo4.rotation.x = -0.27;
        petalo4.rotation.z = 2.513;
        grupo.add(petalo4);


        // petalo 5
        const geometriaPetalo5 = new THREE.SphereGeometry(0.1, 16, 16);
        const petalo5 = new THREE.Mesh(geometriaPetalo5, blanco);
        petalo5.position.set(-0.152, 0.049, 0.577);
        petalo5.scale.set(0.65, 1.1, 0.2);
        petalo5.rotation.order = 'ZYX';
        petalo5.rotation.x = -0.27;
        petalo5.rotation.z = 1.257;
        grupo.add(petalo5);


        // centro flor
        const geometriaFlor = new THREE.SphereGeometry(0.09, 16, 16);
        const flor = new THREE.Mesh(geometriaFlor, amarillo);
        flor.position.set(0, 0, 0.6);
        flor.scale.set(1, 1, 0.2);
        grupo.add(flor);


        // petalos rosas

        // petalo 1
        const geometriaRosa1 = new THREE.SphereGeometry(0.09, 16, 16);
        const rosa1 = new THREE.Mesh(geometriaRosa1, rosa);
        rosa1.position.set(-0.35, 0.12, 0.474);
        rosa1.scale.set(0.65, 1, 0.2);
        rosa1.rotation.y = -0.63;
        rosa1.rotation.x = -0.2;
        grupo.add(rosa1);


        // petalo 2
        const geometriaRosa2 = new THREE.SphereGeometry(0.09, 16, 16);
        const rosa2 = new THREE.Mesh(geometriaRosa2, rosa);
        rosa2.position.set(-0.35, -0.12, 0.474);
        rosa2.scale.set(0.65, 1, 0.2);
        rosa2.rotation.y = -0.63;
        rosa2.rotation.x = 0.2;
        grupo.add(rosa2);


        // petalo 3
        const geometriaRosa3 = new THREE.SphereGeometry(0.09, 16, 16);
        const rosa3 = new THREE.Mesh(geometriaRosa3, rosa);
        rosa3.position.set(0.35, 0.12, 0.474);
        rosa3.scale.set(0.65, 1, 0.2);
        rosa3.rotation.y = 0.63;
        rosa3.rotation.x = -0.2;
        grupo.add(rosa3);


        // petalo 4
        const geometriaRosa4 = new THREE.SphereGeometry(0.09, 16, 16);
        const rosa4 = new THREE.Mesh(geometriaRosa4, rosa);
        rosa4.position.set(0.35, -0.12, 0.474);
        rosa4.scale.set(0.65, 1, 0.2);
        rosa4.rotation.y = 0.63;
        rosa4.rotation.x = 0.2;
        grupo.add(rosa4);


        // adornos

        // adorno 1
        const geometriaAdorno1 = new THREE.SphereGeometry(0.1, 16, 16);
        const adorno1 = new THREE.Mesh(geometriaAdorno1, amarillo);
        adorno1.position.set(0, 0.85, 0.189);
        adorno1.scale.set(0.55, 1.25, 0.15);
        adorno1.rotation.x = -0.36;
        grupo.add(adorno1);


        // adorno 2
        const geometriaAdorno2 = new THREE.SphereGeometry(0.1, 16, 16);
        const adorno2 = new THREE.Mesh(geometriaAdorno2, amarillo);
        adorno2.position.set(0.808, 0.263, 0.189);
        adorno2.scale.set(0.55, 1.25, 0.15);
        adorno2.rotation.order = 'ZYX';
        adorno2.rotation.x = -0.36;
        adorno2.rotation.z = -1.257;
        grupo.add(adorno2);


        // adorno 3
        const geometriaAdorno3 = new THREE.SphereGeometry(0.1, 16, 16);
        const adorno3 = new THREE.Mesh(geometriaAdorno3, amarillo);
        adorno3.position.set(0.5, -0.688, 0.189);
        adorno3.scale.set(0.55, 1.25, 0.15);
        adorno3.rotation.order = 'ZYX';
        adorno3.rotation.x = -0.36;
        adorno3.rotation.z = -2.513;
        grupo.add(adorno3);


        // adorno 4
        const geometriaAdorno4 = new THREE.SphereGeometry(0.1, 16, 16);
        const adorno4 = new THREE.Mesh(geometriaAdorno4, amarillo);
        adorno4.position.set(-0.5, -0.688, 0.189);
        adorno4.scale.set(0.55, 1.25, 0.15);
        adorno4.rotation.order = 'ZYX';
        adorno4.rotation.x = -0.36;
        adorno4.rotation.z = 2.513;
        grupo.add(adorno4);


        // adorno 5
        const geometriaAdorno5 = new THREE.SphereGeometry(0.1, 16, 16);
        const adorno5 = new THREE.Mesh(geometriaAdorno5, amarillo);
        adorno5.position.set(-0.808, 0.263, 0.189);
        adorno5.scale.set(0.55, 1.25, 0.15);
        adorno5.rotation.order = 'ZYX';
        adorno5.rotation.x = -0.36;
        adorno5.rotation.z = 1.257;
        grupo.add(adorno5);


        // argollas

        // argolla 1
        const geometriaArgolla1 = new THREE.TorusGeometry(0.1, 0.025, 12, 24);
        const argolla1 = new THREE.Mesh(geometriaArgolla1, amarillo);
        argolla1.position.set(0, 1.43, 0);
        grupo.add(argolla1);


        // argolla 2
        const geometriaArgolla2 = new THREE.TorusGeometry(0.08, 0.022, 12, 24);
        const argolla2 = new THREE.Mesh(geometriaArgolla2, amarillo);
        argolla2.position.set(1.33, 0.42, 0);
        grupo.add(argolla2);


        // argolla 3
        const geometriaArgolla3 = new THREE.TorusGeometry(0.08, 0.022, 12, 24);
        const argolla3 = new THREE.Mesh(geometriaArgolla3, amarillo);
        argolla3.position.set(0.82, -1.13, 0);
        grupo.add(argolla3);


        // argolla 4
        const geometriaArgolla4 = new THREE.TorusGeometry(0.08, 0.022, 12, 24);
        const argolla4 = new THREE.Mesh(geometriaArgolla4, amarillo);
        argolla4.position.set(-0.82, -1.13, 0);
        grupo.add(argolla4);


        // argolla 5
        const geometriaArgolla5 = new THREE.TorusGeometry(0.08, 0.022, 12, 24);
        const argolla5 = new THREE.Mesh(geometriaArgolla5, amarillo);
        argolla5.position.set(-1.33, 0.42, 0);
        grupo.add(argolla5);


        // tiras

        // tira 1
        const geometriaTira1 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira1 = new THREE.Mesh(geometriaTira1, rosa);
        tira1.position.set(1.27, 0.17, 0);
        tira1.rotation.z = -0.25;
        grupo.add(tira1);


        // tira 2
        const geometriaTira2 = new THREE.BoxGeometry(0.065, 0.38, 0.025);
        const tira2 = new THREE.Mesh(geometriaTira2, rosa);
        tira2.position.set(1.33, 0.15, 0.025);
        grupo.add(tira2);


        // tira 3
        const geometriaTira3 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira3 = new THREE.Mesh(geometriaTira3, rosa);
        tira3.position.set(1.39, 0.17, 0);
        tira3.rotation.z = 0.25;
        grupo.add(tira3);


        // tira 4
        const geometriaTira4 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira4 = new THREE.Mesh(geometriaTira4, rosa);
        tira4.position.set(0.76, -1.38, 0);
        tira4.rotation.z = -0.25;
        grupo.add(tira4);


        // tira 5
        const geometriaTira5 = new THREE.BoxGeometry(0.065, 0.38, 0.025);
        const tira5 = new THREE.Mesh(geometriaTira5, rosa);
        tira5.position.set(0.82, -1.4, 0.025);
        grupo.add(tira5);


        // tira 6
        const geometriaTira6 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira6 = new THREE.Mesh(geometriaTira6, rosa);
        tira6.position.set(0.88, -1.38, 0);
        tira6.rotation.z = 0.25;
        grupo.add(tira6);


        // tira 7
        const geometriaTira7 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira7 = new THREE.Mesh(geometriaTira7, rosa);
        tira7.position.set(-0.88, -1.38, 0);
        tira7.rotation.z = -0.25;
        grupo.add(tira7);


        // tira 8
        const geometriaTira8 = new THREE.BoxGeometry(0.065, 0.38, 0.025);
        const tira8 = new THREE.Mesh(geometriaTira8, rosa);
        tira8.position.set(-0.82, -1.4, 0.025);
        grupo.add(tira8);


        // tira 9
        const geometriaTira9 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira9 = new THREE.Mesh(geometriaTira9, rosa);
        tira9.position.set(-0.76, -1.38, 0);
        tira9.rotation.z = 0.25;
        grupo.add(tira9);


        // tira 10
        const geometriaTira10 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira10 = new THREE.Mesh(geometriaTira10, rosa);
        tira10.position.set(-1.39, 0.17, 0);
        tira10.rotation.z = -0.25;
        grupo.add(tira10);


        // tira 11
        const geometriaTira11 = new THREE.BoxGeometry(0.065, 0.38, 0.025);
        const tira11 = new THREE.Mesh(geometriaTira11, rosa);
        tira11.position.set(-1.33, 0.15, 0.025);
        grupo.add(tira11);


        // tira 12
        const geometriaTira12 = new THREE.BoxGeometry(0.065, 0.35, 0.025);
        const tira12 = new THREE.Mesh(geometriaTira12, rosa);
        tira12.position.set(-1.27, 0.17, 0);
        tira12.rotation.z = 0.25;
        grupo.add(tira12);

    }
}