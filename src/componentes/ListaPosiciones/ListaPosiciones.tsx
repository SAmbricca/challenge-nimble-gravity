import type { Candidato, Posicion } from '../../tipos/tipos';
import TarjetaPosicion from '../TarjetaPosicion/TarjetaPosicion';
import estilos from './ListaPosiciones.module.css';

interface PropsListaPosiciones {
  posiciones: Posicion[];
  candidato: Candidato;
}

export default function ListaPosiciones({ posiciones, candidato }: PropsListaPosiciones) {
  return (
    <div className={estilos.contenedor}>
      <p className={estilos.subtitulo}>
        Hola, <strong>{candidato.firstName} {candidato.lastName}</strong> — 
        seleccioná la posición a la que querés postularte:
      </p>
      <div className={estilos.lista}>
        {posiciones.map((posicion) => (
          <TarjetaPosicion
            key={posicion.id}
            posicion={posicion}
            candidato={candidato}
          />
        ))}
      </div>
    </div>
  );
}