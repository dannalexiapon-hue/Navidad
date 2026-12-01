import *as THREE from "../js/three.module.js";
export  default function nochebuena({x,y,z}){ 


// FLOR DE NOCHEBUENA 

// PETALO ROJO 1
var geometryB1 = new THREE.SphereGeometry(1, 32, 32);
var materialB1 = new THREE.MeshLambertMaterial({color: 0xe60026});
var meshB1 = new THREE.Mesh(geometryB1, materialB1);
meshB1.scale.set(0.65, 1.25, 0.48);
meshB1.position.set(0, 0.85, 0.15);
meshB1.rotation.z = 0;
//scene.add(meshB1);

// PETALO ROJO 2
var geometryB2 = new THREE.SphereGeometry(1, 32, 32);
var materialB2 = new THREE.MeshLambertMaterial({color: 0xc90024});
var meshB2 = new THREE.Mesh(geometryB2, materialB2);
meshB2.scale.set(0.65, 1.25, 0.48);
meshB2.position.set(0.75, 0.45, 0.2);
meshB2.rotation.z = -0.9;
//scene.add(meshB2);

// PETALO ROJO 3
var geometryB3 = new THREE.SphereGeometry(1, 32, 32);
var materialB3 = new THREE.MeshLambertMaterial({color: 0xe60026});
var meshB3 = new THREE.Mesh(geometryB3, materialB3);
meshB3.scale.set(0.65, 1.25, 0.48);
meshB3.position.set(0.75, -0.45, 0.15);
meshB3.rotation.z = -2.2;
//scene.add(meshB3);

// PETALO ROJO 4
var geometryB4 = new THREE.SphereGeometry(1, 32, 32);
var materialB4 = new THREE.MeshLambertMaterial({color: 0xc90024});
var meshB4 = new THREE.Mesh(geometryB4, materialB4);
meshB4.scale.set(0.65, 1.25, 0.48);
meshB4.position.set(0, -0.85, 0.2);
meshB4.rotation.z = Math.PI;
//scene.add(meshB4);

// PETALO ROJO 5
var geometryB5 = new THREE.SphereGeometry(1, 32, 32);
var materialB5 = new THREE.MeshLambertMaterial({color: 0xe60026});
var meshB5 = new THREE.Mesh(geometryB5, materialB5);
meshB5.scale.set(0.65, 1.25, 0.48);
meshB5.position.set(-0.75, -0.45, 0.15);
meshB5.rotation.z = 2.2;
//scene.add(meshB5);

// PETALO ROJO 6
var geometryB6 = new THREE.SphereGeometry(1, 32, 32);
var materialB6 = new THREE.MeshLambertMaterial({color: 0xc90024});
var meshB6 = new THREE.Mesh(geometryB6, materialB6);
meshB6.scale.set(0.65, 1.25, 0.48);
meshB6.position.set(-0.75, 0.45, 0.2);
meshB6.rotation.z = 0.9;
//scene.add(meshB6);

// PETALOS INTERIORES
var geometryB7 = new THREE.SphereGeometry(0.75, 32, 32);
var materialB7 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshB7 = new THREE.Mesh(geometryB7, materialB7);
meshB7.scale.set(0.65, 0.85, 0.55);
meshB7.position.set(0, 0.45, 0.5);
meshB7.rotation.z = 0.5;
//scene.add(meshB7);

var geometryB8 = new THREE.SphereGeometry(0.75, 32, 32);
var materialB8 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshB8 = new THREE.Mesh(geometryB8, materialB8);
meshB8.scale.set(0.65, 0.85, 0.55);
meshB8.position.set(0.45, -0.2, 0.5);
meshB8.rotation.z = -0.6;
//scene.add(meshB8);

var geometryB9 = new THREE.SphereGeometry(0.75, 32, 32);
var materialB9 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshB9 = new THREE.Mesh(geometryB9, materialB9);
meshB9.scale.set(0.65, 0.85, 0.55);
meshB9.position.set(-0.45, -0.2, 0.5);
meshB9.rotation.z = 0.6;
//scene.add(meshB9);

// HOJA VERDE IZQUIERDA
var geometryB10 = new THREE.SphereGeometry(1, 32, 32);
var materialB10 = new THREE.MeshLambertMaterial({color: 0x176b36});
var meshB10 = new THREE.Mesh(geometryB10, materialB10);
meshB10.scale.set(0.75, 1.15, 0.4);
meshB10.position.set(-1.1, -1.1, -0.2);
meshB10.rotation.z = 0.8;
//scene.add(meshB10);

// HOJA VERDE DERECHA
var geometryB11 = new THREE.SphereGeometry(1, 32, 32);
var materialB11 = new THREE.MeshLambertMaterial({color: 0x228b45});
var meshB11 = new THREE.Mesh(geometryB11, materialB11);
meshB11.scale.set(0.75, 1.15, 0.4);
meshB11.position.set(1.1, -1.1, -0.2);
meshB11.rotation.z = -0.8;
//scene.add(meshB11);

// CENTRO AMARILLO
var geometryB12 = new THREE.SphereGeometry(0.3, 32, 32);
var materialB12 = new THREE.MeshLambertMaterial({color: 0xffd60a});
var meshB12 = new THREE.Mesh(geometryB12, materialB12);
meshB12.position.set(0, 0, 1);
//scene.add(meshB12);

// BOTONES DEL CENTRO
var geometryB13 = new THREE.SphereGeometry(0.12, 20, 20);
var materialB13 = new THREE.MeshLambertMaterial({color: 0xffa500});

var meshB13 = new THREE.Mesh(geometryB13, materialB13);
meshB13.position.set(-0.2, 0.15, 1.15);
//scene.add(meshB13);

var meshB14 = new THREE.Mesh(geometryB13, materialB13);
meshB14.position.set(0.2, 0.15, 1.15);
//scene.add(meshB14);

var meshB15 = new THREE.Mesh(geometryB13, materialB13);
meshB15.position.set(0, -0.2, 1.15);
//scene.add(meshB15);













        //espacio para colocar el grupo
      const nochebuena1 = new THREE.Group();
      nochebuena1.add(meshB1,meshB2,meshB3,meshB4,meshB5,meshB6,meshB7,meshB8,
        meshB9,meshB10,meshB11,meshB12,meshB13,meshB14,meshB15

      );
  nochebuena1.position.set(x,y,z); //no cololocar valor a x,y,z
          return nochebuena1;}
  