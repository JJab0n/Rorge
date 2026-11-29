/**
 * Cada confirmación se añade como una fila en esta hoja.
 * Las respuestas se leen aquí; no hace falta descargarlas.
 *
 * Una sola vez:
 * 1. Entráis en https://sheets.google.com y creáis una hoja en blanco.
 * 2. Extensiones → Apps Script. Borráis lo que haya y pegáis este archivo.
 * 3. Implementar → Nueva implementación → Tipo: Aplicación web.
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier persona.
 * 4. Copiáis la URL que termina en /exec y la pegáis en index.html,
 *    en la línea: const HOJA_URL = "";
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = JSON.parse(e.postData.contents);
  var headers = [
    "Fecha",
    "Nombre y apellidos",
    "Asistencia",
    "Menú",
    "Acompañante",
    "Nombre del acompañante",
    "Menú del acompañante",
    "Autobús",
    "Preboda"
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd HH:mm"),
    data.nombre || "",
    data.asistencia || "",
    data.menu || "",
    data.acompananteSiNo || "",
    data.nombreAcompanante || "",
    data.menuAcompanante || "",
    data.autobus || "",
    data.preboda || ""
  ]);

  return ContentService
    .createTextOutput("ok")
    .setMimeType(ContentService.MimeType.TEXT);
}
