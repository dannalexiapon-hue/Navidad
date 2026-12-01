import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function personajeuno({ x, y, z }) {

    // OBJETOS ✏️✏️✏️✏️ 🪶

    // CABEZA

    var geometryQ1 = new THREE.SphereGeometry(1, 32, 32);
    var materialQ1 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ1 = new THREE.Mesh(geometryQ1, materialQ1);
    meshQ1.scale.set(2.65, 2.35, 1.65);
    meshQ1.position.set(0, 7.5, 0);


    // OREJA IZQUIERDA

    var geometryQ2 = new THREE.SphereGeometry(0.65, 24, 24);
    var materialQ2 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ2 = new THREE.Mesh(geometryQ2, materialQ2);
    meshQ2.scale.set(0.8, 1.1, 0.65);
    meshQ2.position.set(-2.55, 7.2, 0);


    // OREJA DERECHA

    var geometryQ3 = new THREE.SphereGeometry(0.65, 24, 24);
    var materialQ3 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ3 = new THREE.Mesh(geometryQ3, materialQ3);
    meshQ3.scale.set(0.8, 1.1, 0.65);
    meshQ3.position.set(2.55, 7.2, 0);


    // CABELLO

    // CABELLO SUPERIOR

    var geometryQ4 = new THREE.SphereGeometry(1, 32, 32);
    var materialQ4 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ4 = new THREE.Mesh(geometryQ4, materialQ4);
    meshQ4.scale.set(2.65, 1.05, 1.65);
    meshQ4.position.set(0, 9.35, 0);


    // CABELLO ATRAS

    var geometry4Q = new THREE.SphereGeometry(1, 32, 32);
    var material4Q = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh4Q = new THREE.Mesh(geometry4Q, material4Q);
    mesh4Q.scale.set(2.5, 1.8, 0.7);
    mesh4Q.position.set(0, 8, -1.50);


    // CABELLO TRASERO IZQUIERDO

    var geometryQ44 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ44 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ44 = new THREE.Mesh(geometryQ44, materialQ44);
    meshQ44.scale.set(1.2, 1.3, 0.65);
    meshQ44.position.set(-1.8, 7.7, -0.8);


    // CABELLO TRASERO DERECHO

    var geometryQ45 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ45 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ45 = new THREE.Mesh(geometryQ45, materialQ45);
    meshQ45.scale.set(1.2, 1.3, 0.65);
    meshQ45.position.set(1.8, 7.7, -0.8);


    // MECHON CENTRAL

    var geometryQ5 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ5 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshQ5 = new THREE.Mesh(geometryQ5, materialQ5);
    meshQ5.scale.set(1.1, 0.65, 1.5);
    meshQ5.position.set(-0.6, 9.15, 0.65);
    meshQ5.rotation.z = -0.15;


    // MECHON IZQUIERDO

    var geometryQ6 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ6 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ6 = new THREE.Mesh(geometryQ6, materialQ6);
    meshQ6.scale.set(1.15, 0.65, 1.3);
    meshQ6.position.set(-1.55, 9.05, 0.55);
    meshQ6.rotation.z = 0.25;


    // MECHON DERECHO

    var geometryQ7 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ7 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ7 = new THREE.Mesh(geometryQ7, materialQ7);
    meshQ7.scale.set(1.15, 0.65, 1.3);
    meshQ7.position.set(1.5, 9.05, 0.55);
    meshQ7.rotation.z = -0.3;


    // CABELLO L IZQUIERDO

    var geometryQ8 = new THREE.SphereGeometry(0.7, 24, 24);
    var materialQ8 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ8 = new THREE.Mesh(geometryQ8, materialQ8);
    meshQ8.scale.set(0.9, 1.2, 0.8);
    meshQ8.position.set(-2.35, 8.45, 0);
    meshQ8.rotation.z = 0.4;


    // CABELLO L DERECHO

    var geometryQ9 = new THREE.SphereGeometry(0.7, 24, 24);
    var materialQ9 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshQ9 = new THREE.Mesh(geometryQ9, materialQ9);
    meshQ9.scale.set(0.9, 1.2, 0.8);
    meshQ9.position.set(2.35, 8.45, 0);
    meshQ9.rotation.z = -0.4;


    // MECHONES SUPERIORES

    var geometryQ10 = new THREE.SphereGeometry(0.5, 20, 20);
    var materialQ10 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshQ10 = new THREE.Mesh(geometryQ10, materialQ10);
    meshQ10.scale.set(1.1, 0.45, 0.9);
    meshQ10.position.set(-0.9, 9.75, -0.1);

    var geometryQ11 = new THREE.SphereGeometry(0.5, 20, 20);
    var materialQ11 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshQ11 = new THREE.Mesh(geometryQ11, materialQ11);
    meshQ11.scale.set(1, 0.4, 0.9);
    meshQ11.position.set(0.8, 9.8, -0.1);


    // OJOS

    // OJO IZQUIERDO

    var geometryQ12 = new THREE.SphereGeometry(0.5, 32, 32);
    var materialQ12 = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var meshQ12 = new THREE.Mesh(geometryQ12, materialQ12);
    meshQ12.scale.set(0.85, 1.25, 0.4);
    meshQ12.position.set(-0.95, 7.85, 1.48);


    // OJO DERECHO

    var geometryQ13 = new THREE.SphereGeometry(0.5, 32, 32);
    var materialQ13 = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var meshQ13 = new THREE.Mesh(geometryQ13, materialQ13);
    meshQ13.scale.set(0.85, 1.25, 0.4);
    meshQ13.position.set(0.95, 7.85, 1.48);


    // OJO1 IZQUIERDO

    var geometryQ14 = new THREE.SphereGeometry(0.32, 24, 24);
    var materialQ14 = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var meshQ14 = new THREE.Mesh(geometryQ14, materialQ14);
    meshQ14.scale.set(1, 1.15, 0.6);
    meshQ14.position.set(-0.95, 7.82, 1.79);


    // OJO2 DERECHO

    var geometryQ15 = new THREE.SphereGeometry(0.32, 24, 24);
    var materialQ15 = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var meshQ15 = new THREE.Mesh(geometryQ15, materialQ15);
    meshQ15.scale.set(1, 1.15, 0.6);
    meshQ15.position.set(0.95, 7.82, 1.79);


    // PUPILA IZQUIERDA

    var geometryQ16 = new THREE.SphereGeometry(0.19, 20, 20);
    var materialQ16 = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var meshQ16 = new THREE.Mesh(geometryQ16, materialQ16);
    meshQ16.position.set(-0.95, 7.82, 1.95);


    // PUPILA DERECHA

    var geometryQ17 = new THREE.SphereGeometry(0.19, 20, 20);
    var materialQ17 = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var meshQ17 = new THREE.Mesh(geometryQ17, materialQ17);
    meshQ17.position.set(0.95, 7.82, 1.95);


    // BRILLO OJO IZQUIERDO

    var geometryQ18 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialQ18 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshQ18 = new THREE.Mesh(geometryQ18, materialQ18);
    meshQ18.position.set(-1.03, 7.99, 2.06);


    // BRILLO OJO DERECHO

    var geometryQ19 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialQ19 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshQ19 = new THREE.Mesh(geometryQ19, materialQ19);
    meshQ19.position.set(0.87, 7.99, 2.06);


    // NARIZ

    var geometryQ22 = new THREE.SphereGeometry(0.28, 24, 24);
    var materialQ22 = new THREE.MeshLambertMaterial({ color: 0xe85b34 });
    var meshQ22 = new THREE.Mesh(geometryQ22, materialQ22);
    meshQ22.scale.set(1.2, 0.7, 0.8);
    meshQ22.position.set(0, 7.45, 1.9);


    // MEJILLAS

    // MEJILLA IZQUIERDA

    var geometryQ23 = new THREE.SphereGeometry(0.38, 24, 24);
    var materialQ23 = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var meshQ23 = new THREE.Mesh(geometryQ23, materialQ23);
    meshQ23.scale.set(1.1, 0.75, 0.3);
    meshQ23.position.set(-1.75, 7.1, 1.43);


    // MEJILLA DERECHA

    var geometryQ24 = new THREE.SphereGeometry(0.38, 24, 24);
    var materialQ24 = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var meshQ24 = new THREE.Mesh(geometryQ24, materialQ24);
    meshQ24.scale.set(1.1, 0.75, 0.3);
    meshQ24.position.set(1.75, 7.1, 1.43);


    // SONRISA

    var geometryQ25 = new THREE.TorusGeometry(0.45, 0.075, 8, 24, Math.PI);
    var materialQ25 = new THREE.MeshLambertMaterial({ color: 0x68442e });
    var meshQ25 = new THREE.Mesh(geometryQ25, materialQ25);
    meshQ25.position.set(0, 6.75, 1.68);
    meshQ25.rotation.z = Math.PI;


    // CUELLO

    var geometryQ26 = new THREE.CylinderGeometry(0.48, 0.48, 0.8, 24);
    var materialQ26 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ26 = new THREE.Mesh(geometryQ26, materialQ26);
    meshQ26.position.set(0, 5.4, 0);


    // CAMISA ROJA

    var geometryQ27 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ27 = new THREE.MeshLambertMaterial({ color: 0x39a6a3 });
    var meshQ27 = new THREE.Mesh(geometryQ27, materialQ27);
    meshQ27.scale.set(0.9, 1.35, 0.55);
    meshQ27.position.set(0, 5, 0.30);


    // SACO

    var geometryQ28 = new RoundedBoxGeometry(2.8, 3.2, 1.15, 4, 0.2);
    var materialQ28 = new THREE.MeshLambertMaterial({ color: 0x263b5a });
    var meshQ28 = new THREE.Mesh(geometryQ28, materialQ28);
    meshQ28.position.set(0, 3.8, 0);


    // CUELLO DEL SACO IZQUIERDA

    var geometryQ29 = new THREE.BoxGeometry(0.85, 2.1, 0.18);
    var materialQ29 = new THREE.MeshLambertMaterial({ color: 0x365477 });
    var meshQ29 = new THREE.Mesh(geometryQ29, materialQ29);
    meshQ29.position.set(-0.65, 4.35, 0.65);
    meshQ29.rotation.z = -0.35;


    // CUELLO DEL SACO DERECHA

    var geometryQ30 = new THREE.BoxGeometry(0.85, 2.1, 0.18);
    var materialQ30 = new THREE.MeshLambertMaterial({ color: 0x365477 });
    var meshQ30 = new THREE.Mesh(geometryQ30, materialQ30);
    meshQ30.position.set(0.65, 4.35, 0.65);
    meshQ30.rotation.z = 0.35;


    // BOTON ARRIBA

    var geometryQ31 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialQ31 = new THREE.MeshLambertMaterial({ color: 0x17263d });
    var meshQ31 = new THREE.Mesh(geometryQ31, materialQ31);
    meshQ31.position.set(0, 3.85, 0.63);


    // BOTON INFERIOR

    var geometryQ32 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialQ32 = new THREE.MeshLambertMaterial({ color: 0x17263d });
    var meshQ32 = new THREE.Mesh(geometryQ32, materialQ32);
    meshQ32.position.set(0, 3.3, 0.63);


    // BOLSILLO IZQUIERDO

    var geometryQ33 = new THREE.BoxGeometry(0.7, 0.08, 0.08);
    var materialQ33 = new THREE.MeshLambertMaterial({ color: 0x1d304a });
    var meshQ33 = new THREE.Mesh(geometryQ33, materialQ33);
    meshQ33.position.set(-0.9, 3.1, 0.6);


    // BOLSILLO DERECHO

    var geometryQ34 = new THREE.BoxGeometry(0.7, 0.08, 0.08);
    var materialQ34 = new THREE.MeshLambertMaterial({ color: 0x1d304a });
    var meshQ34 = new THREE.Mesh(geometryQ34, materialQ34);
    meshQ34.position.set(0.9, 3.1, 0.6);


    // BRAZOS

    // BRAZO IZQUIERDO

    var geometryQ35 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ35 = new THREE.MeshLambertMaterial({ color: 0x263b5a });
    var meshQ35 = new THREE.Mesh(geometryQ35, materialQ35);
    meshQ35.scale.set(0.48, 1.5, 0.55);
    meshQ35.position.set(-1.85, 3.85, 0);
    meshQ35.rotation.z = -0.55;


    // BRAZO DERECHO

    var geometryQ36 = new THREE.SphereGeometry(1, 24, 24);
    var materialQ36 = new THREE.MeshLambertMaterial({ color: 0x263b5a });
    var meshQ36 = new THREE.Mesh(geometryQ36, materialQ36);
    meshQ36.scale.set(0.48, 1.5, 0.55);
    meshQ36.position.set(1.85, 3.85, 0);
    meshQ36.rotation.z = 0.55;


    // MANOS

    // MANO IZQUIERDA

    var geometryQ37 = new THREE.SphereGeometry(0.5, 24, 24);
    var materialQ37 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ37 = new THREE.Mesh(geometryQ37, materialQ37);
    meshQ37.scale.set(0.95, 1.05, 0.85);
    meshQ37.position.set(-2.85, 2.65, 0.15);


    // MANO DERECHA

    var geometryQ38 = new THREE.SphereGeometry(0.5, 24, 24);
    var materialQ38 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshQ38 = new THREE.Mesh(geometryQ38, materialQ38);
    meshQ38.scale.set(0.95, 1.05, 0.85);
    meshQ38.position.set(2.85, 2.65, 0.15);


    // PANTALON

    // PIERNA IZQUIERDA

    var geometryQ39 = new THREE.CylinderGeometry(0.52, 0.48, 2.8, 24);
    var materialQ39 = new THREE.MeshLambertMaterial({ color: 0x303b50 });
    var meshQ39 = new THREE.Mesh(geometryQ39, materialQ39);
    meshQ39.position.set(-0.72, 1.25, 0);


    // PIERNA DERECHA

    var geometryQ40 = new THREE.CylinderGeometry(0.52, 0.48, 2.8, 24);
    var materialQ40 = new THREE.MeshLambertMaterial({ color: 0x303b50 });
    var meshQ40 = new THREE.Mesh(geometryQ40, materialQ40);
    meshQ40.position.set(0.72, 1.25, 0);


    // ZAPATOS

    // ZAPATO IZQUIERDO

    var geometryQ41 = new RoundedBoxGeometry(1.25, 0.65, 1.65, 4, 0.2);
    var materialQ41 = new THREE.MeshLambertMaterial({ color: 0x6b4e3d });
    var meshQ41 = new THREE.Mesh(geometryQ41, materialQ41);
    meshQ41.position.set(-0.8, -0.25, 0.35);


    // ZAPATO DERECHO

    var geometryQ42 = new RoundedBoxGeometry(1.25, 0.65, 1.65, 4, 0.2);
    var materialQ42 = new THREE.MeshLambertMaterial({ color: 0x6b4e3d });
    var meshQ42 = new THREE.Mesh(geometryQ42, materialQ42);
    meshQ42.position.set(0.8, -0.25, 0.35);


    // ESPACIO PARA COLOCAR EL GRUPO

    const personajeuno1 = new THREE.Group();

    personajeuno1.add(
        meshQ1, meshQ2, meshQ3, meshQ4, mesh4Q,
        meshQ44, meshQ45, meshQ5, meshQ6, meshQ7,
        meshQ8, meshQ9, meshQ10, meshQ11, meshQ12,
        meshQ13, meshQ14, meshQ15, meshQ16, meshQ17,
        meshQ18, meshQ19, meshQ22, meshQ23, meshQ24,
        meshQ25, meshQ26, meshQ27, meshQ28, meshQ29,
        meshQ30, meshQ31, meshQ32, meshQ33, meshQ34,
        meshQ35, meshQ36, meshQ37, meshQ38, meshQ39,
        meshQ40, meshQ41, meshQ42
    );

    personajeuno1.position.set(x, y, z);

    return personajeuno1;
}