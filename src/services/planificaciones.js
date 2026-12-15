import supabase from './supabase';
import { obtenerIdUsuaria } from './sesion';

// Mis planificaciones
export const obtenerMisPlanes = async () => {
  const id = await obtenerIdUsuaria();
  const { data, error } = await supabase
    .from('planificaciones')
    .select('*')
    .eq('duena', id)
    .order('semana', { ascending: false });

  if (error) throw error;
  return data;
};

// Planificaciones que otras compartieron conmigo (con el nombre de la autora)
export const obtenerPlanesCompartidos = async () => {
  const id = await obtenerIdUsuaria();
  const { data, error } = await supabase
    .from('planificaciones')
    .select('*, usuarias(nombre)')
    .contains('compartidaCon', [id])
    .order('semana', { ascending: false });

  if (error) throw error;
  return data;
};

export const crearPlan = async (datos) => {
  const { error } = await supabase.from('planificaciones').insert(datos);
  if (error) throw error;
};

export const actualizarPlan = async (id, datos) => {
  const { error } = await supabase.from('planificaciones').update(datos).eq('id', id);
  if (error) throw error;
};

export const eliminarPlan = async (id) => {
  const { error } = await supabase.from('planificaciones').delete().eq('id', id);
  if (error) throw error;
};

// Guarda con quiénes se comparte (lista de ids de usuarias)
export const compartirPlan = async (id, idsUsuarias) => {
  const { error } = await supabase
    .from('planificaciones')
    .update({ compartidaCon: idsUsuarias })
    .eq('id', id);

  if (error) throw error;
};