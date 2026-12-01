import * as THREE from '../js/three.module.js';

export default function luces({ x, y, z }) {
    // GRUPO PRINCIPAL DE LAS LUCES
    const lucesGroup = new THREE.Group();

    // Materiales 
    var matCable = new THREE.MeshBasicMaterial({ color: 0x111111 });
    var matCasquillo = new THREE.MeshLambertMaterial({ color: 0x1C3B1C });

    function crearFoco(fx, fy, fz, color) {
        // Pequeño cable que sube
        var geoCableColgante = new THREE.CylinderGeometry(0.03, 0.03, 1, 8);
        var cableColgante = new THREE.Mesh(geoCableColgante, matCable);
        cableColgante.position.set(fx, fy + 0.5, fz);
        lucesGroup.add(cableColgante);

        // Casquillo del foco
        var geoCasquillo = new THREE.CylinderGeometry(0.12, 0.15, 0.3, 16);
        var casquillo = new THREE.Mesh(geoCasquillo, matCasquillo);
        casquillo.position.set(fx, fy, fz);
        lucesGroup.add(casquillo);

        // Material 
        var matBombilla = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.8,
            roughness: 0.2
        });

        // Bombilla 
        var geoBombilla = new THREE.SphereGeometry(0.35, 16, 16);
        var bombilla = new THREE.Mesh(geoBombilla, matBombilla);
        bombilla.position.set(fx, fy - 0.35, fz);
        bombilla.scale.set(1, 1.3, 1);
        lucesGroup.add(bombilla);

    
        var pointLight = new THREE.PointLight(color, 2, 5);
        pointLight.position.set(fx, fy - 0.35, fz);
        lucesGroup.add(pointLight);
    }

    crearFoco(-6, 3.5, 0, 0xFF3366); // Rosa
    crearFoco(-3, 2.2, 0, 0xFFD700); // Amarillo
    crearFoco(0, 3.5, 0, 0x00FF66);  // Verde
    crearFoco(3, 2.2, 0, 0x00BFFF);  // Celeste
    crearFoco(6, 3.5, 0, 0xFF3366);  // Rosa

    // Posicionamiento y escala final del grupo de luces según las coordenadas recibidas
    lucesGroup.position.set(x, y, z);
    lucesGroup.scale.set(1.5, 1.5, 1.5);

    return lucesGroup;
}