import { useState } from 'react';
import type { Posicion, Candidato, EstadoPostulacion } from '../../tipos/tipos';
import { enviarPostulacion } from '../../servicios/apiServicio';
import estilos from './TarjetaPosicion.module.css';

interface PropsTarjetaPosicion {
  posicion: Posicion;
  candidato: Candidato;
}

export default function TarjetaPosicion({ posicion, candidato }: PropsTarjetaPosicion) {
  const [urlRepositorio, setUrlRepositorio] = useState('');
  const [estadoPostulacion, setEstadoPostulacion] = useState<EstadoPostulacion>('inactivo');
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const manejarEnvio = async () => {
    if (!urlRepositorio.trim()) {
      setMensajeError('Por favor ingresá la URL de tu repositorio.');
      return;
    }
    if (!urlRepositorio.startsWith('https://github.com/')) {
      setMensajeError('La URL debe ser un repositorio de GitHub válido.');
      return;
    }

    setEstadoPostulacion('cargando');
    setMensajeError(null);

    try {
      await enviarPostulacion({
        uuid: candidato.uuid,
        jobId: posicion.id,
        candidateId: candidato.candidateId,
        applicationId: candidato.applicationId,
        repoUrl: urlRepositorio.trim(),
      });
      setEstadoPostulacion('exito');
    } catch (error) {
      setEstadoPostulacion('error');
      setMensajeError(error instanceof Error ? error.message : 'Error desconocido');
    }
  };

  const estaEnviando = estadoPostulacion === 'cargando';

  // Separa el mensaje en líneas para renderizar cada una
  const lineasError = mensajeError?.split('\n') ?? [];

  return (
    <div className={estilos.tarjeta}>
      <div className={estilos.encabezado}>
        <h3 className={estilos.titulo}>{posicion.title}</h3>
        <span className={estilos.idPosicion}>ID: {posicion.id}</span>
      </div>

      {estadoPostulacion === 'exito' ? (
        <div className={estilos.exitoso}>
          <span className={estilos.iconoExito}>✅</span>
          <p>¡Postulación enviada!</p>
        </div>
      ) : (
        <div className={estilos.formulario}>
          <label htmlFor={`repo-${posicion.id}`} className={estilos.etiqueta}>
            URL de tu repositorio GitHub
          </label>
          <input
            id={`repo-${posicion.id}`}
            type="url"
            className={estilos.campoTexto}
            placeholder="https://github.com/tu-usuario/tu-repo"
            value={urlRepositorio}
            onChange={(e) => setUrlRepositorio(e.target.value)}
            disabled={estaEnviando}
            onKeyDown={(e) => e.key === 'Enter' && manejarEnvio()}
          />

          {mensajeError && (
            <div className={estilos.cajaError}>
              {lineasError.map((linea, indice) => (
                <p key={indice} className={estilos.lineaError}>
                  {linea}
                </p>
              ))}
            </div>
          )}

          <button
            className={estilos.botonEnviar}
            onClick={manejarEnvio}
            disabled={estaEnviando}
          >
            {estaEnviando ? (
              <>
                <span className={estilos.spinnerPequeno} /> Enviando...
              </>
            ) : (
              'Submit'
            )}
          </button>
        </div>
      )}
    </div>
  );
}