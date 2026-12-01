import *as THREE from "../js/three.module.js";
export  default function dulces({x,y,z}){ 

  
// DULCE 1: CARAMELO REDONDO MORADO


// CUERPO MORADO
var geometryD1 = new THREE.CylinderGeometry(0.9, 0.9, 0.4, 48);
var materialD1 = new THREE.MeshLambertMaterial({color: 0x76518f});
var meshD1 = new THREE.Mesh(geometryD1, materialD1);
meshD1.position.set(0, 3.5, 0);
meshD1.rotation.x = Math.PI / 2;
//scene.add(meshD1);

//  LILA
var geometryD2 = new THREE.CylinderGeometry(0.82, 0.82, 0.42, 48);
var materialD2 = new THREE.MeshLambertMaterial({color: 0xc8a9e8});
var meshD2 = new THREE.Mesh(geometryD2, materialD2);
meshD2.position.set(0, 3.5, 0.03);
meshD2.rotation.x = Math.PI / 2;
//scene.add(meshD2);

// CIRCULO CREMA 1
var geometryD3 = new THREE.TorusGeometry(0.58, 0.09, 16, 48);
var materialD3 = new THREE.MeshLambertMaterial({color: 0xffefd9});
var meshD3 = new THREE.Mesh(geometryD3, materialD3);
meshD3.position.set(0, 3.5, 0.27);
//scene.add(meshD3);

// CENTRO CREMA 2
var geometryD4 = new THREE.SphereGeometry(0.2, 24, 24);
var materialD4 = new THREE.MeshLambertMaterial({color: 0xffefd9});
var meshD4 = new THREE.Mesh(geometryD4, materialD4);
meshD4.position.set(0, 3.5, 0.29);
meshD4.scale.set(1, 1, 0.35);
//scene.add(meshD4);

// DETALLES DE ESPIRAL
var geometryD5 = new THREE.SphereGeometry(0.13, 20, 20);
var materialD5 = new THREE.MeshLambertMaterial({color: 0xffefd9});

var meshD5 = new THREE.Mesh(geometryD5, materialD5);
meshD5.position.set(0.32, 3.75, 0.3);
meshD5.scale.set(1.5, 0.7, 0.4);
//scene.add(meshD5);

var meshD6 = new THREE.Mesh(geometryD5, materialD5);
meshD6.position.set(0.48, 3.55, 0.3);
meshD6.scale.set(1.5, 0.7, 0.4);
//scene.add(meshD6);

// ENVOLTURA IZQUIERDA
var geometryD7 = new THREE.SphereGeometry(0.5, 24, 24);
var materialD7 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD7 = new THREE.Mesh(geometryD7, materialD7);
meshD7.position.set(-1.25, 3.5, 0);
meshD7.scale.set(0.9, 0.55, 0.4);
meshD7.rotation.z = 0.5;
//scene.add(meshD7);

// cono IZQUIERDO
var geometryD8 = new THREE.ConeGeometry(0.4, 0.85, 16);
var materialD8 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD8 = new THREE.Mesh(geometryD8, materialD8);
meshD8.position.set(-1.65, 3.5, 0);
meshD8.rotation.z = Math.PI / 2;
//scene.add(meshD8);

// ENVOLTURA DERECHA
var geometryD9 = new THREE.SphereGeometry(0.5, 24, 24);
var materialD9 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD9 = new THREE.Mesh(geometryD9, materialD9);
meshD9.position.set(1.25, 3.5, 0);
meshD9.scale.set(0.9, 0.55, 0.4);
meshD9.rotation.z = -0.5;
//scene.add(meshD9);

// cono DERECHO
var geometryD10 = new THREE.ConeGeometry(0.4, 0.85, 16);
var materialD10 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD10 = new THREE.Mesh(geometryD10, materialD10);
meshD10.position.set(1.65, 3.5, 0);
meshD10.rotation.z = -Math.PI / 2;
//scene.add(meshD10);



// DULCE 2: CARAMELO RECTANGULAR VERDE


// CUERPO VERDE
var geometryD11 = new THREE.BoxGeometry(1.8, 1.1, 0.75);
var materialD11 = new THREE.MeshLambertMaterial({color: 0x65c6a9});
var meshD11 = new THREE.Mesh(geometryD11, materialD11);
meshD11.position.set(0, 0, 0);
//scene.add(meshD11);

// linea ROSA 1
var geometryD12 = new THREE.BoxGeometry(0.22, 1.13, 0.78);
var materialD12 = new THREE.MeshLambertMaterial({color: 0xf078a5});
var meshD12 = new THREE.Mesh(geometryD12, materialD12);
var meshD12 = new THREE.Mesh(geometryD12, materialD12);
meshD12.position.set(-0.55, 0, 0.03);
meshD12.rotation.z = -0.35;
//scene.add(meshD12);

// linea ROSA 2
var geometryD13 = new THREE.BoxGeometry(0.22, 1.13, 0.78);
var materialD13 = new THREE.MeshLambertMaterial({color: 0xf078a5});
var meshD13 = new THREE.Mesh(geometryD13, materialD13);
meshD13.position.set(0, 0, 0.03);
meshD13.rotation.z = -0.35;
//scene.add(meshD13);

// linea ROSA 3
var geometryD14 = new THREE.BoxGeometry(0.22, 1.13, 0.78);
var materialD14 = new THREE.MeshLambertMaterial({color: 0xf078a5});
var meshD14 = new THREE.Mesh(geometryD14, materialD14);
meshD14.position.set(0.55, 0, 0.03);
meshD14.rotation.z = -0.35;
//scene.add(meshD14);

// ENVOLTURA IZQUIERDA
var geometryD15 = new THREE.SphereGeometry(0.55, 24, 24);
var materialD15 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD15 = new THREE.Mesh(geometryD15, materialD15);
meshD15.position.set(-1.3, 0, 0);
meshD15.scale.set(0.8, 0.5, 0.4);
//scene.add(meshD15);

// PUNTA IZQUIERDA
var geometryD16 = new THREE.ConeGeometry(0.4, 0.9, 16);
var materialD16 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD16 = new THREE.Mesh(geometryD16, materialD16);
meshD16.position.set(-1.8, 0, 0);
meshD16.rotation.z = Math.PI / 2;
//scene.add(meshD16);

// ENVOLTURA DERECHA
var geometryD17 = new THREE.SphereGeometry(0.55, 24, 24);
var materialD17 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD17 = new THREE.Mesh(geometryD17, materialD17);
meshD17.position.set(1.3, 0, 0);
meshD17.scale.set(0.8, 0.5, 0.4);
//scene.add(meshD17);

// PUNTA DERECHA
var geometryD18 = new THREE.ConeGeometry(0.4, 0.9, 16);
var materialD18 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD18 = new THREE.Mesh(geometryD18, materialD18);
meshD18.position.set(1.8, 0, 0);
meshD18.rotation.z = -Math.PI / 2;
//scene.add(meshD18);



// DULCE 3:  REDONDO ROSA


// CUERPO ROSA
var geometryD19 = new THREE.CylinderGeometry(0.95, 0.95, 0.45, 48);
var materialD19 = new THREE.MeshLambertMaterial({color: 0xb83268});
var meshD19 = new THREE.Mesh(geometryD19, materialD19);
meshD19.position.set(0, -3.5, 0);
meshD19.rotation.x = Math.PI / 2;
//scene.add(meshD19);

// fondo ROSA
var geometryD20 = new THREE.CylinderGeometry(0.87, 0.87, 0.47, 48);
var materialD20 = new THREE.MeshLambertMaterial({color: 0xf078a5});
var meshD20 = new THREE.Mesh(geometryD20, materialD20);
meshD20.position.set(0, -3.5, 0.03);
meshD20.rotation.x = Math.PI / 2;
//scene.add(meshD20);

// CENTRO ROSA CLARO
var geometryD21 = new THREE.SphereGeometry(0.35, 24, 24);
var materialD21 = new THREE.MeshLambertMaterial({color: 0xffc2d7});
var meshD21 = new THREE.Mesh(geometryD21, materialD21);
meshD21.position.set(0, -3.5, 0.28);
meshD21.scale.set(1, 1, 0.3);
//scene.add(meshD21);

// ESPIRAL DECORATIVA
var geometryD22 = new THREE.SphereGeometry(0.35, 24, 24);
var materialD22 = new THREE.MeshLambertMaterial({color: 0xffc2d7});

var meshD22 = new THREE.Mesh(geometryD22, materialD22);
meshD22.position.set(-0.35, -3.3, 0.3);
meshD22.scale.set(0.8, 0.35, 0.3);
meshD22.rotation.z = 0.6;
//scene.add(meshD22);

var meshD23 = new THREE.Mesh(geometryD22, materialD22);
meshD23.position.set(0.35, -3.7, 0.3);
meshD23.scale.set(0.8, 0.35, 0.3);
meshD23.rotation.z = 0.6;
//scene.add(meshD23);

// ENVOLTURA IZQUIERDA
var geometryD24 = new THREE.SphereGeometry(0.55, 24, 24);
var materialD24 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD24 = new THREE.Mesh(geometryD24, materialD24);
meshD24.position.set(-1.3, -3.5, 0);
meshD24.scale.set(0.9, 0.55, 0.4);
meshD24.rotation.z = 0.5;
//scene.add(meshD24);

// PUNTA IZQUIERDA
var geometryD25 = new THREE.ConeGeometry(0.4, 0.85, 16);
var materialD25 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD25 = new THREE.Mesh(geometryD25, materialD25);
meshD25.position.set(-1.7, -3.5, 0);
meshD25.rotation.z = Math.PI / 2;
//scene.add(meshD25);

// ENVOLTURA DERECHA
var geometryD26 = new THREE.SphereGeometry(0.55, 24, 24);
var materialD26 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD26 = new THREE.Mesh(geometryD26, materialD26);
meshD26.position.set(1.3, -3.5, 0);
meshD26.scale.set(0.9, 0.55, 0.4);
meshD26.rotation.z = -0.5;
//scene.add(meshD26);

// PUNTA DERECHA
var geometryD27 = new THREE.ConeGeometry(0.4, 0.85, 16);
var materialD27 = new THREE.MeshLambertMaterial({color: 0xffead7});
var meshD27 = new THREE.Mesh(geometryD27, materialD27);
meshD27.position.set(1.7, -3.5, 0);
meshD27.rotation.z = -Math.PI / 2;
//scene.add(meshD27);


   

         //espacio para colocar el grupo
    const dulces1 = new THREE.Group();
    dulces1.add(meshD1,meshD2,meshD3,meshD4,meshD5,meshD6,meshD7,meshD8,meshD9,meshD10,
        meshD11,meshD12,meshD13,meshD14,meshD15,meshD16,meshD17,meshD18,meshD19,
        meshD20,meshD21,meshD22,meshD23,meshD24,meshD25,meshD26,meshD27

    );
dulces1.position.set(x,y,z); //no cololocar valor a x,y,z
        return dulces1;}