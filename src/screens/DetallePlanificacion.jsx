import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Etiqueta from '../componentes/Etiqueta';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { obtenerUsuariaActual } from '../services/sesion';
import { obtenerEnlaceArchivo, eliminarPlanificacion } from '../services/repositorio';

const DetallePlanificacion = ({ route, navigation }) => {
  const { planificacion } = route.params;

  const [usuaria, setUsuaria] = useState(null);
  const [abriendo, setAbriendo] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [confirmando, setConfirmando] = useState(false); // primer toque en "Eliminar"
  const [mensajeError, setMensajeError] = useState('');

  // Cargamos quién está conectada para saber si puede eliminar
  useEffect(() => {
    cargarUsuaria();
  }, []);

  const cargarUsuaria = async () => {
    try {
      const datos = await obtenerUsuariaActual();
      setUsuaria(datos);
    } catch (error) {
      console.log('Error al cargar usuaria:', error);
    }
  };

  const esPdf = planificacion.archivo ? planificacion.archivo.toLowerCase().endsWith('.pdf') : false;

  // Regla: elimina quien la subió o la administradora
  const puedeEliminar =
    usuaria !== null && (usuaria.id === planificacion.subidaPor || usuaria.rol === 'administradora');

  const abrirArchivo = async () => {
    setAbriendo(true);
    setMensajeError('');
    try {
      const enlace = await obtenerEnlaceArchivo(planificacion.archivoRuta);
      await Linking.openURL(enlace);
    } catch (error) {
      setMensajeError('No se pudo abrir el archivo');
    } finally {
      setAbriendo(false);
    }
  };

  const eliminar = async () => {
    // Primer toque: pide confirmación. Segundo toque: elimina.
    if (!confirmando) {
      setConfirmando(true);
      return;
    }

    setEliminando(true);
    setMensajeError('');
    try {
      await eliminarPlanificacion(planificacion);
      navigation.goBack();
    } catch (error) {
      setMensajeError('No se pudo eliminar');
    } finally {
      setEliminando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <Text style={estilos.titulo}>{planificacion.titulo}</Text>
      <Text style={estilos.gris}>Año lectivo {planificacion.anioLectivo}</Text>
      {planificacion.usuarias && (
        <Text style={estilos.gris}>Subida por: {planificacion.usuarias.nombre}</Text>
      )}

      <View style={estilos.etiquetas}>
        <Etiqueta texto={`Semana ${planificacion.semana}`} color={colores.amarillo} />
        <Etiqueta texto={planificacion.aula} color={colores.verde} />
        <Etiqueta texto={planificacion.turno} color={colores.celeste} />
      </View>

      {/* Archivo original */}
      <Text style={estilos.seccion}>Archivo original</Text>
      <View style={[estilos.tarjeta, estilos.filaArchivo]}>
        <Ionicons
          name={esPdf ? 'document-text' : 'document'}
          size={36}
          color={esPdf ? colores.coral : colores.celeste}
        />
        <View style={estilos.infoArchivo}>
          <Text style={estilos.nombreArchivo}>{planificacion.archivo}</Text>
          <Text style={estilos.gris}>{esPdf ? 'Documento PDF' : 'Documento de Word'}</Text>
        </View>
      </View>
      {planificacion.archivoRuta && (
        <View style={estilos.espacio}>
          <BotonPrincipal texto="Abrir archivo" alPresionar={abrirArchivo} cargando={abriendo} color={colores.celeste} />
        </View>
      )}

      {/* Texto de la planificación */}
      <Text style={estilos.seccion}>Contenido</Text>
      <View style={estilos.tarjeta}>
        <Text style={estilos.texto} selectable={true}>
          {planificacion.texto ? planificacion.texto : 'Sin texto'}
        </Text>
      </View>

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      {/* Eliminar: solo para quien la subió o la administradora */}
      {puedeEliminar && (
        <View style={estilos.espacioGrande}>
          <BotonPrincipal
            texto={confirmando ? '¿Seguro? Toca otra vez para eliminar' : 'Eliminar planificación'}
            alPresionar={eliminar}
            cargando={eliminando}
            color={colores.coral}
          />
          {confirmando && (
            <TouchableOpacity onPress={() => setConfirmando(false)}>
              <Text style={estilos.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
};

export default DetallePlanificacion;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.texto,
  },
  gris: {
    fontSize: 14,
    color: colores.gris,
    marginTop: 2,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  seccion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 20,
    marginBottom: 8,
  },
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 16,
  },
  filaArchivo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoArchivo: {
    flex: 1,
    marginLeft: 12,
  },
  nombreArchivo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colores.texto,
  },
  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: colores.texto,
  },
  espacio: {
    marginTop: 10,
  },
  espacioGrande: {
    marginTop: 28,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
  },
  cancelar: {
    color: colores.gris,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold',
  },
});