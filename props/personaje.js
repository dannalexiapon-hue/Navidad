import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function perso1({ x, y, z }) {

    // GRUPO DEL PERSONAJE
    const personaje1 = new THREE.Group();

    // CABEZA
    var geometryC1 = new THREE.SphereGeometry(1, 32, 32);
    var materialC1 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC1 = new THREE.Mesh(geometryC1, materialC1);
    meshC1.scale.set(2.65, 2.35, 1.65);
    meshC1.position.set(0, 7.5, 0);

    // OREJA IZQUIERDA
    var geometryC2 = new THREE.SphereGeometry(0.65, 24, 24);
    var materialC2 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC2 = new THREE.Mesh(geometryC2, materialC2);
    meshC2.scale.set(0.8, 1.1, 0.65);
    meshC2.position.set(-2.55, 7.2, 0);

    // OREJA DERECHA
    var geometryC3 = new THREE.SphereGeometry(0.65, 24, 24);
    var materialC3 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC3 = new THREE.Mesh(geometryC3, materialC3);
    meshC3.scale.set(0.8, 1.1, 0.65);
    meshC3.position.set(2.55, 7.2, 0);

    // CABELLO SUPERIOR
    var geometryC4 = new THREE.SphereGeometry(1, 32, 32);
    var materialC4 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC4 = new THREE.Mesh(geometryC4, materialC4);
    meshC4.scale.set(2.65, 1.05, 1.65);
    meshC4.position.set(0, 9.35, 0);

    // CABELLO ATRÁS
    var geometry4C = new THREE.SphereGeometry(1, 32, 32);
    var material4C = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh4C = new THREE.Mesh(geometry4C, material4C);
    mesh4C.scale.set(2.5, 1.8, 0.7);
    mesh4C.position.set(0, 8, -1.50);

    // CABELLO TRASERO IZQUIERDO
    var geometryC44 = new THREE.SphereGeometry(1, 24, 24);
    var materialC44 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC44 = new THREE.Mesh(geometryC44, materialC44);
    meshC44.scale.set(1.2, 1.3, 0.65);
    meshC44.position.set(-1.8, 7.7, -0.8);

    // CABELLO TRASERO DERECHO
    var geometryC45 = new THREE.SphereGeometry(1, 24, 24);
    var materialC45 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC45 = new THREE.Mesh(geometryC45, materialC45);
    meshC45.scale.set(1.2, 1.3, 0.65);
    meshC45.position.set(1.8, 7.7, -0.8);

    // MECHON CENTRAL
    var geometryC5 = new THREE.SphereGeometry(1, 24, 24);
    var materialC5 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshC5 = new THREE.Mesh(geometryC5, materialC5);
    meshC5.scale.set(1.1, 0.65, 1.5);
    meshC5.position.set(-0.6, 9.15, 0.65);
    meshC5.rotation.z = -0.15;

    // MECHON IZQUIERDO
    var geometryC6 = new THREE.SphereGeometry(1, 24, 24);
    var materialC6 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC6 = new THREE.Mesh(geometryC6, materialC6);
    meshC6.scale.set(1.15, 0.65, 1.3);
    meshC6.position.set(-1.55, 9.05, 0.55);
    meshC6.rotation.z = 0.25;

    // MECHON DERECHO
    var geometryC7 = new THREE.SphereGeometry(1, 24, 24);
    var materialC7 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC7 = new THREE.Mesh(geometryC7, materialC7);
    meshC7.scale.set(1.15, 0.65, 1.3);
    meshC7.position.set(1.5, 9.05, 0.55);
    meshC7.rotation.z = -0.3;

    // CABELLO L IZQUIERDO
    var geometryC8 = new THREE.SphereGeometry(0.7, 24, 24);
    var materialC8 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC8 = new THREE.Mesh(geometryC8, materialC8);
    meshC8.scale.set(0.9, 1.2, 0.8);
    meshC8.position.set(-2.35, 8.45, 0);
    meshC8.rotation.z = 0.4;

    // CABELLO L DERECHO
    var geometryC9 = new THREE.SphereGeometry(0.7, 24, 24);
    var materialC9 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshC9 = new THREE.Mesh(geometryC9, materialC9);
    meshC9.scale.set(0.9, 1.2, 0.8);
    meshC9.position.set(2.35, 8.45, 0);
    meshC9.rotation.z = -0.4;

    // MECHONES SUPERIORES
    var geometryC10 = new THREE.SphereGeometry(0.5, 20, 20);
    var materialC10 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshC10 = new THREE.Mesh(geometryC10, materialC10);
    meshC10.scale.set(1.1, 0.45, 0.9);
    meshC10.position.set(-0.9, 9.75, -0.1);

    var geometryC11 = new THREE.SphereGeometry(0.5, 20, 20);
    var materialC11 = new THREE.MeshLambertMaterial({ color: 0x463329 });
    var meshC11 = new THREE.Mesh(geometryC11, materialC11);
    meshC11.scale.set(1, 0.4, 0.9);
    meshC11.position.set(0.8, 9.8, -0.1);

    // OJOS
    var geometryC12 = new THREE.SphereGeometry(0.5, 32, 32);
    var materialC12 = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var meshC12 = new THREE.Mesh(geometryC12, materialC12);
    meshC12.scale.set(0.85, 1.25, 0.4);
    meshC12.position.set(-0.95, 7.85, 1.48);

    var geometryC13 = new THREE.SphereGeometry(0.5, 32, 32);
    var materialC13 = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var meshC13 = new THREE.Mesh(geometryC13, materialC13);
    meshC13.scale.set(0.85, 1.25, 0.4);
    meshC13.position.set(0.95, 7.85, 1.48);

    // OJOS CAFÉS
    var geometryC14 = new THREE.SphereGeometry(0.32, 24, 24);
    var materialC14 = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var meshC14 = new THREE.Mesh(geometryC14, materialC14);
    meshC14.scale.set(1, 1.15, 0.6);
    meshC14.position.set(-0.95, 7.82, 1.79);

    var geometryC15 = new THREE.SphereGeometry(0.32, 24, 24);
    var materialC15 = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var meshC15 = new THREE.Mesh(geometryC15, materialC15);
    meshC15.scale.set(1, 1.15, 0.6);
    meshC15.position.set(0.95, 7.82, 1.79);

    // PUPILAS
    var geometryC16 = new THREE.SphereGeometry(0.19, 20, 20);
    var materialC16 = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var meshC16 = new THREE.Mesh(geometryC16, materialC16);
    meshC16.position.set(-0.95, 7.82, 1.95);

    var geometryC17 = new THREE.SphereGeometry(0.19, 20, 20);
    var materialC17 = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var meshC17 = new THREE.Mesh(geometryC17, materialC17);
    meshC17.position.set(0.95, 7.82, 1.95);

    // BRILLO DE OJOS
    var geometryC18 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialC18 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshC18 = new THREE.Mesh(geometryC18, materialC18);
    meshC18.position.set(-1.03, 7.99, 2.06);

    var geometryC19 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialC19 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var meshC19 = new THREE.Mesh(geometryC19, materialC19);
    meshC19.position.set(0.87, 7.99, 2.06);

    // NARIZ
    var geometryC22 = new THREE.SphereGeometry(0.28, 24, 24);
    var materialC22 = new THREE.MeshLambertMaterial({ color: 0xe85b34 });
    var meshC22 = new THREE.Mesh(geometryC22, materialC22);
    meshC22.scale.set(1.2, 0.7, 0.8);
    meshC22.position.set(0, 7.45, 1.9);

    // MEJILLAS
    var geometryC23 = new THREE.SphereGeometry(0.38, 24, 24);
    var materialC23 = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var meshC23 = new THREE.Mesh(geometryC23, materialC23);
    meshC23.scale.set(1.1, 0.75, 0.3);
    meshC23.position.set(-1.75, 7.1, 1.43);

    var geometryC24 = new THREE.SphereGeometry(0.38, 24, 24);
    var materialC24 = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var meshC24 = new THREE.Mesh(geometryC24, materialC24);
    meshC24.scale.set(1.1, 0.75, 0.3);
    meshC24.position.set(1.75, 7.1, 1.43);

    // SONRISA
    var geometryC25 = new THREE.TorusGeometry(0.45, 0.075, 8, 24, Math.PI);
    var materialC25 = new THREE.MeshLambertMaterial({ color: 0x68442e });
    var meshC25 = new THREE.Mesh(geometryC25, materialC25);
    meshC25.position.set(0, 6.75, 1.68);
    meshC25.rotation.z = Math.PI;

    // CUELLO
    var geometryC26 = new THREE.CylinderGeometry(0.48, 0.48, 0.8, 24);
    var materialC26 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC26 = new THREE.Mesh(geometryC26, materialC26);
    meshC26.position.set(0, 5.4, 0);

    // CAMISA ROJA
    var geometryC27 = new THREE.SphereGeometry(1, 24, 24);
    var materialC27 = new THREE.MeshLambertMaterial({ color: 0xe51c16 });
    var meshC27 = new THREE.Mesh(geometryC27, materialC27);
    meshC27.scale.set(0.9, 1.35, 0.55);
    meshC27.position.set(0, 5, 0.30);

    // SACO
    var geometryC28 = new RoundedBoxGeometry(2.8, 3.2, 1.15, 4, 0.2);
    var materialC28 = new THREE.MeshLambertMaterial({ color: 0x242b29 });
    var meshC28 = new THREE.Mesh(geometryC28, materialC28);
    meshC28.position.set(0, 3.8, 0);

    // CUELLO DEL SACO IZQUIERDO
    var geometryC29 = new THREE.BoxGeometry(0.85, 2.1, 0.18);
    var materialC29 = new THREE.MeshLambertMaterial({ color: 0x353d39 });
    var meshC29 = new THREE.Mesh(geometryC29, materialC29);
    meshC29.position.set(-0.65, 4.35, 0.65);
    meshC29.rotation.z = -0.35;

    // CUELLO DEL SACO DERECHO
    var geometryC30 = new THREE.BoxGeometry(0.85, 2.1, 0.18);
    var materialC30 = new THREE.MeshLambertMaterial({ color: 0x353d39 });
    var meshC30 = new THREE.Mesh(geometryC30, materialC30);
    meshC30.position.set(0.65, 4.35, 0.65);
    meshC30.rotation.z = 0.35;

    // BOTONES
    var geometryC31 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialC31 = new THREE.MeshLambertMaterial({ color: 0x151918 });
    var meshC31 = new THREE.Mesh(geometryC31, materialC31);
    meshC31.position.set(0, 3.85, 0.63);

    var geometryC32 = new THREE.SphereGeometry(0.09, 16, 16);
    var materialC32 = new THREE.MeshLambertMaterial({ color: 0x151918 });
    var meshC32 = new THREE.Mesh(geometryC32, materialC32);
    meshC32.position.set(0, 3.3, 0.63);

    // BOLSILLOS
    var geometryC33 = new THREE.BoxGeometry(0.7, 0.08, 0.08);
    var materialC33 = new THREE.MeshLambertMaterial({ color: 0x171c1b });
    var meshC33 = new THREE.Mesh(geometryC33, materialC33);
    meshC33.position.set(-0.9, 3.1, 0.6);

    var geometryC34 = new THREE.BoxGeometry(0.7, 0.08, 0.08);
    var materialC34 = new THREE.MeshLambertMaterial({ color: 0x171c1b });
    var meshC34 = new THREE.Mesh(geometryC34, materialC34);
    meshC34.position.set(0.9, 3.1, 0.6);

    // BRAZO IZQUIERDO
    var geometryC35 = new THREE.SphereGeometry(1, 24, 24);
    var materialC35 = new THREE.MeshLambertMaterial({ color: 0x242b29 });
    var meshC35 = new THREE.Mesh(geometryC35, materialC35);
    meshC35.scale.set(0.48, 1.5, 0.55);
    meshC35.position.set(-1.85, 3.85, 0);
    meshC35.rotation.z = -0.55;

    // BRAZO DERECHO
    var geometryC36 = new THREE.SphereGeometry(1, 24, 24);
    var materialC36 = new THREE.MeshLambertMaterial({ color: 0x242b29 });
    var meshC36 = new THREE.Mesh(geometryC36, materialC36);
    meshC36.scale.set(0.48, 1.5, 0.55);
    meshC36.position.set(1.85, 3.85, 0);
    meshC36.rotation.z = 0.55;

    // MANO IZQUIERDA
    var geometryC37 = new THREE.SphereGeometry(0.5, 24, 24);
    var materialC37 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC37 = new THREE.Mesh(geometryC37, materialC37);
    meshC37.scale.set(0.95, 1.05, 0.85);
    meshC37.position.set(-2.85, 2.65, 0.15);

    // MANO DERECHA
    var geometryC38 = new THREE.SphereGeometry(0.5, 24, 24);
    var materialC38 = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var meshC38 = new THREE.Mesh(geometryC38, materialC38);
    meshC38.scale.set(0.95, 1.05, 0.85);
    meshC38.position.set(2.85, 2.65, 0.15);

    // PIERNA IZQUIERDA
    var geometryC39 = new THREE.CylinderGeometry(0.52, 0.48, 2.8, 24);
    var materialC39 = new THREE.MeshLambertMaterial({ color: 0x171a1c });
    var meshC39 = new THREE.Mesh(geometryC39, materialC39);
    meshC39.position.set(-0.72, 1.25, 0);

    // PIERNA DERECHA
    var geometryC40 = new THREE.CylinderGeometry(0.52, 0.48, 2.8, 24);
    var materialC40 = new THREE.MeshLambertMaterial({ color: 0x171a1c });
    var meshC40 = new THREE.Mesh(geometryC40, materialC40);
    meshC40.position.set(0.72, 1.25, 0);

    // ZAPATO IZQUIERDO
    var geometryC41 = new RoundedBoxGeometry(1.25, 0.65, 1.65, 4, 0.2);
    var materialC41 = new THREE.MeshLambertMaterial({ color: 0x252c43 });
    var meshC41 = new THREE.Mesh(geometryC41, materialC41);
    meshC41.position.set(-0.8, -0.25, 0.35);

    // ZAPATO DERECHO
    var geometryC42 = new RoundedBoxGeometry(1.25, 0.65, 1.65, 4, 0.2);
    var materialC42 = new THREE.MeshLambertMaterial({ color: 0x252c43 });
    var meshC42 = new THREE.Mesh(geometryC42, materialC42);
    meshC42.position.set(0.8, -0.25, 0.35);


    // AGREGAR TODAS LAS PIEZAS AL GRUPO
    personaje1.add(
        meshC1, meshC2, meshC3, meshC4,
        mesh4C, meshC44, meshC45,
        meshC5, meshC6, meshC7, meshC8, meshC9,
        meshC10, meshC11, meshC12, meshC13,
        meshC14, meshC15, meshC16, meshC17,
        meshC18, meshC19, meshC22, meshC23,
        meshC24, meshC25, meshC26, meshC27,
        meshC28, meshC29, meshC30, meshC31,
        meshC32, meshC33, meshC34, meshC35,
        meshC36, meshC37, meshC38, meshC39,
        meshC40, meshC41, meshC42
    );

    // POSICIÓN DEL PERSONAJE
    personaje1.position.set(x, y, z);

    return personaje1;
}