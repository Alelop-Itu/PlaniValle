import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import supabase from '../services/supabase';
import colores from '../styles/colores';
import CampoTexto from '../componentes/CampoTexto';
import BotonPrincipal from '../componentes/BotonPrincipal';

const Login = ({ navigation }) => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false);
  const [revisando, setRevisando] = useState(true); // revisando si ya había sesión
  const [mensajeError, setMensajeError] = useState('');

  // Al abrir la app: si ya inició sesión antes, entra directo
  useEffect(() => {
    revisarSesion();
  }, []);

  const revisarSesion = async () => {
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigation.replace('Principal');
      }
    } catch (error) {
      console.log('Error al revisar sesión:', error);
    } finally {
      setRevisando(false);
    }
  };

  const iniciarSesion = async () => {
    if (correo === '' || contrasena === '') {
      setMensajeError('Escribe tu correo y contraseña');
      return;
    }

    setCargando(true);
    setMensajeError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: correo.trim(),
        password: contrasena,
      });

      if (error) {
        setMensajeError('Correo o contraseña incorrectos');
      } else {
        navigation.replace('Principal');
      }
    } catch (error) {
      setMensajeError('No se pudo conectar. Revisa tu internet');
    } finally {
      setCargando(false);
    }
  };

  if (revisando) {
    return (
      <View style={estilos.contenedor}>
        <ActivityIndicator size="large" color={colores.coral} />
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>PlaniValle</Text>
      <Text style={estilos.subtitulo}>Jardín de Infantes Jardín del Valle</Text>

      <View style={estilos.tarjeta}>
        <CampoTexto
          etiqueta="Correo"
          valor={correo}
          alCambiar={setCorreo}
          placeholder="docente@correo.com"
          teclado="email-address"
        />
        <CampoTexto
          etiqueta="Contraseña"
          valor={contrasena}
          alCambiar={setContrasena}
          placeholder="••••••"
          esContrasena={true}
        />

        {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

        <BotonPrincipal texto="Entrar" alPresionar={iniciarSesion} cargando={cargando} />
      </View>
    </View>
  );
};

export default Login;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colores.texto,
  },
  subtitulo: {
    fontSize: 15,
    color: colores.gris,
    marginBottom: 28,
  },
  tarjeta: {
    width: '100%',
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 20,
  },
  error: {
    color: colores.coral,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
});