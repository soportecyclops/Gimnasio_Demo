import { crearTiempo } from './motor/tiempo.js';
import { crearTurnero } from './motor/turnero.js';

const SEMANA = [420, 495, 600, 1050, 1140, 1215];   // lun a vie: 7:00 8:15 10:00 17:30 19:00 20:15
export const T = crearTiempo({
  abre: 420, cierra: 1290, abierto: (d) => d >= 1 && d <= 6,
  slots: (d) => (d === 6 ? [540, 630] : SEMANA),
  abreDia: (d) => (d === 6 ? 510 : 390), cierraDia: (d) => (d === 6 ? 720 : 1290),
  textoAbierto: 'Abierto ahora', verbo: 'cerramos',
  servicios: [
    { id: 'prueba', n: 'Primera semana de prueba', p: 0, m: 60, d: '60 min' },
    { id: 'evaluacion', n: 'Clase de evaluación', p: 12000, m: 60, d: '60 min' },
    { id: 'suelta', n: 'Clase suelta', p: 9000, m: 60, d: '60 min' },
  ],
  equipo: [
    { id: 'mauro', n: 'Mauro Vega', corto: 'Mauro', rol: 'Fuerza y técnica', esp: 'Sentadilla, peso muerto y press. Te corrige la barra antes de subir kilos.', libres: [3], desde: 420, tono: '#D4FF47' },
    { id: 'cami', n: 'Cami Duarte', corto: 'Cami', rol: 'Movilidad y retorno al entrenamiento', esp: 'Evaluaciones, lesiones previas y vuelta gradual. Si hace años que no entrenás, empezás con ella.', libres: [2], desde: 600, tono: '#FF5A1F' },
    { id: 'fede', n: 'Fede Ledesma', corto: 'Fede', rol: 'Acondicionamiento y grupos', esp: 'Circuitos de fuerza, resistencia y clima de grupo. Los turnos de la tarde son suyos.', libres: [6], desde: 495, tono: '#7DD3FC' },
  ],
});
export const turnero = crearTurnero({
  T, WA: '5491133445566', negocio: 'Fragua Entrenamiento', lugar: 'Av. Corrientes\\, Villa Crespo\\, CABA',
  equipo: { rotulo: 'Entrenador', titulo: 'Elegí con quién entrenar', recomendado: 'Recomendado para tu plan', sin: 'El primer turno con lugar, con quien esté.' },
  tituloServicio: 'Elegí cómo empezar', prefijoNota: 'Armado',
  campos: [{ id: 'tel', label: 'Teléfono (WhatsApp)', tipo: 'tel', auto: 'tel', req: true, err: 'Dejanos un teléfono para confirmarte el turno.' }],
  etiquetaNota: '¿Entrenaste antes? ¿Alguna lesión?', placeholderNota: 'Contanos aunque sea "nunca" o "hace años".',
  mensaje: (est, c) => 'Hola, soy ' + est.nombre + '. Quiero reservar «' + c.servicio.n + '»' + (c.pro ? ' con ' + c.pro.corto : '') + ' el ' + c.cuando + '. Mi teléfono: ' + (est.campos.tel || '-') + '.' + (est.nota ? ' ' + est.nota : ''),
  notaDemo: 'Demo: el turno no queda registrado hasta que lo confirme el gimnasio. La primera semana no lleva seña ni tarjeta.',
});
