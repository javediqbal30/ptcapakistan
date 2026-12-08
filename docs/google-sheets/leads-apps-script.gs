/**
 * PTCA website leads -> Google Sheet
 *
 * Paste this whole file into the sheet's Extensions > Apps Script editor,
 * set the SECRET in Project Settings > Script properties, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: docs/google-sheets/SETUP.md
 */

const SHEET_NAME = 'Leads';

// Column order in the sheet. Admissions can add their own columns to the
// RIGHT of "Notes"; new leads never overwrite them.
const COLUMNS = [
  ['receivedAt', 'Received (PKT)'],
  ['form', 'Form'],
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['city', 'City'],
  ['course', 'Course'],
  ['mode', 'Mode'],
  ['message', 'Message'],
  ['education', 'Education'],
  ['profession', 'Profession'],
  ['experience', 'Experience'],
  ['timing', 'Preferred timing'],
  ['heardFrom', 'Heard about us'],
  ['organization', 'Organization'],
  ['participants', 'Participants'],
  ['address', 'Address'],
  ['page', 'Submitted from page'],
  ['status', 'Status'],
  ['notes', 'Notes'],
];

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || body.secret !== secret) return json_({ ok: false, error: 'unauthorized' });

    const lead = body.lead || {};
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sheet = getSheet_();
      const row = COLUMNS.map(function (col) {
        const key = col[0];
        if (key === 'receivedAt') return formatPkt_(lead.receivedAt);
        if (key === 'status') return 'New';
        if (key === 'notes') return '';
        return safe_(lead[key]);
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** Visiting the URL in a browser shows this - handy to test the deployment. */
function doGet() {
  return json_({ ok: true, message: 'PTCA leads endpoint is running. Use POST.' });
}

function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#d0eede');
    const statusCol = COLUMNS.findIndex(function (c) { return c[0] === 'status'; }) + 1;
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['New', 'Contacted', 'Follow-up', 'Enrolled', 'Not interested'], true)
      .build();
    sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  }
  return sheet;
}

/** Plain text only: stops values like "=..." or "+92..." being read as formulas. */
function safe_(value) {
  const s = value == null ? '' : String(value).slice(0, 4000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function formatPkt_(iso) {
  const d = iso ? new Date(iso) : new Date();
  return Utilities.formatDate(d, 'Asia/Karachi', 'yyyy-MM-dd HH:mm');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor (select testAppend > Run) to check the sheet. */
function testAppend() {
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        secret: secret,
        lead: { receivedAt: new Date().toISOString(), form: 'Test', name: 'Test Lead', phone: '+923001234567', city: 'Karachi' },
      }),
    },
  });
  Logger.log(res.getContent());
}
