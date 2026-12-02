import * as THREE from 'three';

export class tapizado {
constructor(tipo = 1) {

this.tapizado = new THREE.Group();
const grupo = this.tapizado;

// lienzo
const lienzo = document.createElement('canvas');
lienzo.width = 512;
lienzo.height = 512;

const dibujo = lienzo.getContext('2d');

// tapizado casa 1
if (tipo === 1) {

dibujo.fillStyle = '#e8d4ae';
dibujo.fillRect(0, 0, 512, 512);

dibujo.strokeStyle = '#b79a65';
dibujo.fillStyle = '#b79a65';
dibujo.lineWidth = 2;

for (let y = 0; y < 8; y++) {
for (let x = 0; x < 8; x++) {

dibujo.save();
dibujo.translate(32 + x * 64, 32 + y * 64);

dibujo.beginPath();
dibujo.moveTo(0, -25);
dibujo.quadraticCurveTo(-25, -8, 0, 10);
dibujo.quadraticCurveTo(25, -8, 0, -25);
dibujo.stroke();

dibujo.beginPath();
dibujo.moveTo(0, 10);
dibujo.quadraticCurveTo(-16, 18, 0, 27);
dibujo.quadraticCurveTo(16, 18, 0, 10);
dibujo.stroke();

dibujo.beginPath();
dibujo.arc(0, -8, 4, 0, 6.28);
dibujo.fill();

dibujo.restore();

}
}
}

// tapizado casa 2
if (tipo === 2) {

dibujo.fillStyle = '#e4c3a1';
dibujo.fillRect(0, 0, 512, 512);

const colores = [
'#bd896a',
'#b47d5e',
'#c69373',
'#ad7658'
];

for (let y = 0; y < 8; y++) {
for (let x = -1; x < 4; x++) {

dibujo.fillStyle = colores[(x + y + 4) % 4];
dibujo.fillRect(x * 128 + (y % 2) * 64 + 3, y * 64 + 3, 122, 58);

}
}
}

// tapizado casa 3
if (tipo === 3) {

dibujo.fillStyle = '#782631';
dibujo.fillRect(0, 0, 512, 512);

for (let y = 0; y < 8; y++) {
for (let x = 0; x < 8; x++) {

dibujo.save();
dibujo.translate(32 + x * 64, 32 + y * 64);

// hojas
dibujo.fillStyle = '#315b40';

for (let i = 0; i < 4; i++) {

dibujo.save();
dibujo.rotate(0.7854 + i * 1.5708);

dibujo.beginPath();
dibujo.moveTo(0, 0);
dibujo.quadraticCurveTo(-13, -12, 0, -26);
dibujo.quadraticCurveTo(13, -12, 0, 0);
dibujo.fill();

dibujo.restore();

}

// petalos
dibujo.fillStyle = '#c84949';

for (let i = 0; i < 6; i++) {

dibujo.save();
dibujo.rotate(i * 1.0472);

dibujo.beginPath();
dibujo.moveTo(0, 0);
dibujo.quadraticCurveTo(-10, -10, 0, -21);
dibujo.quadraticCurveTo(10, -10, 0, 0);
dibujo.fill();

dibujo.restore();

}

// centro
dibujo.fillStyle = '#d3ad60';

dibujo.beginPath();
dibujo.arc(0, 0, 5, 0, 6.28);
dibujo.fill();

// puntos
dibujo.beginPath();
dibujo.arc(-27, -27, 2, 0, 6.28);
dibujo.fill();

dibujo.restore();

}
}
}

// tapizado casa 4
if (tipo === 4) {

dibujo.fillStyle = '#eee5cf';
dibujo.fillRect(0, 0, 512, 512);

for (let y = 0; y < 8; y++) {
for (let x = 0; x < 8; x++) {

dibujo.save();
dibujo.translate(32 + x * 64, 32 + y * 64);

// tronco
dibujo.fillStyle = '#795039';
dibujo.fillRect(-4, 14, 8, 10);

// pino
dibujo.fillStyle = '#315b40';

dibujo.beginPath();
dibujo.moveTo(0, -24);
dibujo.lineTo(-12, -7);
dibujo.lineTo(-6, -7);
dibujo.lineTo(-17, 6);
dibujo.lineTo(-9, 6);
dibujo.lineTo(-22, 19);
dibujo.lineTo(22, 19);
dibujo.lineTo(9, 6);
dibujo.lineTo(17, 6);
dibujo.lineTo(6, -7);
dibujo.lineTo(12, -7);
dibujo.closePath();
dibujo.fill();

// estrella
dibujo.fillStyle = '#d3ad60';

dibujo.beginPath();
dibujo.moveTo(0, -30);
dibujo.lineTo(2, -26);
dibujo.lineTo(6, -25);
dibujo.lineTo(2, -23);
dibujo.lineTo(0, -19);
dibujo.lineTo(-2, -23);
dibujo.lineTo(-6, -25);
dibujo.lineTo(-2, -26);
dibujo.closePath();
dibujo.fill();

// puntos
dibujo.beginPath();
dibujo.arc(-26, -15, 2, 0, 6.28);
dibujo.fill();

dibujo.beginPath();
dibujo.arc(26, 15, 2, 0, 6.28);
dibujo.fill();

dibujo.restore();

}
}
}

// tapizado casa 5
if (tipo === 5) {

dibujo.fillStyle = '#254b36';
dibujo.fillRect(0, 0, 512, 512);

dibujo.fillStyle = '#d3ad60';

for (let y = 0; y < 8; y++) {
for (let x = 0; x < 8; x++) {

dibujo.save();
dibujo.translate(32 + x * 64, 32 + y * 64);

dibujo.beginPath();
dibujo.moveTo(0, -19);
dibujo.lineTo(4, -4);
dibujo.lineTo(19, 0);
dibujo.lineTo(4, 4);
dibujo.lineTo(0, 19);
dibujo.lineTo(-4, 4);
dibujo.lineTo(-19, 0);
dibujo.lineTo(-4, -4);
dibujo.closePath();
dibujo.fill();

dibujo.beginPath();
dibujo.arc(25, 25, 2, 0, 6.28);
dibujo.fill();

dibujo.restore();

}
}
}

// tapizado casa 6
if (tipo === 6) {

dibujo.fillStyle = '#e8d4ae';
dibujo.fillRect(0, 0, 512, 512);

for (let i = 0; i < 8; i++) {

dibujo.fillStyle = '#982b35';
dibujo.fillRect(i * 64, 0, 24, 512);

dibujo.fillStyle = '#d3ad60';
dibujo.fillRect(i * 64 + 28, 0, 2, 512);
dibujo.fillRect(i * 64 + 58, 0, 2, 512);

}
}

// textura del tapiz
this.texturaTapiz = new THREE.CanvasTexture(lienzo);
this.texturaTapiz.colorSpace = THREE.SRGBColorSpace;
this.texturaTapiz.wrapS = THREE.RepeatWrapping;
this.texturaTapiz.wrapT = THREE.RepeatWrapping;

// material del tapiz
this.materialTapiz = new THREE.MeshBasicMaterial({
map: this.texturaTapiz,
side: THREE.DoubleSide,
polygonOffset: true,
polygonOffsetFactor: -1,
polygonOffsetUnits: -1
});

// lienzo de madera
const lienzoMadera = document.createElement('canvas');
lienzoMadera.width = 512;
lienzoMadera.height = 512;

const madera = lienzoMadera.getContext('2d');

madera.fillStyle = '#795039';
madera.fillRect(0, 0, 512, 512);

// paneles de madera
for (let i = 0; i < 4; i++) {

madera.fillStyle = '#57392d';
madera.fillRect(i * 128 + 5, 15, 118, 482);

madera.fillStyle = '#926746';
madera.fillRect(i * 128 + 10, 20, 108, 472);

madera.strokeStyle = '#b18760';
madera.lineWidth = 3;
madera.strokeRect(i * 128 + 20, 35, 88, 442);

madera.strokeStyle = '#795039';
madera.lineWidth = 2;
madera.strokeRect(i * 128 + 25, 40, 78, 432);

}

// textura de madera
this.texturaMadera = new THREE.CanvasTexture(lienzoMadera);
this.texturaMadera.colorSpace = THREE.SRGBColorSpace;
this.texturaMadera.wrapS = THREE.RepeatWrapping;
this.texturaMadera.wrapT = THREE.RepeatWrapping;

// material de madera
this.materialMadera = new THREE.MeshBasicMaterial({
map: this.texturaMadera,
side: THREE.DoubleSide,
polygonOffset: true,
polygonOffsetFactor: -1,
polygonOffsetUnits: -1
});

// material de moldura
this.materialMoldura = new THREE.MeshBasicMaterial({
color: 0x57392d
});

// dimensiones
const grande = tipo === 1 || tipo === 3 || tipo === 5;

const ancho = grande ? 3.7 : 2.9;
const fondo = grande ? 3.1 : 2.5;
const altura = grande ? 4.18 : 2.73;
const alturaMadera = 0.42;

// paredes
const paredes = [
[ancho, 0, -fondo / 2 + 0.02, 0],
[ancho, 0, fondo / 2 - 0.02, 3.141593],
[fondo, -ancho / 2 + 0.02, 0, 1.570796],
[fondo, ancho / 2 - 0.02, 0, -1.570796]
];

for (let i = 0; i < paredes.length; i++) {

const [largo, x, z, rotacion] = paredes[i];

// forma de la pared
const forma = new THREE.Shape();

forma.moveTo(-largo / 2, 0.26);

if (i === 1) {

forma.lineTo(-0.38, 0.26);
forma.lineTo(-0.38, 1.665);
forma.lineTo(0.38, 1.665);
forma.lineTo(0.38, 0.26);

}

forma.lineTo(largo / 2, 0.26);
forma.lineTo(largo / 2, altura);
forma.lineTo(-largo / 2, altura);
forma.closePath();

// ventanas
let ventanas = [];

if (i === 1) {

ventanas = grande ? [
[-1.2, 1.25, 0.778, 1.02],
[1.2, 1.25, 0.778, 1.02],
[-1.05, 3.15, 0.91, 0.965],
[1.05, 3.15, 0.91, 0.965]
] : [
[-0.96, 1.25, 0.71, 0.93],
[0.96, 1.25, 0.71, 0.93]
];

}

if (i === 2 || i === 3) {

ventanas = grande ? [
[0, 1.45, 1.13, 1.35]
] : [
[0, 1.25, 0.93, 1.13]
];

}

// huecos
for (let j = 0; j < ventanas.length; j++) {

const [vx, vy, va, vh] = ventanas[j];

const hueco = new THREE.Path();
hueco.moveTo(vx - va / 2, vy - vh / 2);
hueco.lineTo(vx - va / 2, vy + vh / 2);
hueco.lineTo(vx + va / 2, vy + vh / 2);
hueco.lineTo(vx + va / 2, vy - vh / 2);
hueco.closePath();

forma.holes.push(hueco);

}

// papel tapiz
const geometriaTapiz = new THREE.ShapeGeometry(forma);
const uv = geometriaTapiz.attributes.uv;

for (let j = 0; j < uv.count; j++) {

uv.setXY(j, uv.getX(j) / 2, uv.getY(j) / 2);

}

uv.needsUpdate = true;

const paredTapizada = new THREE.Mesh(geometriaTapiz, this.materialTapiz);
paredTapizada.position.set(x, 0, z);
paredTapizada.rotation.y = rotacion;
grupo.add(paredTapizada);

// paneles
const paneles = new THREE.Group();

const tramos = i === 1 ? [
[-largo / 2, -0.38],
[0.38, largo / 2]
] : [
[-largo / 2, largo / 2]
];

for (let j = 0; j < tramos.length; j++) {

const [inicio, fin] = tramos[j];
const longitud = fin - inicio;
const centro = (inicio + fin) / 2;

// material del panel
const materialPanel = this.materialMadera.clone();
materialPanel.map = this.texturaMadera.clone();
materialPanel.map.repeat.set(longitud / 1.2, 1);
materialPanel.map.needsUpdate = true;

// panel de madera
const geometriaPanel = new THREE.PlaneGeometry(longitud, alturaMadera);
const panel = new THREE.Mesh(geometriaPanel, materialPanel);
panel.position.set(centro, 0.26 + alturaMadera / 2, 0.008);
paneles.add(panel);

// moldura superior
const geometriaMoldura = new THREE.BoxGeometry(longitud, 0.045, 0.035);
const moldura = new THREE.Mesh(geometriaMoldura, this.materialMoldura);
moldura.position.set(centro, 0.26 + alturaMadera, 0.018);
paneles.add(moldura);

// moldura inferior
const molduraInferior = new THREE.Mesh(geometriaMoldura, this.materialMoldura);
molduraInferior.position.set(centro, 0.2825, 0.018);
paneles.add(molduraInferior);

}

paneles.position.set(x, 0, z);
paneles.rotation.y = rotacion;
grupo.add(paneles);

}

}
}