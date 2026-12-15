import { View, Text, StyleSheet } from 'react-native';
import colores from '../styles/colores';

// Texto y color de cada momento
const datosMomento = {
  inicio: { texto: 'Momento de inicio', color: colores.coral },
  desarrollo: { texto: 'Momento de desarrollo', color: colores.celeste },
  cierre: { texto: 'Momento de cierre', color: colores.amarillo },
};

const EtiquetaMomento = ({ momento }) => {
  const dato = datosMomento[momento];

  return (
    <View style={[estilos.etiqueta, { backgroundColor: dato.color }]}>
      <Text style={estilos.texto}>{dato.texto}</Text>
    </View>
  );
};

export default EtiquetaMomento;

const estilos = StyleSheet.create({
  etiqueta: {
    alignSelf: 'flex-start', // ocupa solo el ancho del texto
    paddingVertical: 6,
    paddingLeft: 12,
    paddingRight: 20,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    borderTopRightRadius: 20, // lado derecho redondeado, parecido a la flecha
    borderBottomRightRadius: 20,
    marginBottom: 10,
  },
  texto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colores.texto,
  },
});