
import * as THREE from "../js/three.module.js";

export default function naci({ x, y, z }) {


  var luz = new THREE.DirectionalLight(0xffffff, 2);
luz.position.set(5, 15, 10);
//scene.add(luz);

var luz2 = new THREE.AmbientLight(0xffffff, 1);
//scene.add(luz2);

    // GRUPO DEL NACIMIENTO
    const nacimiento = new THREE.Group();


    // 🟫 PISO

    var geometry1 = new THREE.BoxGeometry(18, 0.5, 12);
    var material1 = new THREE.MeshLambertMaterial({ color: 0x79502b });
    var piso = new THREE.Mesh(geometry1, material1);
    piso.position.set(0, -1, 0);


    // 🏠 PARED TRASERA

    var geometry2 = new THREE.BoxGeometry(12, 8, 0.5);
    var material2 = new THREE.MeshLambertMaterial({ color: 0x8b5a2b });
    var pared = new THREE.Mesh(geometry2, material2);
    pared.position.set(0, 3, -4);


    // POSTES DEL ESTABLO

    var geometry3 = new THREE.CylinderGeometry(0.25, 0.25, 8, 12);
    var material3 = new THREE.MeshLambertMaterial({ color: 0x4d2b16 });

    var poste1 = new THREE.Mesh(geometry3, material3);
    poste1.position.set(-5.5, 3, 1);

    var poste2 = new THREE.Mesh(geometry3, material3);
    poste2.position.set(5.5, 3, 1);


    // TECHO IZQUIERDO

    var geometry4 = new THREE.BoxGeometry(7, 0.5, 8);
    var material4 = new THREE.MeshLambertMaterial({ color: 0x653719 });

    var techo1 = new THREE.Mesh(geometry4, material4);
    techo1.position.set(-2.7, 7, -1);
    techo1.rotation.z = -0.45;


    // TECHO DERECHO

    var techo2 = new THREE.Mesh(geometry4, material4);
    techo2.position.set(2.7, 7, -1);
    techo2.rotation.z = 0.45;


    // ⭐ ESTRELLA

    var geometry5 = new THREE.SphereGeometry(0.8, 5, 5);
    var material5 = new THREE.MeshBasicMaterial({ color: 0xffd700 });
    var estrella = new THREE.Mesh(geometry5, material5);
    estrella.position.set(0, 9, -2);


    // 👩 MARÍA

    // CUERPO
    var geometry6 = new THREE.ConeGeometry(1.5, 3.5, 32);
    var material6 = new THREE.MeshLambertMaterial({ color: 0x2457a6 });
    var mariaCuerpo = new THREE.Mesh(geometry6, material6);
    mariaCuerpo.position.set(-2.5, 1, 1);

    // CABEZA
    var geometry7 = new THREE.SphereGeometry(0.8, 32, 32);
    var material7 = new THREE.MeshLambertMaterial({ color: 0xffc18b });
    var mariaCabeza = new THREE.Mesh(geometry7, material7);
    mariaCabeza.position.set(-2.5, 3.2, 1);

    // VELO
    var geometry8 = new THREE.SphereGeometry(0.9, 32, 32);
    var material8 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var mariaVelo = new THREE.Mesh(geometry8, material8);
    mariaVelo.scale.set(1.1, 1.2, 0.8);
    mariaVelo.position.set(-2.5, 3.7, 0.7);


    // 👨 JOSÉ

    // CUERPO
    var geometry9 = new THREE.ConeGeometry(1.5, 3.5, 32);
    var material9 = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
    var joseCuerpo = new THREE.Mesh(geometry9, material9);
    joseCuerpo.position.set(2.5, 1, 1);

    // CABEZA
    var joseCabeza = new THREE.Mesh(geometry7, material7);
    joseCabeza.position.set(2.5, 3.2, 1);

    // CABELLO
    var geometry10 = new THREE.SphereGeometry(0.85, 24, 24);
    var material10 = new THREE.MeshLambertMaterial({ color: 0x382016 });
    var joseCabello = new THREE.Mesh(geometry10, material10);
    joseCabello.scale.set(1, 0.6, 1);
    joseCabello.position.set(2.5, 3.8, 1);

    // BASTÓN
    var geometry11 = new THREE.CylinderGeometry(0.08, 0.08, 5, 12);
    var material11 = new THREE.MeshLambertMaterial({ color: 0x49250e });
    var baston = new THREE.Mesh(geometry11, material11);
    baston.position.set(4.2, 1.5, 1);


    // 👶 NIÑO JESÚS

    // MANTA
    var geometry12 = new THREE.SphereGeometry(0.8, 32, 32);
    var material12 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var manta = new THREE.Mesh(geometry12, material12);
    manta.scale.set(1.5, 0.5, 0.8);
    manta.position.set(0, 0.1, 2);

    // CABEZA
    var geometry13 = new THREE.SphereGeometry(0.55, 32, 32);
    var material13 = new THREE.MeshLambertMaterial({ color: 0xffc18b });
    var bebeCabeza = new THREE.Mesh(geometry13, material13);
    bebeCabeza.position.set(0, 0.8, 2);

    // AUREOLA
    var geometry14 = new THREE.TorusGeometry(0.7, 0.08, 12, 40);
    var material14 = new THREE.MeshLambertMaterial({ color: 0xffd700 });
    var aureola = new THREE.Mesh(geometry14, material14);
    aureola.position.set(0, 1.5, 2);


    // 🪵 PESEBRE

    var geometry15 = new THREE.BoxGeometry(2.5, 0.3, 1.5);
    var material15 = new THREE.MeshLambertMaterial({ color: 0x9b632e });
    var pesebre = new THREE.Mesh(geometry15, material15);
    pesebre.position.set(0, -0.3, 2);

    // PATAS
    var geometry16 = new THREE.CylinderGeometry(0.1, 0.1, 1, 12);

    var pata1 = new THREE.Mesh(geometry16, material15);
    pata1.position.set(-0.9, -0.65, 2.5);

    var pata2 = new THREE.Mesh(geometry16, material15);
    pata2.position.set(0.9, -0.65, 2.5);


    // 🐑 OVEJA IZQUIERDA

    var geometry17 = new THREE.SphereGeometry(0.7, 24, 24);
    var material17 = new THREE.MeshLambertMaterial({ color: 0xffffff });

    var oveja1 = new THREE.Mesh(geometry17, material17);
    oveja1.scale.set(1.3, 0.9, 0.9);
    oveja1.position.set(-4.5, 0, 3);

    var cabezaOveja = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 24, 24),
        new THREE.MeshLambertMaterial({ color: 0x333333 })
    );
    cabezaOveja.position.set(-4.5, 0.3, 3.8);


    // 🐑 OVEJA DERECHA

    var oveja2 = new THREE.Mesh(geometry17, material17);
    oveja2.scale.set(1.3, 0.9, 0.9);
    oveja2.position.set(4.5, 0, 3);

    var cabezaOveja2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 24, 24),
        new THREE.MeshLambertMaterial({ color: 0x333333 })
    );
    cabezaOveja2.position.set(4.5, 0.3, 3.8);


    // 🐂 BUEY

    var geometry18 = new THREE.SphereGeometry(1, 32, 32);
    var material18 = new THREE.MeshLambertMaterial({ color: 0x70452b });

    var buey = new THREE.Mesh(geometry18, material18);
    buey.scale.set(1.5, 1, 1);
    buey.position.set(-5, 0.5, -2);

    // CABEZA DEL BUEY
    var cabezaBuey = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 24, 24),
        material18
    );
    cabezaBuey.position.set(-5, 1, -1);


    // CUERNOS

    var geometry19 = new THREE.ConeGeometry(0.2, 0.8, 12);
    var material19 = new THREE.MeshLambertMaterial({ color: 0xf5e5c0 });

    var cuerno1 = new THREE.Mesh(geometry19, material19);
    cuerno1.position.set(-5.5, 1.7, -1);

    var cuerno2 = new THREE.Mesh(geometry19, material19);
    cuerno2.position.set(-4.5, 1.7, -1);


    // 🌾 PAJA

    var geometry20 = new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8);
    var material20 = new THREE.MeshLambertMaterial({ color: 0xe6bd43 });

    for (var i = 0; i < 12; i++) {

        var paja = new THREE.Mesh(geometry20, material20);

        paja.position.set(
            Math.random() * 2 - 1,
            0.1,
            Math.random() * 1.5 + 1.5
        );

        paja.rotation.z = Math.random() * 2;

        nacimiento.add(paja);
    }


    // AGREGAR TODAS LAS PIEZAS AL GRUPO

    nacimiento.add(
        piso,
        pared,
        poste1,
        poste2,
        techo1,
        techo2,
        estrella,
        mariaCuerpo,
        mariaCabeza,
        mariaVelo,
        joseCuerpo,
        joseCabeza,
        joseCabello,
        baston,
        manta,
        bebeCabeza,
        aureola,
        pesebre,
        pata1,
        pata2,
        oveja1,
        cabezaOveja,
        oveja2,
        cabezaOveja2,
        buey,
        cabezaBuey,
        cuerno1,
        cuerno2
    );


    // POSICIÓN DEL NACIMIENTO

    nacimiento.position.set(x, y, z);

    return nacimiento;

}
