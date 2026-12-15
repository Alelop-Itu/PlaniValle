import supabase from './supabase';

// Lista de todas las usuarias
export const obtenerUsuarias = async () => {
  const { data, error } = await supabase.from('usuarias').select('*').order('nombre');
  if (error) throw error;
  return data;
};

// Pide a la función del servidor que cree la cuenta
export const crearUsuaria = async (datos) => {
  const { data, error } = await supabase.functions.invoke('crear-usuaria', { body: datos });
  if (error) throw error;
  if (data && data.error) throw new Error(data.error); // mensaje claro que devuelve la función
};