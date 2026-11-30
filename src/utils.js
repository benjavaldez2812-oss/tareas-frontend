export const STATUS = { pending: 'Pendiente', in_progress: 'En progreso', done: 'Hecha' };
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('es-AR', { timeZone: 'UTC' }) : 'Sin fecha');
