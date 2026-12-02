import * as THREE from 'three';
import {esfera} from 'esfera';
import {nochebuena} from 'nochebuena';
import {pinata} from 'pinata';

export class casa6Pinos {
constructor() {

this.casa6Pinos = new THREE.Group();
const grupo = this.casa6Pinos;

// materiales
const materialVerde = new THREE.MeshBasicMaterial({color: 0x25563a});
const materialVerdeClaro = new THREE.MeshBasicMaterial({color: 0x306744});
const materialVerdeOscuro = new THREE.MeshBasicMaterial({color: 0x193e2c});
const materialTronco = new THREE.MeshBasicMaterial({color: 0x795039});
const materialTierra = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialBarro = new THREE.MeshBasicMaterial({color: 0xb96036});
const materialBarroClaro = new THREE.MeshBasicMaterial({color: 0xd38a51});
const materialBarroOscuro = new THREE.MeshBasicMaterial({color: 0x843c20});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialDoradoClaro = new THREE.MeshBasicMaterial({color: 0xffd477});
const materialRojo = new THREE.MeshBasicMaterial({color: 0xb72e40});
const materialAzul = new THREE.MeshBasicMaterial({color: 0x267bb5});
const materialMorado = new THREE.MeshBasicMaterial({color: 0x843b98});
const materialRosa = new THREE.MeshBasicMaterial({color: 0xd64d82});
const materialAmarillo = new THREE.MeshBasicMaterial({color: 0xefad20});
const materialCrema = new THREE.MeshBasicMaterial({color: 0xfff5e9});
const materialCable = new THREE.MeshBasicMaterial({color: 0x193b25});

// pino
const pino = new THREE.Group();

// maceta
const puntosMaceta = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.18, 0),
new THREE.Vector2(0.19, 0.025),
new THREE.Vector2(0.23, 0.22),
new THREE.Vector2(0.25, 0.24),
new THREE.Vector2(0.25, 0.29),
new THREE.Vector2(0.215, 0.29),
new THREE.Vector2(0.215, 0.24),
new THREE.Vector2(0.16, 0.035),
new THREE.Vector2(0, 0.035)
];

const geometriaMaceta = new THREE.LatheGeometry(puntosMaceta, 32);
const maceta = new THREE.Mesh(geometriaMaceta, materialBarro);
pino.add(maceta);

// borde
const geometriaBorde = new THREE.TorusGeometry(0.233, 0.018, 10, 32);
const borde = new THREE.Mesh(geometriaBorde, materialBarroClaro);
borde.position.set(0, 0.29, 0);
borde.rotation.x = 1.57;
pino.add(borde);

// base
const geometriaBase = new THREE.CylinderGeometry(0.185, 0.17, 0.025, 32);
const base = new THREE.Mesh(geometriaBase, materialBarroOscuro);
base.position.set(0, 0.014, 0);
pino.add(base);

// tierra
const geometriaTierra = new THREE.CircleGeometry(0.215, 32);
const tierra = new THREE.Mesh(geometriaTierra, materialTierra);
tierra.position.set(0, 0.255, 0);
tierra.rotation.x = -1.57;
pino.add(tierra);

// anillos
const geometriaAnillo1 = new THREE.TorusGeometry(0.211, 0.006, 8, 32);
const anillo1 = new THREE.Mesh(geometriaAnillo1, materialCrema);
anillo1.position.set(0, 0.125, 0);
anillo1.rotation.x = 1.57;
pino.add(anillo1);

const geometriaAnillo2 = new THREE.TorusGeometry(0.225, 0.006, 8, 32);
const anillo2 = new THREE.Mesh(geometriaAnillo2, materialCrema);
anillo2.position.set(0, 0.195, 0);
anillo2.rotation.x = 1.57;
pino.add(anillo2);

// rombos
const geometriaRombo = new THREE.BoxGeometry(0.035, 0.035, 0.008);

for (let i = 0; i < 16; i++) {
const angulo = i * 0.392699;
const rombo = new THREE.Mesh(geometriaRombo, materialCrema);
rombo.position.set(Math.sin(angulo) * 0.22, 0.16, Math.cos(angulo) * 0.22);
rombo.rotation.y = angulo;
rombo.rotateZ(0.785398);
pino.add(rombo);
}

// tronco
const geometriaTronco = new THREE.CylinderGeometry(0.065, 0.085, 0.36, 16);
const tronco = new THREE.Mesh(geometriaTronco, materialTronco);
tronco.position.set(0, 0.43, 0);
pino.add(tronco);

// follaje inferior
const geometriaFollaje1 = new THREE.ConeGeometry(0.49, 0.85, 24);
const follaje1 = new THREE.Mesh(geometriaFollaje1, materialVerdeOscuro);
follaje1.position.set(0, 0.945, 0);
pino.add(follaje1);

// follaje medio
const geometriaFollaje2 = new THREE.ConeGeometry(0.425, 0.8, 24);
const follaje2 = new THREE.Mesh(geometriaFollaje2, materialVerde);
follaje2.position.set(0, 1.22, 0);
follaje2.rotation.y = 0.13;
pino.add(follaje2);

// follaje superior
const geometriaFollaje3 = new THREE.ConeGeometry(0.335, 0.7, 24);
const follaje3 = new THREE.Mesh(geometriaFollaje3, materialVerdeOscuro);
follaje3.position.set(0, 1.49, 0);
pino.add(follaje3);

// copa
const geometriaCopa = new THREE.ConeGeometry(0.245, 0.65, 24);
const copa = new THREE.Mesh(geometriaCopa, materialVerdeClaro);
copa.position.set(0, 1.745, 0);
copa.rotation.y = 0.13;
pino.add(copa);

// serie
const puntosSerie = [];

for (let i = 0; i <= 240; i++) {
const avance = i / 240;
const angulo = avance * 37.699112;
const altura = 0.58 + avance * 1.36;

let radio = 0;

if (altura >= 0.52 && altura <= 1.37) {
radio = Math.max(radio, 0.49 * (1.37 - altura) / 0.85);
}

if (altura >= 0.82 && altura <= 1.62) {
radio = Math.max(radio, 0.425 * (1.62 - altura) / 0.8);
}

if (altura >= 1.14 && altura <= 1.84) {
radio = Math.max(radio, 0.335 * (1.84 - altura) / 0.7);
}

if (altura >= 1.42 && altura <= 2.07) {
radio = Math.max(radio, 0.245 * (2.07 - altura) / 0.65);
}

radio = radio + 0.025;

puntosSerie.push(new THREE.Vector3(
Math.sin(angulo) * radio,
altura,
Math.cos(angulo) * radio
));
}

const curvaSerie = new THREE.CatmullRomCurve3(puntosSerie);
const geometriaSerie = new THREE.TubeGeometry(curvaSerie, 240, 0.008, 6, false);
const serie = new THREE.Mesh(geometriaSerie, materialCable);
pino.add(serie);

// colores
const colores = [
0xff3434,
0xffdf35,
0x39ed65,
0x398dff,
0xff55c8,
0xffa532
];

const materialesFocos = [];
const materialesBrillo = [];

for (let i = 0; i < colores.length; i++) {
const materialFoco = new THREE.MeshBasicMaterial({
color: colores[i]
});

const materialBrillo = new THREE.MeshBasicMaterial({
color: colores[i],
transparent: true,
opacity: 0.18,
depthWrite: false,
blending: THREE.AdditiveBlending
});

materialesFocos.push(materialFoco);
materialesBrillo.push(materialBrillo);
}

// focos
const geometriaFoco = new THREE.SphereGeometry(0.021, 10, 8);
const geometriaBrillo = new THREE.SphereGeometry(0.039, 8, 6);

for (let i = 0; i < 108; i++) {
const punto = curvaSerie.getPointAt(i / 107);

const foco = new THREE.Mesh(geometriaFoco, materialesFocos[i % 6]);
foco.position.copy(punto);
foco.scale.set(0.85, 1.15, 0.85);
pino.add(foco);

const brillo = new THREE.Mesh(geometriaBrillo, materialesBrillo[i % 6]);
brillo.position.copy(punto);
pino.add(brillo);
}

// pino de nochebuena
const pino1 = pino.clone();

// bracteas
const flor = new nochebuena();

flor.nochebuena.position.set(0, 2.17, 0.015);
flor.nochebuena.scale.set(0.43, 0.43, 0.43);
flor.nochebuena.rotation.set(0, 0, 0);
pino1.add(flor.nochebuena);

// tallo
const geometriaTallo = new THREE.CylinderGeometry(0.025, 0.035, 0.17, 12);
const tallo = new THREE.Mesh(geometriaTallo, materialVerdeOscuro);
tallo.position.set(0, 2.085, 0);
pino1.add(tallo);

pino1.position.set(-0.92, 0, -0.53);
pino1.scale.set(0.78, 0.78, 0.78);
pino1.rotation.y = 0.15;
grupo.add(pino1);

// pino de esfera
const pino2 = pino.clone();

// esfera
const esferaPunta = new esfera();

esferaPunta.esfera.position.set(0, 2.23, 0);
esferaPunta.esfera.scale.set(0.52, 0.52, 0.52);
esferaPunta.esfera.rotation.y = 0;
pino2.add(esferaPunta.esfera);

pino2.position.set(0, 0, -0.63);
pino2.scale.set(0.98, 0.98, 0.98);
grupo.add(pino2);

// pino de pinata
const pino3 = pino.clone();

// pinata
const pinataPunta = new pinata(
0x843b98,
0xffcf24,
0xf34285,
0x19b5d4,
0x269c61,
0xe52d36
);

pinataPunta.pinata.updateMatrixWorld(true);

const limitesPinata = new THREE.Box3().setFromObject(pinataPunta.pinata);
const centroPinata = limitesPinata.getCenter(new THREE.Vector3());

pinataPunta.pinata.position.sub(centroPinata);

const adornoPinata = new THREE.Group();
adornoPinata.add(pinataPunta.pinata);
adornoPinata.scale.set(0.24, 0.24, 0.24);
adornoPinata.position.set(0, 2.2, 0);
adornoPinata.rotation.y = 0.15;
pino3.add(adornoPinata);

pino3.position.set(0.92, 0, -0.53);
pino3.scale.set(0.78, 0.78, 0.78);
pino3.rotation.y = -0.15;
grupo.add(pino3);

// regalo
const regalo = new THREE.Group();

// caja
const geometriaCaja = new THREE.BoxGeometry(0.3, 0.24, 0.27);
const caja = new THREE.Mesh(geometriaCaja, materialRojo);
caja.position.set(0, 0.12, 0);
regalo.add(caja);

// tapa
const geometriaTapa = new THREE.BoxGeometry(0.32, 0.045, 0.29);
const tapa = new THREE.Mesh(geometriaTapa, materialRojo);
tapa.position.set(0, 0.2625, 0);
regalo.add(tapa);

// listones
const geometriaListon1 = new THREE.BoxGeometry(0.045, 0.239, 0.274);
const liston1 = new THREE.Mesh(geometriaListon1, materialDorado);
liston1.position.set(0, 0.12, 0);
regalo.add(liston1);

const geometriaListon2 = new THREE.BoxGeometry(0.304, 0.238, 0.045);
const liston2 = new THREE.Mesh(geometriaListon2, materialDorado);
liston2.position.set(0, 0.12, 0);
regalo.add(liston2);

// listones de tapa
const geometriaListon3 = new THREE.BoxGeometry(0.045, 0.049, 0.294);
const liston3 = new THREE.Mesh(geometriaListon3, materialDorado);
liston3.position.set(0, 0.2625, 0);
regalo.add(liston3);

const geometriaListon4 = new THREE.BoxGeometry(0.324, 0.047, 0.045);
const liston4 = new THREE.Mesh(geometriaListon4, materialDorado);
liston4.position.set(0, 0.2625, 0);
regalo.add(liston4);

// moño
const geometriaMono = new THREE.TorusGeometry(0.045, 0.012, 10, 24);

const mono1 = new THREE.Mesh(geometriaMono, materialDorado);
mono1.position.set(-0.045, 0.317, 0);
mono1.scale.set(1.25, 0.65, 1);
mono1.rotation.z = -0.35;
regalo.add(mono1);

const mono2 = new THREE.Mesh(geometriaMono, materialDorado);
mono2.position.set(0.045, 0.317, 0);
mono2.scale.set(1.25, 0.65, 1);
mono2.rotation.z = 0.35;
regalo.add(mono2);

// nudo
const geometriaNudo = new THREE.SphereGeometry(0.023, 16, 12);
const nudo = new THREE.Mesh(geometriaNudo, materialDoradoClaro);
nudo.position.set(0, 0.312, 0);
nudo.scale.set(1, 0.8, 0.85);
regalo.add(nudo);

// tiras
const geometriaTira = new THREE.BoxGeometry(0.027, 0.008, 0.095);

const tira1 = new THREE.Mesh(geometriaTira, materialDorado);
tira1.position.set(-0.032, 0.293, 0.045);
tira1.rotation.y = -0.4;
regalo.add(tira1);

const tira2 = new THREE.Mesh(geometriaTira, materialDorado);
tira2.position.set(0.032, 0.293, 0.045);
tira2.rotation.y = 0.4;
regalo.add(tira2);

// regalo rojo
const regalo1 = regalo.clone();
regalo1.position.set(-1.03, 0, 0.05);
regalo1.rotation.y = 0.2;
grupo.add(regalo1);

// regalo azul
const regalo2 = regalo.clone();
regalo2.children[0].material = materialAzul;
regalo2.children[1].material = materialAzul;
regalo2.position.set(-0.65, 0, 0.22);
regalo2.scale.set(0.8, 0.85, 0.8);
regalo2.rotation.y = -0.25;
grupo.add(regalo2);

// regalo morado
const regalo3 = regalo.clone();
regalo3.children[0].material = materialMorado;
regalo3.children[1].material = materialMorado;
regalo3.position.set(-0.28, 0, 0.04);
regalo3.scale.set(1, 0.75, 1);
regalo3.rotation.y = 0.15;
grupo.add(regalo3);

// regalo verde
const regalo4 = regalo.clone();
regalo4.children[0].material = materialVerde;
regalo4.children[1].material = materialVerde;
regalo4.position.set(0.12, 0, 0.19);
regalo4.scale.set(0.85, 1.15, 0.85);
regalo4.rotation.y = -0.15;
grupo.add(regalo4);

// regalo rosa
const regalo5 = regalo.clone();
regalo5.children[0].material = materialRosa;
regalo5.children[1].material = materialRosa;
regalo5.position.set(0.48, 0, 0.04);
regalo5.scale.set(0.85, 0.7, 0.85);
regalo5.rotation.y = 0.25;
grupo.add(regalo5);

// regalo amarillo
const regalo6 = regalo.clone();
regalo6.children[0].material = materialAmarillo;
regalo6.children[1].material = materialAmarillo;
regalo6.position.set(0.91, 0, 0.17);
regalo6.scale.set(1.05, 0.9, 1);
regalo6.rotation.y = -0.2;
grupo.add(regalo6);

// regalo pequeño
const regalo7 = regalo.clone();
regalo7.children[0].material = materialRojo;
regalo7.children[1].material = materialRojo;
regalo7.position.set(1.19, 0, -0.13);
regalo7.scale.set(0.55, 0.65, 0.55);
regalo7.rotation.y = 0.3;
grupo.add(regalo7);

}
}