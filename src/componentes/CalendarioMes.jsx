import { View, Text, StyleSheet } from 'react-native';
import colores from '../styles/colores';
import { formatoFecha, hoy } from '../utils/fechas';

const diasSemana = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

// Cuadrícula del mes; marca hoy (amarillo) y las fechas especiales (coral)
const CalendarioMes = ({ anio, mes, fechasMarcadas }) => {
  const primerDia = new Date(anio, mes, 1).getDay(); // 0 = domingo
  const espacios = (primerDia + 6) % 7;              // la semana empieza en lunes
  const totalDias = new Date(anio, mes + 1, 0).getDate();
  const textoHoy = hoy();

  // Celdas: espacios vacíos al inicio y luego los días
  const celdas = [];
  for (let i = 0; i < espacios; i++) {
    celdas.push(null);
  }
  for (let dia = 1; dia <= totalDias; dia++) {
    celdas.push(dia);
  }

  return (
    <View>
      <View style={estilos.fila}>
        {diasSemana.map((letra, posicion) => (
          <Text key={posicion} style={[estilos.celda, estilos.encabezado]}>{letra}</Text>
        ))}
      </View>

      <View style={estilos.fila}>
        {celdas.map((dia, posicion) => {
          if (dia === null) {
            return <View key={'v' + posicion} style={estilos.celda} />;
          }
          const fecha = formatoFecha(anio, mes, dia);
          const esHoy = fecha === textoHoy;
          const marcado = fechasMarcadas.includes(fecha);

          return (
            <View key={fecha} style={estilos.celda}>
              <View style={[estilos.circulo, esHoy && estilos.hoy, marcado && estilos.marcado]}>
                <Text style={[estilos.numero, marcado && estilos.numeroMarcado]}>{dia}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default CalendarioMes;

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  celda: {
    width: '14.28%', // 100% / 7 días
    alignItems: 'center',
    paddingVertical: 4,
  },
  encabezado: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colores.gris,
    textAlign: 'center',
  },
  circulo: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hoy: {
    backgroundColor: colores.amarillo,
  },
  marcado: {
    backgroundColor: colores.coral,
  },
  numero: {
    fontSize: 14,
    color: colores.texto,
  },
  numeroMarcado: {
    color: colores.blanco,
    fontWeight: 'bold',
  },
});