
import * as THREE from "../js/three.module.js";

export default function EO1({ x, y, z }) {

    // MATERIALES

    var matCuerpo = new THREE.MeshLambertMaterial({
        color: 0xf5c542
    });

    var matRojo = new THREE.MeshLambertMaterial({
        color: 0xe63946
    });

    var matVerde = new THREE.MeshLambertMaterial({
        color: 0x6a994e
    });

    var matAzul = new THREE.MeshLambertMaterial({
        color: 0x4361ee
    });

    var matRosa = new THREE.MeshLambertMaterial({
        color: 0xf72585
    });

    var matNaranja = new THREE.MeshLambertMaterial({
        color: 0xff6d00
    });

    var matMorado = new THREE.MeshLambertMaterial({
        color: 0x9b5de5
    });

    var matFranja = new THREE.MeshLambertMaterial({
        color: 0x2a9d8f
    });

    var matBlanco = new THREE.MeshLambertMaterial({
        color: 0xf7f3e3
    });

    var matAmarillo = new THREE.MeshLambertMaterial({
        color: 0xffd166
    });

    var matCuerda = new THREE.MeshLambertMaterial({
        color: 0x8d5524
    });


    // GRUPO PRINCIPAL

    const pinataGroup = new THREE.Group();


    // 1. CUERPO REDONDO DE LA PIÑATA

    var geoCuerpo = new THREE.SphereGeometry(1, 40, 40);
    var cuerpo = new THREE.Mesh(geoCuerpo, matCuerpo);
    cuerpo.scale.set(2.8, 2.8, 1.8);
    cuerpo.position.set(0, 4, 0);


    // 2. PICOS DE LA PIÑATA

    // PICO SUPERIOR

    var geoPico = new THREE.ConeGeometry(1.20, 3.5, 32);

    var picoSuperior = new THREE.Mesh(geoPico, matRojo);
    picoSuperior.position.set(0, 7.2, 0);
    picoSuperior.rotation.z = 0;


    // PICO SUPERIOR DERECHO

    var picoSuperiorD = new THREE.Mesh(geoPico, matVerde);
    picoSuperiorD.position.set(2.7, 5.5, 0);
    picoSuperiorD.rotation.z = -0.9;


    // PICO INFERIOR DERECHO

    var picoInferiorD = new THREE.Mesh(geoPico, matAzul);
    picoInferiorD.position.set(2.7, 2.5, 0);
    picoInferiorD.rotation.z = -2.3;


    // PICO INFERIOR

    var picoInferior = new THREE.Mesh(geoPico, matRosa);
    picoInferior.position.set(0, 0.8, 0);
    picoInferior.rotation.z = Math.PI;


    // PICO INFERIOR IZQUIERDO

    var picoInferiorI = new THREE.Mesh(geoPico, matNaranja);
    picoInferiorI.position.set(-2.7, 2.5, 0);
    picoInferiorI.rotation.z = 2.3;


    // PICO SUPERIOR IZQUIERDO

    var picoSuperiorI = new THREE.Mesh(geoPico, matMorado);
    picoSuperiorI.position.set(-2.7, 5.5, 0);
    picoSuperiorI.rotation.z = 0.9;


    // 3. FRANJAS CENTRALES

    // FRANJA DELANTERA

    var geoFranja = new THREE.TorusGeometry(2.65, 0.12, 12, 40);

    var franjaDelantera = new THREE.Mesh(geoFranja, matFranja);
    franjaDelantera.scale.set(1, 1, 0.7);
    franjaDelantera.position.set(0, 4, 1.25);


    // FRANJA TRASERA

    var franjaTrasera = new THREE.Mesh(geoFranja, matFranja);
    franjaTrasera.scale.set(1, 1, 0.7);
    franjaTrasera.position.set(0, 4, -1.25);


    // 4. DECORACIÓN DE PAPEL EN EL CUERPO

    // CÍRCULO DECORATIVO CENTRAL

    var geoCirculo = new THREE.SphereGeometry(0.55, 24, 24);

    var circuloCentral = new THREE.Mesh(geoCirculo, matBlanco);
    circuloCentral.position.set(0, 4, 1.75);


    // CENTRO DE LA FLOR

    var geoCentro = new THREE.SphereGeometry(0.25, 20, 20);

    var centroFlor = new THREE.Mesh(geoCentro, matAmarillo);
    centroFlor.position.set(0, 4, 2);


    // PÉTALOS DECORATIVOS

    var geoPetalo = new THREE.SphereGeometry(0.25, 20, 20);

    // PÉTALO SUPERIOR

    var petalo1 = new THREE.Mesh(geoPetalo, matRosa);
    petalo1.position.set(0, 4.6, 1.8);


    // PÉTALO INFERIOR

    var petalo2 = new THREE.Mesh(geoPetalo, matRosa);
    petalo2.position.set(0, 3.4, 1.8);


    // PÉTALO IZQUIERDO

    var petalo3 = new THREE.Mesh(geoPetalo, matRosa);
    petalo3.position.set(-0.6, 4, 1.8);


    // PÉTALO DERECHO

    var petalo4 = new THREE.Mesh(geoPetalo, matRosa);
    petalo4.position.set(0.6, 4, 1.8);


    // 5. CUERDA PARA COLGAR LA PIÑATA

    var geoCuerda = new THREE.CylinderGeometry(0.06, 0.06, 2, 12);

    var cuerda = new THREE.Mesh(geoCuerda, matCuerda);
    cuerda.position.set(0, 9.5, 0);


    // 6. AGREGAR ELEMENTOS A LA PIÑATA

    pinataGroup.add(
        cuerpo,
        picoSuperior,
        picoSuperiorD,
        picoInferiorD,
        picoInferior,
        picoInferiorI,
        picoSuperiorI,
        franjaDelantera,
        franjaTrasera,
        circuloCentral,
        centroFlor,
        petalo1,
        petalo2,
        petalo3,
        petalo4,
        cuerda
    );


    // 7. POSICIÓN DE LA PIÑATA

    pinataGroup.position.set(x, y, z);

    return pinataGroup;

}

  