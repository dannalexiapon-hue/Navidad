
import * as THREE from "../js/three.module.js";

export default function ollitaNavidad({ x, y, z }) {

    // GRUPO PRINCIPAL
    const ollita = new THREE.Group();


    // MATERIALES

    var barro = new THREE.MeshLambertMaterial({
        color: 0xB45C43
    });

    var barroClaro = new THREE.MeshLambertMaterial({
        color: 0xD17C60
    });

    var cafe = new THREE.MeshLambertMaterial({
        color: 0x55251B
    });

    var cafeClaro = new THREE.MeshLambertMaterial({
        color: 0x8B4934
    });

    var blanco = new THREE.MeshLambertMaterial({
        color: 0xFFFFFF
    });

    var amarillo = new THREE.MeshLambertMaterial({
        color: 0xFFD33D
    });

    var canela = new THREE.MeshLambertMaterial({
        color: 0xE9B477
    });

    var naranja = new THREE.MeshLambertMaterial({
        color: 0xF49A62
    });


    // =====================================
    // 1. CUERPO DE LA OLLITA
    // =====================================

    var geometry1 = new THREE.SphereGeometry(1, 32, 32);
    var cuerpo = new THREE.Mesh(geometry1, barro);

    cuerpo.position.set(0, 1.5, 0);
    cuerpo.scale.set(2.1, 1.6, 1.6);
    ollita.add(cuerpo);


    // =====================================
    // 2. PARTE SUPERIOR DE LA OLLITA
    // =====================================

    var geometry2 = new THREE.CylinderGeometry(1.65, 1.8, 0.35, 32);
    var boca = new THREE.Mesh(geometry2, barro);

    boca.position.set(0, 2.85, 0);
    ollita.add(boca);


    // BORDE SUPERIOR

    var geometry3 = new THREE.TorusGeometry(1.75, 0.18, 16, 32);
    var borde = new THREE.Mesh(geometry3, barroClaro);

    borde.position.set(0, 3.05, 0);
    borde.rotation.x = Math.PI / 2;
    ollita.add(borde);


    // =====================================
    // 3. INTERIOR DE LA OLLITA
    // =====================================

    var geometry4 = new THREE.CylinderGeometry(1.55, 1.55, 0.12, 32);
    var interior = new THREE.Mesh(geometry4, cafe);

    interior.position.set(0, 2.85, 0);
    ollita.add(interior);


    // =====================================
    // 4. INGREDIENTES DENTRO DE LA OLLITA
    // =====================================

    // BOLA DE INGREDIENTE

    var geometry5 = new THREE.SphereGeometry(0.65, 20, 20);
    var ingrediente1 = new THREE.Mesh(geometry5, naranja);

    ingrediente1.position.set(-0.65, 3.05, 0.15);
    ingrediente1.scale.set(1, 0.85, 0.8);
    ollita.add(ingrediente1);


    // SEGUNDO INGREDIENTE

    var geometry6 = new THREE.SphereGeometry(0.45, 16, 16);
    var ingrediente2 = new THREE.Mesh(geometry6, canela);

    ingrediente2.position.set(0.65, 3.05, -0.4);
    ingrediente2.scale.set(1, 1.1, 0.8);
    ollita.add(ingrediente2);


    // RAMITA DE CANELA 1

    var geometry7 = new THREE.CylinderGeometry(0.22, 0.22, 1.9, 16);
    var rama1 = new THREE.Mesh(geometry7, canela);

    rama1.position.set(0.9, 3.65, 0.2);
    rama1.rotation.z = -0.25;
    ollita.add(rama1);


    // RAMITA DE CANELA 2

    var geometry8 = new THREE.CylinderGeometry(0.18, 0.18, 1.5, 16);
    var rama2 = new THREE.Mesh(geometry8, canela);

    rama2.position.set(0.25, 3.35, -0.7);
    rama2.rotation.z = 0.5;
    ollita.add(rama2);


    // =====================================
    // 5. FLORES DECORATIVAS
    // =====================================

    function crearFlor(posX, posY, posZ) {

        // PÉTALOS BLANCOS

        for (let i = 0; i < 8; i++) {

            let angulo = (i / 8) * Math.PI * 2;

            var geometry9 = new THREE.SphereGeometry(0.12, 12, 12);
            var petalo = new THREE.Mesh(geometry9, blanco);

            petalo.position.set(
                posX + Math.cos(angulo) * 0.28,
                posY + Math.sin(angulo) * 0.28,
                posZ
            );

            petalo.scale.set(1, 1, 0.5);
            ollita.add(petalo);
        }


        // CENTRO AMARILLO

        var geometry10 = new THREE.SphereGeometry(0.13, 12, 12);
        var centroFlor = new THREE.Mesh(geometry10, amarillo);

        centroFlor.position.set(posX, posY, posZ + 0.04);
        ollita.add(centroFlor);
    }


    // TRES FLORES AL FRENTE

    crearFlor(-1.35, 1.85, 1.35);
    crearFlor(0, 1.35, 1.58);
    crearFlor(1.35, 1.85, 1.35);


    // =====================================
    // 6. POSICIÓN FINAL
    // =====================================

    ollita.position.set(x, y, z);

    return ollita;

}
