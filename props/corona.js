import * as THREE from "../js/three.module.js";
export default function E11({x,y,z}){

var coro1 = new THREE.TorusKnotGeometry(8,1,250,16,18,13);
var mat1 = new THREE.MeshLambertMaterial({color:0x2c5b02});
var mesh1 = new THREE.Mesh(coro1,mat1);
mesh1.position.set(0,6,0);

//scene.add(mesh1);

var liston = new THREE.SphereGeometry(1);
var lismat = new THREE.MeshLambertMaterial({
    color: 0Xf54c91,
    side: THREE.DoubleSide
});
var meshlis = new THREE.Mesh(liston,lismat);
meshlis.position.set(0,8,5);
mesh1.add(meshlis);

var lis2 = new THREE.CylinderGeometry(.7,.7,3,30,30)
var meshl2 = new THREE.Mesh(lis2,lismat);
meshl2.position.set(1.8,6.5,5);
meshl2.rotation.z = Math.PI/4;
meshl2.scale.z= .3;
mesh1.add(meshl2);

var lis3 = new THREE.SphereGeometry(2);
var meshl3 = new THREE.Mesh(lis3,lismat);
meshl3.position.set(2,8.6,5);
meshl3.rotation.z = -Math.PI/3;
meshl3.scale.z= .3;
meshl3.scale.x= .5;
mesh1.add(meshl3);

var lis4 = new THREE.SphereGeometry(2);
var meshl4 = new THREE.Mesh(lis4,lismat);
meshl4.position.set(-2,8.6,5);
meshl4.rotation.z = Math.PI/3;
meshl4.scale.z= .3;
meshl4.scale.x= .5;
mesh1.add(meshl4);

var lis5 = new THREE.CylinderGeometry(.7,.7,3,30,30)
var meshl5 = new THREE.Mesh(lis2,lismat);
meshl5.position.set(-1.8,6.5,5);
meshl5.rotation.z = -Math.PI/4;
meshl5.scale.z= .3;
mesh1.add(meshl5);

// esfera

var esfera = new THREE.SphereGeometry(8);
var esfmat = new THREE.MeshLambertMaterial({
    color: 0X00bcd6,
    side: THREE.DoubleSide
});

var meshes= new THREE.Mesh(esfera,esfmat);
//scene.add(meshes);

var esfar = new THREE.CylinderGeometry(3,3,4,20,20);
var esfarmat = new THREE.MeshLambertMaterial({
    color: 0X828282,
    side: THREE.DoubleSide
});

var meshesar= new THREE.Mesh(esfar,esfarmat);
meshesar.position.set(0,7, 0);
meshes.add(meshesar);


var agarre = new THREE.RingGeometry(1,2,20);
var meshaga= new THREE.Mesh(agarre,esfarmat);
meshaga.position.set(0,10, 0);
meshes.add(meshaga);

var deco = new THREE.CylinderGeometry(8,8,1,40,40,true);
var decomat = new THREE.MeshLambertMaterial({
    color: 0Xffd23f,
    side: THREE.DoubleSide
});
var meshde= new THREE.Mesh(deco,decomat);
meshde.position.set(0,1,0);
meshes.add(meshde);

meshes.scale.set(0.2,0.2,0.2);
meshes.position.set(-8,9,5);

//e2
var esfera2 = new THREE.SphereGeometry(8);
var esfmat2 = new THREE.MeshLambertMaterial({
    color: 0Xc826ff,
    side: THREE.DoubleSide
});

var meshes2= new THREE.Mesh(esfera2,esfmat2);
//scene.add(meshes2);

var esfar2 = new THREE.CylinderGeometry(3,3,4,20,20);
var esfarmat2 = new THREE.MeshLambertMaterial({
    color: 0X828282,
    side: THREE.DoubleSide
});

var meshesar2= new THREE.Mesh(esfar2,esfarmat2);
meshesar2.position.set(0,7, 0);
meshes2.add(meshesar2);


var agarre2 = new THREE.RingGeometry(1,2,20);
var meshaga2= new THREE.Mesh(agarre2,esfarmat2);
meshaga2.position.set(0,10, 0);
meshes2.add(meshaga2);

var deco2 = new THREE.CylinderGeometry(8,8,1,40,40,true);
var decomat2 = new THREE.MeshLambertMaterial({
    color: 0Xff1a8c,
    side: THREE.DoubleSide
});
var meshde2= new THREE.Mesh(deco2,decomat2);
meshde2.position.set(0,1,0);
meshes2.add(meshde2);

meshes2.scale.set(0.2,0.2,0.2);
meshes2.position.set(8,9,5);
 //3

 var esfera3 = new THREE.SphereGeometry(8);
var esfmat3 = new THREE.MeshLambertMaterial({
    color: 0Xffd23f,
    side: THREE.DoubleSide
});

var meshes3= new THREE.Mesh(esfera3,esfmat3);
//scene.add(meshes3);

var esfar3 = new THREE.CylinderGeometry(3,3,4,20,20);
var esfarmat3 = new THREE.MeshLambertMaterial({
    color: 0X828282,
    side: THREE.DoubleSide
});

var meshesar3= new THREE.Mesh(esfar3,esfarmat3);
meshesar3.position.set(0,7, 0);
meshes3.add(meshesar3);


var agarre3 = new THREE.RingGeometry(1,2,20);
var meshaga3= new THREE.Mesh(agarre3,esfarmat3);
meshaga3.position.set(0,10, 0);
meshes3.add(meshaga3);

var deco3 = new THREE.CylinderGeometry(8,8,1,40,40,true);
var decomat3 = new THREE.MeshLambertMaterial({
    color: 0X2e86ff,
    side: THREE.DoubleSide
});
var meshde3= new THREE.Mesh(deco3,decomat3);
meshde3.position.set(0,1,0);
meshes3.add(meshde3);

meshes3.scale.set(0.2,0.2,0.2);
meshes3.position.set(5,-1,5);

//4

var esfera4 = new THREE.SphereGeometry(8);
var esfmat4 = new THREE.MeshLambertMaterial({
    color: 0X2e86ff,
    side: THREE.DoubleSide
});

var meshes4= new THREE.Mesh(esfera4,esfmat4);
//scene.add(meshes4);

var esfar4 = new THREE.CylinderGeometry(3,3,4,20,20);
var esfarmat4 = new THREE.MeshLambertMaterial({
    color: 0X828282,
    side: THREE.DoubleSide
});

var meshesar4= new THREE.Mesh(esfar4,esfarmat4);
meshesar4.position.set(0,7, 0);
meshes4.add(meshesar4);


var agarre4 = new THREE.RingGeometry(1,2,20);
var meshaga4= new THREE.Mesh(agarre4,esfarmat4);
meshaga4.position.set(0,10, 0);
meshes4.add(meshaga4);

var deco4 = new THREE.CylinderGeometry(8,8,1,40,40,true);
var decomat4 = new THREE.MeshLambertMaterial({
    color: 0Xff2e2e,
    side: THREE.DoubleSide
});
var meshde4= new THREE.Mesh(deco4,decomat4);
meshde4.position.set(0,1,0);
meshes4.add(meshde4);

meshes4.scale.set(0.2,0.2,0.2);
meshes4.position.set(-5,-1,5);

//puntos
var punto = new THREE.SphereGeometry(.5);
var puntom = new THREE.MeshLambertMaterial({
    color: 0Xf9a825,
    side: THREE.DoubleSide
});

var meshp= new THREE.Mesh(punto,puntom);
meshp.position.set(-5,4,5);
//scene.add(meshp);

var meshp1= new THREE.Mesh(punto,puntom);
meshp1.position.set(-4,2,0);
meshp.add(meshp1);

var meshp2= new THREE.Mesh(punto,puntom);
meshp2.position.set(-3,-2,0);
meshp.add(meshp2);

var meshp3= new THREE.Mesh(punto,puntom);
meshp3.position.set(0,11,-1);
meshp.add(meshp3);

var meshp4= new THREE.Mesh(punto,puntom);
meshp4.position.set(-3,10,-2);
meshp.add(meshp4);

var meshp5= new THREE.Mesh(punto,puntom);
meshp5.position.set(-.5,8,0);
meshp.add(meshp5);

var meshp6= new THREE.Mesh(punto,puntom);
meshp6.position.set(14,2,0);
meshp.add(meshp6);

var meshp7= new THREE.Mesh(punto,puntom);
meshp7.position.set(10,0,0);
meshp.add(meshp7);

var meshp8= new THREE.Mesh(punto,puntom);
meshp8.position.set(13,-2,0);
meshp.add(meshp8);

var meshp9= new THREE.Mesh(punto,puntom);
meshp9.position.set(11,11,-1);
meshp.add(meshp9);

var meshp10= new THREE.Mesh(punto,puntom);
meshp10.position.set(13,9,-1);
meshp.add(meshp10);

var meshp11= new THREE.Mesh(punto,puntom);
meshp11.position.set(10,8,0);
meshp.add(meshp11);

var meshp12= new THREE.Mesh(punto,puntom);
meshp12.position.set(3,-6,0);
meshp.add(meshp12);

var meshp13= new THREE.Mesh(punto,puntom);
meshp13.position.set(7,-6,0);
meshp.add(meshp13);

var meshp14= new THREE.Mesh(punto,puntom);
meshp14.position.set(5,-2,0);
meshp.add(meshp14);

const coro = new THREE.Group();
coro.add(mesh1,meshes,meshes2,meshes3,meshes4,meshp);
coro.position.set(x,y,z);
return coro;

}

