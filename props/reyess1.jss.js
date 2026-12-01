import * as THREE from "../js/three.module.js";

export default function reyes({ x: m1, y: m2, z: m3 }) {

    // FUNCIÓN PARA CREAR LOS REYES MAGOS
    function crearRey(m4, m5, m6, m7, m8) {

        const m9 = new THREE.Group();

        // MATERIALES
        var m10 = new THREE.MeshBasicMaterial({
            color: m5,
            side: THREE.DoubleSide
        });

        var m11 = new THREE.MeshBasicMaterial({
            color: m6,
            side: THREE.DoubleSide
        });

        var m12 = new THREE.MeshBasicMaterial({
            color: m7,
            side: THREE.DoubleSide
        });

        var m13 = new THREE.MeshBasicMaterial({
            color: 0xF2C6A0
        });

        var m14 = new THREE.MeshBasicMaterial({
            color: 0x38251C
        });

        var m15 = new THREE.MeshBasicMaterial({
            color: 0xF2AB00
        });

        var m16 = new THREE.MeshBasicMaterial({
            color: 0xF40B0B
        });


        // TÚNICA
        var m17 = new THREE.CylinderGeometry(0.8, 2, 7, 32);
        var m18 = new THREE.Mesh(m17, m10);
        m18.position.set(0, 4, -0.5);


        // TÚNICA SUPERIOR
        var m19 = new THREE.CylinderGeometry(0.7, 0.7, 4, 32);
        var m20 = new THREE.Mesh(m19, m10);
        m20.position.set(0, 6, -0.2);


        // CAPA
        var m21 = new THREE.CylinderGeometry(1.1, 2.3, 6.5, 20);
        var m22 = new THREE.Mesh(m21, m11);
        m22.position.set(0, 4, -0.9);


        // CABEZA
        var m23 = new THREE.SphereGeometry(1.4, 32, 32);
        var m24 = new THREE.Mesh(m23, m13);
        m24.scale.set(1, 1, 0.8);
        m24.position.set(0, 9, 0);


        // BARBA
        var m25 = new THREE.SphereGeometry(
            1.4, 32, 32, 0, Math.PI
        );

        var m26 = new THREE.Mesh(m25, m12);
        m26.scale.set(1.12, 1.2, 0.8);
        m26.position.set(0, 8, 0);

        var m27 = new THREE.Mesh(m25, m12);
        m27.scale.set(1, 1.3, 0.8);
        m27.position.set(0, 9, 0);
        m27.rotation.y = Math.PI;


        // MECHÓN IZQUIERDO
        var m28 = new THREE.SphereGeometry(0.6, 32, 32);

        var m29 = new THREE.Mesh(m28, m12);
        m29.scale.set(0.8, 1.9, 0.5);
        m29.position.set(-0.9, 9.2, 0.5);
        m29.rotation.z = -0.3;


        // MECHÓN CENTRAL
        var m30 = new THREE.Mesh(m28, m12);
        m30.scale.set(0.8, 1.9, 0.5);
        m30.position.set(-0.2, 9.2, 0.5);
        m30.rotation.z = -0.3;


        // MECHÓN DERECHO
        var m31 = new THREE.Mesh(m28, m12);
        m31.scale.set(0.8, 1.9, 0.5);
        m31.position.set(0.9, 9.2, 0.5);
        m31.rotation.z = 0.3;


        // BIGOTE IZQUIERDO
        var m32 = new THREE.SphereGeometry(0.5, 32, 32);

        var m33 = new THREE.Mesh(m32, m12);
        m33.scale.set(1.3, 0.5, 0.5);
        m33.position.set(-0.4, 8.8, 1);
        m33.rotation.z = 0.3;


        // BIGOTE DERECHO
        var m34 = new THREE.Mesh(m32, m12);
        m34.scale.set(1.3, 0.5, 0.5);
        m34.position.set(0.4, 8.8, 1);
        m34.rotation.z = -0.3;


        // OJOS
        var m35 = new THREE.SphereGeometry(0.12, 16, 16);

        var m36 = new THREE.Mesh(m35, m14);
        m36.position.set(-0.5, 9.3, 1.05);
        m36.scale.set(0.8, 1.3, 0.5);

        var m37 = new THREE.Mesh(m35, m14);
        m37.position.set(0.5, 9.3, 1.05);
        m37.scale.set(0.8, 1.3, 0.5);


        // NARIZ
        var m38 = new THREE.SphereGeometry(0.18, 16, 16);
        var m39 = new THREE.Mesh(m38, m13);
        m39.position.set(0, 9, 1.1);


        // BRAZOS
        var m40 = new THREE.CylinderGeometry(0.4, 0.5, 2, 30, 30);

        var m41 = new THREE.Mesh(m40, m10);
        m41.position.set(-1.5, 6, 0.5);
        m41.rotation.x = Math.PI / -4;
        m41.rotation.y = Math.PI / -4;

        var m42 = new THREE.Mesh(m40, m10);
        m42.position.set(1.5, 6, 0.5);
        m42.rotation.x = Math.PI / -4;
        m42.rotation.y = Math.PI / 4;


        // MANOS
        var m43 = new THREE.SphereGeometry(0.5, 32, 32);

        var m44 = new THREE.Mesh(m43, m13);
        m44.position.set(-1.5, 6.8, -0.4);

        var m45 = new THREE.Mesh(m43, m13);
        m45.position.set(1.5, 6.8, -0.4);


        // REGALO
        var m46 = new THREE.BoxGeometry(0.7, 1.8, 0.7);
        var m47 = new THREE.MeshBasicMaterial({
            color: m8
        });

        var m48 = new THREE.Mesh(m46, m47);
        m48.position.set(1.5, 5, 1.5);


        // LISTÓN DEL REGALO
        var m49 = new THREE.CylinderGeometry(0.08, 0.08, 1.2, 16);
        var m50 = new THREE.Mesh(m49, m15);
        m50.position.set(1.5, 5, 1.9);
        m50.rotation.z = Math.PI / 2;


        // CORONA O SOMBRERO
        if (m4 !== 5) {

            // BASE DE LA CORONA
            var m51 = new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
            var m52 = new THREE.Mesh(m51, m15);
            m52.position.set(0, 10.2, 0);

            m9.add(m52);


            // PUNTAS DE LA CORONA
            var m53 = new THREE.ConeGeometry(0.6, 2, 4);

            var m54 = new THREE.Mesh(m53, m15);
            m54.position.set(-1.5, 10.5, 0);
            m54.rotation.z = Math.PI / 4;

            var m55 = new THREE.Mesh(m53, m15);
            m55.position.set(0, 11, 1);
            m55.rotation.x = Math.PI / -4;

            var m56 = new THREE.Mesh(m53, m15);
            m56.position.set(1.5, 10.5, 0);
            m56.rotation.z = -Math.PI / 4;

            var m57 = new THREE.Mesh(m53, m15);
            m57.position.set(0, 11, -1);

            var m58 = new THREE.Mesh(m53, m15);
            m58.position.set(-0.9, 11, 0.5);

            var m59 = new THREE.Mesh(m53, m15);
            m59.position.set(0.9, 11, 0.5);

            var m60 = new THREE.Mesh(m53, m15);
            m60.position.set(-0.9, 11, -0.5);

            var m61 = new THREE.Mesh(m53, m15);
            m61.position.set(0.9, 11, -0.5);


            // BOLITAS DE LA CORONA
            var m62 = new THREE.SphereGeometry(0.3, 16, 16);

            var m63 = new THREE.Mesh(m62, m15);
            m63.position.set(-1.5, 11, 0);

            var m64 = new THREE.Mesh(m62, m15);
            m64.position.set(1.5, 11, 0);

            var m65 = new THREE.Mesh(m62, m15);
            m65.position.set(0, 11.8, 1);

            var m66 = new THREE.Mesh(m62, m15);
            m66.position.set(0, 11.8, -1);

            m9.add(
                m54, m55, m56, m57,
                m58, m59, m60, m61,
                m63, m64, m65, m66
            );

        } else {

            // SOMBRERO DE BALTASAR
            var m67 = new THREE.SphereGeometry(
                1.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2
            );

            var m68 = new THREE.Mesh(m67, m15);
            m68.scale.set(1, 1, 0.6);
            m68.position.set(0, 10, -0.1);


            // MOÑO BLANCO IZQUIERDO
            var m69 = new THREE.MeshBasicMaterial({
                color: 0xF5E9E7
            });

            var m70 = new THREE.SphereGeometry(0.8, 32, 32);

            var m71 = new THREE.Mesh(m70, m69);
            m71.scale.set(1, 0.5, 0.3);
            m71.position.set(0.9, 10, 0.7);


            // MOÑO BLANCO DERECHO
            var m72 = new THREE.Mesh(m70, m69);
            m72.scale.set(1, 0.5, 0.3);
            m72.position.set(-0.9, 10, 0.7);


            // CENTRO ROJO DEL SOMBRERO
            var m73 = new THREE.SphereGeometry(0.4, 32, 32);
            var m74 = new THREE.Mesh(m73, m16);
            m74.scale.set(0.7, 1.2, 0.3);
            m74.position.set(0, 10, 1);


            // CENTRO DORADO
            var m75 = new THREE.SphereGeometry(0.27, 32, 32);
            var m76 = new THREE.Mesh(m75, m15);
            m76.scale.set(0.7, 1.1, 0.3);
            m76.position.set(0, 10, 1.2);


            m9.add(
                m68,
                m71,
                m72,
                m74,
                m76
            );
        }


        // AGREGAR TODAS LAS PARTES DEL REY
        m9.add(
            m18,
            m20,
            m22,
            m24,
            m26,
            m27,
            m29,
            m30,
            m31,
            m33,
            m34,
            m36,
            m37,
            m39,
            m41,
            m42,
            m44,
            m45,
            m48,
            m50
        );


        // POSICIÓN DEL REY
        m9.position.set(m4, 0, 0);

        return m9;
    }


    // GRUPO PRINCIPAL DE LOS TRES REYES
    const m77 = new THREE.Group();


    // REY MELCHOR
    var m78 = crearRey(
        -5,
        0x81C8D5,
        0x009EAD,
        0xFFFFFF,
        0xF2AB00
    );


    // REY GASPAR
    var m79 = crearRey(
        0,
        0x00AAA4,
        0x006B65,
        0xC75B20,
        0xF2AB00
    );


    // REY BALTASAR
    var m80 = crearRey(
        5,
        0xB5D9DF,
        0xE52E24,
        0x513522,
        0xF2AB00
    );


    // AGREGAR LOS TRES REYES
    m77.add(
        m78,
        m79,
        m80
    );


    // POSICIÓN DEL GRUPO
    m77.position.set(m1, m2, m3);

    return m77;

}