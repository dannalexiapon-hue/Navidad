
import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function sentado({ x, y, z }) {

    // =========================
    // CABEZA
    // =========================

    var geometry1Z = new THREE.SphereGeometry(1, 32, 32);
    var material1Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh1Z = new THREE.Mesh(geometry1Z, material1Z);
    mesh1Z.scale.set(2.65, 2.35, 1.65);
    mesh1Z.position.set(0, 7.5, 0);

    // OREJA IZQUIERDA
    var geometry2Z = new THREE.SphereGeometry(0.65, 24, 24);
    var material2Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh2Z = new THREE.Mesh(geometry2Z, material2Z);
    mesh2Z.scale.set(0.8, 1.1, 0.65);
    mesh2Z.position.set(-2.55, 7.2, 0);

    // OREJA DERECHA
    var geometry3Z = new THREE.SphereGeometry(0.65, 24, 24);
    var material3Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh3Z = new THREE.Mesh(geometry3Z, material3Z);
    mesh3Z.scale.set(0.8, 1.1, 0.65);
    mesh3Z.position.set(2.55, 7.2, 0);

    // =========================
    // CABELLO
    // =========================

    // CABELLO SUPERIOR
    var geometry4Z = new THREE.SphereGeometry(1, 32, 32);
    var material4Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh4Z = new THREE.Mesh(geometry4Z, material4Z);
    mesh4Z.scale.set(2.7, 1.15, 1.7);
    mesh4Z.position.set(0, 9.3, -0.05);

    // CABELLO ATRAS
    var geometry4CZ = new THREE.SphereGeometry(1, 32, 32);
    var material4CZ = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh4CZ = new THREE.Mesh(geometry4CZ, material4CZ);
    mesh4CZ.scale.set(2.5, 1.8, 0.7);
    mesh4CZ.position.set(0, 8, -1.50);

    // CABELLO TRASERO IZQUIERDO
    var geometryZC44 = new THREE.SphereGeometry(1, 24, 24);
    var materialZC44 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshZC44 = new THREE.Mesh(geometryZC44, materialZC44);
    meshZC44.scale.set(1.2, 1.3, 0.65);
    meshZC44.position.set(-1.8, 7.7, -0.8);

    // CABELLO TRASERO DERECHO
    var geometryZC45 = new THREE.SphereGeometry(1, 24, 24);
    var materialZC45 = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var meshZC45 = new THREE.Mesh(geometryZC45, materialZC45);
    meshZC45.scale.set(1.2, 1.3, 0.65);
    meshZC45.position.set(1.8, 7.7, -0.8);

    // MECHON IZQUIERDO
    var geometry6Z = new THREE.SphereGeometry(1, 24, 24);
    var material6Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh6Z = new THREE.Mesh(geometry6Z, material6Z);
    mesh6Z.scale.set(1.15, 0.65, 1.3);
    mesh6Z.position.set(-1.55, 9.05, 0.55);
    mesh6Z.rotation.z = 0.25;

    // FLEQUILLO DERECHO
    var geometry6DZ = new THREE.SphereGeometry(1, 24, 24);
    var material6DZ = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh6DZ = new THREE.Mesh(geometry6DZ, material6DZ);
    mesh6DZ.scale.set(1.25, 0.55, 0.65);
    mesh6DZ.position.set(0.75, 9.05, 1.15);
    mesh6DZ.rotation.z = 0.45;

    // MECHON LATERAL IZQUIERDO
    var geometry7Z = new THREE.SphereGeometry(0.7, 24, 24);
    var material7Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh7Z = new THREE.Mesh(geometry7Z, material7Z);
    mesh7Z.scale.set(1, 1.6, 0.8);
    mesh7Z.position.set(-2.25, 7.8, 0.35);

    // MECHON LATERAL DERECHO
    var geometry8Z = new THREE.SphereGeometry(0.7, 24, 24);
    var material8Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh8Z = new THREE.Mesh(geometry8Z, material8Z);
    mesh8Z.scale.set(1, 1.6, 0.8);
    mesh8Z.position.set(2.25, 7.8, 0.35);

    // CABELLO LARGO TRASERO IZQUIERDO
    var geometry9Z = new THREE.SphereGeometry(1, 24, 24);
    var material9Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh9Z = new THREE.Mesh(geometry9Z, material9Z);
    mesh9Z.scale.set(0.85, 3.4, 0.75);
    mesh9Z.position.set(-2.15, 5.65, -0.35);
    mesh9Z.rotation.z = 0.12;

    // CABELLO LARGO TRASERO DERECHO
    var geometry10Z = new THREE.SphereGeometry(1, 24, 24);
    var material10Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh10Z = new THREE.Mesh(geometry10Z, material10Z);
    mesh10Z.scale.set(0.85, 3.4, 0.75);
    mesh10Z.position.set(2.15, 5.65, -0.35);
    mesh10Z.rotation.z = -0.12;

    // COLETA IZQUIERDA
    var geometry13Z = new THREE.SphereGeometry(0.75, 24, 24);
    var material13Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh13Z = new THREE.Mesh(geometry13Z, material13Z);
    mesh13Z.scale.set(0.85, 1.15, 0.8);
    mesh13Z.position.set(-2.85, 8.2, -0.25);

    // COLETA DERECHA
    var geometry14Z = new THREE.SphereGeometry(0.75, 24, 24);
    var material14Z = new THREE.MeshLambertMaterial({ color: 0x35271f });
    var mesh14Z = new THREE.Mesh(geometry14Z, material14Z);
    mesh14Z.scale.set(0.85, 1.15, 0.8);
    mesh14Z.position.set(2.85, 8.2, -0.25);

    // =========================
    // MOÑOS DEL CABELLO
    // =========================

    // MOÑO IZQUIERDO
    var geometry15Z = new THREE.SphereGeometry(0.3, 20, 20);
    var material15Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh15Z = new THREE.Mesh(geometry15Z, material15Z);
    mesh15Z.scale.set(1.5, 0.65, 0.55);
    mesh15Z.position.set(-2.8, 8.55, 0.45);
    mesh15Z.rotation.z = 0.3;

    // MOÑO DERECHO
    var geometry16ZZ = new THREE.SphereGeometry(0.3, 20, 20);
    var material16ZZ = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh16ZZ = new THREE.Mesh(geometry16ZZ, material16ZZ);
    mesh16ZZ.scale.set(1.5, 0.65, 0.55);
    mesh16ZZ.position.set(2.8, 8.55, 0.45);
    mesh16ZZ.rotation.z = -0.3;

    // CENTRO MOÑO IZQUIERDO
    var geometry17LZ = new THREE.SphereGeometry(0.17, 16, 16);
    var material17LZ = new THREE.MeshLambertMaterial({ color: 0xd99a00 });
    var mesh17LZ = new THREE.Mesh(geometry17LZ, material17LZ);
    mesh17LZ.position.set(-2.8, 8.55, 0.75);

    // CENTRO MOÑO DERECHO
    var geometry18LZ = new THREE.SphereGeometry(0.17, 16, 16);
    var material18LZ = new THREE.MeshLambertMaterial({ color: 0xd99a00 });
    var mesh18LZ = new THREE.Mesh(geometry18LZ, material18LZ);
    mesh18LZ.position.set(2.8, 8.55, 0.75);

    // =========================
    // OJOS
    // =========================

    // OJO IZQUIERDO
    var geometry16Z = new THREE.SphereGeometry(0.5, 32, 32);
    var material16Z = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var mesh16Z = new THREE.Mesh(geometry16Z, material16Z);
    mesh16Z.scale.set(0.85, 1.25, 0.4);
    mesh16Z.position.set(-0.95, 7.85, 1.48);

    // OJO DERECHO
    var geometry17Z = new THREE.SphereGeometry(0.5, 32, 32);
    var material17Z = new THREE.MeshLambertMaterial({ color: 0xfff9e9 });
    var mesh17Z = new THREE.Mesh(geometry17Z, material17Z);
    mesh17Z.scale.set(0.85, 1.25, 0.4);
    mesh17Z.position.set(0.95, 7.85, 1.48);

    // IRIS IZQUIERDO
    var geometry18Z = new THREE.SphereGeometry(0.32, 24, 24);
    var material18Z = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var mesh18Z = new THREE.Mesh(geometry18Z, material18Z);
    mesh18Z.scale.set(1, 1.15, 0.6);
    mesh18Z.position.set(-0.95, 7.82, 1.79);

    // IRIS DERECHO
    var geometry19Z = new THREE.SphereGeometry(0.32, 24, 24);
    var material19Z = new THREE.MeshLambertMaterial({ color: 0x67482d });
    var mesh19Z = new THREE.Mesh(geometry19Z, material19Z);
    mesh19Z.scale.set(1, 1.15, 0.6);
    mesh19Z.position.set(0.95, 7.82, 1.79);

    // PUPILA IZQUIERDA
    var geometry20Z = new THREE.SphereGeometry(0.19, 20, 20);
    var material20Z = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var mesh20Z = new THREE.Mesh(geometry20Z, material20Z);
    mesh20Z.position.set(-0.95, 7.82, 1.95);

    // PUPILA DERECHA
    var geometry21Z = new THREE.SphereGeometry(0.19, 20, 20);
    var material21Z = new THREE.MeshLambertMaterial({ color: 0x211a13 });
    var mesh21Z = new THREE.Mesh(geometry21Z, material21Z);
    mesh21Z.position.set(0.95, 7.82, 1.95);

    // BRILLO OJO IZQUIERDO
    var geometry22Z = new THREE.SphereGeometry(0.09, 16, 16);
    var material22Z = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var mesh22Z = new THREE.Mesh(geometry22Z, material22Z);
    mesh22Z.position.set(-1.03, 7.99, 2.06);

    // BRILLO OJO DERECHO
    var geometry23Z = new THREE.SphereGeometry(0.09, 16, 16);
    var material23Z = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var mesh23Z = new THREE.Mesh(geometry23Z, material23Z);
    mesh23Z.position.set(0.87, 7.99, 2.06);

    // NARIZ
    var geometry26Z = new THREE.SphereGeometry(0.28, 24, 24);
    var material26Z = new THREE.MeshLambertMaterial({ color: 0xe85b34 });
    var mesh26Z = new THREE.Mesh(geometry26Z, material26Z);
    mesh26Z.scale.set(1.2, 0.7, 0.8);
    mesh26Z.position.set(0, 7.45, 1.9);

    // MEJILLA IZQUIERDA
    var geometry27Z = new THREE.SphereGeometry(0.38, 24, 24);
    var material27Z = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var mesh27Z = new THREE.Mesh(geometry27Z, material27Z);
    mesh27Z.scale.set(1.1, 0.75, 0.3);
    mesh27Z.position.set(-1.75, 7.1, 1.43);

    // MEJILLA DERECHA
    var geometry28Z = new THREE.SphereGeometry(0.38, 24, 24);
    var material28Z = new THREE.MeshLambertMaterial({ color: 0xf58b66 });
    var mesh28Z = new THREE.Mesh(geometry28Z, material28Z);
    mesh28Z.scale.set(1.1, 0.75, 0.3);
    mesh28Z.position.set(1.75, 7.1, 1.43);

    // BOCA
    var geometry29Z = new THREE.TorusGeometry(0.38, 0.075, 8, 24, Math.PI);
    var material29Z = new THREE.MeshLambertMaterial({ color: 0x68442e });
    var mesh29Z = new THREE.Mesh(geometry29Z, material29Z);
    mesh29Z.position.set(0, 6.75, 1.68);
    mesh29Z.rotation.z = Math.PI;

    // =========================
    // CUELLO Y VESTIDO
    // =========================

    // CUELLO
    var geometry30Z = new THREE.CylinderGeometry(0.48, 0.48, 0.8, 24);
    var material30Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh30Z = new THREE.Mesh(geometry30Z, material30Z);
    mesh30Z.position.set(0, 5.4, 0);

    // VESTIDO PARTE SUPERIOR
    var geometry31Z = new THREE.SphereGeometry(1, 24, 24);
    var material31Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh31Z = new THREE.Mesh(geometry31Z, material31Z);
    mesh31Z.scale.set(1.15, 1.25, 0.65);
    mesh31Z.position.set(0, 4.65, 0);

    // CUELLO DEL VESTIDO
    var geometry32Z = new THREE.TorusGeometry(0.55, 0.12, 12, 32);
    var material32Z = new THREE.MeshLambertMaterial({ color: 0xffe08a });
    var mesh32Z = new THREE.Mesh(geometry32Z, material32Z);
    mesh32Z.position.set(0, 5.35, 0.2);

    // FALDA SENTADA
    var geometry33Z = new THREE.CylinderGeometry(1.3, 2.3, 1.8, 32);
    var material33Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh33Z = new THREE.Mesh(geometry33Z, material33Z);
    mesh33Z.position.set(0, 2.65, 0.25);

    // DETALLE INFERIOR FALDA
    var geometry34Z = new THREE.CylinderGeometry(2.3, 2.32, 0.18, 32);
    var material34Z = new THREE.MeshLambertMaterial({ color: 0xffe08a });
    var mesh34Z = new THREE.Mesh(geometry34Z, material34Z);
    mesh34Z.position.set(0, 1.75, 0.25);

    // CINTURA
    var geometry35Z = new THREE.TorusGeometry(0.88, 0.09, 12, 32);
    var material35Z = new THREE.MeshLambertMaterial({ color: 0xffe08a });
    var mesh35Z = new THREE.Mesh(geometry35Z, material35Z);
    mesh35Z.position.set(0, 3.95, 0);

    // MOÑO CENTRAL
    var geometry36Z = new THREE.SphereGeometry(0.22, 20, 20);
    var material36Z = new THREE.MeshLambertMaterial({ color: 0xd99a00 });
    var mesh36Z = new THREE.Mesh(geometry36Z, material36Z);
    mesh36Z.scale.set(1, 1, 0.5);
    mesh36Z.position.set(0, 4, 0.9);

    // LAZO IZQUIERDO
    var geometry37Z = new THREE.SphereGeometry(0.3, 20, 20);
    var material37Z = new THREE.MeshLambertMaterial({ color: 0xffe08a });
    var mesh37Z = new THREE.Mesh(geometry37Z, material37Z);
    mesh37Z.scale.set(1.4, 0.6, 0.5);
    mesh37Z.position.set(-0.35, 4, 0.9);
    mesh37Z.rotation.z = 0.3;

    // LAZO DERECHO
    var geometry38Z = new THREE.SphereGeometry(0.3, 20, 20);
    var material38Z = new THREE.MeshLambertMaterial({ color: 0xffe08a });
    var mesh38Z = new THREE.Mesh(geometry38Z, material38Z);
    mesh38Z.scale.set(1.4, 0.6, 0.5);
    mesh38Z.position.set(0.35, 4, 0.9);
    mesh38Z.rotation.z = -0.3;

    // =========================
    // MANGAS Y BRAZOS
    // =========================

    // MANGA IZQUIERDA
    var geometry39Z = new THREE.SphereGeometry(0.6, 24, 24);
    var material39Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh39Z = new THREE.Mesh(geometry39Z, material39Z);
    mesh39Z.scale.set(0.85, 0.85, 0.75);
    mesh39Z.position.set(-1.1, 5, 0);

    // MANGA DERECHA
    var geometry40Z = new THREE.SphereGeometry(0.6, 24, 24);
    var material40Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh40Z = new THREE.Mesh(geometry40Z, material40Z);
    mesh40Z.scale.set(0.85, 0.85, 0.75);
    mesh40Z.position.set(1.1, 5, 0);

    // BRAZO IZQUIERDO
    var geometry41Z = new THREE.SphereGeometry(1, 24, 24);
    var material41Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh41Z = new THREE.Mesh(geometry41Z, material41Z);
    mesh41Z.scale.set(0.38, 1.15, 0.4);
    mesh41Z.position.set(-1.4, 3.7, 0.7);
    mesh41Z.rotation.z = -0.2;
    mesh41Z.rotation.x = 0.55;

    // BRAZO DERECHO
    var geometry42Z = new THREE.SphereGeometry(1, 24, 24);
    var material42Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh42Z = new THREE.Mesh(geometry42Z, material42Z);
    mesh42Z.scale.set(0.38, 1.15, 0.4);
    mesh42Z.position.set(1.4, 3.7, 0.7);
    mesh42Z.rotation.z = 0.2;
    mesh42Z.rotation.x = 0.55;

    // MANO IZQUIERDA
    var geometry43Z = new THREE.SphereGeometry(0.5, 24, 24);
    var material43Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh43Z = new THREE.Mesh(geometry43Z, material43Z);
    mesh43Z.scale.set(0.95, 1.05, 0.85);
    mesh43Z.position.set(-0.85, 2.25, 1.15);

    // MANO DERECHA
    var geometry44Z = new THREE.SphereGeometry(0.5, 24, 24);
    var material44Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh44Z = new THREE.Mesh(geometry44Z, material44Z);
    mesh44Z.scale.set(0.95, 1.05, 0.85);
    mesh44Z.position.set(0.85, 2.25, 1.15);

    // =========================
    // PIERNAS SENTADAS
    // =========================

    // PIERNA IZQUIERDA
    var geometry45Z = new THREE.CylinderGeometry(0.42, 0.38, 2.1, 24);
    var material45Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh45Z = new THREE.Mesh(geometry45Z, material45Z);
    mesh45Z.position.set(-0.72, 2, 1.15);
    mesh45Z.rotation.x = Math.PI / 2;

    // PIERNA DERECHA
    var geometry46Z = new THREE.CylinderGeometry(0.42, 0.38, 2.1, 24);
    var material46Z = new THREE.MeshLambertMaterial({ color: 0xffbd72 });
    var mesh46Z = new THREE.Mesh(geometry46Z, material46Z);
    mesh46Z.position.set(0.72, 2, 1.15);
    mesh46Z.rotation.x = Math.PI / 2;

    // ZAPATO IZQUIERDO
    var geometry47Z = new RoundedBoxGeometry(1.15, 0.65, 1.5, 4, 0.2);
    var material47Z = new THREE.MeshLambertMaterial({ color: 0xd99a00 });
    var mesh47Z = new THREE.Mesh(geometry47Z, material47Z);
    mesh47Z.position.set(-0.8, 2, 2.45);

    // ZAPATO DERECHO
    var geometry48Z = new RoundedBoxGeometry(1.15, 0.65, 1.5, 4, 0.2);
    var material48Z = new THREE.MeshLambertMaterial({ color: 0xd99a00 });
    var mesh48Z = new THREE.Mesh(geometry48Z, material48Z);
    mesh48Z.position.set(0.8, 2, 2.45);

    // =========================
    // DETALLES DEL VESTIDO
    // =========================

    // BOTON IZQUIERDO
    var geometry49Z = new THREE.SphereGeometry(0.12, 16, 16);
    var material49Z = new THREE.MeshLambertMaterial({ color: 0xfff1b8 });
    var mesh49Z = new THREE.Mesh(geometry49Z, material49Z);
    mesh49Z.position.set(-0.45, 4.65, 0.62);

    // BOTON DERECHO
    var geometry50Z = new THREE.SphereGeometry(0.12, 16, 16);
    var material50Z = new THREE.MeshLambertMaterial({ color: 0xfff1b8 });
    var mesh50Z = new THREE.Mesh(geometry50Z, material50Z);
    mesh50Z.position.set(0.45, 4.65, 0.62);

    // FLOR DEL VESTIDO
    var geometry51Z = new THREE.SphereGeometry(0.18, 16, 16);
    var material51Z = new THREE.MeshLambertMaterial({ color: 0xfff1b8 });
    var mesh51Z = new THREE.Mesh(geometry51Z, material51Z);
    mesh51Z.position.set(0, 3.3, 1.25);

    // CENTRO DE LA FLOR
    var geometry52Z = new THREE.SphereGeometry(0.09, 16, 16);
    var material52Z = new THREE.MeshLambertMaterial({ color: 0xffd34e });
    var mesh52Z = new THREE.Mesh(geometry52Z, material52Z);
    mesh52Z.position.set(0, 3.3, 1.4);

    // =========================
    // GRUPO DEL PERSONAJE
    // =========================

    const personajedos1 = new THREE.Group();

    personajedos1.add(
        // CABEZA Y OREJAS
        mesh1Z, mesh2Z, mesh3Z,

        // CABELLO
        mesh4Z, mesh4CZ,
        meshZC44, meshZC45,
        mesh6Z, mesh6DZ,
        mesh7Z, mesh8Z,
        mesh9Z, mesh10Z,
        mesh13Z, mesh14Z,

        // MOÑOS
        mesh15Z, mesh16ZZ,
        mesh17LZ, mesh18LZ,

        // CARA
        mesh16Z, mesh17Z,
        mesh18Z, mesh19Z,
        mesh20Z, mesh21Z,
        mesh22Z, mesh23Z,
        mesh26Z, mesh27Z, mesh28Z,
        mesh29Z,

        // CUELLO Y VESTIDO
        mesh30Z, mesh31Z, mesh32Z,
        mesh33Z, mesh34Z,
        mesh35Z, mesh36Z,
        mesh37Z, mesh38Z,

        // BRAZOS Y MANOS
        mesh39Z, mesh40Z,
        mesh41Z, mesh42Z,
        mesh43Z, mesh44Z,

        // PIERNAS Y ZAPATOS
        mesh45Z, mesh46Z,
        mesh47Z, mesh48Z,

        // DETALLES
        mesh49Z, mesh50Z,
        mesh51Z, mesh52Z
    );

    // POSICION DEL PERSONAJE
    personajedos1.position.set(x, y, z);

    return personajedos1;
}
