importScripts("https://storage.googleapis.com/workbox-cdn/releases/3.3.1/workbox-sw.js");

self.addEventListener('install', () => {
  self.skipWaiting();
});

workbox.clientsClaim();
workbox.precaching.precacheAndRoute([
  {
    "url": "icons-actionbar.html",
    "revision": "c251af5036b64f6b2a1f0001ac541eea"
  },
  {
    "url": "icons-app-shortcut.html",
    "revision": "86cfa9fe0861d8794feb4fcbe94a7e4c"
  },
  {
    "url": "icons-generic.html",
    "revision": "1e31e4595e6239ce8c6ff08a914ca7f8"
  },
  {
    "url": "icons-launcher.html",
    "revision": "580cf7030d561d16c133249d43f5b320"
  },
  {
    "url": "icons-notification.html",
    "revision": "e2aaaf971fd16208eeade6ccabfb507f"
  },
  {
    "url": "index.html",
    "revision": "3ee85ee26eaa37ed970e2381ab946bc1"
  },
  {
    "url": "nine-patches.html",
    "revision": "255cbeb0880652fa1f97da9bdf30b084"
  },
  {
    "url": "res/generator-thumbs/icon-animator.svg",
    "revision": "65311bbd1a2658cacdf6a2be539b0d9c"
  },
  {
    "url": "res/generator-thumbs/icons-actionbar.svg",
    "revision": "747ac6e1b23e6f00a86d7baebe76029d"
  },
  {
    "url": "res/generator-thumbs/icons-app-shortcut.svg",
    "revision": "dcd36cf4d4b734e4d4d7993aeb5350ce"
  },
  {
    "url": "res/generator-thumbs/icons-generic.svg",
    "revision": "7e9aaa9edeaf210c7afac117cf094192"
  },
  {
    "url": "res/generator-thumbs/icons-launcher.svg",
    "revision": "ac624b8aabda5851413f3ccfd252b80d"
  },
  {
    "url": "res/generator-thumbs/icons-notification.svg",
    "revision": "bd07505811fade5e742afe6a85cedf03"
  },
  {
    "url": "res/generator-thumbs/nine-patches.svg",
    "revision": "c37457a837ee23a6c1981b5d993ee72e"
  },
  {
    "url": "app.js",
    "revision": "c9fd655f12d6375b299d25f7e22302da"
  },
  {
    "url": "bg-color-suggester.js",
    "revision": "cbc58593b367dfb4e090f6c42f79e49d"
  },
  {
    "url": "image-url-picker.js",
    "revision": "7ce319aff556b92c76b2d9dc20cde874"
  },
  {
    "url": "material-color-utilities.js",
    "revision": "9f98f169beb93323ed8ac531dd10a96a"
  },
  {
    "url": "theme-manager.js",
    "revision": "92abb85ae9685dcd56e15e73ebce2984"
  },
  {
    "url": "vendor.js",
    "revision": "8c2dc3e53deaef91fefd6c71b67432e8"
  },
  {
    "url": "app.css",
    "revision": "9db69be75b68f79d6d1ccf95bc45f85a"
  }
]);

workbox.routing.registerRoute(
  new RegExp('https://(?:fonts|www).(?:googleapis|gstatic).com/(.*)'),
  workbox.strategies.cacheFirst({
    cacheName: 'google-fonts',
    plugins: [
      new workbox.expiration.Plugin({
        maxEntries: 20,
        purgeOnQuotaError: true,
      }),
      new workbox.cacheableResponse.Plugin({
        statuses: [0, 200]
      }),
    ],
  }),
);

workbox.googleAnalytics.initialize();
