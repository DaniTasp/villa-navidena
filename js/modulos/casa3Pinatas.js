import * as THREE from 'three';
import {pinata} from 'pinata';

export class casa3Pinatas {
constructor() {

this.casa3Pinatas = new THREE.Group();
const grupo = this.casa3Pinatas;

// materiales
const materialMadera = new THREE.MeshBasicMaterial({color: 0x795039});
const materialMaderaClara = new THREE.MeshBasicMaterial({color: 0xb98b60});
const materialMaderaOscura = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialBarro = new THREE.MeshBasicMaterial({color: 0xb96036});
const materialBarroClaro = new THREE.MeshBasicMaterial({color: 0xd38a51});
const materialBarroOscuro = new THREE.MeshBasicMaterial({color: 0x843c20});
const materialRojo = new THREE.MeshBasicMaterial({color: 0xc52e45});
const materialRosa = new THREE.MeshBasicMaterial({color: 0xf34285});
const materialAmarillo = new THREE.MeshBasicMaterial({color: 0xffcf24});
const materialVerde = new THREE.MeshBasicMaterial({color: 0x269c61});
const materialAzul = new THREE.MeshBasicMaterial({color: 0x19b5d4});
const materialMorado = new THREE.MeshBasicMaterial({color: 0x843b98});
const materialCrema = new THREE.MeshBasicMaterial({color: 0xfff5e9});
const materialBlanco = new THREE.MeshBasicMaterial({color: 0xffffff});
const materialMetal = new THREE.MeshBasicMaterial({color: 0xc5c6c9});
const materialMetalOscuro = new THREE.MeshBasicMaterial({color: 0x898b90});
const materialCarton = new THREE.MeshBasicMaterial({color: 0xc39a5b});
const materialCuerda = new THREE.MeshBasicMaterial({color: 0xc7a46a});
const materialCerdas = new THREE.MeshBasicMaterial({color: 0xd4b78a});

// mesa
const geometriaMesa = new THREE.BoxGeometry(2.9, 0.09, 0.95);
const mesa = new THREE.Mesh(geometriaMesa, materialMaderaClara);
mesa.position.set(0, 0.82, 0);
grupo.add(mesa);

// soporte delantero
const geometriaSoporte = new THREE.BoxGeometry(2.5, 0.12, 0.06);
const soporteDelantero = new THREE.Mesh(geometriaSoporte, materialMadera);
soporteDelantero.position.set(0, 0.716, 0.38);
grupo.add(soporteDelantero);

// soporte trasero
const soporteTrasero = new THREE.Mesh(geometriaSoporte, materialMadera);
soporteTrasero.position.set(0, 0.716, -0.38);
grupo.add(soporteTrasero);

// soporte izquierdo
const geometriaSoporteLateral = new THREE.BoxGeometry(0.06, 0.12, 0.66);
const soporteIzquierdo = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteIzquierdo.position.set(-1.3, 0.716, 0);
grupo.add(soporteIzquierdo);

// soporte derecho
const soporteDerecho = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteDerecho.position.set(1.3, 0.716, 0);
grupo.add(soporteDerecho);

// pata delantera izquierda
const geometriaPata = new THREE.BoxGeometry(0.11, 0.775, 0.11);
const pata1 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata1.position.set(-1.3, 0.3875, 0.38);
grupo.add(pata1);

// pata delantera derecha
const pata2 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata2.position.set(1.3, 0.3875, 0.38);
grupo.add(pata2);

// pata trasera izquierda
const pata3 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata3.position.set(-1.3, 0.3875, -0.38);
grupo.add(pata3);

// pata trasera derecha
const pata4 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata4.position.set(1.3, 0.3875, -0.38);
grupo.add(pata4);

// tablas de la mesa
const geometriaLinea = new THREE.BoxGeometry(2.88, 0.002, 0.004);

for (let i = 0; i < 5; i++) {
const linea = new THREE.Mesh(geometriaLinea, materialMadera);
linea.position.set(0, 0.8665, -0.32 + i * 0.16);
grupo.add(linea);
}

// repisa inferior
const geometriaRepisa = new THREE.BoxGeometry(2.5, 0.065, 0.7);
const repisa = new THREE.Mesh(geometriaRepisa, materialMaderaClara);
repisa.position.set(0, 0.24, 0);
grupo.add(repisa);

// soporte inferior delantero
const geometriaSoporteInferior = new THREE.BoxGeometry(2.5, 0.07, 0.05);
const soporteInferior1 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior1.position.set(0, 0.175, 0.32);
grupo.add(soporteInferior1);

// soporte inferior trasero
const soporteInferior2 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior2.position.set(0, 0.175, -0.32);
grupo.add(soporteInferior2);

// piñata izquierda
const pinataIzquierda = new pinata(
0x843b98, 0xffcf24, 0xf34285,
0x19b5d4, 0x269c61, 0xffcf24
);

pinataIzquierda.pinata.position.set(-1.05, 2.35, -0.05);
pinataIzquierda.pinata.scale.set(0.28, 0.28, 0.28);
pinataIzquierda.pinata.rotation.y = -0.25;
grupo.add(pinataIzquierda.pinata);

// piñata central
const pinataCentral = new pinata(
0xc51d34, 0xffcf24, 0xec772d,
0xf34285, 0x269c61, 0x19b5d4
);

pinataCentral.pinata.position.set(0, 2.65, -0.05);
pinataCentral.pinata.scale.set(0.34, 0.34, 0.34);
pinataCentral.pinata.rotation.y = 0;
grupo.add(pinataCentral.pinata);

// piñata derecha
const pinataDerecha = new pinata(
0x269c61, 0xf34285, 0xffcf24,
0x843b98, 0x19b5d4, 0xe52d36
);

pinataDerecha.pinata.position.set(1.05, 2.35, -0.05);
pinataDerecha.pinata.scale.set(0.28, 0.28, 0.28);
pinataDerecha.pinata.rotation.y = 0.25;
grupo.add(pinataDerecha.pinata);

// cuerdas
const pinatas = [
pinataIzquierda.pinata,
pinataCentral.pinata,
pinataDerecha.pinata
];

grupo.updateMatrixWorld(true);

for (let i = 0; i < pinatas.length; i++) {

const limites = new THREE.Box3().setFromObject(pinatas[i]);
const altura = limites.max.y;
const largo = 4.17 - altura;

if (largo > 0) {

const geometriaCuerda = new THREE.CylinderGeometry(0.009, 0.009, largo, 12);
const cuerda = new THREE.Mesh(geometriaCuerda, materialCuerda);
cuerda.position.set(pinatas[i].position.x, altura + largo / 2, -0.05);
grupo.add(cuerda);

}

}

// olla de barro
const olla = new THREE.Group();

const puntosOlla = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.12, 0),
new THREE.Vector2(0.16, 0.015),
new THREE.Vector2(0.19, 0.04),
new THREE.Vector2(0.22, 0.08),
new THREE.Vector2(0.24, 0.13),
new THREE.Vector2(0.25, 0.19),
new THREE.Vector2(0.25, 0.23),
new THREE.Vector2(0.235, 0.28),
new THREE.Vector2(0.21, 0.32),
new THREE.Vector2(0.17, 0.36),
new THREE.Vector2(0.15, 0.38),
new THREE.Vector2(0.15, 0.42),
new THREE.Vector2(0.125, 0.42),
new THREE.Vector2(0.125, 0.38),
new THREE.Vector2(0.15, 0.35),
new THREE.Vector2(0.185, 0.31),
new THREE.Vector2(0.21, 0.27),
new THREE.Vector2(0.225, 0.23),
new THREE.Vector2(0.225, 0.19),
new THREE.Vector2(0.215, 0.14),
new THREE.Vector2(0.19, 0.09),
new THREE.Vector2(0.16, 0.06),
new THREE.Vector2(0.11, 0.025),
new THREE.Vector2(0, 0.025)
];

const geometriaOlla = new THREE.LatheGeometry(puntosOlla, 48);
const cuerpoOlla = new THREE.Mesh(geometriaOlla, materialBarro);
olla.add(cuerpoOlla);

// borde de la olla
const geometriaBordeOlla = new THREE.TorusGeometry(0.138, 0.017, 12, 48);
const bordeOlla = new THREE.Mesh(geometriaBordeOlla, materialBarroClaro);
bordeOlla.position.set(0, 0.42, 0);
bordeOlla.rotation.x = 1.57;
olla.add(bordeOlla);

// base de la olla
const geometriaBaseOlla = new THREE.CylinderGeometry(0.13, 0.12, 0.025, 32);
const baseOlla = new THREE.Mesh(geometriaBaseOlla, materialBarroOscuro);
baseOlla.position.set(0, 0.012, 0);
olla.add(baseOlla);

// decoracion superior
const geometriaDecoracionOlla = new THREE.TorusGeometry(0.246, 0.005, 8, 48);
const decoracionOlla1 = new THREE.Mesh(geometriaDecoracionOlla, materialBarroClaro);
decoracionOlla1.position.set(0, 0.25, 0);
decoracionOlla1.rotation.x = 1.57;
olla.add(decoracionOlla1);

// decoracion inferior
const geometriaDecoracionOlla2 = new THREE.TorusGeometry(0.246, 0.005, 8, 48);
const decoracionOlla2 = new THREE.Mesh(geometriaDecoracionOlla2, materialBarroClaro);
decoracionOlla2.position.set(0, 0.16, 0);
decoracionOlla2.rotation.x = 1.57;
olla.add(decoracionOlla2);

// olla grande
const olla1 = olla.clone();
olla1.position.set(-1.02, 0.865, -0.14);
grupo.add(olla1);

// olla pequeña
const olla2 = olla.clone();
olla2.position.set(-0.65, 0.865, 0.21);
olla2.scale.set(0.65, 0.65, 0.65);
grupo.add(olla2);

// colores del papel
const materialesPapel = [
materialRosa,
materialAmarillo,
materialVerde,
materialAzul,
materialMorado,
materialRojo
];

// rollos de papel
const puntosRollo = [
new THREE.Vector2(0.024, -0.215),
new THREE.Vector2(0.052, -0.215),
new THREE.Vector2(0.055, -0.211),
new THREE.Vector2(0.055, 0.211),
new THREE.Vector2(0.052, 0.215),
new THREE.Vector2(0.024, 0.215),
new THREE.Vector2(0.024, -0.215)
];

const geometriaRollo = new THREE.LatheGeometry(puntosRollo, 32);

// carton interior
const puntosCarton = [
new THREE.Vector2(0.016, -0.219),
new THREE.Vector2(0.0235, -0.219),
new THREE.Vector2(0.0235, 0.219),
new THREE.Vector2(0.016, 0.219),
new THREE.Vector2(0.016, -0.219)
];

const geometriaCentroRollo = new THREE.LatheGeometry(puntosCarton, 32);

// capas del papel
const geometriaCapaPapel = new THREE.TorusGeometry(0.043, 0.0012, 6, 32);

for (let i = 0; i < 6; i++) {

const rollo = new THREE.Group();

const papel = new THREE.Mesh(geometriaRollo, materialesPapel[i]);
papel.rotation.z = 1.57;
rollo.add(papel);

const centroRollo = new THREE.Mesh(geometriaCentroRollo, materialCarton);
centroRollo.rotation.z = 1.57;
rollo.add(centroRollo);

const capa1 = new THREE.Mesh(geometriaCapaPapel, materialesPapel[i]);
capa1.position.set(0.216, 0, 0);
capa1.rotation.y = 1.57;
rollo.add(capa1);

const capa2 = new THREE.Mesh(geometriaCapaPapel, materialesPapel[i]);
capa2.position.set(-0.216, 0, 0);
capa2.rotation.y = -1.57;
rollo.add(capa2);

rollo.position.set(0.05, 0.92, -0.34 + i * 0.118);
rollo.rotation.y = -0.12;
grupo.add(rollo);

}

// papeles recortados
const geometriaPapel = new THREE.BoxGeometry(0.31, 0.006, 0.23);

const papel1 = new THREE.Mesh(geometriaPapel, materialMorado);
papel1.position.set(0.55, 0.87, 0.19);
papel1.rotation.y = 0.15;
grupo.add(papel1);

const papel2 = new THREE.Mesh(geometriaPapel, materialAzul);
papel2.position.set(0.57, 0.877, 0.17);
papel2.rotation.y = -0.12;
grupo.add(papel2);

const papel3 = new THREE.Mesh(geometriaPapel, materialAmarillo);
papel3.position.set(0.59, 0.884, 0.15);
papel3.rotation.y = 0.2;
grupo.add(papel3);

// papel rosa con flecos
const papelRosa = new THREE.Group();

const geometriaPapelRosa = new THREE.BoxGeometry(0.31, 0.005, 0.15);
const papel4 = new THREE.Mesh(geometriaPapelRosa, materialRosa);
papel4.position.set(0, 0, -0.025);
papelRosa.add(papel4);

// flecos
const geometriaFleco = new THREE.BoxGeometry(0.022, 0.005, 0.075);

for (let i = 0; i < 12; i++) {
const fleco = new THREE.Mesh(geometriaFleco, materialRosa);
fleco.position.set(-0.143 + i * 0.026, 0, 0.087);
fleco.rotation.x = 0.025;
papelRosa.add(fleco);
}

papelRosa.position.set(0.61, 0.892, 0.13);
papelRosa.rotation.y = -0.2;
grupo.add(papelRosa);

// tijeras
const tijeras = new THREE.Group();

// forma de las cuchillas
const formaHoja = new THREE.Shape();
formaHoja.moveTo(-0.012, -0.085);
formaHoja.lineTo(0.012, -0.085);
formaHoja.lineTo(0.018, 0.095);
formaHoja.quadraticCurveTo(0.012, 0.145, 0, 0.17);
formaHoja.lineTo(-0.012, 0.095);
formaHoja.closePath();

const geometriaHoja = new THREE.ExtrudeGeometry(formaHoja, {
depth: 0.005,
bevelEnabled: true,
bevelThickness: 0.001,
bevelSize: 0.001,
bevelSegments: 2
});

// mango
const geometriaMango = new THREE.TorusGeometry(0.038, 0.011, 12, 32);

// brazo izquierdo
const brazoIzquierdo = new THREE.Group();

const hojaIzquierda = new THREE.Mesh(geometriaHoja, materialMetal);
hojaIzquierda.rotation.x = -1.57;
brazoIzquierdo.add(hojaIzquierda);

const mangoIzquierdo = new THREE.Mesh(geometriaMango, materialRojo);
mangoIzquierdo.position.set(0, 0.004, 0.115);
mangoIzquierdo.rotation.x = 1.57;
mangoIzquierdo.scale.set(0.85, 1.2, 1);
brazoIzquierdo.add(mangoIzquierdo);

brazoIzquierdo.rotation.y = -0.35;
tijeras.add(brazoIzquierdo);

// brazo derecho
const brazoDerecho = new THREE.Group();

const hojaDerecha = new THREE.Mesh(geometriaHoja, materialMetal);
hojaDerecha.rotation.x = -1.57;
brazoDerecho.add(hojaDerecha);

const mangoDerecho = new THREE.Mesh(geometriaMango, materialRojo);
mangoDerecho.position.set(0, 0.004, 0.115);
mangoDerecho.rotation.x = 1.57;
mangoDerecho.scale.set(0.85, 1.2, 1);
brazoDerecho.add(mangoDerecho);

brazoDerecho.position.y = 0.012;
brazoDerecho.rotation.y = 0.35;
tijeras.add(brazoDerecho);

// tornillo
const geometriaTornillo = new THREE.CylinderGeometry(0.013, 0.013, 0.009, 24);
const tornillo = new THREE.Mesh(geometriaTornillo, materialMetalOscuro);
tornillo.position.set(0, 0.022, 0);
tijeras.add(tornillo);

// ranura del tornillo
const geometriaRanura = new THREE.BoxGeometry(0.018, 0.002, 0.003);
const ranura = new THREE.Mesh(geometriaRanura, materialMaderaOscura);
ranura.position.set(0, 0.027, 0);
ranura.rotation.y = 0.65;
tijeras.add(ranura);

tijeras.position.set(1.02, 0.88, 0.23);
tijeras.rotation.y = -0.45;
grupo.add(tijeras);

// botella de pegamento
const pegamento = new THREE.Group();

const puntosBotella = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.065, 0),
new THREE.Vector2(0.075, 0.005),
new THREE.Vector2(0.078, 0.015),
new THREE.Vector2(0.078, 0.15),
new THREE.Vector2(0.075, 0.165),
new THREE.Vector2(0.07, 0.18),
new THREE.Vector2(0.055, 0.195),
new THREE.Vector2(0.045, 0.205),
new THREE.Vector2(0.04, 0.22),
new THREE.Vector2(0, 0.22)
];

const geometriaPegamento = new THREE.LatheGeometry(puntosBotella, 40);
const cuerpoPegamento = new THREE.Mesh(geometriaPegamento, materialBlanco);
pegamento.add(cuerpoPegamento);

// tapa
const geometriaTapa = new THREE.CylinderGeometry(0.045, 0.05, 0.045, 32);
const tapa = new THREE.Mesh(geometriaTapa, materialRojo);
tapa.position.set(0, 0.24, 0);
pegamento.add(tapa);

// textura de la tapa
const geometriaDetalleTapa = new THREE.BoxGeometry(0.005, 0.032, 0.006);

for (let i = 0; i < 24; i++) {
const angulo = i * 0.261799;
const detalleTapa = new THREE.Mesh(geometriaDetalleTapa, materialRojo);
detalleTapa.position.set(Math.sin(angulo) * 0.048, 0.24, Math.cos(angulo) * 0.048);
detalleTapa.rotation.y = angulo;
pegamento.add(detalleTapa);
}

// boquilla
const geometriaBoquilla = new THREE.CylinderGeometry(0.009, 0.028, 0.065, 24);
const boquilla = new THREE.Mesh(geometriaBoquilla, materialRojo);
boquilla.position.set(0, 0.294, 0);
pegamento.add(boquilla);

// abertura de la boquilla
const geometriaAbertura = new THREE.CircleGeometry(0.004, 16);
const abertura = new THREE.Mesh(geometriaAbertura, materialMaderaOscura);
abertura.position.set(0, 0.327, 0);
abertura.rotation.x = -1.57;
pegamento.add(abertura);

pegamento.position.set(1.18, 0.865, -0.25);
grupo.add(pegamento);

// pincel
const pincel = new THREE.Group();

// mango del pincel
const geometriaMangoPincel = new THREE.CylinderGeometry(0.016, 0.009, 0.28, 20);
const mangoPincel = new THREE.Mesh(geometriaMangoPincel, materialMadera);
mangoPincel.rotation.z = -1.57;
pincel.add(mangoPincel);

// extremo del mango
const geometriaExtremoPincel = new THREE.SphereGeometry(0.009, 12, 8);
const extremoPincel = new THREE.Mesh(geometriaExtremoPincel, materialMadera);
extremoPincel.position.set(-0.14, 0, 0);
pincel.add(extremoPincel);

// metal del pincel
const geometriaMetalPincel = new THREE.CylinderGeometry(0.023, 0.017, 0.06, 20);
const metalPincel = new THREE.Mesh(geometriaMetalPincel, materialMetal);
metalPincel.position.set(0.165, 0, 0);
metalPincel.rotation.z = -1.57;
pincel.add(metalPincel);

// bordes metalicos
const geometriaBordeMetal = new THREE.TorusGeometry(0.019, 0.0025, 8, 24);
const bordeMetal1 = new THREE.Mesh(geometriaBordeMetal, materialMetalOscuro);
bordeMetal1.position.set(0.15, 0, 0);
bordeMetal1.rotation.y = 1.57;
pincel.add(bordeMetal1);

const bordeMetal2 = new THREE.Mesh(geometriaBordeMetal, materialMetalOscuro);
bordeMetal2.position.set(0.185, 0, 0);
bordeMetal2.rotation.y = 1.57;
pincel.add(bordeMetal2);

// cerdas
const geometriaCerdas = new THREE.SphereGeometry(0.04, 24, 16);
const cerdas = new THREE.Mesh(geometriaCerdas, materialCerdas);
cerdas.position.set(0.225, 0, 0);
cerdas.scale.set(1.15, 0.42, 0.65);
pincel.add(cerdas);

// detalle de las cerdas
const geometriaDetalleCerdas = new THREE.BoxGeometry(0.045, 0.0015, 0.002);

for (let i = 0; i < 5; i++) {
const detalleCerdas = new THREE.Mesh(geometriaDetalleCerdas, materialCarton);
detalleCerdas.position.set(0.225, 0.015, -0.012 + i * 0.006);
pincel.add(detalleCerdas);
}

pincel.position.set(0.72, 0.889, -0.25);
pincel.rotation.y = 0.15;
grupo.add(pincel);

// caja de materiales
const caja = new THREE.Group();

// base de la caja
const geometriaBaseCaja = new THREE.BoxGeometry(0.72, 0.035, 0.48);
const baseCaja = new THREE.Mesh(geometriaBaseCaja, materialMadera);
baseCaja.position.set(0, 0.0175, 0);
caja.add(baseCaja);

// listones delanteros y traseros
const geometriaListonCaja = new THREE.BoxGeometry(0.72, 0.065, 0.035);

for (let i = 0; i < 3; i++) {

const listonDelantero = new THREE.Mesh(geometriaListonCaja, materialMaderaClara);
listonDelantero.position.set(0, 0.068 + i * 0.071, 0.2225);
caja.add(listonDelantero);

const listonTrasero = new THREE.Mesh(geometriaListonCaja, materialMaderaClara);
listonTrasero.position.set(0, 0.068 + i * 0.071, -0.2225);
caja.add(listonTrasero);

}

// listones laterales
const geometriaLateralCaja = new THREE.BoxGeometry(0.035, 0.065, 0.41);

for (let i = 0; i < 3; i++) {

const lateralCaja1 = new THREE.Mesh(geometriaLateralCaja, materialMadera);
lateralCaja1.position.set(-0.3425, 0.068 + i * 0.071, 0);
caja.add(lateralCaja1);

const lateralCaja2 = new THREE.Mesh(geometriaLateralCaja, materialMadera);
lateralCaja2.position.set(0.3425, 0.068 + i * 0.071, 0);
caja.add(lateralCaja2);

}

// refuerzos de la caja
const geometriaRefuerzoCaja = new THREE.BoxGeometry(0.055, 0.21, 0.025);

const refuerzoCaja1 = new THREE.Mesh(geometriaRefuerzoCaja, materialMaderaOscura);
refuerzoCaja1.position.set(-0.31, 0.14, 0.247);
caja.add(refuerzoCaja1);

const refuerzoCaja2 = new THREE.Mesh(geometriaRefuerzoCaja, materialMaderaOscura);
refuerzoCaja2.position.set(0.31, 0.14, 0.247);
caja.add(refuerzoCaja2);

// clavos
const geometriaClavo = new THREE.SphereGeometry(0.008, 12, 8);

for (let i = 0; i < 3; i++) {

const clavo1 = new THREE.Mesh(geometriaClavo, materialMetalOscuro);
clavo1.position.set(-0.31, 0.068 + i * 0.071, 0.26);
clavo1.scale.set(1, 1, 0.35);
caja.add(clavo1);

const clavo2 = new THREE.Mesh(geometriaClavo, materialMetalOscuro);
clavo2.position.set(0.31, 0.068 + i * 0.071, 0.26);
clavo2.scale.set(1, 1, 0.35);
caja.add(clavo2);

}

// papeles de la caja
const geometriaPapelCaja = new THREE.BoxGeometry(0.55, 0.035, 0.33);

for (let i = 0; i < 6; i++) {
const papelCaja = new THREE.Mesh(geometriaPapelCaja, materialesPapel[i]);
papelCaja.position.set(0, 0.055 + i * 0.037, 0);
papelCaja.rotation.y = i % 2 === 0 ? 0.05 : -0.05;
caja.add(papelCaja);
}

caja.position.set(0.75, 0.2725, 0);
grupo.add(caja);

// canasta
const canasta = new THREE.Group();

const puntosCanasta = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.21, 0),
new THREE.Vector2(0.23, 0.015),
new THREE.Vector2(0.25, 0.05),
new THREE.Vector2(0.27, 0.1),
new THREE.Vector2(0.29, 0.15),
new THREE.Vector2(0.3, 0.18),
new THREE.Vector2(0.28, 0.18),
new THREE.Vector2(0.27, 0.15),
new THREE.Vector2(0.25, 0.1),
new THREE.Vector2(0.23, 0.05),
new THREE.Vector2(0.2, 0.025),
new THREE.Vector2(0, 0.025)
];

const geometriaCanasta = new THREE.LatheGeometry(puntosCanasta, 40);
const cuerpoCanasta = new THREE.Mesh(geometriaCanasta, materialCarton);
canasta.add(cuerpoCanasta);

// tejido horizontal
const radiosTejido = [
0.237,
0.253,
0.267,
0.281,
0.294
];

for (let i = 0; i < 5; i++) {

const geometriaTejido = new THREE.TorusGeometry(radiosTejido[i], 0.008, 8, 40);
const tejido = new THREE.Mesh(geometriaTejido, materialMadera);
tejido.position.set(0, 0.025 + i * 0.035, 0);
tejido.rotation.x = 1.57;
canasta.add(tejido);

}

// tejido vertical
for (let i = 0; i < 28; i++) {

const angulo = i * 0.224399;

const curvaTejido = new THREE.CatmullRomCurve3([
new THREE.Vector3(Math.sin(angulo) * 0.23, 0.015, Math.cos(angulo) * 0.23),
new THREE.Vector3(Math.sin(angulo) * 0.254, 0.06, Math.cos(angulo) * 0.254),
new THREE.Vector3(Math.sin(angulo) * 0.274, 0.11, Math.cos(angulo) * 0.274),
new THREE.Vector3(Math.sin(angulo) * 0.301, 0.18, Math.cos(angulo) * 0.301)
]);

const geometriaTejidoVertical = new THREE.TubeGeometry(curvaTejido, 8, 0.006, 6, false);
const tejidoVertical = new THREE.Mesh(geometriaTejidoVertical, materialMaderaClara);
canasta.add(tejidoVertical);

}

// borde de la canasta
const geometriaBordeCanasta = new THREE.TorusGeometry(0.29, 0.014, 10, 40);
const bordeCanasta = new THREE.Mesh(geometriaBordeCanasta, materialMadera);
bordeCanasta.position.set(0, 0.18, 0);
bordeCanasta.rotation.x = 1.57;
canasta.add(bordeCanasta);

// papeles arrugados
const geometriaBolaPapel = new THREE.IcosahedronGeometry(0.085, 1);

for (let i = 0; i < 6; i++) {

const angulo = i * 1.05;

const bolaPapel = new THREE.Mesh(geometriaBolaPapel, materialesPapel[i]);
bolaPapel.position.set(Math.sin(angulo) * 0.15, 0.15, Math.cos(angulo) * 0.15);
bolaPapel.scale.set(1, 0.85, 0.9);
bolaPapel.rotation.set(i * 0.35, i * 0.65, i * 0.25);
canasta.add(bolaPapel);

}

canasta.position.set(-0.75, 0.2725, 0);
grupo.add(canasta);

// carrete de hilo
const geometriaCarrete = new THREE.CylinderGeometry(0.1, 0.1, 0.17, 32);
const carrete = new THREE.Mesh(geometriaCarrete, materialCuerda);
carrete.position.set(0, 0.367, 0);
grupo.add(carrete);

// borde inferior
const geometriaBordeCarrete = new THREE.CylinderGeometry(0.115, 0.115, 0.018, 32);
const bordeCarrete1 = new THREE.Mesh(geometriaBordeCarrete, materialMadera);
bordeCarrete1.position.set(0, 0.2815, 0);
grupo.add(bordeCarrete1);

// borde superior
const bordeCarrete2 = new THREE.Mesh(geometriaBordeCarrete, materialMadera);
bordeCarrete2.position.set(0, 0.4525, 0);
grupo.add(bordeCarrete2);

// centro del carrete
const geometriaCentroCarrete = new THREE.CircleGeometry(0.025, 24);
const centroCarrete = new THREE.Mesh(geometriaCentroCarrete, materialMaderaOscura);
centroCarrete.position.set(0, 0.462, 0);
centroCarrete.rotation.x = -1.57;
grupo.add(centroCarrete);

// hilo
const geometriaHilo = new THREE.TorusGeometry(0.101, 0.003, 8, 32);

for (let i = 0; i < 24; i++) {
const hilo = new THREE.Mesh(geometriaHilo, materialMaderaClara);
hilo.position.set(0, 0.295 + i * 0.006, 0);
hilo.rotation.x = 1.57;
grupo.add(hilo);
}

}
}