
import * as THREE from "../js/three.module.js";

export default function arbol({ x, y, z }) {

    // MATERIALES
    var matTronco = new THREE.MeshLambertMaterial({
        color: 0x4A2E16
    });

    var matHojas = new THREE.MeshLambertMaterial({
        color: 0x1B5E20
    });

    var matEsferaRoja = new THREE.MeshStandardMaterial({
        color: 0xD32F2F,
        roughness: 0.3
    });

    var matEsferaDorada = new THREE.MeshStandardMaterial({
        color: 0xFFD700,
        metalness: 0.5,
        roughness: 0.2
    });

    var matEstrella = new THREE.MeshStandardMaterial({
        color: 0xFFD700,
        emissive: 0xFFB300,
        emissiveIntensity: 0.5
    });


    // TRONCO
    var geoTronco = new THREE.CylinderGeometry(0.8, 1, 3, 16);
    var tronco = new THREE.Mesh(geoTronco, matTronco);
    tronco.position.set(0, 1.5, 0);


    // CAPA 1 DEL ÁRBOL
    var geoCapa1 = new THREE.ConeGeometry(4.5, 4.5, 16);
    var capa1 = new THREE.Mesh(geoCapa1, matHojas);
    capa1.position.set(0, 4.5, 0);


    // CAPA 2 DEL ÁRBOL
    var geoCapa2 = new THREE.ConeGeometry(3.6, 4, 16);
    var capa2 = new THREE.Mesh(geoCapa2, matHojas);
    capa2.position.set(0, 6.8, 0);


    // CAPA 3 DEL ÁRBOL
    var geoCapa3 = new THREE.ConeGeometry(2.6, 3.5, 16);
    var capa3 = new THREE.Mesh(geoCapa3, matHojas);
    capa3.position.set(0, 8.8, 0);


    // CAPA 4 DEL ÁRBOL
    var geoCapa4 = new THREE.ConeGeometry(1.6, 3, 16);
    var capa4 = new THREE.Mesh(geoCapa4, matHojas);
    capa4.position.set(0, 10.5, 0);


    // ESTRELLA
    var geoEstrella = new THREE.OctahedronGeometry(0.8, 0);
    var estrella = new THREE.Mesh(geoEstrella, matEstrella);
    estrella.position.set(0, 12.3, 0);
    estrella.scale.set(1, 1.6, 0.4);


    // ESFERAS DECORATIVAS
    var geoEsfera = new THREE.SphereGeometry(0.35, 16, 16);

    // ESFERA 1
    var esf1 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf1.position.set(-3.8, 3.2, 1.2);

    // ESFERA 2
    var esf2 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf2.position.set(3.8, 3.2, -1.2);

    // ESFERA 3
    var esf3 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf3.position.set(1.2, 3.2, 3.8);

    // ESFERA 4
    var esf4 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf4.position.set(-1.2, 3.2, -3.8);

    // ESFERA 5
    var esf5 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf5.position.set(-2.8, 3.5, 2.8);

    // ESFERA 6
    var esf6 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf6.position.set(2.8, 3.5, -2.8);

    // ESFERA 7
    var esf7 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf7.position.set(-3.0, 5.5, 1.0);

    // ESFERA 8
    var esf8 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf8.position.set(3.0, 5.5, -1.0);

    // ESFERA 9
    var esf9 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf9.position.set(1.0, 5.5, 3.0);

    // ESFERA 10
    var esf10 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf10.position.set(-1.0, 5.5, -3.0);

    // ESFERA 11
    var esf11 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf11.position.set(-2.1, 7.8, 0.8);

    // ESFERA 12
    var esf12 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf12.position.set(2.1, 7.8, -0.8);

    // ESFERA 13
    var esf13 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf13.position.set(0.8, 7.8, 2.1);

    // ESFERA 14
    var esf14 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf14.position.set(-0.8, 7.8, -2.1);

    // ESFERA 15
    var esf15 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf15.position.set(-1.2, 9.8, 0.5);

    // ESFERA 16
    var esf16 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf16.position.set(1.2, 9.8, -0.5);

    // ESFERA 17
    var esf17 = new THREE.Mesh(geoEsfera, matEsferaRoja);
    esf17.position.set(0.5, 9.8, 1.2);

    // ESFERA 18
    var esf18 = new THREE.Mesh(geoEsfera, matEsferaDorada);
    esf18.position.set(-0.5, 9.8, -1.2);


    // =====================================
    // LUCES NAVIDEÑAS PEQUEÑITAS Y BRILLANTES
    // =====================================

    var luces = [];

    var coloresLuces = [
        0xFF1744, // Rojo
        0x00E5FF, // Azul
        0xFFFF00, // Amarillo
        0x00FF66, // Verde
        0xFF00FF  // Rosa
    ];

    var geoLuz = new THREE.SphereGeometry(0.12, 12, 12);

    // POSICIONES DE LOS FOQUITOS
    var posicionesLuces = [

        // CAPA 1
        [-3.2, 3.5, 1.5],
        [-2.5, 4.8, 2.0],
        [-1.0, 3.4, 3.0],
        [1.0, 4.5, 3.0],
        [2.8, 3.5, 1.5],
        [3.0, 4.8, -1.0],
        [0.0, 3.5, -3.5],
        [-2.5, 4.5, -2.0],

        // CAPA 2
        [-2.5, 6.0, 1.0],
        [-1.5, 7.2, 2.0],
        [0.5, 6.0, 3.0],
        [2.0, 7.0, 1.5],
        [2.5, 6.0, -1.0],
        [0.0, 7.0, -2.8],
        [-2.0, 6.5, -1.5],

        // CAPA 3
        [-1.8, 8.0, 0.8],
        [-1.0, 9.0, 1.8],
        [1.0, 8.0, 2.0],
        [1.8, 9.0, -0.5],
        [-0.5, 8.0, -2.0],

        // CAPA 4
        [-0.9, 10.0, 0.5],
        [0.8, 10.3, 0.5],
        [0.0, 11.0, 1.0],
        [-0.5, 10.5, -0.8]
    ];

    // CREAR LOS FOQUITOS
    posicionesLuces.forEach((pos, i) => {

        var color = coloresLuces[i % coloresLuces.length];

        var materialLuz = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 1.8,
            roughness: 0.2,
            metalness: 0.1
        });

        var luz = new THREE.Mesh(geoLuz, materialLuz);

        luz.position.set(pos[0], pos[1], pos[2]);

        luces.push(luz);
    });


    // GRUPO DEL ÁRBOL
    const arbol1 = new THREE.Group();

    arbol1.add(
        tronco,
        capa1,
        capa2,
        capa3,
        capa4,
        estrella,
        esf1,
        esf2,
        esf3,
        esf4,
        esf5,
        esf6,
        esf7,
        esf8,
        esf9,
        esf10,
        esf11,
        esf12,
        esf13,
        esf14,
        esf15,
        esf16,
        esf17,
        esf18,
        ...luces
    );


    // POSICIÓN DEL ÁRBOL
    arbol1.position.set(x, y, z);

    return arbol1;
}
