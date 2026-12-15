import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Etiqueta from './Etiqueta';

// Tarjeta compacta de la lista; al tocarla abre el detalle
const TarjetaActividad = ({ actividad, alPresionar }) => {
  const tieneVideo = actividad.videoInicio || actividad.videoDesarrollo || actividad.videoCierre;

  return (
    <TouchableOpacity style={estilos.tarjeta} onPress={alPresionar}>
      <View style={estilos.franja} />

      <View style={estilos.info}>
        <Text style={estilos.ambito} numberOfLines={1}>{actividad.ambito}</Text>
        <Text style={estilos.destreza} numberOfLines={2}>{actividad.destreza}</Text>

        <View style={estilos.etiquetas}>
          {actividad.aula ? <Etiqueta texto={actividad.aula} color={colores.celeste} /> : null}
          {tieneVideo ? <Etiqueta texto="▶ Video" color={colores.coral} /> : null}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={22} color={colores.gris} />
    </TouchableOpacity>
  );
};

export default TarjetaActividad;

const estilos = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  franja: {
    width: 6,
    alignSelf: 'stretch',
    borderRadius: 3,
    backgroundColor: colores.verde,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  ambito: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colores.gris,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  destreza: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 2,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});