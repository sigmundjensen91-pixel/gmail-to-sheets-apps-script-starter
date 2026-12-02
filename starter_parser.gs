/**
 * Free Google Apps Script Gmail-to-Sheets Starter
 * Strict read-only Gmail + currentonly Spreadsheet scopes.
 * Zero Zapier, Make, n8n, or external servers required.
 */

const STARTER_CONFIG = {
  GMAIL_QUERY: 'label:FLOWLINE_TO_PROCESS',
  OUTPUT_SHEET: 'Leads',
  PROCESSED_SHEET: 'Processed_IDs',
  MAX_THREADS: 25
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Gmail to Sheets')
    .addItem('Run Extraction Now', 'runStarterSync')
    .addItem('Initialize Sheets', 'initializeStarterSheets')
    .addToUi();
}

function initializeStarterSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const leads = ss.getSheetByName(STARTER_CONFIG.OUTPUT_SHEET) || ss.insertSheet(STARTER_CONFIG.OUTPUT_SHEET);
  leads.getRange(1, 1, 1, 5).setValues([['Date', 'Name', 'Email', 'Subject', 'Message ID']])
    .setBackground('#0F172A').setFontColor('#FFFFFF').setFontWeight('bold');
  leads.setFrozenRows(1);

  if (!ss.getSheetByName(STARTER_CONFIG.PROCESSED_SHEET)) {
    const proc = ss.insertSheet(STARTER_CONFIG.PROCESSED_SHEET);
    proc.getRange(1, 1, 1, 2).setValues([['Message ID', 'Processed At']]);
    proc.hideSheet();
  }
}

function runStarterSync() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const leads = ss.getSheetByName(STARTER_CONFIG.OUTPUT_SHEET);
  const proc = ss.getSheetByName(STARTER_CONFIG.PROCESSED_SHEET);
  if (!leads || !proc) {
    initializeStarterSheets();
    return;
  }

  const seen = new Set(proc.getDataRange().getValues().slice(1).map(r => String(r[0])));
  const threads = GmailApp.search(STARTER_CONFIG.GMAIL_QUERY, 0, STARTER_CONFIG.MAX_THREADS);
  const newRows = [];
  const newIds = [];

  threads.forEach(thread => {
    thread.getMessages().forEach(msg => {
      const id = msg.getId();
      if (seen.has(id)) return;
      const body = msg.getPlainBody() || '';
      const nameMatch = body.match(/(?:Name|Customer)\s*:\s*([^\n\r]+)/i);
      const emailMatch = body.match(/Email\s*:\s*([^\s\n\r]+)/i);

      newRows.push([
        msg.getDate(),
        nameMatch ? nameMatch[1].trim() : '',
        emailMatch ? emailMatch[1].trim() : msg.getFrom(),
        msg.getSubject(),
        id
      ]);
      newIds.push([id, new Date()]);
      seen.add(id);
    });
  });

  if (newRows.length) {
    leads.getRange(leads.getLastRow() + 1, 1, newRows.length, 5).setValues(newRows);
    proc.getRange(proc.getLastRow() + 1, 1, newIds.length, 2).setValues(newIds);
  }
}
