import supabase from './supabase';

// Opciones fijas que usan varias pantallas
export const turnos = ['Matutino', 'Vespertino'];
export const aulas = ['Inicial 1', 'Inicial 2'];

// Devuelve todas las planificaciones con el nombre de quien las subió
export const obtenerPlanificaciones = async () => {
  const { data, error } = await supabase
    .from('repositorio')
    .select('*, usuarias(nombre)')
    .order('semana', { ascending: true });

  if (error) throw error;
  return data;
};

// Sube el archivo a Storage y guarda la planificación en la tabla
export const subirPlanificacion = async (datos, archivo) => {
  // Nombre único y sin caracteres raros: 1734300000000_mi_planificacion.pdf
  const nombreLimpio = archivo.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const ruta = `${Date.now()}_${nombreLimpio}`;

  // Leemos el archivo del celular como bytes
  const respuesta = await fetch(archivo.uri);
  const contenido = await respuesta.arrayBuffer();

  const { error: errorArchivo } = await supabase.storage
    .from('planificaciones')
    .upload(ruta, contenido, { contentType: archivo.mimeType });

  if (errorArchivo) throw errorArchivo;

  // subidaPor se llena solo en la base de datos (default auth.uid())
  const { error } = await supabase
    .from('repositorio')
    .insert({ ...datos, archivo: archivo.name, archivoRuta: ruta });

  if (error) throw error;
};

// Devuelve un enlace temporal (1 hora) para abrir el archivo
export const obtenerEnlaceArchivo = async (ruta) => {
  const { data, error } = await supabase.storage
    .from('planificaciones')
    .createSignedUrl(ruta, 3600);

  if (error) throw error;
  return data.signedUrl;
};

// Elimina la planificación y su archivo
export const eliminarPlanificacion = async (planificacion) => {
  const { error } = await supabase
    .from('repositorio')
    .delete()
    .eq('id', planificacion.id);

  if (error) throw error;

  if (planificacion.archivoRuta) {
    await supabase.storage.from('planificaciones').remove([planificacion.archivoRuta]);
  }
};