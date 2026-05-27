import * as THREE from 'three';

export function createMesa() {
  const mesaGroup = new THREE.Group();
  const matMadeira = new THREE.MeshStandardMaterial({ color: 0x7b4f2e, roughness: 0.8 });

  const tampo = new THREE.Mesh(new THREE.BoxGeometry(4, 0.15, 2.5), matMadeira);
  tampo.receiveShadow = true;
  mesaGroup.add(tampo);

  const geoPerna = new THREE.CylinderGeometry(0.08, 0.08, 1.5, 16);
  [[-1.7, -0.82, -1.0], [1.7, -0.82, -1.0],
   [-1.7, -0.82,  1.0], [1.7, -0.82,  1.0]].forEach(([x, y, z]) => {
    const perna = new THREE.Mesh(geoPerna, matMadeira);
    perna.position.set(x, y, z);
    perna.castShadow = true;
    mesaGroup.add(perna);
  });

  mesaGroup.position.y = 0.9;
  return mesaGroup;
}