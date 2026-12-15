import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import CampoTexto from '../componentes/CampoTexto';
import BarraFiltros from '../componentes/BarraFiltros';
import BotonPrincipal from '../componentes/BotonPrincipal';
import SelectorDias from '../componentes/SelectorDias';
import FilaLista from '../componentes/FilaLista';
import Buscador from '../componentes/Buscador';
import { crearPlan, actualizarPlan } from '../services/planificaciones';
import { obtenerActividades } from '../services/actividades';
import { turnos, aulas } from '../services/repositorio';
import { dias } from '../utils/dias';

// Sirve para crear y para editar. Una actividad por día.
const EditorPlanificacion = ({ route, navigation }) => {
  const plan = route.params ? route.params.plan : undefined;
  const esEdicion = plan !== undefined;

  const [semana, setSemana] = useState(esEdicion ? plan.semana.toString() : '');
  const [tema, setTema] = useState(esEdicion ? plan.tema || '' : '');
  const [turno, setTurno] = useState(esEdicion ? plan.turno : 'Matutino');
  const [aula, setAula] = useState(esEdicion ? plan.aula : 'Inicial 1');

  const [listas, setListas] = useState({
    lunes: esEdicion ? plan.lunes || [] : [],
    martes: esEdicion ? plan.martes || [] : [],
    miercoles: esEdicion ? plan.miercoles || [] : [],
    jueves: esEdicion ? plan.jueves || [] : [],
    viernes: esEdicion ? plan.viernes || [] : [],
  });
  const [diaElegido, setDiaElegido] = useState('lunes');

  const [actividades, setActividades] = useState([]);
  const [mostrarSelector, setMostrarSelector] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  // Ids del banco antes de ir a crear una actividad (para detectar la nueva)
  const [idsAntes, setIdsAntes] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  // Recarga el banco cada vez que se vuelve a esta pantalla
  useEffect(() => {
    if (esEdicion) {
      navigation.setOptions({ title: 'Editar planificación' });
    }
    const quitarEscucha = navigation.addListener('focus', () => {
      cargarActividades();
    });
    return quitarEscucha;
  }, [navigation]);

  // Cuando el banco cambia y veníamos de crear: asignamos la nueva al día
  useEffect(() => {
    if (idsAntes === null) {
      return;
    }
    const nueva = actividades.find((a) => !idsAntes.includes(a.id));
    if (nueva) {
      setListas({ ...listas, [diaElegido]: [nueva.id] });
    }
    setIdsAntes(null);
  }, [actividades]);

  const cargarActividades = async () => {
    try {
      const datos = await obtenerActividades();
      setActividades(datos);
    } catch (error) {
      console.log('Error al cargar actividades:', error);
    }
  };

  const idDelDia = listas[diaElegido][0];
  const actividadDelDia = actividades.find((a) => a.id === idDelDia);
  const nombreDia = dias.find((d) => d.clave === diaElegido).nombre;

  const elegir = (id) => {
    setListas({ ...listas, [diaElegido]: [id] });
    setMostrarSelector(false);
    setBusqueda('');
  };

  const quitar = () => {
    setListas({ ...listas, [diaElegido]: [] });
  };

  // Va al formulario de actividad; al volver, la nueva se asigna al día
  const crearNueva = () => {
    setIdsAntes(actividades.map((a) => a.id));
    setMostrarSelector(false);
    navigation.navigate('NuevaActividad');
  };

  const cambiarDia = (clave) => {
    setDiaElegido(clave);
    setMostrarSelector(false);
    setBusqueda('');
  };

  const disponibles = actividades.filter((a) => {
    const texto = (a.destreza + ' ' + a.ambito).toLowerCase();
    return a.id !== idDelDia && texto.includes(busqueda.toLowerCase());
  });

  const guardar = async () => {
    const numeroSemana = Number(semana);
    if (semana === '' || isNaN(numeroSemana) || numeroSemana < 1) {
      setMensajeError('Escribe un número de semana válido');
      return;
    }

    setGuardando(true);
    setMensajeError('');

    const datos = {
      semana: numeroSemana,
      tema: tema.trim(),
      turno: turno,
      aula: aula,
      ...listas,
    };

    try {
      if (esEdicion) {
        await actualizarPlan(plan.id, datos);
        navigation.popToTop();
      } else {
        await crearPlan(datos);
        navigation.goBack();
      }
    } catch (error) {
      console.log('Error al guardar planificación:', error);
      setMensajeError('No se pudo guardar. Intenta de nuevo');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      {/* Datos generales */}
      <View style={estilos.fila}>
        <View style={estilos.angosto}>
          <CampoTexto etiqueta="Semana" valor={semana} alCambiar={setSemana} placeholder="Ej: 5" teclado="numeric" />
        </View>
        <View style={estilos.ancho}>
          <CampoTexto etiqueta="Tema (opcional)" valor={tema} alCambiar={setTema} placeholder="Ej: Los útiles de aseo" />
        </View>
      </View>
      <BarraFiltros titulo="Turno" opciones={turnos} seleccionado={turno} alSeleccionar={setTurno} sinTodos={true} />
      <BarraFiltros titulo="Aula" opciones={aulas} seleccionado={aula} alSeleccionar={setAula} sinTodos={true} />

      {/* Días */}
      <Text style={estilos.seccion}>DÍAS</Text>
      <SelectorDias listas={listas} seleccionado={diaElegido} alSeleccionar={cambiarDia} />

      {/* Actividad del día */}
      <Text style={estilos.seccion}>ACTIVIDAD DEL {nombreDia.toUpperCase()}</Text>

      {actividadDelDia ? (
        <View style={estilos.elegida}>
          <Text style={estilos.ambito}>{actividadDelDia.ambito}</Text>
          <Text style={estilos.destreza}>{actividadDelDia.destreza}</Text>

          <View style={estilos.filaBotones}>
            <TouchableOpacity style={estilos.botonCambiar} onPress={() => setMostrarSelector(true)}>
              <Ionicons name="swap-horizontal" size={18} color={colores.texto} />
              <Text style={estilos.textoBoton}>Cambiar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilos.botonQuitar} onPress={quitar}>
              <Ionicons name="trash-outline" size={18} color={colores.blanco} />
              <Text style={estilos.textoQuitar}>Quitar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        !mostrarSelector && (
          // Día vacío: elegir del banco o crear una nueva
          <View style={estilos.filaBotones}>
            <TouchableOpacity style={estilos.botonOpcion} onPress={() => setMostrarSelector(true)}>
              <Ionicons name="albums-outline" size={26} color={colores.texto} />
              <Text style={estilos.textoOpcion}>Elegir del banco</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[estilos.botonOpcion, estilos.botonNueva]} onPress={crearNueva}>
              <Ionicons name="add-circle-outline" size={26} color={colores.texto} />
              <Text style={estilos.textoOpcion}>Crear nueva</Text>
            </TouchableOpacity>
          </View>
        )
      )}

      {/* Selector del banco */}
      {mostrarSelector && (
        <View style={estilos.selector}>
          <View style={estilos.filaSelector}>
            <Text style={estilos.tituloSelector}>Mi banco ({actividades.length})</Text>
            <TouchableOpacity onPress={() => setMostrarSelector(false)}>
              <Ionicons name="close" size={24} color={colores.texto} />
            </TouchableOpacity>
          </View>

          <View style={estilos.filaBusqueda}>
            <Buscador valor={busqueda} alCambiar={setBusqueda} placeholder="Buscar destreza o ámbito" />
          </View>

          {/* Por si no encuentra la que busca */}
          <FilaLista icono="create-outline" texto="Crear una actividad nueva" alPresionar={crearNueva} />

          {disponibles.map((a) => (
            <FilaLista
              key={a.id}
              icono="add-circle-outline"
              titulo={a.ambito}
              texto={a.destreza}
              alPresionar={() => elegir(a.id)}
            />
          ))}
        </View>
      )}

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <View style={estilos.espacio}>
        <BotonPrincipal
          texto={esEdicion ? 'Guardar cambios' : 'Guardar planificación'}
          alPresionar={guardar}
          cargando={guardando}
          color={colores.coral}
        />
      </View>
    </ScrollView>
  );
};

export default EditorPlanificacion;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 40,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  angosto: {
    width: '30%',
  },
  ancho: {
    width: '66%',
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginTop: 20,
    marginBottom: 10,
  },
  elegida: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    borderLeftWidth: 6,
    borderLeftColor: colores.verde,
    padding: 14,
  },
  ambito: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colores.gris,
    textTransform: 'uppercase',
  },
  destreza: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 2,
  },
  filaBotones: {
    flexDirection: 'row',
    marginTop: 12,
  },
  botonCambiar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colores.amarillo,
    borderRadius: 12,
    paddingVertical: 10,
    marginRight: 8,
  },
  botonQuitar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colores.coral,
    borderRadius: 12,
    paddingVertical: 10,
  },
  textoBoton: {
    fontWeight: 'bold',
    color: colores.texto,
    marginLeft: 6,
  },
  textoQuitar: {
    fontWeight: 'bold',
    color: colores.blanco,
    marginLeft: 6,
  },
  botonOpcion: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colores.celeste,
    borderRadius: 16,
    paddingVertical: 18,
    marginRight: 8,
  },
  botonNueva: {
    backgroundColor: colores.verde,
    marginRight: 0,
  },
  textoOpcion: {
    fontWeight: 'bold',
    color: colores.texto,
    marginTop: 6,
  },
  selector: {
    backgroundColor: colores.celeste,
    borderRadius: 16,
    padding: 12,
    marginTop: 10,
  },
  filaSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  tituloSelector: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colores.texto,
  },
  filaBusqueda: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  espacio: {
    marginTop: 24,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
  },
});