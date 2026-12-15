import { View, Text, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';

// Pastilla pequeña de color con texto (semana, aula, turno...)
const Etiqueta = ({ texto, color }) => {
  return (
    <View style={[estilos.etiqueta, { backgroundColor: color || colores.celeste }]}>
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
};

export default Etiqueta;

const estilos = StyleSheet.create({
  etiqueta: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 6,
    marginTop: 6,
  },
  texto: {
    fontSize: 13,
    fontFamily: fuentes.negrita,
    color: colores.texto,
  },
});