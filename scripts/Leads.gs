// Deploy only in the owner's Apps Script project. No read endpoint.
function doPost(e) {
  const reply = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    if (e.postData.contents.length > 4000) return reply({ok:false});
    const p = JSON.parse(e.postData.contents);
    if (p.website || !/^[a-f0-9-]{36}$/.test(p.id) || !/^\+?\d{8,15}$/.test(p.phone) ||
        typeof p.name !== 'string' || !p.name.trim()) return reply({ok:false});
    const needs = {Retail:'Mua lẻ', Dealer:'Đại lý', B2B:'Báo giá sỉ', Other:'Tư vấn'};
    if (!Object.prototype.hasOwnProperty.call(needs,p.subject)) return reply({ok:false});
    function literal(value) {
      if (typeof value !== 'string' || value.length > 2000) throw Error('Invalid field');
      return /^[=+@-]/.test(value.trim()) ? "'" + value : value;
    }
    const fields = [p.name,p.phone,p.email,p.product,needs[p.subject],p.message].map(literal);
    lock.waitLock(8000);
    const sheet = SpreadsheetApp.openById('1oeoLR1rYozikxuh1tK1dE2RaO7jftBJu5TyC2mpl68c').getSheetByName('Khách hàng');
    const last = sheet.getLastRow();
    if (last < 5 || sheet.getRange('J5').getValue() !== 'Mã yêu cầu') throw Error('Schema');
    if (last > 5 && sheet.getRange(6,10,last-5,1).createTextFinder(p.id).matchEntireCell(true).findNext()) {
      return reply({ok:true,id:p.id});
    }
    const cache = CacheService.getScriptCache();
    const key = 'phone:' + p.phone;
    if (cache.get(key)) return reply({ok:false});
    const stamp = Utilities.formatDate(new Date(),'Asia/Ho_Chi_Minh','yyyy-MM-dd HH:mm:ss');
    sheet.getRange(last+1,2,1,9).setNumberFormat('@').setValues([[stamp,...fields,'Chưa xử lý',p.id]]);
    SpreadsheetApp.flush();
    cache.put(key,'1',30);
    lock.releaseLock();
    try {
      const link = sheet.getParent().getUrl() + '#gid=' + sheet.getSheetId() + '&range=B' + (last+1) + ':J' + (last+1);
      MailApp.sendEmail('info@rooster.com.vn', 'Chanteclair | Yêu cầu mới từ website',
        'Thời gian: ' + stamp + '\nNhu cầu: ' + needs[p.subject] + '\nXem thông tin khách hàng trong Google Sheets:\n' + link);
    } catch (mailError) {
      console.error('Không gửi được thông báo cho dòng ' + (last+1));
    }
    return reply({ok:true,id:p.id});
  } catch (error) {
    return reply({ok:false});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
