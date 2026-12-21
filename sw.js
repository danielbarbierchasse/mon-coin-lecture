{\rtf1\ansi\ansicpg1252\cocoartf2908
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red15\green112\blue1;\red255\green255\blue254;\red0\green0\blue0;
\red0\green0\blue255;\red14\green110\blue109;\red144\green1\blue18;}
{\*\expandedcolortbl;;\cssrgb\c0\c50196\c0;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c0\c100000;\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 // Service Worker pour Mon Coin Lecture (V2)\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf0 \strokec4  \cf6 \strokec6 CACHE_NAME\cf0 \strokec4  = \cf7 \strokec7 'mon-coin-lecture-v2'\cf0 \strokec4 ;\cb1 \
\cf5 \cb3 \strokec5 const\cf0 \strokec4  \cf6 \strokec6 ASSETS\cf0 \strokec4  = [\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf7 \strokec7 './'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './index.html'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './manifest.json'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './icon-192.svg'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './icon-512.svg'\cf0 \cb1 \strokec4 \
\cb3 ];\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // Installation : mise en cache des fichiers essentiels\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3 self.addEventListener(\cf7 \strokec7 'install'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   event.waitUntil(\cb1 \
\cb3     caches.open(\cf6 \strokec6 CACHE_NAME\cf0 \strokec4 ).then((cache) => cache.addAll(\cf6 \strokec6 ASSETS\cf0 \strokec4 ))\cb1 \
\cb3   );\cb1 \
\cb3   self.skipWaiting();\cb1 \
\cb3 \});\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // Activation : nettoyage des anciens caches (ex. v1)\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3 self.addEventListener(\cf7 \strokec7 'activate'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   event.waitUntil(\cb1 \
\cb3     caches.keys().then((keys) =>\cb1 \
\cb3       \cf6 \strokec6 Promise\cf0 \strokec4 .all(\cb1 \
\cb3         keys\cb1 \
\cb3           .filter((key) => key !== \cf6 \strokec6 CACHE_NAME\cf0 \strokec4 )\cb1 \
\cb3           .map((key) => caches.\cf5 \strokec5 delete\cf0 \strokec4 (key))\cb1 \
\cb3       )\cb1 \
\cb3     )\cb1 \
\cb3   );\cb1 \
\cb3   self.clients.claim();\cb1 \
\cb3 \});\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // Strat\'e9gie r// Service Worker pour Mon Coin Lecture (V2)\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf0 \strokec4  \cf6 \strokec6 CACHE_NAME\cf0 \strokec4  = \cf7 \strokec7 'mon-coin-lecture-v2'\cf0 \strokec4 ;\cb1 \
\cf5 \cb3 \strokec5 const\cf0 \strokec4  \cf6 \strokec6 ASSETS\cf0 \strokec4  = [\cb1 \
\cb3   \cf7 \strokec7 './'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './index.html'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './manifest.json'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './icon-192.svg'\cf0 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 './icon-512.svg'\cf0 \cb1 \strokec4 \
\cb3 ];\cb1 \
\
\cf2 \cb3 \strokec2 // Installation : mise en cache des fichiers essentiels\cf0 \cb1 \strokec4 \
\cb3 self.addEventListener(\cf7 \strokec7 'install'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   event.waitUntil(\cb1 \
\cb3     caches.open(\cf6 \strokec6 CACHE_NAME\cf0 \strokec4 ).then((cache) => cache.addAll(\cf6 \strokec6 ASSETS\cf0 \strokec4 ))\cb1 \
\cb3   );\cb1 \
\cb3   self.skipWaiting();\cb1 \
\cb3 \});\cb1 \
\
\cf2 \cb3 \strokec2 // Activation : nettoyage des anciens caches (ex. v1)\cf0 \cb1 \strokec4 \
\cb3 self.addEventListener(\cf7 \strokec7 'activate'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   event.waitUntil(\cb1 \
\cb3     caches.keys().then((keys) =>\cb1 \
\cb3       \cf6 \strokec6 Promise\cf0 \strokec4 .all(\cb1 \
\cb3         keys\cb1 \
\cb3           .filter((key) => key !== \cf6 \strokec6 CACHE_NAME\cf0 \strokec4 )\cb1 \
\cb3           .map((key) => caches.\cf5 \strokec5 delete\cf0 \strokec4 (key))\cb1 \
\cb3       )\cb1 \
\cb3     )\cb1 \
\cb3   );\cb1 \
\cb3   self.clients.claim();\cb1 \
\cb3 \});\cb1 \
\
\cf2 \cb3 \strokec2 // Strat\'e9gie r\'e9seau d'abord pour index.html (pour voir vite les mises \'e0 jour), repli cache sinon\cf0 \cb1 \strokec4 \
\cb3 self.addEventListener(\cf7 \strokec7 'fetch'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   \cf5 \strokec5 if\cf0 \strokec4  (event.request.method !== \cf7 \strokec7 'GET'\cf0 \strokec4 ) \cf5 \strokec5 return\cf0 \strokec4 ;\cb1 \
\
\cb3   \cf5 \strokec5 const\cf0 \strokec4  url = \cf5 \strokec5 new\cf0 \strokec4  \cf6 \strokec6 URL\cf0 \strokec4 (event.request.url);\cb1 \
\cb3   \cf5 \strokec5 if\cf0 \strokec4  (url.origin !== self.location.origin) \cf5 \strokec5 return\cf0 \strokec4 ;\cb1 \
\
\cb3   event.respondWith(\cb1 \
\cb3     fetch(event.request)\cb1 \
\cb3       .then((response) => \{\cb1 \
\cb3         \cf5 \strokec5 const\cf0 \strokec4  copy = response.clone();\cb1 \
\cb3         caches.open(\cf6 \strokec6 CACHE_NAME\cf0 \strokec4 ).then((cache) => cache.put(event.request, copy));\cb1 \
\cb3         \cf5 \strokec5 return\cf0 \strokec4  response;\cb1 \
\cb3       \})\cb1 \
\cb3       .\cf5 \strokec5 catch\cf0 \strokec4 (() => caches.match(event.request))\cb1 \
\cb3   );\cb1 \
\cb3 \});\cb1 \
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 \'e9seau d'abord pour index.html (pour voir vite les mises \'e0 jour), repli cache sinon\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3 self.addEventListener(\cf7 \strokec7 'fetch'\cf0 \strokec4 , (event) => \{\cb1 \
\cb3   \cf5 \strokec5 if\cf0 \strokec4  (event.request.method !== \cf7 \strokec7 'GET'\cf0 \strokec4 ) \cf5 \strokec5 return\cf0 \strokec4 ;\cb1 \
\
\cb3   \cf5 \strokec5 const\cf0 \strokec4  url = \cf5 \strokec5 new\cf0 \strokec4  \cf6 \strokec6 URL\cf0 \strokec4 (event.request.url);\cb1 \
\cb3   \cf5 \strokec5 if\cf0 \strokec4  (url.origin !== self.location.origin) \cf5 \strokec5 return\cf0 \strokec4 ;\cb1 \
\
\cb3   event.respondWith(\cb1 \
\cb3     fetch(event.request)\cb1 \
\cb3       .then((response) => \{\cb1 \
\cb3         \cf5 \strokec5 const\cf0 \strokec4  copy = response.clone();\cb1 \
\cb3         caches.open(\cf6 \strokec6 CACHE_NAME\cf0 \strokec4 ).then((cache) => cache.put(event.request, copy));\cb1 \
\cb3         \cf5 \strokec5 return\cf0 \strokec4  response;\cb1 \
\cb3       \})\cb1 \
\cb3       .\cf5 \strokec5 catch\cf0 \strokec4 (() => caches.match(event.request))\cb1 \
\cb3   );\cb1 \
\cb3 \});\cb1 \
}