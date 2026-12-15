import supabase from './supabase';

// Opciones fijas que usan varias pantallas
export const turnos = ['Matutino', 'Vespertino'];
export const aulas = ['Inicial 1', 'Inicial 2'];

// Devuelve todas las planificaciones del repositorio, ordenadas por semana
export const obtenerPlanificaciones = async () => {
  const { data, error } = await supabase
    .from('repositorio')
    .select('*')
    .order('semana', { ascending: true });

  if (error) throw error;
  return data;
};