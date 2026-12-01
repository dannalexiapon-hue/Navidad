import *as THREE from "../js/three.module.js";
export  default function mono({x,y,z}){ 

// MOÑO ROJO


// LAZO IZQUIERDO
var geometryM1 = new THREE.SphereGeometry(0.9, 32, 32);
var materialM1 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM1 = new THREE.Mesh(geometryM1, materialM1);
meshM1.position.set(-0.75, 9.3, 1);
meshM1.scale.set(1, 0.75, 0.55);
meshM1.rotation.z = 0.35;
meshM1.rotation.y = -0.25;
//scene.add(meshM1);

// LAZO DERECHO
var geometryM2 = new THREE.SphereGeometry(0.9, 32, 32);
var materialM2 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM2 = new THREE.Mesh(geometryM2, materialM2);
meshM2.position.set(0.75, 9.3, 1);
meshM2.scale.set(1, 0.75, 0.55);
meshM2.rotation.z = -0.35;
meshM2.rotation.y = 0.25;
//scene.add(meshM2);

// PLIEGUE INTERIOR IZQUIERDO
var geometryM3 = new THREE.SphereGeometry(0.35, 24, 24);
var materialM3 = new THREE.MeshLambertMaterial({color: 0xc90036});
var meshM3 = new THREE.Mesh(geometryM3, materialM3);
meshM3.position.set(-0.55, 9.3, 1.48);
meshM3.scale.set(0.7, 0.8, 0.35);
//scene.add(meshM3);

// PLIEGUE INTERIOR DERECHO
var geometryM4 = new THREE.SphereGeometry(0.35, 24, 24);
var materialM4 = new THREE.MeshLambertMaterial({color: 0xc90036});
var meshM4 = new THREE.Mesh(geometryM4, materialM4);
meshM4.position.set(0.55, 9.3, 1.48);
meshM4.scale.set(0.7, 0.8, 0.35);
//scene.add(meshM4);

// NUDO CENTRAL REDONDITO
var geometryM5 = new THREE.SphereGeometry(0.48, 32, 32);
var materialM5 = new THREE.MeshLambertMaterial({color: 0xffe66d});
var meshM5 = new THREE.Mesh(geometryM5, materialM5);
meshM5.position.set(0, 9.3, 1.65);
meshM5.scale.set(0.85, 0.6, 0.65);
//scene.add(meshM5);

// COLA IZQUIERDA
var geometryM6 = new THREE.BoxGeometry(0.55, 1.5, 0.3);
var materialM6 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM6 = new THREE.Mesh(geometryM6, materialM6);
meshM6.position.set(-0.55, 8, 0.95);
meshM6.rotation.z = 0.2;
//scene.add(meshM6);

// PUNTA IZQUIERDA
var geometryM7 = new THREE.ConeGeometry(0.35, 0.5, 4);
var materialM7 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM7 = new THREE.Mesh(geometryM7, materialM7);
meshM7.position.set(-0.7, 7.15, 0.95);
meshM7.rotation.z = Math.PI;
//scene.add(meshM7);

// COLA DERECHA
var geometryM8 = new THREE.BoxGeometry(0.55, 1.5, 0.3);
var materialM8 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM8 = new THREE.Mesh(geometryM8, materialM8);
meshM8.position.set(0.55, 8, 0.95);
meshM8.rotation.z = -0.2;
//scene.add(meshM8);

// PUNTA DERECHA
var geometryM9 = new THREE.ConeGeometry(0.35, 0.5, 4);
var materialM9 = new THREE.MeshLambertMaterial({color: 0xff1744});
var meshM9 = new THREE.Mesh(geometryM9, materialM9);
meshM9.position.set(0.7, 7.15, 0.95);
meshM9.rotation.z = Math.PI;
//scene.add(meshM9);

// DETALLES amarillos
var geometryM10 = new THREE.SphereGeometry(0.12, 16, 16);
var materialM10 = new THREE.MeshLambertMaterial({color: 0xffd60a});

var meshM10 = new THREE.Mesh(geometryM10, materialM10);
meshM10.position.set(-1.25, 9.55, 1.35);
//scene.add(meshM10);

var meshM11 = new THREE.Mesh(geometryM10, materialM10);
meshM11.position.set(1.25, 9.55, 1.35);
//scene.add(meshM11);



        //espacio para colocar el grupo
      const mono1 = new THREE.Group();
      mono1.add(meshM1,meshM2,meshM3,meshM4,meshM5,meshM6,meshM7,meshM8,meshM9,meshM10,meshM11

      );
  mono1.position.set(x,y,z); //no cololocar valor a x,y,z
          return mono1;
  
  }
  