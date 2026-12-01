import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";
export  default function personajee({x,y,z}){ 

// CABEZA


var geometryN1 = new THREE.SphereGeometry(1, 32, 32);
var materialN1 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN1 = new THREE.Mesh(geometryN1, materialN1);
meshN1.scale.set(2.65, 2.35, 1.65);
meshN1.position.set(0, 7.5, 0);
//scene.add(meshN1);


// OREJA IZQUIERDA
var geometryN2 = new THREE.SphereGeometry(0.65, 24, 24);
var materialN2 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN2 = new THREE.Mesh(geometryN2, materialN2);
meshN2.scale.set(0.8, 1.1, 0.65);
meshN2.position.set(-2.55, 7.2, 0);
//scene.add(meshN2);


// OREJA DERECHA
var geometryN3 = new THREE.SphereGeometry(0.65, 24, 24);
var materialN3 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN3 = new THREE.Mesh(geometryN3, materialN3);
meshN3.scale.set(0.8, 1.1, 0.65);
meshN3.position.set(2.55, 7.2, 0);
//scene.add(meshN3);

// CABELLO


// BASE DEL CABELLO SUPERIOR
var geometryN4 = new THREE.SphereGeometry(1, 32, 32);
var materialN4 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN4 = new THREE.Mesh(geometryN4, materialN4);
meshN4.scale.set(2.7, 1.15, 1.7);
meshN4.position.set(0, 9.3, -0.05);
//scene.add(meshN4);

// CABELLO ATRAS
var geometryN4C = new THREE.SphereGeometry(1, 32, 32);
var materialN4C = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN4C = new THREE.Mesh(geometryN4C, materialN4C);
meshN4C.scale.set(2.5, 1.8, 0.7);
meshN4C.position.set(0, 8, -1.50);
//scene.add(meshN4C);


// CABELLO TRASERO IZQUIERDO
var geometryNC44 = new THREE.SphereGeometry(1, 24, 24);
var materialNC44 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshNC44 = new THREE.Mesh(geometryNC44, materialNC44);
meshNC44.scale.set(1.2, 1.3, 0.65);
meshNC44.position.set(-1.8, 7.7, -0.8);
//scene.add(meshNC44);


// CABELLO TRASERO DERECHO
var geometryNC45 = new THREE.SphereGeometry(1, 24, 24);
var materialNC45 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshNC45 = new THREE.Mesh(geometryNC45, materialNC45);
meshNC45.scale.set(1.2, 1.3, 0.65);
meshNC45.position.set(1.8, 7.7, -0.8);
//scene.add(meshNC45);

// MECHON IZQUIERDO
var geometryN6 = new THREE.SphereGeometry(1, 24, 24);
var materialN6 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN6 = new THREE.Mesh(geometryN6, materialN6);
meshN6.scale.set(1.15, 0.65, 1.3);
meshN6.position.set(-1.55, 9.05, 0.55);
meshN6.rotation.z = 0.25;
//scene.add(meshN6);


// FLEQUILLO DERECHO
var geometryN66 = new THREE.SphereGeometry(1, 24, 24);
var materialN66 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN66 = new THREE.Mesh(geometryN66, materialN66);
meshN66.scale.set(1.25, 0.55, 0.65);
meshN66.position.set(0.75, 9.05, 1.15);
meshN66.rotation.z = 0.45;
//scene.add(meshN66);


// MECHON LATERAL IZQUIERDO
var geometryN7 = new THREE.SphereGeometry(0.7, 24, 24);
var materialN7 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN7 = new THREE.Mesh(geometryN7, materialN7);
meshN7.scale.set(1, 1.6, 0.8);
meshN7.position.set(-2.25, 7.8, 0.35);
//scene.add(meshN7);


// MECHON LATERAL DERECHO
var geometryN8 = new THREE.SphereGeometry(0.7, 24, 24);
var materialN8 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN8 = new THREE.Mesh(geometryN8, materialN8);
meshN8.scale.set(1, 1.6, 0.8);
meshN8.position.set(2.25, 7.8, 0.35);
//scene.add(meshN8);


// CABELLO LARGO TRASERO IZQUIERDO
var geometryN9 = new THREE.SphereGeometry(1, 24, 24);
var materialN9 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN9 = new THREE.Mesh(geometryN9, materialN9);
meshN9.scale.set(0.85, 3.4, 0.75);
meshN9.position.set(-2.15, 5.65, -0.35);
meshN9.rotation.z = 0.12;
//scene.add(meshN9);


// CABELLO LARGO TRASERO DERECHO
var geometryN10 = new THREE.SphereGeometry(1, 24, 24);
var materialN10 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN10 = new THREE.Mesh(geometryN10, materialN10);
meshN10.scale.set(0.85, 3.4, 0.75);
meshN10.position.set(2.15, 5.65, -0.35);
meshN10.rotation.z = -0.12;
//scene.add(meshN10);





// COLETA IZQUIERDA
var geometryN13 = new THREE.SphereGeometry(0.75, 24, 24);
var materialN13 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN13 = new THREE.Mesh(geometryN13, materialN13);
meshN13.scale.set(0.85, 1.15, 0.8);
meshN13.position.set(-2.85, 8.2, -0.25);
//scene.add(meshN13);


// COLETA DERECHA
var geometryN14 = new THREE.SphereGeometry(0.75, 24, 24);
var materialN14 = new THREE.MeshLambertMaterial({color: 0x35271f});
var meshN14 = new THREE.Mesh(geometryN14, materialN14);
meshN14.scale.set(0.85, 1.15, 0.8);
meshN14.position.set(2.85, 8.2, -0.25);
//scene.add(meshN14);


// MOÑO IZQUIERDO
var geometryN15 = new THREE.SphereGeometry(0.3, 20, 20);
var materialN15 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN15 = new THREE.Mesh(geometryN15, materialN15);
meshN15.scale.set(1.5, 0.65, 0.55);
meshN15.position.set(-2.8, 8.55, 0.45);
meshN15.rotation.z = 0.3;
//scene.add(meshN15);


// MOÑO DERECHO
var geometryN16 = new THREE.SphereGeometry(0.3, 20, 20);
var materialN16 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN16 = new THREE.Mesh(geometryN16, materialN16);
meshN16.scale.set(1.5, 0.65, 0.55);
meshN16.position.set(2.8, 8.55, 0.45);
meshN16.rotation.z = -0.3;
//scene.add(meshN16);


// CENTRO MOÑO IZQUIERDO
var geometryN17 = new THREE.SphereGeometry(0.17, 16, 16);
var materialN17 = new THREE.MeshLambertMaterial({color: 0xb94c78});
var meshN17 = new THREE.Mesh(geometryN17, materialN17);
meshN17.position.set(-2.8, 8.55, 0.75);
//scene.add(meshN17);


// CENTRO MOÑO DERECHO
var geometryN18 = new THREE.SphereGeometry(0.17, 16, 16);
var materialN18 = new THREE.MeshLambertMaterial({color: 0xb94c78});
var meshN18 = new THREE.Mesh(geometryN18, materialN18);
meshN18.position.set(2.8, 8.55, 0.75);
//scene.add(meshN18);





// OJOS

// OJO IZQUIERDO
var geometryN16_ojos = new THREE.SphereGeometry(0.5, 32, 32);
var materialN16_ojos = new THREE.MeshLambertMaterial({color: 0xfff9e9});
var meshN16_ojos = new THREE.Mesh(geometryN16_ojos, materialN16_ojos);
meshN16_ojos.scale.set(0.85, 1.25, 0.4);
meshN16_ojos.position.set(-0.95, 7.85, 1.48);
//scene.add(meshN16_ojos);


// OJO DERECHO
var geometryN17_ojos = new THREE.SphereGeometry(0.5, 32, 32);
var materialN17_ojos = new THREE.MeshLambertMaterial({color: 0xfff9e9});
var meshN17_ojos = new THREE.Mesh(geometryN17_ojos, materialN17_ojos);
meshN17_ojos.scale.set(0.85, 1.25, 0.4);
meshN17_ojos.position.set(0.95, 7.85, 1.48);
//scene.add(meshN17_ojos);


// IRIS IZQUIERDO
var geometryN18_ojos = new THREE.SphereGeometry(0.32, 24, 24);
var materialN18_ojos = new THREE.MeshLambertMaterial({color: 0x67482d});
var meshN18_ojos = new THREE.Mesh(geometryN18_ojos, materialN18_ojos);
meshN18_ojos.scale.set(1, 1.15, 0.6);
meshN18_ojos.position.set(-0.95, 7.82, 1.79);
//scene.add(meshN18_ojos);


// IRIS DERECHO
var geometryN19 = new THREE.SphereGeometry(0.32, 24, 24);
var materialN19 = new THREE.MeshLambertMaterial({color: 0x67482d});
var meshN19 = new THREE.Mesh(geometryN19, materialN19);
meshN19.scale.set(1, 1.15, 0.6);
meshN19.position.set(0.95, 7.82, 1.79);
//scene.add(meshN19);


// PUPILA IZQUIERDA
var geometryN20 = new THREE.SphereGeometry(0.19, 20, 20);
var materialN20 = new THREE.MeshLambertMaterial({color: 0x211a13});
var meshN20 = new THREE.Mesh(geometryN20, materialN20);
meshN20.position.set(-0.95, 7.82, 1.95);
//scene.add(meshN20);


// PUPILA DERECHA
var geometryN21 = new THREE.SphereGeometry(0.19, 20, 20);
var materialN21 = new THREE.MeshLambertMaterial({color: 0x211a13});
var meshN21 = new THREE.Mesh(geometryN21, materialN21);
meshN21.position.set(0.95, 7.82, 1.95);
//scene.add(meshN21);


// BRILLO OJO IZQUIERDO
var geometryN22 = new THREE.SphereGeometry(0.09, 16, 16);
var materialN22 = new THREE.MeshLambertMaterial({color: 0xffffff});
var meshN22 = new THREE.Mesh(geometryN22, materialN22);
meshN22.position.set(-1.03, 7.99, 2.06);
//scene.add(meshN22);


// BRILLO OJO DERECHO
var geometryN23 = new THREE.SphereGeometry(0.09, 16, 16);
var materialN23 = new THREE.MeshLambertMaterial({color: 0xffffff});
var meshN23 = new THREE.Mesh(geometryN23, materialN23);
meshN23.position.set(0.87, 7.99, 2.06);
//scene.add(meshN23);




// NARIZ

var geometryN26 = new THREE.SphereGeometry(0.28, 24, 24);
var materialN26 = new THREE.MeshLambertMaterial({color: 0xe85b34});
var meshN26 = new THREE.Mesh(geometryN26, materialN26);
meshN26.scale.set(1.2, 0.7, 0.8);
meshN26.position.set(0, 7.45, 1.9);
//scene.add(meshN26);



// MEJILLAS


// MEJILLA IZQUIERDA
var geometryN27 = new THREE.SphereGeometry(0.38, 24, 24);
var materialN27 = new THREE.MeshLambertMaterial({
    color: 0xf58b66});
var meshN27 = new THREE.Mesh(geometryN27, materialN27);
meshN27.scale.set(1.1, 0.75, 0.3);
meshN27.position.set(-1.75, 7.1, 1.43);
//scene.add(meshN27);


// MEJILLA DERECHA
var geometryN28 = new THREE.SphereGeometry(0.38, 24, 24);
var materialN28 = new THREE.MeshLambertMaterial({
    color: 0xf58b66});
var meshN28 = new THREE.Mesh(geometryN28, materialN28);
meshN28.scale.set(1.1, 0.75, 0.3);
meshN28.position.set(1.75, 7.1, 1.43);
//scene.add(meshN28);



// BOCA


var geometryN29 = new THREE.TorusGeometry(0.38, 0.075, 8, 24, Math.PI);
var materialN29 = new THREE.MeshLambertMaterial({color: 0x68442e});
var meshN29 = new THREE.Mesh(geometryN29, materialN29);
meshN29.position.set(0, 6.75, 1.68);
meshN29.rotation.z = Math.PI;
//scene.add(meshN29);



// CUELLO


var geometryN30 = new THREE.CylinderGeometry(0.48, 0.48, 0.8, 24);
var materialN30 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN30 = new THREE.Mesh(geometryN30, materialN30);
meshN30.position.set(0, 5.4, 0);
//scene.add(meshN30);


// VESTIDO - PARTE SUPERIOR


var geometryN31 = new THREE.SphereGeometry(1, 24, 24);
var materialN31 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN31 = new THREE.Mesh(geometryN31, materialN31);
meshN31.scale.set(1.15, 1.25, 0.65);
meshN31.position.set(0, 4.65, 0);
//scene.add(meshN31);



// CUELLO DEL VESTIDO


var geometryN32 = new THREE.TorusGeometry(0.55, 0.12, 12, 32);
var materialN32 = new THREE.MeshLambertMaterial({color: 0xffc4d9});
var meshN32 = new THREE.Mesh(geometryN32, materialN32);
meshN32.position.set(0, 5.35, 0.2);
//scene.add(meshN32);


// FALDA AMPLIA DEL VESTIDO


var geometryN33 = new THREE.CylinderGeometry(0.85, 2.1, 2.5, 32);
var materialN33 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN33 = new THREE.Mesh(geometryN33, materialN33);
meshN33.position.set(0, 2.85, 0);
//scene.add(meshN33);


// DETALLE INFERIOR DE LA FALDA
var geometryN34 = new THREE.CylinderGeometry(2.1, 2.12, 0.18, 32);
var materialN34 = new THREE.MeshLambertMaterial({color: 0xffc4d9});
var meshN34 = new THREE.Mesh(geometryN34, materialN34);
meshN34.position.set(0, 1.65, 0);
//scene.add(meshN34);



// CINTURA Y MOÑO


var geometryN35 = new THREE.TorusGeometry(0.88, 0.09, 12, 32);
var materialN35 = new THREE.MeshLambertMaterial({color: 0xffc4d9});
var meshN35 = new THREE.Mesh(geometryN35, materialN35);
meshN35.position.set(0, 3.95, 0);
//scene.add(meshN35);


// MOÑO CENTRAL
var geometryN36 = new THREE.SphereGeometry(0.22, 20, 20);
var materialN36 = new THREE.MeshLambertMaterial({color: 0xb94c78});
var meshN36 = new THREE.Mesh(geometryN36, materialN36);
meshN36.scale.set(1, 1, 0.5);
meshN36.position.set(0, 4, 0.9);
//scene.add(meshN36);


// LAZO IZQUIERDO
var geometryN37 = new THREE.SphereGeometry(0.3, 20, 20);
var materialN37 = new THREE.MeshLambertMaterial({color: 0xffc4d9});
var meshN37 = new THREE.Mesh(geometryN37, materialN37);
meshN37.scale.set(1.4, 0.6, 0.5);
meshN37.position.set(-0.35, 4, 0.9);
meshN37.rotation.z = 0.3;
//scene.add(meshN37);


// LAZO DERECHO
var geometryN38 = new THREE.SphereGeometry(0.3, 20, 20);
var materialN38 = new THREE.MeshLambertMaterial({color: 0xffc4d9});
var meshN38 = new THREE.Mesh(geometryN38, materialN38);
meshN38.scale.set(1.4, 0.6, 0.5);
meshN38.position.set(0.35, 4, 0.9);
meshN38.rotation.z = -0.3;
//scene.add(meshN38);



// MANGAS DEL VESTIDO


// MANGA IZQUIERDA
var geometryN39 = new THREE.SphereGeometry(0.6, 24, 24);
var materialN39 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN39 = new THREE.Mesh(geometryN39, materialN39);
meshN39.scale.set(0.85, 0.85, 0.75);
meshN39.position.set(-1.1, 5, 0);
//scene.add(meshN39);


// MANGA DERECHA
var geometryN40 = new THREE.SphereGeometry(0.6, 24, 24);
var materialN40 = new THREE.MeshLambertMaterial({color: 0xf28fb5});
var meshN40 = new THREE.Mesh(geometryN40, materialN40);
meshN40.scale.set(0.85, 0.85, 0.75);
meshN40.position.set(1.1, 5, 0);
//scene.add(meshN40);



// BRAZOS


// BRAZO IZQUIERDO
var geometryN41 = new THREE.SphereGeometry(1, 24, 24);
var materialN41 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN41 = new THREE.Mesh(geometryN41, materialN41);
meshN41.scale.set(0.38, 1.15, 0.4);
meshN41.position.set(-1.65, 4, 0);
meshN41.rotation.z = -0.55;
//scene.add(meshN41);


// BRAZO DERECHO
var geometryN42 = new THREE.SphereGeometry(1, 24, 24);
var materialN42 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN42 = new THREE.Mesh(geometryN42, materialN42);
meshN42.scale.set(0.38, 1.15, 0.4);
meshN42.position.set(1.65, 4, 0);
meshN42.rotation.z = 0.55;
//scene.add(meshN42);


// MANOS


// MANO IZQUIERDA
var geometryN43 = new THREE.SphereGeometry(0.5, 24, 24);
var materialN43 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN43 = new THREE.Mesh(geometryN43, materialN43);
meshN43.scale.set(0.95, 1.05, 0.85);
meshN43.position.set(-2.3, 3.1, 0.15);
//scene.add(meshN43);


// MANO DERECHA
var geometryN44 = new THREE.SphereGeometry(0.5, 24, 24);
var materialN44 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN44 = new THREE.Mesh(geometryN44, materialN44);
meshN44.scale.set(0.95, 1.05, 0.85);
meshN44.position.set(2.3, 3.1, 0.15);
//scene.add(meshN44);


// PIERNAS


// PIERNA IZQUIERDA
var geometryN45 = new THREE.CylinderGeometry(0.42, 0.38, 2.1, 24);
var materialN45 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN45 = new THREE.Mesh(geometryN45, materialN45);
meshN45.position.set(-0.72, 0.55, 0);
//scene.add(meshN45);


// PIERNA DERECHA
var geometryN46 = new THREE.CylinderGeometry(0.42, 0.38, 2.1, 24);
var materialN46 = new THREE.MeshLambertMaterial({color: 0xffbd72});
var meshN46 = new THREE.Mesh(geometryN46, materialN46);
meshN46.position.set(0.72, 0.55, 0);
//scene.add(meshN46);

// ZAPATOS


// ZAPATO IZQUIERDO
var geometryN47 = new RoundedBoxGeometry(1.15, 0.65, 1.5, 4, 0.2);
var materialN47 = new THREE.MeshLambertMaterial({color: 0xb94c78});
var meshN47 = new THREE.Mesh(geometryN47, materialN47);
meshN47.position.set(-0.8, -0.55, 0.35);
//scene.add(meshN47);


// ZAPATO DERECHO
var geometryN48 = new RoundedBoxGeometry(1.15, 0.65, 1.5, 4, 0.2);
var materialN48 = new THREE.MeshLambertMaterial({color: 0xb94c78});
var meshN48 = new THREE.Mesh(geometryN48, materialN48);
meshN48.position.set(0.8, -0.55, 0.35);
//scene.add(meshN48);



// DETALLES DEL VESTIDO


// BOTON  IZQUIERDO
var geometryN49 = new THREE.SphereGeometry(0.12, 16, 16);
var materialN49 = new THREE.MeshLambertMaterial({color: 0xffe8ef});
var meshN49 = new THREE.Mesh(geometryN49, materialN49);
meshN49.position.set(-0.45, 4.65, 0.62);
//scene.add(meshN49);


// BOTON  DERECHO
var geometryN50 = new THREE.SphereGeometry(0.12, 16, 16);
var materialN50 = new THREE.MeshLambertMaterial({color: 0xffe8ef});
var meshN50 = new THREE.Mesh(geometryN50, materialN50);
meshN50.position.set(0.45, 4.65, 0.62);
//scene.add(meshN50);


// DETALLE FLOR DEL VESTIDO
var geometryN51 = new THREE.SphereGeometry(0.18, 16, 16);
var materialN51 = new THREE.MeshLambertMaterial({color: 0xffe8ef});
var meshN51 = new THREE.Mesh(geometryN51, materialN51);
meshN51.position.set(0, 3.3, 1.25);
//scene.add(meshN51);


// CENTRO DE LA FLOR
var geometryN52 = new THREE.SphereGeometry(0.09, 16, 16);
var materialN52 = new THREE.MeshLambertMaterial({color: 0xffd34e});
var meshN52 = new THREE.Mesh(geometryN52, materialN52);
meshN52.position.set(0, 3.3, 1.4);
//scene.add(meshN52);







        // GRUPO DEL PERSONAJE
        const personajee1 = new THREE.Group();

        personajee1.add(
            meshN1, meshN2, meshN3,
            meshN4, meshN4C, meshNC44, meshNC45,
            meshN6, meshN66, meshN7, meshN8, meshN9, meshN10,
            meshN13, meshN14, meshN15, meshN16, meshN17, meshN18,
            meshN16_ojos, meshN17_ojos, meshN18_ojos,
            meshN19, meshN20, meshN21, meshN22, meshN23,
            meshN26, meshN27, meshN28, meshN29, meshN30,
            meshN31, meshN32, meshN33, meshN34, meshN35,
            meshN36, meshN37, meshN38, meshN39, meshN40,
            meshN41, meshN42, meshN43, meshN44, meshN45,
            meshN46, meshN47, meshN48, meshN49, meshN50,
            meshN51, meshN52
        );

        personajee1.position.set(x, y, z);
        return personajee1;
}
