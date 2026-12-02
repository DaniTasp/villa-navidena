import * as THREE from 'three';
import {serie} from 'serie';

export class casa2 {
constructor(decoracion = true) {

this.casa2 = new THREE.Group();
const casa = this.casa2;

// materiales
const materialPared = new THREE.MeshBasicMaterial({color: 0xb98459});
const materialMadera = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialTecho = new THREE.MeshBasicMaterial({color: 0x653d36});
const materialNieve = new THREE.MeshBasicMaterial({color: 0xf5f8ff});
const materialVidrio = new THREE.MeshBasicMaterial({color: 0xffd477});
const materialRojo = new THREE.MeshBasicMaterial({color: 0x9c302e});
const materialPiedra = new THREE.MeshBasicMaterial({color: 0xaaa4a0});
const materialPiso = new THREE.MeshBasicMaterial({color: 0xa47750});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialCable = new THREE.MeshBasicMaterial({color: 0x193b25});

const materialCristal = new THREE.MeshBasicMaterial({
color: 0xc9eaff,
transparent: true,
opacity: 0.12,
depthWrite: false,
side: THREE.DoubleSide
});

const materialCortina = new THREE.MeshBasicMaterial({
color: 0xa42330,
side: THREE.DoubleSide
});

const materialAmarre = new THREE.MeshBasicMaterial({
color: 0xd3ad60
});

// base
const geometriaBase = new THREE.BoxGeometry(3.5, 0.22, 3.1);
const base = new THREE.Mesh(geometriaBase, materialPiedra);
base.position.set(0, 0.11, 0);
casa.add(base);

// pared trasera
const geometriaParedTrasera = new THREE.BoxGeometry(2.9, 2.65, 0.15);
const paredTrasera = new THREE.Mesh(geometriaParedTrasera, materialPared);
paredTrasera.position.set(0, 1.525, -1.325);
casa.add(paredTrasera);

// pared delantera
const formaFrente = new THREE.Shape();
formaFrente.moveTo(-1.45, 0.2);
formaFrente.lineTo(-0.38, 0.2);
formaFrente.lineTo(-0.38, 1.665);
formaFrente.lineTo(0.38, 1.665);
formaFrente.lineTo(0.38, 0.2);
formaFrente.lineTo(1.45, 0.2);
formaFrente.lineTo(1.45, 2.85);
formaFrente.lineTo(-1.45, 2.85);
formaFrente.closePath();

// ventanas delanteras
const ventanasFrente = [
[-0.96, 1.25, 0.68, 0.9],
[0.96, 1.25, 0.68, 0.9]
];

if (decoracion) {
for (let i = 0; i < ventanasFrente.length; i++) {
const [x, y, ancho, alto] = ventanasFrente[i];
const hueco = new THREE.Path();
hueco.moveTo(x - ancho / 2 - 0.015, y - alto / 2 - 0.015);
hueco.lineTo(x - ancho / 2 - 0.015, y + alto / 2 + 0.015);
hueco.lineTo(x + ancho / 2 + 0.015, y + alto / 2 + 0.015);
hueco.lineTo(x + ancho / 2 + 0.015, y - alto / 2 - 0.015);
hueco.closePath();
formaFrente.holes.push(hueco);
}
}

const geometriaFrente = new THREE.ExtrudeGeometry(formaFrente, {
depth: 0.15,
bevelEnabled: false
});

const frente = new THREE.Mesh(geometriaFrente, materialPared);
frente.position.set(0, 0, 1.25);
casa.add(frente);

// paredes laterales
const formaLateral = new THREE.Shape();
formaLateral.moveTo(-1.4, 0.2);
formaLateral.lineTo(1.4, 0.2);
formaLateral.lineTo(1.4, 2.85);
formaLateral.lineTo(-1.4, 2.85);
formaLateral.closePath();

if (decoracion) {
const huecoLateral = new THREE.Path();
huecoLateral.moveTo(-0.465, 0.685);
huecoLateral.lineTo(-0.465, 1.815);
huecoLateral.lineTo(0.465, 1.815);
huecoLateral.lineTo(0.465, 0.685);
huecoLateral.closePath();
formaLateral.holes.push(huecoLateral);
}

const geometriaLateral = new THREE.ExtrudeGeometry(formaLateral, {
depth: 0.15,
bevelEnabled: false
});

// pared izquierda
const paredIzq = new THREE.Mesh(geometriaLateral, materialPared);
paredIzq.position.set(-1.45, 0, 0);
paredIzq.rotation.y = -1.570796;
casa.add(paredIzq);

// pared derecha
const paredDer = new THREE.Mesh(geometriaLateral, materialPared);
paredDer.position.set(1.45, 0, 0);
paredDer.rotation.y = 1.570796;
casa.add(paredDer);

// piso
const geometriaPiso = new THREE.BoxGeometry(2.9, 0.04, 2.5);
const piso = new THREE.Mesh(geometriaPiso, materialPiso);
piso.position.set(0, 0.24, 0);
casa.add(piso);

// tablas
const geometriaTabla = new THREE.BoxGeometry(0.008, 0.005, 2.5);

for (let i = 0; i < 9; i++) {
const tabla = new THREE.Mesh(geometriaTabla, materialMadera);
tabla.position.set(-1.2 + i * 0.3, 0.262, 0);
casa.add(tabla);
}

// techo interior
const geometriaTechoInterior = new THREE.BoxGeometry(2.9, 0.08, 2.5);
const techoInterior = new THREE.Mesh(geometriaTechoInterior, materialMadera);
techoInterior.position.set(0, 2.77, 0);
casa.add(techoInterior);

// atico delantero
const formaAtico = new THREE.Shape();
formaAtico.moveTo(-1.602, 2.85);
formaAtico.lineTo(1.602, 2.85);
formaAtico.lineTo(0, 4.17);
formaAtico.closePath();

if (decoracion) {
const huecoAtico = new THREE.Path();
huecoAtico.moveTo(-0.29, 3.015);
huecoAtico.lineTo(-0.29, 3.545);
huecoAtico.lineTo(0.29, 3.545);
huecoAtico.lineTo(0.29, 3.015);
huecoAtico.closePath();
formaAtico.holes.push(huecoAtico);
}

const geometriaAticoFrente = new THREE.ExtrudeGeometry(formaAtico, {
depth: 0.15,
bevelEnabled: false
});

const aticoFrente = new THREE.Mesh(geometriaAticoFrente, materialPared);
aticoFrente.position.set(0, 0, 1.25);
casa.add(aticoFrente);

// atico trasero
const formaAticoTrasero = new THREE.Shape();
formaAticoTrasero.moveTo(-1.602, 2.85);
formaAticoTrasero.lineTo(1.602, 2.85);
formaAticoTrasero.lineTo(0, 4.17);
formaAticoTrasero.closePath();

const geometriaAticoTrasero = new THREE.ExtrudeGeometry(formaAticoTrasero, {
depth: 0.15,
bevelEnabled: false
});

const aticoTrasero = new THREE.Mesh(geometriaAticoTrasero, materialPared);
aticoTrasero.position.set(0, 0, -1.4);
casa.add(aticoTrasero);

// techo izquierdo
const geometriaTecho = new THREE.BoxGeometry(2.28, 0.22, 3.3);
const techoIzq = new THREE.Mesh(geometriaTecho, materialTecho);
techoIzq.position.set(-0.915, 3.536, 0);
techoIzq.rotation.z = 0.64;
casa.add(techoIzq);

// techo derecho
const techoDer = new THREE.Mesh(geometriaTecho, materialTecho);
techoDer.position.set(0.915, 3.536, 0);
techoDer.rotation.z = -0.64;
casa.add(techoDer);

// nieve izquierda
const geometriaNieve = new THREE.BoxGeometry(2.28, 0.13, 3.34);
const nieveIzq = new THREE.Mesh(geometriaNieve, materialNieve);
nieveIzq.position.set(-0.915, 3.706, 0);
nieveIzq.rotation.z = 0.64;
casa.add(nieveIzq);

// nieve derecha
const nieveDer = new THREE.Mesh(geometriaNieve, materialNieve);
nieveDer.position.set(0.915, 3.706, 0);
nieveDer.rotation.z = -0.64;
casa.add(nieveDer);

// chimenea
const geometriaChimenea = new THREE.BoxGeometry(0.48, 1.25, 0.52);
const chimenea = new THREE.Mesh(geometriaChimenea, materialPiedra);
chimenea.position.set(0.9, 4, -0.65);
casa.add(chimenea);

// nieve chimenea
const geometriaNieveChimenea = new THREE.BoxGeometry(0.6, 0.14, 0.64);
const nieveChimenea = new THREE.Mesh(geometriaNieveChimenea, materialNieve);
nieveChimenea.position.set(0.9, 4.65, -0.65);
casa.add(nieveChimenea);

// marco izquierdo
const geometriaMarcoLateral = new THREE.BoxGeometry(0.07, 1.515, 0.17);
const marcoPuertaIzq = new THREE.Mesh(geometriaMarcoLateral, materialMadera);
marcoPuertaIzq.position.set(-0.395, 0.9575, 1.325);
casa.add(marcoPuertaIzq);

// marco derecho
const marcoPuertaDer = new THREE.Mesh(geometriaMarcoLateral, materialMadera);
marcoPuertaDer.position.set(0.395, 0.9575, 1.325);
casa.add(marcoPuertaDer);

// marco superior
const geometriaMarcoSuperior = new THREE.BoxGeometry(0.72, 0.07, 0.17);
const marcoPuertaSuperior = new THREE.Mesh(geometriaMarcoSuperior, materialMadera);
marcoPuertaSuperior.position.set(0, 1.68, 1.325);
casa.add(marcoPuertaSuperior);

// puerta
this.bisagra = new THREE.Group();
this.bisagra.position.set(-0.38, 0.94, 1.45);

const geometriaPuerta = new THREE.BoxGeometry(0.76, 1.45, 0.06);
const puerta = new THREE.Mesh(geometriaPuerta, materialRojo);
puerta.position.set(0.38, 0, 0);
this.bisagra.add(puerta);
casa.add(this.bisagra);

// perilla exterior
const geometriaPerilla = new THREE.SphereGeometry(0.045, 12, 8);
const perilla = new THREE.Mesh(geometriaPerilla, materialDorado);
perilla.position.set(0.65, 0, 0.065);
this.bisagra.add(perilla);

// perilla interior
const perillaInterior = new THREE.Mesh(geometriaPerilla, materialDorado);
perillaInterior.position.set(0.65, 0, -0.065);
this.bisagra.add(perillaInterior);

// escalon
const geometriaEscalon = new THREE.BoxGeometry(1.3, 0.18, 0.55);
const escalon = new THREE.Mesh(geometriaEscalon, materialPiedra);
escalon.position.set(0, 0.09, 1.71);
casa.add(escalon);

// ventanas
const ventanas = [
[-0.96, 1.25, 1.325, 0, 0.68, 0.9],
[0.96, 1.25, 1.325, 0, 0.68, 0.9],
[0, 3.28, 1.325, 0, 0.55, 0.5]
];

if (decoracion) {
ventanas.push(
[-1.525, 1.25, 0, -1.570796, 0.9, 1.1],
[1.525, 1.25, 0, 1.570796, 0.9, 1.1]
);
}

for (let i = 0; i < ventanas.length; i++) {

const [x, y, z, rotacion, ancho, alto] = ventanas[i];
const ventana = new THREE.Group();

// marco
const formaMarco = new THREE.Shape();
formaMarco.moveTo(-ancho / 2 - 0.07, -alto / 2 - 0.07);
formaMarco.lineTo(ancho / 2 + 0.07, -alto / 2 - 0.07);
formaMarco.lineTo(ancho / 2 + 0.07, alto / 2 + 0.07);
formaMarco.lineTo(-ancho / 2 - 0.07, alto / 2 + 0.07);
formaMarco.closePath();

const huecoMarco = new THREE.Path();
huecoMarco.moveTo(-ancho / 2, -alto / 2);
huecoMarco.lineTo(-ancho / 2, alto / 2);
huecoMarco.lineTo(ancho / 2, alto / 2);
huecoMarco.lineTo(ancho / 2, -alto / 2);
huecoMarco.closePath();
formaMarco.holes.push(huecoMarco);

const geometriaMarco = new THREE.ExtrudeGeometry(formaMarco, {
depth: 0.19,
bevelEnabled: false
});

const marco = new THREE.Mesh(geometriaMarco, materialMadera);
marco.position.set(0, 0, -0.095);
ventana.add(marco);

// repisa
const geometriaRepisa = new THREE.BoxGeometry(ancho + 0.17, 0.035, 0.21);
const repisa = new THREE.Mesh(geometriaRepisa, materialMadera);
repisa.position.set(0, -alto / 2 - 0.0875, 0);
ventana.add(repisa);

// cristal
const geometriaCristal = new THREE.PlaneGeometry(ancho + 0.01, alto + 0.01);
const cristal = new THREE.Mesh(geometriaCristal, decoracion ? materialCristal : materialVidrio);
cristal.position.set(0, 0, decoracion ? 0.025 : 0.085);
ventana.add(cristal);

// division vertical
const geometriaDivisionV = new THREE.BoxGeometry(0.035, alto, 0.12);
const divisionV = new THREE.Mesh(geometriaDivisionV, materialMadera);
divisionV.position.set(0, 0, 0);
ventana.add(divisionV);

// division horizontal izquierda
const geometriaDivisionH = new THREE.BoxGeometry(ancho / 2 - 0.0175, 0.035, 0.12);
const divisionHIzq = new THREE.Mesh(geometriaDivisionH, materialMadera);
divisionHIzq.position.set(-ancho / 4 - 0.00875, 0, 0);
ventana.add(divisionHIzq);

// division horizontal derecha
const divisionHDer = new THREE.Mesh(geometriaDivisionH, materialMadera);
divisionHDer.position.set(ancho / 4 + 0.00875, 0, 0);
ventana.add(divisionHDer);

if (decoracion) {

// cortinero
const geometriaCortinero = new THREE.CylinderGeometry(0.015, 0.015, ancho + 0.14, 12);
const cortinero = new THREE.Mesh(geometriaCortinero, materialMadera);
cortinero.position.set(0, alto / 2 + 0.035, -0.11);
cortinero.rotation.z = 1.570796;
ventana.add(cortinero);

// extremo izquierdo
const geometriaExtremo = new THREE.SphereGeometry(0.022, 10, 8);
const extremoIzq = new THREE.Mesh(geometriaExtremo, materialMadera);
extremoIzq.position.set(-ancho / 2 - 0.07, alto / 2 + 0.035, -0.11);
ventana.add(extremoIzq);

// extremo derecho
const extremoDer = new THREE.Mesh(geometriaExtremo, materialMadera);
extremoDer.position.set(ancho / 2 + 0.07, alto / 2 + 0.035, -0.11);
ventana.add(extremoDer);

// tela plisada
const geometriaCortina = new THREE.PlaneGeometry(1, 1, 32, 24);
const posiciones = geometriaCortina.attributes.position;

for (let j = 0; j < posiciones.count; j++) {
const u = posiciones.getX(j) + 0.5;
const v = posiciones.getY(j) + 0.5;
const anchoTela = ancho * (0.13 + 0.27 * Math.pow(Math.abs(v * 2 - 1), 1.3));
const px = -ancho / 2 - 0.025 + u * anchoTela;
const py = -alto / 2 - 0.045 + v * (alto + 0.08);
const pz = Math.sin(u * 31.416) * 0.012;
posiciones.setXYZ(j, px, py, pz);
}

posiciones.needsUpdate = true;
geometriaCortina.computeVertexNormals();
geometriaCortina.computeBoundingBox();
geometriaCortina.computeBoundingSphere();

// cortina izquierda
const cortinaIzq = new THREE.Mesh(geometriaCortina, materialCortina);
cortinaIzq.position.set(0, 0, -0.11);
ventana.add(cortinaIzq);

// cortina derecha
const cortinaDer = new THREE.Mesh(geometriaCortina, materialCortina);
cortinaDer.position.set(0, 0, -0.11);
cortinaDer.scale.x = -1;
ventana.add(cortinaDer);

// amarre izquierdo
const geometriaAmarre = new THREE.BoxGeometry(ancho * 0.15, 0.04, 0.035);
const amarreIzq = new THREE.Mesh(geometriaAmarre, materialAmarre);
amarreIzq.position.set(-ancho / 2 - 0.025 + ancho * 0.065, 0, -0.11);
ventana.add(amarreIzq);

// amarre derecho
const amarreDer = new THREE.Mesh(geometriaAmarre, materialAmarre);
amarreDer.position.set(ancho / 2 + 0.025 - ancho * 0.065, 0, -0.11);
ventana.add(amarreDer);

}

ventana.position.set(x, y, z);
ventana.rotation.y = rotacion;
casa.add(ventana);

}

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

// cable 1
const geometriaCable = new THREE.BoxGeometry(2.28, 0.025, 0.025);
const cable1 = new THREE.Mesh(geometriaCable, materialCable);
cable1.position.set(-0.915, 3.45, 1.66);
cable1.rotation.z = 0.64;
casa.add(cable1);

// cable 2
const cable2 = new THREE.Mesh(geometriaCable, materialCable);
cable2.position.set(0.915, 3.45, 1.66);
cable2.rotation.z = -0.64;
casa.add(cable2);

// cable 3
const cable3 = new THREE.Mesh(geometriaCable, materialCable);
cable3.position.set(-0.915, 3.45, -1.66);
cable3.rotation.z = 0.64;
casa.add(cable3);

// cable 4
const cable4 = new THREE.Mesh(geometriaCable, materialCable);
cable4.position.set(0.915, 3.45, -1.66);
cable4.rotation.z = -0.64;
casa.add(cable4);

// cable 5
const geometriaCableLateral = new THREE.BoxGeometry(0.025, 0.025, 3.32);
const cable5 = new THREE.Mesh(geometriaCableLateral, materialCable);
cable5.position.set(-1.83, 2.77, 0);
casa.add(cable5);

// cable 6
const cable6 = new THREE.Mesh(geometriaCableLateral, materialCable);
cable6.position.set(1.83, 2.77, 0);
casa.add(cable6);

// serie delantera izquierda
for (let i = 0; i < 15; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-1.83 + i * 0.13, 2.77 + i * 0.097, 1.66);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie delantera derecha
for (let i = 0; i < 15; i++) {
const foco = focos[i % 4].clone();
foco.position.set(1.83 - i * 0.13, 2.77 + i * 0.097, 1.66);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie trasera izquierda
for (let i = 0; i < 15; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-1.83 + i * 0.13, 2.77 + i * 0.097, -1.66);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie trasera derecha
for (let i = 0; i < 15; i++) {
const foco = focos[i % 4].clone();
foco.position.set(1.83 - i * 0.13, 2.77 + i * 0.097, -1.66);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie lateral izquierda
for (let i = 0; i < 24; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-1.83, 2.77, -1.52 + i * 0.132);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie lateral derecha
for (let i = 0; i < 24; i++) {
const foco = focos[i % 4].clone();
foco.position.set(1.83, 2.77, -1.52 + i * 0.132);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// interior
this.interior = new THREE.Group();
casa.add(this.interior);

if (decoracion) {

// cable interior trasero
const curvaTrasera = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(-1.38, 2.45, -1.18),
new THREE.Vector3(0, 2.05, -1.18),
new THREE.Vector3(1.38, 2.45, -1.18)
);

const geometriaCableTrasero = new THREE.TubeGeometry(curvaTrasera, 32, 0.012, 6, false);
const cableTrasero = new THREE.Mesh(geometriaCableTrasero, materialCable);
this.interior.add(cableTrasero);

// cable interior delantero
const curvaDelantera = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(-1.38, 2.45, 1.18),
new THREE.Vector3(0, 2.05, 1.18),
new THREE.Vector3(1.38, 2.45, 1.18)
);

const geometriaCableDelantero = new THREE.TubeGeometry(curvaDelantera, 32, 0.012, 6, false);
const cableDelantero = new THREE.Mesh(geometriaCableDelantero, materialCable);
this.interior.add(cableDelantero);

// cable interior izquierdo
const curvaIzquierda = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(-1.38, 2.45, -1.18),
new THREE.Vector3(-1.38, 2.05, 0),
new THREE.Vector3(-1.38, 2.45, 1.18)
);

const geometriaCableIzquierdo = new THREE.TubeGeometry(curvaIzquierda, 32, 0.012, 6, false);
const cableIzquierdo = new THREE.Mesh(geometriaCableIzquierdo, materialCable);
this.interior.add(cableIzquierdo);

// cable interior derecho
const curvaDerecha = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(1.38, 2.45, -1.18),
new THREE.Vector3(1.38, 2.05, 0),
new THREE.Vector3(1.38, 2.45, 1.18)
);

const geometriaCableDerecho = new THREE.TubeGeometry(curvaDerecha, 32, 0.012, 6, false);
const cableDerecho = new THREE.Mesh(geometriaCableDerecho, materialCable);
this.interior.add(cableDerecho);

// focos interiores
const focosInterior = [
new serie(0xff2424, false).serie,
new serie(0x24ff49, false).serie,
new serie(0xffe52c, false).serie,
new serie(0x2584ff, false).serie
];

const curvas = [
curvaTrasera,
curvaDelantera,
curvaIzquierda,
curvaDerecha
];

for (let i = 0; i < curvas.length; i++) {
const cantidad = i < 2 ? 20 : 16;

for (let j = 0; j < cantidad; j++) {
const punto = curvas[i].getPoint((j + 0.5) / cantidad);
const foco = focosInterior[j % 4].clone();
foco.position.copy(punto);
foco.rotation.z = 3.14;
foco.scale.set(0.5, 0.5, 0.5);
this.interior.add(foco);
}
}

}

}
}