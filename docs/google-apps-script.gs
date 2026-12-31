/**
 * Google Apps Script Web App — Abhishek Dental Care & Poly Clinic + Foundation
 *
 * Production webhook handler for:
 *   1. "ADC Smiles" (School & Children's Dental Camps)
 *   2. "WCWO" (World Care Welfare Organization Community Health Camps)
 *   3. "Bookings" (Pay at Clinic Appointment Requests)
 *
 * Deployment steps:
 *   1. Open the target Google Sheet -> Extensions -> Apps Script.
 *   2. Paste this file into Code.gs and save.
 *   3. Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   4. Set the resulting Web App URL in Cloudflare Workers secrets:
 *      - GOOGLE_SHEETS_WEBHOOK_URL
 *      - GOOGLE_SHEETS_BOOKINGS_WEBHOOK_URL
 */

var ALLOWED_TABS = {
  "ADC Smiles": [
    "Date",
    "Name",
    "Phone",
    "Location",
    "Preferred Date / Notes",
    "Status",
  ],
  WCWO: [
    "Date",
    "Name",
    "Phone",
    "Location",
    "Preferred Date / Notes",
    "Status",
  ],
  Bookings: [
    "Date",
    "Name",
    "Phone",
    "Location",
    "Preferred Date / Notes",
    "Status",
  ],
};

/**
 * Neutralizes spreadsheet formula injection (DDE / CSV injection).
 */
function sanitizeCell_(value) {
  if (value === null || value === undefined) {
    return "";
  }
  var str = String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (!str) {
    return "";
  }
  var firstChar = str.charAt(0);
  if (
    firstChar === "=" ||
    firstChar === "+" ||
    firstChar === "-" ||
    firstChar === "@" ||
    firstChar === "\t" ||
    firstChar === "\r"
  ) {
    return "'" + str;
  }
  return str;
}

/**
 * Stores phone numbers strictly as plain text so leading characters never trigger formulas.
 */
function sanitizePhone_(value) {
  var digits = String(value || "").replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  return "'" + digits;
}

/**
 * Returns or initializes the requested worksheet tab with verified 6-column headers.
 */
function getOrCreateTab_(spreadsheet, tabName) {
  var headers = ALLOWED_TABS[tabName];
  if (!headers) {
    throw new Error("Unsupported sheet tab: " + tabName);
  }

  var sheet = spreadsheet.getSheetByName(tabName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(tabName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Strict POST handler guarded by LockService to prevent concurrent row collisions.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    return jsonResponse_({
      ok: false,
      error: "Busy — could not acquire spreadsheet lock. Please retry.",
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request body." });
    }

    var payload = JSON.parse(e.postData.contents);
    var section = String(payload.section || "").trim();

    if (!ALLOWED_TABS[section]) {
      return jsonResponse_({
        ok: false,
        error: "Invalid section. Expected 'ADC Smiles', 'WCWO', or 'Bookings'.",
      });
    }

    var row = payload.sheetRow || payload;
    var dateVal = sanitizeCell_(
      row.Date || Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm")
    );
    var nameVal = sanitizeCell_(row.Name || row.name || "");
    var phoneVal = sanitizePhone_(row.Phone || row.phone || "");
    var locationVal = sanitizeCell_(
      row.Location || row.location || row.treatment || ""
    );
    var notesVal = sanitizeCell_(
      row["Preferred Date / Notes"] || row.notes || ""
    );
    var statusVal = sanitizeCell_(row.Status || "New");

    if (!nameVal || !phoneVal) {
      return jsonResponse_({
        ok: false,
        error: "Missing required Name or Phone field.",
      });
    }

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getOrCreateTab_(spreadsheet, section);

    sheet.appendRow([
      dateVal,
      nameVal,
      phoneVal,
      locationVal,
      notesVal,
      statusVal,
    ]);

    var lastRow = sheet.getLastRow();
    // Explicitly enforce plain-text display format on the Phone column (col 3)
    sheet.getRange(lastRow, 3).setNumberFormat("@");

    return jsonResponse_({
      ok: true,
      tab: section,
      rowNumber: lastRow,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? String(err.message) : "Unexpected Apps Script error.",
    });
  } finally {
    lock.releaseLock();
  }
}
