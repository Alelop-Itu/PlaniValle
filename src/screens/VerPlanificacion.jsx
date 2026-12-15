import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import Etiqueta from '../componentes/Etiqueta';
import SelectorDias from '../componentes/SelectorDias';
import TarjetaActividad from '../componentes/TarjetaActividad';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { eliminarPlan } from '../services/planificaciones';
import { obtenerActividadesPorIds } from '../services/actividades';
import { obtenerUsuariaActual } from '../services/sesion';
import { exportarPlanPdf } from '../services/exportar';
import { dias } from '../utils/dias';

const VerPlanificacion = ({ route, navigation }) => {
  const { plan, soloLectura } = route.params;
  const [actividades, setActividades] = useState([]);
  const [docente, setDocente] = useState(''); // nombre para el encabezado del PDF
  const [cargando, setCargando] = useState(true);
  const [diaElegido, setDiaElegido] = useState('lunes');
  const [exportando, setExportando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    if (!soloLectura) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={() => navigation.navigate('EditorPlanificacion', { plan: plan })}>
            <Ionicons name="create-outline" size={24} color={colores.texto} />
          </TouchableOpacity>
        ),
      });
    }
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      // Actividades de los 5 días
      let ids = [];
      dias.forEach((dia) => {
        ids = [...ids, ...(plan[dia.clave] || [])];
      });
      const datos = await obtenerActividadesPorIds(ids);
      setActividades(datos);

      // Nombre de la docente: la autora si es compartida, yo si es mía
      if (soloLectura && plan.usuarias) {
        setDocente(plan.usuarias.nombre);
      } else {
        const yo = await obtenerUsuariaActual();
        setDocente(yo ? yo.nombre : '');
      }
    } catch (error) {
      console.log('Error al cargar datos:', error);
    } finally {
      setCargando(false);
    }
  };

  const actividadDelDia = actividades.find((a) => a.id === (plan[diaElegido] || [])[0]);
  const nombreDia = dias.find((d) => d.clave === diaElegido).nombre;

  const exportar = async () => {
    setExportando(true);
    setMensajeError('');
    try {
      await exportarPlanPdf(plan, actividades, docente);
    } catch (error) {
      console.log('Error al exportar:', error);
      setMensajeError('No se pudo exportar. Si estás en el navegador, permite las ventanas emergentes.');
    } finally {
      setExportando(false);
    }
  };

  const eliminar = async () => {
    if (!confirmando) {
      setConfirmando(true);
      return;
    }
    setEliminando(true);
    try {
      await eliminarPlan(plan.id);
      navigation.goBack();
    } catch (error) {
      console.log('Error al eliminar planificación:', error);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      {/* Encabezado */}
      <Text style={estilos.semana}>SEMANA {plan.semana}</Text>
      <Text style={estilos.tema}>{plan.tema ? plan.tema : `Semana ${plan.semana}`}</Text>
      {soloLectura && plan.usuarias ? (
        <Text style={estilos.autora}>Compartida por {plan.usuarias.nombre}</Text>
      ) : null}
      <View style={estilos.etiquetas}>
        <Etiqueta texto={plan.aula} color={colores.celeste} />
        <Etiqueta texto={plan.turno} color={colores.blanco} />
      </View>

      {/* Exportar */}
      <View style={estilos.espacioChico}>
        <BotonPrincipal
          texto="📄 Exportar PDF"
          alPresionar={exportar}
          cargando={exportando || cargando}
          color={colores.verde}
        />
      </View>
      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      {/* Días */}
      <Text style={estilos.seccion}>DÍAS</Text>
      <SelectorDias listas={plan} seleccionado={diaElegido} alSeleccionar={setDiaElegido} />

      {/* Actividad del día */}
      <Text style={estilos.seccion}>ACTIVIDAD DEL {nombreDia.toUpperCase()}</Text>
      {cargando ? (
        <ActivityIndicator color={colores.coral} />
      ) : actividadDelDia ? (
        <TarjetaActividad
          actividad={actividadDelDia}
          alPresionar={() =>
            navigation.navigate('DetalleActividad', { actividad: actividadDelDia, soloLectura: soloLectura })
          }
        />
      ) : (
        <Text style={estilos.vacio}>Sin actividad este día</Text>
      )}

      {/* Compartir y eliminar: solo si es mía */}
      {!soloLectura && (
        <View style={estilos.espacio}>
          <BotonPrincipal
            texto="👥 Compartir"
            alPresionar={() => navigation.navigate('CompartirPlanificacion', { plan: plan })}
            color={colores.celeste}
          />
          <View style={estilos.separador} />
          <BotonPrincipal
            texto={confirmando ? '¿Seguro? Toca otra vez para eliminar' : 'Eliminar planificación'}
            alPresionar={eliminar}
            cargando={eliminando}
            color={colores.coral}
          />
          {confirmando && (
            <TouchableOpacity onPress={() => setConfirmando(false)}>
              <Text style={estilos.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
};

export default VerPlanificacion;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  semana: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.coral,
    letterSpacing: 1,
  },
  tema: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 4,
  },
  autora: {
    fontSize: 14,
    color: colores.gris,
    marginTop: 2,
  },
  etiquetas: {
    flexDirection: 'row',
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 10,
  },
  vacio: {
    color: colores.gris,
    fontStyle: 'italic',
  },
  espacioChico: {
    marginTop: 14,
  },
  espacio: {
    marginTop: 28,
  },
  separador: {
    height: 10,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  cancelar: {
    color: colores.gris,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold',
  },
});