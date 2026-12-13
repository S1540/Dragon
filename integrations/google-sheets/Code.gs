/** Install in your own Apps Script project. See README.md beside this file. */
function doPost(event) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse(event.postData.contents);
    var settings = PropertiesService.getScriptProperties();
    var secret = settings.getProperty('ENQUIRY_SECRET');
    if (!secret || data.token !== secret) return jsonResult({ok:false});
    if (!/^[a-f0-9-]{36}$/i.test(data.submissionId || '')) return jsonResult({ok:false});
    var required=['name','email','phone','budget','city','service'];
    if(required.some(function(key){return typeof data[key]!=='string' || !data[key].trim();}))return jsonResult({ok:false});
    lock.waitLock(10000);
    var book=SpreadsheetApp.openById(settings.getProperty('SPREADSHEET_ID'));
    var sheet=book.getSheetByName('Enquiries') || book.insertSheet('Enquiries');
    if(sheet.getLastRow()===0)sheet.appendRow(['Enquiry ID','Received at','Name','Email','Mobile','Budget','City','Service / enquiry','Message','Consent','Source']);
    if(sheet.getLastRow()>1 && sheet.getRange(2,1,sheet.getLastRow()-1,1).createTextFinder(data.submissionId).matchEntireCell(true).findNext())return jsonResult({ok:true,submissionId:data.submissionId});
    sheet.appendRow([data.submissionId,new Date(),safeCell(data.name),safeCell(data.email),safeCell(data.phone),safeCell(data.budget),safeCell(data.city),safeCell(data.service),safeCell(data.message || ''),data.consent===true?'Yes':'No',safeCell(data.source || '')]);
    SpreadsheetApp.flush();
    return jsonResult({ok:true,submissionId:data.submissionId});
  } catch (error) {
    return jsonResult({ok:false});
  } finally {
    if(lock.hasLock())lock.releaseLock();
  }
}
function safeCell(value){var text=String(value).slice(0,3000);return /^\s*[=+\-@]/.test(text)?"'"+text:text;}
function jsonResult(value){return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);}
