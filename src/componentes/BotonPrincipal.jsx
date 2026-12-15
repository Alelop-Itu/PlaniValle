import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';

// Botón redondeado; si cargando es true muestra el indicador y se desactiva
const BotonPrincipal = ({ texto, alPresionar, cargando, color }) => {
  return (
    <TouchableOpacity
      style={[estilos.boton, { backgroundColor: color || colores.amarillo }]}
      onPress={alPresionar}
      disabled={cargando}
    >
      {cargando ? (
        <ActivityIndicator color={colores.texto} />
      ) : (
        <Text style={estilos.texto}>{texto}</Text>
      )}
    </TouchableOpacity>
  );
};

export default BotonPrincipal;

const estilos = StyleSheet.create({
  boton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  texto: {
    fontSize: 19,
    fontFamily: fuentes.negrita,
    color: colores.texto,
  },
});