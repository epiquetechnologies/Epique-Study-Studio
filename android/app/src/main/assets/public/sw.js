/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "c88632496fb8e2187d605d5861dcb84e"
  }, {
    "url": "pwa-512x512.png",
    "revision": "68a53d21d9ecbfe62147ed8299ca1ecf"
  }, {
    "url": "pwa-192x192.png",
    "revision": "113b6fa8de1d313d9259153214739732"
  }, {
    "url": "index.html",
    "revision": "ba261717d9160d05b28cf0f51613755a"
  }, {
    "url": "icon.svg",
    "revision": "469a4d27659d00de93ddd7f93dafae0f"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "394b7dea712bd98cbc03a37c0ad9d61f"
  }, {
    "url": "fonts/plus-jakarta-sans-700.woff2",
    "revision": "7660bd9909fb097989b19471a75f1b7a"
  }, {
    "url": "fonts/plus-jakarta-sans-600.woff2",
    "revision": "7660bd9909fb097989b19471a75f1b7a"
  }, {
    "url": "fonts/plus-jakarta-sans-500.woff2",
    "revision": "7660bd9909fb097989b19471a75f1b7a"
  }, {
    "url": "fonts/plus-jakarta-sans-400.woff2",
    "revision": "7660bd9909fb097989b19471a75f1b7a"
  }, {
    "url": "fonts/outfit-800.woff2",
    "revision": "fdf9c509a8095ffa556117f486a94a8d"
  }, {
    "url": "fonts/outfit-700.woff2",
    "revision": "fdf9c509a8095ffa556117f486a94a8d"
  }, {
    "url": "fonts/outfit-600.woff2",
    "revision": "fdf9c509a8095ffa556117f486a94a8d"
  }, {
    "url": "fonts/outfit-500.woff2",
    "revision": "fdf9c509a8095ffa556117f486a94a8d"
  }, {
    "url": "fonts/local-fonts.css",
    "revision": "7b30be8ad66d9bca38854a85ca95b278"
  }, {
    "url": "fonts/jetbrains-mono-500.woff2",
    "revision": "b636a65da4f00129f08c7df6e5dd75ac"
  }, {
    "url": "fonts/jetbrains-mono-400.woff2",
    "revision": "b636a65da4f00129f08c7df6e5dd75ac"
  }, {
    "url": "fonts/Lora-Regular.ttf",
    "revision": "893d31492f14f8e1d567a557ba2898f7"
  }, {
    "url": "fonts/Lora-Italic.ttf",
    "revision": "44b8854ef47c4fae39d64553cf8414d3"
  }, {
    "url": "fonts/Lora-Bold.ttf",
    "revision": "04b2528f94a051543a1186426dcf9afb"
  }, {
    "url": "assets/vendor-pdf-RJR1e5jp.js",
    "revision": null
  }, {
    "url": "assets/vendor-motion-Cu2y3GZF.js",
    "revision": null
  }, {
    "url": "assets/vendor-markdown-CvB-i6Gb.js",
    "revision": null
  }, {
    "url": "assets/vendor-katex-BBsaIxoz.js",
    "revision": null
  }, {
    "url": "assets/vendor-icons-D-bXbU9p.js",
    "revision": null
  }, {
    "url": "assets/vendor-firebase-4Ud62f9L.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-DoHqwKmD.js",
    "revision": null
  }, {
    "url": "assets/purify.es-B_dfWLHp.js",
    "revision": null
  }, {
    "url": "assets/pdfExport-nvlfRDoZ.js",
    "revision": null
  }, {
    "url": "assets/index.es-BbxpAD8X.js",
    "revision": null
  }, {
    "url": "assets/index-LUGv3IH2.css",
    "revision": null
  }, {
    "url": "assets/index-BAZzKxow.js",
    "revision": null
  }, {
    "url": "assets/TutorStudioView-D8nJ3X3A.js",
    "revision": null
  }, {
    "url": "assets/ShareResourceModal-CUsXlsJm.js",
    "revision": null
  }, {
    "url": "assets/SettingsModal-CHF-nAtH.js",
    "revision": null
  }, {
    "url": "assets/ScholarProfileModal-B3aRDbNc.js",
    "revision": null
  }, {
    "url": "assets/ProfileEditModal-TO2zhtWE.js",
    "revision": null
  }, {
    "url": "assets/MarkdownMath-DSmAp1oB.js",
    "revision": null
  }, {
    "url": "assets/LeaderboardView-C-hekpyG.js",
    "revision": null
  }, {
    "url": "assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size4-Regular-DWFBv043.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size4-Regular-BF-4gkZK.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size3-Regular-DgpXs0kz.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size3-Regular-CTq5MqoE.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size2-Regular-oD1tc_U0.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size2-Regular-B7gKUWhC.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size1-Regular-Dbsnue_I.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Size1-Regular-C195tn64.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Script-Regular-D5yQViql.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Script-Regular-D3wIWfF6.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Script-Regular-C5JkGWo-.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Italic-DN2j7dab.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-Italic-t53AETM-.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-Italic-flOr_0UB.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-Italic-DA0__PXp.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Regular-ypZvNtVU.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Regular-Dr94JaBh.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Regular-B22Nviop.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Italic-BMLOBm91.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Italic-3WenGoN9.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-BoldItalic-SpSLRI95.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Bold-waoOVXN0.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Bold-Jm3AIy58.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Main-Bold-Cx986IdX.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Regular-CB_wures.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Bold-BsDP51OF.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_AMS-Regular-DRggAlZN.ttf",
    "revision": null
  }, {
    "url": "assets/KaTeX_AMS-Regular-DMm9YOAa.woff",
    "revision": null
  }, {
    "url": "assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",
    "revision": null
  }, {
    "url": "assets/GradeLevelSelector-DozxGwD0.js",
    "revision": null
  }, {
    "url": "assets/CommunityView-Bovpu1vQ.js",
    "revision": null
  }, {
    "url": "assets/BetaAccessGate-DfEHadg9.js",
    "revision": null
  }, {
    "url": "assets/AuthModal-BCDQPmj8.js",
    "revision": null
  }, {
    "url": "assets/AnalyticsProfileView-BRgT6Nh1.js",
    "revision": null
  }, {
    "url": "assets/subjects/statistics.svg",
    "revision": null
  }, {
    "url": "assets/subjects/sociology.svg",
    "revision": null
  }, {
    "url": "assets/subjects/shona.svg",
    "revision": null
  }, {
    "url": "assets/subjects/religious_studies.svg",
    "revision": null
  }, {
    "url": "assets/subjects/literature.svg",
    "revision": null
  }, {
    "url": "assets/subjects/history.svg",
    "revision": null
  }, {
    "url": "assets/subjects/english.svg",
    "revision": null
  }, {
    "url": "assets/subjects/economics.svg",
    "revision": null
  }, {
    "url": "assets/subjects/design.svg",
    "revision": null
  }, {
    "url": "assets/subjects/combined_science.svg",
    "revision": null
  }, {
    "url": "assets/subjects/business.svg",
    "revision": null
  }, {
    "url": "assets/subjects/art.svg",
    "revision": null
  }, {
    "url": "assets/subjects/agriculture.svg",
    "revision": null
  }, {
    "url": "assets/subjects/accounting.svg",
    "revision": null
  }, {
    "url": "assets/images/subject_physics_art_1796735882710.jpg",
    "revision": null
  }, {
    "url": "assets/images/subject_math_art_1796735881133.jpg",
    "revision": null
  }, {
    "url": "assets/images/subject_geography_art_1796735883004.jpg",
    "revision": null
  }, {
    "url": "assets/images/subject_cs_art_1796735882514.jpg",
    "revision": null
  }, {
    "url": "assets/images/subject_chemistry_art_1796735882389.jpg",
    "revision": null
  }, {
    "url": "assets/images/subject_biology_art_1796735881341.jpg",
    "revision": null
  }, {
    "url": "assets/images/leaderboard_podium_minimal_1796665373827.jpg",
    "revision": null
  }, {
    "url": "assets/images/hero_study_studio_1797153742131.jpg",
    "revision": null
  }, {
    "url": "assets/images/hero_study_atelier_1796658630790.jpg",
    "revision": null
  }, {
    "url": "assets/images/course_physics_mechanics_1796658632072.jpg",
    "revision": null
  }, {
    "url": "assets/images/course_organic_chem_1796658632762.jpg",
    "revision": null
  }, {
    "url": "assets/images/course_geography_earth_1796658631936.jpg",
    "revision": null
  }, {
    "url": "assets/images/course_calculus_waves_1796658632221.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "394b7dea712bd98cbc03a37c0ad9d61f"
  }, {
    "url": "icon.svg",
    "revision": "469a4d27659d00de93ddd7f93dafae0f"
  }, {
    "url": "pwa-192x192.png",
    "revision": "113b6fa8de1d313d9259153214739732"
  }, {
    "url": "pwa-512x512.png",
    "revision": "68a53d21d9ecbfe62147ed8299ca1ecf"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "c88632496fb8e2187d605d5861dcb84e"
  }, {
    "url": "fonts/Lora-Bold.ttf",
    "revision": "04b2528f94a051543a1186426dcf9afb"
  }, {
    "url": "fonts/Lora-Italic.ttf",
    "revision": "44b8854ef47c4fae39d64553cf8414d3"
  }, {
    "url": "fonts/Lora-Regular.ttf",
    "revision": "893d31492f14f8e1d567a557ba2898f7"
  }, {
    "url": "manifest.webmanifest",
    "revision": "1fcdfa66b652d0ed2d703a870c0b2ca2"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/^\/api\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 15,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 25,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
