import * as THREE from 'three';

export class casa4Tamales {
constructor() {

this.casa4Tamales = new THREE.Group();
const grupo = this.casa4Tamales;

// materiales
const materialMadera = new THREE.MeshBasicMaterial({color: 0x795039});
const materialMaderaClara = new THREE.MeshBasicMaterial({color: 0xb98b60});
const materialMaderaOscura = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialMetal = new THREE.MeshBasicMaterial({color: 0xbfc5ca});
const materialMetalClaro = new THREE.MeshBasicMaterial({color: 0xe3e6e8});
const materialMetalOscuro = new THREE.MeshBasicMaterial({color: 0x858b90});
const materialNegro = new THREE.MeshBasicMaterial({color: 0x393939});
const materialBarro = new THREE.MeshBasicMaterial({color: 0xb96036});
const materialBarroClaro = new THREE.MeshBasicMaterial({color: 0xd38a51});
const materialBarroOscuro = new THREE.MeshBasicMaterial({color: 0x843c20});
const materialHoja = new THREE.MeshBasicMaterial({color: 0xd9c18c});
const materialHojaClara = new THREE.MeshBasicMaterial({color: 0xead6a4});
const materialHojaOscura = new THREE.MeshBasicMaterial({color: 0xb29a63});
const materialMasa = new THREE.MeshBasicMaterial({color: 0xf2dfa8});
const materialRelleno = new THREE.MeshBasicMaterial({color: 0xa74330});
const materialAtole = new THREE.MeshBasicMaterial({color: 0xe8d0a5});
const materialCrema = new THREE.MeshBasicMaterial({color: 0xf5e8d3});
const materialRojo = new THREE.MeshBasicMaterial({color: 0x982b35});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialCanasta = new THREE.MeshBasicMaterial({color: 0xc39a5b});
const materialVapor = new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.17, depthWrite: false});

// mesa
const geometriaMesa = new THREE.BoxGeometry(2.7, 0.09, 1.05);
const mesa = new THREE.Mesh(geometriaMesa, materialMaderaClara);
mesa.position.set(0, 0.82, 0);
grupo.add(mesa);

// patas
const geometriaPata = new THREE.BoxGeometry(0.11, 0.775, 0.11);

const pata1 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata1.position.set(-1.2, 0.3875, 0.43);
grupo.add(pata1);

const pata2 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata2.position.set(1.2, 0.3875, 0.43);
grupo.add(pata2);

const pata3 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata3.position.set(-1.2, 0.3875, -0.43);
grupo.add(pata3);

const pata4 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata4.position.set(1.2, 0.3875, -0.43);
grupo.add(pata4);

// soportes
const geometriaSoporte = new THREE.BoxGeometry(2.29, 0.12, 0.065);

const soporte1 = new THREE.Mesh(geometriaSoporte, materialMadera);
soporte1.position.set(0, 0.715, 0.43);
grupo.add(soporte1);

const soporte2 = new THREE.Mesh(geometriaSoporte, materialMadera);
soporte2.position.set(0, 0.715, -0.43);
grupo.add(soporte2);

const geometriaSoporteLateral = new THREE.BoxGeometry(0.065, 0.12, 0.75);

const soporte3 = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporte3.position.set(-1.2, 0.715, 0);
grupo.add(soporte3);

const soporte4 = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporte4.position.set(1.2, 0.715, 0);
grupo.add(soporte4);

// lineas de madera
const geometriaLinea = new THREE.BoxGeometry(2.68, 0.002, 0.004);

for (let i = 0; i < 6; i++) {
const linea = new THREE.Mesh(geometriaLinea, materialMadera);
linea.position.set(0, 0.8665, -0.4 + i * 0.16);
grupo.add(linea);
}

// repisa
const geometriaRepisa = new THREE.BoxGeometry(2.29, 0.065, 0.86);
const repisa = new THREE.Mesh(geometriaRepisa, materialMaderaClara);
repisa.position.set(0, 0.24, 0);
grupo.add(repisa);

// soportes inferiores
const geometriaSoporteInferior = new THREE.BoxGeometry(2.29, 0.07, 0.055);

const soporteInferior1 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior1.position.set(0, 0.1725, 0.4);
grupo.add(soporteInferior1);

const soporteInferior2 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior2.position.set(0, 0.1725, -0.4);
grupo.add(soporteInferior2);

// camino de mesa
const geometriaMantel = new THREE.BoxGeometry(0.52, 0.008, 1.05);
const mantel = new THREE.Mesh(geometriaMantel, materialRojo);
mantel.position.set(0.03, 0.872, 0);
grupo.add(mantel);

// caida del mantel
const geometriaCaida = new THREE.BoxGeometry(0.52, 0.22, 0.008);

const caida1 = new THREE.Mesh(geometriaCaida, materialRojo);
caida1.position.set(0.03, 0.765, 0.53);
grupo.add(caida1);

const caida2 = new THREE.Mesh(geometriaCaida, materialRojo);
caida2.position.set(0.03, 0.765, -0.53);
grupo.add(caida2);

// bordes dorados
const geometriaBordeMantel = new THREE.BoxGeometry(0.018, 0.004, 1.05);

const bordeMantel1 = new THREE.Mesh(geometriaBordeMantel, materialDorado);
bordeMantel1.position.set(-0.195, 0.878, 0);
grupo.add(bordeMantel1);

const bordeMantel2 = new THREE.Mesh(geometriaBordeMantel, materialDorado);
bordeMantel2.position.set(0.255, 0.878, 0);
grupo.add(bordeMantel2);

// bordes verticales
const geometriaBordeVertical = new THREE.BoxGeometry(0.018, 0.22, 0.004);

const bordeVertical1 = new THREE.Mesh(geometriaBordeVertical, materialDorado);
bordeVertical1.position.set(-0.195, 0.765, 0.536);
grupo.add(bordeVertical1);

const bordeVertical2 = new THREE.Mesh(geometriaBordeVertical, materialDorado);
bordeVertical2.position.set(0.255, 0.765, 0.536);
grupo.add(bordeVertical2);

const bordeVertical3 = new THREE.Mesh(geometriaBordeVertical, materialDorado);
bordeVertical3.position.set(-0.195, 0.765, -0.536);
grupo.add(bordeVertical3);

const bordeVertical4 = new THREE.Mesh(geometriaBordeVertical, materialDorado);
bordeVertical4.position.set(0.255, 0.765, -0.536);
grupo.add(bordeVertical4);

// rombos del mantel
const geometriaRombo = new THREE.BoxGeometry(0.065, 0.065, 0.004);

for (let i = 0; i < 3; i++) {
const rombo = new THREE.Mesh(geometriaRombo, materialDorado);
rombo.position.set(-0.11 + i * 0.14, 0.76, 0.537);
rombo.rotation.z = 0.785;
grupo.add(rombo);
}

// flecos
const geometriaFleco = new THREE.BoxGeometry(0.009, 0.045, 0.009);

for (let i = 0; i < 24; i++) {
const fleco = new THREE.Mesh(geometriaFleco, materialDorado);
fleco.position.set(-0.22 + i * 0.021, 0.634, 0.53);
grupo.add(fleco);
}

// vaporera
const vaporera = new THREE.Group();

const puntosVaporera = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.28, 0),
new THREE.Vector2(0.32, 0.015),
new THREE.Vector2(0.345, 0.04),
new THREE.Vector2(0.35, 0.08),
new THREE.Vector2(0.35, 0.49),
new THREE.Vector2(0.36, 0.52),
new THREE.Vector2(0.36, 0.54),
new THREE.Vector2(0.325, 0.54),
new THREE.Vector2(0.325, 0.08),
new THREE.Vector2(0.3, 0.045),
new THREE.Vector2(0, 0.045)
];

const geometriaVaporera = new THREE.LatheGeometry(puntosVaporera, 48);
const cuerpoVaporera = new THREE.Mesh(geometriaVaporera, materialMetal);
vaporera.add(cuerpoVaporera);

// borde superior
const geometriaBordeVaporera = new THREE.TorusGeometry(0.343, 0.019, 12, 48);
const bordeVaporera = new THREE.Mesh(geometriaBordeVaporera, materialMetalClaro);
bordeVaporera.position.set(0, 0.54, 0);
bordeVaporera.rotation.x = 1.57;
vaporera.add(bordeVaporera);

// base metalica
const geometriaBaseVaporera = new THREE.CylinderGeometry(0.335, 0.32, 0.045, 48);
const baseVaporera = new THREE.Mesh(geometriaBaseVaporera, materialMetalOscuro);
baseVaporera.position.set(0, 0.0225, 0);
vaporera.add(baseVaporera);

// anillos metalicos
const geometriaAnilloVaporera = new THREE.TorusGeometry(0.351, 0.007, 8, 48);

const anilloVaporera1 = new THREE.Mesh(geometriaAnilloVaporera, materialMetalClaro);
anilloVaporera1.position.set(0, 0.12, 0);
anilloVaporera1.rotation.x = 1.57;
vaporera.add(anilloVaporera1);

const anilloVaporera2 = new THREE.Mesh(geometriaAnilloVaporera, materialMetalClaro);
anilloVaporera2.position.set(0, 0.46, 0);
anilloVaporera2.rotation.x = 1.57;
vaporera.add(anilloVaporera2);

// asas
const geometriaAsaVaporera = new THREE.TorusGeometry(0.085, 0.019, 12, 32);

const asaVaporera1 = new THREE.Mesh(geometriaAsaVaporera, materialNegro);
asaVaporera1.position.set(-0.39, 0.39, 0);
asaVaporera1.rotation.x = 1.57;
asaVaporera1.scale.set(1.1, 0.75, 1);
vaporera.add(asaVaporera1);

const asaVaporera2 = new THREE.Mesh(geometriaAsaVaporera, materialNegro);
asaVaporera2.position.set(0.39, 0.39, 0);
asaVaporera2.rotation.x = 1.57;
asaVaporera2.scale.set(1.1, 0.75, 1);
vaporera.add(asaVaporera2);

// soportes de las asas
const geometriaUnionAsa = new THREE.BoxGeometry(0.085, 0.055, 0.15);

const unionAsa1 = new THREE.Mesh(geometriaUnionAsa, materialMetalOscuro);
unionAsa1.position.set(-0.335, 0.39, 0);
vaporera.add(unionAsa1);

const unionAsa2 = new THREE.Mesh(geometriaUnionAsa, materialMetalOscuro);
unionAsa2.position.set(0.335, 0.39, 0);
vaporera.add(unionAsa2);

// fondo interior
const geometriaFondoVaporera = new THREE.CylinderGeometry(0.32, 0.32, 0.025, 48);
const fondoVaporera = new THREE.Mesh(geometriaFondoVaporera, materialMetalOscuro);
fondoVaporera.position.set(0, 0.12, 0);
vaporera.add(fondoVaporera);

// tamal cerrado
const tamal = new THREE.Group();

const puntosTamal = [
new THREE.Vector2(0, -0.23),
new THREE.Vector2(0.035, -0.23),
new THREE.Vector2(0.055, -0.21),
new THREE.Vector2(0.075, -0.17),
new THREE.Vector2(0.085, -0.1),
new THREE.Vector2(0.087, 0.08),
new THREE.Vector2(0.075, 0.15),
new THREE.Vector2(0.055, 0.2),
new THREE.Vector2(0.025, 0.23),
new THREE.Vector2(0, 0.23)
];

const geometriaTamal = new THREE.LatheGeometry(puntosTamal, 24);
const cuerpoTamal = new THREE.Mesh(geometriaTamal, materialHoja);
cuerpoTamal.scale.set(1, 1, 0.78);
tamal.add(cuerpoTamal);

// fibras de la hoja
for (let i = 0; i < 10; i++) {

const angulo = i * 0.628319;

const curvaFibra = new THREE.CatmullRomCurve3([
new THREE.Vector3(Math.sin(angulo) * 0.035, -0.22, Math.cos(angulo) * 0.028),
new THREE.Vector3(Math.sin(angulo) * 0.076, -0.16, Math.cos(angulo) * 0.06),
new THREE.Vector3(Math.sin(angulo) * 0.087, -0.07, Math.cos(angulo) * 0.068),
new THREE.Vector3(Math.sin(angulo) * 0.088, 0.08, Math.cos(angulo) * 0.069),
new THREE.Vector3(Math.sin(angulo) * 0.055, 0.2, Math.cos(angulo) * 0.043)
]);

const geometriaFibra = new THREE.TubeGeometry(curvaFibra, 12, 0.0018, 5, false);
const fibra = new THREE.Mesh(geometriaFibra, materialHojaOscura);
tamal.add(fibra);

}

// doblez inferior
const geometriaDoblez = new THREE.SphereGeometry(0.06, 20, 12);
const doblez = new THREE.Mesh(geometriaDoblez, materialHojaClara);
doblez.position.set(0, -0.17, 0.043);
doblez.scale.set(0.95, 1.05, 0.45);
tamal.add(doblez);

// amarre
const geometriaAmarre = new THREE.TorusGeometry(0.087, 0.006, 8, 24);
const amarre = new THREE.Mesh(geometriaAmarre, materialHojaOscura);
amarre.position.set(0, -0.07, 0);
amarre.rotation.x = 1.57;
amarre.scale.set(1, 0.79, 1);
tamal.add(amarre);

// nudo
const geometriaNudo = new THREE.SphereGeometry(0.014, 12, 8);
const nudo = new THREE.Mesh(geometriaNudo, materialHojaOscura);
nudo.position.set(0, -0.07, 0.071);
nudo.scale.set(1.3, 0.7, 0.7);
tamal.add(nudo);

// tiras del amarre
const geometriaTira = new THREE.BoxGeometry(0.008, 0.045, 0.005);

const tira1 = new THREE.Mesh(geometriaTira, materialHojaOscura);
tira1.position.set(-0.013, -0.09, 0.072);
tira1.rotation.z = -0.55;
tamal.add(tira1);

const tira2 = new THREE.Mesh(geometriaTira, materialHojaOscura);
tira2.position.set(0.013, -0.09, 0.072);
tira2.rotation.z = 0.55;
tamal.add(tira2);

// tamales de la vaporera
for (let i = 0; i < 8; i++) {

const angulo = i * 0.785398;

const tamalVaporera = tamal.clone();
tamalVaporera.position.set(Math.sin(angulo) * 0.22, 0.48, Math.cos(angulo) * 0.22);
tamalVaporera.rotation.set(Math.cos(angulo) * 0.12, angulo, -Math.sin(angulo) * 0.12);
vaporera.add(tamalVaporera);

}

// tamales centrales
const tamalCentral1 = tamal.clone();
tamalCentral1.position.set(-0.08, 0.47, 0);
tamalCentral1.rotation.z = -0.08;
vaporera.add(tamalCentral1);

const tamalCentral2 = tamal.clone();
tamalCentral2.position.set(0.08, 0.51, 0);
tamalCentral2.rotation.z = 0.08;
vaporera.add(tamalCentral2);

// vapor
for (let i = 0; i < 3; i++) {

const curvaVapor = new THREE.CatmullRomCurve3([
new THREE.Vector3(-0.18 + i * 0.18, 0.76, 0),
new THREE.Vector3(-0.22 + i * 0.18, 0.86, 0.015),
new THREE.Vector3(-0.14 + i * 0.18, 0.98, 0),
new THREE.Vector3(-0.2 + i * 0.18, 1.09, -0.02),
new THREE.Vector3(-0.16 + i * 0.18, 1.2, 0)
]);

const geometriaVapor = new THREE.TubeGeometry(curvaVapor, 20, 0.016, 8, false);
const vapor = new THREE.Mesh(geometriaVapor, materialVapor);
vaporera.add(vapor);

}

vaporera.position.set(-0.82, 0.865, -0.08);
grupo.add(vaporera);

// plato
const plato = new THREE.Group();

const puntosPlato = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.12, 0),
new THREE.Vector2(0.15, 0.012),
new THREE.Vector2(0.21, 0.035),
new THREE.Vector2(0.24, 0.065),
new THREE.Vector2(0.245, 0.08),
new THREE.Vector2(0.23, 0.085),
new THREE.Vector2(0.205, 0.055),
new THREE.Vector2(0.15, 0.03),
new THREE.Vector2(0, 0.03)
];

const geometriaPlato = new THREE.LatheGeometry(puntosPlato, 48);
const cuerpoPlato = new THREE.Mesh(geometriaPlato, materialCrema);
plato.add(cuerpoPlato);

// borde del plato
const geometriaBordePlato = new THREE.TorusGeometry(0.236, 0.005, 8, 48);
const bordePlato = new THREE.Mesh(geometriaBordePlato, materialBarro);
bordePlato.position.set(0, 0.08, 0);
bordePlato.rotation.x = 1.57;
plato.add(bordePlato);

// decoracion del plato
const geometriaAnilloPlato = new THREE.TorusGeometry(0.185, 0.003, 8, 48);
const anilloPlato = new THREE.Mesh(geometriaAnilloPlato, materialDorado);
anilloPlato.position.set(0, 0.048, 0);
anilloPlato.rotation.x = 1.57;
plato.add(anilloPlato);

// plato de tamales
const platoTamales = plato.clone();
platoTamales.scale.set(1.15, 1, 1.15);

// tamal del plato
const tamalPlato1 = tamal.clone();
tamalPlato1.position.set(-0.1, 0.108, 0);
tamalPlato1.rotation.set(1.57, 0, 0.12);
tamalPlato1.scale.set(0.82, 0.82, 0.82);
platoTamales.add(tamalPlato1);

const tamalPlato2 = tamal.clone();
tamalPlato2.position.set(0.06, 0.108, -0.025);
tamalPlato2.rotation.set(1.57, 0, -0.12);
tamalPlato2.scale.set(0.82, 0.82, 0.82);
platoTamales.add(tamalPlato2);

const tamalPlato3 = tamal.clone();
tamalPlato3.position.set(-0.025, 0.225, 0);
tamalPlato3.rotation.set(1.57, 0, -0.3);
tamalPlato3.scale.set(0.82, 0.82, 0.82);
platoTamales.add(tamalPlato3);

platoTamales.position.set(0.03, 0.877, -0.19);
grupo.add(platoTamales);

// hoja de maiz
const hojaMaiz = new THREE.Group();

const formaHoja = new THREE.Shape();
formaHoja.moveTo(0, -0.23);
formaHoja.quadraticCurveTo(-0.065, -0.19, -0.105, -0.09);
formaHoja.quadraticCurveTo(-0.13, 0.04, -0.09, 0.16);
formaHoja.quadraticCurveTo(-0.04, 0.24, 0, 0.27);
formaHoja.quadraticCurveTo(0.065, 0.2, 0.1, 0.11);
formaHoja.quadraticCurveTo(0.13, -0.04, 0.075, -0.16);
formaHoja.quadraticCurveTo(0.035, -0.21, 0, -0.23);

const geometriaHoja = new THREE.ExtrudeGeometry(formaHoja, {
depth: 0.003,
bevelEnabled: true,
bevelThickness: 0.0015,
bevelSize: 0.0015,
bevelSegments: 2,
curveSegments: 16
});

const hoja = new THREE.Mesh(geometriaHoja, materialHojaClara);
hojaMaiz.add(hoja);

// fibras de la hoja
for (let i = 0; i < 7; i++) {

const separacion = -0.075 + i * 0.025;

const curvaHoja = new THREE.CatmullRomCurve3([
new THREE.Vector3(separacion * 0.25, -0.21, 0.005),
new THREE.Vector3(separacion * 0.85, -0.1, 0.005),
new THREE.Vector3(separacion, 0.04, 0.005),
new THREE.Vector3(separacion * 0.7, 0.15, 0.005),
new THREE.Vector3(separacion * 0.12, 0.24, 0.005)
]);

const geometriaFibraHoja = new THREE.TubeGeometry(curvaHoja, 12, 0.0018, 5, false);
const fibraHoja = new THREE.Mesh(geometriaFibraHoja, materialHojaOscura);
hojaMaiz.add(fibraHoja);

}

// tamal abierto
const platoAbierto = plato.clone();
platoAbierto.scale.set(1.05, 1, 1.05);

// hoja extendida
const hojaAbierta = hojaMaiz.clone();
hojaAbierta.position.set(0, 0.087, 0);
hojaAbierta.rotation.set(-1.57, 0, 0.35);
hojaAbierta.scale.set(1.65, 0.88, 1);
platoAbierto.add(hojaAbierta);

// masa
const puntosMasa = [
new THREE.Vector2(0, -0.15),
new THREE.Vector2(0.04, -0.15),
new THREE.Vector2(0.065, -0.13),
new THREE.Vector2(0.075, -0.09),
new THREE.Vector2(0.075, 0.09),
new THREE.Vector2(0.065, 0.13),
new THREE.Vector2(0.04, 0.15),
new THREE.Vector2(0, 0.15)
];

const geometriaMasa = new THREE.LatheGeometry(puntosMasa, 32);
const masa = new THREE.Mesh(geometriaMasa, materialMasa);
masa.position.set(0, 0.137, 0);
masa.rotation.set(1.57, 0, 0.35);
masa.scale.set(1, 1, 0.65);
platoAbierto.add(masa);

// relleno
const geometriaRelleno = new THREE.SphereGeometry(0.1, 24, 16);
const relleno = new THREE.Mesh(geometriaRelleno, materialRelleno);
relleno.position.set(0.008, 0.184, 0);
relleno.rotation.y = 0.35;
relleno.scale.set(0.34, 0.13, 1.12);
platoAbierto.add(relleno);

// textura de la masa
const geometriaGrano = new THREE.SphereGeometry(0.007, 8, 6);

for (let i = 0; i < 12; i++) {

const grano1 = new THREE.Mesh(geometriaGrano, materialHojaClara);
grano1.position.set(-0.045, 0.176, -0.105 + i * 0.018);
grano1.scale.set(1, 0.4, 0.8);
platoAbierto.add(grano1);

const grano2 = new THREE.Mesh(geometriaGrano, materialHojaClara);
grano2.position.set(0.045, 0.176, -0.105 + i * 0.018);
grano2.scale.set(1, 0.4, 0.8);
platoAbierto.add(grano2);

}

platoAbierto.position.set(0.5, 0.865, 0.27);
platoAbierto.rotation.y = -0.3;
grupo.add(platoAbierto);

// olla de atole
const ollaAtole = new THREE.Group();

const puntosOlla = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.12, 0),
new THREE.Vector2(0.17, 0.025),
new THREE.Vector2(0.22, 0.075),
new THREE.Vector2(0.255, 0.14),
new THREE.Vector2(0.265, 0.21),
new THREE.Vector2(0.25, 0.29),
new THREE.Vector2(0.22, 0.35),
new THREE.Vector2(0.18, 0.39),
new THREE.Vector2(0.18, 0.43),
new THREE.Vector2(0.155, 0.43),
new THREE.Vector2(0.155, 0.38),
new THREE.Vector2(0.195, 0.34),
new THREE.Vector2(0.225, 0.28),
new THREE.Vector2(0.24, 0.21),
new THREE.Vector2(0.23, 0.15),
new THREE.Vector2(0.2, 0.09),
new THREE.Vector2(0.15, 0.045),
new THREE.Vector2(0, 0.025)
];

const geometriaOlla = new THREE.LatheGeometry(puntosOlla, 48);
const cuerpoOlla = new THREE.Mesh(geometriaOlla, materialBarro);
ollaAtole.add(cuerpoOlla);

// borde de la olla
const geometriaBordeOlla = new THREE.TorusGeometry(0.168, 0.018, 12, 48);
const bordeOlla = new THREE.Mesh(geometriaBordeOlla, materialBarroClaro);
bordeOlla.position.set(0, 0.43, 0);
bordeOlla.rotation.x = 1.57;
ollaAtole.add(bordeOlla);

// base de la olla
const geometriaBaseOlla = new THREE.CylinderGeometry(0.14, 0.125, 0.025, 32);
const baseOlla = new THREE.Mesh(geometriaBaseOlla, materialBarroOscuro);
baseOlla.position.set(0, 0.0125, 0);
ollaAtole.add(baseOlla);

// decoracion de la olla
const geometriaAnilloOlla = new THREE.TorusGeometry(0.26, 0.006, 8, 48);
const anilloOlla = new THREE.Mesh(geometriaAnilloOlla, materialBarroClaro);
anilloOlla.position.set(0, 0.24, 0);
anilloOlla.rotation.x = 1.57;
ollaAtole.add(anilloOlla);

// puntos decorativos
const geometriaPuntoOlla = new THREE.SphereGeometry(0.012, 12, 8);

for (let i = 0; i < 24; i++) {
const angulo = i * 0.261799;
const puntoOlla = new THREE.Mesh(geometriaPuntoOlla, materialCrema);
puntoOlla.position.set(Math.sin(angulo) * 0.266, 0.2, Math.cos(angulo) * 0.266);
ollaAtole.add(puntoOlla);
}

// asas de barro
const geometriaAsaOlla = new THREE.TorusGeometry(0.07, 0.018, 12, 32);

const asaOlla1 = new THREE.Mesh(geometriaAsaOlla, materialBarro);
asaOlla1.position.set(-0.255, 0.27, 0);
asaOlla1.scale.set(0.8, 1.15, 1);
ollaAtole.add(asaOlla1);

const asaOlla2 = new THREE.Mesh(geometriaAsaOlla, materialBarro);
asaOlla2.position.set(0.255, 0.27, 0);
asaOlla2.scale.set(0.8, 1.15, 1);
ollaAtole.add(asaOlla2);

// atole
const geometriaAtole = new THREE.CircleGeometry(0.174, 48);
const atole = new THREE.Mesh(geometriaAtole, materialAtole);
atole.position.set(0, 0.36, 0);
atole.rotation.x = -1.57;
ollaAtole.add(atole);

// cucharon
const cucharon = new THREE.Group();

const puntosCucharon = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.035, 0.008),
new THREE.Vector2(0.065, 0.025),
new THREE.Vector2(0.08, 0.045),
new THREE.Vector2(0.085, 0.06),
new THREE.Vector2(0.075, 0.06),
new THREE.Vector2(0.065, 0.04),
new THREE.Vector2(0.035, 0.02),
new THREE.Vector2(0, 0.015)
];

const geometriaCucharon = new THREE.LatheGeometry(puntosCucharon, 32);
const cuerpoCucharon = new THREE.Mesh(geometriaCucharon, materialMaderaClara);
cuerpoCucharon.scale.set(0.8, 1, 1.15);
cucharon.add(cuerpoCucharon);

// mango del cucharon
const geometriaMango = new THREE.CylinderGeometry(0.018, 0.014, 0.45, 20);
const mango = new THREE.Mesh(geometriaMango, materialMadera);
mango.position.set(0, 0.23, -0.07);
cucharon.add(mango);

// extremo del mango
const geometriaExtremoMango = new THREE.SphereGeometry(0.018, 16, 12);
const extremoMango = new THREE.Mesh(geometriaExtremoMango, materialMadera);
extremoMango.position.set(0, 0.455, -0.07);
cucharon.add(extremoMango);

cucharon.position.set(0.04, 0.27, 0);
cucharon.rotation.z = -0.45;
ollaAtole.add(cucharon);

ollaAtole.position.set(0.92, 0.865, -0.2);
grupo.add(ollaAtole);

// taza
const taza = new THREE.Group();

const puntosTaza = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.065, 0),
new THREE.Vector2(0.08, 0.015),
new THREE.Vector2(0.09, 0.07),
new THREE.Vector2(0.105, 0.15),
new THREE.Vector2(0.105, 0.17),
new THREE.Vector2(0.09, 0.17),
new THREE.Vector2(0.09, 0.15),
new THREE.Vector2(0.075, 0.07),
new THREE.Vector2(0.065, 0.025),
new THREE.Vector2(0, 0.025)
];

const geometriaTaza = new THREE.LatheGeometry(puntosTaza, 40);
const cuerpoTaza = new THREE.Mesh(geometriaTaza, materialBarro);
taza.add(cuerpoTaza);

// borde de la taza
const geometriaBordeTaza = new THREE.TorusGeometry(0.098, 0.009, 10, 40);
const bordeTaza = new THREE.Mesh(geometriaBordeTaza, materialBarroClaro);
bordeTaza.position.set(0, 0.17, 0);
bordeTaza.rotation.x = 1.57;
taza.add(bordeTaza);

// asa de la taza
const geometriaAsaTaza = new THREE.TorusGeometry(0.047, 0.012, 12, 32);
const asaTaza = new THREE.Mesh(geometriaAsaTaza, materialBarro);
asaTaza.position.set(0.115, 0.095, 0);
asaTaza.scale.set(0.85, 1.2, 1);
taza.add(asaTaza);

// decoracion de la taza
const geometriaDecoracionTaza = new THREE.TorusGeometry(0.096, 0.004, 8, 40);
const decoracionTaza = new THREE.Mesh(geometriaDecoracionTaza, materialCrema);
decoracionTaza.position.set(0, 0.11, 0);
decoracionTaza.rotation.x = 1.57;
taza.add(decoracionTaza);

// atole de la taza
const geometriaAtoleTaza = new THREE.CircleGeometry(0.087, 32);
const atoleTaza = new THREE.Mesh(geometriaAtoleTaza, materialAtole);
atoleTaza.position.set(0, 0.143, 0);
atoleTaza.rotation.x = -1.57;
taza.add(atoleTaza);

// taza izquierda
const taza1 = taza.clone();
taza1.position.set(-0.28, 0.865, 0.33);
taza1.rotation.y = 0.35;
grupo.add(taza1);

// taza derecha
const taza2 = taza.clone();
taza2.position.set(1.05, 0.865, 0.32);
taza2.rotation.y = -0.45;
grupo.add(taza2);

// canasta
const canasta = new THREE.Group();

const puntosCanasta = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.22, 0),
new THREE.Vector2(0.25, 0.025),
new THREE.Vector2(0.28, 0.07),
new THREE.Vector2(0.31, 0.13),
new THREE.Vector2(0.33, 0.2),
new THREE.Vector2(0.305, 0.2),
new THREE.Vector2(0.285, 0.13),
new THREE.Vector2(0.255, 0.07),
new THREE.Vector2(0.225, 0.025),
new THREE.Vector2(0, 0.025)
];

const geometriaCanasta = new THREE.LatheGeometry(puntosCanasta, 40);
const cuerpoCanasta = new THREE.Mesh(geometriaCanasta, materialCanasta);
canasta.add(cuerpoCanasta);

// tejido horizontal
const radiosCanasta = [
0.249,
0.272,
0.293,
0.309,
0.321
];

for (let i = 0; i < 5; i++) {

const geometriaTejido = new THREE.TorusGeometry(radiosCanasta[i], 0.009, 8, 40);
const tejido = new THREE.Mesh(geometriaTejido, materialMadera);
tejido.position.set(0, 0.025 + i * 0.038, 0);
tejido.rotation.x = 1.57;
canasta.add(tejido);

}

// tejido vertical
for (let i = 0; i < 32; i++) {

const angulo = i * 0.19635;

const curvaTejido = new THREE.CatmullRomCurve3([
new THREE.Vector3(Math.sin(angulo) * 0.24, 0.015, Math.cos(angulo) * 0.24),
new THREE.Vector3(Math.sin(angulo) * 0.28, 0.07, Math.cos(angulo) * 0.28),
new THREE.Vector3(Math.sin(angulo) * 0.31, 0.13, Math.cos(angulo) * 0.31),
new THREE.Vector3(Math.sin(angulo) * 0.332, 0.2, Math.cos(angulo) * 0.332)
]);

const geometriaTejidoVertical = new THREE.TubeGeometry(curvaTejido, 10, 0.007, 6, false);
const tejidoVertical = new THREE.Mesh(geometriaTejidoVertical, materialMaderaClara);
canasta.add(tejidoVertical);

}

// borde de la canasta
const geometriaBordeCanasta = new THREE.TorusGeometry(0.318, 0.016, 12, 48);
const bordeCanasta = new THREE.Mesh(geometriaBordeCanasta, materialMadera);
bordeCanasta.position.set(0, 0.2, 0);
bordeCanasta.rotation.x = 1.57;
canasta.add(bordeCanasta);

// hojas de la canasta
for (let i = 0; i < 9; i++) {

const angulo = i * 0.698132;

const hojaCanasta = hojaMaiz.clone();
hojaCanasta.position.set(Math.sin(angulo) * 0.13, 0.24, Math.cos(angulo) * 0.13);
hojaCanasta.rotation.set(Math.cos(angulo) * 0.5, angulo, -Math.sin(angulo) * 0.5);
hojaCanasta.scale.set(0.85, 0.85, 0.85);
canasta.add(hojaCanasta);

}

canasta.position.set(-0.7, 0.2725, 0);
grupo.add(canasta);

// platos apilados
for (let i = 0; i < 5; i++) {

const platoApilado = plato.clone();
platoApilado.position.set(0.65, 0.2725 + i * 0.038, 0);
platoApilado.scale.set(1.15, 1, 1.15);
grupo.add(platoApilado);

}

}
}