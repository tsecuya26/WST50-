
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-MY455EE7.js",
      "chunk-QF6MY6OB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LQWFKUFZ.js",
      "chunk-LUR65DFY.js",
      "chunk-RN6DKQEN.js",
      "chunk-QF6MY6OB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/home"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-UE74YHQL.js",
      "chunk-RN6DKQEN.js"
    ],
    "route": "/login"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3OYH4YIF.js",
      "chunk-RN6DKQEN.js"
    ],
    "route": "/register"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-EWLWYDP2.js"
    ],
    "route": "/about"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VHPMYIKB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/destination/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JCTX77RS.js",
      "chunk-QF6MY6OB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-OLJ3MVHW.js",
      "chunk-RN6DKQEN.js"
    ],
    "route": "/profile"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW3LI6UJ.js",
      "chunk-QF6MY6OB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/favorites"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2XHPOWWZ.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-FEW6NND3.js"
    ],
    "route": "/terms"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KFBVCLYT.js"
    ],
    "route": "/privacy"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-77A33WN6.js"
    ],
    "route": "/reviews"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KTP64UXN.js"
    ],
    "route": "/map"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NRAIIEHT.js",
      "chunk-LUR65DFY.js",
      "chunk-RN6DKQEN.js",
      "chunk-QF6MY6OB.js",
      "chunk-K73JWCA4.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7XQUGIQF.js"
    ],
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5938, hash: 'ee2ea82f11653ab76f00e35df81041f146dc91ad3881eb660ac1ca47d1909c7c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1143, hash: '479ffb498751a1f81e10efea230d4fbd060552da5c3ce8b7af85f31ecf5b478f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'profile/index.html': {size: 465, hash: 'cc63636b2d4a5d0a8fc04793218a9a99a24be24c1b7605569707a4e87ed75851', text: () => import('./assets-chunks/profile_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 480, hash: 'a1be4e6a357b238f29d9b467b6c066da6008983d8384f238e85e63d313304484', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 456, hash: 'c94407279baf266c9947aed41f9b96a5f71ad23cfecf4dc5b3cfe2389ea6c935', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'map/index.html': {size: 453, hash: '3b1d3e44fd37c1e86836e2942611645da42cdc02c23b1962b23fa93044458d74', text: () => import('./assets-chunks/map_index_html.mjs').then(m => m.default)},
    'privacy/index.html': {size: 18537, hash: '6efcd51c435a23f69eb8a21dc137a5b1d67eb315c092b16400fac50e9d58f1f3', text: () => import('./assets-chunks/privacy_index_html.mjs').then(m => m.default)},
    'index.html': {size: 35219, hash: '760430d3bda75a775dd76ec7d2c0a12ecb38412a8b70f726b5fcf5b2daf8884d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 18954, hash: '10cd0c3b210bccf1cbd1520a2776f6411d6e594fca2f0d5286b9f7695bbd092c', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 18451, hash: '05dff136b5e1f6a8921f255a8b94beb1cb006a5495d63bddbd0eafc7d89e5605', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 19327, hash: 'c21c2579a3bc1f2d8837c8d6a94c14e202fc02e32396a17682bc9f23545188f7', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'reviews/index.html': {size: 465, hash: 'eb75fc7fa37383c03085568eb35d75a0387cd265d1d471b90a76805e06626e85', text: () => import('./assets-chunks/reviews_index_html.mjs').then(m => m.default)},
    'favorites/index.html': {size: 471, hash: 'e0105fccf21d6dbb8e9c673721c9c4bc3f22d3823cb5171a4cc07d037b8f9731', text: () => import('./assets-chunks/favorites_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 21575, hash: '860bc125e6346f49cb05555be89fc5c40eec5454da93e152f3bc47c9a3d7f2e6', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)},
    'terms/index.html': {size: 18514, hash: '9bfd31f7acd06dfdc2858090fe87a40f0bc56c5a29e27aaf37bf5b13eac44270', text: () => import('./assets-chunks/terms_index_html.mjs').then(m => m.default)},
    'search/index.html': {size: 462, hash: '03c4a28ce42bf4cd1e738ee2a554d1270eb2cafa76b1cac8368ebb96d7a84a1e', text: () => import('./assets-chunks/search_index_html.mjs').then(m => m.default)},
    'styles-OVBZUA4H.css': {size: 6833, hash: '11UgrNfxn/o', text: () => import('./assets-chunks/styles-OVBZUA4H_css.mjs').then(m => m.default)}
  },
};
