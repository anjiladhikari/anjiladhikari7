/**
 * Visitor counter backend. Runs in Google Apps Script, attached to a private Google Sheet.
 *
 * GET   returns the current count.
 * POST  adds one visit and returns the new count. The body is a random visit id and nothing else,
 *       so a caller has no way to supply a count, a sheet or a cell.
 */

const SHEET_NAME = 'VisitorCounter';
const TIME_ZONE = 'Australia/Melbourne';

// Written once by setup(). Also the lowest count treated as valid, so a blank or damaged cell
// produces an error instead of a wrong number or a restart from zero.
const INITIAL_VIEWS = 457;

// Limits how fast a script could inflate the count
const MAX_VISITS_PER_HOUR = 120;

/** Run once from the editor. Safe to run again: an existing count is never overwritten. */
function setup() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());
  spreadsheet.setSpreadsheetTimeZone(TIME_ZONE);

  sheet.getRange('A1:B1').setValues([['Total Views', 'Last Updated']]);
  sheet.getRange('A2').setNumberFormat('#,##0');
  sheet.getRange('B2').setNumberFormat('d mmm yyyy, h:mm:ss am/pm');
  if (sheet.getRange('A2').isBlank()) {
    sheet.getRange('A2:B2').setValues([[INITIAL_VIEWS, new Date()]]);
  }

  console.log('Ready. Current count: ' + readViews_(sheet));
}

function doGet() {
  return respond_(() => readViews_(openSheet_()));
}

function doPost(e) {
  return respond_(() => {
    const visitId = e.postData ? e.postData.contents : '';
    if (e.queryString || !/^[0-9a-f]{32}$/.test(visitId)) throw new Error('Request rejected');
    return addVisit_(visitId);
  });
}

/** One visit at a time: the lock covers the read, the increment and the write. */
function addVisit_(visitId) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) throw new Error('Busy');

  try {
    const cache = CacheService.getScriptCache();
    const sheet = openSheet_();
    const views = readViews_(sheet);

    // Same id again means a refresh or a retry after a lost reply, not a new visit
    if (cache.get(visitId)) return views;

    const hour = 'hour-' + Math.floor(Date.now() / 3600000);
    const visitsThisHour = Number(cache.get(hour)) || 0;
    if (visitsThisHour >= MAX_VISITS_PER_HOUR) throw new Error('Hourly limit reached');

    sheet.getRange('A2:B2').setValues([[views + 1, new Date()]]);
    SpreadsheetApp.flush(); // saves before the lock is released
    cache.putAll({ [visitId]: '1', [hour]: String(visitsThisHour + 1) }, 21600);
    return views + 1;
  } finally {
    lock.releaseLock();
  }
}

function openSheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  return SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
}

function readViews_(sheet) {
  const views = sheet.getRange('A2').getValue();
  if (!Number.isSafeInteger(views) || views < INITIAL_VIEWS) throw new Error('Invalid count in sheet');
  return views;
}

/** Details of a failure go to the private execution log; callers only get a generic message. */
function respond_(getViews) {
  let body;
  try {
    body = { success: true, views: getViews() };
  } catch (error) {
    console.error(error);
    body = { success: false, message: 'Visitor count unavailable' };
  }
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
