import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';

// Fila redondeada: círculo de color (o ícono) + título opcional + texto
// alPresionar: la fila se puede tocar | alQuitar: muestra una × a la derecha
const FilaLista = ({ texto, color, icono, titulo, alPresionar, alQuitar }) => {
  if (!texto) {
    return null;
  }

  // Si se puede tocar usamos TouchableOpacity; si no, una View normal
  const Contenedor = alPresionar ? TouchableOpacity : View;

  return (
    <Contenedor style={estilos.fila} onPress={alPresionar}>
      {icono ? (
        <Ionicons name={icono} size={20} color={colores.texto} />
      ) : (
        <View style={[estilos.circulo, { borderColor: color || colores.gris }]} />
      )}

      <View style={estilos.info}>
        {titulo ? <Text style={estilos.titulo}>{titulo}</Text> : null}
        <Text style={estilos.texto}>{texto}</Text>
      </View>

      {alQuitar ? (
        <TouchableOpacity onPress={alQuitar}>
          <Ionicons name="close-circle" size={22} color={colores.gris} />
        </TouchableOpacity>
      ) : null}
    </Contenedor>
  );
};

export default FilaLista;

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  circulo: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2.5,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  titulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    marginBottom: 2,
  },
  texto: {
    fontSize: 15,
    lineHeight: 21,
    color: colores.texto,
  },
});