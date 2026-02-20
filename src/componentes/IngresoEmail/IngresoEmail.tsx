import { useState } from 'react';
import estilos from './IngresoEmail.module.css';

interface PropsIngresoEmail {
  alConfirmar: (email: string) => void;
  cargando: boolean;
  error: string | null;
}

export default function IngresoEmail({ alConfirmar, cargando, error }: PropsIngresoEmail) {
  const [email, setEmail] = useState('');

  const manejarEnvio = () => {
    const emailLimpio = email.trim();
    if (!emailLimpio) return;
    if (!emailLimpio.includes('@')) return;
    alConfirmar(emailLimpio);
  };

  return (
    <div className={estilos.pantalla}>
      <div className={estilos.tarjeta}>
        <h1 className={estilos.titulo}>Nimble Gravity</h1>
        <p className={estilos.subtitulo}>Portal de Postulaciones</p>

        <div className={estilos.formulario}>
          <label htmlFor="campo-email" className={estilos.etiqueta}>
            Ingresá tu email de candidato
          </label>
          <input
            id="campo-email"
            type="email"
            className={estilos.campoTexto}
            placeholder="tu.email@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && manejarEnvio()}
            disabled={cargando}
            autoFocus
          />

          {error && (
            <div className={estilos.cajaError}>
              <strong>⚠️ Error al buscar candidato</strong>
              <p>No existe un candidato con ese mail</p>
            </div>
          )}

          <button
            className={estilos.boton}
            onClick={manejarEnvio}
            disabled={cargando || !email.includes('@')}
          >
            {cargando ? (
              <>
                <span className={estilos.spinner} /> Buscando...
              </>
            ) : (
              'Continuar →'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}