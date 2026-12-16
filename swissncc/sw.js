/* Service worker Swiss NCC — solo notifiche push e pallino sull'icona.
   Nessuna cache: le pagine passano sempre dalla rete come prima.
   Il pallino lo disegna il sistema: su iPhone appare solo se l'app è sulla
   schermata Home e le notifiche sono state accettate. */

self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function pallino(n) {
  if (!navigator.setAppBadge) return Promise.resolve();
  return (n > 0 ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(function () {});
}

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {}; }
  var opzioni = {
    body: d.body || '',
    icon: '/icon-admin-192.png',
    badge: '/icon-admin-192.png',
    data: { url: d.url || '/admin' },
    tag: 'sncc-prenotazioni',
    renotify: true
  };
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'Swiss NCC', opzioni),
    pallino(d.badge_count || 0),
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(function (l) { l.forEach(function (c) { c.postMessage({ tipo: 'nuova-prenotazione' }); }); })
  ]));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var dest = (e.notification.data && e.notification.data.url) || '/admin';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      var c = lista[i];
      if (c.url.indexOf('/admin') > -1 && 'focus' in c) { c.navigate(dest); return c.focus(); }
    }
    return self.clients.openWindow(dest);
  }));
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.tipo === 'pallino') pallino(e.data.numero || 0);
});
