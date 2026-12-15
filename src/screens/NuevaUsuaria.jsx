import { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import CampoTexto from '../componentes/CampoTexto';
import BarraFiltros from '../componentes/BarraFiltros';
import BotonPrincipal from '../componentes/BotonPrincipal';
import { crearUsuaria } from '../services/usuarias';

const roles = ['Docente', 'Administradora'];

const NuevaUsuaria = ({ navigation }) => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [rol, setRol] = useState(roles[0]);
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  const guardar = async () => {
    if (nombre.trim() === '' || correo.trim() === '' || contrasena.length < 6) {
      setMensajeError('Completa los datos. La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setGuardando(true);
    setMensajeError('');
    try {
      await crearUsuaria({
        nombre: nombre.trim(),
        correo: correo.trim().toLowerCase(),
        contrasena: contrasena,
        rol: rol.toLowerCase(), // 'docente' o 'administradora'
      });
      navigation.goBack();
    } catch (error) {
      setMensajeError(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <CampoTexto etiqueta="Nombre completo" valor={nombre} alCambiar={setNombre} placeholder="Ej: Ana Torres" />
      <CampoTexto etiqueta="Correo" valor={correo} alCambiar={setCorreo} placeholder="ana@correo.com" teclado="email-address" />
      <CampoTexto etiqueta="Contraseña inicial" valor={contrasena} alCambiar={setContrasena} placeholder="Mínimo 6 caracteres" esContrasena={true} />
      <BarraFiltros titulo="Rol" opciones={roles} seleccionado={rol} alSeleccionar={setRol} sinTodos={true} />

      <Text style={estilos.ayuda}>Comparte el correo y la contraseña con la docente para que inicie sesión.</Text>

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <BotonPrincipal texto="Crear cuenta" alPresionar={guardar} cargando={guardando} color={colores.morado} />
    </ScrollView>
  );
};

export default NuevaUsuaria;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: 16,
    paddingBottom: 40,
  },
  ayuda: {
    fontSize: 13,
    color: colores.gris,
    marginVertical: 10,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
});