import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { paths, metadata } from '../src/data/pages.js';
import { loadEnv } from 'vite';

const env = loadEnv('production', process.cwd());
const site = new URL((env.VITE_SITE_URL || 'https://chanteclair.com.vn').replace(/\/+$/, '') + '/');
const template = readFileSync('dist/index.html', 'utf8');
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const urls = [];
mkdirSync('dist/images',{recursive:true});
for (const file of readdirSync('public/images')) {
  if (/\.webp$|^flag-.*\.png$|^logo\.png$/.test(file)) copyFileSync('public/images/'+file,'dist/images/'+file);
}
for (const path of paths) {
  const {title,description,image} = metadata(path);
  const url = new URL(path.slice(1) + (path === '/' ? '' : '/'), site).href;
  const preview = new URL(image,site).href;
  urls.push(url);
  copyFileSync('public/'+image,'dist/'+image);
  const tags = [
    ['name','description',description], ['property','og:title',title],
    ['property','og:description',description], ['property','og:url',url],
    ['property','og:type','website'], ['property','og:image',preview],
    ['property','og:locale','vi_VN'], ['name','twitter:card','summary_large_image'],
    ['name','twitter:title',title], ['name','twitter:description',description], ['name','twitter:image',preview]
  ].map(([attr,key,value]) => '<meta '+attr+'="'+key+'" content="'+escape(value)+'">').join('\n');
  const html = template.replace(/<title>.*?<\/title>/, '<title>'+escape(title)+'</title>\n<link rel="canonical" href="'+escape(url)+'">\n'+tags);
  mkdirSync('dist'+path,{recursive:true});
  writeFileSync('dist'+path+'/index.html',html);
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+escape(url)+'</loc></url>').join('\n')+'\n</urlset>');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site.href+'sitemap.xml\n');
writeFileSync('dist/404.html', template.replace(/<title>.*?<\/title>/, '<title>' + escape(metadata('/404').title) + '</title>'));
