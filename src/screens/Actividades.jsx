import { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Buscador from '../componentes/Buscador';
import BarraFiltros from '../componentes/BarraFiltros';
import TarjetaActividad from '../componentes/TarjetaActividad';
import { obtenerActividades } from '../services/actividades';
import { aulas } from '../services/repositorio';
import { quitarRepetidos } from '../utils/listas';

const Actividades = ({ navigation }) => {
  const [actividades, setActividades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [ambito, setAmbito] = useState('Todos');
  const [aula, setAula] = useState('Todos');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  // Recarga cada vez que se muestra la pantalla
  useEffect(() => {
    const quitarEscucha = navigation.addListener('focus', () => {
      cargarActividades();
    });
    return quitarEscucha;
  }, [navigation]);

  const cargarActividades = async () => {
    try {
      const datos = await obtenerActividades();
      setActividades(datos);
    } catch (error) {
      console.log('Error al cargar actividades:', error);
    } finally {
      setCargando(false);
    }
  };

  // Los ámbitos del filtro salen de las actividades que ya existen
  const ambitos = quitarRepetidos(actividades.map((a) => a.ambito));
  const filtrosActivos = [ambito, aula].filter((f) => f !== 'Todos').length;

  // Busca en la destreza y en el ámbito
  const actividadesFiltradas = actividades.filter((a) => {
    const texto = (a.destreza + ' ' + a.ambito).toLowerCase();
    const coincideTexto = texto.includes(busqueda.toLowerCase());
    const coincideAmbito = ambito === 'Todos' || a.ambito === ambito;
    const coincideAula = aula === 'Todos' || a.aula === aula;
    return coincideTexto && coincideAmbito && coincideAula;
  });

  if (cargando) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color={colores.verde} />
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      {/* Buscador + botón de filtros */}
      <View style={estilos.filaBusqueda}>
        <Buscador valor={busqueda} alCambiar={setBusqueda} placeholder="Buscar destreza o ámbito" />
        <TouchableOpacity
          style={[estilos.botonFiltros, filtrosActivos > 0 && estilos.botonFiltrosActivo]}
          onPress={() => setMostrarFiltros(!mostrarFiltros)}
        >
          <Ionicons name="options" size={22} color={colores.texto} />
          {filtrosActivos > 0 && <Text style={estilos.numeroFiltros}>{filtrosActivos}</Text>}
        </TouchableOpacity>
      </View>

      {mostrarFiltros && (
        <View style={estilos.panelFiltros}>
          <BarraFiltros titulo="Ámbito" opciones={ambitos} seleccionado={ambito} alSeleccionar={setAmbito} />
          <BarraFiltros titulo="Aula" opciones={aulas} seleccionado={aula} alSeleccionar={setAula} />
        </View>
      )}

      <Text style={estilos.contador}>
        {actividadesFiltradas.length} de {actividades.length} actividades
      </Text>

      <FlatList
        data={actividadesFiltradas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TarjetaActividad
            actividad={item}
            alPresionar={() => navigation.navigate('DetalleActividad', { actividad: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={estilos.vacio}>Aún no tienes actividades. Toca + para crear una 🧩</Text>
        }
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      <TouchableOpacity style={estilos.botonFlotante} onPress={() => navigation.navigate('NuevaActividad')}>
        <Ionicons name="add" size={32} color={colores.blanco} />
      </TouchableOpacity>
    </View>
  );
};

export default Actividades;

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
  filaBusqueda: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  botonFiltros: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 16,
    padding: 10,
    marginLeft: 8,
  },
  botonFiltrosActivo: {
    backgroundColor: colores.amarillo,
    borderColor: colores.amarillo,
  },
  numeroFiltros: {
    fontWeight: 'bold',
    color: colores.texto,
    marginLeft: 4,
  },
  panelFiltros: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 14,
    paddingBottom: 6,
    marginBottom: 12,
  },
  contador: {
    fontSize: 14,
    color: colores.gris,
    marginBottom: 10,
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
    backgroundColor: colores.verde,
    alignItems: 'center',
    justifyContent: 'center',
  },
});