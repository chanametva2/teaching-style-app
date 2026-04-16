/**
 * Teaching Style Assessment - Google Apps Script
 * Deploy as Web App: Execute as Me • Access: Anyone
 */

const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Results');
  
  if (!sheet) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: 'Sheet not found' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    const data = JSON.parse(e.postData.contents);

    const row = [
      new Date(data.submitted_at_iso),
      data.respondent_id,
      data.app_version,
      data.self_accuracy ?? '',
      data.is_blended_profile ? 'Yes' : 'No',
      data.fit_rating,
      data.top_element,
      data.top_modality,
      data.archetype_en,
      data.archetype_th,
      data.fire,
      data.earth,
      data.air,
      data.water,
      data.cardinal,
      data.fixed,
      data.mutable,
      data.t01, data.t02, data.t03, data.t04, data.t05,
      data.t06, data.t07, data.t08, data.t09, data.t10,
      data.t11, data.t12, data.t13, data.t14, data.t15,
      data.t16, data.t17, data.t18, data.t19, data.t20,
      data.t21, data.t22, data.t23, data.t24, data.t25,
      data.t26, data.t27, data.t28, data.t29, data.t30,
      data.t31, data.t32, data.t33, data.t34, data.t35,
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function setupSheet() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Results')
    || SpreadsheetApp.openById(SPREADSHEET_ID).insertSheet('Results');

  const headers = [
    'Timestamp', 'Respondent ID', 'App Version', 'Self Accuracy',
    'Is Blended', 'Fit Rating', 'Top Element', 'Top Modality',
    'Archetype EN', 'Archetype TH',
    'Fire', 'Earth', 'Air', 'Water',
    'Cardinal', 'Fixed', 'Mutable',
    'T01', 'T02', 'T03', 'T04', 'T05',
    'T06', 'T07', 'T08', 'T09', 'T10',
    'T11', 'T12', 'T13', 'T14', 'T15',
    'T16', 'T17', 'T18', 'T19', 'T20',
    'T21', 'T22', 'T23', 'T24', 'T25',
    'T26', 'T27', 'T28', 'T29', 'T30',
    'T31', 'T32', 'T33', 'T34', 'T35',
  ];

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}
