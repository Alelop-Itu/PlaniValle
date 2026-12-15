import { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import CampoTexto from '../componentes/CampoTexto';
import BarraFiltros from '../componentes/BarraFiltros';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { crearFecha, crearResponsables } from '../services/calendario';
import { esFechaValida } from '../utils/fechas';

const tipos = ['Fecha especial', 'Responsables'];

const FormularioCalendario = ({ navigation }) => {
  const [tipo, setTipo] = useState(tipos[0]);
  const [fecha, setFecha] = useState('');
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [docentes, setDocentes] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  const esFecha = tipo === tipos[0];

  const guardar = async () => {
    setMensajeError('');

    if (esFecha) {
      if (!esFechaValida(fecha) || nombre.trim() === '') {
        setMensajeError('Escribe la fecha (AAAA-MM-DD) y el nombre');
        return;
      }
    } else {
      if (!esFechaValida(fechaInicio) || !esFechaValida(fechaFin) || docentes.trim() === '') {
        setMensajeError('Escribe las dos fechas (AAAA-MM-DD) y las docentes');
        return;
      }
      if (fechaFin < fechaInicio) {
        setMensajeError('La fecha de fin no puede ser antes del inicio');
        return;
      }
    }

    setGuardando(true);
    try {
      if (esFecha) {
        await crearFecha({ fecha: fecha, nombre: nombre.trim(), descripcion: descripcion.trim() });
      } else {
        await crearResponsables({ fechaInicio: fechaInicio, fechaFin: fechaFin, docentes: docentes.trim() });
      }
      navigation.goBack();
    } catch (error) {
      console.log('Error al guardar en calendario:', error);
      setMensajeError('No se pudo guardar. Intenta de nuevo');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <BarraFiltros titulo="¿Qué deseas agregar?" opciones={tipos} seleccionado={tipo} alSeleccionar={setTipo} sinTodos={true} />

      {esFecha ? (
        <>
          <CampoTexto etiqueta="Fecha" valor={fecha} alCambiar={setFecha} placeholder="2026-12-24" />
          <CampoTexto etiqueta="Nombre" valor={nombre} alCambiar={setNombre} placeholder="Ej: Programa navideño" />
          <CampoTexto etiqueta="Descripción (opcional)" valor={descripcion} alCambiar={setDescripcion} multilinea={true} />
        </>
      ) : (
        <>
          <CampoTexto etiqueta="Inicio de la semana" valor={fechaInicio} alCambiar={setFechaInicio} placeholder="2027-01-04" />
          <CampoTexto etiqueta="Fin de la semana" valor={fechaFin} alCambiar={setFechaFin} placeholder="2027-01-08" />
          <CampoTexto etiqueta="Docentes responsables" valor={docentes} alCambiar={setDocentes} placeholder="Ej: Ana Torres, María Pérez" />
        </>
      )}

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <BotonPrincipal texto="Guardar" alPresionar={guardar} cargando={guardando} />
    </ScrollView>
  );
};

export default FormularioCalendario;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 40,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
});