import * as THREE from "three";

export function createLata() {
  const texRotulo = new THREE.TextureLoader().load(
    "src/World/assets/textures/labels/agua.png",
  );
  texRotulo.colorSpace = THREE.SRGBColorSpace;

  const lataGroup = new THREE.Group();

  const matMetal = new THREE.MeshStandardMaterial({
    color: 0xd9d9d9,
    metalness: 0.8,
    roughness: 0.2,
  });
  const matCorpo = new THREE.MeshStandardMaterial({
    map: texRotulo,
    metalness: 0.0,
    roughness: 0.6,
  });

  const geoCorpo = new THREE.CylinderGeometry(0.5, 0.5, 1.2, 32);
  const corpo = new THREE.Mesh(geoCorpo, matCorpo);
  corpo.castShadow = true;
  lataGroup.add(corpo);

  const geoTampa = new THREE.CircleGeometry(0.5, 32);
  const tampaTop = new THREE.Mesh(geoTampa, matMetal);
  tampaTop.rotation.x = -Math.PI / 2;
  tampaTop.position.y = 0.6;
  lataGroup.add(tampaTop);

  const tampaBot = new THREE.Mesh(geoTampa, matMetal);
  tampaBot.rotation.x = Math.PI / 2;
  tampaBot.position.y = -0.6;
  lataGroup.add(tampaBot);

  lataGroup.position.set(0, 1.6, 0);

  return lataGroup;
}
