importScripts("https://storage.googleapis.com/workbox-cdn/releases/3.3.1/workbox-sw.js");

self.addEventListener('install', () => {
  self.skipWaiting();
});

workbox.clientsClaim();
workbox.precaching.precacheAndRoute([
  {
    "url": "icons-actionbar.html",
    "revision": "55cc6883077e03c9867fe6656ae74a86"
  },
  {
    "url": "icons-app-shortcut.html",
    "revision": "d382daf2fa291e5e26c3c9ae5144ce0f"
  },
  {
    "url": "icons-generic.html",
    "revision": "5bf74e09df4b8a50f511ec2237950721"
  },
  {
    "url": "icons-launcher.html",
    "revision": "67b61b2aabbf3fb069eb6716edf5af11"
  },
  {
    "url": "icons-notification.html",
    "revision": "43dddcdcbc08753a3d42fba4b6e7d134"
  },
  {
    "url": "index.html",
    "revision": "82eda1cf9c9c0ed2d2ab09a49bf0781a"
  },
  {
    "url": "nine-patches.html",
    "revision": "0b3cbac89e6cb56712e2644bfd028d17"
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
    "revision": "41c17daaf3cd2827ad6cec9054b90526"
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
    "revision": "5c91ebdb3d021fda909b1ceddadbd15c"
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
