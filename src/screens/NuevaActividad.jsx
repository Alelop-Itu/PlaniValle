import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import CampoTexto from '../componentes/CampoTexto';
import BarraFiltros from '../componentes/BarraFiltros';
import BotonPrincipal from '../componentes/BotonPrincipal';
import EtiquetaMomento from '../componentes/EtiquetaMomento';
import { crearActividad, actualizarActividad } from '../services/actividades';
import { aulas } from '../services/repositorio';

// Sirve para crear y para editar:
// si recibe una actividad por route.params, se abre en modo edición
const NuevaActividad = ({ route, navigation }) => {
  const actividad = route.params ? route.params.actividad : undefined;
  const esEdicion = actividad !== undefined;

  // Valor inicial de cada campo: el de la actividad (si se edita) o el de por defecto
  const inicial = (campo, porDefecto = '') => {
    if (esEdicion) {
      return actividad[campo] || '';
    }
    return porDefecto;
  };

  const [ambito, setAmbito] = useState(inicial('ambito'));
  const [aula, setAula] = useState(inicial('aula', 'Inicial 1'));
  const [destreza, setDestreza] = useState(inicial('destreza'));
  const [inicio, setInicio] = useState(inicial('inicio'));
  const [videoInicio, setVideoInicio] = useState(inicial('videoInicio'));
  const [desarrollo, setDesarrollo] = useState(inicial('desarrollo'));
  const [videoDesarrollo, setVideoDesarrollo] = useState(inicial('videoDesarrollo'));
  const [cierre, setCierre] = useState(inicial('cierre'));
  const [videoCierre, setVideoCierre] = useState(inicial('videoCierre'));
  const [recursosTecnologicos, setRecursosTecnologicos] = useState(inicial('recursosTecnologicos'));
  const [materiales, setMateriales] = useState(inicial('materiales'));
  const [recursosHumanos, setRecursosHumanos] = useState(inicial('recursosHumanos', 'Estudiantes, Docentes'));
  const [indicador, setIndicador] = useState(inicial('indicador'));
  const [tecnica, setTecnica] = useState(inicial('tecnica', 'Observación'));
  const [instrumento, setInstrumento] = useState(inicial('instrumento', 'Lista de cotejo'));
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  // En modo edición cambiamos el título del encabezado
  useEffect(() => {
    if (esEdicion) {
      navigation.setOptions({ title: 'Editar actividad' });
    }
  }, []);

  const guardar = async () => {
    if (ambito.trim() === '' || destreza.trim() === '') {
      setMensajeError('Escribe el ámbito y la destreza');
      return;
    }

    setGuardando(true);
    setMensajeError('');

    const datos = {
      ambito: ambito.trim(),
      aula: aula,
      destreza: destreza.trim(),
      inicio: inicio.trim(),
      videoInicio: videoInicio.trim(),
      desarrollo: desarrollo.trim(),
      videoDesarrollo: videoDesarrollo.trim(),
      cierre: cierre.trim(),
      videoCierre: videoCierre.trim(),
      recursosTecnologicos: recursosTecnologicos.trim(),
      materiales: materiales.trim(),
      recursosHumanos: recursosHumanos.trim(),
      indicador: indicador.trim(),
      tecnica: tecnica.trim(),
      instrumento: instrumento.trim(),
    };

    try {
      if (esEdicion) {
        await actualizarActividad(actividad.id, datos);
        // Volvemos a la lista: el detalle abierto tiene los datos viejos
        navigation.popToTop();
      } else {
        await crearActividad(datos);
        navigation.goBack();
      }
    } catch (error) {
      console.log('Error al guardar actividad:', error);
      setMensajeError('No se pudo guardar. Intenta de nuevo');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <CampoTexto etiqueta="Ámbito" valor={ambito} alCambiar={setAmbito} placeholder="Ej: Relaciones lógico-matemáticas" />
      <BarraFiltros titulo="Aula" opciones={aulas} seleccionado={aula} alSeleccionar={setAula} sinTodos={true} />
      <CampoTexto
        etiqueta="Destreza"
        valor={destreza}
        alCambiar={setDestreza}
        placeholder="Ej: Identificar figuras geométricas básicas..."
        multilinea={true}
      />

      {/* Momentos: una actividad por línea + video opcional */}
      <Text style={estilos.seccion}>Actividades</Text>
      <Text style={estilos.ayuda}>Escribe una actividad por línea.</Text>

      <View style={estilos.bloque}>
        <EtiquetaMomento momento="inicio" />
        <CampoTexto etiqueta="Actividades" valor={inicio} alCambiar={setInicio} placeholder={'Observar las imágenes\nResponder preguntas'} multilinea={true} />
        <CampoTexto etiqueta="Video (opcional)" valor={videoInicio} alCambiar={setVideoInicio} placeholder="https://youtube.com/..." teclado="url" />
      </View>

      <View style={estilos.bloque}>
        <EtiquetaMomento momento="desarrollo" />
        <CampoTexto etiqueta="Actividades" valor={desarrollo} alCambiar={setDesarrollo} placeholder={'Observar el video\nIdentificar figuras'} multilinea={true} />
        <CampoTexto etiqueta="Video (opcional)" valor={videoDesarrollo} alCambiar={setVideoDesarrollo} placeholder="https://youtube.com/..." teclado="url" />
      </View>

      <View style={estilos.bloque}>
        <EtiquetaMomento momento="cierre" />
        <CampoTexto etiqueta="Actividades" valor={cierre} alCambiar={setCierre} placeholder={'Formar un círculo con plastilina'} multilinea={true} />
        <CampoTexto etiqueta="Video (opcional)" valor={videoCierre} alCambiar={setVideoCierre} placeholder="https://youtube.com/..." teclado="url" />
      </View>

      <Text style={estilos.seccion}>Recursos</Text>
      <CampoTexto etiqueta="Tecnológicos" valor={recursosTecnologicos} alCambiar={setRecursosTecnologicos} placeholder="Ej: Internet, flash" />
      <CampoTexto etiqueta="Materiales" valor={materiales} alCambiar={setMateriales} placeholder="Ej: Fichas de figuras geométricas" />
      <CampoTexto etiqueta="Humanos" valor={recursosHumanos} alCambiar={setRecursosHumanos} />

      <Text style={estilos.seccion}>Evaluación</Text>
      <CampoTexto etiqueta="Indicador de evaluación" valor={indicador} alCambiar={setIndicador} placeholder="Ej: Colorea los círculos" />
      <CampoTexto etiqueta="Técnica" valor={tecnica} alCambiar={setTecnica} />
      <CampoTexto etiqueta="Instrumento" valor={instrumento} alCambiar={setInstrumento} />

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <BotonPrincipal
        texto={esEdicion ? 'Guardar cambios' : 'Guardar actividad'}
        alPresionar={guardar}
        cargando={guardando}
        color={colores.verde}
      />
    </ScrollView>
  );
};

export default NuevaActividad;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 40,
  },
  seccion: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 10,
    marginBottom: 4,
  },
  ayuda: {
    fontSize: 13,
    color: colores.gris,
    marginBottom: 10,
  },
  bloque: {
    borderLeftWidth: 3,
    borderLeftColor: colores.borde,
    paddingLeft: 12,
    marginBottom: 8,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
});