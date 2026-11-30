/* Fragua: una barra olímpica de verdad, con discos que se cargan con el scroll.
   Barra moleteada, discos de hierro con aro de neón lima, tiza en el aire (GPU) y bloom. */
import { EscenaBase, THREE, brillo, particulas } from './motor/base3d.js';

const LIMA = new THREE.Color(0.83, 1, 0.28);
const DISCOS = [{ r: 1.75, t: 0.3, kg: 20 }, { r: 1.75, t: 0.3, kg: 20 }, { r: 1.38, t: 0.26, kg: 10 }, { r: 1.38, t: 0.26, kg: 10 }];

function texMoleteado() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = '#777'; g.fillRect(0, 0, 64, 64);
  g.strokeStyle = '#eee'; g.lineWidth = 2;
  for (let i = -64; i < 128; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.stroke(); g.beginPath(); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 26); return t;
}
function texDisco(kg) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); g.fillStyle = '#0b0b0d'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#1d1d22'; g.lineWidth = 5;
  for (const r of [236, 206, 120]) { g.beginPath(); g.arc(256, 256, r, 0, 6.283); g.stroke(); }
  g.fillStyle = '#d4ff47'; g.font = '900 150px Impact, "Archivo Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(kg), 256, 236); g.font = '700 46px Arial, sans-serif'; g.fillStyle = '#9a9aa3'; g.fillText('KG', 256, 336);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export class Escena extends EscenaBase {
  constructor(canvas, o = {}) {
    super(canvas, { ...o, fondo: 0x08080a, bloomBase: 0.55, exposicion: 1.05, extraS: { plates: 2, chalk: 0, glow: 0.6, speed: 0.1, giro: 0 } });
  }
  construir(scene, grupo) {
    const acero = new THREE.MeshStandardMaterial({ color: 0xb9bcc4, metalness: 1, roughness: 0.34, bumpMap: texMoleteado(), bumpScale: 0.6, envMapIntensity: 1.25 });
    const cromo = new THREE.MeshStandardMaterial({ color: 0xdfe2e8, metalness: 1, roughness: 0.16, envMapIntensity: 1.5 });
    const barra = (this.barra = new THREE.Group()); grupo.add(barra);
    const eje = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 8.2, 48), acero); eje.rotation.z = Math.PI / 2; barra.add(eje);
    for (const lado of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.1, 48), cromo); m.rotation.z = Math.PI / 2; m.position.x = lado * 3.15; barra.add(m);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 48), cromo); collar.rotation.z = Math.PI / 2; collar.position.x = lado * 2.04; barra.add(collar);
      const tope = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 32), cromo); tope.rotation.z = Math.PI / 2; tope.position.x = lado * 4.16; barra.add(tope);
    }
    // discos
    this.discos = [];
    const hierro = new THREE.MeshStandardMaterial({ color: 0x101012, metalness: 0.85, roughness: 0.42, envMapIntensity: 1.0 });
    const aro = () => new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0) });
    this.aros = [];
    for (const lado of [-1, 1]) DISCOS.forEach((d, i) => {
      const g = new THREE.Group();
      const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(d.r, d.r, d.t, 96), hierro); cuerpo.rotation.z = Math.PI / 2; g.add(cuerpo);
      const m = aro(); this.aros.push(m);
      const anillo = new THREE.Mesh(new THREE.TorusGeometry(d.r - 0.02, 0.026, 12, 128), m); anillo.rotation.y = Math.PI / 2; g.add(anillo);
      const cara = new THREE.MeshBasicMaterial({ map: texDisco(d.kg), transparent: false });
      for (const s of [-1, 1]) {
        const c = new THREE.Mesh(new THREE.CircleGeometry(d.r - 0.06, 64), cara); c.position.x = s * (d.t / 2 + 0.002); c.rotation.y = s * Math.PI / 2; g.add(c);
      }
      g.userData = { i, lado, x0: lado * (2.25 + i * 0.35) };
      barra.add(g); this.discos.push(g);
    });
    // luces
    scene.add(new THREE.AmbientLight(0xffffff, 0.12));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 7, 6); scene.add(key);
    this.rim = new THREE.PointLight(0xd4ff47, 0, 30, 1.6); this.rim.position.set(-7, 2, -5); scene.add(this.rim);
    this.rim2 = new THREE.PointLight(0xff5a1f, 0, 30, 1.8); this.rim2.position.set(8, -2, -4); scene.add(this.rim2);
    this.halo = brillo(scene, '212,255,71', -3, 0.5, -6, 12, 0);
    this.halo2 = brillo(scene, '255,90,31', 7, -3, -6, 12, 0);
    // tiza
    this.tiza = particulas({ n: this.movil ? 120 : 320, caja: [14, 9, 8], color: [0.95, 0.95, 0.9], alfa: 0, sube: 0.4, tam: [1.2, 3.4], aditivo: false, px: this.renderer.getPixelRatio() });
    this.tiza.position.y = 0; scene.add(this.tiza);
    this.polvo = particulas({ n: this.movil ? 80 : 200, caja: [26, 14, 14], color: [0.83, 1, 0.28], alfa: 0.35, sube: 0, tam: [1, 2.4], px: this.renderer.getPixelRatio() });
    this.polvo.position.z = -3; scene.add(this.polvo);
  }
  puntosPx() { return [this.tiza, this.polvo]; }
  actualizar(u, dt, S) {
    const ig = S.ignite;
    this.rim.intensity = 55 * ig; this.rim2.intensity = 30 * ig * (0.4 + S.chalk * 0.6);
    this.halo.opacity = S.glow * ig * 0.2; this.halo2.opacity = ig * 0.1 * (0.3 + S.chalk);
    const k = 1 + S.chalk * 0.4;
    for (const m of this.aros) m.color.setRGB(0.9 * ig * 2.6 * k, 1 * ig * 2.6 * k, 0.28 * ig * 2.6 * k);
    // discos que se deslizan sobre la manga
    for (const g of this.discos) {
      const { i, lado, x0 } = g.userData, t = Math.min(1, Math.max(0, S.plates - i)), e = 1 - Math.pow(1 - t, 3);
      g.visible = t > 0.01; g.position.x = x0 + lado * (1 - e) * 4.5; g.scale.setScalar(0.6 + 0.4 * e);
      g.rotation.x += dt * (0.1 + Math.abs(this.vel) * 0.06) * (lado);
    }
    this.barra.rotation.x = S.giro;
    this.tiza.material.uniforms.uT.value = u; this.tiza.material.uniforms.uAlfa.value = 0.55 * S.chalk; this.tiza.material.uniforms.uSube.value = 0.2 + S.chalk * 1.2;
    this.polvo.material.uniforms.uT.value = u;
  }
}
