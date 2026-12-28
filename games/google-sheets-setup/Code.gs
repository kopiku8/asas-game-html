/**
 * Google Apps Script Web App untuk Kuiz Kilat Online
 * Simpan skor & pulangkan Papan Pendahulu Top 20 terus dari Google Sheets!
 *
 * Lajur automatik: Masa | Bilik | Nama | Avatar | Skor | Betul | Status
 */

const SHEET_NAME = 'Skor';
const HEADERS = ['Masa', 'Bilik', 'Nama', 'Avatar', 'Skor', 'Betul', 'Status'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const sh = getSheet_();
    const bilik = String(body.bilik || 'KELAS1').toUpperCase().slice(0, 16);
    const nama = String(body.nama || 'Pemain').slice(0, 20);
    const avatar = String(body.avatar || '🎮').slice(0, 6);
    const skor = Number(body.skor || 0);
    const betul = Number(body.betul || 0);
    const status = String(body.status || 'Selesai').slice(0, 20);

    sh.appendRow([new Date(), bilik, nama, avatar, skor, betul, status]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const sh = getSheet_();
  const values = sh.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    if (!r[2]) continue;
    rows.push({
      masa: r[0],
      bilik: String(r[1] || ''),
      nama: String(r[2] || ''),
      avatar: String(r[3] || '🎮'),
      skor: Number(r[4] || 0),
      betul: Number(r[5] || 0),
      status: String(r[6] || '')
    });
  }
  rows.sort((a, b) => b.skor - a.skor);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, rows: rows.slice(0, 20) }))
    .setMimeType(ContentService.MimeType.JSON);
}
