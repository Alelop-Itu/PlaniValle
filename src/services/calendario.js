import supabase from './supabase';
import { formatoFecha, hoy } from '../utils/fechas';

// Primer y último día del mes como texto
const rangoMes = (anio, mes) => {
  const ultimoDia = new Date(anio, mes + 1, 0).getDate(); // día 0 del mes siguiente = último del actual
  return { inicio: formatoFecha(anio, mes, 1), fin: formatoFecha(anio, mes, ultimoDia) };
};

export const obtenerFechasDelMes = async (anio, mes) => {
  const rango = rangoMes(anio, mes);
  const { data, error } = await supabase
    .from('fechas_especiales')
    .select('*')
    .gte('fecha', rango.inicio)
    .lte('fecha', rango.fin)
    .order('fecha');
  if (error) throw error;
  return data;
};

// Semanas que se cruzan con el mes
export const obtenerResponsablesDelMes = async (anio, mes) => {
  const rango = rangoMes(anio, mes);
  const { data, error } = await supabase
    .from('responsables')
    .select('*')
    .lte('fechaInicio', rango.fin)
    .gte('fechaFin', rango.inicio)
    .order('fechaInicio');
  if (error) throw error;
  return data;
};

// Próximas fechas desde hoy (para el Inicio)
export const obtenerProximasFechas = async (cantidad) => {
  const { data, error } = await supabase
    .from('fechas_especiales')
    .select('*')
    .gte('fecha', hoy())
    .order('fecha')
    .limit(cantidad);
  if (error) throw error;
  return data;
};

// Responsables de la semana actual (o null)
export const obtenerResponsablesDeHoy = async () => {
  const { data, error } = await supabase
    .from('responsables')
    .select('*')
    .lte('fechaInicio', hoy())
    .gte('fechaFin', hoy())
    .limit(1);
  if (error) throw error;
  return data.length > 0 ? data[0] : null;
};

export const crearFecha = async (datos) => {
  const { error } = await supabase.from('fechas_especiales').insert(datos);
  if (error) throw error;
};

export const crearResponsables = async (datos) => {
  const { error } = await supabase.from('responsables').insert(datos);
  if (error) throw error;
};

export const eliminarFecha = async (id) => {
  const { error } = await supabase.from('fechas_especiales').delete().eq('id', id);
  if (error) throw error;
};

export const eliminarResponsables = async (id) => {
  const { error } = await supabase.from('responsables').delete().eq('id', id);
  if (error) throw error;
};