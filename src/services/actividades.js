import supabase from './supabase';
import { obtenerIdUsuaria } from './sesion';

// Banco de actividades: solo las de la docente conectada
export const obtenerActividades = async () => {
  const id = await obtenerIdUsuaria();
  const { data, error } = await supabase
    .from('actividades')
    .select('*')
    .eq('duena', id)
    .order('creadoEn', { ascending: false });

  if (error) throw error;
  return data;
};

// Actividades por lista de ids (las de una planificación, propias o compartidas)
export const obtenerActividadesPorIds = async (ids) => {
  if (ids.length === 0) {
    return [];
  }
  const { data, error } = await supabase.from('actividades').select('*').in('id', ids);
  if (error) throw error;
  return data;
};

export const crearActividad = async (datos) => {
  const { error } = await supabase.from('actividades').insert(datos);
  if (error) throw error;
};

export const actualizarActividad = async (id, datos) => {
  const { error } = await supabase.from('actividades').update(datos).eq('id', id);
  if (error) throw error;
};

export const eliminarActividad = async (id) => {
  const { error } = await supabase.from('actividades').delete().eq('id', id);
  if (error) throw error;
};