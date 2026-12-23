var CACHE='armatura-v1';
var PAGINE='index progresso glossario quiz calcolatori acquisti sicurezza strumenti elettricita grandezze ohm potenza circuiti elettrostatica componenti led condensatori transistor attuatori batteria digitale cervello protocolli schemi saldatura struttura materiali lavorazione costruzione esoscheletro ledarmatura casco voce vocale jarvisb jarvis collegamenti codice collaudo percorso casa-sicurezza casa-strumenti casa-elettricita casa-componenti casa-cervello casa-struttura casa-casco casa-voce casa-collaudo lab-ohm lab-led lab-colori lab-circuiti lab-pwm lab-batteria lab-binario lab-guasti'.split(' ');
var FILE=PAGINE.map(function(p){return p+'.html'}).concat(['./','style.css','manifest.json','icona.svg']);
// applica il tema (chiaro o scuro) a ogni pagina senza doverla modificare
var TEMA="<script>function tema(){var c=false;try{c=localStorage.getItem('armaturatema')==='chiaro'}catch(e){}document.documentElement.classList.toggle('light',c)}tema();addEventListener('pageshow',tema)</script>";

self.addEventListener('install',function(e){
self.skipWaiting();
e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(FILE.map(function(f){return c.add(f).catch(function(){})}))}));
});
self.addEventListener('activate',function(e){
e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));
});
// prima la rete (così vedi subito le modifiche), senza rete usa la copia salvata
self.addEventListener('fetch',function(e){
var req=e.request;
if(req.method!=='GET')return;
e.respondWith(fetch(req).then(function(res){
if(res.ok||res.type==='opaque'){var copia=res.clone();caches.open(CACHE).then(function(c){c.put(req,copia)})}
return res;
}).catch(function(){return caches.match(req,{ignoreSearch:true})}).then(function(res){
if(!res||req.mode!=='navigate'||!res.ok)return res;
return res.text().then(function(t){
if(t.indexOf('armaturatema')<0)t=t.replace('<head>',function(){return '<head>'+TEMA});
return new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}});
});
}));
});
