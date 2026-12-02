import * as THREE from 'three';
import {casa1} from 'casa1';
import {casa2} from 'casa2';
import {farol} from 'farol';
import {mono} from 'mono';
import {pino} from 'pino';
import {camino} from 'camino';
import {kiosco} from 'kiosco';
import {arbusto} from 'arbusto';
import {muneco} from 'muneco';
import {fondo} from 'fondo';
import {pinata} from 'pinata';
import {cuerda} from 'cuerda';
import {nochebuena} from 'nochebuena';
import {serie} from 'serie';
import {esfera} from 'esfera';
import {casa1Nacimiento} from 'casa1Nacimiento';
import {tapizado} from 'tapizado';
import {casa2Ponche} from 'casa2Ponche';
import {casa3Pinatas} from 'casa3Pinatas';
import {casa4Tamales} from 'casa4Tamales';
import {casa5Esferas} from 'casa5Esferas';
import {casa6Pinos} from 'casa6Pinos';


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x17263d);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);


// suelo

const geometriaSuelo = new THREE.PlaneGeometry(40, 40);

const materialSuelo = new THREE.MeshBasicMaterial({
    color: 0xdce6ed
});

const suelo = new THREE.Mesh(
    geometriaSuelo, materialSuelo
);

suelo.rotation.x = -1.570796;
scene.add(suelo);


// casa 1

const casaPrincipal = new casa1();
casaPrincipal.casa1.position.set(0, 0, -14);
casaPrincipal.casa1.rotation.y = 0;
scene.add(casaPrincipal.casa1);

// tapizado casa 1

const tapizado1 = new tapizado(1);
casaPrincipal.casa1.add(tapizado1.tapizado);

// nacimiento

const nacimiento1 = new casa1Nacimiento();
nacimiento1.casa1Nacimiento.position.set(0, 0.26, -0.95);
nacimiento1.casa1Nacimiento.scale.set(0.8, 0.8, 0.8);
nacimiento1.casa1Nacimiento.rotation.y = 0;
casaPrincipal.casa1.add(nacimiento1.casa1Nacimiento);

// casa 2

const casaPequena = new casa2();
casaPequena.casa2.position.set(12.12, 0, -7);
casaPequena.casa2.rotation.y = -1.05;
scene.add(casaPequena.casa2);

// tapizado casa 2

const tapizado2 = new tapizado(2);
casaPequena.casa2.add(tapizado2.tapizado);

// ponche

const ponche2 = new casa2Ponche();
ponche2.casa2Ponche.position.set(0, 0.26, -0.68);
ponche2.casa2Ponche.scale.set(0.85, 0.85, 0.85);
ponche2.casa2Ponche.rotation.y = 0;
casaPequena.casa2.add(ponche2.casa2Ponche);

// casa 3

const casa3 = new casa1();
casa3.casa1.position.set(12.12, 0, 7);
casa3.casa1.rotation.y = -2.09;
scene.add(casa3.casa1);

// tapizado casa 3

const tapizado3 = new tapizado(3);
casa3.casa1.add(tapizado3.tapizado);

// taller de piñatas

const taller3 = new casa3Pinatas();
taller3.casa3Pinatas.position.set(0, 0.26, -0.85);
taller3.casa3Pinatas.scale.set(0.94, 0.94, 0.94);
taller3.casa3Pinatas.rotation.y = 0;
casa3.casa1.add(taller3.casa3Pinatas);

// casa 4

const casa4 = new casa2();
casa4.casa2.position.set(0, 0, 14);
casa4.casa2.rotation.y = 3.14;
scene.add(casa4.casa2);

// tapizado casa 4

const tapizado4 = new tapizado(4);
casa4.casa2.add(tapizado4.tapizado);

// cocina de tamales
const tamales4 = new casa4Tamales();
tamales4.casa4Tamales.position.set(0, 0.26, -0.68);
tamales4.casa4Tamales.scale.set(0.85, 0.85, 0.85);
tamales4.casa4Tamales.rotation.y = 0;
casa4.casa2.add(tamales4.casa4Tamales);

// casa 5

const casa5 = new casa1();
casa5.casa1.position.set(-12.12, 0, 7);
casa5.casa1.rotation.y = 2.09;
scene.add(casa5.casa1);

// tapizado casa 5

const tapizado5 = new tapizado(5);
casa5.casa1.add(tapizado5.tapizado);

// taller de esferas
const taller5 = new casa5Esferas();
taller5.casa5Esferas.position.set(0, 0.26, 0);
taller5.casa5Esferas.scale.set(0.94, 0.94, 0.94);
taller5.casa5Esferas.rotation.y = 0;
casa5.casa1.add(taller5.casa5Esferas);

// casa 6

const casa6 = new casa2();
casa6.casa2.position.set(-12.12, 0, -7);
casa6.casa2.rotation.y = 1.05;
scene.add(casa6.casa2);

// tapizado casa 6

const tapizado6 = new tapizado(6);
casa6.casa2.add(tapizado6.tapizado);

// pinos navideños
const pinos6 = new casa6Pinos();
pinos6.casa6Pinos.position.set(0, 0.26, 0);
pinos6.casa6Pinos.scale.set(0.94, 0.94, 0.94);
pinos6.casa6Pinos.rotation.y = 0;
casa6.casa2.add(pinos6.casa6Pinos);

// kiosco

const kiosco1 = new kiosco();
kiosco1.kiosco.position.set(0, 0, 0);
kiosco1.kiosco.scale.set(1.8, 1.8, 1.8);
kiosco1.kiosco.rotation.y = 3.14;
scene.add(kiosco1.kiosco);


// farol 1

const farol1 = new farol();
farol1.farol.position.set(-2.5, 0, -9);
farol1.farol.rotation.y = 0;
scene.add(farol1.farol);


// farol 2

const farol2 = new farol();
farol2.farol.position.set(2.5, 0, -9);
farol2.farol.rotation.y = 0;
scene.add(farol2.farol);


// farol 3

const farol3 = new farol();
farol3.farol.position.set(6.54, 0, -6.67);
farol3.farol.rotation.y = -1.05;
scene.add(farol3.farol);


// farol 4

const farol4 = new farol();
farol4.farol.position.set(9.04, 0, -2.33);
farol4.farol.rotation.y = -1.05;
scene.add(farol4.farol);


// farol 5

const farol5 = new farol();
farol5.farol.position.set(9.04, 0, 2.33);
farol5.farol.rotation.y = -2.09;
scene.add(farol5.farol);


// farol 6

const farol6 = new farol();
farol6.farol.position.set(6.54, 0, 6.67);
farol6.farol.rotation.y = -2.09;
scene.add(farol6.farol);


// farol 7

const farol7 = new farol();
farol7.farol.position.set(2.5, 0, 9);
farol7.farol.rotation.y = 3.14;
scene.add(farol7.farol);


// farol 8

const farol8 = new farol();
farol8.farol.position.set(-2.5, 0, 9);
farol8.farol.rotation.y = 3.14;
scene.add(farol8.farol);


// farol 9

const farol9 = new farol();
farol9.farol.position.set(-6.54, 0, 6.67);
farol9.farol.rotation.y = 2.09;
scene.add(farol9.farol);


// farol 10

const farol10 = new farol();
farol10.farol.position.set(-9.04, 0, 2.33);
farol10.farol.rotation.y = 2.09;
scene.add(farol10.farol);


// farol 11

const farol11 = new farol();
farol11.farol.position.set(-9.04, 0, -2.33);
farol11.farol.rotation.y = 1.05;
scene.add(farol11.farol);


// farol 12

const farol12 = new farol();
farol12.farol.position.set(-6.54, 0, -6.67);
farol12.farol.rotation.y = 1.05;
scene.add(farol12.farol);


// moño 1

const mono1 = new mono();
mono1.mono.position.set(-2.5, 1.95, -8.93);
mono1.mono.rotation.y = 0;
mono1.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono1.mono);


// moño 2

const mono2 = new mono();
mono2.mono.position.set(2.5, 1.95, -8.93);
mono2.mono.rotation.y = 0;
mono2.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono2.mono);


// moño 3

const mono3 = new mono();
mono3.mono.position.set(6.48, 1.95, -6.635);
mono3.mono.rotation.y = -1.05;
mono3.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono3.mono);


// moño 4

const mono4 = new mono();
mono4.mono.position.set(8.98, 1.95, -2.295);
mono4.mono.rotation.y = -1.05;
mono4.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono4.mono);


// moño 5

const mono5 = new mono();
mono5.mono.position.set(8.98, 1.95, 2.295);
mono5.mono.rotation.y = -2.09;
mono5.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono5.mono);


// moño 6

const mono6 = new mono();
mono6.mono.position.set(6.48, 1.95, 6.635);
mono6.mono.rotation.y = -2.09;
mono6.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono6.mono);


// moño 7

const mono7 = new mono();
mono7.mono.position.set(2.5, 1.95, 8.93);
mono7.mono.rotation.y = 3.14;
mono7.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono7.mono);


// moño 8

const mono8 = new mono();
mono8.mono.position.set(-2.5, 1.95, 8.93);
mono8.mono.rotation.y = 3.14;
mono8.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono8.mono);


// moño 9

const mono9 = new mono();
mono9.mono.position.set(-6.48, 1.95, 6.635);
mono9.mono.rotation.y = 2.09;
mono9.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono9.mono);


// moño 10

const mono10 = new mono();
mono10.mono.position.set(-8.98, 1.95, 2.295);
mono10.mono.rotation.y = 2.09;
mono10.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono10.mono);


// moño 11

const mono11 = new mono();
mono11.mono.position.set(-8.98, 1.95, -2.295);
mono11.mono.rotation.y = 1.05;
mono11.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono11.mono);


// moño 12

const mono12 = new mono();
mono12.mono.position.set(-6.48, 1.95, -6.635);
mono12.mono.rotation.y = 1.05;
mono12.mono.scale.set(0.7, 0.7, 0.7);
scene.add(mono12.mono);


// pino 1

const pino1 = new pino();
pino1.pino.position.set(-18, 0, -18);
pino1.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino1.pino);


// pino 2

const pino2 = new pino();
pino2.pino.position.set(-14, 0, -18);
pino2.pino.scale.set(0.8, 0.8, 0.8);
scene.add(pino2.pino);


// pino 3

const pino3 = new pino();
pino3.pino.position.set(-10, 0, -18);
pino3.pino.scale.set(1.1, 1.1, 1.1);
scene.add(pino3.pino);


// pino 4

const pino4 = new pino();
pino4.pino.position.set(-6, 0, -18);
pino4.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino4.pino);


// pino 5

const pino5 = new pino();
pino5.pino.position.set(-2, 0, -18);
pino5.pino.scale.set(1.25, 1.25, 1.25);
scene.add(pino5.pino);


// pino 6

const pino6 = new pino();
pino6.pino.position.set(2, 0, -18);
pino6.pino.scale.set(0.85, 0.85, 0.85);
scene.add(pino6.pino);


// pino 7

const pino7 = new pino();
pino7.pino.position.set(6, 0, -18);
pino7.pino.scale.set(1.1, 1.1, 1.1);
scene.add(pino7.pino);


// pino 8

const pino8 = new pino();
pino8.pino.position.set(10, 0, -18);
pino8.pino.scale.set(0.75, 0.75, 0.75);
scene.add(pino8.pino);


// pino 9

const pino9 = new pino();
pino9.pino.position.set(14, 0, -18);
pino9.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino9.pino);


// pino 10

const pino10 = new pino();
pino10.pino.position.set(18, 0, -18);
pino10.pino.scale.set(1, 1, 1);
scene.add(pino10.pino);


// pino 11

const pino11 = new pino();
pino11.pino.position.set(-18, 0, -14);
pino11.pino.scale.set(0.85, 0.85, 0.85);
scene.add(pino11.pino);


// pino 12

const pino12 = new pino();
pino12.pino.position.set(-18, 0, -10);
pino12.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino12.pino);


// pino 13

const pino13 = new pino();
pino13.pino.position.set(-18, 0, -6);
pino13.pino.scale.set(0.75, 0.75, 0.75);
scene.add(pino13.pino);


// pino 14

const pino14 = new pino();
pino14.pino.position.set(-18, 0, -2);
pino14.pino.scale.set(1.15, 1.15, 1.15);
scene.add(pino14.pino);


// pino 15

const pino15 = new pino();
pino15.pino.position.set(-18, 0, 2);
pino15.pino.scale.set(0.8, 0.8, 0.8);
scene.add(pino15.pino);


// pino 16

const pino16 = new pino();
pino16.pino.position.set(-18, 0, 6);
pino16.pino.scale.set(1, 1, 1);
scene.add(pino16.pino);


// pino 17

const pino17 = new pino();
pino17.pino.position.set(-18, 0, 10);
pino17.pino.scale.set(0.85, 0.85, 0.85);
scene.add(pino17.pino);


// pino 18

const pino18 = new pino();
pino18.pino.position.set(-18, 0, 14);
pino18.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino18.pino);


// pino 19

const pino19 = new pino();
pino19.pino.position.set(18, 0, -14);
pino19.pino.scale.set(1.1, 1.1, 1.1);
scene.add(pino19.pino);


// pino 20

const pino20 = new pino();
pino20.pino.position.set(18, 0, -10);
pino20.pino.scale.set(0.8, 0.8, 0.8);
scene.add(pino20.pino);


// pino 21

const pino21 = new pino();
pino21.pino.position.set(18, 0, -6);
pino21.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino21.pino);


// pino 22

const pino22 = new pino();
pino22.pino.position.set(18, 0, -2);
pino22.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino22.pino);


// pino 23

const pino23 = new pino();
pino23.pino.position.set(18, 0, 2);
pino23.pino.scale.set(1.15, 1.15, 1.15);
scene.add(pino23.pino);


// pino 24

const pino24 = new pino();
pino24.pino.position.set(18, 0, 6);
pino24.pino.scale.set(0.75, 0.75, 0.75);
scene.add(pino24.pino);


// pino 25

const pino25 = new pino();
pino25.pino.position.set(18, 0, 10);
pino25.pino.scale.set(1.1, 1.1, 1.1);
scene.add(pino25.pino);


// pino 26

const pino26 = new pino();
pino26.pino.position.set(18, 0, 14);
pino26.pino.scale.set(0.85, 0.85, 0.85);
scene.add(pino26.pino);


// pino 27

const pino27 = new pino();
pino27.pino.position.set(-18, 0, 18);
pino27.pino.scale.set(1.1, 1.1, 1.1);
scene.add(pino27.pino);


// pino 28

const pino28 = new pino();
pino28.pino.position.set(-14, 0, 18);
pino28.pino.scale.set(0.8, 0.8, 0.8);
scene.add(pino28.pino);


// pino 29

const pino29 = new pino();
pino29.pino.position.set(-10, 0, 18);
pino29.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino29.pino);


// pino 30

const pino30 = new pino();
pino30.pino.position.set(-6, 0, 18);
pino30.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino30.pino);


// pino 31

const pino31 = new pino();
pino31.pino.position.set(-2, 0, 18);
pino31.pino.scale.set(1, 1, 1);
scene.add(pino31.pino);


// pino 32

const pino32 = new pino();
pino32.pino.position.set(2, 0, 18);
pino32.pino.scale.set(0.85, 0.85, 0.85);
scene.add(pino32.pino);


// pino 33

const pino33 = new pino();
pino33.pino.position.set(6, 0, 18);
pino33.pino.scale.set(1.15, 1.15, 1.15);
scene.add(pino33.pino);


// pino 34

const pino34 = new pino();
pino34.pino.position.set(10, 0, 18);
pino34.pino.scale.set(0.8, 0.8, 0.8);
scene.add(pino34.pino);


// pino 35

const pino35 = new pino();
pino35.pino.position.set(14, 0, 18);
pino35.pino.scale.set(1.2, 1.2, 1.2);
scene.add(pino35.pino);


// pino 36

const pino36 = new pino();
pino36.pino.position.set(18, 0, 18);
pino36.pino.scale.set(1, 1, 1);
scene.add(pino36.pino);


// pino 37

const pino37 = new pino();
pino37.pino.position.set(-7, 0, -12);
pino37.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino37.pino);


// pino 38

const pino38 = new pino();
pino38.pino.position.set(-9, 0, -14);
pino38.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino38.pino);


// pino 39

const pino39 = new pino();
pino39.pino.position.set(7, 0, -12);
pino39.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino39.pino);


// pino 40

const pino40 = new pino();
pino40.pino.position.set(9, 0, -14);
pino40.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino40.pino);


// pino 41

const pino41 = new pino();
pino41.pino.position.set(14, 0, 0);
pino41.pino.scale.set(1, 1, 1);
scene.add(pino41.pino);


// pino 42

const pino42 = new pino();
pino42.pino.position.set(16, 0, 1.5);
pino42.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino42.pino);


// pino 43

const pino43 = new pino();
pino43.pino.position.set(7, 0, 12);
pino43.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino43.pino);


// pino 44

const pino44 = new pino();
pino44.pino.position.set(9, 0, 14);
pino44.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino44.pino);


// pino 45

const pino45 = new pino();
pino45.pino.position.set(-7, 0, 12);
pino45.pino.scale.set(0.9, 0.9, 0.9);
scene.add(pino45.pino);


// pino 46

const pino46 = new pino();
pino46.pino.position.set(-9, 0, 14);
pino46.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino46.pino);


// pino 47

const pino47 = new pino();
pino47.pino.position.set(-14, 0, 0);
pino47.pino.scale.set(1, 1, 1);
scene.add(pino47.pino);


// pino 48

const pino48 = new pino();
pino48.pino.position.set(-16, 0, -1.5);
pino48.pino.scale.set(0.65, 0.65, 0.65);
scene.add(pino48.pino);


// camino

const camino1 = new camino();
camino1.camino.position.set(0, 0, 0);
scene.add(camino1.camino);


// arbusto

const arbusto1 = new arbusto();
arbusto1.arbusto.position.set(0, 0, 0);
scene.add(arbusto1.arbusto);


// muñeco 1

const muneco1 = new muneco();
muneco1.muneco.position.set(2.5, 0, -12);
muneco1.muneco.rotation.y = 0;
muneco1.muneco.scale.set(0.55, 0.55, 0.55);
scene.add(muneco1.muneco);


// muñeco 2

const muneco2 = new muneco();
muneco2.muneco.position.set(11.70, 0, -4.28);
muneco2.muneco.rotation.y = -1.05;
muneco2.muneco.scale.set(0.45, 0.45, 0.45);
scene.add(muneco2.muneco);


// muñeco 3

const muneco3 = new muneco();
muneco3.muneco.position.set(9.14, 0, 8.17);
muneco3.muneco.rotation.y = -2.09;
muneco3.muneco.scale.set(0.55, 0.55, 0.55);
scene.add(muneco3.muneco);


// muñeco 4

const muneco4 = new muneco();
muneco4.muneco.position.set(-2.1, 0, 12.5);
muneco4.muneco.rotation.y = 3.14;
muneco4.muneco.scale.set(0.45, 0.45, 0.45);
scene.add(muneco4.muneco);


// muñeco 5

const muneco5 = new muneco();
muneco5.muneco.position.set(-11.64, 0, 3.83);
muneco5.muneco.rotation.y = 2.09;
muneco5.muneco.scale.set(0.55, 0.55, 0.55);
scene.add(muneco5.muneco);


// muñeco 6

const muneco6 = new muneco();
muneco6.muneco.position.set(-9.77, 0, -8.07);
muneco6.muneco.rotation.y = 1.05;
muneco6.muneco.scale.set(0.45, 0.45, 0.45);
scene.add(muneco6.muneco);


// piñata 1

const pinata1 = new pinata(
    0x843b98, 0xe52d36, 0x2354b5,
    0x19b5d4, 0x80d43c, 0xf34285
);

pinata1.pinata.position.set(0, 5.5, -8);
pinata1.pinata.rotation.y = 0;
pinata1.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata1.pinata);


// piñata 2

const pinata2 = new pinata(
    0xc51d34, 0xffcf24, 0xec772d,
    0xff7b8e, 0x80d43c, 0xffcf24
);

pinata2.pinata.position.set(6.9282, 5.5, -4);
pinata2.pinata.rotation.y = -1.05;
pinata2.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata2.pinata);


// piñata 3

const pinata3 = new pinata(
    0x2354b5, 0xffcf24, 0x19b5d4,
    0x843b98, 0x80d43c, 0x19b5d4
);

pinata3.pinata.position.set(6.9282, 5.5, 4);
pinata3.pinata.rotation.y = -2.09;
pinata3.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata3.pinata);


// piñata 4

const pinata4 = new pinata(
    0xe6ad25, 0xe52d36, 0xec772d,
    0xfff5e9, 0xc51d34, 0xe52d36
);

pinata4.pinata.position.set(0, 5.5, 8);
pinata4.pinata.rotation.y = 3.14;
pinata4.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata4.pinata);


// piñata 5

const pinata5 = new pinata(
    0xf34285, 0x843b98, 0xe52d36,
    0x19b5d4, 0xffcf24, 0x843b98
);

pinata5.pinata.position.set(-6.9282, 5.5, 4);
pinata5.pinata.rotation.y = 2.09;
pinata5.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata5.pinata);


// piñata 6

const pinata6 = new pinata(
    0x269c61, 0xffcf24, 0x2354b5,
    0xe52d36, 0x19b5d4, 0xffcf24
);

pinata6.pinata.position.set(-6.9282, 5.5, -4);
pinata6.pinata.rotation.y = 1.05;
pinata6.pinata.scale.set(0.7, 0.7, 0.7);
scene.add(pinata6.pinata);


// nochebuena 1

const nochebuena1 = new nochebuena();
nochebuena1.nochebuena.position.set(0, 5.85, -12);
nochebuena1.nochebuena.rotation.y = 0;
nochebuena1.nochebuena.scale.set(0.6, 0.6, 0.6);
scene.add(nochebuena1.nochebuena);


// nochebuena 2

const nochebuena2 = new nochebuena();
nochebuena2.nochebuena.position.set(10.69, 4.4, -6.175);
nochebuena2.nochebuena.rotation.y = -1.05;
nochebuena2.nochebuena.scale.set(0.5, 0.5, 0.5);
scene.add(nochebuena2.nochebuena);


// nochebuena 3

const nochebuena3 = new nochebuena();
nochebuena3.nochebuena.position.set(10.39, 5.85, 6);
nochebuena3.nochebuena.rotation.y = -2.09;
nochebuena3.nochebuena.scale.set(0.6, 0.6, 0.6);
scene.add(nochebuena3.nochebuena);


// nochebuena 4

const nochebuena4 = new nochebuena();
nochebuena4.nochebuena.position.set(0, 4.4, 12.35);
nochebuena4.nochebuena.rotation.y = 3.14;
nochebuena4.nochebuena.scale.set(0.5, 0.5, 0.5);
scene.add(nochebuena4.nochebuena);


// nochebuena 5

const nochebuena5 = new nochebuena();
nochebuena5.nochebuena.position.set(-10.39, 5.85, 6);
nochebuena5.nochebuena.rotation.y = 2.09;
nochebuena5.nochebuena.scale.set(0.6, 0.6, 0.6);
scene.add(nochebuena5.nochebuena);


// nochebuena 6

const nochebuena6 = new nochebuena();
nochebuena6.nochebuena.position.set(-10.69, 4.4, -6.175);
nochebuena6.nochebuena.rotation.y = 1.05;
nochebuena6.nochebuena.scale.set(0.5, 0.5, 0.5);
scene.add(nochebuena6.nochebuena);


// cuerdas

const cuerda1 = new cuerda();
cuerda1.cuerda.position.set(0, 0, 0);
scene.add(cuerda1.cuerda);


// fondo

const fondo1 = new fondo();
fondo1.fondo.position.set(0, 0, 0);
fondo1.fondo.scale.set(1.17647, 2, 2.10526);
scene.add(fondo1.fondo);


// musica

const musica = new Audio('./audio/navidad.mp3');
musica.loop = true;
musica.volume = 0.4;


// iconos

const sonidoActivo = `
<svg width="30" height="30" viewBox="0 0 24 24"
fill="none" stroke="white" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round">

    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15 9 Q18 12 15 15"/>
    <path d="M18 5 Q25 12 18 19"/>

</svg>
`;

const sonidoSilenciado = `
<svg width="30" height="30" viewBox="0 0 24 24"
fill="none" stroke="white" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round">

    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="16" y1="9" x2="22" y2="15"/>
    <line x1="22" y1="9" x2="16" y2="15"/>

</svg>
`;


// boton de sonido

const sonido = document.createElement('button');

sonido.innerHTML = sonidoSilenciado;
sonido.title = 'Activar sonido';

sonido.style.position = 'fixed';
sonido.style.bottom = '20px';
sonido.style.right = '20px';
sonido.style.background = 'none';
sonido.style.border = 'none';
sonido.style.width = '45px';
sonido.style.height = '45px';
sonido.style.cursor = 'pointer';
sonido.style.zIndex = '100';

document.body.appendChild(sonido);


// iniciar musica

function iniciarMusica() {

    musica.play().then(function() {

        sonido.innerHTML = sonidoActivo;
        sonido.title = 'Silenciar sonido';

        document.removeEventListener(
            'click', iniciarMusica
        );

    }).catch(function(error) {

        console.log(error);

    });

}

document.addEventListener('click', iniciarMusica);


// activar y silenciar

sonido.addEventListener('click', function(evento) {

    evento.stopPropagation();

    if (musica.paused) {

        musica.muted = false;
        iniciarMusica();

    } else {

        musica.muted = !musica.muted;

        if (musica.muted) {

            sonido.innerHTML = sonidoSilenciado;
            sonido.title = 'Activar sonido';

        } else {

            sonido.innerHTML = sonidoActivo;
            sonido.title = 'Silenciar sonido';

        }

    }

});


// casas

const casas = [
    casaPrincipal,
    casaPequena,
    casa3,
    casa4,
    casa5,
    casa6
];


// hotspots

// hotspots

const hotspotsData = [

    {
        nombre: 'Kiosco',
        pos: [0, 1.26, 0],
        camPos: [0, 2.9, 0],
        lookAt: [0, 2.2, -8.5],
        casa: -1
    },

    {
        nombre: 'Entrada casa 1',
        pos: [0, 0, -8.5],
        camPos: [0, 1.25, -8.5],
        lookAt: [0, 1.25, -14],
        casa: 0
    },

    {
        nombre: 'Interior casa 1',
        pos: [0, 0.26, -12.95],
        camPos: [0, 1.25, -12.95],
        lookAt: [0, 1.25, -14.8],
        casa: 0,
        interior: true
    },

    {
        nombre: 'Entrada casa 2',
        pos: [7.35, 0, -4.26],
        camPos: [7.35, 1.25, -4.26],
        lookAt: [12.12, 1.25, -7],
        casa: 1
    },

    {
        nombre: 'Interior casa 2',
        pos: [11.34, 0.26, -6.55],
        camPos: [11.34, 1.25, -6.55],
        lookAt: [13.15, 1.25, -7.6],
        casa: 1,
        interior: true
    },

    {
        nombre: 'Entrada casa 3',
        pos: [7.35, 0, 4.27],
        camPos: [7.35, 1.25, 4.27],
        lookAt: [12.12, 1.25, 7],
        casa: 2
    },

    {
        nombre: 'Interior casa 3',
        pos: [11.21, 0.26, 6.48],
        camPos: [11.21, 1.25, 6.48],
        lookAt: [13.42, 1.25, 7.75],
        casa: 2,
        interior: true
    },

    {
        nombre: 'Entrada casa 4',
        pos: [0, 0, 8.5],
        camPos: [0, 1.25, 8.5],
        lookAt: [0, 1.25, 14],
        casa: 3
    },

    {
        nombre: 'Interior casa 4',
        pos: [0, 0.26, 13.1],
        camPos: [0, 1.25, 13.1],
        lookAt: [0, 1.25, 15.2],
        casa: 3,
        interior: true
    },

    {
        nombre: 'Entrada casa 5',
        pos: [-7.35, 0, 4.27],
        camPos: [-7.35, 1.25, 4.27],
        lookAt: [-12.12, 1.25, 7],
        casa: 4
    },

    {
        nombre: 'Interior casa 5',
        pos: [-11.21, 0.26, 6.48],
        camPos: [-11.21, 1.25, 6.48],
        lookAt: [-13.42, 1.25, 7.75],
        casa: 4,
        interior: true
    },

    {
        nombre: 'Entrada casa 6',
        pos: [-7.35, 0, -4.26],
        camPos: [-7.35, 1.25, -4.26],
        lookAt: [-12.12, 1.25, -7],
        casa: 5
    },

    {
        nombre: 'Interior casa 6',
        pos: [-11.34, 0.26, -6.55],
        camPos: [-11.34, 1.25, -6.55],
        lookAt: [-13.15, 1.25, -7.6],
        casa: 5,
        interior: true
    }

];


// conexiones

const conexiones = [

    [1],
    [0, 2, 3, 11],
    [1],
    [1, 4, 5],
    [3],
    [3, 6, 7],
    [5],
    [5, 8, 9],
    [7],
    [7, 10, 11],
    [9],
    [9, 12, 1],
    [11]

];


// textura del resplandor

const lienzoLuz = document.createElement('canvas');

lienzoLuz.width = 128;
lienzoLuz.height = 128;

const dibujoLuz = lienzoLuz.getContext('2d');

const degradado = dibujoLuz.createRadialGradient(
    64, 64, 0,
    64, 64, 64
);

degradado.addColorStop(0, 'rgba(255, 240, 180, 0.9)');
degradado.addColorStop(0.3, 'rgba(255, 210, 90, 0.5)');
degradado.addColorStop(0.65, 'rgba(255, 180, 40, 0.15)');
degradado.addColorStop(1, 'rgba(255, 180, 40, 0)');

dibujoLuz.fillStyle = degradado;
dibujoLuz.fillRect(0, 0, 128, 128);

const texturaLuz = new THREE.CanvasTexture(lienzoLuz);


// materiales de hotspots

const materialAnillo = new THREE.MeshBasicMaterial({
    color: 0xffdf82,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
});

const materialAnillo2 = new THREE.MeshBasicMaterial({
    color: 0xffc44d,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
});

const materialSueloLuz = new THREE.MeshBasicMaterial({
    map: texturaLuz,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending
});

const materialParticula = new THREE.MeshBasicMaterial({
    color: 0xffe8a0,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
});

const materialZona = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false
});


// geometrias de hotspots

const geometriaAnillo = new THREE.TorusGeometry(
    0.48, 0.018, 8, 48
);

const geometriaAnillo2 = new THREE.TorusGeometry(
    0.65, 0.012, 8, 48
);

const geometriaSueloLuz = new THREE.PlaneGeometry(
    2.2, 2.2
);

const geometriaParticula = new THREE.OctahedronGeometry(
    0.025, 0
);

const geometriaZona = new THREE.SphereGeometry(
    0.55, 12, 12
);


// esfera

const esferaOriginal = new esfera();

const hotspots = [];

for (let i = 0; i < hotspotsData.length; i++) {

    const grupo = new THREE.Group();

    grupo.position.set(...hotspotsData[i].pos);

    grupo.userData.indice = i;


    // adorno

    const adorno = esferaOriginal.esfera.clone();

    adorno.position.set(0, 1.35, 0);

    grupo.add(adorno);


    // resplandor

    const materialResplandor = new THREE.SpriteMaterial({
        map: texturaLuz,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const resplandor = new THREE.Sprite(
        materialResplandor
    );

    resplandor.position.set(0, 1.35, 0);
    resplandor.scale.set(1.6, 1.6, 1);

    grupo.add(resplandor);


    // anillo 1

    const anillo = new THREE.Mesh(
        geometriaAnillo, materialAnillo.clone()
    );

    anillo.position.set(0, 0.1, 0);
    anillo.rotation.x = -1.57;

    grupo.add(anillo);


    // anillo 2

    const anillo2 = new THREE.Mesh(
        geometriaAnillo2, materialAnillo2.clone()
    );

    anillo2.position.set(0, 0.11, 0);
    anillo2.rotation.x = -1.57;

    grupo.add(anillo2);


    // luz del suelo

    const luzSuelo = new THREE.Mesh(
        geometriaSueloLuz, materialSueloLuz
    );

    luzSuelo.position.set(0, 0.09, 0);
    luzSuelo.rotation.x = -1.57;

    grupo.add(luzSuelo);


    // particulas

    const particulas = [];

    for (let j = 0; j < 16; j++) {

        const particula = new THREE.Mesh(
            geometriaParticula, materialParticula
        );

        particula.position.set(
            Math.cos(j * 2.4) * 0.55,
            0.2 + j * 0.1,
            Math.sin(j * 2.4) * 0.55
        );

        grupo.add(particula);

        particulas.push(particula);

    }


    // zona

    const zona = new THREE.Mesh(
        geometriaZona, materialZona
    );

    zona.position.set(0, 1.35, 0);

    zona.userData.indice = i;

    grupo.add(zona);


    // tamaño interior

    if (hotspotsData[i].interior) {

        grupo.scale.set(0.65, 0.65, 0.65);

    }

    grupo.visible = false;

    scene.add(grupo);

    hotspots.push({

        grupo: grupo,
        adorno: adorno,
        resplandor: resplandor,
        anillo: anillo,
        anillo2: anillo2,
        particulas: particulas,
        zona: zona

    });

}


// camara

camera.rotation.order = 'YXZ';

camera.position.set(
    ...hotspotsData[0].camPos
);

camera.lookAt(
    ...hotspotsData[0].lookAt
);

let giroHorizontal = camera.rotation.y;
let giroVertical = camera.rotation.x;


// controles

let arrastrando = false;
let seMovio = false;

let mouseX = 0;
let mouseY = 0;

let inicioMouseX = 0;
let inicioMouseY = 0;

let punteroActivo = null;

renderer.domElement.style.touchAction = 'none';
renderer.domElement.style.cursor = 'grab';


// recorrido

let puntoActual = 0;
let movimiento = false;
let inicioMovimiento = 0;
let duracion = 1800;

let puntoSeleccionado = -1;

let casaAbierta = -1;
let casaSaliendo = -1;

let posiciones = [];
let distancias = [];
let distanciaTotal = 0;

const rotacionInicial = new THREE.Quaternion();
const rotacionFinal = new THREE.Quaternion();

const camaraAuxiliar = new THREE.PerspectiveCamera();

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();


// mostrar hotspots

function mostrarHotspots() {

    for (let i = 0; i < hotspots.length; i++) {

        hotspots[i].grupo.visible =

            !movimiento &&
            conexiones[puntoActual].includes(i);

    }

}

mostrarHotspots();


// seleccionar hotspot

function seleccionarHotspot(evento) {

    const rectangulo = renderer.domElement.getBoundingClientRect();

    mouse.x = (
        (evento.clientX - rectangulo.left) /
        rectangulo.width
    ) * 2 - 1;

    mouse.y = -(
        (evento.clientY - rectangulo.top) /
        rectangulo.height
    ) * 2 + 1;

    camera.updateMatrixWorld();

    raycaster.setFromCamera(mouse, camera);

    const zonas = [];

    for (let i = 0; i < hotspots.length; i++) {

        if (hotspots[i].grupo.visible) {

            zonas.push(hotspots[i].zona);

        }

    }

    const intersecciones = raycaster.intersectObjects(
        zonas, false
    );

    if (intersecciones.length > 0) {

        return intersecciones[0].object.userData.indice;

    }

    return -1;

}


// movimiento de camara

function irPunto(numero) {

    if (movimiento) return;

    if (numero === puntoActual) return;

    if (!conexiones[puntoActual].includes(numero)) return;

    const origen = hotspotsData[puntoActual];
    const destino = hotspotsData[numero];

    posiciones = [camera.position.clone()];

    casaSaliendo = -1;


    // puertas

    if (origen.interior) {

        casaSaliendo = origen.casa;

    }

    casaAbierta = destino.casa;


    // camino entre casas

    if (
        origen.casa >= 0 &&
        destino.casa >= 0 &&
        origen.casa !== destino.casa
    ) {

        const caminoInicio = new THREE.Vector3(
            origen.camPos[0],
            0,
            origen.camPos[2]
        );

        caminoInicio.normalize();
        caminoInicio.multiplyScalar(7.5);
        caminoInicio.y = 1.25;

        posiciones.push(caminoInicio);


        const centro = new THREE.Vector3(
            origen.camPos[0] + destino.camPos[0],
            0,
            origen.camPos[2] + destino.camPos[2]
        );

        centro.normalize();
        centro.multiplyScalar(7.5);
        centro.y = 1.25;

        posiciones.push(centro);


        const caminoFinal = new THREE.Vector3(
            destino.camPos[0],
            0,
            destino.camPos[2]
        );

        caminoFinal.normalize();
        caminoFinal.multiplyScalar(7.5);
        caminoFinal.y = 1.25;

        posiciones.push(caminoFinal);

    }


    // salida del kiosco

    if (puntoActual === 0 && numero === 1) {

        posiciones.push(
            new THREE.Vector3(0, 2.9, -3.3)
        );

        posiciones.push(
            new THREE.Vector3(0, 1.7, -6.5)
        );

    }


    // entrada al kiosco

    if (puntoActual === 1 && numero === 0) {

        posiciones.push(
            new THREE.Vector3(0, 1.7, -6.5)
        );

        posiciones.push(
            new THREE.Vector3(0, 2.9, -3.3)
        );

    }


    // destino

    posiciones.push(
        new THREE.Vector3(...destino.camPos)
    );

    distancias = [];

    distanciaTotal = 0;

    for (let i = 0; i < posiciones.length - 1; i++) {

        const distancia = posiciones[i].distanceTo(
            posiciones[i + 1]
        );

        distancias.push(distancia);

        distanciaTotal += distancia;

    }

    rotacionInicial.copy(camera.quaternion);

    camaraAuxiliar.position.set(
        ...destino.camPos
    );

    camaraAuxiliar.lookAt(
        ...destino.lookAt
    );

    rotacionFinal.copy(camaraAuxiliar.quaternion);

    duracion = Math.max(1800, distanciaTotal * 350);

    puntoActual = numero;

    movimiento = true;

    inicioMovimiento = performance.now();

    puntoSeleccionado = -1;

    mostrarHotspots();

}


// presionar

renderer.domElement.addEventListener(
    'pointerdown', function(evento) {

        if (movimiento) return;

        if (punteroActivo !== null) return;

        if (
            evento.pointerType === 'mouse' &&
            evento.button !== 0
        ) return;

        punteroActivo = evento.pointerId;

        arrastrando = true;
        seMovio = false;

        mouseX = evento.clientX;
        mouseY = evento.clientY;

        inicioMouseX = evento.clientX;
        inicioMouseY = evento.clientY;

        renderer.domElement.setPointerCapture(
            evento.pointerId
        );

    }
);


// girar camara

renderer.domElement.addEventListener(
    'pointermove', function(evento) {

        if (movimiento) return;

        if (
            arrastrando &&
            evento.pointerId === punteroActivo
        ) {

            const diferenciaX = evento.clientX - mouseX;
            const diferenciaY = evento.clientY - mouseY;

            const distanciaX = evento.clientX - inicioMouseX;
            const distanciaY = evento.clientY - inicioMouseY;

            if (
                Math.abs(distanciaX) > 5 ||
                Math.abs(distanciaY) > 5
            ) {

                seMovio = true;

            }

            giroHorizontal -= diferenciaX * 0.004;

            giroVertical -= diferenciaY * 0.004;

            giroVertical = Math.max(
                -1.45,
                Math.min(1.45, giroVertical)
            );

            camera.rotation.set(
                giroVertical,
                giroHorizontal,
                0,
                'YXZ'
            );

            mouseX = evento.clientX;
            mouseY = evento.clientY;

            puntoSeleccionado = -1;

            renderer.domElement.style.cursor = 'grabbing';

        } else if (!arrastrando) {

            puntoSeleccionado = seleccionarHotspot(evento);

            if (puntoSeleccionado !== -1) {

                renderer.domElement.style.cursor = 'pointer';

            } else {

                renderer.domElement.style.cursor = 'grab';

            }

        }

    }
);


// soltar

renderer.domElement.addEventListener(
    'pointerup', function(evento) {

        if (evento.pointerId !== punteroActivo) return;

        if (!seMovio && !movimiento) {

            const numero = seleccionarHotspot(evento);

            if (numero !== -1) {

                irPunto(numero);

            }

        }

        arrastrando = false;

        punteroActivo = null;

        renderer.domElement.style.cursor = 'grab';

        if (
            renderer.domElement.hasPointerCapture(
                evento.pointerId
            )
        ) {

            renderer.domElement.releasePointerCapture(
                evento.pointerId
            );

        }

    }
);


// cancelar

renderer.domElement.addEventListener(
    'pointercancel', function(evento) {

        if (evento.pointerId !== punteroActivo) return;

        arrastrando = false;

        punteroActivo = null;

        renderer.domElement.style.cursor = 'grab';

    }
);


// puertas

function actualizarPuertas() {

    for (let i = 0; i < casas.length; i++) {

        let angulo = 0;

        if (
            i === casaAbierta ||
            i === casaSaliendo
        ) {

            angulo = -1.57;

        }

        casas[i].bisagra.rotation.y +=

            (angulo - casas[i].bisagra.rotation.y) * 0.07;

    }

}


// recorrido

function actualizarRecorrido() {

    if (!movimiento) return;

    const avance = Math.min(

        (performance.now() - inicioMovimiento) / duracion,

        1

    );

    const paso = avance * avance * (3 - 2 * avance);

    let distancia = distanciaTotal * paso;

    for (let i = 0; i < distancias.length; i++) {

        if (
            distancia <= distancias[i] ||
            i === distancias.length - 1
        ) {

            const parte = distancias[i] > 0

                ? Math.min(distancia / distancias[i], 1)

                : 1;

            camera.position.lerpVectors(

                posiciones[i],
                posiciones[i + 1],
                parte

            );

            break;

        }

        distancia -= distancias[i];

    }

    camera.quaternion.slerpQuaternions(

        rotacionInicial,
        rotacionFinal,
        paso

    );

    if (avance === 1) {

        camera.position.set(
            ...hotspotsData[puntoActual].camPos
        );

        camera.quaternion.copy(rotacionFinal);

        movimiento = false;

        casaSaliendo = -1;

        camera.rotation.order = 'YXZ';

        giroHorizontal = camera.rotation.y;

        giroVertical = camera.rotation.x;

        mostrarHotspots();

    }

}


// animacion de hotspots

function animarHotspots(tiempo) {

    for (let i = 0; i < hotspots.length; i++) {

        const punto = hotspots[i];

        if (!punto.grupo.visible) continue;


        // altura

        punto.adorno.position.y =

            1.35 + Math.sin(tiempo * 2) * 0.12;


        // rotacion

        punto.adorno.rotation.y = tiempo * 0.6;


        // resplandor

        punto.resplandor.position.y =

            punto.adorno.position.y;

        punto.resplandor.material.opacity =

            0.5 + Math.sin(tiempo * 2) * 0.15;


        // anillos

        const escalaAnillo =

            1 + Math.sin(tiempo * 2) * 0.08;

        punto.anillo.scale.set(

            escalaAnillo,
            escalaAnillo,
            escalaAnillo

        );

        punto.anillo2.material.opacity =

            0.45 + Math.sin(tiempo * 2) * 0.2;


        // particulas

        for (let j = 0; j < punto.particulas.length; j++) {

            const particula = punto.particulas[j];

            particula.position.y =

                0.15 + ((tiempo * 0.45 + j * 0.12) % 1.8);

            particula.position.x =

                Math.cos(tiempo + j * 2.4) * 0.55;

            particula.position.z =

                Math.sin(tiempo + j * 2.4) * 0.55;

            const escala =

                0.7 + Math.sin(tiempo * 3 + j) * 0.3;

            particula.scale.set(

                escala,
                escala,
                escala

            );

        }


        // cursor

        if (puntoSeleccionado === i) {

            punto.adorno.scale.set(1.2, 1.2, 1.2);

            punto.resplandor.scale.set(2, 2, 1);

            punto.resplandor.material.opacity = 0.9;

        } else {

            punto.adorno.scale.set(1, 1, 1);

            punto.resplandor.scale.set(1.6, 1.6, 1);

        }

        punto.zona.position.y = punto.adorno.position.y;

    }

}


// render

function renderizar() {

    requestAnimationFrame(renderizar);

    const tiempo = performance.now() / 1000;

    actualizarPuertas();

    actualizarRecorrido();

    animarHotspots(tiempo);

    renderer.render(scene, camera);

}

renderizar();

// informacion de los hotspots

const informacion = document.getElementById('informacion');
const tituloLugar = document.getElementById('tituloLugar');
const descripcionLugar = document.getElementById('descripcionLugar');
const contadorLugar = document.getElementById('contadorLugar');

const titulos = [
'Bienvenidos a la villa',
'Casa del nacimiento',
'Nacimiento navideño',
'Casa del ponche',
'Ponche de frutas',
'Casa de las piñatas',
'Taller de piñatas',
'Casa de los tamales',
'Tamales tradicionales',
'Casa de las esferas',
'Taller de esferas',
'Casa de los pinos',
'Pinos navideños'
];

const descripciones = [
'Conoce las costumbres, los sabores y las decoraciones que forman parte de la Navidad en México a través de nuestras seis casas temáticas.',

'En esta casa encontrarás una de las decoraciones más tradicionales de la Navidad, presente en muchos hogares mexicanos.',

'El nacimiento representa la llegada de Jesús y es una tradición que muchas familias mexicanas conservan durante diciembre.',

'Durante las posadas y las noches de diciembre, una taza de ponche caliente acompaña las reuniones familiares.',

'El ponche se prepara con ingredientes como guayaba, tejocote, manzana, caña de azúcar y canela.',

'Los colores y las formas de las piñatas son parte de la decoración y la diversión durante las posadas mexicanas.',

'En este taller representamos la elaboración de piñatas tradicionales de siete picos, utilizando papel de distintos colores.',

'Esta casa está dedicada a uno de los platillos que suelen compartirse durante las celebraciones navideñas.',

'Elaborados con masa de maíz y diferentes rellenos, los tamales forman parte de las reuniones familiares durante diciembre.',

'Esta casa está dedicada a las esferas navideñas y al trabajo artesanal que caracteriza a Tlalpujahua.',

'En este espacio representamos la elaboración de esferas artesanales, decoradas con distintos colores y motivos florales.',

'En esta casa presentamos diferentes formas de decorar los árboles navideños con elementos mexicanos.',

'Diseñamos tres pinos con luces de colores y adornos que representan nuestras tradiciones: una nochebuena, una esfera artesanal y una piñata.'
];

// actualizar informacion

function mostrarInformacion() {

if (movimiento) {

informacion.style.display = 'none';

} else {

informacion.style.display = 'block';

tituloLugar.textContent = titulos[puntoActual];

descripcionLugar.textContent = descripciones[puntoActual];

contadorLugar.textContent = String(puntoActual + 1).padStart(2, '0') + ' / ' + hotspotsData.length;

}

}

// actualizar hotspots

const mostrarHotspotsOriginal = mostrarHotspots;

mostrarHotspots = function() {

mostrarHotspotsOriginal();

mostrarInformacion();

};

mostrarInformacion();

// pantalla

window.addEventListener('resize', function() {

    camera.aspect =

        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        window.innerWidth,
        window.innerHeight

    );

});

