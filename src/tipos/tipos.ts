// Datos del candidato que devuelve el Step 2
export interface Candidato {
  uuid: string;
  candidateId: string;
  applicationId: string;
  firstName: string;
  lastName: string;
  email: string;
}

// GET Step 3
export interface Posicion {
  id: string;
  title: string;
}

// POST Step 5
export interface PostulacionBody {
  uuid: string;
  jobId: string;
  candidateId: string;
  applicationId: string;
  repoUrl: string;
}

// Estados posibles de una postulación por posición
export type EstadoPostulacion = 'inactivo' | 'cargando' | 'exito' | 'error';