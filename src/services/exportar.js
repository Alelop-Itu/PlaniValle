import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { dias } from '../utils/dias';
import { momentos } from '../utils/momentos';
import { separarLineas } from '../utils/listas';

// Evita que símbolos como < o > rompan el HTML
const limpiar = (texto) => {
  if (!texto) {
    return '';
  }
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
};

// Respeta los saltos de línea que escribió la docente
const conSaltos = (texto) => limpiar(texto).replace(/\n/g, '<br>');

// Un momento: etiqueta de color + lista de actividades + video (si hay)
const htmlMomento = (actividad, momento) => {
  const lineas = separarLineas(actividad[momento.clave]);
  const video = actividad[momento.campoVideo];
  if (lineas.length === 0 && !video) {
    return '';
  }

  const items = lineas.map((linea) => `<li>${limpiar(linea)}</li>`).join('');
  const enlace = video ? `<li>Video: <a href="${limpiar(video)}">${limpiar(video)}</a></li>` : '';

  return `
    <div class="momento" style="background:${momento.color}">Momento de ${momento.nombre.toLowerCase()}:</div>
    <ul>${items}${enlace}</ul>
  `;
};

// Una fila de la tabla (un día)
const htmlFila = (dia, actividad) => {
  if (!actividad) {
    return `
      <tr>
        <td></td><td></td>
        <td><div class="dia">${dia.nombre.toUpperCase()}</div><i>Sin actividad planificada</i></td>
        <td></td><td></td><td></td>
      </tr>
    `;
  }

  return `
    <tr>
      <td class="ambito">${limpiar(actividad.ambito).toUpperCase()}</td>
      <td>${conSaltos(actividad.destreza)}</td>
      <td>
        <div class="dia">${dia.nombre.toUpperCase()}</div>
        ${momentos.map((m) => htmlMomento(actividad, m)).join('')}
      </td>
      <td>
        <b>TECNOLÓGICOS:</b><br>${conSaltos(actividad.recursosTecnologicos)}<br><br>
        <b>MATERIALES:</b><br>${conSaltos(actividad.materiales)}<br><br>
        <b>HUMANOS:</b><br>${conSaltos(actividad.recursosHumanos)}
      </td>
      <td>${conSaltos(actividad.indicador)}</td>
      <td>
        <b><i>TÉCNICA:</i></b><br><i>${conSaltos(actividad.tecnica)}</i><br><br>
        <b><i>INSTRUMENTO:</i></b><br><i>${conSaltos(actividad.instrumento)}</i>
      </td>
    </tr>
  `;
};

// Arma la página completa con encabezado y tabla
export const generarHtmlPlan = (plan, actividades, docente) => {
  const filas = dias
    .map((dia) => {
      const id = (plan[dia.clave] || [])[0]; // una actividad por día
      const actividad = actividades.find((a) => a.id === id);
      return htmlFila(dia, actividad);
    })
    .join('');

  const fecha = new Date().toLocaleDateString('es-EC');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @page { size: A4 landscape; margin: 10mm; }
        body { font-family: Arial, sans-serif; font-size: 10px; color: #222; }
        h1 { text-align: center; font-size: 15px; margin: 0; }
        h2 { text-align: center; font-size: 13px; margin: 4px 0 10px; }
        table { width: 100%; border-collapse: collapse; }
        .encabezado { margin-bottom: 10px; }
        .encabezado td { border: 1px solid #4472C4; padding: 5px; }
        .plan th { background: #3A3150; color: #fff; padding: 6px; border: 1px solid #4472C4; }
        .plan td { border: 1px solid #4472C4; padding: 6px; vertical-align: top; }
        .ambito { font-weight: bold; text-align: center; vertical-align: middle !important; }
        .dia { text-align: center; font-weight: bold; margin-bottom: 4px; }
        .momento { display: inline-block; padding: 3px 16px 3px 8px; border-radius: 3px 12px 12px 3px; font-weight: bold; margin: 6px 0 2px; }
        ul { margin: 2px 0 2px 16px; padding: 0; }
        tr { page-break-inside: avoid; }
      </style>
    </head>
    <body>
      <h1>JARDÍN DE INFANTES "JARDÍN DEL VALLE"</h1>
      <h2>PLANIFICACIÓN SEMANAL</h2>

      <table class="encabezado">
        <tr>
          <td><b>Docente:</b> ${limpiar(docente)}</td>
          <td><b>Aula:</b> ${limpiar(plan.aula)}</td>
          <td><b>Turno:</b> ${limpiar(plan.turno)}</td>
        </tr>
        <tr>
          <td><b>Semana:</b> ${plan.semana}</td>
          <td><b>Tema:</b> ${plan.tema ? limpiar(plan.tema) : '—'}</td>
          <td><b>Fecha de elaboración:</b> ${fecha}</td>
        </tr>
      </table>

      <table class="plan">
        <thead>
          <tr>
            <th style="width:11%">ÁMBITO</th>
            <th style="width:16%">DESTREZA</th>
            <th style="width:33%">ACTIVIDADES</th>
            <th style="width:16%">RECURSOS</th>
            <th style="width:12%">INDICADOR DE EVALUACIÓN</th>
            <th style="width:12%">TÉCNICA E INSTRUMENTO</th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
    </body>
    </html>
  `;
};

// Genera el PDF según dónde corre la app
export const exportarPlanPdf = async (plan, actividades, docente) => {
  const html = generarHtmlPlan(plan, actividades, docente);

  // Navegador: pestaña nueva con el diálogo de impresión
  if (Platform.OS === 'web') {
    const ventana = window.open('', '_blank');
    if (!ventana) {
      throw new Error('El navegador bloqueó la ventana emergente');
    }
    ventana.document.write(html);
    ventana.document.close();
    ventana.focus();
    ventana.print();
    return;
  }

  // Celular: primero intentamos compartir el PDF...
  try {
    const { uri } = await Print.printToFileAsync({ html: html, width: 842, height: 595 });
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'Compartir planificación' });
  } catch (error) {
    // ...si el sistema no lo permite, abrimos la impresión (ahí está "Guardar como PDF")
    console.log('Compartir no disponible, se abre la impresión:', error.message);
    await Print.printAsync({ html: html, orientation: Print.Orientation.landscape });
  }
};