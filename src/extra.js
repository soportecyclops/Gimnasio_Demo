/* "Armá tu barra": nivel + objetivo + frecuencia → barra cargada (SVG), plan recomendado y turno de prueba. */
import { gsap } from 'gsap';

const NIVEL = {
  nunca: { n: 'Nunca entrené', discos: [10], tx: 'Empezamos con la barra y la técnica. Cargas cómodas, cero apuro.', pro: 'cami' },
  vuelvo: { n: 'Vuelvo después de años', discos: [20, 10], tx: 'Evaluamos movilidad y retomamos de a poco, sin lesionarte.', pro: 'cami' },
  entreno: { n: 'Entreno seguido', discos: [20, 20, 10], tx: 'Partimos de tus marcas y ordenamos la progresión semana a semana.', pro: 'mauro' },
};
const OBJ = {
  fuerza: { n: 'Fuerza', tx: '5 series de 5 con cargas que suben cada semana.', pro: 'mauro' },
  masa: { n: 'Masa muscular', tx: '4 series de 8 a 12, con descansos cortos y volumen alto.', pro: 'mauro' },
  salud: { n: 'Salud y movilidad', tx: 'Fuerza de base, movilidad y técnica. El objetivo es que dure.', pro: 'cami' },
  grasa: { n: 'Bajar de peso', tx: 'Circuitos de fuerza con acondicionamiento. Sin pasar hambre ni correr.', pro: 'fede' },
};
const DIAS = {
  2: { n: '2 por semana', precio: '$32.000', dias: [0, 3], tx: 'Ocho clases por mes.' },
  3: { n: '3 por semana', precio: '$42.000', dias: [0, 2, 4], tx: 'Doce clases por mes y seguimiento por WhatsApp.' },
  6: { n: 'Libre', precio: '$55.000', dias: [0, 1, 2, 3, 4, 5], tx: 'Todos los turnos, revisión cada cuatro semanas.' },
};
const COL = { 40: '#7a7a85', 20: '#d4ff47', 10: '#FF5A1F' };
const ALTO = { 20: 150, 10: 112 };

const SVG = `
<svg class="barra-svg" viewBox="0 0 520 260" role="img" aria-labelledby="bs-t bs-d" focusable="false">
  <title id="bs-t">Tu barra cargada</title><desc id="bs-d">Barra olímpica con los discos de tu primera carga.</desc>
  <rect x="20" y="124" width="480" height="12" rx="6" fill="#9ea2ab"/>
  <rect x="20" y="130" width="480" height="2" fill="#fff" opacity=".25"/>
  <g id="discos-i"></g><g id="discos-d"></g>
  <rect x="44" y="118" width="12" height="24" rx="2" fill="#d9dce2"/><rect x="464" y="118" width="12" height="24" rx="2" fill="#d9dce2"/>
  <text id="kg" x="260" y="30" text-anchor="middle" class="kg">60 kg</text>
  <text x="260" y="52" text-anchor="middle" class="kg-sub">primera carga total, con la barra de 20 kg</text>
</svg>
<ol class="semana" id="semana" aria-label="Días de la semana"></ol>`;

export function iniciarBarra({ gsap: g, turnero, irA, quieto }) {
  const raiz = document.getElementById('armar'); if (!raiz) return;
  raiz.querySelector('.armar__escena').insertAdjacentHTML('afterbegin', SVG);
  const $ = (s) => raiz.querySelector(s);
  const sel = { nivel: 'vuelvo', obj: 'fuerza', dias: '3' };
  const dI = $('#discos-i'), dD = $('#discos-d'), kg = $('#kg'), sem = $('#semana');
  ['L', 'M', 'X', 'J', 'V', 'S', 'D'].forEach((x) => { const li = document.createElement('li'); li.textContent = x; sem.appendChild(li); });
  const NS = 'http://www.w3.org/2000/svg';
  function pintar(ini) {
    const n = NIVEL[sel.nivel], o = OBJ[sel.obj], d = DIAS[sel.dias];
    dI.innerHTML = ''; dD.innerHTML = '';
    let total = 20;
    n.discos.forEach((w, i) => {
      total += w * 2;
      for (const [grp, x, dir] of [[dI, 150 - i * 22, -1], [dD, 370 + i * 22, 1]]) {
        const h = ALTO[w] || 112, r = document.createElementNS(NS, 'rect');
        r.setAttribute('x', x - 8 + (dir > 0 ? 0 : 0)); r.setAttribute('y', 130 - h / 2); r.setAttribute('width', 16); r.setAttribute('height', h); r.setAttribute('rx', 4);
        r.setAttribute('fill', '#101012'); r.setAttribute('stroke', COL[w]); r.setAttribute('stroke-width', 3); grp.appendChild(r);
        if (!ini && !quieto) g.from(r, { scaleY: 0, svgOrigin: x + ' 130', duration: 0.6, ease: 'back.out(1.8)', delay: i * 0.08 });
      }
    });
    kg.textContent = total + ' kg';
    [...sem.children].forEach((li, i) => li.classList.toggle('on', d.dias.includes(i)));
    $('#armar-lectura').innerHTML =
      '<li><b>' + n.n + '</b><span>' + n.tx + '</span></li>' +
      '<li><b>' + o.n + '</b><span>' + o.tx + '</span></li>' +
      '<li><b>' + d.n + '</b><span>' + d.tx + ' <em>' + d.precio + ' por mes</em></span></li>';
    const pro = sel.nivel !== 'entreno' ? n.pro : o.pro;
    const btn = $('#armar-reservar');
    btn.dataset.pro = pro;
    btn.dataset.nota = 'Armado: ' + n.n.toLowerCase() + ' · objetivo ' + o.n.toLowerCase() + ' · ' + d.n.toLowerCase() + ' (primera carga ' + total + ' kg)';
  }
  raiz.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => { sel[i.name] = i.value; pintar(false); }));
  $('#armar-reservar').addEventListener('click', (e) => { turnero.preparar('prueba', e.currentTarget.dataset.nota, e.currentTarget.dataset.pro); irA('#turnero'); });
  pintar(true);
}
