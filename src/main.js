import { gsap } from 'gsap';
import './motor/motor.css';
import './tema.css';
import { iniciar } from './motor/motor.js';
import { crearSonido } from './motor/sonido.js';
import { T, turnero } from './config.js';
import { iniciarBarra } from './extra.js';

const PRE = {
  hero:  { camZ: 21, camY: 0.9, orbita: 0.5, lookY: 0, offX: -0.23, offY: 0, tilt: 0.3, plates: 2, chalk: 0, glow: 0.6, speed: 0.1, bloom: 1, sacudida: 0, giro: 0 },
  t1:    { camZ: 16, camY: 0.4, orbita: 0.2, lookY: 0, offX: -0.2, offY: 0, tilt: 0.12, plates: 0, chalk: 0, glow: 0.5, bloom: 0.9, sacudida: 0 },
  t2:    { camZ: 12.5, camY: 0.1, orbita: 1.0, lookY: 0, offX: -0.22, offY: 0, tilt: 0.05, plates: 1, chalk: 0, glow: 0.8, bloom: 1, sacudida: 0 },
  t3:    { camZ: 15.5, camY: -0.3, orbita: 0.55, lookY: 0, offX: -0.22, offY: 0, tilt: 0.16, plates: 2, chalk: 1, glow: 0.9, bloom: 0.9, sacudida: 0.02 },
  t4:    { camZ: 19, camY: 0.9, orbita: -0.35, lookY: 0, offX: -0.24, offY: 0, tilt: 0.28, plates: 4, chalk: 0.2, glow: 1.0, bloom: 1.0, sacudida: 0 },
  fuera: { camZ: 25, camY: 0, orbita: 0.4, lookY: 0, offX: -0.3, offY: 0, tilt: 0.3, plates: 4, chalk: 0, glow: 0.4, bloom: 0.7, sacudida: 0 },
};
const sonido = crearSonido({});
iniciar({
  clave: 'fragua', T, turnero, PRE, sonido,
  escena: () => import('./scene.js'),
  camEntrada: 36, volverA: 't4', apagarEn: '#oficio',
  fases: [['Evaluación', '20 kg'], ['Plan escrito', '60 kg'], ['Grupo de ocho', '100 kg'], ['Revisión', '140 kg']],
  duraciones: [2.2, 1.6, 1.4, 2.4],
  encender(escena, g, quieto) {
    const S = escena.S;
    if (quieto) { S.ignite = 1; escena.dibujar(0); return g.timeline(); }
    return g.timeline().to(S, { ignite: 0.9, duration: 0.06 }).to(S, { ignite: 0.15, duration: 0.08 }).to(S, { ignite: 1, duration: 0.9, ease: 'power2.out' });
  },
  intro: {
    colores: ['#D4FF47', '#FF5A1F'],
    html: `<div class="intro__caja">
      <svg class="intro__dibujo" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
        <path class="d" d="M20 60H300"/>
        <rect class="d s r" x="60" y="22" width="16" height="76" rx="3"/><rect class="d s r" x="84" y="32" width="14" height="56" rx="3"/>
        <rect class="d s b" x="244" y="22" width="16" height="76" rx="3"/><rect class="d s b" x="222" y="32" width="14" height="56" rx="3"/>
      </svg>
      <p class="intro__marca">Fragua<small>Entrenamiento</small></p>
      <p class="intro__cuenta"><span id="intro-n">0</span>%</p>
      <button type="button" class="golpe intro__entrar" disabled>Entrar al gimnasio</button>
    </div>`,
  },
  modulos: [iniciarBarra],
});
