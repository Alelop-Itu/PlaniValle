export const meses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const mesesCortos = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// 5 → "05"
const dosDigitos = (numero) => (numero < 10 ? '0' + numero : '' + numero);

// Arma el texto que usa la base de datos: 2026-12-05 (mes de 0 a 11)
export const formatoFecha = (anio, mes, dia) => `${anio}-${dosDigitos(mes + 1)}-${dosDigitos(dia)}`;

// Fecha de hoy como texto
export const hoy = () => {
  const d = new Date();
  return formatoFecha(d.getFullYear(), d.getMonth(), d.getDate());
};

// "2026-12-05" → { anio: 2026, mes: 11, dia: 5 }
export const leerFecha = (texto) => {
  const partes = texto.split('-');
  return { anio: Number(partes[0]), mes: Number(partes[1]) - 1, dia: Number(partes[2]) };
};

// "2026-12-05" → "5 dic"
export const fechaCorta = (texto) => {
  const f = leerFecha(texto);
  return `${f.dia} ${mesesCortos[f.mes]}`;
};

// Revisa el formato AAAA-MM-DD
export const esFechaValida = (texto) => /^\d{4}-\d{2}-\d{2}$/.test(texto);