import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import { dias } from '../utils/dias';

// listas: objeto con un arreglo por día, ej: { lunes: [4, 7], martes: [] ... }
const SelectorDias = ({ listas, seleccionado, alSeleccionar }) => {
  return (
    <View style={estilos.fila}>
      {dias.map((dia) => {
        const cantidad = (listas[dia.clave] || []).length;
        const activo = dia.clave === seleccionado;

        return (
          <TouchableOpacity
            key={dia.clave}
            style={[estilos.dia, activo && estilos.diaActivo]}
            onPress={() => alSeleccionar(dia.clave)}
          >
            <Text style={estilos.nombre}>{dia.corto}</Text>
            <Text style={estilos.cantidad}>{cantidad}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default SelectorDias;

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    marginHorizontal: -3,
  },
  dia: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderRadius: 14,
    paddingVertical: 10,
    marginHorizontal: 3,
  },
  diaActivo: {
    backgroundColor: colores.amarillo,
  },
  nombre: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colores.texto,
  },
  cantidad: {
    fontSize: 12,
    color: colores.texto,
    marginTop: 2,
  },
});