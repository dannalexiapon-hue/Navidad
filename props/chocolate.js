
import * as THREE from "../js/three.module.js";

export default function tazaChocolate({ x, y, z }) {

    // GRUPO PRINCIPAL
    const tazaGroup = new THREE.Group();


    // MATERIALES

    var matTaza = new THREE.MeshLambertMaterial({
        color: 0x6E3B20,
        side: THREE.DoubleSide
    });

    var matBordeTaza = new THREE.MeshLambertMaterial({
        color: 0x542C16,
        side: THREE.DoubleSide
    });

    var matChocolate = new THREE.MeshLambertMaterial({
        color: 0x3D1C02
    });

    var matMalvavisco = new THREE.MeshLambertMaterial({
        color: 0xFFFFFF
    });

    var matTrozoChocolate = new THREE.MeshLambertMaterial({
        color: 0x221100
    });


    // 1. CUERPO DE LA TAZA

    var geometry1 = new THREE.CylinderGeometry(2.3, 1.8, 3.5, 32, 1, true);
    var cuerpoTaza = new THREE.Mesh(geometry1, matTaza);

    cuerpoTaza.position.set(0, 2.25, 0);
    tazaGroup.add(cuerpoTaza);


    // 2. FONDO DE LA TAZA

    var geometry2 = new THREE.CylinderGeometry(1.8, 1.8, 0.2, 32);
    var fondoTaza = new THREE.Mesh(geometry2, matTaza);

    fondoTaza.position.set(0, 0.6, 0);
    tazaGroup.add(fondoTaza);


    // 3. BORDE SUPERIOR

    var geometry3 = new THREE.TorusGeometry(2.3, 0.15, 16, 32);
    var bordeTaza = new THREE.Mesh(geometry3, matBordeTaza);

    bordeTaza.position.set(0, 3.95, 0);
    bordeTaza.rotation.x = Math.PI / 2;
    tazaGroup.add(bordeTaza);


    // 4. CHOCOLATE CALIENTE

    var geometry4 = new THREE.CylinderGeometry(2.25, 2.25, 0.1, 32);
    var chocolate = new THREE.Mesh(geometry4, matChocolate);

    chocolate.position.set(0, 3.65, 0);
    tazaGroup.add(chocolate);


    // 5. ASA DE LA TAZA

    var geometry5 = new THREE.TorusGeometry(1.1, 0.25, 16, 32, Math.PI * 1.25);
    var asaTaza = new THREE.Mesh(geometry5, matTaza);

    asaTaza.position.set(-2.2, 2.1, 0);
    asaTaza.rotation.z = Math.PI * 0.45;
    tazaGroup.add(asaTaza);


    // 6. MALVAVISCOS

    var geometry6 = new THREE.SphereGeometry(0.5, 16, 16);

    var m1 = new THREE.Mesh(geometry6, matMalvavisco);
    m1.position.set(0, 3.75, 0);
    m1.scale.set(1, 0.75, 1);
    tazaGroup.add(m1);

    var m2 = new THREE.Mesh(geometry6, matMalvavisco);
    m2.position.set(1.0, 3.7, 0.7);
    m2.scale.set(1, 0.7, 1);
    tazaGroup.add(m2);

    var m3 = new THREE.Mesh(geometry6, matMalvavisco);
    m3.position.set(-0.9, 3.7, 0.8);
    m3.scale.set(1, 0.7, 1);
    tazaGroup.add(m3);

    var m4 = new THREE.Mesh(geometry6, matMalvavisco);
    m4.position.set(0.7, 3.7, -1.0);
    m4.scale.set(1, 0.7, 1);
    tazaGroup.add(m4);

    var m5 = new THREE.Mesh(geometry6, matMalvavisco);
    m5.position.set(-0.8, 3.7, -0.7);
    m5.scale.set(1, 0.7, 1);
    tazaGroup.add(m5);

    var m6 = new THREE.Mesh(geometry6, matMalvavisco);
    m6.position.set(0, 3.75, 1.1);
    m6.scale.set(1, 0.7, 1);
    tazaGroup.add(m6);

    var m7 = new THREE.Mesh(geometry6, matMalvavisco);
    m7.position.set(0, 3.75, -1.1);
    m7.scale.set(1, 0.7, 1);
    tazaGroup.add(m7);


    // 7. TROCITOS DE CHOCOLATE

    var geometry7 = new THREE.BoxGeometry(0.2, 0.12, 0.2);

    var t1 = new THREE.Mesh(geometry7, matTrozoChocolate);
    t1.position.set(0.2, 4.0, 0.2);
    t1.rotation.set(0.5, 0.2, 0.1);
    tazaGroup.add(t1);

    var t2 = new THREE.Mesh(geometry7, matTrozoChocolate);
    t2.position.set(-0.3, 4.0, -0.2);
    t2.rotation.set(0.2, 0.8, 0.4);
    tazaGroup.add(t2);

    var t3 = new THREE.Mesh(geometry7, matTrozoChocolate);
    t3.position.set(0.4, 3.95, -0.5);
    t3.rotation.set(0.1, 0.5, 0.9);
    tazaGroup.add(t3);

    var t4 = new THREE.Mesh(geometry7, matTrozoChocolate);
    t4.position.set(-0.5, 3.95, 0.4);
    t4.rotation.set(0.7, 0.3, 0.2);
    tazaGroup.add(t4);

    var t5 = new THREE.Mesh(geometry7, matTrozoChocolate);
    t5.position.set(0, 4.05, 0);
    t5.rotation.set(0.4, 0.6, 0.3);
    tazaGroup.add(t5);


    // POSICIÓN DEL MODELO

    tazaGroup.position.set(x, y, z);
    tazaGroup.rotation.y = 0;
    tazaGroup.scale.set(1.5, 1.5, 1.5);

    return tazaGroup;

}
