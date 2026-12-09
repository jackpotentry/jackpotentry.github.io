self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
// Web Push: ready for a future push server (VAPID). GitHub Pages is static and
// cannot send pushes itself; until a push server exists the app polls
// notifications.json every 30s and shows local notifications for new items.
self.addEventListener('push',e=>{
  let d={title:'JackpotEntry USA',body:'New message'};
  try{d={...d,...e.data.json()}}catch(_){if(e.data)d.body=e.data.text()}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icon.svg',badge:'icon.svg',tag:d.id||'je',data:{url:d.url||'./#notifications'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./#notifications';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.navigate(url);return c.focus()}}
    return clients.openWindow(url);
  }));
});
