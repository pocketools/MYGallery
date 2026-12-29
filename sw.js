{\rtf1\ansi\ansicpg1252\cocoartf2639
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 \
const CACHE_NAME = "mygallery-v1";\
\
const FILES_TO_CACHE = [\
  "./",\
  "./index.html",\
  "./style.css",\
  "./manifest.json"\
];\
\
self.addEventListener("install", (event) => \{\
  event.waitUntil(\
    caches.open(CACHE_NAME).then((cache) => \{\
      return cache.addAll(FILES_TO_CACHE);\
    \})\
  );\
\
  self.skipWaiting();\
\});\
\
self.addEventListener("activate", (event) => \{\
  event.waitUntil(\
    caches.keys().then((keys) =>\
      Promise.all(\
        keys\
          .filter((key) => key !== CACHE_NAME)\
          .map((key) => caches.delete(key))\
      )\
    )\
  );\
\
  self.clients.claim();\
\});\
\
self.addEventListener("fetch", (event) => \{\
  const url = new URL(event.request.url);\
\
  // Non intercettare Supabase o altre richieste esterne.\
  if (url.origin !== self.location.origin) return;\
\
  if (event.request.method !== "GET") return;\
\
  event.respondWith(\
    fetch(event.request).catch(() => caches.match(event.request))\
  );\
\});\
}