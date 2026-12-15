import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colores from '../styles/colores';
import CalendarioMes from '../componentes/CalendarioMes';
import FilaLista from '../componentes/FilaLista';
import { obtenerUsuariaActual } from '../services/sesion';
import {
  obtenerFechasDelMes, obtenerResponsablesDelMes, eliminarFecha, eliminarResponsables,
} from '../services/calendario';
import { meses, fechaCorta } from '../utils/fechas';

const Calendario = ({ navigation }) => {
  const hoyFecha = new Date();
  const [anio, setAnio] = useState(hoyFecha.getFullYear());
  const [mes, setMes] = useState(hoyFecha.getMonth());
  const [fechas, setFechas] = useState([]);
  const [responsables, setResponsables] = useState([]);
  const [esAdmin, setEsAdmin] = useState(false);
  const [cargando, setCargando] = useState(true);

  // Solo una vez: ¿es administradora?
  useEffect(() => {
    revisarRol();
  }, []);

  // Al cambiar de mes y al volver a la pantalla
  useEffect(() => {
    cargar();
    const quitarEscucha = navigation.addListener('focus', () => {
      cargar();
    });
    return quitarEscucha;
  }, [navigation, anio, mes]);

  const revisarRol = async () => {
    try {
      const yo = await obtenerUsuariaActual();
      setEsAdmin(yo !== null && yo.rol === 'administradora');
    } catch (error) {
      console.log('Error al revisar rol:', error);
    }
  };

  const cargar = async () => {
    try {
      setFechas(await obtenerFechasDelMes(anio, mes));
      setResponsables(await obtenerResponsablesDelMes(anio, mes));
    } catch (error) {
      console.log('Error al cargar calendario:', error);
    } finally {
      setCargando(false);
    }
  };

  // paso: -1 mes anterior, +1 mes siguiente
  const cambiarMes = (paso) => {
    let nuevoMes = mes + paso;
    let nuevoAnio = anio;
    if (nuevoMes < 0) {
      nuevoMes = 11;
      nuevoAnio = anio - 1;
    }
    if (nuevoMes > 11) {
      nuevoMes = 0;
      nuevoAnio = anio + 1;
    }
    setMes(nuevoMes);
    setAnio(nuevoAnio);
  };

  const borrarFecha = async (id) => {
    try {
      await eliminarFecha(id);
      setFechas(fechas.filter((f) => f.id !== id));
    } catch (error) {
      console.log('Error al eliminar fecha:', error);
    }
  };

  const borrarResponsables = async (id) => {
    try {
      await eliminarResponsables(id);
      setResponsables(responsables.filter((r) => r.id !== id));
    } catch (error) {
      console.log('Error al eliminar responsables:', error);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        {/* Mes con flechas */}
        <View style={estilos.filaMes}>
          <TouchableOpacity onPress={() => cambiarMes(-1)}>
            <Ionicons name="chevron-back" size={26} color={colores.texto} />
          </TouchableOpacity>
          <Text style={estilos.mes}>{meses[mes]} {anio}</Text>
          <TouchableOpacity onPress={() => cambiarMes(1)}>
            <Ionicons name="chevron-forward" size={26} color={colores.texto} />
          </TouchableOpacity>
        </View>

        <View style={estilos.tarjeta}>
          <CalendarioMes anio={anio} mes={mes} fechasMarcadas={fechas.map((f) => f.fecha)} />
        </View>

        {cargando ? (
          <ActivityIndicator color={colores.coral} />
        ) : (
          <>
            <Text style={estilos.seccion}>FECHAS ESPECIALES</Text>
            {fechas.length === 0 && <Text style={estilos.vacio}>Sin fechas especiales este mes</Text>}
            {fechas.map((f) => (
              <FilaLista
                key={f.id}
                color={colores.coral}
                titulo={fechaCorta(f.fecha)}
                texto={f.descripcion ? `${f.nombre} · ${f.descripcion}` : f.nombre}
                alQuitar={esAdmin ? () => borrarFecha(f.id) : undefined}
              />
            ))}

            <Text style={estilos.seccion}>RESPONSABLES POR SEMANA</Text>
            {responsables.length === 0 && <Text style={estilos.vacio}>Sin responsables asignados</Text>}
            {responsables.map((r) => (
              <FilaLista
                key={r.id}
                icono="people-outline"
                titulo={`${fechaCorta(r.fechaInicio)} – ${fechaCorta(r.fechaFin)}`}
                texto={r.docentes}
                alQuitar={esAdmin ? () => borrarResponsables(r.id) : undefined}
              />
            ))}
          </>
        )}
      </ScrollView>

      {/* Solo la administradora agrega */}
      {esAdmin && (
        <TouchableOpacity style={estilos.botonFlotante} onPress={() => navigation.navigate('FormularioCalendario')}>
          <Ionicons name="add" size={32} color={colores.texto} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Calendario;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 90,
  },
  filaMes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  mes: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colores.texto,
  },
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 10,
  },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    letterSpacing: 1,
    marginTop: 22,
    marginBottom: 10,
  },
  vacio: {
    color: colores.gris,
    fontStyle: 'italic',
  },
  botonFlotante: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colores.amarillo,
    alignItems: 'center',
    justifyContent: 'center',
  },
});