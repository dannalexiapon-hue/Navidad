
import * as THREE from "../js/three.module.js";

export default function pinatita({ x, y, z }) {

    // CUERPO DEL BURRO

    var geometryA1 = new THREE.SphereGeometry(1, 32, 32);
    var materialA1 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA1 = new THREE.Mesh(geometryA1, materialA1);
    meshA1.scale.set(2.8, 1.5, 1.3);
    meshA1.position.set(0, 4, 0);

    // PANZA DEL BURRO

    var geometryA2 = new THREE.SphereGeometry(1, 32, 32);
    var materialA2 = new THREE.MeshLambertMaterial({ color: 0xd8a477 });
    var meshA2 = new THREE.Mesh(geometryA2, materialA2);
    meshA2.scale.set(2.2, 0.8, 1.15);
    meshA2.position.set(0, 3.6, 0.3);

    // CUELLO

    var geometryA3 = new THREE.CylinderGeometry(0.8, 1.1, 2.5, 32);
    var materialA3 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA3 = new THREE.Mesh(geometryA3, materialA3);
    meshA3.position.set(2.3, 5.2, 0);
    meshA3.rotation.z = -0.35;

    // CABEZA

    var geometryA4 = new THREE.SphereGeometry(1, 32, 32);
    var materialA4 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA4 = new THREE.Mesh(geometryA4, materialA4);
    meshA4.scale.set(1, 1.25, 0.85);
    meshA4.position.set(3, 6.5, 0);

    // OREJA IZQUIERDA

    var geometryA8 = new THREE.SphereGeometry(0.4, 24, 24);
    var materialA8 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA8 = new THREE.Mesh(geometryA8, materialA8);
    meshA8.scale.set(0.55, 2, 0.45);
    meshA8.position.set(2.4, 8, 0.65);
    meshA8.rotation.z = 0.15;

    // INTERIOR OREJA IZQUIERDA

    var geometryA9 = new THREE.SphereGeometry(0.3, 24, 24);
    var materialA9 = new THREE.MeshLambertMaterial({ color: 0xf28c9c });
    var meshA9 = new THREE.Mesh(geometryA9, materialA9);
    meshA9.scale.set(0.45, 1.6, 0.3);
    meshA9.position.set(2.4, 8, 0.98);

    // OREJA DERECHA

    var geometryA10 = new THREE.SphereGeometry(0.4, 24, 24);
    var materialA10 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA10 = new THREE.Mesh(geometryA10, materialA10);
    meshA10.scale.set(0.55, 2, 0.45);
    meshA10.position.set(3.6, 8, 0.65);
    meshA10.rotation.z = -0.15;

    // INTERIOR OREJA DERECHA

    var geometryA11 = new THREE.SphereGeometry(0.3, 24, 24);
    var materialA11 = new THREE.MeshLambertMaterial({ color: 0xf28c9c });
    var meshA11 = new THREE.Mesh(geometryA11, materialA11);
    meshA11.scale.set(0.45, 1.6, 0.3);
    meshA11.position.set(3.6, 8, 0.98);

    // OJO IZQUIERDO

    var geometryA12 = new THREE.SphereGeometry(0.2, 24, 24);
    var materialA12 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshA12 = new THREE.Mesh(geometryA12, materialA12);
    meshA12.position.set(2.7, 6.8, 0.78);

    // PUPILA IZQUIERDA

    var geometryA13 = new THREE.SphereGeometry(0.1, 20, 20);
    var materialA13 = new THREE.MeshLambertMaterial({ color: 0x171717 });
    var meshA13 = new THREE.Mesh(geometryA13, materialA13);
    meshA13.position.set(2.7, 6.8, 0.96);

    // OJO DERECHO

    var geometryA14 = new THREE.SphereGeometry(0.2, 24, 24);
    var materialA14 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshA14 = new THREE.Mesh(geometryA14, materialA14);
    meshA14.position.set(3.5, 6.8, 0.78);

    // PUPILA DERECHA

    var geometryA15 = new THREE.SphereGeometry(0.1, 20, 20);
    var materialA15 = new THREE.MeshLambertMaterial({ color: 0x171717 });
    var meshA15 = new THREE.Mesh(geometryA15, materialA15);
    meshA15.position.set(3.5, 6.8, 0.96);

    // HOCICO

    var geometryA16 = new THREE.SphereGeometry(0.65, 32, 32);
    var materialA16 = new THREE.MeshLambertMaterial({ color: 0xd8a477 });
    var meshA16 = new THREE.Mesh(geometryA16, materialA16);
    meshA16.scale.set(1, 0.75, 0.7);
    meshA16.position.set(3.1, 5.9, 0.95);

    // NARIZ IZQUIERDA

    var geometryA17 = new THREE.SphereGeometry(0.12, 20, 20);
    var materialA17 = new THREE.MeshLambertMaterial({ color: 0x29201b });
    var meshA17 = new THREE.Mesh(geometryA17, materialA17);
    meshA17.position.set(2.85, 6, 1.55);

    // NARIZ DERECHA

    var geometryA18 = new THREE.SphereGeometry(0.12, 20, 20);
    var materialA18 = new THREE.MeshLambertMaterial({ color: 0x29201b });
    var meshA18 = new THREE.Mesh(geometryA18, materialA18);
    meshA18.position.set(3.35, 6, 1.55);

    // BOCA

    var geometryA19 = new THREE.TorusGeometry(0.25, 0.045, 8, 24, Math.PI);
    var materialA19 = new THREE.MeshLambertMaterial({ color: 0x29201b });
    var meshA19 = new THREE.Mesh(geometryA19, materialA19);
    meshA19.position.set(3.1, 5.65, 1.5);
    meshA19.rotation.set(0, 0, Math.PI);

    // PATAS DELANTERAS Y TRASERAS

    // PATA DELANTERA IZQUIERDA

    var geometryA38 = new THREE.CylinderGeometry(0.35, 0.4, 2, 24);
    var materialA38 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA38 = new THREE.Mesh(geometryA38, materialA38);
    meshA38.position.set(1.8, 2.4, 0.65);

    var geometryA39 = new THREE.SphereGeometry(0.4, 20, 20);
    var materialA39 = new THREE.MeshLambertMaterial({ color: 0x30231d });
    var meshA39 = new THREE.Mesh(geometryA39, materialA39);
    meshA39.scale.set(1, 0.5, 1);
    meshA39.position.set(1.8, 1.35, 0.65);

    // PATA DELANTERA DERECHA

    var geometryA40 = new THREE.CylinderGeometry(0.35, 0.4, 2, 24);
    var materialA40 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA40 = new THREE.Mesh(geometryA40, materialA40);
    meshA40.position.set(1.8, 2.4, -0.65);

    var geometryA41 = new THREE.SphereGeometry(0.4, 20, 20);
    var materialA41 = new THREE.MeshLambertMaterial({ color: 0x30231d });
    var meshA41 = new THREE.Mesh(geometryA41, materialA41);
    meshA41.scale.set(1, 0.5, 1);
    meshA41.position.set(1.8, 1.35, -0.65);

    // PATA TRASERA IZQUIERDA

    var geometryA42 = new THREE.CylinderGeometry(0.35, 0.4, 2, 24);
    var materialA42 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA42 = new THREE.Mesh(geometryA42, materialA42);
    meshA42.position.set(-1.8, 2.4, 0.65);

    var geometryA43 = new THREE.SphereGeometry(0.4, 20, 20);
    var materialA43 = new THREE.MeshLambertMaterial({ color: 0x30231d });
    var meshA43 = new THREE.Mesh(geometryA43, materialA43);
    meshA43.scale.set(1, 0.5, 1);
    meshA43.position.set(-1.8, 1.35, 0.65);

    // PATA TRASERA DERECHA

    var geometryA44 = new THREE.CylinderGeometry(0.35, 0.4, 2, 24);
    var materialA44 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA44 = new THREE.Mesh(geometryA44, materialA44);
    meshA44.position.set(-1.8, 2.4, -0.65);

    var geometryA45 = new THREE.SphereGeometry(0.4, 20, 20);
    var materialA45 = new THREE.MeshLambertMaterial({ color: 0x30231d });
    var meshA45 = new THREE.Mesh(geometryA45, materialA45);
    meshA45.scale.set(1, 0.5, 1);
    meshA45.position.set(-1.8, 1.35, -0.65);

    // COLA

    var geometryA22 = new THREE.CylinderGeometry(0.08, 0.12, 1.8, 16);
    var materialA22 = new THREE.MeshLambertMaterial({ color: 0xb87945 });
    var meshA22 = new THREE.Mesh(geometryA22, materialA22);
    meshA22.position.set(-2.8, 4.5, 0);
    meshA22.rotation.z = -0.8;

    // PUNTA DE LA COLA

    var geometryA23 = new THREE.ConeGeometry(0.25, 0.7, 16);
    var materialA23 = new THREE.MeshLambertMaterial({ color: 0x30231d });
    var meshA23 = new THREE.Mesh(geometryA23, materialA23);
    meshA23.position.set(-3.3, 3.8, 0);
    meshA23.rotation.z = 0.5;

    // DECORACIÓN ROJA

    var geometryA24 = new THREE.TorusGeometry(1, 0.12, 12, 40);
    var materialA24 = new THREE.MeshLambertMaterial({ color: 0xe63946 });
    var meshA24 = new THREE.Mesh(geometryA24, materialA24);
    meshA24.scale.set(2.3, 1, 1);
    meshA24.position.set(0, 4.3, 0.9);

    // DECORACIÓN AZUL

    var geometryA25 = new THREE.TorusGeometry(1, 0.12, 12, 40);
    var materialA25 = new THREE.MeshLambertMaterial({ color: 0x4361ee });
    var meshA25 = new THREE.Mesh(geometryA25, materialA25);
    meshA25.scale.set(2.3, 1, 1);
    meshA25.position.set(0, 3.8, 0.9);

    // DECORACIÓN AMARILLA

    var geometryA26 = new THREE.TorusGeometry(1, 0.12, 12, 40);
    var materialA26 = new THREE.MeshLambertMaterial({ color: 0xffd166 });
    var meshA26 = new THREE.Mesh(geometryA26, materialA26);
    meshA26.scale.set(2.3, 1, 1);
    meshA26.position.set(0, 3.3, 0.9);

    // PAPEL DE CHINA

    var geometryA27 = new THREE.SphereGeometry(0.22, 16, 16);
    var materialA27 = new THREE.MeshLambertMaterial({ color: 0xf72585 });

    var meshA27 = new THREE.Mesh(geometryA27, materialA27);
    meshA27.scale.set(1, 0.6, 0.3);
    meshA27.position.set(-1, 5, 1.1);

    var meshA28 = new THREE.Mesh(
        geometryA27,
        new THREE.MeshLambertMaterial({ color: 0x00b4d8 })
    );
    meshA28.position.set(0, 5.1, 1.1);
    meshA28.scale.set(1, 0.6, 0.3);

    var meshA29 = new THREE.Mesh(
        geometryA27,
        new THREE.MeshLambertMaterial({ color: 0x9b5de5 })
    );
    meshA29.position.set(1, 5, 1.1);
    meshA29.scale.set(1, 0.6, 0.3);

    var meshA30 = new THREE.Mesh(
        geometryA27,
        new THREE.MeshLambertMaterial({ color: 0xff9f1c })
    );
    meshA30.position.set(-1.5, 3, 1);
    meshA30.scale.set(1, 0.6, 0.3);

    var meshA31 = new THREE.Mesh(
        geometryA27,
        new THREE.MeshLambertMaterial({ color: 0x06d6a0 })
    );
    meshA31.position.set(0, 2.9, 1);
    meshA31.scale.set(1, 0.6, 0.3);

    var meshA32 = new THREE.Mesh(
        geometryA27,
        new THREE.MeshLambertMaterial({ color: 0xe63946 })
    );
    meshA32.position.set(1.5, 3, 1);
    meshA32.scale.set(1, 0.6, 0.3);

    // FLORES

    // CENTRO DE LA FLOR

    var geometryA33 = new THREE.SphereGeometry(0.25, 20, 20);
    var materialA33 = new THREE.MeshLambertMaterial({ color: 0xffd166 });
    var meshA33 = new THREE.Mesh(geometryA33, materialA33);
    meshA33.position.set(0, 4.3, 1.3);

    // PÉTALOS

    var geometryA34 = new THREE.SphereGeometry(0.3, 20, 20);
    var materialA34 = new THREE.MeshLambertMaterial({ color: 0xf72585 });

    var meshA34 = new THREE.Mesh(geometryA34, materialA34);
    meshA34.position.set(0, 4.7, 1.2);

    var meshA35 = new THREE.Mesh(geometryA34, materialA34);
    meshA35.position.set(0, 3.9, 1.2);

    var meshA36 = new THREE.Mesh(geometryA34, materialA34);
    meshA36.position.set(-0.4, 4.3, 1.2);

    var meshA37 = new THREE.Mesh(geometryA34, materialA34);
    meshA37.position.set(0.4, 4.3, 1.2);

    // CUERDA PARA COLGAR LA PIÑATA

    var geometryAA23 = new THREE.CylinderGeometry(0.06, 0.06, 2, 12);
    var materialAA23 = new THREE.MeshLambertMaterial({ color: 0x8d5524 });
    var meshAA23 = new THREE.Mesh(geometryAA23, materialAA23);
    meshAA23.position.set(0, 6.4, 0);

    // GRUPO DE LA PIÑATA

    const pinatita1 = new THREE.Group();

    pinatita1.add(
        meshA1, meshA2, meshA3, meshA4,
        meshA8, meshA9, meshA10, meshA11,
        meshA12, meshA13, meshA14, meshA15,
        meshA16, meshA17, meshA18, meshA19,
        meshA38, meshA39, meshA40, meshA41,
        meshA42, meshA43, meshA44, meshA45,
        meshA22, meshA23,
        meshA24, meshA25, meshA26,
        meshA27, meshA28, meshA29,
        meshA30, meshA31, meshA32,
        meshA33, meshA34, meshA35, meshA36, meshA37,
        meshAA23
    );

    // POSICIÓN DEL GRUPO

    pinatita1.position.set(x, y, z);

    return pinatita1;
}
