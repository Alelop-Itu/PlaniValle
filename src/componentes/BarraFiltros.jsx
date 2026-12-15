import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';

// Grupo de botones para elegir una opción; bajan de línea si no caben
// sinTodos: en formularios no se muestra la opción "Todos"
const BarraFiltros = ({ titulo, opciones, seleccionado, alSeleccionar, sinTodos }) => {
  const todasLasOpciones = sinTodos ? opciones : ['Todos', ...opciones];

  return (
    <View style={estilos.contenedor}>
      {titulo ? <Text style={estilos.titulo}>{titulo}</Text> : null}

      <View style={estilos.opciones}>
        {todasLasOpciones.map((opcion) => (
          <TouchableOpacity
            key={opcion}
            style={[estilos.boton, opcion === seleccionado && estilos.botonActivo]}
            onPress={() => alSeleccionar(opcion)}
          >
            <Text style={estilos.textoBoton}>{opcion}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default BarraFiltros;

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: 8,
  },
  titulo: {
    fontSize: 15,
    fontFamily: fuentes.negrita,
    color: colores.texto,
    marginBottom: 4,
  },
  opciones: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  boton: {
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 18,
    paddingVertical: 4,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  botonActivo: {
    backgroundColor: colores.amarillo,
    borderColor: colores.amarillo,
  },
  textoBoton: {
    fontSize: 15,
    fontFamily: fuentes.media,
    color: colores.texto,
  },
});