function sendNews() {
  var ss = SpreadsheetApp.getActive();
  var subs = ss.getSheetByName("subscribers").getDataRange().getValues();
  var news = ss.getSheetByName("news").getDataRange().getValues();
  var tz = Session.getScriptTimeZone();
  var today = Utilities.formatDate(new Date(), tz, "d MMM yyyy");
  var text = "";
  
  for (var i = 1; i < news.length; i++) {
    var sheetDate = Utilities.formatDate(new Date(news[i][1]), tz, "d MMM yyyy");
    if (sheetDate === today) {
      text = news[i][2];
      break;
    }
  }
  if (!text) return;
    
  for (var j = 1; j < subs.length; j++) {
    MailApp.sendEmail(
      subs[j][2],
      "Today's News",
      "Dear " + subs[j][1] + ",\n\nToday's News\n" + text
    );
  }
}

for (var j = 1; j < subs.length; j++) {
    MailApp.sendEmail(
      subs[j][2],
      "Today's News",
      "Dear " + subs[j][1] + ",\n\nToday's News\n" + text
    );
  }
}

