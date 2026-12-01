importScripts("https://storage.googleapis.com/workbox-cdn/releases/3.3.1/workbox-sw.js");

self.addEventListener('install', () => {
  self.skipWaiting();
});

workbox.clientsClaim();
workbox.precaching.precacheAndRoute([
  {
    "url": "icons-actionbar.html",
    "revision": "465db5b1802fc753843c8fd3631df04a"
  },
  {
    "url": "icons-app-shortcut.html",
    "revision": "fc7cde247e51354364248359ff053558"
  },
  {
    "url": "icons-generic.html",
    "revision": "42e826a91b3d4608d75d86bde9288dec"
  },
  {
    "url": "icons-launcher.html",
    "revision": "8b8ba02b160aaf43d7897e9ad770da83"
  },
  {
    "url": "icons-notification.html",
    "revision": "87c5410dadc7ca95f073f45467713cac"
  },
  {
    "url": "index.html",
    "revision": "533f75a82d8c74fb9abe3ca83c1e8f9b"
  },
  {
    "url": "nine-patches.html",
    "revision": "d03e62391bf1cbb29f42c7eb97c2a15b"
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
    "revision": "1a668286289dea34d1088b2d7170b993"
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
    "revision": "304e4a3ee128667261a854e91dd1af58"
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
