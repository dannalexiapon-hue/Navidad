import * as THREE from "../js/three.module.js";
export default function E09({x,y,z}){

var palo = new THREE.CylinderGeometry(0.015, 0.015, 2.8, 10);
var palomat = new THREE.MeshLambertMaterial({
     color: 0x22252a });
var meshpalo = new THREE.Mesh(palo, palomat);
meshpalo.position.set(-0.55, -0.4, 0);
meshpalo.rotation.z = 0.12;
//scene.add(meshpalo);
//chispa
var chispa = new THREE.TorusGeometry(1.1, 0.045, 12, 24, 1.3);
var chispamat = new THREE.MeshLambertMaterial({
     color: 0xff5722 });

var meshc1 = new THREE.Mesh(chispa, chispamat);
meshc1.position.set(-1.75, 0.5, 0.05);
meshc1.rotation.set(0.2, 0.3, -0.4);
//scene.add(meshc1);

// 2
var meshc2 = new THREE.Mesh(chispa, chispamat);
meshc2.position.set(0.2, 1.45, 0.05);
meshc2.rotation.set(-0.2, -0.2, -2.2);
//scene.add(meshc2); 

//3
var meshc3 = new THREE.Mesh(chispa, chispamat);
meshc3.position.set(-1.1, -0.35, -0.05);
meshc3.rotation.set(-0.1, 0.3, 1.2);
//scene.add(meshc3);

//chispa 2
var chispa2mat = new THREE.MeshLambertMaterial({ 
color: 0xe64a19 });
var meshc4 = new THREE.Mesh(chispa, chispa2mat);
meshc4.position.set(-1.65, 0.3, -0.05);
meshc4.rotation.set(0.1, -0.3, -0.8);
//scene.add(meshc4);

var meshc5 = new THREE.Mesh(chispa, chispa2mat);
meshc5.position.set(0.3, 0.1, 0.1);
meshc5.rotation.set(-0.3, 0.1, 2.6);
//scene.add(meshc5);

//chispa3
var chispa3mat = new THREE.MeshLambertMaterial({
     color: 0xffa726 });
var meshc6 = new THREE.Mesh(chispa, chispa3mat);
meshc6.position.set(-1.85, 0.65, 0.1);
meshc6.rotation.set(-0.2, 0.2, -0.1);
//scene.add(meshc6);

var meshc7 = new THREE.Mesh(chispa, chispa3mat);
meshc7.position.set(0.4, 0.7, -0.05);
meshc7.rotation.set(0.2, 0.3, -2.9);
//scene.add(meshc7);

//chispa4
var chispa4mat = new THREE.MeshLambertMaterial({ 
    color: 0xffb74d });
var meshc8 = new THREE.Mesh(chispa, chispa4mat);
meshc8.position.set(-0.5, 1.65, 0.1);
meshc8.rotation.set(0.3, 0.1, -1.5);
//scene.add(meshc8);

var meshc9 = new THREE.Mesh(chispa, chispa4mat);
meshc9.position.set(-0.3, -0.4, 0.05);
meshc9.rotation.set(0.2, -0.2, 1.9);
//scene.add(meshc9);



//palo2
var palo2 = new THREE.CylinderGeometry(0.015, 0.015, 3.4, 10);
var palo2mat = new THREE.MeshLambertMaterial({ color: 0x22252a });
var meshpalo2 = new THREE.Mesh(palo2, palo2mat);
meshpalo2.position.set(-0.1, 0.1, -0.1);
meshpalo2.rotation.z = -0.14;
//scene.add(meshpalo2);


var chispa2 = new THREE.TorusGeometry(1.1, 0.045, 12, 24, 1.3);
var meshc10 = new THREE.Mesh(chispa2, chispamat);
meshc10.position.set(-0.9, 1.7, 0.05);
meshc10.rotation.set(0.2, -0.2, -0.5);
//scene.add(meshc10);

// Chispa 11
var meshc11 = new THREE.Mesh(chispa2, chispamat);
meshc11.position.set(-0.7, 2.1, 0.1);
meshc11.rotation.set(-0.2, 0.3, -1.0);
//scene.add(meshc11);

// Chispa 12
var meshc12 = new THREE.Mesh(chispa2, chispamat);
meshc12.position.set(-0.1, 2.3, -0.05);
meshc12.rotation.set(0.3, 0.1, -1.5);
//scene.add(meshc12);

// Chispa 13
var meshc13 = new THREE.Mesh(chispa2, chispa2mat);
meshc13.position.set(0.6, 2.2, 0.1);
meshc13.rotation.set(-0.1, -0.3, -2.0);
//scene.add(meshc13);

var meshc14 = new THREE.Mesh(chispa2, chispa2mat);
meshc14.position.set(1.1, 1.75, 0.05);
meshc14.rotation.set(0.2, 0.2, -2.6);
//scene.add(meshc14);

var meshc15 = new THREE.Mesh(chispa2, chispa3mat);
meshc15.position.set(1.2, 1.1, -0.05);
meshc15.rotation.set(-0.3, 0.1, 3.0);
//scene.add(meshc15);

var meshc16 = new THREE.Mesh(chispa2, chispa3mat);
meshc16.position.set(0.9, 0.5, 0.1);
meshc16.rotation.set(0.1, -0.2, 2.3);
//scene.add(meshc16);

var meshc17 = new THREE.Mesh(chispa2, chispa4mat);
meshc17.position.set(0.3, 0.25, 0.05);
meshc17.rotation.set(-0.2, 0.3, 1.7);
//scene.add(meshc17);

var meshc18 = new THREE.Mesh(chispa2, chispa4mat);
meshc18.position.set(-0.4, 0.4, -0.05);
meshc18.rotation.set(0.3, -0.1, 1.1);
//scene.add(meshc18);

//bolitas de luz

var luz = new THREE.SphereGeometry(0.045, 12, 12);
var luzmat = new THREE.MeshLambertMaterial({ 
    color: 0xffffff });
var meshluz = new THREE.Mesh(luz, luzmat);
meshluz.position.set(-1.25, 1.15, 0.15);
//scene.add(meshluz);

var meshluz2 = new THREE.Mesh(luz, luzmat);
meshluz2.position.set(-0.35, 0.65, 0.18);
//scene.add(meshluz2);

var meshluz3 = new THREE.Mesh(luz, luzmat);
meshluz3.position.set(0.25, 2.05, 0.15);
//scene.add(meshluz3);

var meshluz4 = new THREE.Mesh(luz, luzmat);
meshluz4.position.set(0.85, 1.35, 0.15);
//scene.add(meshluz4);

const varitaluz = new THREE.Group();
varitaluz.add(meshpalo,meshc1,meshc2,meshc3,meshc4,meshc5,meshc6,meshc7,meshc8,meshc9,meshc10,meshc11,meshc12,meshc13,meshc14,meshc15,meshc16,meshc17,meshc18,meshluz,meshluz2,meshluz3,meshluz4,meshpalo2);
varitaluz.position.set(x,y,z);
return varitaluz;

}

