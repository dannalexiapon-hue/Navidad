
import * as THREE from "../js/three.module.js";

export default function persone({x,y,z}) {

    // GRUPO PRINCIPAL
    const personajee1 = new THREE.Group();


    // MATERIALES

    var piel = new THREE.MeshLambertMaterial({color: 0xffbd92});
    var cabello = new THREE.MeshLambertMaterial({color: 0x852b16});
    var naranja = new THREE.MeshLambertMaterial({color: 0xf0440b});
    var turquesa = new THREE.MeshLambertMaterial({color: 0x159d9b});
    var turquesaClaro = new THREE.MeshLambertMaterial({color: 0x39c6bd});
    var blanco = new THREE.MeshLambertMaterial({color: 0xffffff});
    var cafe = new THREE.MeshLambertMaterial({color: 0x71301d});
    var negro = new THREE.MeshLambertMaterial({color: 0x24150f});
    var rosa = new THREE.MeshLambertMaterial({color: 0xf58b99});


    // =====================================
    // CABEZA
    // =====================================

    var geometryN1 = new THREE.SphereGeometry(1,32,32);
    var meshN1 = new THREE.Mesh(geometryN1,piel);

    meshN1.scale.set(2.1,2.2,1.5);
    meshN1.position.set(0,8,0);
    personajee1.add(meshN1);


    // OREJA IZQUIERDA

    var geometryN2 = new THREE.SphereGeometry(0.5,24,24);
    var meshN2 = new THREE.Mesh(geometryN2,piel);

    meshN2.position.set(-2,7.8,0);
    personajee1.add(meshN2);


    // OREJA DERECHA

    var meshN3 = new THREE.Mesh(geometryN2,piel);

    meshN3.position.set(2,7.8,0);
    personajee1.add(meshN3);


    // =====================================
    // CABELLO
    // =====================================

    var geometryN4 = new THREE.SphereGeometry(1,32,32);
    var meshN4 = new THREE.Mesh(geometryN4,cabello);

    meshN4.scale.set(2.1,1.1,1.5);
    meshN4.position.set(0,9.65,-0.1);
    personajee1.add(meshN4);


    // CABELLO TRASERO

    var meshN5 = new THREE.Mesh(geometryN4,cabello);

    meshN5.scale.set(2,1.3,0.7);
    meshN5.position.set(0,8.8,-1);
    personajee1.add(meshN5);


    // FLEQUILLO IZQUIERDO

    var meshN6 = new THREE.Mesh(geometryN4,cabello);

    meshN6.scale.set(1.2,0.5,0.7);
    meshN6.position.set(-0.9,9.3,1);
    meshN6.rotation.z = 0.3;
    personajee1.add(meshN6);


    // FLEQUILLO DERECHO

    var meshN7 = new THREE.Mesh(geometryN4,cabello);

    meshN7.scale.set(1.1,0.65,0.7);
    meshN7.position.set(0.65,9.35,1);
    meshN7.rotation.z = -0.5;
    personajee1.add(meshN7);


    // =====================================
    // OJOS
    // =====================================

    var geometryN8 = new THREE.SphereGeometry(0.45,24,24);

    var ojo1 = new THREE.Mesh(geometryN8,blanco);
    ojo1.scale.set(1,1.2,0.4);
    ojo1.position.set(-0.8,8.1,1.3);
    personajee1.add(ojo1);

    var ojo2 = new THREE.Mesh(geometryN8,blanco);
    ojo2.scale.set(1,1.2,0.4);
    ojo2.position.set(0.8,8.1,1.3);
    personajee1.add(ojo2);


    // IRIS

    var geometryN9 = new THREE.SphereGeometry(0.28,24,24);

    var iris1 = new THREE.Mesh(geometryN9,cafe);
    iris1.position.set(-0.8,8.05,1.58);
    personajee1.add(iris1);

    var iris2 = new THREE.Mesh(geometryN9,cafe);
    iris2.position.set(0.8,8.05,1.58);
    personajee1.add(iris2);


    // PUPILAS

    var geometryN10 = new THREE.SphereGeometry(0.15,16,16);

    var pupila1 = new THREE.Mesh(geometryN10,negro);
    pupila1.position.set(-0.8,8.05,1.78);
    personajee1.add(pupila1);

    var pupila2 = new THREE.Mesh(geometryN10,negro);
    pupila2.position.set(0.8,8.05,1.78);
    personajee1.add(pupila2);


    // BRILLOS

    var geometryN11 = new THREE.SphereGeometry(0.09,16,16);

    var brillo1 = new THREE.Mesh(geometryN11,blanco);
    brillo1.position.set(-0.9,8.2,1.9);
    personajee1.add(brillo1);

    var brillo2 = new THREE.Mesh(geometryN11,blanco);
    brillo2.position.set(0.7,8.2,1.9);
    personajee1.add(brillo2);


    // CEJAS

    var geometryN12 = new THREE.SphereGeometry(0.4,16,16);

    var ceja1 = new THREE.Mesh(geometryN12,cabello);
    ceja1.scale.set(1,0.18,0.2);
    ceja1.position.set(-0.8,8.85,1.35);
    personajee1.add(ceja1);

    var ceja2 = new THREE.Mesh(geometryN12,cabello);
    ceja2.scale.set(1,0.18,0.2);
    ceja2.position.set(0.8,8.85,1.35);
    personajee1.add(ceja2);


    // MEJILLAS

    var geometryN13 = new THREE.SphereGeometry(0.3,16,16);

    var mejilla1 = new THREE.Mesh(geometryN13,rosa);
    mejilla1.scale.set(1.2,0.7,0.3);
    mejilla1.position.set(-1.4,7.5,1.25);
    personajee1.add(mejilla1);

    var mejilla2 = new THREE.Mesh(geometryN13,rosa);
    mejilla2.scale.set(1.2,0.7,0.3);
    mejilla2.position.set(1.4,7.5,1.25);
    personajee1.add(mejilla2);


    // BOCA SONRIENTE

    var geometryN14 = new THREE.SphereGeometry(0.55,24,24);
    var boca = new THREE.Mesh(geometryN14,cafe);

    boca.scale.set(1.1,0.65,0.25);
    boca.position.set(0,7.05,1.4);
    personajee1.add(boca);


    // =====================================
    // CUELLO
    // =====================================

    var geometryN15 = new THREE.CylinderGeometry(0.45,0.45,0.7,24);
    var cuello = new THREE.Mesh(geometryN15,piel);

    cuello.position.set(0,5.9,0);
    personajee1.add(cuello);


    // =====================================
    // CUERPO - PLAYERA NARANJA
    // =====================================

    var geometryN16 = new THREE.SphereGeometry(1,24,24);
    var cuerpo = new THREE.Mesh(geometryN16,naranja);

    cuerpo.scale.set(1.55,1.6,0.8);
    cuerpo.position.set(0,4.9,0);
    personajee1.add(cuerpo);


    // =====================================
    // BRAZOS
    // =====================================

    // BRAZO IZQUIERDO

    var geometryN17 = new THREE.SphereGeometry(1,24,24);
    var brazo1 = new THREE.Mesh(geometryN17,piel);

    brazo1.scale.set(0.4,1.35,0.4);
    brazo1.position.set(-1.7,4.3,0.2);
    brazo1.rotation.z = 0.6;
    personajee1.add(brazo1);


    // ANTEBRAZO IZQUIERDO

    var brazo2 = new THREE.Mesh(geometryN17,piel);

    brazo2.scale.set(0.35,1.1,0.4);
    brazo2.position.set(-1.15,3.2,0.8);
    brazo2.rotation.z = -0.5;
    personajee1.add(brazo2);


    // MANO IZQUIERDA

    var geometryN18 = new THREE.SphereGeometry(0.4,20,20);
    var mano1 = new THREE.Mesh(geometryN18,piel);

    mano1.position.set(-0.65,2.9,1.1);
    personajee1.add(mano1);


    // BRAZO DERECHO LEVANTADO

    var brazo3 = new THREE.Mesh(geometryN17,piel);

    brazo3.scale.set(0.38,1.45,0.4);
    brazo3.position.set(1.75,5.4,0.2);
    brazo3.rotation.z = -0.85;
    personajee1.add(brazo3);


    // ANTEBRAZO DERECHO

    var brazo4 = new THREE.Mesh(geometryN17,piel);

    brazo4.scale.set(0.35,1.1,0.4);
    brazo4.position.set(2.65,6.25,0.2);
    brazo4.rotation.z = -0.85;
    personajee1.add(brazo4);


    // MANO DERECHA LEVANTADA

    var mano2 = new THREE.Mesh(geometryN18,piel);

    mano2.position.set(3.05,6.9,0.3);
    personajee1.add(mano2);


    // =====================================
    // SHORTS TURQUESA
    // =====================================

    var geometryN19 = new THREE.SphereGeometry(1,24,24);
    var shorts = new THREE.Mesh(geometryN19,turquesa);

    shorts.scale.set(1.5,0.65,0.8);
    shorts.position.set(0,3.3,0);
    personajee1.add(shorts);


    // =====================================
    // PIERNAS CRUZADAS
    // =====================================

    // PIERNA IZQUIERDA

    var geometryN20 = new THREE.SphereGeometry(1,24,24);

    var pierna1 = new THREE.Mesh(geometryN20,piel);
    pierna1.scale.set(1.8,0.55,0.65);
    pierna1.position.set(-1.15,1.4,0.9);
    pierna1.rotation.z = -0.3;
    personajee1.add(pierna1);


    // PIERNA DERECHA

    var pierna2 = new THREE.Mesh(geometryN20,piel);
    pierna2.scale.set(1.8,0.55,0.65);
    pierna2.position.set(1.15,1.4,0.9);
    pierna2.rotation.z = 0.3;
    personajee1.add(pierna2);


    // =====================================
    // ZAPATOS TURQUESA
    // =====================================

    var geometryN21 = new THREE.SphereGeometry(1,24,24);

    var zapato1 = new THREE.Mesh(geometryN21,turquesa);
    zapato1.scale.set(0.95,0.55,1);
    zapato1.position.set(-0.9,0.7,1.5);
    personajee1.add(zapato1);

    var zapato2 = new THREE.Mesh(geometryN21,turquesa);
    zapato2.scale.set(0.95,0.55,1);
    zapato2.position.set(0.9,0.7,1.5);
    personajee1.add(zapato2);


    // DETALLES DE LOS ZAPATOS

    for(let i=0; i<3; i++){

        var geometryN22 = new THREE.BoxGeometry(0.08,0.08,0.5);
        var detalle = new THREE.Mesh(geometryN22,blanco);

        detalle.position.set(-1.1 + i*0.22,0.75,2.35);
        personajee1.add(detalle);
    }


    // =====================================
    // TAZÓN DE DULCES
    // =====================================

    var matTazon = new THREE.MeshLambertMaterial({
        color: 0x159d9b,
        side: THREE.DoubleSide
    });


    // CUERPO DEL TAZÓN

    var geometryN23 = new THREE.CylinderGeometry(1.35,0.9,0.85,32,1,true);
    var tazon = new THREE.Mesh(geometryN23,matTazon);

    tazon.position.set(0,2.65,1.35);
    personajee1.add(tazon);


    // FONDO DEL TAZÓN

    var geometryN24 = new THREE.CylinderGeometry(0.9,0.9,0.12,32);
    var fondo = new THREE.Mesh(geometryN24,turquesa);

    fondo.position.set(0,2.25,1.35);
    personajee1.add(fondo);


    // BORDE DEL TAZÓN

    var geometryN25 = new THREE.TorusGeometry(1.35,0.12,12,32);
    var borde = new THREE.Mesh(geometryN25,turquesaClaro);

    borde.rotation.x = Math.PI/2;
    borde.position.set(0,3.08,1.35);
    personajee1.add(borde);


    // =====================================
    // FUNCIÓN PARA CREAR DULCES
    // =====================================

    function crearDulce(posX,posY,posZ,color){

        var materialDulce = new THREE.MeshLambertMaterial({
            color: color
        });

        var dulce = new THREE.Group();


        // CENTRO DEL DULCE

        var geometryD1 = new THREE.SphereGeometry(0.28,16,16);
        var centroDulce = new THREE.Mesh(geometryD1,materialDulce);

        dulce.add(centroDulce);


        // ENVOLTURA IZQUIERDA

        var geometryD2 = new THREE.ConeGeometry(0.22,0.5,8);
        var envoltura1 = new THREE.Mesh(geometryD2,materialDulce);

        envoltura1.rotation.z = -Math.PI/2;
        envoltura1.position.x = -0.4;
        dulce.add(envoltura1);


        // ENVOLTURA DERECHA

        var envoltura2 = new THREE.Mesh(geometryD2,materialDulce);

        envoltura2.rotation.z = Math.PI/2;
        envoltura2.position.x = 0.4;
        dulce.add(envoltura2);


        dulce.position.set(posX,posY,posZ);

        personajee1.add(dulce);

        return dulce;
    }


    // =====================================
    // DULCES DENTRO DEL TAZÓN
    // =====================================

    crearDulce(-0.75,3.25,1.3,0xffd21f);
    crearDulce(-0.3,3.4,1.5,0x2785ed);
    crearDulce(0.3,3.3,1.5,0x9b36d1);
    crearDulce(0.75,3.25,1.3,0xf0440b);
    crearDulce(0,3.55,1.3,0xffcc24);
    crearDulce(0.55,3.55,1.2,0x2785ed);


    // =====================================
    // DULCE QUE SOSTIENE EL NIÑO
    // =====================================

    crearDulce(3.15,7.25,0.7,0x159de0);


    // =====================================
    // DULCES TIRADOS EN EL SUELO
    // =====================================

    crearDulce(-4,0.55,1,0x159de0);
    crearDulce(-3,0.55,1,0x65ce38);
    crearDulce(3.8,0.55,1,0xe52d8b);
    crearDulce(2.7,0.55,1,0xffc000);
    crearDulce(4.5,0.55,0,0x9b36d1);


    // ROTACIÓN DE ALGUNOS DULCES

    // Los dulces quedan ligeramente inclinados
    // para que parezcan tirados.


    // =====================================
    // POSICIÓN FINAL
    // =====================================

    personajee1.position.set(x,y,z);

    return personajee1;

}
