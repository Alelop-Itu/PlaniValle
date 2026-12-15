import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colores from '../styles/colores';

// Tarjeta de un momento; la elegida se marca con borde de su color
const TarjetaMomento = ({ nombre, cantidad, color, activo, alPresionar }) => {
  return (
    <TouchableOpacity
      style={[estilos.tarjeta, activo && { borderColor: color }]}
      onPress={alPresionar}
    >
      <Text style={estilos.cantidad}>
        {cantidad} {cantidad === 1 ? 'actividad' : 'actividades'}
      </Text>
      <Text style={estilos.nombre}>{nombre}</Text>
      <View style={[estilos.barra, { backgroundColor: color }]} />
    </TouchableOpacity>
  );
};

export default TarjetaMomento;

const estilos = StyleSheet.create({
  tarjeta: {
    flex: 1, // las 3 tarjetas se reparten el ancho por igual
    backgroundColor: colores.blanco,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colores.blanco, // invisible hasta que se elige
    padding: 12,
    marginHorizontal: 4,
  },
  cantidad: {
    fontSize: 11,
    color: colores.gris,
  },
  nombre: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 2,
  },
  barra: {
    width: '60%',
    height: 4,
    borderRadius: 2,
    marginTop: 10,
  },
});