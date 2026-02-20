interface PropsEstadoCarga {
  cargando: boolean;
  error: string | null;
  textoCargando?: string;
}

export default function EstadoCarga({ cargando, error, textoCargando = 'Cargando...' }: PropsEstadoCarga) {
  if (cargando) {
    return (
      <div className="estado-contenedor">
        <div className="spinner" />
        <p>{textoCargando}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="estado-contenedor estado-error">
        <p>⚠️ Error al cargar</p>
      </div>
    );
  }

  return null;
}