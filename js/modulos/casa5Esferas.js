import * as THREE from 'three';
import {esfera} from 'esfera';

export class casa5Esferas {
constructor() {

this.casa5Esferas = new THREE.Group();
const grupo = this.casa5Esferas;

// materiales
const materialMadera = new THREE.MeshBasicMaterial({color: 0x795039});
const materialMaderaClara = new THREE.MeshBasicMaterial({color: 0xb98b60});
const materialMaderaOscura = new THREE.MeshBasicMaterial({color: 0x57392d});
const materialDorado = new THREE.MeshBasicMaterial({color: 0xd3ad60});
const materialMetal = new THREE.MeshBasicMaterial({color: 0xc5c6c9});
const materialMetalOscuro = new THREE.MeshBasicMaterial({color: 0x898b90});
const materialBlanco = new THREE.MeshBasicMaterial({color: 0xf5eee2});
const materialCrema = new THREE.MeshBasicMaterial({color: 0xe8d4b5});
const materialCarton = new THREE.MeshBasicMaterial({color: 0xc39a5b});
const materialCartonOscuro = new THREE.MeshBasicMaterial({color: 0xa47c49});
const materialBarro = new THREE.MeshBasicMaterial({color: 0xb96036});
const materialBarroClaro = new THREE.MeshBasicMaterial({color: 0xd38a51});
const materialBarroOscuro = new THREE.MeshBasicMaterial({color: 0x843c20});
const materialRojo = new THREE.MeshBasicMaterial({color: 0xb72e40});
const materialVerde = new THREE.MeshBasicMaterial({color: 0x237d65});
const materialAzul = new THREE.MeshBasicMaterial({color: 0x267bb5});
const materialMorado = new THREE.MeshBasicMaterial({color: 0x723e99});
const materialAmarillo = new THREE.MeshBasicMaterial({color: 0xefad20});
const materialRosa = new THREE.MeshBasicMaterial({color: 0xd64d82});
const materialCerdas = new THREE.MeshBasicMaterial({color: 0xd4b78a});

const materialesPintura = [
materialRojo,
materialAmarillo,
materialVerde,
materialAzul,
materialMorado,
materialRosa
];

// estanteria
const estanteria = new THREE.Group();

// fondo
const geometriaFondo = new THREE.BoxGeometry(3.05, 1.37, 0.06);
const fondo = new THREE.Mesh(geometriaFondo, materialMadera);
fondo.position.set(0, 0.76, -0.2);
estanteria.add(fondo);

// laterales
const geometriaLateral = new THREE.BoxGeometry(0.09, 1.52, 0.45);

const lateral1 = new THREE.Mesh(geometriaLateral, materialMaderaOscura);
lateral1.position.set(-1.57, 0.76, -0.0075);
estanteria.add(lateral1);

const lateral2 = new THREE.Mesh(geometriaLateral, materialMaderaOscura);
lateral2.position.set(1.57, 0.76, -0.0075);
estanteria.add(lateral2);

// repisas
const geometriaNivel = new THREE.BoxGeometry(3.05, 0.075, 0.385);

const nivel1 = new THREE.Mesh(geometriaNivel, materialMaderaClara);
nivel1.position.set(0, 0.0375, 0.025);
estanteria.add(nivel1);

const nivel2 = new THREE.Mesh(geometriaNivel, materialMaderaClara);
nivel2.position.set(0, 0.76, 0.025);
estanteria.add(nivel2);

const nivel3 = new THREE.Mesh(geometriaNivel, materialMaderaClara);
nivel3.position.set(0, 1.4825, 0.025);
estanteria.add(nivel3);

// bordes
const geometriaBordeNivel = new THREE.BoxGeometry(3.05, 0.055, 0.025);

const bordeNivel1 = new THREE.Mesh(geometriaBordeNivel, materialMaderaOscura);
bordeNivel1.position.set(0, 0.0375, 0.23);
estanteria.add(bordeNivel1);

const bordeNivel2 = new THREE.Mesh(geometriaBordeNivel, materialMaderaOscura);
bordeNivel2.position.set(0, 0.76, 0.23);
estanteria.add(bordeNivel2);

const bordeNivel3 = new THREE.Mesh(geometriaBordeNivel, materialMaderaOscura);
bordeNivel3.position.set(0, 1.4825, 0.23);
estanteria.add(bordeNivel3);

// tablas
const geometriaLineaFondo = new THREE.BoxGeometry(0.006, 1.36, 0.003);

for (let i = 0; i < 14; i++) {
const lineaFondo = new THREE.Mesh(geometriaLineaFondo, materialMaderaOscura);
lineaFondo.position.set(-1.4 + i * 0.215, 0.76, -0.168);
estanteria.add(lineaFondo);
}

// moldura
const geometriaMoldura = new THREE.BoxGeometry(3.25, 0.065, 0.48);
const moldura = new THREE.Mesh(geometriaMoldura, materialMaderaOscura);
moldura.position.set(0, 1.5525, -0.0075);
estanteria.add(moldura);

// soportes
const geometriaSoporteEsfera = new THREE.TorusGeometry(0.105, 0.022, 10, 32);

// esferas
const esferaOriginal = new esfera();

for (let i = 0; i < 2; i++) {
for (let j = 0; j < 6; j++) {

const soporteEsfera = new THREE.Mesh(geometriaSoporteEsfera, materialMaderaOscura);
soporteEsfera.position.set(-1.25 + j * 0.5, 0.097 + i * 0.7225, 0.025);
soporteEsfera.rotation.x = 1.57;
estanteria.add(soporteEsfera);

const esferaEstante = esferaOriginal.esfera.clone();
esferaEstante.position.set(-1.25 + j * 0.5, 0.233 + i * 0.7225, 0.025);
esferaEstante.scale.set(0.5, 0.5, 0.5);
esferaEstante.rotation.y = j * 0.65 + i * 0.4;
estanteria.add(esferaEstante);

}
}

estanteria.position.set(0, 1.65, -1.18);
grupo.add(estanteria);

// soportes de pared
const geometriaSoportePared = new THREE.BoxGeometry(0.12, 0.3, 0.32);

const soportePared1 = new THREE.Mesh(geometriaSoportePared, materialMaderaOscura);
soportePared1.position.set(-1.22, 1.5, -1.25);
grupo.add(soportePared1);

const soportePared2 = new THREE.Mesh(geometriaSoportePared, materialMaderaOscura);
soportePared2.position.set(1.22, 1.5, -1.25);
grupo.add(soportePared2);

// mesa
const geometriaMesa = new THREE.BoxGeometry(3.1, 0.09, 1.05);
const mesa = new THREE.Mesh(geometriaMesa, materialMaderaClara);
mesa.position.set(0, 0.82, -0.68);
grupo.add(mesa);

// patas
const geometriaPata = new THREE.BoxGeometry(0.12, 0.775, 0.12);

const pata1 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata1.position.set(-1.4, 0.3875, -0.25);
grupo.add(pata1);

const pata2 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata2.position.set(1.4, 0.3875, -0.25);
grupo.add(pata2);

const pata3 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata3.position.set(-1.4, 0.3875, -1.11);
grupo.add(pata3);

const pata4 = new THREE.Mesh(geometriaPata, materialMaderaOscura);
pata4.position.set(1.4, 0.3875, -1.11);
grupo.add(pata4);

// soportes
const geometriaSoporteMesa = new THREE.BoxGeometry(2.68, 0.12, 0.065);

const soporteMesa1 = new THREE.Mesh(geometriaSoporteMesa, materialMadera);
soporteMesa1.position.set(0, 0.715, -0.25);
grupo.add(soporteMesa1);

const soporteMesa2 = new THREE.Mesh(geometriaSoporteMesa, materialMadera);
soporteMesa2.position.set(0, 0.715, -1.11);
grupo.add(soporteMesa2);

// laterales
const geometriaSoporteLateral = new THREE.BoxGeometry(0.065, 0.12, 0.74);

const soporteLateral1 = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteLateral1.position.set(-1.4, 0.715, -0.68);
grupo.add(soporteLateral1);

const soporteLateral2 = new THREE.Mesh(geometriaSoporteLateral, materialMadera);
soporteLateral2.position.set(1.4, 0.715, -0.68);
grupo.add(soporteLateral2);

// lineas
const geometriaLineaMesa = new THREE.BoxGeometry(3.08, 0.002, 0.004);

for (let i = 0; i < 6; i++) {
const lineaMesa = new THREE.Mesh(geometriaLineaMesa, materialMadera);
lineaMesa.position.set(0, 0.8665, -1.08 + i * 0.16);
grupo.add(lineaMesa);
}

// repisa
const geometriaRepisa = new THREE.BoxGeometry(2.68, 0.065, 0.86);
const repisa = new THREE.Mesh(geometriaRepisa, materialMaderaClara);
repisa.position.set(0, 0.24, -0.68);
grupo.add(repisa);

// soportes inferiores
const geometriaSoporteInferior = new THREE.BoxGeometry(2.68, 0.07, 0.055);

const soporteInferior1 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior1.position.set(0, 0.1725, -0.28);
grupo.add(soporteInferior1);

const soporteInferior2 = new THREE.Mesh(geometriaSoporteInferior, materialMadera);
soporteInferior2.position.set(0, 0.1725, -1.08);
grupo.add(soporteInferior2);

// base de esfera
const soporteIndividual = new THREE.Group();

const puntosSoporte = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.125, 0),
new THREE.Vector2(0.14, 0.012),
new THREE.Vector2(0.14, 0.035),
new THREE.Vector2(0.11, 0.055),
new THREE.Vector2(0.055, 0.065),
new THREE.Vector2(0.045, 0.1),
new THREE.Vector2(0.045, 0.16),
new THREE.Vector2(0.085, 0.18),
new THREE.Vector2(0.1, 0.2),
new THREE.Vector2(0.08, 0.2),
new THREE.Vector2(0.055, 0.175),
new THREE.Vector2(0, 0.16)
];

const geometriaSoporteIndividual = new THREE.LatheGeometry(puntosSoporte, 32);
const cuerpoSoporte = new THREE.Mesh(geometriaSoporteIndividual, materialMadera);
soporteIndividual.add(cuerpoSoporte);

const geometriaBordeSoporte = new THREE.TorusGeometry(0.09, 0.012, 10, 32);
const bordeSoporte = new THREE.Mesh(geometriaBordeSoporte, materialMaderaClara);
bordeSoporte.position.set(0, 0.2, 0);
bordeSoporte.rotation.x = 1.57;
soporteIndividual.add(bordeSoporte);

// esfera blanca
const esferaBlanca = new THREE.Group();

const geometriaEsferaBlanca = new THREE.SphereGeometry(0.35, 32, 24);
const cuerpoEsferaBlanca = new THREE.Mesh(geometriaEsferaBlanca, materialBlanco);
esferaBlanca.add(cuerpoEsferaBlanca);

// tapa
const geometriaTapaEsfera = new THREE.CylinderGeometry(0.11, 0.13, 0.1, 24);
const tapaEsfera = new THREE.Mesh(geometriaTapaEsfera, materialDorado);
tapaEsfera.position.set(0, 0.37, 0);
esferaBlanca.add(tapaEsfera);

const geometriaBordeTapa = new THREE.TorusGeometry(0.11, 0.012, 10, 32);
const bordeTapa = new THREE.Mesh(geometriaBordeTapa, materialDorado);
bordeTapa.position.set(0, 0.42, 0);
bordeTapa.rotation.x = 1.57;
esferaBlanca.add(bordeTapa);

// aro
const geometriaAro = new THREE.TorusGeometry(0.045, 0.009, 10, 24);
const aro = new THREE.Mesh(geometriaAro, materialDorado);
aro.position.set(0, 0.47, 0);
esferaBlanca.add(aro);

// bases
for (let i = 0; i < 3; i++) {
const soporte = soporteIndividual.clone();
soporte.position.set(-1.15 + i * 0.43, 0.865, -0.79);
grupo.add(soporte);
}

// esfera decorada
const esferaMesa1 = esferaOriginal.esfera.clone();
esferaMesa1.position.set(-1.15, 1.213, -0.79);
esferaMesa1.scale.set(0.48, 0.48, 0.48);
esferaMesa1.rotation.y = 0.35;
grupo.add(esferaMesa1);

// esfera roja
const esferaMesa2 = esferaBlanca.clone();
esferaMesa2.children[0].material = materialRojo;
esferaMesa2.position.set(-0.72, 1.213, -0.79);
esferaMesa2.scale.set(0.48, 0.48, 0.48);
grupo.add(esferaMesa2);

// esfera blanca
const esferaMesa3 = esferaBlanca.clone();
esferaMesa3.position.set(-0.29, 1.213, -0.79);
esferaMesa3.scale.set(0.48, 0.48, 0.48);
grupo.add(esferaMesa3);

// frascos
const puntosFrasco = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.065, 0),
new THREE.Vector2(0.075, 0.01),
new THREE.Vector2(0.075, 0.12),
new THREE.Vector2(0.065, 0.145),
new THREE.Vector2(0.065, 0.17),
new THREE.Vector2(0.052, 0.17),
new THREE.Vector2(0.052, 0.145),
new THREE.Vector2(0.062, 0.12),
new THREE.Vector2(0.062, 0.02),
new THREE.Vector2(0, 0.02)
];

const geometriaFrasco = new THREE.LatheGeometry(puntosFrasco, 32);
const geometriaBordeFrasco = new THREE.TorusGeometry(0.059, 0.008, 10, 32);
const geometriaPintura = new THREE.CircleGeometry(0.061, 32);
const geometriaBandaFrasco = new THREE.CylinderGeometry(0.077, 0.077, 0.075, 32, 1, true);

for (let i = 0; i < 6; i++) {

const frasco = new THREE.Group();

const cuerpoFrasco = new THREE.Mesh(geometriaFrasco, materialBlanco);
frasco.add(cuerpoFrasco);

const bordeFrasco = new THREE.Mesh(geometriaBordeFrasco, materialCrema);
bordeFrasco.position.set(0, 0.17, 0);
bordeFrasco.rotation.x = 1.57;
frasco.add(bordeFrasco);

const pintura = new THREE.Mesh(geometriaPintura, materialesPintura[i]);
pintura.position.set(0, 0.125, 0);
pintura.rotation.x = -1.57;
frasco.add(pintura);

const bandaFrasco = new THREE.Mesh(geometriaBandaFrasco, materialesPintura[i]);
bandaFrasco.position.set(0, 0.075, 0);
frasco.add(bandaFrasco);

frasco.position.set(0.12 + i % 3 * 0.205, 0.865, -1.02 + Math.floor(i / 3) * 0.23);
grupo.add(frasco);

}

// tapas
const puntosTapaPintura = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.075, 0),
new THREE.Vector2(0.078, 0.008),
new THREE.Vector2(0.078, 0.035),
new THREE.Vector2(0.066, 0.035),
new THREE.Vector2(0.066, 0.012),
new THREE.Vector2(0, 0.012)
];

const geometriaTapaPintura = new THREE.LatheGeometry(puntosTapaPintura, 32);

const tapaPintura1 = new THREE.Mesh(geometriaTapaPintura, materialRojo);
tapaPintura1.position.set(0.76, 0.865, -1.02);
grupo.add(tapaPintura1);

const tapaPintura2 = new THREE.Mesh(geometriaTapaPintura, materialAzul);
tapaPintura2.position.set(0.94, 0.865, -1.02);
grupo.add(tapaPintura2);

// recipiente
const recipiente = new THREE.Group();

const puntosRecipiente = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.09, 0),
new THREE.Vector2(0.11, 0.015),
new THREE.Vector2(0.12, 0.06),
new THREE.Vector2(0.135, 0.24),
new THREE.Vector2(0.135, 0.27),
new THREE.Vector2(0.115, 0.27),
new THREE.Vector2(0.115, 0.24),
new THREE.Vector2(0.1, 0.06),
new THREE.Vector2(0.09, 0.025),
new THREE.Vector2(0, 0.025)
];

const geometriaRecipiente = new THREE.LatheGeometry(puntosRecipiente, 40);
const cuerpoRecipiente = new THREE.Mesh(geometriaRecipiente, materialBarro);
recipiente.add(cuerpoRecipiente);

// borde
const geometriaBordeRecipiente = new THREE.TorusGeometry(0.125, 0.012, 12, 40);
const bordeRecipiente = new THREE.Mesh(geometriaBordeRecipiente, materialBarroClaro);
bordeRecipiente.position.set(0, 0.27, 0);
bordeRecipiente.rotation.x = 1.57;
recipiente.add(bordeRecipiente);

// base
const geometriaBaseRecipiente = new THREE.CylinderGeometry(0.11, 0.095, 0.025, 32);
const baseRecipiente = new THREE.Mesh(geometriaBaseRecipiente, materialBarroOscuro);
baseRecipiente.position.set(0, 0.0125, 0);
recipiente.add(baseRecipiente);

// anillo
const geometriaAnilloRecipiente = new THREE.TorusGeometry(0.128, 0.005, 8, 40);
const anilloRecipiente = new THREE.Mesh(geometriaAnilloRecipiente, materialCrema);
anilloRecipiente.position.set(0, 0.18, 0);
anilloRecipiente.rotation.x = 1.57;
recipiente.add(anilloRecipiente);

// puntos
const geometriaPunto = new THREE.SphereGeometry(0.008, 10, 8);

for (let i = 0; i < 20; i++) {
const angulo = i * 0.314159;
const punto = new THREE.Mesh(geometriaPunto, materialCrema);
punto.position.set(Math.sin(angulo) * 0.123, 0.13, Math.cos(angulo) * 0.123);
recipiente.add(punto);
}

// pincel
const pincel = new THREE.Group();

// mango
const geometriaMango = new THREE.CylinderGeometry(0.015, 0.009, 0.36, 20);
const mango = new THREE.Mesh(geometriaMango, materialMadera);
mango.position.set(0, 0.18, 0);
pincel.add(mango);

const geometriaExtremo = new THREE.SphereGeometry(0.009, 12, 8);
const extremo = new THREE.Mesh(geometriaExtremo, materialMadera);
pincel.add(extremo);

// metal
const geometriaCasquillo = new THREE.CylinderGeometry(0.021, 0.015, 0.075, 24);
const casquillo = new THREE.Mesh(geometriaCasquillo, materialMetal);
casquillo.position.set(0, 0.3975, 0);
pincel.add(casquillo);

const geometriaAnilloMetal = new THREE.TorusGeometry(0.018, 0.0025, 8, 24);

const anilloMetal1 = new THREE.Mesh(geometriaAnilloMetal, materialMetalOscuro);
anilloMetal1.position.set(0, 0.38, 0);
anilloMetal1.rotation.x = 1.57;
pincel.add(anilloMetal1);

const anilloMetal2 = new THREE.Mesh(geometriaAnilloMetal, materialMetalOscuro);
anilloMetal2.position.set(0, 0.415, 0);
anilloMetal2.rotation.x = 1.57;
pincel.add(anilloMetal2);

// cerdas
const puntosCerdas = [
new THREE.Vector2(0, 0),
new THREE.Vector2(0.02, 0),
new THREE.Vector2(0.022, 0.018),
new THREE.Vector2(0.019, 0.04),
new THREE.Vector2(0.012, 0.065),
new THREE.Vector2(0.004, 0.085),
new THREE.Vector2(0, 0.09)
];

const geometriaCerdas = new THREE.LatheGeometry(puntosCerdas, 24);
const cerdas = new THREE.Mesh(geometriaCerdas, materialCerdas);
cerdas.position.set(0, 0.435, 0);
pincel.add(cerdas);

// fibras
for (let i = 0; i < 10; i++) {

const angulo = i * 0.628319;

const curvaCerda = new THREE.CatmullRomCurve3([
new THREE.Vector3(Math.sin(angulo) * 0.021, 0.447, Math.cos(angulo) * 0.021),
new THREE.Vector3(Math.sin(angulo) * 0.019, 0.475, Math.cos(angulo) * 0.019),
new THREE.Vector3(Math.sin(angulo) * 0.011, 0.5, Math.cos(angulo) * 0.011),
new THREE.Vector3(Math.sin(angulo) * 0.003, 0.519, Math.cos(angulo) * 0.003)
]);

const geometriaFibra = new THREE.TubeGeometry(curvaCerda, 8, 0.0012, 5, false);
const fibra = new THREE.Mesh(geometriaFibra, materialCartonOscuro);
pincel.add(fibra);

}

// pinceles
const pincel1 = pincel.clone();
pincel1.position.set(-0.025, 0.035, 0);
pincel1.rotation.z = 0.23;
recipiente.add(pincel1);

const pincel2 = pincel.clone();
pincel2.position.set(0.015, 0.035, -0.025);
pincel2.rotation.set(0.2, 0, -0.19);
pincel2.scale.set(1, 1.15, 1);
recipiente.add(pincel2);

const pincel3 = pincel.clone();
pincel3.position.set(0.025, 0.035, 0.025);
pincel3.rotation.set(-0.2, 0, -0.12);
pincel3.scale.set(0.8, 0.9, 0.8);
recipiente.add(pincel3);

const pincel4 = pincel.clone();
pincel4.position.set(-0.025, 0.035, -0.035);
pincel4.rotation.set(0.25, 0, 0.05);
pincel4.scale.set(0.85, 1.08, 0.85);
recipiente.add(pincel4);

recipiente.position.set(1.24, 0.865, -0.91);
grupo.add(recipiente);

// paleta
const paleta = new THREE.Group();

const formaPaleta = new THREE.Shape();
formaPaleta.moveTo(-0.22, 0);
formaPaleta.bezierCurveTo(-0.23, 0.14, -0.06, 0.2, 0.08, 0.16);
formaPaleta.bezierCurveTo(0.23, 0.14, 0.27, 0.02, 0.19, -0.09);
formaPaleta.bezierCurveTo(0.12, -0.2, -0.08, -0.19, -0.19, -0.1);
formaPaleta.quadraticCurveTo(-0.23, -0.05, -0.22, 0);

const aberturaPaleta = new THREE.Path();
aberturaPaleta.absellipse(0.13, -0.075, 0.032, 0.045, 0, 6.283185, true);
formaPaleta.holes.push(aberturaPaleta);

const geometriaPaleta = new THREE.ExtrudeGeometry(formaPaleta, {
depth: 0.012,
bevelEnabled: true,
bevelThickness: 0.004,
bevelSize: 0.004,
bevelSegments: 2,
curveSegments: 24
});

const cuerpoPaleta = new THREE.Mesh(geometriaPaleta, materialMaderaClara);
cuerpoPaleta.rotation.x = -1.57;
paleta.add(cuerpoPaleta);

// pintura
const geometriaGota = new THREE.SphereGeometry(0.036, 24, 16);

const gota1 = new THREE.Mesh(geometriaGota, materialRojo);
gota1.position.set(-0.15, 0.019, 0);
gota1.scale.set(1.1, 0.23, 0.85);
paleta.add(gota1);

const gota2 = new THREE.Mesh(geometriaGota, materialAmarillo);
gota2.position.set(-0.11, 0.019, -0.09);
gota2.scale.set(0.9, 0.22, 1.05);
paleta.add(gota2);

const gota3 = new THREE.Mesh(geometriaGota, materialVerde);
gota3.position.set(-0.015, 0.019, -0.115);
gota3.scale.set(1.1, 0.25, 0.85);
paleta.add(gota3);

const gota4 = new THREE.Mesh(geometriaGota, materialAzul);
gota4.position.set(0.08, 0.019, -0.1);
gota4.scale.set(0.9, 0.22, 1);
paleta.add(gota4);

const gota5 = new THREE.Mesh(geometriaGota, materialMorado);
gota5.position.set(-0.12, 0.019, 0.09);
gota5.scale.set(1.05, 0.24, 0.9);
paleta.add(gota5);

const gota6 = new THREE.Mesh(geometriaGota, materialBlanco);
gota6.position.set(-0.025, 0.019, 0.12);
gota6.scale.set(1, 0.22, 0.85);
paleta.add(gota6);

paleta.position.set(0.35, 0.869, -0.4);
paleta.rotation.y = -0.25;
grupo.add(paleta);

// pinceles de mesa
const pincelMesa = pincel.clone();
pincelMesa.position.set(0.91, 0.886, -0.3);
pincelMesa.rotation.set(1.57, 0, -0.4);
pincelMesa.scale.set(0.85, 0.85, 0.85);
grupo.add(pincelMesa);

const pincelMesa2 = pincel.clone();
pincelMesa2.position.set(1.17, 0.88, -0.32);
pincelMesa2.rotation.set(1.57, 0, -0.3);
pincelMesa2.scale.set(0.55, 0.7, 0.55);
grupo.add(pincelMesa2);

// caja
const caja = new THREE.Group();

// base
const geometriaBaseCaja = new THREE.BoxGeometry(0.98, 0.035, 0.62);
const baseCaja = new THREE.Mesh(geometriaBaseCaja, materialCartonOscuro);
baseCaja.position.set(0, 0.0175, 0);
caja.add(baseCaja);

// frente y fondo
const geometriaFrenteCaja = new THREE.BoxGeometry(0.98, 0.22, 0.025);

const frenteCaja = new THREE.Mesh(geometriaFrenteCaja, materialCarton);
frenteCaja.position.set(0, 0.145, 0.2975);
caja.add(frenteCaja);

const fondoCaja = new THREE.Mesh(geometriaFrenteCaja, materialCarton);
fondoCaja.position.set(0, 0.145, -0.2975);
caja.add(fondoCaja);

// laterales
const geometriaLateralCaja = new THREE.BoxGeometry(0.025, 0.22, 0.57);

const lateralCaja1 = new THREE.Mesh(geometriaLateralCaja, materialCartonOscuro);
lateralCaja1.position.set(-0.4775, 0.145, 0);
caja.add(lateralCaja1);

const lateralCaja2 = new THREE.Mesh(geometriaLateralCaja, materialCartonOscuro);
lateralCaja2.position.set(0.4775, 0.145, 0);
caja.add(lateralCaja2);

// divisiones
const geometriaDivisionCaja = new THREE.BoxGeometry(0.018, 0.15, 0.57);

const divisionCaja1 = new THREE.Mesh(geometriaDivisionCaja, materialCarton);
divisionCaja1.position.set(-0.155, 0.11, 0);
caja.add(divisionCaja1);

const divisionCaja2 = new THREE.Mesh(geometriaDivisionCaja, materialCarton);
divisionCaja2.position.set(0.155, 0.11, 0);
caja.add(divisionCaja2);

const geometriaDivisionCentral = new THREE.BoxGeometry(0.93, 0.148, 0.018);
const divisionCentral = new THREE.Mesh(geometriaDivisionCentral, materialCartonOscuro);
divisionCentral.position.set(0, 0.109, 0);
caja.add(divisionCentral);

// bordes
const geometriaBordeCaja = new THREE.BoxGeometry(0.98, 0.018, 0.035);

const bordeCaja1 = new THREE.Mesh(geometriaBordeCaja, materialCartonOscuro);
bordeCaja1.position.set(0, 0.264, 0.2975);
caja.add(bordeCaja1);

const bordeCaja2 = new THREE.Mesh(geometriaBordeCaja, materialCartonOscuro);
bordeCaja2.position.set(0, 0.264, -0.2975);
caja.add(bordeCaja2);

// refuerzos
const geometriaRefuerzo = new THREE.BoxGeometry(0.06, 0.22, 0.006);

const refuerzo1 = new THREE.Mesh(geometriaRefuerzo, materialCrema);
refuerzo1.position.set(-0.4, 0.145, 0.313);
caja.add(refuerzo1);

const refuerzo2 = new THREE.Mesh(geometriaRefuerzo, materialCrema);
refuerzo2.position.set(0.4, 0.145, 0.313);
caja.add(refuerzo2);

// caja blanca
const cajaBlanca = caja.clone();

for (let i = 0; i < 6; i++) {
const esferaCaja = esferaBlanca.clone();
esferaCaja.position.set(-0.31 + i % 3 * 0.31, 0.1575, -0.145 + Math.floor(i / 3) * 0.29);
esferaCaja.scale.set(0.35, 0.35, 0.35);
esferaCaja.rotation.y = i * 0.5;
cajaBlanca.add(esferaCaja);
}

cajaBlanca.position.set(-0.76, 0.2725, -0.68);
grupo.add(cajaBlanca);

// caja decorada
const cajaTerminada = caja.clone();

for (let i = 0; i < 6; i++) {
const esferaCaja = esferaOriginal.esfera.clone();
esferaCaja.position.set(-0.31 + i % 3 * 0.31, 0.1575, -0.145 + Math.floor(i / 3) * 0.29);
esferaCaja.scale.set(0.35, 0.35, 0.35);
esferaCaja.rotation.y = i * 0.85;
cajaTerminada.add(esferaCaja);
}

cajaTerminada.position.set(0.76, 0.2725, -0.68);
grupo.add(cajaTerminada);

// caja de herramientas
const cajaHerramientas = new THREE.Group();

// cuerpo
const geometriaCajaHerramientas = new THREE.BoxGeometry(0.38, 0.19, 0.4);
const cuerpoCajaHerramientas = new THREE.Mesh(geometriaCajaHerramientas, materialMadera);
cuerpoCajaHerramientas.position.set(0, 0.095, 0);
cajaHerramientas.add(cuerpoCajaHerramientas);

// tapa
const geometriaTapaHerramientas = new THREE.BoxGeometry(0.41, 0.045, 0.43);
const tapaHerramientas = new THREE.Mesh(geometriaTapaHerramientas, materialMaderaClara);
tapaHerramientas.position.set(0, 0.2125, 0);
cajaHerramientas.add(tapaHerramientas);

// cerradura
const geometriaCerradura = new THREE.BoxGeometry(0.065, 0.075, 0.015);
const cerradura = new THREE.Mesh(geometriaCerradura, materialDorado);
cerradura.position.set(0, 0.18, 0.218);
cajaHerramientas.add(cerradura);

const geometriaAberturaCerradura = new THREE.CircleGeometry(0.009, 16);
const aberturaCerradura = new THREE.Mesh(geometriaAberturaCerradura, materialMaderaOscura);
aberturaCerradura.position.set(0, 0.17, 0.227);
cajaHerramientas.add(aberturaCerradura);

// asa
const geometriaAsaCaja = new THREE.TorusGeometry(0.065, 0.009, 10, 24, 3.141593);
const asaCaja = new THREE.Mesh(geometriaAsaCaja, materialMetal);
asaCaja.position.set(0, 0.235, 0);
cajaHerramientas.add(asaCaja);

// refuerzos
const geometriaRefuerzoMetal = new THREE.BoxGeometry(0.035, 0.19, 0.008);

const refuerzoMetal1 = new THREE.Mesh(geometriaRefuerzoMetal, materialDorado);
refuerzoMetal1.position.set(-0.165, 0.095, 0.205);
cajaHerramientas.add(refuerzoMetal1);

const refuerzoMetal2 = new THREE.Mesh(geometriaRefuerzoMetal, materialDorado);
refuerzoMetal2.position.set(0.165, 0.095, 0.205);
cajaHerramientas.add(refuerzoMetal2);

cajaHerramientas.position.set(0, 0.2725, -0.68);
grupo.add(cajaHerramientas);

}
}