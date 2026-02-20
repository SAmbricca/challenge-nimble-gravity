import { useState } from 'react';
import type { Candidato, Posicion } from './tipos/tipos';
import { obtenerCandidato, obtenerPosiciones } from './servicios/apiServicio';
import IngresoEmail from './componentes/IngresoEmail/IngresoEmail';
import ListaPosiciones from './componentes/ListaPosiciones/ListaPosiciones';
import EstadoCarga from './componentes/EstadoCarga/EstadoCarga';
import estilos from './App.module.css';

export default function App() {
  // Pantalla 1 - ingreso email
  const [cargandoInicio, setCargandoInicio] = useState(false);
  const [errorInicio, setErrorInicio] = useState<string | null>(null);

  // Pantalla 2 - app
  const [candidato, setCandidato] = useState<Candidato | null>(null);
  const [posiciones, setPosiciones] = useState<Posicion[]>([]);
  const [cargandoPosiciones, setCargandoPosiciones] = useState(false);
  const [errorPosiciones, setErrorPosiciones] = useState<string | null>(null);

  // Se ejecuta cuando el usuario confirma su email
  const manejarConfirmacionEmail = async (email: string) => {
    try {
      setCargandoInicio(true);
      setErrorInicio(null);

      // Primero buscamos al candidato con el email ingresado
      const datosCandidato = await obtenerCandidato(email);
      setCandidato(datosCandidato);

      // Una vez que tenemos al candidato, cargamos las posiciones
      setCargandoPosiciones(true);
      const listaPosiciones = await obtenerPosiciones();
      setPosiciones(listaPosiciones);
    } catch (err) {
      if (!candidato) {
        setErrorInicio(err instanceof Error ? err.message : 'Error al buscar el candidato');
      } else {
        setErrorPosiciones(err instanceof Error ? err.message : 'Error al cargar posiciones');
      }
    } finally {
      setCargandoInicio(false);
      setCargandoPosiciones(false);
    }
  };

  // Pantalla 1:
  if (!candidato) {
    return (
      <IngresoEmail
        alConfirmar={manejarConfirmacionEmail}
        cargando={cargandoInicio}
        error={errorInicio}
      />
    );
  }

  // Pantalla 2:
  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <h1 className={estilos.titulo}>Posiciones Disponibles</h1>
        <p className={estilos.subtitulo}>Nimble Gravity — Portal de Postulaciones</p>
      </header>

      <main className={estilos.contenido}>
        <EstadoCarga
          cargando={cargandoPosiciones}
          error={errorPosiciones}
          textoCargando="Cargando posiciones disponibles..."
        />

        {!cargandoPosiciones && !errorPosiciones && posiciones.length > 0 && (
          <ListaPosiciones posiciones={posiciones} candidato={candidato} />
        )}

        {!cargandoPosiciones && !errorPosiciones && posiciones.length === 0 && (
          <p className={estilos.sinResultados}>No hay posiciones disponibles en este momento.</p>
        )}
      </main>
    </div>
  );
}