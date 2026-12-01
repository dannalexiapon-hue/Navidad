import * as THREE from "../js/three.module.js";

export default function reyesMagos({ x, y, z }) {

    // GRUPO DE LOS REYES MAGOS
    const reyes = new THREE.Group();

    

    // FUNCION PARA CREAR LOS REYES MAGOS
    function crearRey(x, colorTunica, colorCapa, colorBarba, colorCorona) {

        // TUNICA
        var geometryTunica = new THREE.CylinderGeometry(.7, .7, 4, 32);
        var materialTunica = new THREE.MeshBasicMaterial({
            color: colorTunica
        });
        var tunica = new THREE.Mesh(geometryTunica, materialTunica);
        tunica.position.set(x, 6, -0.2);
        reyes.add(tunica);

        // SEGUNDA TUNICA
        var geometryTunica = new THREE.CylinderGeometry(0.8, 2, 7, 32);
        var materialTunica = new THREE.MeshBasicMaterial({
            color: colorTunica
        });
        var tunica = new THREE.Mesh(geometryTunica, materialTunica);
        tunica.position.set(x, 4, -0.5);
        reyes.add(tunica);

        // CAPA
        var geometryCapa = new THREE.CylinderGeometry(1.1, 2.3, 6.5, 20);
        var materialCapa = new THREE.MeshBasicMaterial({
            color: colorCapa
        });
        var capa = new THREE.Mesh(geometryCapa, materialCapa);
        capa.position.set(x, 4, -0.9);
        reyes.add(capa);


        // BRAZOS DEL REY BALTASAR
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(3.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(3.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(3.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(4, 5, 1.5);
        c5.rotation.z = Math.PI / 2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(4.2, 5, 1.5);
        c5.rotation.z = Math.PI / 2;


        // BRAZO IZQUIERDO
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(6.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(6.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(6.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xE52E24,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(6, 5, 1.5);
        c5.rotation.z = Math.PI / -2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(5.8, 5, 1.5);
        c5.rotation.z = Math.PI / -2;


        // BRAZOS DEL REY GASPAR
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(1.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(1.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(1.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(1, 5, 1.5);
        c5.rotation.z = Math.PI / -2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(0.8, 5, 1.5);
        c5.rotation.z = Math.PI / -2;


        // BRAZO IZQUIERDO
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-1.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-1.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-1.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x006B65,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-0.8, 5, 1.5);
        c5.rotation.z = Math.PI / 2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-0.68, 5, 1.5);
        c5.rotation.z = Math.PI / 2;


        // BRAZOS DEL REY MELCHOR
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-3.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-3.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-3.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-4, 5, 1.5);
        c5.rotation.z = Math.PI / -2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-4.2, 5, 1.5);
        c5.rotation.z = Math.PI / -2;


        // BRAZO IZQUIERDO
        var geometryc5 = new THREE.CylinderGeometry(.4, .5, 2, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-6.5, 6, 0.5);
        c5.rotation.x = Math.PI / -4;
        c5.rotation.y = Math.PI / -4;

        var geometryc51 = new THREE.SphereGeometry(.5, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-6.5, 6.8, -0.4);

        var geometryc51 = new THREE.SphereGeometry(.6, 32, 32);
        var materialc51 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c51 = new THREE.Mesh(geometryc51, materialc51);
        reyes.add(c51);
        c51.position.set(-6.5, 5, 1.5);

        var geometryc5 = new THREE.CylinderGeometry(.3, .8, 1, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0x009EAD,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-6, 5, 1.5);
        c5.rotation.z = Math.PI / 2;

        var geometryc5 = new THREE.CylinderGeometry(0, .9, 0.8, 30, 30);
        var materialc5 = new THREE.MeshBasicMaterial({
            color: 0xBA6400,
            side: THREE.DoubleSide
        });
        var c5 = new THREE.Mesh(geometryc5, materialc5);
        reyes.add(c5);
        c5.position.set(-5.8, 5, 1.5);
        c5.rotation.z = Math.PI / 2;


        // CABEZA
        var geometryCranio = new THREE.SphereGeometry(1.4, 32, 32);
        var materialCranio = new THREE.MeshBasicMaterial({
            color: 0xF2C6A0
        });
        var cranio = new THREE.Mesh(geometryCranio, materialCranio);
        cranio.scale.set(1, 1, 0.8);
        cranio.position.set(x, 9, 0);
        reyes.add(cranio);

        var geometryCranio = new THREE.SphereGeometry(1.4, 32, 32);
        var materialCranio = new THREE.MeshBasicMaterial({
            color: 0x9C6D54
        });
        var cranio = new THREE.Mesh(geometryCranio, materialCranio);
        cranio.scale.set(0.8, 0.8, 0.8);
        cranio.position.set(5, 9, 0);
        reyes.add(cranio);


        // BARBA
        var geometryBarba = new THREE.SphereGeometry(1.4, 32, 32, 0, Math.PI);
        var materialBarba = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var barba = new THREE.Mesh(geometryBarba, materialBarba);
        barba.scale.set(1.12, 1.2, 0.8);
        barba.position.set(x, 8, 0);
        reyes.add(barba);

        var geometryBarba = new THREE.SphereGeometry(1.4, 32, 32, 0, Math.PI);
        var materialBarba = new THREE.MeshBasicMaterial({
            color: colorBarba,
            side: THREE.DoubleSide
        });
        var barba = new THREE.Mesh(geometryBarba, materialBarba);
        barba.scale.set(1, 1.3, 0.8);
        barba.position.set(x, 9, 0);
        barba.rotation.y = Math.PI;
        reyes.add(barba);


        // MECHON IZQUIERDO
        var geometryBarba1 = new THREE.SphereGeometry(0.6, 32, 32);
        var materialBarba1 = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var barba1 = new THREE.Mesh(geometryBarba1, materialBarba1);
        barba1.scale.set(0.8, 1.9, 0.5);
        barba1.position.set(x - 0.9, 9.2, 0.5);
        barba1.rotation.z = -0.3;
        reyes.add(barba1);

        var geometryBarba1 = new THREE.SphereGeometry(0.6, 32, 32);
        var materialBarba1 = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var barba12 = new THREE.Mesh(geometryBarba1, materialBarba1);
        barba12.scale.set(0.8, 1.9, 0.5);
        barba12.position.set(x - 0.2, 9.2, 0.5);
        barba12.rotation.z = -0.3;
        reyes.add(barba12);


        // MECHON DERECHO
        var geometryBarba2 = new THREE.SphereGeometry(0.6, 32, 32);
        var materialBarba2 = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var barba2 = new THREE.Mesh(geometryBarba2, materialBarba2);
        barba2.scale.set(0.8, 1.9, 0.5);
        barba2.position.set(x + 0.9, 9.2, 0.5);
        barba2.rotation.z = 0.3;
        reyes.add(barba2);


        // BIGOTE IZQUIERDO
        var geometryBigote1 = new THREE.SphereGeometry(0.5, 32, 32);
        var materialBigote1 = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var bigote1 = new THREE.Mesh(geometryBigote1, materialBigote1);
        bigote1.scale.set(1.3, 0.5, 0.5);
        bigote1.position.set(x - 0.4, 8.8, 1);
        bigote1.rotation.z = 0.3;
        reyes.add(bigote1);


        // BIGOTE DERECHO
        var geometryBigote2 = new THREE.SphereGeometry(0.5, 32, 32);
        var materialBigote2 = new THREE.MeshBasicMaterial({
            color: colorBarba
        });
        var bigote2 = new THREE.Mesh(geometryBigote2, materialBigote2);
        bigote2.scale.set(1.3, 0.5, 0.5);
        bigote2.position.set(x + 0.4, 8.8, 1);
        bigote2.rotation.z = -0.3;
        reyes.add(bigote2);


        // OJOS
        var geometryOjos = new THREE.SphereGeometry(0.12, 16, 16);
        var materialOjos = new THREE.MeshBasicMaterial({
            color: 0x38251C
        });

        var ojo1 = new THREE.Mesh(geometryOjos, materialOjos);
        ojo1.position.set(x - 0.5, 9.3, 1.05);
        ojo1.scale.set(0.8, 1.3, 0.5);
        reyes.add(ojo1);

        var ojo2 = new THREE.Mesh(geometryOjos, materialOjos);
        ojo2.position.set(x + 0.5, 9.3, 1.05);
        ojo2.scale.set(0.8, 1.3, 0.5);
        reyes.add(ojo2);


        // NARIZ
        var geometryNariz = new THREE.SphereGeometry(0.18, 16, 16);
        var materialNariz = new THREE.MeshBasicMaterial({
            color: 0xEFAE9C
        });
        var nariz = new THREE.Mesh(geometryNariz, materialNariz);
        nariz.position.set(x, 9, 1.1);
        reyes.add(nariz);

        var geometryNariz = new THREE.SphereGeometry(0.18, 16, 16);
        var materialNariz = new THREE.MeshBasicMaterial({
            color: 0x774B36
        });
        var nariz = new THREE.Mesh(geometryNariz, materialNariz);
        nariz.position.set(5, 9, 1.1);
        reyes.add(nariz);


        // REGALO
        var geometryRegalo = new THREE.BoxGeometry(0.7, 1.8, 0.7);
        var materialRegalo = new THREE.MeshBasicMaterial({
            color: colorCorona
        });
        var regalo = new THREE.Mesh(geometryRegalo, materialRegalo);
        regalo.position.set(x, 5, 1.5);
        reyes.add(regalo);


        // LISTON DEL REGALO
        var geometryListon = new THREE.CylinderGeometry(0.08, 0.08, 1.2, 16);
        var materialListon = new THREE.MeshBasicMaterial({
            color: 0xE8A900
        });
        var liston = new THREE.Mesh(geometryListon, materialListon);
        liston.position.set(x, 5, 1.9);
        liston.rotation.z = Math.PI / 2;
        reyes.add(liston);

    }


    // CORONA - BASE
    var geometryCorona = new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
    var materialCorona = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var corona = new THREE.Mesh(geometryCorona, materialCorona);
    corona.position.set(0, 10.2, 0);
    reyes.add(corona);

    var geometryCorona1 = new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
    var materialCorona1 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var corona1 = new THREE.Mesh(geometryCorona1, materialCorona1);
    corona1.position.set(-5, 10.2, 0);
    reyes.add(corona1);


    // CORONA DE MELCHOR

    // PARTE ROJA
    var geometryC = new THREE.SphereGeometry(1.4, 32, 32);
    var materialC = new THREE.MeshBasicMaterial({
        color: 0xF40B0B
    });
    var c = new THREE.Mesh(geometryC, materialC);
    c.scale.set(1, 0.8, 0.8);
    c.position.set(-5, 11, 0);
    reyes.add(c);


    // PICO 1
    var geometryPico1 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico1 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico1 = new THREE.Mesh(geometryPico1, materialPico1);
    pico1.position.set(-6.5, 10.5, 0);
    pico1.rotation.z = Math.PI / 4;
    reyes.add(pico1);


    // PICO 2
    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-5, 11, 1);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);


    // PICO 3
    var geometryPico3 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico3 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico3 = new THREE.Mesh(geometryPico3, materialPico3);
    pico3.position.set(-3.5, 10.5, 0);
    pico3.rotation.z = -Math.PI / 4;
    reyes.add(pico3);


    // PICO 4
    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-5, 11, -1);
    reyes.add(pico2);


    // BOLITAS DE MELCHOR
    var geometryB = new THREE.SphereGeometry(0.3, 16, 16);
    var materialB = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(-7, 11, -0.4);
    reyes.add(b1);

    var b2 = new THREE.Mesh(geometryB, materialB);
    b2.position.set(-3, 11, 0);
    reyes.add(b2);

    var b3 = new THREE.Mesh(geometryB, materialB);
    b3.position.set(-5, 11.8, 1);
    reyes.add(b3);

    var b4 = new THREE.Mesh(geometryB, materialB);
    b4.position.set(-5, 11.8, -1);
    reyes.add(b4);


    // CORONA DE GASPAR

    // PICO 1
    var geometryPico1 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico1 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico1 = new THREE.Mesh(geometryPico1, materialPico1);
    pico1.position.set(-1.5, 10.5, 0);
    pico1.rotation.z = Math.PI / 4;
    reyes.add(pico1);


    // PICO 2
    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-0, 11, 1);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);

    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-0.9, 11, 0.5);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);

    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(0.9, 11, 0.5);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);

    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-0, 11, -1);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);

    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(-0.9, 11, -0.5);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);

    var geometryPico2 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico2 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico2 = new THREE.Mesh(geometryPico2, materialPico2);
    pico2.position.set(0.9, 11, -0.5);
    pico1.rotation.x = Math.PI / -4;
    reyes.add(pico2);


    // PICO 4
    var geometryPico1 = new THREE.ConeGeometry(0.6, 2, 4);
    var materialPico1 = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var pico1 = new THREE.Mesh(geometryPico1, materialPico1);
    pico1.position.set(1.5, 10.5, 0);
    pico1.rotation.z = Math.PI / -4;
    reyes.add(pico1);


    // BOLITAS DE GASPAR
    var geometryB = new THREE.SphereGeometry(0.3, 16, 16);
    var materialB = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(0, 11.8, 1);
    reyes.add(b1);

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(0, 11.8, -1);
    reyes.add(b1);

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(0.9, 11.8, -0.5);
    reyes.add(b1);

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(0.9, 11.8, 0.5);
    reyes.add(b1);

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(-0.9, 11.8, -0.5);
    reyes.add(b1);

    var b1 = new THREE.Mesh(geometryB, materialB);
    b1.position.set(-0.9, 11.8, 0.5);
    reyes.add(b1);

    var b3 = new THREE.Mesh(geometryB, materialB);
    b3.position.set(-2, 11, -0.5);
    reyes.add(b3);

    var b4 = new THREE.Mesh(geometryB, materialB);
    b4.position.set(2, 11, 0);
    reyes.add(b4);


    // SOMBRERO DE BALTASAR
    var geometrySombrero = new THREE.SphereGeometry(1.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
    var materialSombrero = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var sombrero = new THREE.Mesh(geometrySombrero, materialSombrero);
    sombrero.scale.set(1, 1, 0.6);
    sombrero.position.set(5, 10, -0.1);
    reyes.add(sombrero);


    // MOÑO BLANCO IZQUIERDO
    var geometryMoño1 = new THREE.SphereGeometry(0.8, 32, 32);
    var materialMoño = new THREE.MeshBasicMaterial({
        color: 0xF5E9E7
    });
    var moño1 = new THREE.Mesh(geometryMoño1, materialMoño);
    moño1.scale.set(1, 0.5, 0.3);
    moño1.position.set(5.9, 10, 0.7);
    reyes.add(moño1);


    // MOÑO BLANCO DERECHO
    var geometryMoño2 = new THREE.SphereGeometry(0.8, 32, 32);
    var moño2 = new THREE.Mesh(geometryMoño2, materialMoño);
    moño2.scale.set(1, 0.5, 0.3);
    moño2.position.set(4.1, 10, 0.7);
    reyes.add(moño2);


    // CIRCULO ROJO DEL CENTRO
    var geometryCentro = new THREE.SphereGeometry(0.4, 32, 32);
    var materialCentro = new THREE.MeshBasicMaterial({
        color: 0xF40B0B
    });
    var centro = new THREE.Mesh(geometryCentro, materialCentro);
    centro.scale.set(0.7, 1.2, 0.3);
    centro.position.set(5, 10, 1);
    reyes.add(centro);


    // CENTRO AMARILLO
    var geometryAmarillo = new THREE.SphereGeometry(0.27, 32, 32);
    var materialAmarillo = new THREE.MeshBasicMaterial({
        color: 0xF2AB00
    });
    var amarillo = new THREE.Mesh(geometryAmarillo, materialAmarillo);
    amarillo.scale.set(0.7, 1.1, 0.3);
    amarillo.position.set(5, 10, 1.2);
    reyes.add(amarillo);


    // CREAR LOS TRES REYES MAGOS
    crearRey(-5, 0x81C8D5, 0x009EAD, 0xFFFFFF, 0xF2AB00);

    crearRey(0, 0x00AAA4, 0x006B65, 0xC75B20, 0xF2AB00);

    crearRey(5, 0xB5D9DF, 0xE52E24, 0x513522, 0xF2AB00);


    // POSICION DEL GRUPO
    reyes.position.set(x, y, z);

    return reyes;
}