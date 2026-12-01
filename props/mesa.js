
import * as THREE from "../js/three.module.js";

export default function comedor({ x, y, z }) {

    // MATERIALES
    var matMantel = new THREE.MeshLambertMaterial({
        color: 0xF5F5F5,
        side: THREE.DoubleSide
    });

    var matMadera = new THREE.MeshLambertMaterial({
        color: 0x543626
    });

    var matAsiento = new THREE.MeshLambertMaterial({
        color: 0x3D2314
    });


    // GRUPO PRINCIPAL
    const comedorGroup = new THREE.Group();


    // 1. MESA PRINCIPAL

    // TABLERO DE LA MESA
    var geoTablaMesa = new THREE.BoxGeometry(22, 0.4, 6);
    var tablaMesa = new THREE.Mesh(geoTablaMesa, matMantel);
    tablaMesa.position.set(0, 4, 0);

var geometry1 = new THREE.BoxGeometry(500, 0.4, 6);
var texture11 = new THREE.TextureLoader().load("./assets/mantel.jpeg");
var material11 = new THREE.MeshLambertMaterial({
    map: texture11
});
var mesita1 = new THREE.Mesh(geometry1, material11);
mesita1.position.set(0, 2000, 0);
mesita1.receiveShadow = true;
//scene.add(mesita1);



    // MANTEL COLGANTE
    var geoMantelFalda = new THREE.BoxGeometry(22.1, 2.5, 6.1);
    var mantelFalda = new THREE.Mesh(geoMantelFalda, matMantel);
    mantelFalda.position.set(0, 2.75, 0);


    // PATAS DE LA MESA
    var geoPataMesa = new THREE.CylinderGeometry(0.2, 0.2, 4, 16);

    // PATA 1
    var pataM1 = new THREE.Mesh(geoPataMesa, matMadera);
    pataM1.position.set(-10.5, 2, -2.5);

    // PATA 2
    var pataM2 = new THREE.Mesh(geoPataMesa, matMadera);
    pataM2.position.set(10.5, 2, -2.5);

    // PATA 3
    var pataM3 = new THREE.Mesh(geoPataMesa, matMadera);
    pataM3.position.set(-10.5, 2, 2.5);

    // PATA 4
    var pataM4 = new THREE.Mesh(geoPataMesa, matMadera);
    pataM4.position.set(10.5, 2, 2.5);


    // 2. SILLAS

    // FUNCIÓN PARA CREAR CADA SILLA
    function crearSilla(x, z, rotY) {

        const sillaGroup = new THREE.Group();


        // ASIENTO
        var geoAsiento = new THREE.BoxGeometry(1.6, 0.15, 1.6);
        var asiento = new THREE.Mesh(geoAsiento, matAsiento);
        asiento.position.set(0, 2, 0);


        // PATAS DE LA SILLA
        var geoPataSilla = new THREE.BoxGeometry(0.12, 2, 0.12);

        // PATA 1
        var p1 = new THREE.Mesh(geoPataSilla, matMadera);
        p1.position.set(-0.7, 1, -0.7);

        // PATA 2
        var p2 = new THREE.Mesh(geoPataSilla, matMadera);
        p2.position.set(0.7, 1, -0.7);

        // PATA 3
        var p3 = new THREE.Mesh(geoPataSilla, matMadera);
        p3.position.set(-0.7, 1, 0.7);

        // PATA 4
        var p4 = new THREE.Mesh(geoPataSilla, matMadera);
        p4.position.set(0.7, 1, 0.7);


        // RESPALDO DE LA SILLA
        var geoRespaldoPostes = new THREE.BoxGeometry(0.12, 2.2, 0.12);

        // POSTE 1
        var rp1 = new THREE.Mesh(geoRespaldoPostes, matMadera);
        rp1.position.set(-0.7, 3.1, -0.7);

        // POSTE 2
        var rp2 = new THREE.Mesh(geoRespaldoPostes, matMadera);
        rp2.position.set(0.7, 3.1, -0.7);


        // TABLA DEL RESPALDO
        var geoTablaRespaldo = new THREE.BoxGeometry(1.5, 0.8, 0.1);
        var tablaRespaldo = new THREE.Mesh(geoTablaRespaldo, matMadera);
        tablaRespaldo.position.set(0, 3.7, -0.7);


        // AGREGAR PIEZAS A LA SILLA
        sillaGroup.add(
            asiento,
            p1,
            p2,
            p3,
            p4,
            rp1,
            rp2,
            tablaRespaldo
        );


        // POSICIÓN Y ROTACIÓN DE LA SILLA
        sillaGroup.position.set(x, 0, z);
        sillaGroup.rotation.y = rotY;

        return sillaGroup;
    }


    // 3. AGREGAR ELEMENTOS A LA MESA

    comedorGroup.add(
        tablaMesa,
        mantelFalda,
        pataM1,
        pataM2,
        pataM3,
        pataM4
    );


    // SILLAS DEL LADO INFERIOR
    comedorGroup.add(crearSilla(-9, 4.5, Math.PI));
    comedorGroup.add(crearSilla(-6, 4.5, Math.PI));
    comedorGroup.add(crearSilla(-3, 4.5, Math.PI));
    comedorGroup.add(crearSilla( 0, 4.5, Math.PI));
    comedorGroup.add(crearSilla( 3, 4.5, Math.PI));
    comedorGroup.add(crearSilla( 6, 4.5, Math.PI));
    comedorGroup.add(crearSilla( 9, 4.5, Math.PI));


    // SILLAS DEL LADO SUPERIOR
    comedorGroup.add(crearSilla(-9, -4.5, 0));
    comedorGroup.add(crearSilla(-6, -4.5, 0));
    comedorGroup.add(crearSilla(-3, -4.5, 0));
    comedorGroup.add(crearSilla( 0, -4.5, 0));
    comedorGroup.add(crearSilla( 3, -4.5, 0));
    comedorGroup.add(crearSilla( 6, -4.5, 0));
    comedorGroup.add(crearSilla( 9, -4.5, 0));


    // POSICIÓN DEL COMEDOR
    comedorGroup.position.set(x, y, z);

    return comedorGroup;

}
