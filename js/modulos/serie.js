import * as THREE from 'three';

export class serie {
constructor(color = 0xff2424, activarLuz = true) {

this.serie = new THREE.Group();
const grupo = this.serie;

// materiales
const verde = new THREE.MeshBasicMaterial({
color: 0x193b25
});

const luz = new THREE.MeshBasicMaterial({
color: color
});

const brillo = new THREE.MeshBasicMaterial({
color: color,
transparent: true,
opacity: 0.35,
blending: THREE.AdditiveBlending,
depthWrite: false
});

const resplandor = new THREE.MeshBasicMaterial({
color: color,
transparent: true,
opacity: 0.15,
blending: THREE.AdditiveBlending,
depthWrite: false
});

verde.userData.luz = true;
luz.userData.luz = true;
brillo.userData.luz = true;
resplandor.userData.luz = true;

// base
const geometriaBase = new THREE.CylinderGeometry(0.035, 0.035, 0.06, 8);
const base = new THREE.Mesh(geometriaBase, verde);
base.position.set(0, 0.03, 0);
grupo.add(base);

// foco
const geometriaFoco = new THREE.SphereGeometry(0.055, 8, 8);
const foco = new THREE.Mesh(geometriaFoco, luz);
foco.position.set(0, 0.11, 0);
foco.scale.set(0.8, 1.3, 0.8);
grupo.add(foco);

// brillo
const geometriaBrillo = new THREE.SphereGeometry(0.09, 8, 8);
const brillo1 = new THREE.Mesh(geometriaBrillo, brillo);
brillo1.position.set(0, 0.11, 0);
grupo.add(brillo1);

// resplandor
const geometriaResplandor = new THREE.SphereGeometry(0.15, 8, 8);
const brillo2 = new THREE.Mesh(geometriaResplandor, resplandor);
brillo2.position.set(0, 0.11, 0);
grupo.add(brillo2);

// iluminacion
if (activarLuz) {
const iluminacion = new THREE.PointLight(color, 1.5, 0.8, 2);
iluminacion.position.set(0, 0.11, 0);
iluminacion.castShadow = false;
iluminacion.userData.parpadeo = true;
grupo.add(iluminacion);
}

// parpadeo
luz.userData.parpadeo = true;
brillo.userData.parpadeo = true;
resplandor.userData.parpadeo = true;

}
}