
import * as THREE from "../js/three.module.js";

export default function mesaNavidad({ x, y, z }) {

    // GRUPO PRINCIPAL
    const mesa = new THREE.Group();


    // MATERIALES

    var blanco = new THREE.MeshLambertMaterial({
        color: 0xFFFFFF
    });

    var plateado = new THREE.MeshLambertMaterial({
        color: 0xC0C0C0
    });

    var dorado = new THREE.MeshLambertMaterial({
        color: 0xD6B45A
    });

    var rojo = new THREE.MeshLambertMaterial({
        color: 0xA51E2D
    });


    // =====================================
    // 1. PLATO PRINCIPAL
    // =====================================

    var geometry1 = new THREE.CylinderGeometry(3, 3, 0.18, 64);
    var plato = new THREE.Mesh(geometry1, blanco);

    plato.position.set(0, 0.2, 0);
    mesa.add(plato);


    // BORDE DEL PLATO

    var geometry2 = new THREE.TorusGeometry(2.95, 0.09, 12, 64);
    var borde = new THREE.Mesh(geometry2, plateado);

    borde.rotation.x = Math.PI / 2;
    borde.position.set(0, 0.32, 0);
    mesa.add(borde);


    // SEGUNDO BORDE DECORATIVO

    var geometry3 = new THREE.TorusGeometry(2.45, 0.045, 10, 64);
    var borde2 = new THREE.Mesh(geometry3, plateado);

    borde2.rotation.x = Math.PI / 2;
    borde2.position.set(0, 0.32, 0);
    mesa.add(borde2);


    // =====================================
    // 2. SERVILLETA CENTRAL
    // =====================================

    var geometry4 = new THREE.BoxGeometry(1.2, 0.12, 3.8);
    var servilleta = new THREE.Mesh(geometry4, blanco);

    servilleta.position.set(0, 0.42, 0);
    mesa.add(servilleta);


    // DOBLEZ DE LA SERVILLETA

    var geometry5 = new THREE.BoxGeometry(1.4, 0.14, 0.45);
    var doblez = new THREE.Mesh(geometry5, plateado);

    doblez.position.set(0, 0.52, 0);
    mesa.add(doblez);


    // =====================================
    // 3. TENEDOR
    // =====================================

    // MANGO

    var geometry6 = new THREE.BoxGeometry(0.22, 0.12, 3.2);
    var mangoTenedor = new THREE.Mesh(geometry6, plateado);

    mangoTenedor.position.set(-4.8, 0.2, 1.5);
    mesa.add(mangoTenedor);


    // CUELLO DEL TENEDOR

    var geometry7 = new THREE.BoxGeometry(0.4, 0.12, 0.5);
    var cuello = new THREE.Mesh(geometry7, plateado);

    cuello.position.set(-4.8, 0.2, -0.45);
    mesa.add(cuello);


    // CUATRO PUNTAS

    for (let i = 0; i < 4; i++) {

        var geometry8 = new THREE.BoxGeometry(0.09, 0.1, 1.3);
        var punta = new THREE.Mesh(geometry8, plateado);

        punta.position.set(
            -5.02 + (i * 0.15),
            0.2,
            -1.3
        );

        mesa.add(punta);
    }


    // =====================================
    // 4. CUCHILLO
    // =====================================

    // HOJA DEL CUCHILLO

    var geometry9 = new THREE.BoxGeometry(0.35, 0.12, 3.5);
    var hoja = new THREE.Mesh(geometry9, plateado);

    hoja.position.set(4.8, 0.2, -1.1);
    mesa.add(hoja);


    // MANGO DEL CUCHILLO

    var geometry10 = new THREE.BoxGeometry(0.28, 0.15, 2);
    var mangoCuchillo = new THREE.Mesh(geometry10, dorado);

    mangoCuchillo.position.set(4.8, 0.2, 1.65);
    mesa.add(mangoCuchillo);


    // =====================================
    // 5. FUNCIÓN PARA CREAR LOS MOÑOS
    // =====================================

    function crearMono(posX, posZ) {

        // LAZOS DEL MOÑO

        var geometry11 = new THREE.SphereGeometry(0.5, 16, 16);

        var lazo1 = new THREE.Mesh(geometry11, rojo);
        lazo1.scale.set(1.2, 0.18, 0.65);
        lazo1.position.set(posX - 0.48, 0.35, posZ);
        mesa.add(lazo1);

        var lazo2 = new THREE.Mesh(geometry11, rojo);
        lazo2.scale.set(1.2, 0.18, 0.65);
        lazo2.position.set(posX + 0.48, 0.35, posZ);
        mesa.add(lazo2);


        // CENTRO DEL MOÑO

        var geometry12 = new THREE.SphereGeometry(0.22, 16, 16);
        var centroMono = new THREE.Mesh(geometry12, dorado);

        centroMono.position.set(posX, 0.42, posZ);
        mesa.add(centroMono);


        // LISTONES

        var geometry13 = new THREE.BoxGeometry(0.15, 0.1, 1.5);

        var liston1 = new THREE.Mesh(geometry13, rojo);
        liston1.position.set(posX - 0.25, 0.3, posZ + 0.9);
        liston1.rotation.y = 0.2;
        mesa.add(liston1);

        var liston2 = new THREE.Mesh(geometry13, rojo);
        liston2.position.set(posX + 0.25, 0.3, posZ + 1);
        liston2.rotation.y = -0.2;
        mesa.add(liston2);
    }


    // DOS MOÑOS DECORATIVOS

    crearMono(-4.8, 0);
    crearMono(4.8, 0);


    // =====================================
    // POSICIÓN FINAL
    // =====================================

    mesa.position.set(x, y, z);

    return mesa;

}
