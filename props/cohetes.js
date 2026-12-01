import * as THREE from "../js/three.module.js";

export default function coheteNavidad({ x = 0, y = 0, z = 0 } = {}) {

    const cohete = new THREE.Group();

    // MATERIALES
    const amarillo = new THREE.MeshBasicMaterial({ color: 0xFFC928 });
    const azul = new THREE.MeshBasicMaterial({ color: 0x269DB5 });
    const rojo = new THREE.MeshBasicMaterial({ color: 0xE85B4D });
    const gris = new THREE.MeshBasicMaterial({ color: 0xAEB5B8 });
    const dorado = new THREE.MeshBasicMaterial({
        color: 0xF5BD28
    });

    // CUERPO DEL COHETE
    const cuerpoGeo = new THREE.CylinderGeometry(0.35, 0.35, 3.8, 32);
    const cuerpo = new THREE.Mesh(cuerpoGeo, amarillo);
    cuerpo.position.y = 0.2;
    cohete.add(cuerpo);

    // FRANJAS AZULES Y AMARILLAS
    for (let i = 0; i < 4; i++) {

        const franjaGeo = new THREE.CylinderGeometry(
            0.355, 0.355, 0.55, 32
        );

        const franja = new THREE.Mesh(franjaGeo, azul);
        franja.position.y = -1.15 + (i * 0.95);

        cohete.add(franja);
    }

    // PUNTA ROJA
    const puntaGeo = new THREE.ConeGeometry(0.48, 1.25, 32);
    const punta = new THREE.Mesh(puntaGeo, rojo);

    punta.position.y = 2.7;
    punta.rotation.z = -0.15;

    cohete.add(punta);

    // VARITA GRIS
    const varitaGeo = new THREE.CylinderGeometry(
        0.07, 0.07, 2.5, 16
    );

    const varita = new THREE.Mesh(varitaGeo, gris);
    varita.position.y = -2.9;

    cohete.add(varita);

    // CHISPAS DORADAS
    const chispas = new THREE.Group();

    for (let i = 0; i < 38; i++) {

        const angulo = (i / 38) * Math.PI * 2;

        const longitud = 2.2 + Math.random() * 1.8;

        const chispaGeo = new THREE.CylinderGeometry(
            0.025,
            0.045,
            longitud,
            8
        );

        const chispa = new THREE.Mesh(chispaGeo, dorado);

        chispa.position.set(
            Math.cos(angulo) * (longitud / 2),
            3.5 + Math.sin(angulo) * (longitud / 2),
            0
        );

        chispa.rotation.z = -angulo + Math.PI / 2;

        chispas.add(chispa);
    }

    // ESTRELLITAS ALREDEDOR
    const crearEstrella = (radio, color) => {

        const forma = new THREE.Shape();

        for (let i = 0; i < 10; i++) {

            const angulo = (i * Math.PI) / 5;
            const r = i % 2 === 0 ? radio : radio * 0.45;

            const px = Math.cos(angulo) * r;
            const py = Math.sin(angulo) * r;

            if (i === 0) {
                forma.moveTo(px, py);
            } else {
                forma.lineTo(px, py);
            }
        }

        forma.closePath();

        const geo = new THREE.ShapeGeometry(forma);
        const mat = new THREE.MeshBasicMaterial({
            color: color,
            side: THREE.DoubleSide
        });

        return new THREE.Mesh(geo, mat);
    };

  // ESTRELLITAS PEQUEÑAS ALREDEDOR
for (let i = 0; i < 55; i++) {

    const estrella = crearEstrella(
        0.07 + Math.random() * 0.08,
        0xF5BD28
    );

    const angulo = Math.random() * Math.PI * 2;
    const distancia = 2.3 + Math.random() * 3.5;

    estrella.position.set(
        Math.cos(angulo) * distancia,
        3.5 + Math.sin(angulo) * distancia,
        0.15
    );

    chispas.add(estrella);
}
    // PEQUEÑOS DESTELLOS
    for (let i = 0; i < 20; i++) {

        const destelloGeo = new THREE.SphereGeometry(
            0.07 + Math.random() * 0.06, 12, 12
        );

        const destello = new THREE.Mesh(destelloGeo, dorado);

        const angulo = Math.random() * Math.PI * 2;
        const distancia = 2 + Math.random() * 3.5;

        destello.position.set(
            Math.cos(angulo) * distancia,
            3.5 + Math.sin(angulo) * distancia,
            0.2
        );

        chispas.add(destello);
    }

    cohete.add(chispas);

    // INCLINACIÓN DEL COHETE
    cohete.rotation.z = -Math.PI / 4;

    // POSICIÓN GENERAL
    cohete.position.set(x, y, z);

    return cohete;
}