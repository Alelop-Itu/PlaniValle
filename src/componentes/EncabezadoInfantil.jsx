import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';

// Ilustración hecha solo con View e íconos: cielo, sol, nubes, lomas, bloques y lápices
const EncabezadoInfantil = () => {
  return (
    <View style={estilos.cielo}>
      {/* Nubes */}
      <View style={[estilos.nube, { top: 30, left: 70, width: 70 }]} />
      <View style={[estilos.nube, { top: 55, left: 190, width: 50 }]} />

      {/* Sol */}
      <Ionicons name="sunny" size={78} color={colores.amarillo} style={estilos.sol} />

      {/* Lomas (círculos enormes cortados por abajo) */}
      <View style={[estilos.loma, { left: -60, backgroundColor: colores.pastoClaro }]} />
      <View style={[estilos.loma, { left: 120, bottom: -95, backgroundColor: colores.pasto }]} />

      {/* Bloques ABC */}
      <View style={estilos.bloques}>
        <View style={[estilos.bloque, { backgroundColor: colores.morado, marginLeft: 14 }]}>
          <Text style={estilos.letra}>C</Text>
        </View>
        <View style={estilos.fila}>
          <View style={[estilos.bloque, { backgroundColor: colores.coral }]}>
            <Text style={estilos.letra}>A</Text>
          </View>
          <View style={[estilos.bloque, { backgroundColor: colores.azul }]}>
            <Text style={estilos.letra}>B</Text>
          </View>
        </View>
      </View>

      {/* Lápices inclinados */}
      <Ionicons name="pencil" size={44} color={colores.amarillo} style={[estilos.lapiz, { left: 125, transform: [{ rotate: '-30deg' }] }]} />
      <Ionicons name="pencil" size={44} color={colores.coral} style={[estilos.lapiz, { left: 200, bottom: 34, transform: [{ rotate: '-60deg' }] }]} />
    </View>
  );
};

export default EncabezadoInfantil;

const estilos = StyleSheet.create({
  cielo: {
    height: 170,
    backgroundColor: colores.cielo,
    overflow: 'hidden', // corta lo que sale del recuadro (lomas)
  },
  nube: {
    position: 'absolute',
    height: 22,
    borderRadius: 11,
    backgroundColor: colores.blanco,
  },
  sol: {
    position: 'absolute',
    top: 18,
    right: 18,
  },
  loma: {
    position: 'absolute',
    bottom: -110,
    width: 320,
    height: 170,
    borderRadius: 160,
  },
  bloques: {
    position: 'absolute',
    left: 30,
    bottom: 28,
  },
  fila: {
    flexDirection: 'row',
  },
  bloque: {
    width: 30,
    height: 30,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 1,
  },
  letra: {
    fontFamily: fuentes.titulo,
    fontSize: 16,
    color: colores.blanco,
  },
  lapiz: {
    position: 'absolute',
    bottom: 22,
  },
});