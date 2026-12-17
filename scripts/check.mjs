import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { metadata,paths } from '../src/data/pages.js';
import { products } from '../src/data/products.js';

const sitemap = readFileSync('dist/sitemap.xml','utf8');
const titles = new Set();
for (const path of paths) {
  const html = readFileSync('dist'+path+'/index.html','utf8');
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert(sitemap.includes('<loc>'+canonical+'</loc>'));
  assert(html.includes('property="og:url" content="'+canonical+'"'));
  for (const key of ['description','og:title','og:description','og:image','twitter:image']) {
    assert(html.includes('"'+key+'" content="'));
  }
  for (const language of ['vi','en']) {
    const {image,title,description} = metadata(path,language);
    assert(existsSync('dist/'+image));
    assert(description && title);
    if (language === 'vi') titles.add(title);
  }
}
assert.equal(titles.size,paths.length);
for (const p of products) assert(existsSync('dist/'+p.image));
console.log('Pages, share metadata, sitemap and product assets:',paths.length);

const rows = [],cache = new Map();
const notifications = [];
const sheet = {
  getParent:()=>({getUrl:()=> 'https://docs.google.com/spreadsheets/d/test/edit'}),
  getSheetId:()=>123,
  getLastRow:()=>rows.length+5,
  getRange:()=>({
    getValue:()=> 'Mã yêu cầu',
    createTextFinder:id=>({matchEntireCell:()=>({findNext:()=>rows.find(row=>row[8]===id)})}),
    setNumberFormat:()=>({setValues:values=>rows.push(...values)})
  })
};
const api = {
  MailApp:{sendEmail:(...args)=>notifications.push(args)},
  ContentService:{MimeType:{JSON:1},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})},
  LockService:{getScriptLock:()=>({waitLock(){},hasLock:()=>true,releaseLock(){}})},
  SpreadsheetApp:{openById:()=>({getSheetByName:()=>sheet}),flush(){}},
  CacheService:{getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)})},
  Utilities:{formatDate:()=> '2026-12-17 10:00:00'}
};
runInNewContext(readFileSync('scripts/Leads.gs','utf8'),api);
const base = {id:'a'.repeat(36),name:'Test',phone:'0000000000',subject:'Dealer',email:'',product:'Demo',message:'=1+1'};
const post = overrides => api.doPost({postData:{contents:JSON.stringify({...base,...overrides})}});
assert(!post({phone:'oops'}).ok);
assert(!post({website:'spam'}).ok);
assert(post({}).ok);
assert(post({}).ok);
assert(!post({id:'b'.repeat(36)}).ok);
assert.equal(rows.length,1);
assert.equal(rows[0][6],"'=1+1");
assert.equal(notifications.length,1);
assert.equal(notifications[0][0],'info@rooster.com.vn');
assert(notifications[0][2].endsWith('#gid=123&range=B6:J6'));
assert(!notifications[0][2].includes(base.phone));
api.MailApp.sendEmail=()=>{throw Error('quota')};
assert(post({id:'c'.repeat(36),phone:'0000000001',product:''}).ok);
assert.equal(rows.length,2);
sheet.getLastRow=()=>{throw Error('write unavailable')};
assert(!post({}).ok);
console.log('Lead receiver mock tests passed');

// Exercise GTM initialization and event routing without sending test traffic to Google.
const tags = [];
const analytics = {
  window: {},
  document: { createElement: () => ({}), head: { append: tag => tags.push(tag) } }
};
runInNewContext(readFileSync('src/analytics.js', 'utf8').replaceAll('export ', ''), analytics);
analytics.startAnalytics();
analytics.startAnalytics();
assert.equal(tags.length, 1);
assert.equal(tags[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-KTNRK9J9');
analytics.trackEvent('contact_click', { channel: 'zalo' });
const layer = analytics.window.dataLayer;
assert.equal(layer.at(-1)[2].send_to, 'G-2Q645JWZLM');
assert.equal(layer.at(-1)[2].channel, 'zalo');
analytics.trackEvent('generate_lead', { method: 'contact' });
assert.equal(layer.at(-1)[2].send_to, 'G-2Q645JWZLM');
assert.equal(layer.at(-1)[2].method, 'contact');
assert.equal(layer.filter(entry => entry[1] === 'page_view').length, 0);
console.log('GTM routing mock tests passed');
