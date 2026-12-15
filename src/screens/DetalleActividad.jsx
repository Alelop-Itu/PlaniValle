import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Etiqueta from '../componentes/Etiqueta';
import TarjetaMomento from '../componentes/TarjetaMomento';
import FilaLista from '../componentes/FilaLista';
import VideoYoutube from '../componentes/VideoYoutube';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { eliminarActividad } from '../services/actividades';
import { momentos } from '../utils/momentos';
import { separarLineas } from '../utils/listas';

const DetalleActividad = ({ route, navigation }) => {
  const { actividad, soloLectura } = route.params;
  const [momentoElegido, setMomentoElegido] = useState(momentos[0]);
  const [confirmando, setConfirmando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  // Lápiz para editar (solo si la actividad es mía)
  useEffect(() => {
    if (!soloLectura) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={() => navigation.navigate('NuevaActividad', { actividad: actividad })}>
            <Ionicons name="create-outline" size={24} color={colores.texto} />
          </TouchableOpacity>
        ),
      });
    }
  }, []);

  const actividadesDelMomento = separarLineas(actividad[momentoElegido.clave]);
  const videoDelMomento = actividad[momentoElegido.campoVideo];

  const eliminar = async () => {
    if (!confirmando) {
      setConfirmando(true);
      return;
    }
    setEliminando(true);
    try {
      await eliminarActividad(actividad.id);
      navigation.goBack();
    } catch (error) {
      setMensajeError('No se pudo eliminar');
    } finally {
      setEliminando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <View style={estilos.encabezado}>
        <Text style={estilos.ambito}>{actividad.ambito}</Text>
        {actividad.aula ? <Etiqueta texto={actividad.aula} color={colores.celeste} /> : null}
      </View>
      <Text style={estilos.destreza}>{actividad.destreza}</Text>

      <Text style={estilos.seccion}>MOMENTOS</Text>
      <View style={estilos.filaMomentos}>
        {momentos.map((m) => (
          <TarjetaMomento
            key={m.clave}
            nombre={m.nombre}
            color={m.color}
            cantidad={separarLineas(actividad[m.clave]).length}
            activo={m.clave === momentoElegido.clave}
            alPresionar={() => setMomentoElegido(m)}
          />
        ))}
      </View>

      <Text style={estilos.seccion}>ACTIVIDADES DE {momentoElegido.nombre.toUpperCase()}</Text>
      {actividadesDelMomento.length === 0 && (
        <Text style={estilos.vacio}>Sin actividades en este momento</Text>
      )}
      {actividadesDelMomento.map((linea, posicion) => (
        <FilaLista key={posicion} texto={linea} color={momentoElegido.color} />
      ))}
      <VideoYoutube enlace={videoDelMomento} />

      <Text style={estilos.seccion}>RECURSOS</Text>
      <FilaLista icono="laptop-outline" titulo="Tecnológicos" texto={actividad.recursosTecnologicos} />
      <FilaLista icono="color-palette-outline" titulo="Materiales" texto={actividad.materiales} />
      <FilaLista icono="people-outline" titulo="Humanos" texto={actividad.recursosHumanos} />

      <Text style={estilos.seccion}>EVALUACIÓN</Text>
      <FilaLista icono="checkmark-circle-outline" titulo="Indicador" texto={actividad.indicador} />
      <FilaLista icono="eye-outline" titulo="Técnica" texto={actividad.tecnica} />
      <FilaLista icono="clipboard-outline" titulo="Instrumento" texto={actividad.instrumento} />

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      {/* Eliminar: solo si la actividad es mía */}
      {!soloLectura && (
        <View style={estilos.espacio}>
          <BotonPrincipal
            texto={confirmando ? '¿Seguro? Toca otra vez para eliminar' : 'Eliminar actividad'}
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

export default DetalleActividad;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ambito: {
    flex: 1,
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginRight: 8,
  },
  destreza: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.texto,
    lineHeight: 31,
    marginTop: 6,
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginTop: 26,
    marginBottom: 10,
  },
  filaMomentos: {
    flexDirection: 'row',
    marginHorizontal: -4,
  },
  vacio: {
    color: colores.gris,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  espacio: {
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