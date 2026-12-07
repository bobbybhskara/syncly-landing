/**
 * Syncly waitlist endpoint.
 * Receives POST (application/x-www-form-urlencoded) with: name, email, lang, ts
 * and appends [timestamp, name, email, lang] to the first sheet.
 */
var HEADERS = ['timestamp', 'name', 'email', 'lang'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var p = (e && e.parameter) || {};
    var name = clean_(p.name, 100);
    var email = clean_(p.email, 200).toLowerCase();
    var lang = (p.lang === 'id') ? 'id' : 'en';
    var ts = p.ts ? new Date(p.ts) : new Date();
    if (isNaN(ts.getTime())) ts = new Date();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ ok: false, error: 'invalid_input' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss.getSpreadsheetTimeZone() !== 'Asia/Jakarta') ss.setSpreadsheetTimeZone('Asia/Jakarta');
    var sheet = ss.getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sheet.appendRow([ts, name, email, lang]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

function doGet() {
  return json_({ ok: true, service: 'syncly-waitlist' });
}

// Strip characters that would make Sheets treat the value as a formula.
function clean_(v, max) {
  v = String(v || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
