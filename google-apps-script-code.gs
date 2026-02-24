/**
 * Google Apps Script — Lemon Tour COMBINED Handler
 * 
 * Handles TWO form types via a single doPost:
 *   1. "Kurs Zayavkalar" tab  — course leads (existing)
 *   2. "Franshiza" tab         — franchise inquiries (NEW)
 * 
 * Routing: the POST body must include { "type": "kurs" } or { "type": "franshiza" }.
 * If no type is sent, defaults to "kurs" (backward-compatible).
 * 
 * After pasting this code:
 *   1. Click Save
 *   2. Deploy > Manage deployments > Edit > New version > Deploy
 */

// ===================== TAB: Kurs Zayavkalar =====================

var KURS_TAB = "Kurs Zayavkalar";

function getOrCreateKursSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(KURS_TAB);

  if (!sheet) {
    sheet = ss.insertSheet(KURS_TAB);
    sheet.appendRow(["Ism", "Telefon", "Yosh toifasi", "Sana"]);

    var headerRange = sheet.getRange(1, 1, 1, 4);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#E8A838");
    headerRange.setFontColor("#0A0A0A");

    sheet.setColumnWidth(1, 200);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(3, 120);
    sheet.setColumnWidth(4, 200);
  }

  return sheet;
}

function handleKurs(data) {
  var sheet = getOrCreateKursSheet();
  sheet.appendRow([
    data.name || "",
    "'" + (data.phone || ""),
    data.age || "",
    data.timestamp || new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" })
  ]);
}

// ===================== TAB: Franshiza =====================

var FRANSHIZA_TAB = "Franshiza";
var FRANSHIZA_HEADERS = ["Ism va Familiya", "Telefon", "Shahar/Viloyat", "Sana"];

function getOrCreateFranshizaSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(FRANSHIZA_TAB);

  if (!sheet) {
    sheet = ss.insertSheet(FRANSHIZA_TAB);

    // Set headers
    var headerRange = sheet.getRange(1, 1, 1, FRANSHIZA_HEADERS.length);
    headerRange.setValues([FRANSHIZA_HEADERS]);

    // Style headers — blue background, white text
    headerRange
      .setFontWeight("bold")
      .setFontSize(11)
      .setFontFamily("DM Sans")
      .setBackground("#2B3FBB")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");

    sheet.setRowHeight(1, 36);
    sheet.setColumnWidth(1, 220);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(3, 180);
    sheet.setColumnWidth(4, 200);
    sheet.setFrozenRows(1);

    // Add filter
    headerRange.createFilter();
  }

  return sheet;
}

function handleFranshiza(data) {
  var sheet = getOrCreateFranshizaSheet();

  var now = new Date();
  var tz = Session.getScriptTimeZone();
  var dateStr = Utilities.formatDate(now, tz, "yyyy-MM-dd HH:mm:ss");

  sheet.appendRow([
    data.name || "",
    "'" + (data.phone || ""),
    data.city || "",
    dateStr
  ]);

  // Alternate row coloring
  var lastRow = sheet.getLastRow();
  var rowRange = sheet.getRange(lastRow, 1, 1, FRANSHIZA_HEADERS.length);
  rowRange.setFontFamily("DM Sans").setFontSize(10).setVerticalAlignment("middle");
  if (lastRow % 2 === 0) {
    rowRange.setBackground("#F8F9FA");
  }
}

// ===================== ROUTER =====================

function doPost(e) {
  try {
    var lock = LockService.getScriptLock();
    lock.waitLock(30000);

    var data = JSON.parse(e.postData.contents);
    var type = (data.type || "kurs").toLowerCase();

    if (type === "franshiza") {
      handleFranshiza(data);
    } else {
      handleKurs(data);
    }

    lock.releaseLock();

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", type: type }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "Lemon Tour API is running (Kurs + Franshiza)" }))
    .setMimeType(ContentService.MimeType.JSON);
}
