import *as THREE from "../js/three.module.js";
export  default function comidita({x,y,z}){ 

  
//CUERPO DEL POZOLE
 var geometryT = new THREE.CylinderGeometry(  6, 5.5, 6, 20, 10 );
 var textureT = new THREE.TextureLoader().load("./assets/bordeesopa.jpg.jpeg");
var materialT = new THREE.MeshLambertMaterial({size:0.6,map:textureT});
// repetir la imagen en X
textureT.wrapS = THREE.RepeatWrapping;

// repetir la imagen en Y
textureT.wrapT = THREE.RepeatWrapping;

// escala de la imagen
textureT.repeat.set(6, 1);

var materialT = new THREE.MeshLambertMaterial({  map: textureT});
var meshT = new THREE.Mesh( geometryT, materialT);

// posición
meshT.position.set(0, 6, 0);

// rotación del tazón para  la textura
meshT.rotation.y = Math.PI / 2;

//scene.add(meshT);



//SOPA
var geometrySopaa = new THREE.CylinderGeometry( 6.3, 6.3, 0.7, 20 );
 var textureSopaa= new THREE.TextureLoader().load("./assets/comidita.jpg.jpeg");
var materialSopaa = new THREE.MeshLambertMaterial({size:0.6,map:textureSopaa});
 var materialSopaa = new THREE.MeshLambertMaterial({color: 0x9b3f13 });
 var meshSopaa = new THREE.Mesh( geometrySopaa,materialSopaa);
 meshSopaa.position.set(0, 9.1, 0);
//scene.add(meshSopaa);
// repetir la imagen en X
textureSopaa.wrapS = THREE.RepeatWrapping;

// repetir la imagen en Y
textureSopaa.wrapT = THREE.RepeatWrapping;

// escala de la imagen
textureSopaa.repeat.set(1, 1);

var materialSopaa = new THREE.MeshLambertMaterial({  map: textureSopaa});
var meshSopaa = new THREE.Mesh( geometrySopaa, materialSopaa);

// posición
meshSopaa.position.set(0, 9.1, 0);

// rotación del tazón para  la textura
meshSopaa.rotation.y = Math.PI / 2;

//scene.add(meshSopaa);

// BORDE verde
var geometryBordee = new THREE.TorusGeometry( 6.6, 0.65, 10, 30 );
 var materialBordee = new THREE.MeshLambertMaterial({  color: 0x2c5c4e });
 var meshBordee = new THREE.Mesh( geometryBordee, materialBordee );
 meshBordee.rotation.x = Math.PI / 2; 
 meshBordee.position.set(0, 9.4, 0);
 //scene.add(meshBordee);

   

         //espacio para colocar el grupo
    const comidita1 = new THREE.Group();
    comidita1.add(meshT,meshSopaa,meshBordee);
comidita1.position.set(x,y,z); //no cololocar valor a x,y,z
        return comidita1;}