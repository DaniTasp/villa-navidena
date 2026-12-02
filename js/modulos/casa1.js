import * as THREE from 'three';
import {serie} from 'serie';

export class casa1 {
constructor(decoracion = true) {

this.casa1 = new THREE.Group();
const casa = this.casa1;

// materiales
const materialPared = new THREE.MeshBasicMaterial({color: 0xe4c398});
const materialMadera = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialTecho = new THREE.MeshBasicMaterial({color: 0x653d36});
const materialNieve = new THREE.MeshBasicMaterial({color: 0xf5f8ff});
const materialPuerta = new THREE.MeshBasicMaterial({color: 0x9c302e});
const materialPiedra = new THREE.MeshBasicMaterial({color: 0xaaa4a0});
const materialPiso = new THREE.MeshBasicMaterial({color: 0xa47750});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialCable = new THREE.MeshBasicMaterial({color: 0x193b25});
const materialVidrio = new THREE.MeshBasicMaterial({color: 0xffd477});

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
const geometriaBase = new THREE.BoxGeometry(4.3, 0.22, 3.7);
const base = new THREE.Mesh(geometriaBase, materialPiedra);
base.position.set(0, 0.11, 0);
casa.add(base);

// pared trasera
const geometriaParedTrasera = new THREE.BoxGeometry(3.7, 4.1, 0.15);
const paredTrasera = new THREE.Mesh(geometriaParedTrasera, materialPared);
paredTrasera.position.set(0, 2.25, -1.625);
casa.add(paredTrasera);

// pared delantera
const formaFrente = new THREE.Shape();
formaFrente.moveTo(-1.85, 0.2);
formaFrente.lineTo(-0.38, 0.2);
formaFrente.lineTo(-0.38, 1.665);
formaFrente.lineTo(0.38, 1.665);
formaFrente.lineTo(0.38, 0.2);
formaFrente.lineTo(1.85, 0.2);
formaFrente.lineTo(1.85, 4.3);
formaFrente.lineTo(-1.85, 4.3);
formaFrente.closePath();

// ventanas delanteras
const ventanasFrente = [
[-1.2, 1.25, 0.748, 0.99],
[1.2, 1.25, 0.748, 0.99],
[-1.05, 3.15, 0.88, 0.935],
[1.05, 3.15, 0.88, 0.935]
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
frente.position.set(0, 0, 1.55);
casa.add(frente);

// paredes laterales
const formaLateral = new THREE.Shape();
formaLateral.moveTo(-1.7, 0.2);
formaLateral.lineTo(1.7, 0.2);
formaLateral.lineTo(1.7, 4.3);
formaLateral.lineTo(-1.7, 4.3);
formaLateral.closePath();

if (decoracion) {
const huecoLateral = new THREE.Path();
huecoLateral.moveTo(-0.565, 0.775);
huecoLateral.lineTo(-0.565, 2.125);
huecoLateral.lineTo(0.565, 2.125);
huecoLateral.lineTo(0.565, 0.775);
huecoLateral.closePath();
formaLateral.holes.push(huecoLateral);
}

const geometriaLateral = new THREE.ExtrudeGeometry(formaLateral, {
depth: 0.15,
bevelEnabled: false
});

const paredIzq = new THREE.Mesh(geometriaLateral, materialPared);
paredIzq.position.set(-1.85, 0, 0);
paredIzq.rotation.y = -1.570796;
casa.add(paredIzq);

const paredDer = new THREE.Mesh(geometriaLateral, materialPared);
paredDer.position.set(1.85, 0, 0);
paredDer.rotation.y = 1.570796;
casa.add(paredDer);

// piso
const geometriaPiso = new THREE.BoxGeometry(3.7, 0.04, 3.1);
const piso = new THREE.Mesh(geometriaPiso, materialPiso);
piso.position.set(0, 0.24, 0);
casa.add(piso);

// tablas
const geometriaTabla = new THREE.BoxGeometry(0.008, 0.005, 3.1);

for (let i = 0; i < 12; i++) {
const tabla = new THREE.Mesh(geometriaTabla, materialMadera);
tabla.position.set(-1.65 + i * 0.3, 0.262, 0);
casa.add(tabla);
}

// techo interior
const geometriaTechoInterior = new THREE.BoxGeometry(3.7, 0.08, 3.1);
const techoInterior = new THREE.Mesh(geometriaTechoInterior, materialMadera);
techoInterior.position.set(0, 4.22, 0);
casa.add(techoInterior);

// atico delantero
const formaAtico = new THREE.Shape();
formaAtico.moveTo(-1.992, 4.225);
formaAtico.lineTo(1.992, 4.225);
formaAtico.lineTo(0, 5.95);
formaAtico.closePath();

if (decoracion) {
const huecoAtico = new THREE.Path();
huecoAtico.moveTo(-0.3175, 4.44);
huecoAtico.lineTo(-0.3175, 5.02);
huecoAtico.lineTo(0.3175, 5.02);
huecoAtico.lineTo(0.3175, 4.44);
huecoAtico.closePath();
formaAtico.holes.push(huecoAtico);
}

const geometriaAticoFrente = new THREE.ExtrudeGeometry(formaAtico, {
depth: 0.15,
bevelEnabled: false
});

const aticoFrente = new THREE.Mesh(geometriaAticoFrente, materialPared);
aticoFrente.position.set(0, 0, 1.55);
casa.add(aticoFrente);

// atico trasero
const formaAticoTrasero = new THREE.Shape();
formaAticoTrasero.moveTo(-1.992, 4.225);
formaAticoTrasero.lineTo(1.992, 4.225);
formaAticoTrasero.lineTo(0, 5.95);
formaAticoTrasero.closePath();

const geometriaAticoTrasero = new THREE.ExtrudeGeometry(formaAticoTrasero, {
depth: 0.15,
bevelEnabled: false
});

const aticoTrasero = new THREE.Mesh(geometriaAticoTrasero, materialPared);
aticoTrasero.position.set(0, 0, -1.7);
casa.add(aticoTrasero);

// techo izquierdo
const geometriaTecho = new THREE.BoxGeometry(2.8, 0.2, 3.9);
const techoIzq = new THREE.Mesh(geometriaTecho, materialTecho);
techoIzq.position.set(-1.1, 5.1, 0);
techoIzq.rotation.z = 0.64;
casa.add(techoIzq);

// techo derecho
const techoDer = new THREE.Mesh(geometriaTecho, materialTecho);
techoDer.position.set(1.1, 5.1, 0);
techoDer.rotation.z = -0.64;
casa.add(techoDer);

// nieve izquierda
const geometriaNieve = new THREE.BoxGeometry(2.8, 0.12, 3.95);
const nieveIzq = new THREE.Mesh(geometriaNieve, materialNieve);
nieveIzq.position.set(-1.1, 5.27, 0);
nieveIzq.rotation.z = 0.64;
casa.add(nieveIzq);

// nieve derecha
const nieveDer = new THREE.Mesh(geometriaNieve, materialNieve);
nieveDer.position.set(1.1, 5.27, 0);
nieveDer.rotation.z = -0.64;
casa.add(nieveDer);

// chimenea
const geometriaChimenea = new THREE.BoxGeometry(0.48, 1.25, 0.52);
const chimenea = new THREE.Mesh(geometriaChimenea, materialPiedra);
chimenea.position.set(1.12, 5.55, -0.65);
casa.add(chimenea);

// nieve chimenea
const geometriaNieveChimenea = new THREE.BoxGeometry(0.6, 0.14, 0.64);
const nieveChimenea = new THREE.Mesh(geometriaNieveChimenea, materialNieve);
nieveChimenea.position.set(1.12, 6.2, -0.65);
casa.add(nieveChimenea);

// marco izquierdo
const geometriaMarcoLateral = new THREE.BoxGeometry(0.07, 1.515, 0.17);
const marcoPuertaIzq = new THREE.Mesh(geometriaMarcoLateral, materialMadera);
marcoPuertaIzq.position.set(-0.395, 0.9575, 1.625);
casa.add(marcoPuertaIzq);

// marco derecho
const marcoPuertaDer = new THREE.Mesh(geometriaMarcoLateral, materialMadera);
marcoPuertaDer.position.set(0.395, 0.9575, 1.625);
casa.add(marcoPuertaDer);

// marco superior
const geometriaMarcoSuperior = new THREE.BoxGeometry(0.72, 0.07, 0.17);
const marcoPuertaSuperior = new THREE.Mesh(geometriaMarcoSuperior, materialMadera);
marcoPuertaSuperior.position.set(0, 1.68, 1.625);
casa.add(marcoPuertaSuperior);

// puerta
this.bisagra = new THREE.Group();
this.bisagra.position.set(-0.38, 0.94, 1.75);

const geometriaPuerta = new THREE.BoxGeometry(0.76, 1.45, 0.06);
const puerta = new THREE.Mesh(geometriaPuerta, materialPuerta);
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
escalon.position.set(0, 0.09, 2.01);
casa.add(escalon);

// ventanas
const ventanas = [
[-1.2, 1.25, 1.625, 0, 0.748, 0.99],
[1.2, 1.25, 1.625, 0, 0.748, 0.99],
[-1.05, 3.15, 1.625, 0, 0.88, 0.935],
[1.05, 3.15, 1.625, 0, 0.88, 0.935],
[0, 4.73, 1.625, 0, 0.605, 0.55]
];

if (decoracion) {
ventanas.push(
[-1.925, 1.45, 0, -1.570796, 1.1, 1.32],
[1.925, 1.45, 0, 1.570796, 1.1, 1.32]
);
}

for (let i = 0; i < ventanas.length; i++) {

const [x, y, z, rotacion, ancho, alto] = ventanas[i];
const ventana = new THREE.Group();

// marco
const formaMarco = new THREE.Shape();
formaMarco.moveTo(-ancho / 2 - 0.08, -alto / 2 - 0.08);
formaMarco.lineTo(ancho / 2 + 0.08, -alto / 2 - 0.08);
formaMarco.lineTo(ancho / 2 + 0.08, alto / 2 + 0.08);
formaMarco.lineTo(-ancho / 2 - 0.08, alto / 2 + 0.08);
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
const geometriaRepisa = new THREE.BoxGeometry(ancho + 0.19, 0.035, 0.23);
const repisa = new THREE.Mesh(geometriaRepisa, materialMadera);
repisa.position.set(0, -alto / 2 - 0.0975, 0);
ventana.add(repisa);

// cristal
const geometriaCristal = new THREE.PlaneGeometry(ancho + 0.01, alto + 0.01);
const cristal = new THREE.Mesh(geometriaCristal, decoracion ? materialCristal : materialVidrio);
cristal.position.set(0, 0, decoracion ? 0.025 : 0.085);
ventana.add(cristal);

// division vertical
const geometriaDivisionV = new THREE.BoxGeometry(0.04, alto, 0.12);
const divisionV = new THREE.Mesh(geometriaDivisionV, materialMadera);
divisionV.position.set(0, 0, 0);
ventana.add(divisionV);

// division horizontal izquierda
const geometriaDivisionH = new THREE.BoxGeometry(ancho / 2 - 0.02, 0.04, 0.12);
const divisionHIzq = new THREE.Mesh(geometriaDivisionH, materialMadera);
divisionHIzq.position.set(-ancho / 4 - 0.01, 0, 0);
ventana.add(divisionHIzq);

// division horizontal derecha
const divisionHDer = new THREE.Mesh(geometriaDivisionH, materialMadera);
divisionHDer.position.set(ancho / 4 + 0.01, 0, 0);
ventana.add(divisionHDer);

if (decoracion) {

// cortinero
const geometriaCortinero = new THREE.CylinderGeometry(0.015, 0.015, ancho + 0.16, 12);
const cortinero = new THREE.Mesh(geometriaCortinero, materialMadera);
cortinero.position.set(0, alto / 2 + 0.04, -0.11);
cortinero.rotation.z = 1.570796;
ventana.add(cortinero);

// extremo izquierdo
const geometriaExtremo = new THREE.SphereGeometry(0.022, 10, 8);
const extremoIzq = new THREE.Mesh(geometriaExtremo, materialMadera);
extremoIzq.position.set(-ancho / 2 - 0.08, alto / 2 + 0.04, -0.11);
ventana.add(extremoIzq);

// extremo derecho
const extremoDer = new THREE.Mesh(geometriaExtremo, materialMadera);
extremoDer.position.set(ancho / 2 + 0.08, alto / 2 + 0.04, -0.11);
ventana.add(extremoDer);

// tela plisada
const geometriaCortina = new THREE.PlaneGeometry(1, 1, 32, 24);
const posiciones = geometriaCortina.attributes.position;

for (let j = 0; j < posiciones.count; j++) {
const u = posiciones.getX(j) + 0.5;
const v = posiciones.getY(j) + 0.5;
const anchoTela = ancho * (0.13 + 0.27 * Math.pow(Math.abs(v * 2 - 1), 1.3));
const px = -ancho / 2 - 0.025 + u * anchoTela;
const py = -alto / 2 - 0.045 + v * (alto + 0.085);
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
const geometriaAmarre = new THREE.BoxGeometry(ancho * 0.15, 0.045, 0.035);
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

// viga horizontal
const geometriaVigaHorizontal = new THREE.BoxGeometry(4, 0.09, 0.05);
const vigaHorizontal = new THREE.Mesh(geometriaVigaHorizontal, materialMadera);
vigaHorizontal.position.set(0, 2.3, 1.71);
casa.add(vigaHorizontal);

// viga izquierda
const geometriaVigaVertical = new THREE.BoxGeometry(0.08, 4.1, 0.05);
const vigaIzq = new THREE.Mesh(geometriaVigaVertical, materialMadera);
vigaIzq.position.set(-1.92, 2.25, 1.71);
casa.add(vigaIzq);

// viga derecha
const vigaDer = new THREE.Mesh(geometriaVigaVertical, materialMadera);
vigaDer.position.set(1.92, 2.25, 1.71);
casa.add(vigaDer);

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
const geometriaCable = new THREE.BoxGeometry(2.8, 0.025, 0.025);
const cable1 = new THREE.Mesh(geometriaCable, materialCable);
cable1.position.set(-1.1, 5.01, 1.96);
cable1.rotation.z = 0.64;
casa.add(cable1);

// cable 2
const cable2 = new THREE.Mesh(geometriaCable, materialCable);
cable2.position.set(1.1, 5.01, 1.96);
cable2.rotation.z = -0.64;
casa.add(cable2);

// cable 3
const cable3 = new THREE.Mesh(geometriaCable, materialCable);
cable3.position.set(-1.1, 5.01, -1.96);
cable3.rotation.z = 0.64;
casa.add(cable3);

// cable 4
const cable4 = new THREE.Mesh(geometriaCable, materialCable);
cable4.position.set(1.1, 5.01, -1.96);
cable4.rotation.z = -0.64;
casa.add(cable4);

// cable 5
const geometriaCableLateral = new THREE.BoxGeometry(0.025, 0.025, 3.92);
const cable5 = new THREE.Mesh(geometriaCableLateral, materialCable);
cable5.position.set(-2.22, 4.18, 0);
casa.add(cable5);

// cable 6
const cable6 = new THREE.Mesh(geometriaCableLateral, materialCable);
cable6.position.set(2.22, 4.18, 0);
casa.add(cable6);

// serie delantera izquierda
for (let i = 0; i < 18; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-2.22 + i * 0.13, 4.18 + i * 0.097, 1.96);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie delantera derecha
for (let i = 0; i < 18; i++) {
const foco = focos[i % 4].clone();
foco.position.set(2.22 - i * 0.13, 4.18 + i * 0.097, 1.96);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie trasera izquierda
for (let i = 0; i < 18; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-2.22 + i * 0.13, 4.18 + i * 0.097, -1.96);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie trasera derecha
for (let i = 0; i < 18; i++) {
const foco = focos[i % 4].clone();
foco.position.set(2.22 - i * 0.13, 4.18 + i * 0.097, -1.96);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie lateral izquierda
for (let i = 0; i < 28; i++) {
const foco = focos[i % 4].clone();
foco.position.set(-2.22, 4.18, -1.82 + i * 0.135);
foco.rotation.z = 3.14;
foco.scale.set(0.65, 0.65, 0.65);
casa.add(foco);
}

// serie lateral derecha
for (let i = 0; i < 28; i++) {
const foco = focos[i % 4].clone();
foco.position.set(2.22, 4.18, -1.82 + i * 0.135);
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
new THREE.Vector3(-1.78, 2.65, -1.48),
new THREE.Vector3(0, 2.15, -1.48),
new THREE.Vector3(1.78, 2.65, -1.48)
);

const geometriaCableTrasero = new THREE.TubeGeometry(curvaTrasera, 32, 0.012, 6, false);
const cableTrasero = new THREE.Mesh(geometriaCableTrasero, materialCable);
this.interior.add(cableTrasero);

// cable interior delantero
const curvaDelantera = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(-1.78, 2.65, 1.48),
new THREE.Vector3(0, 2.15, 1.48),
new THREE.Vector3(1.78, 2.65, 1.48)
);

const geometriaCableDelantero = new THREE.TubeGeometry(curvaDelantera, 32, 0.012, 6, false);
const cableDelantero = new THREE.Mesh(geometriaCableDelantero, materialCable);
this.interior.add(cableDelantero);

// cable interior izquierdo
const curvaIzquierda = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(-1.78, 2.65, -1.48),
new THREE.Vector3(-1.78, 2.15, 0),
new THREE.Vector3(-1.78, 2.65, 1.48)
);

const geometriaCableIzquierdo = new THREE.TubeGeometry(curvaIzquierda, 32, 0.012, 6, false);
const cableIzquierdo = new THREE.Mesh(geometriaCableIzquierdo, materialCable);
this.interior.add(cableIzquierdo);

// cable interior derecho
const curvaDerecha = new THREE.QuadraticBezierCurve3(
new THREE.Vector3(1.78, 2.65, -1.48),
new THREE.Vector3(1.78, 2.15, 0),
new THREE.Vector3(1.78, 2.65, 1.48)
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
const cantidad = i < 2 ? 24 : 20;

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