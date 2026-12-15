import { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import FilaLista from '../componentes/FilaLista';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { obtenerOtrasUsuarias } from '../services/sesion';
import { compartirPlan } from '../services/planificaciones';

const CompartirPlanificacion = ({ route, navigation }) => {
  const { plan } = route.params;
  const [usuarias, setUsuarias] = useState([]);
  const [seleccionadas, setSeleccionadas] = useState(plan.compartidaCon || []); // ids marcados
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    cargarUsuarias();
  }, []);

  const cargarUsuarias = async () => {
    try {
      const datos = await obtenerOtrasUsuarias();
      setUsuarias(datos);
    } catch (error) {
      console.log('Error al cargar usuarias:', error);
    } finally {
      setCargando(false);
    }
  };

  // Marca o desmarca una docente
  const alternar = (id) => {
    if (seleccionadas.includes(id)) {
      setSeleccionadas(seleccionadas.filter((x) => x !== id));
    } else {
      setSeleccionadas([...seleccionadas, id]);
    }
  };

  const guardar = async () => {
    setGuardando(true);
    setMensajeError('');
    try {
      await compartirPlan(plan.id, seleccionadas);
      navigation.popToTop(); // volvemos a la lista con los datos al día
    } catch (error) {
      console.log('Error al compartir:', error);
      setMensajeError('No se pudo compartir. Intenta de nuevo');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <Text style={estilos.ayuda}>
        Las docentes marcadas podrán ver esta planificación, pero no editarla.
      </Text>

      <Text style={estilos.seccion}>DOCENTES</Text>
      {cargando ? (
        <ActivityIndicator color={colores.coral} />
      ) : (
        usuarias.map((u) => (
          <FilaLista
            key={u.id}
            icono={seleccionadas.includes(u.id) ? 'checkbox' : 'square-outline'}
            texto={u.nombre}
            alPresionar={() => alternar(u.id)}
          />
        ))
      )}

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <View style={estilos.espacio}>
        <BotonPrincipal
          texto={`Guardar (${seleccionadas.length} seleccionadas)`}
          alPresionar={guardar}
          cargando={guardando}
          color={colores.celeste}
        />
      </View>
    </ScrollView>
  );
};

export default CompartirPlanificacion;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  ayuda: {
    fontSize: 14,
    color: colores.gris,
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginTop: 20,
    marginBottom: 10,
  },
  espacio: {
    marginTop: 20,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
  },
});