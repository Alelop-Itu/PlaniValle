import supabase from './supabase';

// Id de la usuaria conectada (leído de la sesión guardada en el dispositivo)
export const obtenerIdUsuaria = async () => {
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    throw new Error('No hay sesión iniciada');
  }
  return data.session.user.id;
};

// Perfil completo (nombre, rol...) de la usuaria conectada
export const obtenerUsuariaActual = async () => {
  const id = await obtenerIdUsuaria();
  const { data, error } = await supabase.from('usuarias').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
};

// Todas las usuarias menos yo (para compartir)
export const obtenerOtrasUsuarias = async () => {
  const id = await obtenerIdUsuaria();
  const { data, error } = await supabase
    .from('usuarias')
    .select('id, nombre')
    .neq('id', id)
    .order('nombre');

  if (error) throw error;
  return data;
};

// Cierra la sesión en el dispositivo
export const cerrarSesion = async () => {
  await supabase.auth.signOut();
};