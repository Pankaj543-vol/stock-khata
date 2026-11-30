// স্টক খাতা — ইন্টারনেট ছাড়া চলার ব্যবস্থা
var VERSION='sk-3';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(FILES.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);if(url.origin!==location.origin)return;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req,{cache:'no-store'}).then(function(r){var cp=r.clone();caches.open(VERSION).then(function(c){c.put('./',cp)});return r}).catch(function(){return caches.match('./').then(function(r){return r||caches.match('index.html')})}));return}
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(r){return r||fetch(req)}));
});
