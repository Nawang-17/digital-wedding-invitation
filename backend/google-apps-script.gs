const SHEET_NAME = 'Ucapan';

function doGet(e) {
  const sheet = getSheet_();
  const rows = sheet.getDataRange().getValues();
  const entries = rows.slice(1).filter((row) => row[1]).map((row) => ({
    name: String(row[1]),
    attendance: String(row[2]),
    guests: String(row[3]),
    wish: String(row[4] || '')
  }));
  const payload = JSON.stringify(entries.slice(-500));
  const callback = String((e && e.parameter && e.parameter.callback) || '');

  if (!/^[A-Za-z_$][\w$.]*$/.test(callback)) {
    return ContentService.createTextOutput(payload).setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(`${callback}(${payload});`)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function doPost(e) {
  const data = (e && e.parameter) || {};
  const name = clean_(data.name, 60);
  const attendance = clean_(data.attendance, 30);
  const guests = clean_(data.guests, 2);
  const wish = clean_(data.wish, 240);

  if (!name || !attendance) {
    return json_({ ok: false, error: 'Nama dan konfirmasi kehadiran wajib diisi.' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet_().appendRow([new Date(), name, attendance, guests, wish]);
  } finally {
    lock.releaseLock();
  }

  return json_({ ok: true });
}

function getSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Waktu', 'Nama', 'Kehadiran', 'Jumlah tamu', 'Ucapan & doa']);
  }
  return sheet;
}

function clean_(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
