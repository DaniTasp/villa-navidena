import * as THREE from 'three';
import {nochebuena} from 'nochebuena';

export class casa2Ponche {
constructor() {

this.casa2Ponche = new THREE.Group();
const grupo = this.casa2Ponche;

// materiales
const materialMadera = new THREE.MeshBasicMaterial({color: 0x795039});
const materialMaderaClara = new THREE.MeshBasicMaterial({color: 0xb98b60});
const materialMaderaOscura = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialRojo = new THREE.MeshBasicMaterial({color: 0x982b35});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialCrema = new THREE.MeshBasicMaterial({color: 0xe8d4ae});
const materialBarro = new THREE.MeshBasicMaterial({color: 0xb96036});
const materialBarroClaro = new THREE.MeshBasicMaterial({color: 0xd38a51});
const materialBarroOscuro = new THREE.MeshBasicMaterial({color: 0x843c20});
const materialPonche = new THREE.MeshBasicMaterial({color: 0xa85a2b});
const materialCanela = new THREE.MeshBasicMaterial({color: 0x895030});
const materialCana = new THREE.MeshBasicMaterial({color: 0xd9c17b});
const materialGuayaba = new THREE.MeshBasicMaterial({color: 0xb7bb66});
const materialTejocote = new THREE.MeshBasicMaterial({color: 0xe9b443});
const materialManzana = new THREE.MeshBasicMaterial({color: 0xb83235});
const materialVerde = new THREE.MeshBasicMaterial({color: 0x315b40});
const materialCanasta = new THREE.MeshBasicMaterial({color: 0xc39a5b});
const materialCanastaOscura = new THREE.MeshBasicMaterial({color: 0xa47750});

// mesa
const geometriaMesa = new THREE.BoxGeometry(2.35, 0.09, 0.95);
const mesa = new THREE.Mesh(geometriaMesa, materialMaderaClara);
mesa.position.set(0, 0.82, 0);
grupo.add(mesa);

// soporte delantero
const geometriaSoporte = new THREE.BoxGeometry(1.98, 0.12, 0.06);
const soporteDelantero = new THREE.Mesh(geometriaSoporte, materialMadera);
soporteDelantero.position.set(0, 0.715, 0.38);
grupo.add(soporteDelantero);

// soporte trasero
const soporteTrasero = new THREE.Mesh(geometriaSoporte, materialMadera);
soporteTrasero.position.set(0, 0.715, -0.38);
grupo.add(soporteTrasero);

// soporte izquierdo
const geometriaSoporteLateral = new THREE.BoxGeometry(0.06, 0.12, 0.66);
const soporteIzquierdo = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteIzquierdo.position.set(-1.04, 0.715, 0);
grupo.add(soporteIzquierdo);

// soporte derecho
const soporteDerecho = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteDerecho.position.set(1.04, 0.715, 0);
grupo.add(soporteDerecho);

// pata delantera izquierda
const geometriaPata = new THREE.BoxGeometry(0.11, 0.775, 0.11);
const pata1 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata1.position.set(-1.04, 0.3875, 0.38);
grupo.add(pata1);

// pata delantera derecha
const pata2 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata2.position.set(1.04, 0.3875, 0.38);
grupo.add(pata2);

// pata trasera izquierda
const pata3 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata3.position.set(-1.04, 0.3875, -0.38);
grupo.add(pata3);

// pata trasera derecha
const pata4 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata4.position.set(1.04, 0.3875, -0.38);
grupo.add(pata4);

// mantel
const geometriaMantel = new THREE.BoxGeometry(0.95, 0.012, 0.97);
const mantel = new THREE.Mesh(geometriaMantel, materialRojo);
mantel.position.set(0, 0.873, 0);
grupo.add(mantel);

// mantel delantero
const geometriaMantelLateral = new THREE.BoxGeometry(0.95, 0.29, 0.012);
const mantelDelantero = new THREE.Mesh(geometriaMantelLateral, materialRojo);
mantelDelantero.position.set(0, 0.728, 0.486);
grupo.add(mantelDelantero);

// mantel trasero
const mantelTrasero = new THREE.Mesh(geometriaMantelLateral, materialRojo);
mantelTrasero.position.set(0, 0.728, -0.486);
grupo.add(mantelTrasero);

// bordado superior
const geometriaBordado = new THREE.BoxGeometry(0.91, 0.014, 0.006);
const bordado1 = new THREE.Mesh(geometriaBordado, materialDorado);
bordado1.position.set(0, 0.825, 0.495);
grupo.add(bordado1);

// bordado inferior
const bordado2 = new THREE.Mesh(geometriaBordado, materialDorado);
bordado2.position.set(0, 0.625, 0.495);
grupo.add(bordado2);

// bordados laterales
const geometriaBordadoLateral = new THREE.BoxGeometry(0.018, 0.004, 0.94);
const bordado3 = new THREE.Mesh(geometriaBordadoLateral, materialDorado);
bordado3.position.set(-0.44, 0.881, 0);
grupo.add(bordado3);

const bordado4 = new THREE.Mesh(geometriaBordadoLateral, materialDorado);
bordado4.position.set(0.44, 0.881, 0);
grupo.add(bordado4);

// rombos del mantel
const geometriaRombo = new THREE.BoxGeometry(0.065, 0.065, 0.008);

for (let i = 0; i < 9; i++) {
const rombo = new THREE.Mesh(geometriaRombo, materialCrema);
rombo.position.set(-0.4 + i * 0.1, 0.725, 0.497);
rombo.rotation.z = 0.7854;
grupo.add(rombo);
}

// flecos del mantel
const geometriaFleco = new THREE.BoxGeometry(0.015, 0.045, 0.012);

for (let i = 0; i < 30; i++) {
const fleco = new THREE.Mesh(geometriaFleco, materialDorado);
fleco.position.set(-0.45 + i * 0.031, 0.568, 0.486);
grupo.add(fleco);
}

// olla
const olla = new THREE.Group();

const puntosOlla = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.18, 0),
new THREE.Vector2(0.24, 0.025),
new THREE.Vector2(0.31, 0.09),
new THREE.Vector2(0.36, 0.19),
new THREE.Vector2(0.37, 0.28),
new THREE.Vector2(0.34, 0.36),
new THREE.Vector2(0.29, 0.43),
new THREE.Vector2(0.28, 0.48),
new THREE.Vector2(0.25, 0.48),
new THREE.Vector2(0.25, 0.43),
new THREE.Vector2(0.31, 0.35),
new THREE.Vector2(0.34, 0.26),
new THREE.Vector2(0.33, 0.17),
new THREE.Vector2(0.26, 0.07),
new THREE.Vector2(0, 0.035)
];

const geometriaOlla = new THREE.LatheGeometry(puntosOlla, 48);
const cuerpoOlla = new THREE.Mesh(geometriaOlla, materialBarro);
olla.add(cuerpoOlla);

// borde de la olla
const geometriaBordeOlla = new THREE.TorusGeometry(0.27, 0.025, 10, 48);
const bordeOlla = new THREE.Mesh(geometriaBordeOlla, materialBarroClaro);
bordeOlla.position.set(0, 0.48, 0);
bordeOlla.rotation.x = 1.570796;
olla.add(bordeOlla);

// base de la olla
const geometriaBaseOlla = new THREE.CylinderGeometry(0.2, 0.19, 0.035, 32);
const baseOlla = new THREE.Mesh(geometriaBaseOlla, materialBarroOscuro);
baseOlla.position.set(0, 0.0175, 0);
olla.add(baseOlla);

// asa izquierda
const geometriaAsaOlla = new THREE.TorusGeometry(0.105, 0.025, 10, 24);
const asaIzquierda = new THREE.Mesh(geometriaAsaOlla, materialBarro);
asaIzquierda.position.set(-0.365, 0.33, 0);
asaIzquierda.scale.set(0.85, 1, 1);
olla.add(asaIzquierda);

// asa derecha
const asaDerecha = new THREE.Mesh(geometriaAsaOlla, materialBarro);
asaDerecha.position.set(0.365, 0.33, 0);
asaDerecha.scale.set(0.85, 1, 1);
olla.add(asaDerecha);

// decoracion superior
const geometriaDecoracionOlla = new THREE.TorusGeometry(0.371, 0.008, 8, 48);
const decoracionOlla1 = new THREE.Mesh(geometriaDecoracionOlla, materialCrema);
decoracionOlla1.position.set(0, 0.28, 0);
decoracionOlla1.rotation.x = 1.570796;
olla.add(decoracionOlla1);

// decoracion inferior
const geometriaDecoracionInferior = new THREE.TorusGeometry(0.351, 0.008, 8, 48);
const decoracionOlla2 = new THREE.Mesh(geometriaDecoracionInferior, materialCrema);
decoracionOlla2.position.set(0, 0.17, 0);
decoracionOlla2.rotation.x = 1.570796;
olla.add(decoracionOlla2);

// rombos de la olla
const geometriaRomboOlla = new THREE.BoxGeometry(0.035, 0.035, 0.009);

for (let i = 0; i < 24; i++) {
const angulo = i * 0.261799;
const rombo = new THREE.Mesh(geometriaRomboOlla, materialCrema);
rombo.position.set(Math.sin(angulo) * 0.369, 0.23, Math.cos(angulo) * 0.369);
rombo.rotation.y = angulo;
rombo.rotation.z = 0.7854;
olla.add(rombo);
}

// ponche
const geometriaPonche = new THREE.CylinderGeometry(0.265, 0.265, 0.018, 40);
const ponche = new THREE.Mesh(geometriaPonche, materialPonche);
ponche.position.set(0, 0.425, 0);
olla.add(ponche);

// tejocotes del ponche
const geometriaFrutaPonche = new THREE.SphereGeometry(0.043, 12, 8);

const tejocote1 = new THREE.Mesh(geometriaFrutaPonche, materialTejocote);
tejocote1.position.set(-0.14, 0.438, 0.07);
olla.add(tejocote1);

const tejocote2 = new THREE.Mesh(geometriaFrutaPonche, materialTejocote);
tejocote2.position.set(0.12, 0.438, -0.1);
olla.add(tejocote2);

const tejocote3 = new THREE.Mesh(geometriaFrutaPonche, materialTejocote);
tejocote3.position.set(0.15, 0.438, 0.11);
olla.add(tejocote3);

// guayabas del ponche
const guayaba1 = new THREE.Mesh(geometriaFrutaPonche, materialGuayaba);
guayaba1.position.set(-0.09, 0.438, -0.13);
guayaba1.scale.set(1.3, 0.7, 0.9);
olla.add(guayaba1);

const guayaba2 = new THREE.Mesh(geometriaFrutaPonche, materialGuayaba);
guayaba2.position.set(0.02, 0.438, 0.17);
guayaba2.scale.set(1.3, 0.7, 0.9);
olla.add(guayaba2);

// cana del ponche
const geometriaCanaPonche = new THREE.BoxGeometry(0.13, 0.035, 0.045);
const canaPonche1 = new THREE.Mesh(geometriaCanaPonche, materialCana);
canaPonche1.position.set(0.04, 0.443, -0.03);
canaPonche1.rotation.y = 0.65;
olla.add(canaPonche1);

const canaPonche2 = new THREE.Mesh(geometriaCanaPonche, materialCana);
canaPonche2.position.set(-0.16, 0.443, -0.04);
canaPonche2.rotation.y = -0.75;
olla.add(canaPonche2);

// cucharon
const cucharon = new THREE.Group();

const geometriaMango = new THREE.CylinderGeometry(0.018, 0.023, 0.55, 12);
const mango = new THREE.Mesh(geometriaMango, materialMadera);
mango.position.set(0, 0.275, 0);
cucharon.add(mango);

const geometriaCuchara = new THREE.SphereGeometry(0.085, 16, 12);
const cuchara = new THREE.Mesh(geometriaCuchara, materialMaderaClara);
cuchara.position.set(0, -0.055, 0);
cuchara.scale.set(0.75, 1.2, 0.3);
cucharon.add(cuchara);

const geometriaExtremoMango = new THREE.SphereGeometry(0.022, 12, 8);
const extremoMango = new THREE.Mesh(geometriaExtremoMango, materialMadera);
extremoMango.position.set(0, 0.55, 0);
cucharon.add(extremoMango);

cucharon.position.set(0.1, 0.41, 0.015);
cucharon.rotation.z = -0.55;
cucharon.rotation.x = -0.25;
olla.add(cucharon);

// vapor
const materialVapor = new THREE.MeshBasicMaterial({
color: 0xfff4df,
transparent: true,
opacity: 0.16,
depthWrite: false
});

for (let i = 0; i < 3; i++) {

const curvaVapor = new THREE.CubicBezierCurve3(
new THREE.Vector3(-0.14 + i * 0.13, 0.53, -0.05),
new THREE.Vector3(-0.23 + i * 0.13, 0.66, -0.05),
new THREE.Vector3(-0.04 + i * 0.13, 0.76, -0.05),
new THREE.Vector3(-0.13 + i * 0.13, 0.91, -0.05)
);

const geometriaVapor = new THREE.TubeGeometry(curvaVapor, 20, 0.018, 8, false);
const vapor = new THREE.Mesh(geometriaVapor, materialVapor);
olla.add(vapor);

}

olla.position.set(-0.08, 0.88, -0.06);
grupo.add(olla);

// jarrito
const jarrito = new THREE.Group();

const puntosJarrito = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.065, 0),
new THREE.Vector2(0.09, 0.025),
new THREE.Vector2(0.105, 0.075),
new THREE.Vector2(0.095, 0.13),
new THREE.Vector2(0.085, 0.18),
new THREE.Vector2(0.072, 0.18),
new THREE.Vector2(0.082, 0.13),
new THREE.Vector2(0.09, 0.075),
new THREE.Vector2(0.065, 0.02),
new THREE.Vector2(0, 0.02)
];

const geometriaJarrito = new THREE.LatheGeometry(puntosJarrito, 24);
const cuerpoJarrito = new THREE.Mesh(geometriaJarrito, materialBarro);
jarrito.add(cuerpoJarrito);

// borde del jarrito
const geometriaBordeJarrito = new THREE.TorusGeometry(0.079, 0.009, 8, 24);
const bordeJarrito = new THREE.Mesh(geometriaBordeJarrito, materialBarroClaro);
bordeJarrito.position.set(0, 0.18, 0);
bordeJarrito.rotation.x = 1.570796;
jarrito.add(bordeJarrito);

// asa del jarrito
const geometriaAsaJarrito = new THREE.TorusGeometry(0.052, 0.012, 8, 20);
const asaJarrito = new THREE.Mesh(geometriaAsaJarrito, materialBarro);
asaJarrito.position.set(0.105, 0.105, 0);
asaJarrito.scale.set(0.8, 1, 1);
jarrito.add(asaJarrito);

// ponche del jarrito
const geometriaPoncheJarrito = new THREE.CylinderGeometry(0.074, 0.074, 0.008, 24);
const poncheJarrito = new THREE.Mesh(geometriaPoncheJarrito, materialPonche);
poncheJarrito.position.set(0, 0.15, 0);
jarrito.add(poncheJarrito);

// decoracion del jarrito
const geometriaLineaJarrito = new THREE.TorusGeometry(0.105, 0.005, 6, 24);
const lineaJarrito = new THREE.Mesh(geometriaLineaJarrito, materialCrema);
lineaJarrito.position.set(0, 0.075, 0);
lineaJarrito.rotation.x = 1.570796;
jarrito.add(lineaJarrito);

// puntos del jarrito
const geometriaPuntoJarrito = new THREE.SphereGeometry(0.008, 8, 6);

for (let i = 0; i < 12; i++) {
const angulo = i * 0.523599;
const punto = new THREE.Mesh(geometriaPuntoJarrito, materialCrema);
punto.position.set(Math.sin(angulo) * 0.1, 0.105, Math.cos(angulo) * 0.1);
jarrito.add(punto);
}

// jarrito 1
const jarrito1 = jarrito.clone();
jarrito1.position.set(-0.86, 0.865, -0.18);
jarrito1.rotation.y = 0.4;
grupo.add(jarrito1);

// jarrito 2
const jarrito2 = jarrito.clone();
jarrito2.position.set(-0.65, 0.865, 0.17);
jarrito2.rotation.y = -0.65;
grupo.add(jarrito2);

// jarrito 3
const jarrito3 = jarrito.clone();
jarrito3.position.set(0.78, 0.865, 0.25);
jarrito3.rotation.y = 0.6;
grupo.add(jarrito3);

// canasta
const canasta = new THREE.Group();

const puntosCanasta = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.16, 0),
new THREE.Vector2(0.19, 0.04),
new THREE.Vector2(0.23, 0.13),
new THREE.Vector2(0.25, 0.19),
new THREE.Vector2(0.225, 0.19),
new THREE.Vector2(0.205, 0.13),
new THREE.Vector2(0.165, 0.04),
new THREE.Vector2(0, 0.025)
];

const geometriaCanasta = new THREE.LatheGeometry(puntosCanasta, 32);
const cuerpoCanasta = new THREE.Mesh(geometriaCanasta, materialCanasta);
canasta.add(cuerpoCanasta);

// borde de la canasta
const geometriaBordeCanasta = new THREE.TorusGeometry(0.24, 0.017, 8, 32);
const bordeCanasta = new THREE.Mesh(geometriaBordeCanasta, materialCanastaOscura);
bordeCanasta.position.set(0, 0.19, 0);
bordeCanasta.rotation.x = 1.570796;
canasta.add(bordeCanasta);

// tejido horizontal
for (let i = 0; i < 5; i++) {
const geometriaTejido = new THREE.TorusGeometry(0.18 + i * 0.015, 0.008, 6, 32);
const tejido = new THREE.Mesh(geometriaTejido, materialCanastaOscura);
tejido.position.set(0, 0.035 + i * 0.035, 0);
tejido.rotation.x = 1.570796;
canasta.add(tejido);
}

// tejido vertical
for (let i = 0; i < 24; i++) {

const angulo = i * 0.261799;

const curvaTejido = new THREE.LineCurve3(
new THREE.Vector3(Math.sin(angulo) * 0.175, 0.025, Math.cos(angulo) * 0.175),
new THREE.Vector3(Math.sin(angulo) * 0.25, 0.19, Math.cos(angulo) * 0.25)
);

const geometriaTejidoVertical = new THREE.TubeGeometry(curvaTejido, 1, 0.007, 6, false);
const tejidoVertical = new THREE.Mesh(geometriaTejidoVertical, materialCanastaOscura);
canasta.add(tejidoVertical);

}

// asa de la canasta
const geometriaAsaCanasta = new THREE.TorusGeometry(0.235, 0.017, 8, 32, 3.141593);
const asaCanasta = new THREE.Mesh(geometriaAsaCanasta, materialCanastaOscura);
asaCanasta.position.set(0, 0.18, 0);
asaCanasta.scale.set(1, 1.15, 1);
canasta.add(asaCanasta);

// frutas
const geometriaFruta = new THREE.SphereGeometry(0.078, 16, 12);
const geometriaTallo = new THREE.CylinderGeometry(0.009, 0.009, 0.035, 8);
const geometriaHoja = new THREE.SphereGeometry(0.035, 10, 8);

const frutas = [
[-0.13, 0.17, 0.08, materialTejocote],
[0.02, 0.17, 0.12, materialGuayaba],
[0.13, 0.17, 0.04, materialManzana],
[-0.12, 0.18, -0.08, materialGuayaba],
[0.04, 0.18, -0.12, materialTejocote],
[0.12, 0.18, -0.08, materialGuayaba],
[-0.05, 0.28, 0.025, materialManzana],
[0.09, 0.27, 0.04, materialTejocote]
];

for (let i = 0; i < frutas.length; i++) {

const [x, y, z, material] = frutas[i];

const fruta = new THREE.Mesh(geometriaFruta, material);
fruta.position.set(x, y, z);
fruta.scale.set(1, 0.9, 1);
canasta.add(fruta);

const tallo = new THREE.Mesh(geometriaTallo, materialMaderaOscura);
tallo.position.set(x, y + 0.078, z);
tallo.rotation.z = 0.25;
canasta.add(tallo);

const hoja = new THREE.Mesh(geometriaHoja, materialVerde);
hoja.position.set(x + 0.025, y + 0.085, z);
hoja.scale.set(1, 0.18, 0.5);
hoja.rotation.z = 0.35;
canasta.add(hoja);

}

canasta.position.set(0.79, 0.865, -0.18);
grupo.add(canasta);

// plato de canela
const geometriaPlato = new THREE.CylinderGeometry(0.19, 0.16, 0.025, 32);
const platoCanela = new THREE.Mesh(geometriaPlato, materialCrema);
platoCanela.position.set(-0.88, 0.88, 0.25);
grupo.add(platoCanela);

// borde del plato
const geometriaBordePlato = new THREE.TorusGeometry(0.175, 0.009, 8, 32);
const bordePlato = new THREE.Mesh(geometriaBordePlato, materialBarro);
bordePlato.position.set(-0.88, 0.897, 0.25);
bordePlato.rotation.x = 1.570796;
grupo.add(bordePlato);

// ramas de canela
const geometriaCanela = new THREE.CylinderGeometry(0.022, 0.022, 0.24, 12);

for (let i = 0; i < 4; i++) {
const canela = new THREE.Mesh(geometriaCanela, materialCanela);
canela.position.set(-0.88 + i * 0.035 - 0.0525, 0.921, 0.25);
canela.rotation.z = 1.570796;
canela.rotation.y = 0.35;
grupo.add(canela);
}

// plato de cana
const platoCana = new THREE.Mesh(geometriaPlato, materialCrema);
platoCana.position.set(0.39, 0.892, 0.28);
grupo.add(platoCana);

const bordePlatoCana = new THREE.Mesh(geometriaBordePlato, materialBarro);
bordePlatoCana.position.set(0.39, 0.909, 0.28);
bordePlatoCana.rotation.x = 1.570796;
grupo.add(bordePlatoCana);

// canas
const geometriaCana = new THREE.CylinderGeometry(0.024, 0.024, 0.24, 12);

for (let i = 0; i < 4; i++) {

const cana = new THREE.Mesh(geometriaCana, materialCana);
cana.position.set(0.39, 0.937, 0.22 + i * 0.04);
cana.rotation.z = 1.570796;
cana.rotation.y = -0.25;
grupo.add(cana);

}

}
}