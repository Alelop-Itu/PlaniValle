import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import fuentes from '../styles/fuentes';
import EncabezadoInfantil from '../componentes/EncabezadoInfantil';
import { obtenerUsuariaActual, cerrarSesion } from '../services/sesion';
import { obtenerProximasFechas, obtenerResponsablesDeHoy } from '../services/calendario';
import { obtenerPlanesCompartidos } from '../services/planificaciones';
import { fechaCorta } from '../utils/fechas';

// Accesos con su color fuerte (ícono) y su pastel (fondo)
const modulos = [
  { pantalla: 'Repositorio', nombre: 'Repositorio', icono: 'folder-open-outline', color: colores.coral, fondo: colores.coralClaro },
  { pantalla: 'Actividades', nombre: 'Actividades', icono: 'extension-puzzle-outline', color: colores.verde, fondo: colores.verdeClaro },
  { pantalla: 'Planificacion', nombre: 'Planificar', icono: 'clipboard-outline', color: colores.azul, fondo: colores.celesteClaro },
  { pantalla: 'Calendario', nombre: 'Calendario', icono: 'calendar-outline', color: colores.morado, fondo: colores.moradoClaro },
];

const Inicio = ({ navigation }) => {
  const [usuaria, setUsuaria] = useState(null);
  const [responsables, setResponsables] = useState(null);
  const [proximas, setProximas] = useState([]);
  const [compartidos, setCompartidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const quitarEscucha = navigation.addListener('focus', () => {
      cargar();
    });
    return quitarEscucha;
  }, [navigation]);

  const cargar = async () => {
    try {
      setUsuaria(await obtenerUsuariaActual());
      setResponsables(await obtenerResponsablesDeHoy());
      setProximas(await obtenerProximasFechas(3));
      const deOtras = await obtenerPlanesCompartidos();
      setCompartidos(deOtras.slice(0, 3));
    } catch (error) {
      console.log('Error al cargar inicio:', error);
    } finally {
      setCargando(false);
    }
  };

  const salir = async () => {
    await cerrarSesion();
    navigation.replace('Login');
  };

  const primerNombre = usuaria ? usuaria.nombre.split(' ')[0] : '';

  if (cargando) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color={colores.coral} />
      </View>
    );
  }

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* Ilustración + botón de salir encima */}
      <View>
        <EncabezadoInfantil />
        <TouchableOpacity style={estilos.botonSalir} onPress={salir}>
          <Ionicons name="log-out-outline" size={22} color={colores.texto} />
        </TouchableOpacity>
      </View>

      <View style={estilos.contenido}>
        <Text style={estilos.marca}>PlaniValle</Text>
        <Text style={estilos.saludo}>¡Hola, {primerNombre}!</Text>

        {/* Semana actual */}
        <View style={estilos.tarjetaSemana}>
          <View style={estilos.circuloSemana}>
            <Ionicons name="calendar" size={24} color={colores.coral} />
          </View>
          <View style={estilos.infoSemana}>
            <Text style={estilos.textoChico}>Semana actual</Text>
            <Text style={estilos.textoSemana}>
              {responsables
                ? `${fechaCorta(responsables.fechaInicio)} al ${fechaCorta(responsables.fechaFin)}`
                : 'Sin semana asignada'}
            </Text>
            <Text style={estilos.textoChico}>
              👥 Responsables: {responsables ? responsables.docentes : 'por asignar'}
            </Text>
          </View>
        </View>

        {/* Módulos */}
        <View style={estilos.grilla}>
          {modulos.map((m) => (
            <TouchableOpacity
              key={m.pantalla}
              style={[estilos.modulo, { backgroundColor: m.fondo }]}
              onPress={() => navigation.navigate(m.pantalla)}
            >
              <Ionicons name={m.icono} size={32} color={m.color} />
              <Text style={estilos.nombreModulo}>{m.nombre}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Solo la administradora ve este botón */}
        {usuaria && usuaria.rol === 'administradora' && (
          <TouchableOpacity style={estilos.botonUsuarias} onPress={() => navigation.navigate('Usuarias')}>
            <Ionicons name="people-circle-outline" size={24} color={colores.texto} />
            <Text style={estilos.textoBotonUsuarias}>Administrar usuarias</Text>
          </TouchableOpacity>
        )}

        {/* Fechas especiales */}
        <View style={estilos.tarjeta}>
          <View style={estilos.tituloTarjeta}>
            <Ionicons name="star" size={18} color={colores.coral} />
            <Text style={estilos.textoTitulo}>Fechas especiales</Text>
          </View>
          {proximas.length === 0 && <Text style={estilos.vacio}>No hay fechas próximas</Text>}
          {proximas.map((f, posicion) => (
            <View key={f.id} style={estilos.filaDato}>
              <View style={[estilos.chip, { backgroundColor: posicion % 2 === 0 ? colores.coralClaro : colores.moradoClaro }]}>
                <Text style={estilos.textoChip}>{fechaCorta(f.fecha)}</Text>
              </View>
              <Text style={estilos.textoDato}>{f.nombre}</Text>
            </View>
          ))}
        </View>

        {/* Compartido conmigo */}
        <View style={estilos.tarjeta}>
          <View style={estilos.tituloTarjeta}>
            <Ionicons name="people" size={18} color={colores.azul} />
            <Text style={estilos.textoTitulo}>Compartido conmigo</Text>
          </View>
          {compartidos.length === 0 && <Text style={estilos.vacio}>Nada compartido todavía</Text>}
          {compartidos.map((p) => (
            <TouchableOpacity
              key={p.id}
              style={estilos.filaDato}
              onPress={() => navigation.navigate('VerPlanificacion', { plan: p, soloLectura: true })}
            >
              <Text style={estilos.textoDato}>
                {p.tema ? p.tema : `Planificación semana ${p.semana}`}
                <Text style={estilos.autora}> · {p.usuarias ? p.usuarias.nombre : 'Otra docente'}</Text>
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botón principal */}
        <TouchableOpacity style={estilos.botonNueva} onPress={() => navigation.navigate('EditorPlanificacion')}>
          <Ionicons name="add-circle" size={24} color={colores.blanco} />
          <Text style={estilos.textoBotonNueva}>Nueva planificación</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonSalir: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: colores.blanco,
    borderRadius: 18,
    padding: 7,
  },
  contenido: {
    padding: 20,
  },
  marca: {
    fontFamily: fuentes.negrita,
    fontSize: 15,
    color: colores.coral,
  },
  saludo: {
    fontFamily: fuentes.titulo,
    fontSize: 30,
    color: colores.texto,
    marginBottom: 14,
  },
  tarjetaSemana: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.amarilloClaro,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  circuloSemana: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colores.blanco,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoSemana: {
    flex: 1,
  },
  textoChico: {
    fontSize: 13,
    color: colores.texto,
  },
  textoSemana: {
    fontFamily: fuentes.titulo,
    fontSize: 19,
    color: colores.texto,
  },
  grilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  modulo: {
    width: '48%',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 22,
    marginBottom: 12,
  },
  nombreModulo: {
    fontFamily: fuentes.negrita,
    fontSize: 17,
    color: colores.texto,
    marginTop: 6,
  },
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: 16,
    marginTop: 4,
    marginBottom: 12,
  },
  tituloTarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  textoTitulo: {
    fontFamily: fuentes.negrita,
    fontSize: 17,
    color: colores.texto,
    marginLeft: 8,
  },
  filaDato: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  chip: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 8,
  },
  textoChip: {
    fontFamily: fuentes.media,
    fontSize: 13,
    color: colores.texto,
  },
  textoDato: {
    fontSize: 15,
    color: colores.texto,
  },
  autora: {
    color: colores.azul,
  },
  vacio: {
    color: colores.gris,
    fontStyle: 'italic',
  },
  botonNueva: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colores.coral,
    borderRadius: 22,
    paddingVertical: 15,
    marginTop: 6,
  },
  textoBotonNueva: {
    fontFamily: fuentes.negrita,
    fontSize: 19,
    color: colores.blanco,
    marginLeft: 8,
  },

    botonUsuarias: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colores.moradoClaro,
    borderRadius: 18,
    paddingVertical: 12,
    marginBottom: 12,
  },
  textoBotonUsuarias: {
    fontFamily: fuentes.negrita,
    fontSize: 16,
    color: colores.texto,
    marginLeft: 8,
  },
});