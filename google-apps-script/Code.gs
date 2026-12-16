function doPost(event) {
  const fields = event && event.parameter ? event.parameter : {};
  const name = cleanValue(fields.name, 60);
  const attendance = cleanValue(fields.attendance, 20);
  const message = cleanValue(fields.message, 300);

  if (!name || !["yes", "no"].includes(attendance) || !message) {
    return HtmlService.createHtmlOutput(
      "Missing or invalid RSVP details. Please return to the invitation and try again."
    );
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Submitted at", "Guest name", "Attendance", "Wish"]);
  }
  sheet.appendRow([
    new Date(),
    safeCell(name),
    attendance === "yes" ? "Attending" : "Unable to attend",
    safeCell(message),
  ]);

  return HtmlService.createHtmlOutput(
    "Thank you! Your RSVP and wish have been recorded. You can close this tab."
  );
}

function cleanValue(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}
