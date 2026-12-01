
import * as THREE from "../js/three.module.js";

export default function centroNavidad({ x, y, z }) {

    // GRUPO DEL CENTRO NAVIDEÑO
    const centro = new THREE.Group();

    // MATERIALES
    const verde = new THREE.MeshLambertMaterial({ color: 0x245c27 });
    const verdeClaro = new THREE.MeshLambertMaterial({ color: 0x438b38 });
    const rojo = new THREE.MeshLambertMaterial({ color: 0xb51f2a });
    const amarillo = new THREE.MeshLambertMaterial({ color: 0xffc928 });
    const blanco = new THREE.MeshLambertMaterial({ color: 0xf5eee0 });
    const dorado = new THREE.MeshLambertMaterial({ color: 0xd6a52a });


    // 🌿 BASE DE LA CORONA

    var geometry1 = new THREE.TorusGeometry(2.3, 0.25, 12, 40);
    var material1 = verde;
    var base = new THREE.Mesh(geometry1, material1);
    base.rotation.x = Math.PI / 2;
    base.position.y = 0.3;
    centro.add(base);


    // 🌿 HOJAS ALREDEDOR DE LA CORONA

    for (let i = 0; i < 24; i++) {

        let angulo = (i / 24) * Math.PI * 2;

        var geometry2 = new THREE.SphereGeometry(0.7, 12, 12);
        var material2 = (i % 2 === 0) ? verde : verdeClaro;
        var hoja = new THREE.Mesh(geometry2, material2);

        hoja.scale.set(1, 0.16, 0.38);

        hoja.position.set(
            Math.cos(angulo) * 2.2,
            0.35,
            Math.sin(angulo) * 2.2
        );

        hoja.rotation.y = -angulo;
        centro.add(hoja);
    }


    // 🕯️ FUNCIÓN PARA CREAR LAS VELAS

    function crearVela(posX, altura) {

        var geometry3 = new THREE.CylinderGeometry(0.42, 0.42, altura, 24);
        var vela = new THREE.Mesh(geometry3, blanco);

        vela.position.set(posX, altura / 2 + 0.4, -0.3);
        centro.add(vela);

        // PARTE SUPERIOR DE LA VELA

        var geometry4 = new THREE.TorusGeometry(0.39, 0.045, 8, 24);
        var borde = new THREE.Mesh(geometry4, blanco);

        borde.rotation.x = Math.PI / 2;
        borde.position.set(posX, altura + 0.4, -0.3);
        centro.add(borde);

        // MECHA

        var geometry5 = new THREE.CylinderGeometry(0.035, 0.035, 0.2, 8);
        var mecha = new THREE.Mesh(geometry5, dorado);

        mecha.position.set(posX, altura + 0.55, -0.3);
        centro.add(mecha);

        // LLAMA

        var geometry6 = new THREE.SphereGeometry(0.22, 16, 16);
        var llama = new THREE.Mesh(geometry6, amarillo);

        llama.scale.set(0.7, 1.5, 0.7);
        llama.position.set(posX, altura + 0.85, -0.3);
        centro.add(llama);
    }


    // 🕯️ LAS TRES VELAS

    crearVela(-1.25, 2.1);
    crearVela(0, 2.9);
    crearVela(1.25, 2.1);


    // 🌺 FUNCIÓN PARA CREAR FLORES

    function crearFlor(posX, posZ) {

        // PÉTALOS

        for (let i = 0; i < 8; i++) {

            let angulo = (i / 8) * Math.PI * 2;

            var geometry7 = new THREE.SphereGeometry(0.35, 12, 12);
            var petalo = new THREE.Mesh(geometry7, rojo);

            petalo.scale.set(0.65, 0.18, 1.5);

            petalo.position.set(
                posX + Math.cos(angulo) * 0.4,
                0.65,
                posZ + Math.sin(angulo) * 0.4
            );

            petalo.rotation.y = -angulo;
            centro.add(petalo);
        }

        // CENTRO DE LA FLOR

        var geometry8 = new THREE.SphereGeometry(0.2, 16, 16);
        var centroFlor = new THREE.Mesh(geometry8, dorado);

        centroFlor.position.set(posX, 0.72, posZ);
        centro.add(centroFlor);
    }


    // 🌺 DOS FLORES NAVIDEÑAS

    crearFlor(-1.3, 1.5);
    crearFlor(1.3, 1.5);


    // ❤️ CORAZÓN DEL CENTRO

    var geometry9 = new THREE.SphereGeometry(0.25, 16, 16);

    var corazon1 = new THREE.Mesh(geometry9, rojo);
    corazon1.position.set(-0.13, 0.9, 1.75);
    centro.add(corazon1);

    var corazon2 = new THREE.Mesh(geometry9, rojo);
    corazon2.position.set(0.13, 0.9, 1.75);
    centro.add(corazon2);

    var geometry10 = new THREE.ConeGeometry(0.28, 0.55, 4);
    var punta = new THREE.Mesh(geometry10, rojo);

    punta.rotation.y = Math.PI / 4;
    punta.rotation.z = Math.PI;
    punta.position.set(0, 0.65, 1.75);
    centro.add(punta);


    // POSICIÓN DEL CENTRO NAVIDEÑO

    centro.position.set(x, y, z);

    return centro;
}
