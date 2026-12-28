/* Programas base que vienen con la app: se asignan a cualquier cliente desde
   su pestaña Programa y luego se ajustan en el editor. */

import { uid } from './util.js';
import { BIBLIOTECA } from './biblioteca.js';

/* rirs: RIR de cada una de las 5 semanas. */
function ej(ejercicio, series, reps, rirs, descanso, extra = {}) {
  const b = BIBLIOTECA[ejercicio];
  return {
    id: uid(), ejercicio, nombre: b.nombre, grupo: b.grupo, unidad: b.unidad, incremento: b.incremento,
    rol: 'normal', series, reps, rir: rirs[0], rirs, descanso, notas: '', ...extra,
  };
}

const BASICO = [3, 3, 2, 2, 1];
const AISLADO = [2, 2, 1, 1, 0];

/* Un top set y dos back off del mismo ejercicio. */
const topBackoff = (ejercicio, repsTop, repsBack, rirTop, descanso, notas) => [
  ej(ejercicio, 1, repsTop, rirTop, descanso, { rol: 'top', notas }),
  ej(ejercicio, 2, repsBack, BASICO, descanso - 30, { rol: 'backoff', notas: 'Baja en torno a un 10 % el peso del top set.' }),
];

const RAMPA = { extra: { desde: 3, mas: 1 } };

/* Torso / Pierna / Torso. Ningún ejercicio se repite entre los dos torsos: la
   sugerencia de carga busca por ejercicio y rol, y con rangos de reps distintos
   se mezclarían los dos días. */
export function programaTorsoPierna3() {
  return {
    id: uid(),
    nombre: 'Torso / Pierna / Torso · 3 días',
    descripcion: 'Dos días de torso y uno de pierna, con al menos un día de descanso entre sesiones (por ejemplo lunes, miércoles y viernes).',
    mesociclos: [{
      id: uid(),
      nombre: 'Mesociclo 1 · Base',
      foco: 'Semana 1 de tanteo: busca pesos que dejen las reps en reserva que marca. Press inclinado, sentadilla hack y remo T van con un top set y dos back off. Cada semana te acercas más al fallo: fíjate en el RIR que marca, porque baja. Desde el microciclo 3, una serie más en press banca plano, prensa y femoral.',
      semanas: 5,
      descarga: true,
      dias: [
        { id: uid(), nombre: 'Día 1 · Torso A', enfoque: 'Pecho · espalda · hombro · brazo', ejercicios: [
          ...topBackoff('press-inclinado-multipower', [5, 6], [6, 9], [2, 2, 1, 1, 1], 180, 'Haz 3 series de aproximación antes del top set. Coloca los topes de seguridad y apunta siempre el peso igual: con barra o solo los discos.'),
          ej('jalon-neutro', 3, [8, 10], BASICO, 120),
          ej('press-militar-mancuernas', 3, [8, 10], BASICO, 120),
          ej('remo-gironda', 3, [10, 12], BASICO, 90),
          ej('elevaciones-laterales-polea', 3, [12, 15], AISLADO, 60),
          ej('curl-polea', 2, [10, 12], AISLADO, 60),
          ej('extension-triceps-cuerda', 2, [10, 12], AISLADO, 60),
        ] },
        { id: uid(), nombre: 'Día 2 · Pierna', enfoque: 'Cuádriceps · femoral · glúteo · gemelo · core', ejercicios: [
          ...topBackoff('sentadilla-hack', [5, 6], [6, 9], [2, 2, 1, 1, 0], 210, 'Haz 3 series de aproximación antes del top set.'),
          ej('peso-muerto-rumano', 3, [8, 10], BASICO, 150, { notas: 'Baja hasta donde mantengas la espalda neutra.' }),
          ej('prensa-piernas', 2, [10, 12], BASICO, 120, RAMPA),
          ej('femoral-sentado', 3, [10, 12], AISLADO, 90, RAMPA),
          ej('extension-cuadriceps', 3, [12, 15], AISLADO, 75),
          ej('elevacion-talon-pie', 4, [10, 15], AISLADO, 60),
          ej('abdominales-crunch-polea', 2, [12, 15], AISLADO, 60),
        ] },
        { id: uid(), nombre: 'Día 3 · Torso B', enfoque: 'Espalda · pecho · hombro · brazo', ejercicios: [
          ...topBackoff('remo-t', [6, 8], [8, 10], [2, 2, 1, 1, 1], 150, 'Haz 2 series de aproximación. Si necesitas balancear el tronco, el peso va largo.'),
          ej('press-banca-multipower', 3, [8, 10], BASICO, 120, RAMPA),
          ej('jalon-pecho-polea', 3, [10, 12], BASICO, 90),
          ej('aperturas-polea', 3, [12, 15], AISLADO, 60),
          ej('elevaciones-laterales', 3, [12, 15], AISLADO, 60),
          ej('face-pull', 2, [15, 20], AISLADO, 60),
          ej('curl-biceps-mancuernas', 3, [8, 12], AISLADO, 60),
          ej('extension-triceps-unilateral', 3, [10, 15], AISLADO, 60),
        ] },
      ],
    }],
  };
}
