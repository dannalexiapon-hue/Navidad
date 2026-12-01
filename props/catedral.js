import * as THREE from "../js/three.module.js";
export default function cate({x,y,z}){
 
var light2 = new THREE.DirectionalLight(0Xffffff,1.5);
//scene.add(light2);
light2.position.set(0,20,50);
light2.target.position.set(0,0,0);

light2.castShadow = true;
light2.shadow.bias = 0.01;
light2.shadow.mapSize.widht = 1024;
light2.shadow.mapSize.height = 1024;

light2.shadow.camera.top=55;
light2.shadow.camera.bottom = -55;
light2.shadow.camera.left = -50;
light2.shadow.camera.right=-50;
light2.shadow.camera.visible = true;

var directionalHelper = new THREE.CameraHelper(light2.shadow.camera);
//scene.add(light2);


//OBJETOS  ✏️✏️✏️✏️  🪶
var geometry0 = new THREE.BoxGeometry(100,1,100);
var material0 = new THREE.MeshLambertMaterial({
    color:0x180501,
    side: THREE.DoubleSide, 
    });

var mesh0 = new THREE.Mesh(geometry0,material0);
//scene.add(mesh0);
mesh0.position.set(0,0,0);

mesh0.receiveShadow = true;

// CATEDRAL - FACHADA PRINCIPAL

// =====================================
// MINI IGLESIA PARA ESQUINA
// =====================================

// TEXTURA
var texture03 = new THREE.TextureLoader().load("./assets/piedras.jpg");

var matcatedral = new THREE.MeshLambertMaterial({
    map: texture03,
    side: THREE.DoubleSide
});

var matTecho = new THREE.MeshLambertMaterial({
    color: 0x665B60,
    side: THREE.DoubleSide
});

var matPuerta = new THREE.MeshLambertMaterial({
    color: 0x543626
});

var matVentana = new THREE.MeshLambertMaterial({
    color: 0x252D35,
    side: THREE.DoubleSide
});

var matCruz = new THREE.MeshLambertMaterial({
    color: 0xBDA46A
});

// GRUPO PARA MOVER TODA LA IGLESIA
var iglesia = new THREE.Group();
//scene.add(iglesia);



// ============================================
// MINI IGLESIA PARA ESQUINA - THREE.JS
// ============================================

// TEXTURA
var texture03 = new THREE.TextureLoader().load("./assets/color.jpeg");

var matcatedral = new THREE.MeshLambertMaterial({
    map: texture03,
    side: THREE.DoubleSide
});

var matTecho = new THREE.MeshLambertMaterial({
    color: 0x65545B
});

var matPuerta = new THREE.MeshLambertMaterial({
    color: 0x593923
});

var matVentana = new THREE.MeshLambertMaterial({
    color: 0x6F9FA8
});

var matCruz = new THREE.MeshLambertMaterial({
    color: 0xD4AF37
});



// CUERPO PRINCIPAL RECTANGULAR
var geoCuerpo = new THREE.BoxGeometry(6, 5, 7);
var cuerpoCA = new THREE.Mesh(geoCuerpo,matcatedral);
cuerpoCA.position.set(0, 2.5, 0);
//scene.add(cuerpoCA);


// TECHO PLANO

var geoTecho = new THREE.BoxGeometry(6.4, 0.3, 7.4);
var techo = new THREE.Mesh(geoTecho,matTecho);
techo.position.set(0, 5.15, 0);
//scene.add(techo);


// PUERTA PRINCIPAL

var geoPuerta = new THREE.BoxGeometry(1.7, 2.7, 0.15);
var puerta = new THREE.Mesh(geoPuerta,matPuerta);
puerta.position.set(0, 1.35, 3.57);
//scene.add(puerta);


// MARCO IZQUIERDO
var geoMarco = new THREE.BoxGeometry(0.16, 2.9, 0.18);

var marco1 = new THREE.Mesh(geoMarco, matTecho);
marco1.position.set(-0.95, 1.45, 3.65);
//scene.add(marco1);


// MARCO DERECHO
var marco2 = new THREE.Mesh(geoMarco, matTecho);
marco2.position.set(0.95, 1.45, 3.65);
//scene.add(marco2);


// MARCO SUPERIOR
var geoMarcoSup = new THREE.BoxGeometry(2.05, 0.16, 0.18);

var marcoSup = new THREE.Mesh(geoMarcoSup, matTecho);
marcoSup.position.set(0, 2.9, 3.65);
//scene.add(marcoSup);


// 4. VENTANA CIRCULAR FRONTAL


var geoVentana = new THREE.CircleGeometry(0.48, 32);
var ventana = new THREE.Mesh(geoVentana,matVentana);
ventana.position.set(0, 4.15, 3.57);
//scene.add(ventana);

// MARCO CIRCULAR
var geoMarcoCircular = new THREE.TorusGeometry(0.48, 0.10, 8, 32);
var marcoCircular = new THREE.Mesh(geoMarcoCircular,matTecho);
marcoCircular.position.set(0, 4.15, 3.63);
//scene.add(marcoCircular);

// VENTANAS LATERALES

var geoVentanaL = new THREE.BoxGeometry(0.12, 1.3, 0.9);

// VENTANA LATERAL IZQUIERDA
var ventanaL1 = new THREE.Mesh(geoVentanaL,matVentana);
ventanaL1.position.set(-3.06, 3, -1.4);
//scene.add(ventanaL1);

// VENTANA LATERAL DERECHA
var ventanaL2 = new THREE.Mesh(geoVentanaL,matVentana);
ventanaL2.position.set(3.06, 3, -1.4);
//scene.add(ventanaL2);




const iglesiaf = new THREE.Group();
                iglesiaf.add(cuerpoCA,techo,puerta,marco1,marco2,marcoSup,ventana,marcoCircular,ventanaL1,ventanaL2);
                iglesiaf.position.set(x,y,z);
                return iglesiaf;


}