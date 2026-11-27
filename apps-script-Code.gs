// Google Apps Script: saves every response as a .txt file in your Google Drive
// and emails you the finished response.
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var name = 'Friendship feedback - ' + d.sid + '.txt';
  var files = DriveApp.getFilesByName(name);
  if (files.hasNext()) {
    files.next().setContent(d.text);        // same visit: update the file
  } else {
    DriveApp.createFile(name, d.text, MimeType.PLAIN_TEXT);
  }
  if (d.done) {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
                      'New friendship feedback 💌', d.text);
  }
  return ContentService.createTextOutput('ok');
}
