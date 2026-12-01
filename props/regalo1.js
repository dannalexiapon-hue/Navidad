import * as THREE from "../js/three.module.js";
export default function E19({x,y,z}){

var caja = new THREE.BoxGeometry(8,8,8,6,6,6);
var cajamat = new THREE.MeshLambertMaterial({
    color: 0X4B00CC,
    side: THREE.DoubleSide
});

var meshca= new THREE.Mesh(caja,cajamat);
//scene.add(meshca);

var lis = new THREE.BoxGeometry(2,0.2,8,2,2,2);
var lismat = new THREE.MeshLambertMaterial({
    color: 0X828282,
    side: THREE.DoubleSide
});

var meshlis= new THREE.Mesh(lis,lismat);
meshlis.position.set(0,4, 0);
meshca.add(meshlis);

var meshlis1= new THREE.Mesh(lis,lismat);
meshlis1.position.set(0,0,4); 
meshlis1.rotation.x= Math.PI / 2;
meshca.add(meshlis1);

var meshlis2= new THREE.Mesh(lis,lismat);
meshlis2.position.set(0,0,-4); 
meshlis2.rotation.x= Math.PI / 2;
meshca.add(meshlis2);

var meshlis3= new THREE.Mesh(lis,lismat);
meshlis3.position.set(4,0,0); 
meshlis3.rotation.set( Math.PI / 2,0,Math.PI / 2,)
meshca.add(meshlis3);

var meshlis4= new THREE.Mesh(lis,lismat);
meshlis4.position.set(-4,0,0); 
meshlis4.rotation.set( Math.PI / 2,0,Math.PI / 2);
meshca.add(meshlis4);

var meshlis5= new THREE.Mesh(lis,lismat);
meshlis5.position.set(0,4,0); 
meshlis5.rotation.set( Math.PI / 2,Math.PI / 2,Math.PI / 2)
meshca.add(meshlis5);

// moño
var moño = new THREE.SphereGeometry(1);
var moñomat = new THREE.MeshLambertMaterial({
    color: 0Xb10025,
    side: THREE.DoubleSide
});
var meshmo = new THREE.Mesh(moño,moñomat);
meshmo.position.set(0,4,0);
//scene.add(meshmo);


var moño2 = new THREE.SphereGeometry(2);
var meshmo2 = new THREE.Mesh(moño2,moñomat);
meshmo2.position.set(2,1,0);
meshmo2.rotation.z = -Math.PI/3;
meshmo2.scale.z= .3;
meshmo2.scale.x= .5;
meshmo.add(meshmo2);

var moño3 = new THREE.SphereGeometry(2);
var meshmo3 = new THREE.Mesh(moño3,moñomat);
meshmo3.position.set(-2,1,0);
meshmo3.rotation.z = Math.PI/3;
meshmo3.scale.z= .3;
meshmo3.scale.x= .5;
meshmo.add(meshmo3);


const rega = new THREE.Group();
rega.add(meshca,meshmo);
rega.position.set(x,y,z);
return rega;

}
