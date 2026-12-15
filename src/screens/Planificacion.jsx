import { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import TarjetaPlan from '../componentes/TarjetaPlan';
import BarraFiltros from '../componentes/BarraFiltros';
import { obtenerMisPlanes, obtenerPlanesCompartidos } from '../services/planificaciones';

const vistas = ['Mis planificaciones', 'Compartidas conmigo'];

const Planificacion = ({ navigation }) => {
  const [vista, setVista] = useState(vistas[0]);
  const [misPlanes, setMisPlanes] = useState([]);
  const [compartidos, setCompartidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const quitarEscucha = navigation.addListener('focus', () => {
      cargarPlanes();
    });
    return quitarEscucha;
  }, [navigation]);

  const cargarPlanes = async () => {
    try {
      const mios = await obtenerMisPlanes();
      const deOtras = await obtenerPlanesCompartidos();
      setMisPlanes(mios);
      setCompartidos(deOtras);
    } catch (error) {
      console.log('Error al cargar planificaciones:', error);
    } finally {
      setCargando(false);
    }
  };

  const esMia = vista === vistas[0];
  const lista = esMia ? misPlanes : compartidos;

  if (cargando) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color={colores.coral} />
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      {/* Selector de vista: reutilizamos BarraFiltros */}
      <BarraFiltros titulo="" opciones={vistas} seleccionado={vista} alSeleccionar={setVista} sinTodos={true} />

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TarjetaPlan
            plan={item}
            autora={esMia ? null : item.usuarias ? item.usuarias.nombre : 'Otra docente'}
            alPresionar={() => navigation.navigate('VerPlanificacion', { plan: item, soloLectura: !esMia })}
          />
        )}
        ListEmptyComponent={
          <Text style={estilos.vacio}>
            {esMia
              ? 'Aún no tienes planificaciones. Toca + para crear la primera 📋'
              : 'Nadie ha compartido planificaciones contigo todavía 👥'}
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      {/* Solo se crean planificaciones en "Mis planificaciones" */}
      {esMia && (
        <TouchableOpacity style={estilos.botonFlotante} onPress={() => navigation.navigate('EditorPlanificacion')}>
          <Ionicons name="add" size={32} color={colores.blanco} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Planificacion;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 16,
  },
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vacio: {
    textAlign: 'center',
    color: colores.gris,
    marginTop: 40,
    fontSize: 15,
  },
  botonFlotante: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
});