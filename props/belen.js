
import * as THREE from "../js/three.module.js";

export default function estrellaBelen({ x, y, z }) {

    // GRUPO PRINCIPAL
    const estrella = new THREE.Group();

    // MATERIAL DORADO
    var materialDorado = new THREE.MeshStandardMaterial({
        color: 0xFFD700,
        emissive: 0xFFB300,
        emissiveIntensity: 1.5,
        metalness: 0.7,
        roughness: 0.2
    });

    // MATERIAL BRILLANTE
    var materialBrillo = new THREE.MeshBasicMaterial({
        color: 0xFFF4A3
    });

    // ESTRELLA CENTRAL DE 8 PUNTAS
    var forma = new THREE.Shape();

    var puntas = 8;
    var radioExterior = 3;
    var radioInterior = 1.3;

    for (var i = 0; i < puntas * 2; i++) {

        var radio = (i % 2 === 0) ? radioExterior : radioInterior;

        var angulo = (i * Math.PI) / puntas - Math.PI / 2;

        var px = Math.cos(angulo) * radio;
        var py = Math.sin(angulo) * radio;

        if (i === 0) {
            forma.moveTo(px, py);
        } else {
            forma.lineTo(px, py);
        }
    }

    forma.closePath();

    // GEOMETRÍA CON PROFUNDIDAD
    var geometria = new THREE.ExtrudeGeometry(forma, {
        depth: 0.35,
        bevelEnabled: true,
        bevelThickness: 0.12,
        bevelSize: 0.12,
        bevelSegments: 3,
        curveSegments: 12
    });

    var cuerpo = new THREE.Mesh(geometria, materialDorado);

    cuerpo.position.z = -0.175;

    estrella.add(cuerpo);


    // CENTRO BRILLANTE
    var geoCentro = new THREE.SphereGeometry(0.65, 24, 24);

    var centro = new THREE.Mesh(
        geoCentro,
        new THREE.MeshStandardMaterial({
            color: 0xFFF176,
            emissive: 0xFFEB3B,
            emissiveIntensity: 2
        })
    );

    centro.position.z = 0.25;

    estrella.add(centro);


    // DESTELLOS ALREDEDOR
    var geoDestello = new THREE.SphereGeometry(0.12, 12, 12);

    var posiciones = [
        [-3.5, 0, 0],
        [3.5, 0, 0],
        [0, 3.5, 0],
        [0, -3.5, 0],
        [-2.5, 2.5, 0],
        [2.5, 2.5, 0],
        [-2.5, -2.5, 0],
        [2.5, -2.5, 0]
    ];

    posiciones.forEach((pos) => {

        var destello = new THREE.Mesh(
            geoDestello,
            materialBrillo
        );

        destello.position.set(
            pos[0],
            pos[1],
            pos[2]
        );

        estrella.add(destello);
    });


    // POSICIÓN
    estrella.position.set(x, y, z);

    return estrella;
}
