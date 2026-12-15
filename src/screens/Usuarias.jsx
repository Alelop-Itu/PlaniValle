import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import FilaLista from '../componentes/FilaLista';
import { obtenerUsuarias } from '../services/usuarias';

const Usuarias = ({ navigation }) => {
  const [usuarias, setUsuarias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const quitarEscucha = navigation.addListener('focus', () => {
      cargar();
    });
    return quitarEscucha;
  }, [navigation]);

  const cargar = async () => {
    try {
      setUsuarias(await obtenerUsuarias());
    } catch (error) {
      console.log('Error al cargar usuarias:', error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.seccion}>CUENTAS ({usuarias.length})</Text>
        {cargando ? (
          <ActivityIndicator color={colores.coral} />
        ) : (
          usuarias.map((u) => (
            <FilaLista
              key={u.id}
              icono={u.rol === 'administradora' ? 'shield-checkmark-outline' : 'person-outline'}
              titulo={u.rol === 'administradora' ? 'Administradora' : 'Docente'}
              texto={`${u.nombre} · ${u.correo}`}
            />
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={estilos.botonFlotante} onPress={() => navigation.navigate('NuevaUsuaria')}>
        <Ionicons name="person-add" size={26} color={colores.blanco} />
      </TouchableOpacity>
    </View>
  );
};

export default Usuarias;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 90,
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginBottom: 10,
  },
  botonFlotante: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.morado,
    alignItems: 'center',
    justifyContent: 'center',
  },
});