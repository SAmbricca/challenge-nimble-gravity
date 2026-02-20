import type { Candidato, Posicion, PostulacionBody } from '../tipos/tipos';

const BASE_URL = 'https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net';

// Convierte el objeto de errores de la API en un mensaje legible
function parsearErrorApi(datos: unknown, estadoHttp: number): string {
  if (!datos || typeof datos !== 'object') {
    return `Error ${estadoHttp}`;
  }

  const cuerpo = datos as Record<string, unknown>;

  // Caso: { error: "Invalid body", details: { fieldErrors: { campo: ["msg"] } } }
  if (cuerpo.details && typeof cuerpo.details === 'object') {
    const detalles = cuerpo.details as Record<string, unknown>;

    const camposConError: string[] = [];

    // fieldErrors: { applicationId: ["applicationId is required"] }
    if (detalles.fieldErrors && typeof detalles.fieldErrors === 'object') {
      const erroresCampo = detalles.fieldErrors as Record<string, string[]>;
      for (const [campo, mensajes] of Object.entries(erroresCampo)) {
        if (Array.isArray(mensajes) && mensajes.length > 0) {
          camposConError.push(`• ${campo}: ${mensajes.join(', ')}`);
        }
      }
    }

    // formErrors: ["mensaje general"]
    if (Array.isArray(detalles.formErrors) && detalles.formErrors.length > 0) {
      detalles.formErrors.forEach((msg: unknown) => {
        if (typeof msg === 'string') camposConError.push(`• ${msg}`);
      });
    }

    if (camposConError.length > 0) {
      const tituloError = typeof cuerpo.error === 'string' ? cuerpo.error : `Error ${estadoHttp}`;
      return `${tituloError}:\n${camposConError.join('\n')}`;
    }
  }

  // Caso simple: { message: "..." } o { error: "..." }
  const mensajeSimple =
    (typeof cuerpo.message === 'string' && cuerpo.message) ||
    (typeof cuerpo.error === 'string' && cuerpo.error) ||
    (typeof cuerpo.detail === 'string' && cuerpo.detail);

  if (mensajeSimple) return mensajeSimple;

  return `Error ${estadoHttp}: ${JSON.stringify(datos)}`;
}

// Step 2: Obtener datos del candidato por email
export async function obtenerCandidato(email: string): Promise<Candidato> {
  const respuesta = await fetch(
    `${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`
  );

  const datos = await respuesta.json().catch(() => null);
  console.log('GET get-by-email →', respuesta.status, datos);

  if (!respuesta.ok) {
    throw new Error(parsearErrorApi(datos, respuesta.status));
  }

  return datos;
}

// Step 3: Obtener lista de posiciones abiertas
export async function obtenerPosiciones(): Promise<Posicion[]> {
  const respuesta = await fetch(`${BASE_URL}/api/jobs/get-list`);

  const datos = await respuesta.json().catch(() => null);
  console.log('GET get-list →', respuesta.status, datos);

  if (!respuesta.ok) {
    throw new Error(parsearErrorApi(datos, respuesta.status));
  }

  return datos;
}

// Step 5: Enviar postulación
export async function enviarPostulacion(body: PostulacionBody): Promise<{ ok: boolean }> {
  const respuesta = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const datos = await respuesta.json().catch(() => null);
  console.log('POST apply-to-job →', respuesta.status, datos);

  if (!respuesta.ok) {
    throw new Error(parsearErrorApi(datos, respuesta.status));
  }

  return datos;
}