
import * as THREE from "../js/three.module.js";

export default function perrito({ x, y, z }) {

    const perrito = new THREE.Group();

    // MATERIALES
    const cafe = new THREE.MeshLambertMaterial({ color: 0xB96819 });
    const cafeOscuro = new THREE.MeshLambertMaterial({ color: 0x54250F });
    const cafeClaro = new THREE.MeshLambertMaterial({ color: 0xD99A58 });
    const crema = new THREE.MeshLambertMaterial({ color: 0xF5D9A5 });
    const negro = new THREE.MeshLambertMaterial({ color: 0x24130E });
    const blanco = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    const rosa = new THREE.MeshLambertMaterial({ color: 0xF2769A });

    // FUNCIÓN PARA CREAR ESFERAS
    function esfera(nombre, sx, sy, sz, material, px, py, pz) {

        const geo = new THREE.SphereGeometry(1, 32, 32);
        const mesh = new THREE.Mesh(geo, material);

        mesh.name = nombre;
        mesh.scale.set(sx, sy, sz);
        mesh.position.set(px, py, pz);

        perrito.add(mesh);

        return mesh;
    }

    // CUERPO
    esfera("cuerpo", 2.1, 0.85, 0.75,
        cafe, -0.3, 1.5, 0);

    // PANZA
    esfera("panza", 1.55, 0.35, 0.72,
        crema, 0.1, 0.95, 0);

    // PECHO
    esfera("pecho", 0.65, 0.85, 0.7,
        cafe, 1.15, 1.65, 0);

    // CABEZA
    esfera("cabeza", 1.05, 1.05, 0.85,
        cafe, 1.8, 2.55, 0);

    // MANCHITA DE LA CABEZA
    esfera("mancha", 0.48, 0.65, 0.12,
        cafeOscuro, 2.15, 2.65, 0);

    // HOCICO
    esfera("hocico", 0.7, 0.43, 0.58,
        crema, 2.55, 2.15, 0);

    // NARIZ CENTRADA
    esfera("nariz", 0.25, 0.18, 0.28,
        negro, 3.12, 2.38, 0);

    // OJOS DE AMBOS LADOS
    esfera("ojoDerecho", 0.19, 0.25, 0.09,
        cafeOscuro, 2.15, 2.75, 0.79);

    esfera("ojoIzquierdo", 0.19, 0.25, 0.09,
        cafeOscuro, 2.15, 2.75, -0.79);

    // BRILLO DE LOS OJOS
    esfera("brilloDerecho", 0.07, 0.09, 0.035,
        blanco, 2.19, 2.82, 0.87);

    esfera("brilloIzquierdo", 0.07, 0.09, 0.035,
        blanco, 2.19, 2.82, -0.87);

    // SEGUNDO BRILLO
    esfera("brillo2Derecho", 0.035, 0.045, 0.025,
        blanco, 2.08, 2.67, 0.87);

    esfera("brillo2Izquierdo", 0.035, 0.045, 0.025,
        blanco, 2.08, 2.67, -0.87);

    // OREJA DERECHA
    const oreja1 = esfera(
        "orejaDerecha",
        0.38, 1.05, 0.3,
        cafeOscuro,
        1.15, 2.15, 0.68
    );

    oreja1.rotation.z = -0.25;

    // OREJA IZQUIERDA
    const oreja2 = esfera(
        "orejaIzquierda",
        0.38, 1.05, 0.3,
        cafeOscuro,
        1.15, 2.15, -0.68
    );

    oreja2.rotation.z = -0.25;

    // INTERIOR DE LAS OREJAS
    const interior1 = esfera(
        "interiorDerecho",
        0.27, 0.82, 0.08,
        cafe,
        1.15, 2.17, 0.91
    );

    interior1.rotation.z = -0.25;

    const interior2 = esfera(
        "interiorIzquierdo",
        0.27, 0.82, 0.08,
        cafe,
        1.15, 2.17, -0.91
    );

    interior2.rotation.z = -0.25;

    // LENGUA
    esfera("lengua", 0.2, 0.55, 0.13,
        rosa, 2.85, 1.85, 0);

    // PATITAS TRASERAS
    esfera("pataTrasera1", 0.55, 0.45, 0.42,
        cafe, -1.65, 0.85, 0.35);

    esfera("pataTrasera2", 0.55, 0.45, 0.42,
        cafe, -1.65, 0.85, -0.35);

    // PATITAS DELANTERAS
    esfera("pataDelantera1", 0.38, 0.35, 0.3,
        cafe, 1.05, 0.75, 0.4);

    esfera("pataDelantera2", 0.38, 0.35, 0.3,
        cafe, 1.05, 0.75, -0.4);

    // PIES DELANTEROS
    esfera("pie1", 0.55, 0.22, 0.3,
        crema, 1.65, 0.65, 0.4);

    esfera("pie2", 0.55, 0.22, 0.3,
        crema, 1.65, 0.65, -0.4);

    // COLA CURVADA
    const puntosCola = [
        new THREE.Vector3(-2.0, 1.65, 0),
        new THREE.Vector3(-2.5, 1.8, 0),
        new THREE.Vector3(-2.8, 2.15, 0),
        new THREE.Vector3(-2.75, 2.55, 0),
        new THREE.Vector3(-2.45, 2.75, 0)
    ];

    const curvaCola = new THREE.CatmullRomCurve3(puntosCola);

    const geometriaCola = new THREE.TubeGeometry(
        curvaCola, 32, 0.16, 12, false
    );

    const cola = new THREE.Mesh(geometriaCola, cafeOscuro);
    perrito.add(cola);

    // COLOR INTERIOR DE LA COLA
    const geometriaCola2 = new THREE.TubeGeometry(
        curvaCola, 32, 0.11, 12, false
    );

    const colaColor = new THREE.Mesh(geometriaCola2, cafe);
    perrito.add(colaColor);

    // POSICIÓN DEL PERRITO
    perrito.position.set(x, y, z);

    return perrito;
}
