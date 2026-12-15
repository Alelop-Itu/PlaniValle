import supabase from './supabase';

// Devuelve el perfil (nombre, rol...) de la usuaria conectada
export const obtenerUsuariaActual = async () => {
  const { data: datosAuth } = await supabase.auth.getUser();
  if (!datosAuth.user) {
    return null;
  }

  const { data, error } = await supabase
    .from('usuarias')
    .select('*')
    .eq('id', datosAuth.user.id)
    .single();

  if (error) throw error;
  return data;
};

// Cierra la sesión en el celular
export const cerrarSesion = async () => {
  await supabase.auth.signOut();
};