/* Anchor · Heart's Compass — Legal & Support i18n
 * Zero-dependency vanilla JS, 10 languages:
 * en, zh-Hans, zh-Hant, ja, ko, fr, de, es, it, pt-BR
 */
(function (root) {
  "use strict";

  var STORAGE_KEY = "anchor_legal_lang";
  var SUPPORTED_LANGS = [
    "en",
    "zh-Hans",
    "zh-Hant",
    "ja",
    "ko",
    "fr",
    "de",
    "es",
    "it",
    "pt-BR"
  ];

  function normalizeLang(raw) {
    if (!raw) return null;
    var s = String(raw).split("@")[0].trim().toLowerCase().replace(/_/g, "-");
    if (!s) return null;
    var parts = s.split("-");
    var primary = parts[0];
    if (primary === "zh") {
      if (parts.indexOf("hans") !== -1 || parts.indexOf("chs") !== -1) {
        return "zh-Hans";
      }
      if (parts.indexOf("hant") !== -1 || parts.indexOf("cht") !== -1) {
        return "zh-Hant";
      }
      if (
        parts.indexOf("tw") !== -1 ||
        parts.indexOf("hk") !== -1 ||
        parts.indexOf("mo") !== -1
      ) {
        return "zh-Hant";
      }
      return "zh-Hans";
    }
    if (primary === "ja") {
      return "ja";
    }
    if (primary === "ko") {
      return "ko";
    }
    if (primary === "fr") {
      return "fr";
    }
    if (primary === "de") {
      return "de";
    }
    if (primary === "es") {
      return "es";
    }
    if (primary === "it") {
      return "it";
    }
    if (primary === "pt") {
      return parts.indexOf("br") !== -1 ? "pt-BR" : null;
    }
    if (primary === "en") {
      return "en";
    }
    return null;
  }

  function getQueryLang(search) {
    if (!search) return null;
    try {
      var params = new URLSearchParams(search);
      return normalizeLang(params.get("lang"));
    } catch (_) {
      var match = String(search).match(/[?&]lang=([^&]+)/i);
      return match ? normalizeLang(decodeURIComponent(match[1])) : null;
    }
  }

  function getStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      return null;
    }
  }

  function saveStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function getNavigatorLang() {
    try {
      var list =
        navigator.languages && navigator.languages.length
          ? navigator.languages
          : [navigator.language || navigator.userLanguage || ""];
      for (var i = 0; i < list.length; i++) {
        var matched = normalizeLang(list[i]);
        if (matched) return matched;
      }
    } catch (_) {}
    return null;
  }

  function detectLang() {
    return (
      getQueryLang(typeof window !== "undefined" ? window.location.search : "") ||
      getStoredLang() ||
      getNavigatorLang() ||
      "en"
    );
  }

  var TRANSLATIONS = {
    en: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Anchor Home",
      "common.navAria": "Primary",
      "common.langAria": "Language",
      "common.nav.privacy": "Privacy",
      "common.nav.terms": "Terms",
      "common.nav.support": "Support",
      "common.relatedAria": "Related pages",
      "common.footer.overview": "Overview",
      "common.footer.privacy": "Privacy Policy",
      "common.footer.terms": "Terms of Use",
      "common.footer.support": "Support",

      /* Home */
      "home.meta.title": "Anchor · Heart's Compass — Legal & Support",
      "home.meta.description":
        "Official privacy policy, terms of use, and support center for Anchor · Heart's Compass for iOS.",
      "home.hero.eyebrow": "iOS App · Legal & Support",
      "home.hero.title": "Anchor · Heart's Compass",
      "home.hero.lead":
        "A quiet compass for the places and people you care about—showing bearing, straight-line distance, visit postmarks, and distant moments privately on your iPhone and iPad.",
      "home.cards.aria": "Documentation",
      "home.cards.privacy.title": "Privacy Policy",
      "home.cards.privacy.desc":
        "Zero tracking, no developer servers, on-device location calculation, and optional private iCloud sync.",
      "home.cards.privacy.cta": "Read Policy",
      "home.cards.terms.title": "Terms of Use",
      "home.cards.terms.desc":
        "App Store license terms, spatial & safety disclaimer, sharing responsibility, and attributions.",
      "home.cards.terms.cta": "Read Terms",
      "home.cards.support.title": "Support & FAQ",
      "home.cards.support.desc":
        "Guides for Home & Lock Screen widgets, compass accuracy, iCloud sync, importing places, and contact.",
      "home.cards.support.cta": "Get Support",
      "home.contact.aria": "Contact",
      "home.contact.title": "Need help with Anchor?",
      "home.contact.desc":
        "Questions, feedback, or privacy inquiries are always welcome by email.",

      /* Privacy */
      "privacy.meta.title": "Privacy Policy — Anchor · Heart's Compass",
      "privacy.meta.description":
        "Privacy Policy for Anchor · Heart's Compass. Zero tracking, no developer servers, on-device location calculation, and optional private iCloud sync.",
      "privacy.hero.eyebrow": "Legal · 01",
      "privacy.hero.title": "Privacy Policy",
      "privacy.hero.lead":
        "Anchor is designed from the ground up to keep your places, memories, and location strictly yours.",
      "privacy.hero.metaProduct":
        "<strong>Product:</strong> Anchor · Heart's Compass (iOS)",
      "privacy.hero.metaDate":
        "<strong>Effective Date:</strong> December 12, 2026",
      "privacy.summary.aria": "Privacy Summary",
      "privacy.summary.eyebrow": "At a Glance",
      "privacy.summary.item1":
        "<strong>Zero Tracking</strong> — We never track you across apps or websites.",
      "privacy.summary.item2":
        "<strong>No Ads &amp; No Analytics SDKs</strong> — Zero third-party advertising or behavioral telemetry.",
      "privacy.summary.item3":
        "<strong>No Developer Servers</strong> — The developer of Anchor does not collect, receive, or store your data.",
      "privacy.summary.item4":
        "<strong>No Account Required</strong> — Start using Anchor immediately without signing up.",
      "privacy.s1.title": "1. Overview & Privacy Commitment",
      "privacy.s1.p1":
        'This Privacy Policy explains how <strong>Anchor</strong> ("we", "us"), built by the developer of Anchor, handles information when you use the Anchor iOS app, its Home and Lock Screen widgets, and its Share Extension.',
      "privacy.s1.p2":
        'In strict alignment with our Apple Privacy Manifest (<span class="code-pill">PrivacyInfo.xcprivacy</span>), Anchor performs zero cross-app tracking (<span class="code-pill">NSPrivacyTracking = false</span>) and collects zero data types to developer-controlled infrastructure (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Location Data",
      "privacy.s2.p1":
        "When you grant location permission, Anchor reads your device's location solely on-device through Apple CoreLocation to compute straight-line distance, compass bearing, arrival detection, and widget display.",
      "privacy.s2.li1":
        "Your live location is <strong>never uploaded</strong> to any developer server and is never sold or shared with advertisers.",
      "privacy.s2.li2":
        "You may revoke location permission at any time in <strong>iOS Settings &rarr; Privacy &amp; Security &rarr; Location Services &rarr; Anchor</strong>.",
      "privacy.s2.li3":
        "Revoking location permission immediately stops location access and clears live location readouts from Anchor widgets.",
      "privacy.s3.title": "3. Anchors, Notes & Visit Postmarks",
      "privacy.s3.p1":
        "Your saved anchors, place names, coordinates, personal notes, and visit postmarks are stored locally on your device.",
      "privacy.s3.p2":
        "If you choose to turn on <strong>iCloud Sync</strong>, your data syncs across your personal Apple devices exclusively through your own <strong>Apple iCloud Private Database (CloudKit Private Database)</strong>. The developer of Anchor has no access to and cannot view, read, or recover data stored in your private iCloud database.",
      "privacy.s4.title": "4. Remote Weather & Atmosphere (Optional)",
      "privacy.s4.p1":
        "Anchor offers an optional feature that displays remote weather and atmosphere for your saved destinations. When enabled, Anchor sends <strong>only the geographic coordinates of your saved destination anchor</strong>—never your own live location—directly to <strong>Apple WeatherKit</strong>, and caches the response locally on your device.",
      "privacy.s4.p2":
        "You can disable Remote Weather at any time in Anchor's in-app Settings.",
      "privacy.s5.title": "5. Maps, Search & Routes",
      "privacy.s5.p1":
        "To help you find places quickly and privately, Anchor combines a built-in offline global city index (derived from GeoNames, licensed under CC BY 4.0) with <strong>Apple MapKit</strong> for online place search, map rendering, and route estimates.",
      "privacy.s5.p2":
        "Any online search, map tile, or route request sent through Apple MapKit is processed directly by Apple in accordance with Apple's Privacy Policy.",
      "privacy.s6.title": "6. Postcards, Camera, Photos & Share Extension",
      "privacy.s6.li1":
        "<strong>Distance Postcards:</strong> Postcard images are generated locally on your device only when you explicitly create or share one. QR codes are disabled by default, and dedicated toggles let you hide your departure direction and personal notes before exporting.",
      "privacy.s6.li2":
        "<strong>Share Extension:</strong> External links or places are imported only when you actively select Anchor in the iOS Share Sheet.",
      "privacy.s6.li3":
        "<strong>Camera (Optional):</strong> Requested only if you choose to scan a QR code on a shared Anchor postcard. Camera frames are processed strictly on-device and are never stored or transmitted.",
      "privacy.s6.li4":
        "<strong>Photo Library Add-Only (Optional):</strong> Requested only when you choose to save a generated postcard to your Photos library. Anchor does not read your existing photo library.",
      "privacy.s7.title": "7. On-Device Shared Storage (UserDefaults & App Group)",
      "privacy.s7.p1":
        'In accordance with our Apple Privacy Manifest (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, reasons <span class="code-pill">CA92.1</span> and <span class="code-pill">1C8F.1</span>), Anchor uses local UserDefaults and an Apple App Group container solely to persist your preferences (such as distance units, appearance, and arrival radius) and lightweight display snapshots shared between the main Anchor app, its Home and Lock Screen widgets, and its Share Extension. This storage never leaves your device.',
      "privacy.s8.title": "8. Data Deletion & Your Control",
      "privacy.s8.p1": "You remain in full control of all data created in Anchor:",
      "privacy.s8.li1":
        "Delete individual anchors, notes, or visit postmarks at any time inside the app.",
      "privacy.s8.li2":
        "Remove all local app data by uninstalling Anchor from your device.",
      "privacy.s8.li3":
        "Disable iCloud Sync in Anchor Settings or delete Anchor's iCloud data in <strong>iOS Settings &rarr; Apple Account &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Children's Privacy",
      "privacy.s9.p1":
        "Anchor does not collect personal information from any user, and therefore does not knowingly collect personal data from children under the age of 13 (or the applicable age of digital consent in your jurisdiction).",
      "privacy.s10.title": "10. Changes to This Policy",
      "privacy.s10.p1":
        "We may update this Privacy Policy from time to time to reflect app updates or legal requirements. Any changes will be published on this page with an updated Effective Date.",
      "privacy.s11.title": "11. Contact",
      "privacy.s11.p1":
        'If you have any questions about this Privacy Policy or how Anchor handles your information, please contact us at <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Terms of Use →",
      "privacy.related.support": "Support & FAQ →",

      /* Terms */
      "terms.meta.title": "Terms of Use — Anchor · Heart's Compass",
      "terms.meta.description":
        "Terms of Use, spatial safety disclaimer, and third-party attributions for Anchor · Heart's Compass.",
      "terms.hero.eyebrow": "Legal · 02",
      "terms.hero.title": "Terms of Use",
      "terms.hero.lead":
        "Please read these terms and the spatial safety disclaimer carefully before using Anchor · Heart's Compass.",
      "terms.hero.metaProduct":
        "<strong>Product:</strong> Anchor · Heart's Compass (iOS)",
      "terms.hero.metaDate":
        "<strong>Effective Date:</strong> December 12, 2026",
      "terms.disclaimer.aria": "Important Spatial and Safety Disclaimer",
      "terms.disclaimer.label": "Important Spatial & Safety Disclaimer",
      "terms.disclaimer.title":
        "For Personal Reflection & Reference Only — Not for Safety-Critical Navigation",
      "terms.disclaimer.p1":
        "Compass bearings, straight-line and estimated distances, arrival notifications, visit postmarks, and remote destination weather in Anchor are provided strictly for personal keepsakes, emotional reflection, and casual reference.",
      "terms.disclaimer.p2":
        "<strong>Do not use Anchor for automotive, cycling, or pedestrian safety navigation, aviation, maritime or marine navigation, wilderness survival, surveying, or emergency rescue.</strong> Magnetic interference, metallic structures, magnetic cases or accessories, indoor signal attenuation, sensor calibration state, and GPS drift can significantly affect heading and distance accuracy. Always remain aware of your physical surroundings and follow official signage and local laws.",
      "terms.s1.title": "1. License & Apple Standard EULA",
      "terms.s1.p1":
        '<strong>Anchor · Heart\'s Compass</strong> is a paid iOS application licensed, not sold, to you by the developer of Anchor through the Apple App Store. By downloading or using Anchor, you agree to these Terms of Use in addition to Apple\'s <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Licensed Application End User License Agreement (Standard EULA)</a>.',
      "terms.s1.p2":
        "Purchases, billing, family sharing eligibility, and refund requests are handled exclusively by Apple under the Apple Media Services Terms and Conditions. In the event of any conflict between these Terms and Apple's Standard EULA regarding App Store licensing or Apple's role as distributor, Apple's Standard EULA governs.",
      "terms.s2.title": "2. User Content & Sharing Responsibility",
      "terms.s2.p1":
        "You retain full ownership of all anchors, coordinates, personal notes, visit postmarks, and Distance Postcards you create in Anchor.",
      "terms.s2.p2":
        "When you choose to export or share a Distance Postcard or place link, you are solely responsible for reviewing the details included (such as coordinates, departure direction, personal notes, or optional QR codes) and for respecting the privacy, consent, and safety of yourself and others.",
      "terms.s3.title": "3. Third-Party Services & Open-Source Attributions",
      "terms.s3.p1":
        "Anchor integrates select Apple system services and open-licensed resources. Availability and accuracy of network-based Apple services depend on your device connectivity and Apple's service status.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Maps, online place search, and route estimates provided by Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Optional destination weather data provided by Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Optional cross-device sync stored in your personal Apple iCloud Private Database.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Built-in offline global city index derived from GeoNames geographical data, licensed under the Creative Commons Attribution 4.0 International License.",
      "terms.s3.attr5.title": "Outfit Font (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "Typography in Anchor includes the Outfit typeface, licensed under the SIL Open Font License, Version 1.1.",
      "terms.s4.title": "4. Disclaimer of Warranties",
      "terms.s4.p1":
        'To the maximum extent permitted by applicable law, Anchor is provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis without warranties of any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, accuracy, or non-infringement. We do not warrant that compass readings, distances, weather data, or iCloud sync will be uninterrupted or error-free.',
      "terms.s5.title": "5. Limitation of Liability",
      "terms.s5.p1":
        "To the maximum extent permitted by applicable law, the developer of Anchor shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any personal injury, property damage, or loss of data arising from your use of—or inability to use—Anchor, including any reliance on directional bearings, distance estimates, arrival notifications, or remote weather information.",
      "terms.s6.title": "6. Changes to These Terms",
      "terms.s6.p1":
        "We may update these Terms of Use from time to time. Updated terms take effect when posted on this page with a revised Effective Date. Continued use of Anchor after an update constitutes acceptance of the revised Terms.",
      "terms.s7.title": "7. Contact",
      "terms.s7.p1":
        'For questions regarding these Terms of Use, licensing, or attributions, please contact <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Privacy Policy →",
      "terms.related.support": "Support & FAQ →",

      /* Support */
      "support.meta.title": "Support & FAQ — Anchor · Heart's Compass",
      "support.meta.description":
        "Support and frequently asked questions for Anchor · Heart's Compass for iOS.",
      "support.hero.eyebrow": "Support · 03",
      "support.hero.title": "Support & FAQ",
      "support.hero.lead":
        "Answers to common questions about Anchor · Heart's Compass, plus direct email support.",
      "support.contact.aria": "Contact Support",
      "support.contact.title": "Direct Support",
      "support.contact.desc":
        "Include your iOS version, device model, and a short description of what happened so we can help quickly.",
      "support.faq.aria": "Frequently Asked Questions",
      "support.faq.eyebrow": "Frequently Asked Questions",
      "support.faq.q1.title": "Adding Home & Lock Screen Widgets",
      "support.faq.q1.body":
        "On your Home Screen, touch and hold an empty area, tap <strong>Edit &rarr; Add Widget</strong> (or the <strong>+</strong> button), search for <strong>Anchor</strong>, and select your preferred widget size. On the Lock Screen, touch and hold the Lock Screen, tap <strong>Customize</strong>, choose the widget area, and add Anchor. Touch and hold any placed widget and tap <strong>Edit Widget</strong> to pin a specific anchor or follow your active compass target.",
      "support.faq.q2.title": "Location & Compass Accuracy",
      "support.faq.q2.body":
        "Anchor uses <strong>While Using the App</strong> location permission and your iPhone's built-in magnetometer to calculate bearing and distance on-device. If the needle feels steady-off or jittery, step away from magnetic mounts, MagSafe accessories, or steel structures, make sure <strong>Compass Calibration</strong> is enabled in <strong>iOS Settings &rarr; Privacy &amp; Security &rarr; Location Services &rarr; System Services</strong>, and gently tilt your device in a figure-eight motion outdoors.",
      "support.faq.q3.title": "iCloud Sync across iPhone & iPad",
      "support.faq.q3.body":
        "Turn on <strong>iCloud Sync</strong> in Anchor's Settings tab while signed in to the same Apple Account with iCloud Drive enabled on each device. Your anchors, personal notes, and visit postmarks sync automatically through your personal Apple iCloud Private Database. If a change does not appear right away, check that both devices are online and not in Low Data Mode.",
      "support.faq.q4.title": "Importing Places from Maps Apps",
      "support.faq.q4.body":
        "Open Apple Maps, Google Maps, or another supported maps app, select any place or dropped pin, tap the iOS <strong>Share</strong> button, and choose <strong>Anchor</strong> from the Share Sheet to save it directly as an anchor. You can also scan a friend's Anchor Distance Postcard QR code from inside Anchor to add their shared place in one step.",
      "support.faq.q5.title": "Arrival Radius & Visit Postmarks",
      "support.faq.q5.body":
        "When you travel within your configured <strong>Arrival Radius</strong> of a saved anchor, Anchor recognizes your arrival and lets you commemorate the moment with a <strong>Visit Postmark</strong> recorded alongside that place. You can adjust the Arrival Radius preset at any time in Anchor's Settings tab to fit city blocks, neighborhoods, or wider landmarks.",
      "support.faq.q6.title": "Privacy & Offline Use",
      "support.faq.q6.body":
        "Anchor works offline for saved places, compass bearings, straight-line distance, and searching its built-in global city index—with zero tracking, no ads, and no developer servers. Optional online features such as Apple MapKit place search, route previews, Apple WeatherKit destination atmosphere, and private iCloud Sync communicate directly with Apple services only when you use or enable them.",
      "support.related.privacy": "Privacy Policy →",
      "support.related.terms": "Terms of Use →"
    },

    "zh-Hans": {
      /* Common */
      "common.brandName": "锚点",
      "common.brandHomeAria": "锚点首页",
      "common.navAria": "主导航",
      "common.langAria": "选择语言",
      "common.nav.privacy": "隐私",
      "common.nav.terms": "条款",
      "common.nav.support": "支持",
      "common.relatedAria": "相关页面",
      "common.footer.overview": "概览",
      "common.footer.privacy": "隐私政策",
      "common.footer.terms": "使用条款",
      "common.footer.support": "技术支持",

      /* Home */
      "home.meta.title": "锚点 · 心之罗盘 — 法务与支持",
      "home.meta.description":
        "锚点 · 心之罗盘（iOS）官方隐私政策、使用条款与技术支持中心。",
      "home.hero.eyebrow": "iOS 应用 · 法务与支持",
      "home.hero.title": "锚点 · 心之罗盘",
      "home.hero.lead":
        "一枚献给珍视之地与挂念之人的安静罗盘——在你的 iPhone 与 iPad 上私密呈现方向、直线距离、到访邮戳与远方此刻。",
      "home.cards.aria": "文档目录",
      "home.cards.privacy.title": "隐私政策",
      "home.cards.privacy.desc":
        "零追踪、无开发者服务器、定位完全端侧计算，并支持可选的个人 iCloud 私有同步。",
      "home.cards.privacy.cta": "阅读隐私政策",
      "home.cards.terms.title": "使用条款",
      "home.cards.terms.desc":
        "App Store 许可协议、空间与安全免责声明、分享责任说明及第三方致谢。",
      "home.cards.terms.cta": "阅读使用条款",
      "home.cards.support.title": "支持与常见问题",
      "home.cards.support.desc":
        "桌面与锁屏小组件添加、罗盘校准、iCloud 同步、地图导入及邮件支持指引。",
      "home.cards.support.cta": "获取支持",
      "home.contact.aria": "联系我们",
      "home.contact.title": "需要关于锚点的帮助？",
      "home.contact.desc":
        "欢迎随时通过邮件联系我们反馈问题、提出建议或咨询隐私事宜。",

      /* Privacy */
      "privacy.meta.title": "隐私政策 — 锚点 · 心之罗盘",
      "privacy.meta.description":
        "锚点 · 心之罗盘隐私政策。零追踪、无开发者服务器、定位仅端侧计算，并支持个人私有 iCloud 同步。",
      "privacy.hero.eyebrow": "法务 · 01",
      "privacy.hero.title": "隐私政策",
      "privacy.hero.lead":
        "锚点从底层设计之初，就确保你的地点、记忆与位置始终只属于你自己。",
      "privacy.hero.metaProduct":
        "<strong>产品名称：</strong>锚点 · 心之罗盘（iOS）",
      "privacy.hero.metaDate":
        "<strong>生效日期：</strong>2026 年 12 月 12 日",
      "privacy.summary.aria": "隐私要点概览",
      "privacy.summary.eyebrow": "隐私速览",
      "privacy.summary.item1":
        "<strong>零追踪</strong> — 我们绝不跨 App 或跨网站追踪你。",
      "privacy.summary.item2":
        "<strong>无广告与第三方分析 SDK</strong> — 不集成任何第三方广告、统计或行为遥测组件。",
      "privacy.summary.item3":
        "<strong>无开发者服务器</strong> — 锚点开发者不收集、不接收、也不存储你的任何个人数据。",
      "privacy.summary.item4":
        "<strong>无需注册账号</strong> — 无需登录或注册，打开即可立即使用。",
      "privacy.s1.title": "1. 概述与隐私承诺",
      "privacy.s1.p1":
        "本隐私政策说明由锚点开发者打造的<strong>锚点</strong>（简称“我们”）在你使用锚点 iOS 应用、桌面与锁屏小组件及系统分享扩展时如何处理相关信息。",
      "privacy.s1.p2":
        '本应用严格对齐 Apple 隐私清单（<span class="code-pill">PrivacyInfo.xcprivacy</span>）：不进行任何跨应用追踪（<span class="code-pill">NSPrivacyTracking = false</span>），且不向任何由开发者控制的基础设施收集任何类型的数据（<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>）。',
      "privacy.s2.title": "2. 位置数据",
      "privacy.s2.p1":
        "当你授予位置权限后，锚点仅在设备本地通过 Apple CoreLocation 读取你的位置，用于计算直线距离、罗盘方位、到达判定以及小组件展示。",
      "privacy.s2.li1":
        "你的实时位置<strong>绝不会上传</strong>至任何开发者服务器，也绝不会被出售或分享给任何广告商。",
      "privacy.s2.li2":
        "你可随时前往 <strong>iOS 设置 &rarr; 隐私与安全性 &rarr; 定位服务 &rarr; 锚点</strong> 撤销定位权限。",
      "privacy.s2.li3":
        "撤销定位权限后，应用会立即停止访问位置，并清除锚点小组件上的实时距离与位置读数。",
      "privacy.s3.title": "3. 锚点、轻语备注与到访邮戳",
      "privacy.s3.p1":
        "你保存的所有锚点、地名、坐标、个人备注及到访邮戳均存储在你的设备本地。",
      "privacy.s3.p2":
        "如果你主动开启<strong> iCloud 同步</strong>，你的数据将仅通过你个人的 <strong>Apple iCloud 私有数据库（CloudKit Private Database）</strong>在你的 Apple 设备间同步。锚点开发者无权访问，也无法查看、读取或恢复你私有 iCloud 数据库中的任何内容。",
      "privacy.s4.title": "4. 远方此刻（轻天气与昼夜，可选）",
      "privacy.s4.p1":
        "锚点提供可选的“远方此刻”功能，用于展示目标锚点当地的昼夜与轻天气氛围。仅当你开启该功能时，锚点才会直接向 <strong>Apple WeatherKit</strong> 发送<strong>你所保存目标锚点的地理坐标</strong>——绝不发送你自己的实时位置——并将天气结果缓存在你的设备本地。",
      "privacy.s4.p2":
        "你可以随时在锚点应用内的“设置”页关闭远方此刻轻天气功能。",
      "privacy.s5.title": "5. 地图、搜索与路线",
      "privacy.s5.p1":
        "为了让你既快捷又私密地找到地点，锚点将内置的离线全球城市索引（源自 GeoNames，采用 CC BY 4.0 许可）与 <strong>Apple MapKit</strong> 相结合，用于在线地点搜索、地图渲染与路线估算。",
      "privacy.s5.p2":
        "通过 Apple MapKit 发起的在线搜索、地图瓦片加载或路线请求均直接由 Apple 处理，并受 Apple 隐私政策约束。",
      "privacy.s6.title": "6. 距离明信片、相机、相册与分享扩展",
      "privacy.s6.li1":
        "<strong>距离明信片：</strong>仅在你主动创建或分享明信片时，图片才会在设备本地生成。二维码默认关闭，导出前你可以通过独立开关隐藏自己的出发地方向与个人轻语。",
      "privacy.s6.li2":
        "<strong>系统分享扩展：</strong>仅当你在 iOS 分享菜单中主动选择“锚点”时，才会导入外部链接或地点信息。",
      "privacy.s6.li3":
        "<strong>相机权限（可选）：</strong>仅在你选择扫描好友分享的锚点明信片二维码时请求。相机画面完全在设备本地实时识别，绝不保存或传输。",
      "privacy.s6.li4":
        "<strong>仅添加照片权限（可选）：</strong>仅在你选择将生成的距离明信片保存到系统相册时请求。锚点不会读取你相册中的任何已有照片。",
      "privacy.s7.title": "7. 端侧共享存储（UserDefaults 与 App Group）",
      "privacy.s7.p1":
        '依据我们的 Apple 隐私清单（<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>，声明用途为 <span class="code-pill">CA92.1</span> 与 <span class="code-pill">1C8F.1</span>），锚点仅使用本地 UserDefaults 与 Apple App Group 容器保存你的偏好设置（如距离单位、外观皮肤、到达判定范围）以及供主应用、桌面/锁屏小组件与分享扩展共享的轻量展示快照。该存储绝不会离开你的设备。',
      "privacy.s8.title": "8. 数据删除与你的自主控制",
      "privacy.s8.p1": "你对在锚点中创建的所有数据拥有完全控制权：",
      "privacy.s8.li1":
        "随时在应用内删除单个锚点、个人备注或到访邮戳。",
      "privacy.s8.li2":
        "从设备卸载锚点即可彻底移除所有本地应用数据。",
      "privacy.s8.li3":
        "在锚点“设置”中关闭 iCloud 同步，或前往 <strong>iOS 设置 &rarr; Apple 账户 &rarr; iCloud</strong> 删除锚点的 iCloud 数据。",
      "privacy.s9.title": "9. 儿童隐私",
      "privacy.s9.p1":
        "锚点不收集任何用户的个人信息，因此不会有意收集 13 周岁以下儿童（或你所在司法管辖区法定数字同意年龄以下未成年人）的个人数据。",
      "privacy.s10.title": "10. 本政策的变更",
      "privacy.s10.p1":
        "我们可能会随应用更新或法律法规要求不时修订本隐私政策。任何更新都会公布在本页面，并同步更新顶部的生效日期。",
      "privacy.s11.title": "11. 联系我们",
      "privacy.s11.p1":
        '如果你对本隐私政策或锚点处理信息的方式有任何疑问，请发送邮件至 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a> 与我们联系。',
      "privacy.related.terms": "使用条款 →",
      "privacy.related.support": "支持与常见问题 →",

      /* Terms */
      "terms.meta.title": "使用条款 — 锚点 · 心之罗盘",
      "terms.meta.description":
        "锚点 · 心之罗盘使用条款、空间与安全免责声明及第三方开源致谢。",
      "terms.hero.eyebrow": "法务 · 02",
      "terms.hero.title": "使用条款",
      "terms.hero.lead":
        "在使用锚点 · 心之罗盘之前，请仔细阅读以下条款及空间与安全免责声明。",
      "terms.hero.metaProduct":
        "<strong>产品名称：</strong>锚点 · 心之罗盘（iOS）",
      "terms.hero.metaDate":
        "<strong>生效日期：</strong>2026 年 12 月 12 日",
      "terms.disclaimer.aria": "重要空间与安全免责声明",
      "terms.disclaimer.label": "重要空间与安全免责声明",
      "terms.disclaimer.title": "仅供个人纪念与日常参考 — 严禁用于安全关键型导航",
      "terms.disclaimer.p1":
        "锚点所提供的罗盘方位、直线与估算距离、到达提醒、到访邮戳及远方天气信息，均仅用于个人情感纪念、生活记录与日常趣味参考。",
      "terms.disclaimer.p2":
        "<strong>请勿将锚点用于驾车、骑行或步行安全导航，亦不得用于航空、航海、野外求生、专业测绘或应急救援。</strong>磁场干扰、金属结构、磁吸保护壳或配件、室内信号衰减、传感器校准状态及 GPS 漂移均可能显著影响方向与距离准确度。请始终留意现实环境安全，并遵守官方交通标识与当地法律法规。",
      "terms.s1.title": "1. 使用许可与 Apple 标准最终用户许可协议（EULA）",
      "terms.s1.p1":
        '<strong>锚点 · 心之罗盘</strong>是由锚点开发者通过 Apple App Store 向你提供许可（而非出售）的付费 iOS 应用。下载或使用锚点即表示你同意遵守本使用条款及 Apple 的<a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">许可应用程序最终用户许可协议（标准 EULA）</a>。',
      "terms.s1.p2":
        "应用购买、账单结算、家人共享资格及退款申请均由 Apple 依据《Apple 媒体服务条款和条件》全权处理。就 App Store 许可范围或 Apple 作为分发方的角色而言，如本条款与 Apple 标准 EULA 存在冲突，以 Apple 标准 EULA 为准。",
      "terms.s2.title": "2. 用户内容与分享责任",
      "terms.s2.p1":
        "你对自己在锚点中创建的所有锚点、坐标、个人备注、到访邮戳及距离明信片保留完整所有权。",
      "terms.s2.p2":
        "当你选择导出或分享距离明信片或地点链接时，应自行核对其中包含的信息（如坐标、出发方向、个人备注或可选二维码），并尊重你自己与他人的隐私、意愿与人身安全。",
      "terms.s3.title": "3. 第三方服务与开源致谢",
      "terms.s3.p1":
        "锚点集成了部分 Apple 系统服务与开源许可资源。基于网络的 Apple 服务的可用性与准确度取决于你的设备网络连接及 Apple 服务运行状态。",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "地图渲染、在线地点搜索与路线估算由 Apple Inc. 提供。",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "可选的目标锚点当地天气数据由 Apple Inc. 提供。",
      "terms.s3.attr3.title": "Apple iCloud（CloudKit）",
      "terms.s3.attr3.desc":
        "可选的跨设备同步数据存储于你个人的 Apple iCloud 私有数据库。",
      "terms.s3.attr4.title": "GeoNames（CC BY 4.0）",
      "terms.s3.attr4.desc":
        "内置离线全球城市索引源自 GeoNames 地理数据，采用知识共享署名 4.0 国际许可协议（CC BY 4.0）。",
      "terms.s3.attr5.title": "Outfit 字体（SIL OFL 1.1）",
      "terms.s3.attr5.desc":
        "锚点界面的字形排版包含 Outfit 字体，采用 SIL 开放字体许可证 1.1 版授权。",
      "terms.s4.title": "4. 担保免责",
      "terms.s4.p1":
        "在适用法律允许的最大范围内，锚点按<strong>“现状”</strong>及<strong>“可用”</strong>基础提供，不附带任何明示、默示或法定的担保，包括但不限于适销性、特定用途适用性、准确性或不侵权的默示担保。我们不保证罗盘读数、距离估算、天气数据或 iCloud 同步不会中断或完全无误。",
      "terms.s5.title": "5. 责任限制",
      "terms.s5.p1":
        "在适用法律允许的最大范围内，锚点开发者不对因使用或无法使用锚点而引起的任何间接、附带、特殊、后果性或惩罚性损害承担责任，亦不对任何依赖方位指示、距离估算、到达提醒或远方天气信息而导致的人身伤害、财产损失或数据丢失承担责任。",
      "terms.s6.title": "6. 条款变更",
      "terms.s6.p1":
        "我们可能会不时更新本使用条款。更新后的条款将在本页面公布并标注新的生效日期后立即生效；更新后继续使用锚点即表示你接受修订后的条款。",
      "terms.s7.title": "7. 联系我们",
      "terms.s7.p1":
        '如对本使用条款、许可授权或开源致谢有任何疑问，请联系 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>。',
      "terms.related.privacy": "隐私政策 →",
      "terms.related.support": "支持与常见问题 →",

      /* Support */
      "support.meta.title": "支持与常见问题 — 锚点 · 心之罗盘",
      "support.meta.description":
        "锚点 · 心之罗盘（iOS）使用指南、常见问题解答与邮件支持。",
      "support.hero.eyebrow": "支持 · 03",
      "support.hero.title": "支持与常见问题",
      "support.hero.lead":
        "关于锚点 · 心之罗盘的常见问题解答，以及直达开发者的邮件支持。",
      "support.contact.aria": "联系技术支持",
      "support.contact.title": "直接联系支持",
      "support.contact.desc":
        "来信时请注明你的 iOS 版本、设备型号以及遇到问题的简短描述，以便我们更快协助你解决。",
      "support.faq.aria": "常见问题",
      "support.faq.eyebrow": "常见问题解答",
      "support.faq.q1.title": "添加桌面与锁屏小组件",
      "support.faq.q1.body":
        "在主屏幕空白处长按，轻点左上角<strong>编辑 &rarr; 添加小组件</strong>（或 <strong>+</strong> 按钮），搜索<strong>锚点</strong>并选择喜欢的尺寸即可添加。在锁屏界面长按屏幕，轻点<strong>自定义</strong>，选择小组件区域后添加锚点。长按已添加的小组件并点按<strong>编辑小组件</strong>，即可固定某个指定锚点或跟随当前罗盘目标。",
      "support.faq.q2.title": "定位与罗盘精准度",
      "support.faq.q2.body":
        "锚点使用<strong>使用 App 期间</strong>定位权限与 iPhone 内置磁力计在端侧实时计算方位与距离。若指针出现固定偏移或抖动，请远离磁吸支架、MagSafe 磁吸配件或大型金属结构，确认已在 <strong>iOS 设置 &rarr; 隐私与安全性 &rarr; 定位服务 &rarr; 系统服务</strong> 中开启<strong>指南针校准</strong>，并在户外轻柔以“8”字形转动设备完成校准。",
      "support.faq.q3.title": "在 iPhone 与 iPad 间开启 iCloud 同步",
      "support.faq.q3.body":
        "请确保各台设备登录同一个 Apple 账户并已开启 iCloud 云盘，然后在锚点“设置”页打开<strong> iCloud 跨端同步</strong>。你的锚点、个人备注与到访邮戳将通过个人 Apple iCloud 私有数据库自动同步。如变更未立即出现，请检查两台设备均已联网且未处于低数据模式。",
      "support.faq.q4.title": "从地图 App 导入地点",
      "support.faq.q4.body":
        "在 Apple 地图、Google 地图或其他支持的地图 App 中选中任意地点或标记大头针，轻点 iOS <strong>分享</strong>按钮，在分享菜单中选择<strong>锚点</strong>即可直接保存。你也可以在锚点内扫描好友分享的距离明信片二维码，一步收入对方的远方坐标。",
      "support.faq.q5.title": "到达判定范围与到访邮戳",
      "support.faq.q5.body":
        "当你走进所设定的<strong>到达判定范围</strong>内，锚点会识别你的抵达，并为你为这处地点盖上一枚专属的<strong>到访邮戳</strong>留作纪念。你可随时在锚点“设置”页调整到达判定范围预设，以贴合街区、小店或更开阔的地标场景。",
      "support.faq.q6.title": "隐私与离线使用",
      "support.faq.q6.body":
        "已保存锚点、实时罗盘方位、直线距离及内置全球城市索引搜索均可完全离线使用——零追踪、无广告、无开发者服务器。Apple MapKit 在线搜索与路线预览、Apple WeatherKit 远方轻天气以及个人私有 iCloud 同步等可选联网功能，仅在你主动使用或开启时直接与 Apple 服务通信。",
      "support.related.privacy": "隐私政策 →",
      "support.related.terms": "使用条款 →"
    },

    "zh-Hant": {
      /* Common */
      "common.brandName": "錨點",
      "common.brandHomeAria": "錨點首頁",
      "common.navAria": "主要導覽",
      "common.langAria": "選擇語言",
      "common.nav.privacy": "隱私",
      "common.nav.terms": "條款",
      "common.nav.support": "支援",
      "common.relatedAria": "相關頁面",
      "common.footer.overview": "總覽",
      "common.footer.privacy": "隱私權政策",
      "common.footer.terms": "使用條款",
      "common.footer.support": "技術支援",

      /* Home */
      "home.meta.title": "錨點 · 心之羅盤 — 法務與支援",
      "home.meta.description":
        "錨點 · 心之羅盤（iOS）官方隱私權政策、使用條款與技術支援中心。",
      "home.hero.eyebrow": "iOS App · 法務與支援",
      "home.hero.title": "錨點 · 心之羅盤",
      "home.hero.lead":
        "一枚獻給珍視之地與掛念之人的安靜羅盤——在你的 iPhone 與 iPad 上私密呈現方位、直線距離、到訪郵戳與遠方此刻。",
      "home.cards.aria": "文件目錄",
      "home.cards.privacy.title": "隱私權政策",
      "home.cards.privacy.desc":
        "零追蹤、無開發者伺服器、定位完全於裝置端計算，並支援選用的個人 iCloud 私有同步。",
      "home.cards.privacy.cta": "閱讀隱私權政策",
      "home.cards.terms.title": "使用條款",
      "home.cards.terms.desc":
        "App Store 授權條款、空間與安全免責聲明、分享責任說明及第三方致謝。",
      "home.cards.terms.cta": "閱讀使用條款",
      "home.cards.support.title": "支援與常見問題",
      "home.cards.support.desc":
        "主畫面與鎖定畫面小工具、羅盤校正、iCloud 同步、匯入地點及聯絡方式指引。",
      "home.cards.support.cta": "取得支援",
      "home.contact.aria": "聯絡我們",
      "home.contact.title": "需要關於錨點的協助嗎？",
      "home.contact.desc":
        "歡迎隨時透過電子郵件與我們聯繫，詢問問題、提供意見或洽詢隱私相關事宜。",

      /* Privacy */
      "privacy.meta.title": "隱私權政策 — 錨點 · 心之羅盤",
      "privacy.meta.description":
        "錨點 · 心之羅盤隱私權政策。零追蹤、無開發者伺服器、定位僅於裝置端計算，並支援個人私有 iCloud 同步。",
      "privacy.hero.eyebrow": "法務 · 01",
      "privacy.hero.title": "隱私權政策",
      "privacy.hero.lead":
        "錨點從底層設計之初，就致力於讓你的地點、回憶與定位資訊始終只屬於你自己。",
      "privacy.hero.metaProduct":
        "<strong>產品名稱：</strong>錨點 · 心之羅盤（iOS）",
      "privacy.hero.metaDate":
        "<strong>生效日期：</strong>2026 年 12 月 12 日",
      "privacy.summary.aria": "隱私摘要",
      "privacy.summary.eyebrow": "隱私速覽",
      "privacy.summary.item1":
        "<strong>零追蹤</strong> — 我們絕不跨 App 或跨網站追蹤你。",
      "privacy.summary.item2":
        "<strong>無廣告與第三方分析 SDK</strong> — 零第三方廣告、統計或行為遙測元件。",
      "privacy.summary.item3":
        "<strong>無開發者伺服器</strong> — 錨點開發者不會蒐集、接收或儲存你的任何個人資料。",
      "privacy.summary.item4":
        "<strong>無需註冊帳號</strong> — 無須登入或註冊，開啟即可立即使用。",
      "privacy.s1.title": "1. 概述與隱私承諾",
      "privacy.s1.p1":
        "本隱私權政策說明由錨點開發者打造的<strong>錨點</strong>（簡稱「我們」），在你使用錨點 iOS App、主畫面與鎖定畫面小工具以及系統分享延伸功能時，如何處理相關資訊。",
      "privacy.s1.p2":
        '本 App 嚴格對齊 Apple 隱私權清單（<span class="code-pill">PrivacyInfo.xcprivacy</span>）：不進行任何跨 App 追蹤（<span class="code-pill">NSPrivacyTracking = false</span>），且不向任何由開發者控制的基礎設施蒐集任何資料類型（<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>）。',
      "privacy.s2.title": "2. 定位資料",
      "privacy.s2.p1":
        "當你授予定位權限時，錨點僅於裝置本機透過 Apple CoreLocation 讀取你的位置，用以計算直線距離、羅盤方位、抵達判定及小工具顯示。",
      "privacy.s2.li1":
        "你的即時位置<strong>絕不會上傳</strong>至任何開發者伺服器，也絕不會被販售或分享給廣告商。",
      "privacy.s2.li2":
        "你可隨時前往 <strong>iOS 設定 &rarr; 隱私權與安全性 &rarr; 定位服務 &rarr; 錨點</strong> 撤銷定位權限。",
      "privacy.s2.li3":
        "撤銷定位權限後，App 會立即停止存取位置，並清除錨點小工具上的即時距離與定位讀數。",
      "privacy.s3.title": "3. 錨點、個人筆記與到訪郵戳",
      "privacy.s3.p1":
        "你儲存的錨點、地名、座標、個人輕語筆記與到訪郵戳皆儲存在你的裝置本機中。",
      "privacy.s3.p2":
        "若你選擇開啟<strong> iCloud 同步</strong>，你的資料將僅透過你個人的 <strong>Apple iCloud 私有資料庫（CloudKit Private Database）</strong>在你的 Apple 裝置間同步。錨點開發者無權存取，也無法檢視、讀取或還原儲存在你私有 iCloud 資料庫中的任何資料。",
      "privacy.s4.title": "4. 遠方此刻（輕天氣與晝夜，選用）",
      "privacy.s4.p1":
        "錨點提供選用的「遠方此刻」功能，可顯示已儲存目標地點的當地天氣與氛圍。啟用後，錨點僅會直接向 <strong>Apple WeatherKit</strong> 傳送<strong>你所儲存目標錨點的地理座標</strong>——絕不傳送你自身的即時位置——並將回應快取於你的裝置本機。",
      "privacy.s4.p2":
        "你可隨時在錨點 App 內的「設定」頁面關閉遠方此刻輕天氣功能。",
      "privacy.s5.title": "5. 地圖、搜尋與路線",
      "privacy.s5.p1":
        "為了讓你快速且私密地尋找地點，錨點結合了內建離線全球城市索引（源自 GeoNames，採 CC BY 4.0 授權）與 <strong>Apple MapKit</strong>，提供線上地點搜尋、地圖繪製與路線預估。",
      "privacy.s5.p2":
        "任何透過 Apple MapKit 傳送的線上搜尋、地圖圖磚或路線請求，皆由 Apple 依據 Apple 隱私權政策直接處理。",
      "privacy.s6.title": "6. 距離明信片、相機、相簿與分享延伸功能",
      "privacy.s6.li1":
        "<strong>距離明信片：</strong>僅在你主動建立或分享明信片時，圖片才會於裝置本機產生。QR Code 預設關閉，匯出前你也可透過獨立開關隱藏出發方向與個人筆記。",
      "privacy.s6.li2":
        "<strong>分享延伸功能：</strong>僅當你在 iOS 分享表單中主動選擇「錨點」時，才會匯入外部連結或地點資訊。",
      "privacy.s6.li3":
        "<strong>相機權限（選用）：</strong>僅在你選擇掃描好友分享的錨點明信片 QR Code 時請求。相機畫面完全於裝置本機即時處理，絕不儲存或傳輸。",
      "privacy.s6.li4":
        "<strong>僅加入照片權限（選用）：</strong>僅在你選擇將產生的距離明信片儲存至「照片」圖庫時請求。錨點不會讀取你現有的照片圖庫。",
      "privacy.s7.title": "7. 裝置端共享儲存空間（UserDefaults 與 App Group）",
      "privacy.s7.p1":
        '依據我們的 Apple 隱私權清單（<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>，宣告原因為 <span class="code-pill">CA92.1</span> 與 <span class="code-pill">1C8F.1</span>），錨點僅使用本機 UserDefaults 與 Apple App Group 容器，用以保存你的偏好設定（例如距離單位、外觀與到達判定範圍）以及在主 App、主畫面與鎖定畫面小工具及分享延伸功能之間共享的輕量顯示快照。此儲存空間絕不會離開你的裝置。',
      "privacy.s8.title": "8. 資料刪除與你的自主控制",
      "privacy.s8.p1": "你對在錨點中建立的所有資料享有完全控制權：",
      "privacy.s8.li1":
        "隨時在 App 內刪除單一錨點、個人筆記或到訪郵戳。",
      "privacy.s8.li2":
        "從裝置移除錨點 App 即可徹底刪除所有本機資料。",
      "privacy.s8.li3":
        "在錨點「設定」中關閉 iCloud 同步，或前往 <strong>iOS 設定 &rarr; Apple 帳號 &rarr; iCloud</strong> 刪除錨點的 iCloud 資料。",
      "privacy.s9.title": "9. 兒童隱私",
      "privacy.s9.p1":
        "錨點不蒐集任何使用者的個人資訊，因此不會在知情情況下蒐集未滿 13 歲兒童（或你所在司法管轄區適用之數位同意年齡以下未成年人）的個人資料。",
      "privacy.s10.title": "10. 本政策之修訂",
      "privacy.s10.p1":
        "我們可能會因應 App 更新或法規需求不時修訂本隱私權政策。任何變更皆會公布於本頁面，並更新生效日期。",
      "privacy.s11.title": "11. 聯絡方式",
      "privacy.s11.p1":
        '如果你對本隱私權政策或錨點處理資訊的方式有任何疑問，請來信至 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a> 與我們聯繫。',
      "privacy.related.terms": "使用條款 →",
      "privacy.related.support": "支援與常見問題 →",

      /* Terms */
      "terms.meta.title": "使用條款 — 錨點 · 心之羅盤",
      "terms.meta.description":
        "錨點 · 心之羅盤使用條款、空間與安全免責聲明及第三方開源授權致謝。",
      "terms.hero.eyebrow": "法務 · 02",
      "terms.hero.title": "使用條款",
      "terms.hero.lead":
        "在使用錨點 · 心之羅盤之前，請仔細閱讀本條款與空間安全免責聲明。",
      "terms.hero.metaProduct":
        "<strong>產品名稱：</strong>錨點 · 心之羅盤（iOS）",
      "terms.hero.metaDate":
        "<strong>生效日期：</strong>2026 年 12 月 12 日",
      "terms.disclaimer.aria": "重要空間與安全免責聲明",
      "terms.disclaimer.label": "重要空間與安全免責聲明",
      "terms.disclaimer.title": "僅供個人紀念與日常參考 — 嚴禁用於安全關鍵型導航",
      "terms.disclaimer.p1":
        "錨點提供的羅盤方位、直線與預估距離、抵達提醒、到訪郵戳以及遠方目的地天氣資訊，僅供個人紀念收藏、情感回味與輕鬆參考之用。",
      "terms.disclaimer.p2":
        "<strong>請勿將錨點用於駕車、騎乘自行車或步行安全導航、航空、航海、野外求生、專業測繪或緊急救援。</strong>磁場干擾、金屬建築結構、磁吸保護殼或配件、室內訊號衰減、感測器校正狀態以及 GPS 飄移，皆可能大幅影響方位與距離準確度。請務必隨時留意周遭實際環境，並遵守官方標誌與當地法規。",
      "terms.s1.title": "1. 授權條款與 Apple 標準 EULA",
      "terms.s1.p1":
        '<strong>錨點 · 心之羅盤</strong>係由錨點開發者透過 Apple App Store 授權（而非販售）予你的付費 iOS 應用程式。下載或使用錨點即表示你同意遵守本使用條款以及 Apple 之<a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">授權應用程式最終使用者授權合約（標準 EULA）</a>。',
      "terms.s1.p2":
        "購買、帳單、家人共享資格與退款申請均由 Apple 依《Apple 媒體服務條款與約定》全權處理。就 App Store 授權或 Apple 作為發行者之角色而言，若本條款與 Apple 標準 EULA 有所牴觸，概以 Apple 標準 EULA 為準。",
      "terms.s2.title": "2. 使用者內容與分享責任",
      "terms.s2.p1":
        "你保留在錨點中建立之所有錨點、座標、個人筆記、到訪郵戳與距離明信片的完整所有權。",
      "terms.s2.p2":
        "當你選擇匯出或分享距離明信片或地點連結時，應自行檢視其中包含的詳細資訊（如座標、出發方向、個人筆記或選用 QR Code），並尊重自己與他人的隱私、同意權及人身安全。",
      "terms.s3.title": "3. 第三方服務與開源致謝",
      "terms.s3.p1":
        "錨點整合了部分 Apple 系統服務與開源授權資源。需連網運作之 Apple 服務的可用性與準確性，取決於你的裝置網路連線與 Apple 服務狀態。",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "地圖顯示、線上地點搜尋與路線預估由 Apple Inc. 提供。",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "選用的目的地天氣資料由 Apple Inc. 提供。",
      "terms.s3.attr3.title": "Apple iCloud（CloudKit）",
      "terms.s3.attr3.desc":
        "選用的跨裝置同步資料儲存於你個人的 Apple iCloud 私有資料庫。",
      "terms.s3.attr4.title": "GeoNames（CC BY 4.0）",
      "terms.s3.attr4.desc":
        "內建離線全球城市索引源自 GeoNames 地理資料，採創用 CC 姓名標示 4.0 國際授權條款（CC BY 4.0）。",
      "terms.s3.attr5.title": "Outfit 字體（SIL OFL 1.1）",
      "terms.s3.attr5.desc":
        "錨點介面排版包含 Outfit 字體，採 SIL 開放字體授權 1.1 版授權。",
      "terms.s4.title": "4. 擔保免責聲明",
      "terms.s4.p1":
        "在適用法律允許的最大範圍內，錨點係依<strong>「現狀」</strong>及<strong>「現有」</strong>基礎提供，不附帶任何明示、默示或法定之擔保，包括適售性、特定用途適用性、準確性或不侵權之默示擔保。我們不保證羅盤讀數、距離估算、天氣資料或 iCloud 同步皆不中斷或完全無誤。",
      "terms.s5.title": "5. 責任限制",
      "terms.s5.p1":
        "在適用法律允許的最大範圍內，錨點開發者不對因使用或無法使用錨點而產生的任何間接、附帶、特殊、衍生或懲罰性損害負責，亦不對因信賴方位指引、距離估算、抵達提醒或遠方天氣資訊而造成之人身傷害、財產損失或資料遺失負擔賠償責任。",
      "terms.s6.title": "6. 條款修訂",
      "terms.s6.p1":
        "我們可能會不時更新本使用條款。更新後的條款於本頁面公布並標註新的生效日期時生效；你在更新後繼續使用錨點，即視為同意修訂後的條款。",
      "terms.s7.title": "7. 聯絡方式",
      "terms.s7.p1":
        '若對本使用條款、授權或第三方致謝有任何疑問，請聯繫 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>。',
      "terms.related.privacy": "隱私權政策 →",
      "terms.related.support": "支援與常見問題 →",

      /* Support */
      "support.meta.title": "支援與常見問題 — 錨點 · 心之羅盤",
      "support.meta.description":
        "錨點 · 心之羅盤（iOS）使用教學、常見問題解答與電子郵件支援。",
      "support.hero.eyebrow": "支援 · 03",
      "support.hero.title": "支援與常見問題",
      "support.hero.lead":
        "關於錨點 · 心之羅盤的常見問題解答，以及直達開發者的電子郵件支援。",
      "support.contact.aria": "聯絡技術支援",
      "support.contact.title": "直接聯絡支援",
      "support.contact.desc":
        "來信時請附上你的 iOS 版本、裝置型號與問題簡述，方便我們更快協助你排解。",
      "support.faq.aria": "常見問題",
      "support.faq.eyebrow": "常見問題解答",
      "support.faq.q1.title": "加入主畫面與鎖定畫面小工具",
      "support.faq.q1.body":
        "在主畫面空白處長按，點一下左上角<strong>編輯 &rarr; 加入小工具</strong>（或 <strong>+</strong> 按鈕），搜尋<strong>錨點</strong>並挑選喜歡的尺寸。在鎖定畫面長按螢幕，點一下<strong>自訂</strong>，選取小工具區域後加入錨點。長按已放置的小工具並點一下<strong>編輯小工具</strong>，即可釘選特定錨點或跟隨目前羅盤目標。",
      "support.faq.q2.title": "定位權限與羅盤準確度",
      "support.faq.q2.body":
        "錨點使用<strong>使用 App 期間</strong>定位權限與 iPhone 內建磁力計，於裝置端即時計算方位與距離。若指針出現固定偏移或晃動，請遠離磁吸支架、MagSafe 配件或金屬結構，確認已在 <strong>iOS 設定 &rarr; 隱私權與安全性 &rarr; 定位服務 &rarr; 系統服務</strong> 中開啟<strong>指南針校正</strong>，並在戶外輕柔以「8」字形轉動裝置進行校正。",
      "support.faq.q3.title": "在 iPhone 與 iPad 間使用 iCloud 同步",
      "support.faq.q3.body":
        "請確認各台裝置登入相同的 Apple 帳號並已開啟 iCloud 雲碟，接著於錨點「設定」分頁開啟<strong> iCloud 跨裝置同步</strong>。你的錨點、個人筆記與到訪郵戳將透過個人 Apple iCloud 私有資料庫自動同步。若變更未立即顯示，請檢查兩台裝置皆已連線至網路且未開啟低數據模式。",
      "support.faq.q4.title": "從地圖 App 匯入地點",
      "support.faq.q4.body":
        "開啟 Apple 地圖、Google 地圖或其他支援的地圖 App，選取任一地點或大頭針，點一下 iOS <strong>分享</strong>按鈕，再從分享表單選擇<strong>錨點</strong>即可直接存成錨點。你也可以在錨點內掃描好友分享的距離明信片 QR Code，一步收入對方的遠方地點。",
      "support.faq.q5.title": "到達判定範圍與到訪郵戳",
      "support.faq.q5.body":
        "當你進入所設定的<strong>到達判定範圍</strong>內時，錨點會自動辨識你已抵達，並讓你為該處蓋上一枚專屬的<strong>到訪郵戳</strong>珍藏留念。你可隨時在錨點「設定」分頁調整到達判定範圍預設值，以配合街區、特定小店或較開闊的地標。",
      "support.faq.q6.title": "隱私保護與離線使用",
      "support.faq.q6.body":
        "已儲存的地點、羅盤方位、直線距離以及內建全球城市索引搜尋皆可完全離線運作——零追蹤、無廣告、無開發者伺服器。Apple MapKit 線上地點搜尋與路線預覽、Apple WeatherKit 遠方此刻天氣，以及個人私有 iCloud 同步等選用連網功能，僅在你主動使用或開啟時直接與 Apple 服務連線。",
      "support.related.privacy": "隱私權政策 →",
      "support.related.terms": "使用條款 →"
    },

    ja: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Anchor ホーム",
      "common.navAria": "メインナビゲーション",
      "common.langAria": "言語を選択",
      "common.nav.privacy": "プライバシー",
      "common.nav.terms": "規約",
      "common.nav.support": "サポート",
      "common.relatedAria": "関連ページ",
      "common.footer.overview": "概要",
      "common.footer.privacy": "プライバシーポリシー",
      "common.footer.terms": "利用規約",
      "common.footer.support": "サポート",

      /* Home */
      "home.meta.title": "Anchor · 心のコンパス — 法務・サポート",
      "home.meta.description":
        "iOSアプリ「Anchor · 心のコンパス」の公式プライバシーポリシー、利用規約、サポートセンターです。",
      "home.hero.eyebrow": "iOS アプリ · 法務・サポート",
      "home.hero.title": "Anchor · 心のコンパス",
      "home.hero.lead":
        "大切な場所や想う人へそっと針を向ける静かなコンパス。方位、直線距離、訪問スタンプ、そして遠方の今を、あなたの iPhone と iPad 上でプライベートにお届けします。",
      "home.cards.aria": "ドキュメント一覧",
      "home.cards.privacy.title": "プライバシーポリシー",
      "home.cards.privacy.desc":
        "トラッキングゼロ、開発者サーバーなし、位置情報の端末内計算、および任意の個人 iCloud 同期について。",
      "home.cards.privacy.cta": "ポリシーを読む",
      "home.cards.terms.title": "利用規約",
      "home.cards.terms.desc":
        "App Store ライセンス条件、測位・安全に関する免責事項、共有時の責任およびライセンス表記。",
      "home.cards.terms.cta": "利用規約を読む",
      "home.cards.support.title": "サポート・FAQ",
      "home.cards.support.desc":
        "ホーム・ロック画面ウィジェットの追加、コンパス精度、iCloud 同期、場所の取り込み、お問い合わせ案内。",
      "home.cards.support.cta": "サポートを見る",
      "home.contact.aria": "お問い合わせ",
      "home.contact.title": "Anchor についてお困りですか？",
      "home.contact.desc":
        "ご質問、ご要望、プライバシーに関するお問い合わせはメールにていつでも受け付けております。",

      /* Privacy */
      "privacy.meta.title": "プライバシーポリシー — Anchor · 心のコンパス",
      "privacy.meta.description":
        "Anchor · 心のコンパスのプライバシーポリシー。トラッキングゼロ、開発者サーバーなし、位置情報の端末内処理、個人 iCloud 同期に対応。",
      "privacy.hero.eyebrow": "法務 · 01",
      "privacy.hero.title": "プライバシーポリシー",
      "privacy.hero.lead":
        "Anchor は、あなたの大切な場所・記憶・位置情報が常にあなただけのものとして保たれるよう、設計の段階からプライバシーを最優先しています。",
      "privacy.hero.metaProduct":
        "<strong>対象製品：</strong>Anchor · 心のコンパス（iOS）",
      "privacy.hero.metaDate":
        "<strong>発効日：</strong>2026年12月12日",
      "privacy.summary.aria": "プライバシー概要",
      "privacy.summary.eyebrow": "ひと目でわかるプライバシー",
      "privacy.summary.item1":
        "<strong>トラッキングゼロ</strong> — アプリやウェブサイトをまたいだ追跡は一切行いません。",
      "privacy.summary.item2":
        "<strong>広告・分析 SDK なし</strong> — 第三者の広告配信や行動計測 SDK を一切組み込んでいません。",
      "privacy.summary.item3":
        "<strong>開発者サーバーなし</strong> — Anchor の開発者がお客様のデータを収集、受信、保存することはありません。",
      "privacy.summary.item4":
        "<strong>アカウント登録不要</strong> — サインアップなしで、ダウンロード後すぐにお使いいただけます。",
      "privacy.s1.title": "1. 概要とプライバシーへの取り組み",
      "privacy.s1.p1":
        "本プライバシーポリシーは、Anchor の開発者が提供する <strong>Anchor</strong>（以下「当方」）において、Anchor の iOS アプリ、ホームおよびロック画面ウィジェット、ならびに共有拡張機能をご利用いただく際の情報の取り扱いについて説明するものです。",
      "privacy.s1.p2":
        'Apple のプライバシーマニフェスト（<span class="code-pill">PrivacyInfo.xcprivacy</span>）に厳密に準拠し、Anchor はアプリ間のトラッキングを一切行わず（<span class="code-pill">NSPrivacyTracking = false</span>）、開発者が管理するサーバー等へいかなる種類のデータも収集しません（<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>）。',
      "privacy.s2.title": "2. 位置情報データ",
      "privacy.s2.p1":
        "お客様が位置情報の利用を許可した場合、Anchor は直線距離、コンパス方位、到着判定、およびウィジェット表示を計算する目的でのみ、Apple CoreLocation を通じてお使いの端末内で位置情報を読み取ります。",
      "privacy.s2.li1":
        "現在地が開発者サーバーへ<strong>送信されることは一切なく</strong>、広告事業者等へ販売または共有されることもありません。",
      "privacy.s2.li2":
        "位置情報の許可は、いつでも <strong>iOS の「設定」&rarr;「プライバシーとセキュリティ」&rarr;「位置情報サービス」&rarr;「Anchor」</strong> から取り消すことができます。",
      "privacy.s2.li3":
        "位置情報の許可を取り消すと、位置情報へのアクセスは直ちに停止され、Anchor ウィジェット上のリアルタイム位置表示も消去されます。",
      "privacy.s3.title": "3. アンカー・メモ・訪問スタンプ",
      "privacy.s3.p1":
        "保存したアンカー、場所の名前、座標、個人のメモ、および訪問スタンプは、お使いの端末内にローカル保存されます。",
      "privacy.s3.p2":
        "お客様が任意で <strong>iCloud 同期</strong>をオンにした場合、データはお客様ご自身の <strong>Apple iCloud プライベートデータベース（CloudKit Private Database）</strong>のみを通じて、所有する Apple デバイス間で同期されます。Anchor の開発者はお客様のプライベート iCloud データベースにアクセスできず、内容を閲覧・取得・復元することはできません。",
      "privacy.s4.title": "4. 遠方の今・天気と空気感（任意）",
      "privacy.s4.p1":
        "Anchor には、保存した目的地の現地の天気や空気感を表示する任意機能があります。この機能を有効にした場合、Anchor はお客様自身の現在地ではなく、<strong>保存した目的地アンカーの地理座標のみ</strong>を <strong>Apple WeatherKit</strong> へ直接送信し、取得結果を端末内にキャッシュします。",
      "privacy.s4.p2":
        "遠方の天気表示は、Anchor アプリ内の「設定」からいつでもオフにできます。",
      "privacy.s5.title": "5. 地図・検索・経路",
      "privacy.s5.p1":
        "場所をすばやくプライベートに見つけられるよう、Anchor は内蔵のオフライン世界都市インデックス（CC BY 4.0 ライセンスの GeoNames データに基づく）と、オンライン検索・地図表示・経路見積もり用の <strong>Apple MapKit</strong> を組み合わせています。",
      "privacy.s5.p2":
        "Apple MapKit を介して送信されるオンライン検索、地図タイル、または経路リクエストは、Apple のプライバシーポリシーに従って Apple により直接処理されます。",
      "privacy.s6.title": "6. 距離ポストカード・カメラ・写真・共有拡張機能",
      "privacy.s6.li1":
        "<strong>距離ポストカード：</strong>ポストカード画像は、お客様が明示的に作成または共有したときにのみ端末内で生成されます。QR コードは初期状態でオフになっており、書き出し前に出発方角やひとことメモを隠す専用スイッチも用意されています。",
      "privacy.s6.li2":
        "<strong>共有拡張機能：</strong>外部のリンクや場所情報は、お客様が iOS の共有シートから明示的に Anchor を選択した場合にのみ取り込まれます。",
      "privacy.s6.li3":
        "<strong>カメラ（任意）：</strong>共有された Anchor ポストカードの QR コードを読み取る場合にのみ許可を求めます。カメラ映像は端末内でのみ処理され、保存や外部送信は一切行われません。",
      "privacy.s6.li4":
        "<strong>写真への追加のみ（任意）：</strong>作成したポストカードを写真ライブラリへ保存する場合にのみ許可を求めます。Anchor が既存の写真を読み取ることはありません。",
      "privacy.s7.title": "7. 端末内共有ストレージ（UserDefaults および App Group）",
      "privacy.s7.p1":
        'Apple プライバシーマニフェスト（<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>、理由コード <span class="code-pill">CA92.1</span> および <span class="code-pill">1C8F.1</span>）に基づき、Anchor はローカルの UserDefaults と Apple App Group コンテナを、環境設定（距離単位、外観、到着の判定範囲など）の保持および本体アプリ・ホーム／ロック画面ウィジェット・共有拡張機能間での軽量表示スナップショット共有のみに使用します。これらのデータが端末外へ送信されることはありません。',
      "privacy.s8.title": "8. データの削除と管理",
      "privacy.s8.p1": "Anchor で作成したすべてのデータは、お客様ご自身で完全に管理できます。",
      "privacy.s8.li1":
        "個別のアンカー、メモ、訪問スタンプはアプリ内からいつでも削除できます。",
      "privacy.s8.li2":
        "端末から Anchor をアンインストールすると、ローカルの全アプリデータが削除されます。",
      "privacy.s8.li3":
        "Anchor の設定で iCloud 同期をオフにするか、<strong>iOS の「設定」&rarr;「Apple Account」&rarr;「iCloud」</strong>から Anchor の iCloud データを削除できます。",
      "privacy.s9.title": "9. お子様のプライバシー",
      "privacy.s9.p1":
        "Anchor はいかなるユーザーからも個人情報を収集しないため、13歳未満のお子様（またはお住まいの法域におけるデジタル同意年齢未満の方）から意図的に個人データを収集することはありません。",
      "privacy.s10.title": "10. 本ポリシーの変更",
      "privacy.s10.p1":
        "当方は、アプリのアップデートや法令上の要件に応じて本プライバシーポリシーを随時改定することがあります。変更内容は発効日を更新のうえ本ページに掲載します。",
      "privacy.s11.title": "11. お問い合わせ",
      "privacy.s11.p1":
        '本プライバシーポリシーまたは Anchor における情報の取り扱いに関するご質問は、<a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a> までお問い合わせください。',
      "privacy.related.terms": "利用規約 →",
      "privacy.related.support": "サポート・FAQ →",

      /* Terms */
      "terms.meta.title": "利用規約 — Anchor · 心のコンパス",
      "terms.meta.description":
        "Anchor · 心のコンパスの利用規約、測位・安全に関する免責事項、および第三者ライセンス表記です。",
      "terms.hero.eyebrow": "法務 · 02",
      "terms.hero.title": "利用規約",
      "terms.hero.lead":
        "Anchor · 心のコンパスをご利用になる前に、本規約および測位・安全に関する免責事項をよくお読みください。",
      "terms.hero.metaProduct":
        "<strong>対象製品：</strong>Anchor · 心のコンパス（iOS）",
      "terms.hero.metaDate":
        "<strong>発効日：</strong>2026年12月12日",
      "terms.disclaimer.aria": "測位および安全に関する重要な免責事項",
      "terms.disclaimer.label": "測位・安全に関する重要な免責事項",
      "terms.disclaimer.title":
        "個人的な記念・参考用途に限ります — 安全に関わるナビゲーションには使用できません",
      "terms.disclaimer.p1":
        "Anchor が表示するコンパス方位、直線距離・推定距離、到着通知、訪問スタンプ、および遠方の目的地天気は、すべて個人的な記念、想いを馳せる体験、および日常的な参考のみを目的として提供されます。",
      "terms.disclaimer.p2":
        "<strong>自動車・自転車・歩行者向けの安全ナビゲーション、航空、航海・船舶航行、山岳・野外サバイバル、測量、または緊急救助の目的で Anchor を使用しないでください。</strong>磁気干渉、金属構造物、マグネット付きケースやアクセサリ、屋内での信号減衰、センサーの校正状態、GPS の誤差により、方位や距離の精度は大きく左右される場合があります。常に周囲の実際の状況を確認し、公式の標識や地域の法令に従ってください。",
      "terms.s1.title": "1. ライセンスおよび Apple 標準 EULA",
      "terms.s1.p1":
        '<strong>Anchor · 心のコンパス</strong>は、Apple App Store を通じて Anchor の開発者よりお客様へ販売ではなく利用許諾される有料 iOS アプリケーションです。Anchor をダウンロードまたは使用することにより、お客様は本利用規約および Apple の<a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">ライセンスアプリケーションエンドユーザー使用許諾契約（標準 EULA）</a>に同意したものとみなされます。',
      "terms.s1.p2":
        "購入、課金、ファミリー共有の対象可否、および返金申請はすべて Apple メディアサービス利用規約に基づき Apple により処理されます。App Store のライセンス条件や配信者としての Apple の役割に関して本規約と Apple 標準 EULA に齟齬がある場合は、Apple 標準 EULA が優先されます。",
      "terms.s2.title": "2. ユーザーコンテンツと共有に関する責任",
      "terms.s2.p1":
        "お客様が Anchor 内で作成したすべてのアンカー、座標、個人メモ、訪問スタンプ、および距離ポストカードの権利はすべてお客様に帰属します。",
      "terms.s2.p2":
        "距離ポストカードや場所リンクを書き出しまたは共有する際は、含まれる情報（座標、出発方角、個人メモ、任意の QR コード等）をお客様ご自身の責任で確認し、ご自身および第三者のプライバシー、同意、安全を尊重してください。",
      "terms.s3.title": "3. 第三者サービスおよびオープンソース表記",
      "terms.s3.p1":
        "Anchor は一部の Apple システムサービスおよびオープンライセンス素材を利用しています。ネットワークを使用する Apple サービスの可用性および正確性は、端末の通信環境と Apple のサービス稼働状況に依存します。",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "地図表示、オンライン場所検索、経路見積もりは Apple Inc. により提供されます。",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "任意の目的地天気データは Apple Inc. により提供されます。",
      "terms.s3.attr3.title": "Apple iCloud（CloudKit）",
      "terms.s3.attr3.desc":
        "任意のデバイス間同期は、お客様個人の Apple iCloud プライベートデータベースに保存されます。",
      "terms.s3.attr4.title": "GeoNames（CC BY 4.0）",
      "terms.s3.attr4.desc":
        "内蔵のオフライン世界都市インデックスは、クリエイティブ・コモンズ 表示 4.0 国際ライセンスの下で提供される GeoNames 地理データに基づいています。",
      "terms.s3.attr5.title": "Outfit フォント（SIL OFL 1.1）",
      "terms.s3.attr5.desc":
        "Anchor のタイポグラフィには SIL Open Font License Version 1.1 に基づく Outfit 書体が含まれています。",
      "terms.s4.title": "4. 保証の否認",
      "terms.s4.p1":
        "適用法令により許容される最大限の範囲において、Anchor は明示・黙示・法定を問わずいかなる保証（商品性、特定目的への適合性、正確性、非侵害の黙示的保証を含みますがこれに限りません）もなく、<strong>「現状有姿」</strong>および<strong>「提供可能な状態」</strong>で提供されます。当方は、コンパス表示、距離、天気データ、または iCloud 同期が中断せず無誤謬であることを保証しません。",
      "terms.s5.title": "5. 責任の制限",
      "terms.s5.p1":
        "適用法令により許容される最大限の範囲において、Anchor の開発者は、Anchor の利用または利用不能から生じるいかなる間接損害、付随的損害、特別損害、結果的損害、懲罰的損害、ならびに方位表示・距離推定・到着通知・遠方天気情報への依拠に起因する人身傷害、物的損害またはデータ損失についても責任を負いません。",
      "terms.s6.title": "6. 本規約の変更",
      "terms.s6.p1":
        "当方は本利用規約を随時更新することがあります。改定後の規約は、発効日を更新して本ページに掲載された時点で効力を生じます。改定後に Anchor を継続利用された場合、改定後の規約に同意したものとみなされます。",
      "terms.s7.title": "7. お問い合わせ",
      "terms.s7.p1":
        '本利用規約、ライセンス、または権利表記に関するお問い合わせは、<a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a> までご連絡ください。',
      "terms.related.privacy": "プライバシーポリシー →",
      "terms.related.support": "サポート・FAQ →",

      /* Support */
      "support.meta.title": "サポート・FAQ — Anchor · 心のコンパス",
      "support.meta.description":
        "iOSアプリ「Anchor · 心のコンパス」のよくある質問とメールサポート案内です。",
      "support.hero.eyebrow": "サポート · 03",
      "support.hero.title": "サポート・FAQ",
      "support.hero.lead":
        "Anchor · 心のコンパスに関するよくあるご質問と、メールでのお問い合わせ窓口です。",
      "support.contact.aria": "サポートへのお問い合わせ",
      "support.contact.title": "メールサポート",
      "support.contact.desc":
        "迅速にご案内できるよう、ご利用の iOS バージョン、機種名、状況の概要を添えてご連絡ください。",
      "support.faq.aria": "よくある質問",
      "support.faq.eyebrow": "よくある質問（FAQ）",
      "support.faq.q1.title": "ホーム・ロック画面ウィジェットの追加方法",
      "support.faq.q1.body":
        "ホーム画面の何もない場所を長押しし、<strong>編集 &rarr; ウィジェットを追加</strong>（または <strong>+</strong> ボタン）をタップして <strong>Anchor</strong> を検索し、お好みのサイズを追加します。ロック画面では画面を長押しして<strong>カスタマイズ</strong>をタップし、ウィジェット領域から Anchor を追加してください。配置したウィジェットを長押しして<strong>ウィジェットを編集</strong>を選ぶと、特定のアンカーを固定したり、現在のコンパス対象に連動させたりできます。",
      "support.faq.q2.title": "位置情報とコンパスの精度について",
      "support.faq.q2.body":
        "Anchor は<strong>このAppの使用中</strong>の位置情報許可と iPhone 内蔵の磁気センサーを用いて、方位と距離を端末内で計算します。針がずれたり揺れたりする場合は、マグネット式ホルダーや MagSafe アクセサリ、鉄骨構造物から離れ、<strong>iOS の「設定」&rarr;「プライバシーとセキュリティ」&rarr;「位置情報サービス」&rarr;「システムサービス」</strong>で<strong>コンパス調整</strong>がオンになっていることを確認のうえ、屋外で端末をゆっくり「8」の字に傾けてみてください。",
      "support.faq.q3.title": "iPhone と iPad 間での iCloud 同期",
      "support.faq.q3.body":
        "各デバイスで同じ Apple Account にサインインし iCloud Drive をオンにした状態で、Anchor の設定タブから <strong>iCloud 同期</strong>を有効にしてください。アンカー、メモ、訪問スタンプはお客様個人の Apple iCloud プライベートデータベースを通じて自動同期されます。変更がすぐ反映されない場合は、両端末がオンラインであり省データモードになっていないかご確認ください。",
      "support.faq.q4.title": "地図アプリから場所を取り込む",
      "support.faq.q4.body":
        "Apple マップや Google マップなど対応する地図アプリで場所またはピンを選択し、iOS の<strong>共有</strong>ボタンをタップして共有シートから <strong>Anchor</strong> を選ぶと、そのままアンカーとして保存できます。また、Anchor 内から友だちの距離ポストカードの QR コードを読み取って、1ステップで場所を追加することもできます。",
      "support.faq.q5.title": "到着の判定範囲と訪問スタンプ",
      "support.faq.q5.body":
        "保存したアンカーから設定済みの<strong>到着の判定範囲</strong>内に入ると、Anchor が到着を検知し、その場所の思い出として<strong>訪問スタンプ</strong>を記録できます。到着の判定範囲プリセットは、街区や小さなお店、広いランドマークに合わせて Anchor の設定タブからいつでも調整可能です。",
      "support.faq.q6.title": "プライバシーとオフライン利用",
      "support.faq.q6.body":
        "保存済みの場所、コンパス方位、直線距離、および内蔵の世界都市インデックス検索はすべてオフラインで動作し、トラッキング・広告・開発者サーバーは一切ありません。Apple MapKit によるオンライン検索や経路プレビュー、Apple WeatherKit による遠方の天気表示、個人 iCloud 同期などの任意機能は、ご利用または有効化した際にのみ Apple サービスと直接通信します。",
      "support.related.privacy": "プライバシーポリシー →",
      "support.related.terms": "利用規約 →"
    },

    ko: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Anchor 홈",
      "common.navAria": "주요 탐색",
      "common.langAria": "언어 선택",
      "common.nav.privacy": "개인정보",
      "common.nav.terms": "약관",
      "common.nav.support": "지원",
      "common.relatedAria": "관련 페이지",
      "common.footer.overview": "개요",
      "common.footer.privacy": "개인정보 처리방침",
      "common.footer.terms": "이용약관",
      "common.footer.support": "지원",

      /* Home */
      "home.meta.title": "Anchor · 마음의 나침반 — 법적 고지 및 지원",
      "home.meta.description":
        "iOS용 Anchor · 마음의 나침반 공식 개인정보 처리방침, 이용약관 및 고객 지원 센터입니다.",
      "home.hero.eyebrow": "iOS 앱 · 법적 고지 및 지원",
      "home.hero.title": "Anchor · 마음의 나침반",
      "home.hero.lead":
        "소중한 장소와 그리운 사람을 향하는 고요한 나침반. 방위, 직선 거리, 방문 스탬프, 그리고 먼 곳의 낮과 밤을 iPhone과 iPad에서 프라이빗하게 보여드립니다.",
      "home.cards.aria": "문서 목록",
      "home.cards.privacy.title": "개인정보 처리방침",
      "home.cards.privacy.desc":
        "추적 없음, 개발자 서버 없음, 기기 내 위치 계산 및 선택적 개인 iCloud 동기화 안내.",
      "home.cards.privacy.cta": "방침 읽기",
      "home.cards.terms.title": "이용약관",
      "home.cards.terms.desc":
        "App Store 라이선스 조건, 공간 및 안전 면책 조항, 공유 책임 및 오픈소스 고지.",
      "home.cards.terms.cta": "약관 읽기",
      "home.cards.support.title": "지원 및 FAQ",
      "home.cards.support.desc":
        "홈 및 잠금 화면 위젯 추가, 나침반 정확도, iCloud 동기화, 장소 가져오기 및 문의 안내.",
      "home.cards.support.cta": "지원 보기",
      "home.contact.aria": "문의하기",
      "home.contact.title": "Anchor 사용 중 도움이 필요하신가요?",
      "home.contact.desc":
        "질문, 의견 또는 개인정보 관련 문의는 언제든지 이메일로 보내주세요.",

      /* Privacy */
      "privacy.meta.title": "개인정보 처리방침 — Anchor · 마음의 나침반",
      "privacy.meta.description":
        "Anchor · 마음의 나침반 개인정보 처리방침. 추적 없음, 개발자 서버 없음, 기기 내 위치 계산, 선택적 개인 iCloud 동기화.",
      "privacy.hero.eyebrow": "법적 고지 · 01",
      "privacy.hero.title": "개인정보 처리방침",
      "privacy.hero.lead":
        "Anchor는 사용자의 장소, 추억, 위치 정보가 온전히 사용자만의 것으로 남도록 처음부터 프라이버시를 최우선으로 설계되었습니다.",
      "privacy.hero.metaProduct":
        "<strong>제품명:</strong> Anchor · 마음의 나침반 (iOS)",
      "privacy.hero.metaDate":
        "<strong>시행일:</strong> 2026년 12월 12일",
      "privacy.summary.aria": "개인정보 요약",
      "privacy.summary.eyebrow": "한눈에 보기",
      "privacy.summary.item1":
        "<strong>추적 제로</strong> — 다른 앱이나 웹사이트 전반에 걸쳐 사용자를 추적하지 않습니다.",
      "privacy.summary.item2":
        "<strong>광고 및 분석 SDK 없음</strong> — 제3자 광고나 행동 분석 텔레메트리 SDK를 전혀 포함하지 않습니다.",
      "privacy.summary.item3":
        "<strong>개발자 서버 없음</strong> — Anchor 개발자는 사용자의 데이터를 수집, 수신 또는 저장하지 않습니다.",
      "privacy.summary.item4":
        "<strong>계정 불필요</strong> — 회원가입이나 로그인 없이 즉시 Anchor를 사용할 수 있습니다.",
      "privacy.s1.title": "1. 개요 및 개인정보 보호 약속",
      "privacy.s1.p1":
        '본 개인정보 처리방침은 Anchor 개발자가 제작한 <strong>Anchor</strong>(이하 "당사")가 사용자가 Anchor iOS 앱, 홈 및 잠금 화면 위젯, 공유 확장 프로그램을 사용할 때 정보를 어떻게 처리하는지 설명합니다.',
      "privacy.s1.p2":
        'Apple 개인정보 보호 매니페스트(<span class="code-pill">PrivacyInfo.xcprivacy</span>)를 엄격히 준수하여, Anchor는 앱 간 추적을 전혀 수행하지 않으며(<span class="code-pill">NSPrivacyTracking = false</span>) 개발자가 운영하는 인프라로 어떠한 유형의 데이터도 수집하지 않습니다(<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. 위치 데이터",
      "privacy.s2.p1":
        "사용자가 위치 권한을 허용하면, Anchor는 직선 거리, 나침반 방위, 도착 감지 및 위젯 표시를 계산하기 위해 오직 기기 내에서만 Apple CoreLocation을 통해 기기의 위치를 읽습니다.",
      "privacy.s2.li1":
        "사용자의 실시간 위치는 개발자 서버로 <strong>절대 업로드되지 않으며</strong>, 광고주에게 판매되거나 공유되지 않습니다.",
      "privacy.s2.li2":
        "위치 권한은 언제든지 <strong>iOS 설정 &rarr; 개인정보 보호 및 보안 &rarr; 위치 서비스 &rarr; Anchor</strong>에서 철회할 수 있습니다.",
      "privacy.s2.li3":
        "위치 권한을 철회하면 위치 접근이 즉시 중단되며 Anchor 위젯의 실시간 위치 표시도 초기화됩니다.",
      "privacy.s3.title": "3. 앵커, 메모 및 방문 스탬프",
      "privacy.s3.p1":
        "저장된 앵커, 장소 이름, 좌표, 개인 메모 및 방문 스탬프는 사용자의 기기 내부에 로컬로 저장됩니다.",
      "privacy.s3.p2":
        "사용자가 <strong>iCloud 동기화</strong>를 켜면 데이터는 오직 사용자 본인의 <strong>Apple iCloud 비공개 데이터베이스(CloudKit Private Database)</strong>를 통해서만 개인 Apple 기기 간에 동기화됩니다. Anchor 개발자는 사용자의 비공개 iCloud 데이터베이스에 접근할 수 없으며 저장된 데이터를 열람, 판독 또는 복구할 수 없습니다.",
      "privacy.s4.title": "4. 먼 곳의 날씨와 분위기 (선택 사항)",
      "privacy.s4.p1":
        "Anchor는 저장한 목적지의 현지 날씨와 분위기를 보여주는 선택 기능을 제공합니다. 이 기능을 활성화하면 Anchor는 사용자의 실시간 위치가 아닌 <strong>저장된 목적지 앵커의 지리적 좌표만</strong> <strong>Apple WeatherKit</strong>으로 직접 전송하며, 응답 결과를 기기 내부에 캐시합니다.",
      "privacy.s4.p2":
        "먼 곳의 날씨 표시는 Anchor 앱 내 설정에서 언제든지 끌 수 있습니다.",
      "privacy.s5.title": "5. 지도, 검색 및 경로",
      "privacy.s5.p1":
        "장소를 빠르고 프라이빗하게 찾을 수 있도록 Anchor는 내장된 오프라인 글로벌 도시 색인(CC BY 4.0 라이선스의 GeoNames 데이터 기반)과 온라인 장소 검색, 지도 렌더링 및 경로 예상을 위한 <strong>Apple MapKit</strong>을 함께 사용합니다.",
      "privacy.s5.p2":
        "Apple MapKit을 통해 전송되는 온라인 검색, 지도 타일 또는 경로 요청은 Apple의 개인정보 처리방침에 따라 Apple이 직접 처리합니다.",
      "privacy.s6.title": "6. 거리 엽서, 카메라, 사진 및 공유 확장 프로그램",
      "privacy.s6.li1":
        "<strong>거리 엽서:</strong> 엽서 이미지는 사용자가 명시적으로 생성하거나 공유할 때만 기기 내에서 생성됩니다. QR 코드는 기본적으로 꺼져 있으며, 내보내기 전에 출발 방향과 개인 메모를 숨길 수 있는 전용 스위치를 제공합니다.",
      "privacy.s6.li2":
        "<strong>공유 확장 프로그램:</strong> 외부 링크나 장소는 사용자가 iOS 공유 시트에서 직접 Anchor를 선택했을 때만 가져옵니다.",
      "privacy.s6.li3":
        "<strong>카메라 (선택 사항):</strong> 공유받은 Anchor 엽서의 QR 코드를 스캔할 때만 권한을 요청합니다. 카메라 화면은 오직 기기 내에서만 처리되며 저장되거나 외부로 전송되지 않습니다.",
      "privacy.s6.li4":
        "<strong>사진 라이브러리 추가 전용 (선택 사항):</strong> 생성된 엽서를 사진 앱에 저장할 때만 권한을 요청합니다. Anchor는 사용자의 기존 사진 라이브러리를 읽지 않습니다.",
      "privacy.s7.title": "7. 기기 내 공유 저장소 (UserDefaults 및 App Group)",
      "privacy.s7.p1":
        'Apple 개인정보 보호 매니페스트(<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, 사유 <span class="code-pill">CA92.1</span> 및 <span class="code-pill">1C8F.1</span>)에 따라, Anchor는 거리 단위·테마·도착 판정 범위 등의 사용자 설정을 유지하고 메인 앱, 홈/잠금 화면 위젯 및 공유 확장 프로그램 간에 가벼운 표시 스냅샷을 공유하기 위한 목적으로만 로컬 UserDefaults와 Apple App Group 컨테이너를 사용합니다. 이 저장소의 데이터는 기기 외부로 전송되지 않습니다.',
      "privacy.s8.title": "8. 데이터 삭제 및 사용자 제어권",
      "privacy.s8.p1": "Anchor에서 생성된 모든 데이터에 대한 완전한 제어권은 사용자에게 있습니다.",
      "privacy.s8.li1":
        "앱 내에서 개별 앵커, 메모 또는 방문 스탬프를 언제든지 삭제할 수 있습니다.",
      "privacy.s8.li2":
        "기기에서 Anchor 앱을 삭제하면 모든 로컬 앱 데이터가 제거됩니다.",
      "privacy.s8.li3":
        "Anchor 설정에서 iCloud 동기화를 끄거나 <strong>iOS 설정 &rarr; Apple 계정 &rarr; iCloud</strong>에서 Anchor의 iCloud 데이터를 삭제할 수 있습니다.",
      "privacy.s9.title": "9. 아동의 개인정보 보호",
      "privacy.s9.p1":
        "Anchor는 어떠한 사용자로부터도 개인정보를 수집하지 않으므로, 만 13세 미만 아동(또는 거주 관할권의 법정 디지털 동의 연령 미만 미성년자)의 개인정보를 의도적으로 수집하지 않습니다.",
      "privacy.s10.title": "10. 본 방침의 변경",
      "privacy.s10.p1":
        "당사는 앱 업데이트 또는 법적 요구 사항을 반영하기 위해 본 개인정보 처리방침을 수시로 개정할 수 있습니다. 변경 사항은 갱신된 시행일과 함께 본 페이지에 게시됩니다.",
      "privacy.s11.title": "11. 문의",
      "privacy.s11.p1":
        '본 개인정보 처리방침 또는 Anchor의 정보 처리 방식에 대해 궁금한 점이 있으시면 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>으로 문의해 주세요.',
      "privacy.related.terms": "이용약관 →",
      "privacy.related.support": "지원 및 FAQ →",

      /* Terms */
      "terms.meta.title": "이용약관 — Anchor · 마음의 나침반",
      "terms.meta.description":
        "Anchor · 마음의 나침반 이용약관, 공간 및 안전 면책 조항 및 제3자 오픈소스 고지입니다.",
      "terms.hero.eyebrow": "법적 고지 · 02",
      "terms.hero.title": "이용약관",
      "terms.hero.lead":
        "Anchor · 마음의 나침반을 사용하기 전에 본 이용약관과 공간 및 안전 면책 조항을 주의 깊게 읽어주세요.",
      "terms.hero.metaProduct":
        "<strong>제품명:</strong> Anchor · 마음의 나침반 (iOS)",
      "terms.hero.metaDate":
        "<strong>시행일:</strong> 2026년 12월 12일",
      "terms.disclaimer.aria": "중요 공간 및 안전 면책 조항",
      "terms.disclaimer.label": "중요 공간 및 안전 면책 조항",
      "terms.disclaimer.title":
        "개인적인 기념 및 참고 전용 — 안전이 중요한 내비게이션 용도 금지",
      "terms.disclaimer.p1":
        "Anchor에서 제공하는 나침반 방위, 직선 및 예상 거리, 도착 알림, 방문 스탬프 및 먼 곳의 날씨 정보는 오직 개인적인 기념, 정서적 회상 및 가벼운 참고 목적으로만 제공됩니다.",
      "terms.disclaimer.p2":
        "<strong>자동차, 자전거 또는 보행자 안전 내비게이션, 항공, 해상·선박 항법, 야외 생존, 측량 또는 긴급 구조 목적으로 Anchor를 사용하지 마십시오.</strong> 자기 간섭, 금속 구조물, 자석 케이스 또는 액세서리, 실내 신호 감쇠, 센서 보정 상태 및 GPS 오차로 인해 방위와 거리 정확도가 크게 달라질 수 있습니다. 항상 실제 주변 환경에 주의를 기울이고 공식 표지판과 현지 법규를 준수하십시오.",
      "terms.s1.title": "1. 라이선스 및 Apple 표준 EULA",
      "terms.s1.p1":
        '<strong>Anchor · 마음의 나침반</strong>은 Anchor 개발자가 Apple App Store를 통해 사용자에게 판매가 아닌 사용 허가(라이선스)하는 유료 iOS 애플리케이션입니다. Anchor를 다운로드하거나 사용함으로써 사용자는 본 이용약관과 함께 Apple의 <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">라이선스 애플리케이션 최종 사용자 사용권 계약(표준 EULA)</a>에 동의하게 됩니다.',
      "terms.s1.p2":
        "구매, 결제, 가족 공유 자격 및 환불 요청은 Apple 미디어 서비스 이용약관에 따라 전적으로 Apple이 처리합니다. App Store 라이선스 또는 유통사로서의 Apple의 역할과 관련하여 본 약관과 Apple 표준 EULA 간에 충돌이 있는 경우 Apple 표준 EULA가 우선합니다.",
      "terms.s2.title": "2. 사용자 콘텐츠 및 공유 책임",
      "terms.s2.p1":
        "사용자는 Anchor에서 생성한 모든 앵커, 좌표, 개인 메모, 방문 스탬프 및 거리 엽서에 대한 완전한 소유권을 보유합니다.",
      "terms.s2.p2":
        "거리 엽서나 장소 링크를 내보내거나 공유할 때 포함된 정보(좌표, 출발 방향, 개인 메모 또는 선택적 QR 코드 등)를 검토하고 본인과 타인의 프라이버시, 동의 및 안전을 존중할 책임은 전적으로 사용자에게 있습니다.",
      "terms.s3.title": "3. 제3자 서비스 및 오픈소스 고지",
      "terms.s3.p1":
        "Anchor는 일부 Apple 시스템 서비스 및 오픈 라이선스 리소스를 통합합니다. 네트워크 기반 Apple 서비스의 가용성과 정확성은 사용자의 기기 연결 상태와 Apple 서비스 상태에 따라 달라집니다.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "지도, 온라인 장소 검색 및 경로 예상 기능은 Apple Inc.에서 제공합니다.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "선택적 목적지 날씨 데이터는 Apple Inc.에서 제공합니다.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "선택적 기기 간 동기화 데이터는 사용자 개인의 Apple iCloud 비공개 데이터베이스에 저장됩니다.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "내장 오프라인 글로벌 도시 색인은 크리에이티브 커먼즈 저작자표시 4.0 국제 라이선스(CC BY 4.0)에 따라 제공되는 GeoNames 지리 데이터를 기반으로 합니다.",
      "terms.s3.attr5.title": "Outfit 글꼴 (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "Anchor의 타이포그래피에는 SIL Open Font License 버전 1.1에 따라 라이선스된 Outfit 서체가 포함됩니다.",
      "terms.s4.title": "4. 보증의 부인",
      "terms.s4.p1":
        '관련 법률이 허용하는 최대 범위 내에서 Anchor는 상품성, 특정 목적에의 적합성, 정확성 또는 비침해에 대한 묵시적 보증을 포함하여 명시적·묵시적·법정 어떠한 보증도 없이 <strong>"있는 그대로(AS IS)"</strong> 및 <strong>"이용 가능한 상태로(AS AVAILABLE)"</strong> 제공됩니다. 당사는 나침반 측정값, 거리, 날씨 데이터 또는 iCloud 동기화가 중단 없이 오류가 없음을 보증하지 않습니다.',
      "terms.s5.title": "5. 책임의 제한",
      "terms.s5.p1":
        "관련 법률이 허용하는 최대 범위 내에서 Anchor 개발자는 Anchor의 사용 또는 사용 불가로 인해 발생하는 간접적, 부수적, 특별, 결과적 또는 징벌적 손해나, 방향 지시·거리 추정·도착 알림·먼 곳의 날씨 정보에 의존하여 발생한 신체 상해, 재산 피해 또는 데이터 손실에 대해 책임을 지지 않습니다.",
      "terms.s6.title": "6. 약관의 변경",
      "terms.s6.p1":
        "당사는 본 이용약관을 수시로 개정할 수 있습니다. 개정된 약관은 수정된 시행일과 함께 본 페이지에 게시되는 시점에 효력이 발생하며, 개정 이후에도 Anchor를 계속 사용하는 경우 개정된 약관에 동의한 것으로 간주됩니다.",
      "terms.s7.title": "7. 문의",
      "terms.s7.p1":
        '본 이용약관, 라이선스 또는 저작권 고지에 관한 문의는 <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>으로 연락해 주세요.',
      "terms.related.privacy": "개인정보 처리방침 →",
      "terms.related.support": "지원 및 FAQ →",

      /* Support */
      "support.meta.title": "지원 및 FAQ — Anchor · 마음의 나침반",
      "support.meta.description":
        "iOS용 Anchor · 마음의 나침반 자주 묻는 질문 및 이메일 지원 안내입니다.",
      "support.hero.eyebrow": "지원 · 03",
      "support.hero.title": "지원 및 FAQ",
      "support.hero.lead":
        "Anchor · 마음의 나침반에 대해 자주 묻는 질문과 이메일 직접 지원 안내입니다.",
      "support.contact.aria": "지원 문의",
      "support.contact.title": "이메일 직접 지원",
      "support.contact.desc":
        "빠른 안내를 위해 사용 중인 iOS 버전, 기기 모델, 발생 상황에 대한 간단한 설명을 함께 적어 보내주세요.",
      "support.faq.aria": "자주 묻는 질문",
      "support.faq.eyebrow": "자주 묻는 질문 (FAQ)",
      "support.faq.q1.title": "홈 및 잠금 화면 위젯 추가하기",
      "support.faq.q1.body":
        "홈 화면의 빈 공간을 길게 누른 뒤 <strong>편집 &rarr; 위젯 추가</strong>(또는 <strong>+</strong> 버튼)를 탭하고 <strong>Anchor</strong>를 검색해 원하는 크기를 선택하세요. 잠금 화면에서는 화면을 길게 누른 뒤 <strong>사용자화</strong>를 탭하고 위젯 영역에서 Anchor를 추가할 수 있습니다. 배치된 위젯을 길게 누르고 <strong>위젯 편집</strong>을 선택하면 특정 앵커를 고정하거나 현재 활성 나침반 대상을 따라가도록 설정할 수 있습니다.",
      "support.faq.q2.title": "위치 권한 및 나침반 정확도",
      "support.faq.q2.body":
        "Anchor는 <strong>앱을 사용하는 동안</strong> 위치 권한과 iPhone 내장 자력계를 사용해 기기 내에서 방위와 거리를 계산합니다. 바늘이 일정하게 치우치거나 흔들린다면 자석 거치대, MagSafe 액세서리 또는 철제 구조물에서 멀리 떨어지고, <strong>iOS 설정 &rarr; 개인정보 보호 및 보안 &rarr; 위치 서비스 &rarr; 시스템 서비스</strong>에서 <strong>나침반 보정</strong>이 켜져 있는지 확인한 뒤 야외에서 기기를 부드럽게 8자 모양으로 움직여 보세요.",
      "support.faq.q3.title": "iPhone 및 iPad 간 iCloud 동기화",
      "support.faq.q3.body":
        "각 기기에서 동일한 Apple 계정에 로그인하고 iCloud Drive가 켜져 있는 상태에서 Anchor 설정 탭의 <strong>iCloud 동기화</strong>를 켜세요. 앵커, 개인 메모 및 방문 스탬프가 개인 Apple iCloud 비공개 데이터베이스를 통해 자동으로 동기화됩니다. 변경 사항이 바로 나타나지 않으면 두 기기 모두 온라인 상태이며 저데이터 모드가 꺼져 있는지 확인해 주세요.",
      "support.faq.q4.title": "지도 앱에서 장소 가져오기",
      "support.faq.q4.body":
        "Apple 지도, Google 지도 또는 기타 지원되는 지도 앱에서 장소나 핀을 선택한 뒤 iOS <strong>공유</strong> 버튼을 탭하고 공유 시트에서 <strong>Anchor</strong>를 선택하면 바로 앵커로 저장됩니다. 또한 Anchor 앱 내에서 친구가 공유한 거리 엽서의 QR 코드를 스캔해 한 번에 장소를 추가할 수도 있습니다.",
      "support.faq.q5.title": "도착 판정 범위 및 방문 스탬프",
      "support.faq.q5.body":
        "저장된 앵커의 설정된 <strong>도착 판정 범위</strong> 안으로 들어서면 Anchor가 도착을 인식하고 해당 장소에 <strong>방문 스탬프</strong>를 기록해 순간을 기념할 수 있습니다. Anchor 설정 탭에서 골목, 동네 또는 넓은 랜드마크에 맞게 도착 판정 범위 프리셋을 언제든지 조정할 수 있습니다.",
      "support.faq.q6.title": "개인정보 보호 및 오프라인 사용",
      "support.faq.q6.body":
        "저장된 장소, 나침반 방위, 직선 거리 및 내장 글로벌 도시 색인 검색은 추적·광고·개발자 서버 없이 완전히 오프라인으로 작동합니다. Apple MapKit 장소 검색 및 경로 미리보기, Apple WeatherKit 목적지 날씨, 개인 iCloud 동기화 같은 선택적 온라인 기능은 사용자가 직접 사용하거나 활성화할 때만 Apple 서비스와 직접 통신합니다.",
      "support.related.privacy": "개인정보 처리방침 →",
      "support.related.terms": "이용약관 →"
    },

    fr: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Accueil Anchor",
      "common.navAria": "Navigation principale",
      "common.langAria": "Langue",
      "common.nav.privacy": "Confidentialité",
      "common.nav.terms": "Conditions",
      "common.nav.support": "Assistance",
      "common.relatedAria": "Pages associées",
      "common.footer.overview": "Aperçu",
      "common.footer.privacy": "Politique de confidentialité",
      "common.footer.terms": "Conditions d’utilisation",
      "common.footer.support": "Assistance",

      /* Home */
      "home.meta.title": "Anchor · Boussole du cœur — Mentions légales et assistance",
      "home.meta.description":
        "Politique de confidentialité, conditions d’utilisation et centre d’assistance officiels d’Anchor · Boussole du cœur sur iOS.",
      "home.hero.eyebrow": "App iOS · Mentions légales et assistance",
      "home.hero.title": "Anchor · Boussole du cœur",
      "home.hero.lead":
        "Une boussole apaisée dédiée aux lieux et aux proches qui comptent pour vous — affichant cap, distance à vol d’oiseau, cachets de visite et météo lointaine en toute confidentialité sur votre iPhone et votre iPad.",
      "home.cards.aria": "Documentation",
      "home.cards.privacy.title": "Politique de confidentialité",
      "home.cards.privacy.desc":
        "Zéro pistage, aucun serveur développeur, calcul de position sur l’appareil et synchronisation iCloud privée facultative.",
      "home.cards.privacy.cta": "Lire la politique",
      "home.cards.terms.title": "Conditions d’utilisation",
      "home.cards.terms.desc":
        "Licence App Store, avertissement de sécurité et de repérage, responsabilité de partage et crédits.",
      "home.cards.terms.cta": "Lire les conditions",
      "home.cards.support.title": "Assistance et FAQ",
      "home.cards.support.desc":
        "Guides pour les widgets d’écran d’accueil et verrouillé, précision de la boussole, synchronisation iCloud, import de lieux et contact.",
      "home.cards.support.cta": "Consulter l’aide",
      "home.contact.aria": "Contact",
      "home.contact.title": "Besoin d’aide avec Anchor ?",
      "home.contact.desc":
        "Vos questions, retours ou demandes relatives à la confidentialité sont toujours les bienvenus par e-mail.",

      /* Privacy */
      "privacy.meta.title": "Politique de confidentialité — Anchor · Boussole du cœur",
      "privacy.meta.description":
        "Politique de confidentialité d’Anchor · Boussole du cœur. Zéro pistage, aucun serveur développeur, calcul sur l’appareil et synchronisation iCloud privée facultative.",
      "privacy.hero.eyebrow": "Légal · 01",
      "privacy.hero.title": "Politique de confidentialité",
      "privacy.hero.lead":
        "Anchor est conçu dès l’origine pour que vos lieux, vos souvenirs et votre position n’appartiennent qu’à vous.",
      "privacy.hero.metaProduct":
        "<strong>Produit :</strong> Anchor · Boussole du cœur (iOS)",
      "privacy.hero.metaDate":
        "<strong>Date d’entrée en vigueur :</strong> 12 décembre 2026",
      "privacy.summary.aria": "Résumé de confidentialité",
      "privacy.summary.eyebrow": "En bref",
      "privacy.summary.item1":
        "<strong>Zéro pistage</strong> — Nous ne vous suivons jamais d’une app ou d’un site web à l’autre.",
      "privacy.summary.item2":
        "<strong>Sans publicité ni SDK d’analyse</strong> — Aucune régie publicitaire tierce ni télémétrie comportementale.",
      "privacy.summary.item3":
        "<strong>Aucun serveur développeur</strong> — Le développeur d’Anchor ne collecte, ne reçoit et ne stocke aucune de vos données.",
      "privacy.summary.item4":
        "<strong>Aucun compte requis</strong> — Utilisez Anchor immédiatement, sans inscription ni connexion.",
      "privacy.s1.title": "1. Présentation et engagement de confidentialité",
      "privacy.s1.p1":
        "La présente Politique de confidentialité explique comment <strong>Anchor</strong> (« nous »), conçu par le développeur d’Anchor, traite les informations lorsque vous utilisez l’app iOS Anchor, ses widgets d’écran d’accueil et d’écran verrouillé, ainsi que son extension de partage.",
      "privacy.s1.p2":
        'En stricte conformité avec notre manifeste de confidentialité Apple (<span class="code-pill">PrivacyInfo.xcprivacy</span>), Anchor n’effectue aucun suivi inter-apps (<span class="code-pill">NSPrivacyTracking = false</span>) et ne collecte aucun type de données vers une infrastructure contrôlée par le développeur (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Données de localisation",
      "privacy.s2.p1":
        "Lorsque vous accordez l’autorisation de localisation, Anchor lit la position de votre appareil exclusivement en local via Apple CoreLocation afin de calculer la distance à vol d’oiseau, le cap de la boussole, la détection d’arrivée et l’affichage des widgets.",
      "privacy.s2.li1":
        "Votre position en temps réel n’est <strong>jamais envoyée</strong> vers un serveur du développeur et n’est jamais vendue ni partagée avec des annonceurs.",
      "privacy.s2.li2":
        "Vous pouvez révoquer l’accès à la position à tout moment dans <strong>Réglages iOS &rarr; Confidentialité et sécurité &rarr; Service de localisation &rarr; Anchor</strong>.",
      "privacy.s2.li3":
        "La révocation de cette autorisation interrompt immédiatement tout accès à la localisation et efface les relevés de position en direct des widgets Anchor.",
      "privacy.s3.title": "3. Ancres, notes et cachets de visite",
      "privacy.s3.p1":
        "Vos ancres enregistrées, noms de lieux, coordonnées, notes personnelles et cachets de visite sont stockés localement sur votre appareil.",
      "privacy.s3.p2":
        "Si vous activez la <strong>Synchronisation iCloud</strong>, vos données se synchronisent entre vos appareils Apple personnels exclusivement via votre <strong>base de données privée Apple iCloud (CloudKit Private Database)</strong>. Le développeur d’Anchor n’y a aucun accès et ne peut ni consulter, ni lire, ni récupérer les données stockées dans votre base iCloud privée.",
      "privacy.s4.title": "4. Jour, nuit et météo à distance (facultatif)",
      "privacy.s4.p1":
        "Anchor propose une option permettant d’afficher l’ambiance lumineuse et la météo actuelle de vos destinations enregistrées. Lorsqu’elle est activée, Anchor transmet <strong>uniquement les coordonnées géographiques de votre ancre de destination</strong> — jamais votre propre position en direct — directement à <strong>Apple WeatherKit</strong>, puis met la réponse en cache sur votre appareil.",
      "privacy.s4.p2":
        "Vous pouvez désactiver « Jour, nuit et météo » à tout moment dans les Réglages intégrés d’Anchor.",
      "privacy.s5.title": "5. Cartes, recherche et itinéraires",
      "privacy.s5.p1":
        "Pour vous permettre de trouver des lieux rapidement et en toute confidentialité, Anchor associe un index mondial de villes hors ligne intégré (issu de GeoNames sous licence CC BY 4.0) à <strong>Apple MapKit</strong> pour la recherche en ligne, l’affichage des cartes et l’estimation d’itinéraires.",
      "privacy.s5.p2":
        "Toute requête en ligne de recherche, de fond de carte ou d’itinéraire effectuée via Apple MapKit est traitée directement par Apple conformément à l’Engagement de confidentialité d’Apple.",
      "privacy.s6.title": "6. Cartes postales, appareil photo, photothèque et extension de partage",
      "privacy.s6.li1":
        "<strong>Cartes postales de distance :</strong> Les images de cartes postales sont générées localement sur votre appareil uniquement lorsque vous choisissez d’en créer ou d’en partager une. Le code QR est désactivé par défaut, et des options dédiées permettent de masquer votre point de départ et votre note personnelle avant l’export.",
      "privacy.s6.li2":
        "<strong>Extension de partage :</strong> Les liens ou lieux externes ne sont importés que lorsque vous sélectionnez explicitement Anchor dans la feuille de partage iOS.",
      "privacy.s6.li3":
        "<strong>Appareil photo (facultatif) :</strong> Demandé uniquement si vous choisissez de scanner le code QR d’une carte postale Anchor partagée. Les images de la caméra sont analysées exclusivement sur l’appareil et ne sont jamais enregistrées ni transmises.",
      "privacy.s6.li4":
        "<strong>Ajout à la photothèque uniquement (facultatif) :</strong> Demandé uniquement lorsque vous enregistrez une carte postale générée dans l’app Photos. Anchor ne lit jamais vos photos existantes.",
      "privacy.s7.title": "7. Stockage partagé sur l’appareil (UserDefaults et App Group)",
      "privacy.s7.p1":
        'Conformément à notre manifeste de confidentialité Apple (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, motifs <span class="code-pill">CA92.1</span> et <span class="code-pill">1C8F.1</span>), Anchor utilise exclusivement UserDefaults en local et un conteneur Apple App Group pour conserver vos préférences (unités de distance, apparence, rayon d’arrivée) ainsi que des instantanés d’affichage légers partagés entre l’app principale Anchor, ses widgets d’écran d’accueil et verrouillé, et son extension de partage. Ces données ne quittent jamais votre appareil.',
      "privacy.s8.title": "8. Suppression des données et contrôle utilisateur",
      "privacy.s8.p1":
        "Vous conservez un contrôle total sur l’ensemble des données créées dans Anchor :",
      "privacy.s8.li1":
        "Supprimez à tout moment une ancre, une note ou un cachet de visite directement dans l’app.",
      "privacy.s8.li2":
        "Effacez toutes les données locales en désinstallant Anchor de votre appareil.",
      "privacy.s8.li3":
        "Désactivez la synchronisation iCloud dans les Réglages d’Anchor ou supprimez les données iCloud d’Anchor dans <strong>Réglages iOS &rarr; Compte Apple &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Confidentialité des mineurs",
      "privacy.s9.p1":
        "Anchor ne collectant aucune donnée personnelle auprès de ses utilisateurs, nous ne collectons sciemment aucune donnée personnelle concernant des enfants de moins de 13 ans (ou n’ayant pas atteint l’âge du consentement numérique applicable dans votre juridiction).",
      "privacy.s10.title": "10. Modifications de la présente politique",
      "privacy.s10.p1":
        "Nous pouvons mettre à jour la présente Politique de confidentialité ponctuellement pour refléter les évolutions de l’app ou les exigences légales. Toute modification sera publiée sur cette page avec une date d’entrée en vigueur actualisée.",
      "privacy.s11.title": "11. Contact",
      "privacy.s11.p1":
        'Pour toute question concernant cette Politique de confidentialité ou le traitement des informations dans Anchor, veuillez nous écrire à <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Conditions d’utilisation →",
      "privacy.related.support": "Assistance et FAQ →",

      /* Terms */
      "terms.meta.title": "Conditions d’utilisation — Anchor · Boussole du cœur",
      "terms.meta.description":
        "Conditions d’utilisation, avertissement de sécurité spatiale et crédits tiers pour Anchor · Boussole du cœur.",
      "terms.hero.eyebrow": "Légal · 02",
      "terms.hero.title": "Conditions d’utilisation",
      "terms.hero.lead":
        "Veuillez lire attentivement les présentes conditions ainsi que l’avertissement de sécurité avant d’utiliser Anchor · Boussole du cœur.",
      "terms.hero.metaProduct":
        "<strong>Produit :</strong> Anchor · Boussole du cœur (iOS)",
      "terms.hero.metaDate":
        "<strong>Date d’entrée en vigueur :</strong> 12 décembre 2026",
      "terms.disclaimer.aria": "Avertissement important de repérage et de sécurité",
      "terms.disclaimer.label": "Avertissement important · Repérage et sécurité",
      "terms.disclaimer.title":
        "Usage personnel et indicatif uniquement — Ne pas utiliser pour une navigation critique",
      "terms.disclaimer.p1":
        "Les caps de boussole, distances à vol d’oiseau ou estimées, alertes d’arrivée, cachets de visite et informations météo à destination fournis par Anchor sont destinés exclusivement au souvenir personnel, à l’évocation émotionnelle et à une consultation indicative.",
      "terms.disclaimer.p2":
        "<strong>N’utilisez pas Anchor pour le guidage routier, cycliste ou piéton lié à la sécurité, l’aviation, la navigation maritime, la survie en milieu isolé, la topographie ou les secours d’urgence.</strong> Les interférences magnétiques, structures métalliques, coques ou accessoires aimantés, l’atténuation du signal en intérieur, l’étalonnage des capteurs et la dérive GPS peuvent altérer sensiblement la précision du cap et de la distance. Restez toujours attentif à votre environnement réel et respectez la signalisation officielle ainsi que la réglementation locale.",
      "terms.s1.title": "1. Licence et CLUF standard d’Apple",
      "terms.s1.p1":
        '<strong>Anchor · Boussole du cœur</strong> est une application iOS payante concédée sous licence, et non vendue, par le développeur d’Anchor via l’App Store d’Apple. En téléchargeant ou en utilisant Anchor, vous acceptez les présentes Conditions d’utilisation ainsi que le <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Contrat de licence utilisateur final d’application sous licence (CLUF standard)</a> d’Apple.',
      "terms.s1.p2":
        "Les achats, la facturation, l’éligibilité au Partage familial et les demandes de remboursement sont gérés exclusivement par Apple conformément aux Conditions générales des services multimédias Apple. En cas de divergence entre les présentes Conditions et le CLUF standard d’Apple concernant la licence App Store ou le rôle de distributeur d’Apple, le CLUF standard d’Apple prévaut.",
      "terms.s2.title": "2. Contenu utilisateur et responsabilité de partage",
      "terms.s2.p1":
        "Vous conservez l’entière propriété de l’ensemble des ancres, coordonnées, notes personnelles, cachets de visite et cartes postales de distance que vous créez dans Anchor.",
      "terms.s2.p2":
        "Lorsque vous choisissez d’exporter ou de partager une carte postale de distance ou un lien de lieu, il vous appartient de vérifier les informations incluses (coordonnées, direction de départ, notes personnelles ou code QR facultatif) et de respecter votre vie privée, votre sécurité et le consentement d’autrui.",
      "terms.s3.title": "3. Services tiers et crédits open source",
      "terms.s3.p1":
        "Anchor intègre certains services système Apple et des ressources sous licence ouverte. La disponibilité et l’exactitude des services Apple connectés dépendent de la connexion réseau de votre appareil et de l’état des services d’Apple.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Cartographie, recherche de lieux en ligne et estimations d’itinéraires fournies par Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Données météorologiques facultatives à destination fournies par Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Synchronisation multi-appareils facultative stockée dans votre base de données privée Apple iCloud.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Index mondial de villes hors ligne intégré dérivé des données géographiques GeoNames, sous licence Creative Commons Attribution 4.0 International.",
      "terms.s3.attr5.title": "Police Outfit (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "La typographie d’Anchor inclut la police Outfit, distribuée sous licence SIL Open Font License version 1.1.",
      "terms.s4.title": "4. Exclusion de garanties",
      "terms.s4.p1":
        "Dans toute la mesure permise par le droit applicable, Anchor est fourni <strong>« EN L’ÉTAT »</strong> et <strong>« SELON DISPONIBILITÉ »</strong>, sans garantie d’aucune sorte, expresse, implicite ou légale, y compris toute garantie implicite de qualité marchande, d’adéquation à un usage particulier, d’exactitude ou d’absence de contrefaçon. Nous ne garantissons pas que les relevés de boussole, distances, données météo ou la synchronisation iCloud seront ininterrompus ou exempts d’erreurs.",
      "terms.s5.title": "5. Limitation de responsabilité",
      "terms.s5.p1":
        "Dans toute la mesure permise par le droit applicable, le développeur d’Anchor ne saurait être tenu responsable de tout dommage indirect, accessoire, spécial, consécutif ou punitif, ni de tout préjudice corporel, dommage matériel ou perte de données résultant de l’utilisation ou de l’impossibilité d’utiliser Anchor, notamment de toute confiance accordée aux indications de direction, estimations de distance, notifications d’arrivée ou données météo à distance.",
      "terms.s6.title": "6. Modification des conditions",
      "terms.s6.p1":
        "Nous pouvons actualiser ponctuellement les présentes Conditions d’utilisation. Les conditions révisées prennent effet dès leur publication sur cette page avec une nouvelle date d’entrée en vigueur. La poursuite de l’utilisation d’Anchor vaut acceptation des conditions mises à jour.",
      "terms.s7.title": "7. Contact",
      "terms.s7.p1":
        'Pour toute question relative aux présentes Conditions d’utilisation, à la licence ou aux crédits, veuillez contacter <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Politique de confidentialité →",
      "terms.related.support": "Assistance et FAQ →",

      /* Support */
      "support.meta.title": "Assistance et FAQ — Anchor · Boussole du cœur",
      "support.meta.description":
        "Assistance et foire aux questions pour Anchor · Boussole du cœur sur iOS.",
      "support.hero.eyebrow": "Assistance · 03",
      "support.hero.title": "Assistance et FAQ",
      "support.hero.lead":
        "Réponses aux questions fréquentes sur Anchor · Boussole du cœur et assistance directe par e-mail.",
      "support.contact.aria": "Contacter l’assistance",
      "support.contact.title": "Assistance directe",
      "support.contact.desc":
        "Indiquez votre version d’iOS, le modèle de votre appareil et une brève description du problème afin que nous puissions vous aider rapidement.",
      "support.faq.aria": "Foire aux questions",
      "support.faq.eyebrow": "Questions fréquentes",
      "support.faq.q1.title": "Ajouter des widgets sur l’écran d’accueil et l’écran verrouillé",
      "support.faq.q1.body":
        "Sur l’écran d’accueil, maintenez le doigt sur une zone vide, touchez <strong>Modifier &rarr; Ajouter un widget</strong> (ou le bouton <strong>+</strong>), recherchez <strong>Anchor</strong> et choisissez la taille souhaitée. Sur l’écran verrouillé, maintenez la pression sur l’écran, touchez <strong>Personnaliser</strong>, sélectionnez la zone de widgets et ajoutez Anchor. Maintenez le doigt sur un widget placé puis touchez <strong>Modifier le widget</strong> pour épingler une ancre précise ou suivre la cible active de la boussole.",
      "support.faq.q2.title": "Précision de la position et de la boussole",
      "support.faq.q2.body":
        "Anchor utilise l’autorisation de position <strong>Lorsque l’app est active</strong> et le magnétomètre intégré de l’iPhone pour calculer cap et distance sur l’appareil. Si l’aiguille semble décalée ou instable, éloignez-vous des supports magnétiques, accessoires MagSafe ou structures métalliques, vérifiez que <strong>Étalonnage de la boussole</strong> est activé dans <strong>Réglages iOS &rarr; Confidentialité et sécurité &rarr; Service de localisation &rarr; Services système</strong>, puis inclinez doucement l’appareil en formant un huit à l’extérieur.",
      "support.faq.q3.title": "Synchronisation iCloud entre iPhone et iPad",
      "support.faq.q3.body":
        "Activez <strong>Synchronisation iCloud</strong> dans l’onglet Réglages d’Anchor sur des appareils connectés au même compte Apple avec iCloud Drive activé. Vos ancres, notes personnelles et cachets de visite se synchronisent automatiquement via votre base privée Apple iCloud. Si un changement n’apparaît pas immédiatement, vérifiez que les deux appareils sont connectés à Internet et que le mode Faibles données est désactivé.",
      "support.faq.q4.title": "Importer des lieux depuis des apps de cartes",
      "support.faq.q4.body":
        "Ouvrez Plans d’Apple, Google Maps ou une autre app de cartographie compatible, sélectionnez un lieu ou un repère, touchez le bouton <strong>Partager</strong> d’iOS puis choisissez <strong>Anchor</strong> dans la feuille de partage pour l’enregistrer directement. Vous pouvez également scanner le code QR d’une carte postale de distance Anchor partagée par un proche depuis l’app pour ajouter son lieu en un geste.",
      "support.faq.q5.title": "Rayon d’arrivée et cachets de visite",
      "support.faq.q5.body":
        "Lorsque vous entrez dans le <strong>Rayon d’arrivée</strong> défini autour d’une ancre enregistrée, Anchor détecte votre arrivée et vous permet d’immortaliser l’instant avec un <strong>cachet de visite</strong> associé à ce lieu. Vous pouvez ajuster ce rayon à tout moment dans les Réglages d’Anchor selon qu’il s’agit d’une adresse précise, d’un quartier ou d’un grand site.",
      "support.faq.q6.title": "Confidentialité et utilisation hors ligne",
      "support.faq.q6.body":
        "Anchor fonctionne hors ligne pour vos lieux enregistrés, le cap de la boussole, la distance à vol d’oiseau et la recherche dans son index mondial de villes intégré — sans pistage, sans publicité et sans serveur développeur. Les fonctions connectées facultatives (recherche et itinéraires Apple MapKit, météo à destination Apple WeatherKit et synchronisation privée iCloud) communiquent directement avec les services Apple uniquement lorsque vous les utilisez ou les activez.",
      "support.related.privacy": "Politique de confidentialité →",
      "support.related.terms": "Conditions d’utilisation →"
    },

    de: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Anchor Startseite",
      "common.navAria": "Hauptnavigation",
      "common.langAria": "Sprache",
      "common.nav.privacy": "Datenschutz",
      "common.nav.terms": "Bedingungen",
      "common.nav.support": "Support",
      "common.relatedAria": "Verwandte Seiten",
      "common.footer.overview": "Übersicht",
      "common.footer.privacy": "Datenschutzerklärung",
      "common.footer.terms": "Nutzungsbedingungen",
      "common.footer.support": "Support",

      /* Home */
      "home.meta.title": "Anchor · Herzenskompass — Rechtliches & Support",
      "home.meta.description":
        "Offizielle Datenschutzerklärung, Nutzungsbedingungen und Support-Center für Anchor · Herzenskompass für iOS.",
      "home.hero.eyebrow": "iOS-App · Rechtliches & Support",
      "home.hero.title": "Anchor · Herzenskompass",
      "home.hero.lead":
        "Ein stiller Kompass für Orte und Menschen, die Ihnen am Herzen liegen – mit Richtung, Luftlinie, Besuchsstempeln und Ferne-Momenten ganz privat auf Ihrem iPhone und iPad.",
      "home.cards.aria": "Dokumentation",
      "home.cards.privacy.title": "Datenschutzerklärung",
      "home.cards.privacy.desc":
        "Kein Tracking, keine Entwickler-Server, Standortberechnung auf dem Gerät und optionale private iCloud-Synchronisierung.",
      "home.cards.privacy.cta": "Erklärung lesen",
      "home.cards.terms.title": "Nutzungsbedingungen",
      "home.cards.terms.desc":
        "App-Store-Lizenzbedingungen, Sicherheits- und Orientierungshinweis, Verantwortung beim Teilen sowie Quellenangaben.",
      "home.cards.terms.cta": "Bedingungen lesen",
      "home.cards.support.title": "Support & FAQ",
      "home.cards.support.desc":
        "Anleitungen für Home- und Sperrbildschirm-Widgets, Kompassgenauigkeit, iCloud-Sync, Orte importieren und Kontakt.",
      "home.cards.support.cta": "Zum Support",
      "home.contact.aria": "Kontakt",
      "home.contact.title": "Brauchen Sie Hilfe mit Anchor?",
      "home.contact.desc":
        "Fragen, Feedback oder Datenschutzanfragen sind jederzeit per E-Mail willkommen.",

      /* Privacy */
      "privacy.meta.title": "Datenschutzerklärung — Anchor · Herzenskompass",
      "privacy.meta.description":
        "Datenschutzerklärung für Anchor · Herzenskompass. Kein Tracking, keine Entwickler-Server, Berechnung auf dem Gerät und optionale private iCloud-Synchronisierung.",
      "privacy.hero.eyebrow": "Rechtliches · 01",
      "privacy.hero.title": "Datenschutzerklärung",
      "privacy.hero.lead":
        "Anchor wurde von Grund auf so entwickelt, dass Ihre Orte, Erinnerungen und Ihr Standort ausschließlich Ihnen gehören.",
      "privacy.hero.metaProduct":
        "<strong>Produkt:</strong> Anchor · Herzenskompass (iOS)",
      "privacy.hero.metaDate":
        "<strong>Stand:</strong> 12. Dezember 2026",
      "privacy.summary.aria": "Datenschutz-Zusammenfassung",
      "privacy.summary.eyebrow": "Auf einen Blick",
      "privacy.summary.item1":
        "<strong>Kein Tracking</strong> — Wir verfolgen Sie niemals über Apps oder Websites hinweg.",
      "privacy.summary.item2":
        "<strong>Keine Werbung &amp; keine Analyse-SDKs</strong> — Keinerlei Drittanbieter-Werbung oder Verhaltenstelemetrie.",
      "privacy.summary.item3":
        "<strong>Keine Entwickler-Server</strong> — Der Entwickler von Anchor erhebt, empfängt oder speichert keinerlei Daten von Ihnen.",
      "privacy.summary.item4":
        "<strong>Kein Konto erforderlich</strong> — Nutzen Sie Anchor sofort ohne Registrierung oder Anmeldung.",
      "privacy.s1.title": "1. Überblick & Datenschutzversprechen",
      "privacy.s1.p1":
        "Diese Datenschutzerklärung erläutert, wie <strong>Anchor</strong> („wir“, „uns“), bereitgestellt vom Entwickler von Anchor, mit Informationen umgeht, wenn Sie die iOS-App Anchor, ihre Home- und Sperrbildschirm-Widgets sowie die Teilen-Erweiterung nutzen.",
      "privacy.s1.p2":
        'In strikter Übereinstimmung mit unserem Apple-Datenschutzmanifest (<span class="code-pill">PrivacyInfo.xcprivacy</span>) führt Anchor kein App-übergreifendes Tracking durch (<span class="code-pill">NSPrivacyTracking = false</span>) und erhebt keinerlei Datentypen auf einer vom Entwickler kontrollierten Infrastruktur (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Standortdaten",
      "privacy.s2.p1":
        "Wenn Sie die Standortberechtigung erteilen, liest Anchor den Standort Ihres Geräts ausschließlich lokal über Apple CoreLocation aus, um Luftliniendistanz, Kompasspeilung, Ankunftserkennung und Widget-Anzeigen zu berechnen.",
      "privacy.s2.li1":
        "Ihr Live-Standort wird <strong>niemals auf Entwickler-Server hochgeladen</strong> und niemals verkauft oder mit Werbetreibenden geteilt.",
      "privacy.s2.li2":
        "Sie können die Standortberechtigung jederzeit unter <strong>iOS-Einstellungen &rarr; Datenschutz &amp; Sicherheit &rarr; Ortungsdienste &rarr; Anchor</strong> widerrufen.",
      "privacy.s2.li3":
        "Beim Widerruf der Berechtigung wird der Standortzugriff sofort beendet und Live-Standortanzeigen werden aus den Anchor-Widgets entfernt.",
      "privacy.s3.title": "3. Anker, Notizen & Besuchsstempel",
      "privacy.s3.p1":
        "Ihre gespeicherten Anker, Ortsnamen, Koordinaten, persönlichen Notizen und Besuchsstempel werden lokal auf Ihrem Gerät gespeichert.",
      "privacy.s3.p2":
        "Wenn Sie <strong>iCloud-Sync</strong> aktivieren, werden Ihre Daten ausschließlich über Ihre persönliche <strong>private Apple-iCloud-Datenbank (CloudKit Private Database)</strong> zwischen Ihren Apple-Geräten synchronisiert. Der Entwickler von Anchor hat keinen Zugriff darauf und kann Daten in Ihrer privaten iCloud-Datenbank weder einsehen noch lesen oder wiederherstellen.",
      "privacy.s4.title": "4. Tageslicht & Wetter am Zielort (optional)",
      "privacy.s4.p1":
        "Anchor bietet eine optionale Funktion zur Anzeige von Tageslicht und Wetter für Ihre gespeicherten Zielorte. Wenn diese Funktion aktiviert ist, übermittelt Anchor <strong>ausschließlich die geografischen Koordinaten Ihres gespeicherten Ziel-Ankers</strong> – niemals Ihren eigenen Live-Standort – direkt an <strong>Apple WeatherKit</strong> und speichert die Antwort lokal auf Ihrem Gerät zwischen.",
      "privacy.s4.p2":
        "Sie können „Tageslicht & Wetter“ jederzeit in den Einstellungen innerhalb von Anchor deaktivieren.",
      "privacy.s5.title": "5. Karten, Suche & Routen",
      "privacy.s5.p1":
        "Damit Sie Orte schnell und datenschutzfreundlich finden, kombiniert Anchor einen integrierten globalen Offline-Städteindex (basierend auf GeoNames unter CC BY 4.0) mit <strong>Apple MapKit</strong> für Online-Ortssuche, Kartendarstellung und Routenschätzungen.",
      "privacy.s5.p2":
        "Jede Online-Such-, Kartenkachel- oder Routenanfrage über Apple MapKit wird direkt von Apple gemäß der Apple-Datenschutzrichtlinie verarbeitet.",
      "privacy.s6.title": "6. Entfernungs-Postkarten, Kamera, Fotos & Teilen-Erweiterung",
      "privacy.s6.li1":
        "<strong>Entfernungs-Postkarten:</strong> Postkartenbilder werden nur dann lokal auf Ihrem Gerät erzeugt, wenn Sie ausdrücklich eine Postkarte erstellen oder teilen. QR-Codes sind standardmäßig deaktiviert, und über eigene Schalter können Sie Ausgangsrichtung und persönliche Notizen vor dem Export ausblenden.",
      "privacy.s6.li2":
        "<strong>Teilen-Erweiterung:</strong> Externe Links oder Orte werden nur importiert, wenn Sie Anchor aktiv im iOS-Teilen-Menü auswählen.",
      "privacy.s6.li3":
        "<strong>Kamera (optional):</strong> Wird nur angefragt, wenn Sie einen QR-Code auf einer geteilten Anchor-Postkarte scannen möchten. Kamerabilder werden ausschließlich auf dem Gerät verarbeitet und niemals gespeichert oder übertragen.",
      "privacy.s6.li4":
        "<strong>Fotomediathek – Nur Hinzufügen (optional):</strong> Wird nur angefragt, wenn Sie eine erstellte Postkarte in Ihrer Fotos-Mediathek sichern möchten. Anchor liest Ihre vorhandenen Fotos nicht aus.",
      "privacy.s7.title": "7. Gemeinsamer Gerätespeicher (UserDefaults & App Group)",
      "privacy.s7.p1":
        'Gemäß unserem Apple-Datenschutzmanifest (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, Gründe <span class="code-pill">CA92.1</span> und <span class="code-pill">1C8F.1</span>) verwendet Anchor lokale UserDefaults sowie einen Apple-App-Group-Container ausschließlich, um Ihre Einstellungen (wie Entfernungseinheit, Erscheinungsbild und Ankunftsradius) sowie kompakte Anzeige-Snapshots zwischen Haupt-App, Home-/Sperrbildschirm-Widgets und Teilen-Erweiterung zu speichern. Dieser Speicher verlässt niemals Ihr Gerät.',
      "privacy.s8.title": "8. Datenlöschung & Ihre Kontrolle",
      "privacy.s8.p1":
        "Sie behalten jederzeit die volle Kontrolle über alle in Anchor erstellten Daten:",
      "privacy.s8.li1":
        "Löschen Sie einzelne Anker, Notizen oder Besuchsstempel jederzeit direkt in der App.",
      "privacy.s8.li2":
        "Entfernen Sie sämtliche lokalen App-Daten durch Deinstallieren von Anchor von Ihrem Gerät.",
      "privacy.s8.li3":
        "Deaktivieren Sie iCloud-Sync in den Anchor-Einstellungen oder löschen Sie die iCloud-Daten von Anchor unter <strong>iOS-Einstellungen &rarr; Apple Account &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Datenschutz für Kinder",
      "privacy.s9.p1":
        "Da Anchor keinerlei personenbezogene Daten von Nutzern erhebt, sammeln wir auch wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren (bzw. unterhalb des in Ihrer Rechtsordnung geltenden Mindestalters für die digitale Einwilligung).",
      "privacy.s10.title": "10. Änderungen dieser Datenschutzerklärung",
      "privacy.s10.p1":
        "Wir können diese Datenschutzerklärung gelegentlich aktualisieren, um App-Neuerungen oder gesetzliche Anforderungen abzubilden. Änderungen werden mit aktualisiertem Datum auf dieser Seite veröffentlicht.",
      "privacy.s11.title": "11. Kontakt",
      "privacy.s11.p1":
        'Bei Fragen zu dieser Datenschutzerklärung oder zur Datenverarbeitung in Anchor erreichen Sie uns unter <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Nutzungsbedingungen →",
      "privacy.related.support": "Support & FAQ →",

      /* Terms */
      "terms.meta.title": "Nutzungsbedingungen — Anchor · Herzenskompass",
      "terms.meta.description":
        "Nutzungsbedingungen, Sicherheitshinweis zur Orientierung und Drittanbieter-Quellenangaben für Anchor · Herzenskompass.",
      "terms.hero.eyebrow": "Rechtliches · 02",
      "terms.hero.title": "Nutzungsbedingungen",
      "terms.hero.lead":
        "Bitte lesen Sie diese Nutzungsbedingungen und den Sicherheitshinweis zur Orientierung sorgfältig durch, bevor Sie Anchor · Herzenskompass verwenden.",
      "terms.hero.metaProduct":
        "<strong>Produkt:</strong> Anchor · Herzenskompass (iOS)",
      "terms.hero.metaDate":
        "<strong>Stand:</strong> 12. Dezember 2026",
      "terms.disclaimer.aria": "Wichtiger Orientierungs- und Sicherheitshinweis",
      "terms.disclaimer.label": "Wichtiger Orientierungs- & Sicherheitshinweis",
      "terms.disclaimer.title":
        "Nur zur persönlichen Erinnerung & Orientierung — Nicht für sicherheitskritische Navigation",
      "terms.disclaimer.p1":
        "Kompasspeilungen, Luftlinien- und geschätzte Entfernungen, Ankunftsbenachrichtigungen, Besuchsstempel sowie Wetterdaten am Zielort dienen in Anchor ausschließlich der persönlichen Erinnerung, emotionalen Verbundenheit und unverbindlichen Orientierung.",
      "terms.disclaimer.p2":
        "<strong>Verwenden Sie Anchor nicht für sicherheitsrelevante Straßen-, Rad- oder Fußgängernavigation, Luftfahrt, See- oder Schifffahrt, Wildnis-Navigation, Vermessung oder Rettungseinsätze.</strong> Magnetische Störfelder, Metallkonstruktionen, magnetische Hüllen oder Zubehörteile, Signaldämpfung in Innenräumen, Kalibrierungszustand der Sensoren sowie GPS-Abweichungen können Richtungs- und Entfernungsangaben erheblich beeinflussen. Achten Sie stets auf Ihre reale Umgebung und befolgen Sie offizielle Beschilderungen sowie geltende Gesetze.",
      "terms.s1.title": "1. Lizenz & Standard-EULA von Apple",
      "terms.s1.p1":
        '<strong>Anchor · Herzenskompass</strong> ist eine kostenpflichtige iOS-App, die Ihnen vom Entwickler von Anchor über den Apple App Store lizenziert und nicht verkauft wird. Mit dem Herunterladen oder der Nutzung von Anchor stimmen Sie diesen Nutzungsbedingungen ergänzend zum <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Endbenutzer-Lizenzvertrag für lizenzierte Apps (Standard-EULA)</a> von Apple zu.',
      "terms.s1.p2":
        "Käufe, Abrechnung, Berechtigung zur Familienfreigabe und Rückerstattungsanfragen werden ausschließlich von Apple gemäß den Bedingungen der Apple-Mediendienste abgewickelt. Bei Widersprüchen zwischen diesen Bedingungen und Apples Standard-EULA hinsichtlich der App-Store-Lizenzierung oder Apples Rolle als Vertriebspartner gilt vorrangig Apples Standard-EULA.",
      "terms.s2.title": "2. Nutzerinhalte & Verantwortung beim Teilen",
      "terms.s2.p1":
        "Sie behalten sämtliche Rechte an allen Ankern, Koordinaten, persönlichen Notizen, Besuchsstempeln und Entfernungs-Postkarten, die Sie in Anchor erstellen.",
      "terms.s2.p2":
        "Wenn Sie eine Entfernungs-Postkarte oder einen Ortslink exportieren oder teilen, sind Sie allein dafür verantwortlich, die enthaltenen Angaben (wie Koordinaten, Ausgangsrichtung, persönliche Notizen oder optionale QR-Codes) zu prüfen und die Privatsphäre, Einwilligung und Sicherheit von sich selbst und anderen zu achten.",
      "terms.s3.title": "3. Drittanbieter-Dienste & Open-Source-Hinweise",
      "terms.s3.p1":
        "Anchor bindet ausgewählte Apple-Systemdienste und offen lizenzierte Ressourcen ein. Verfügbarkeit und Genauigkeit netzwerkbasierter Apple-Dienste hängen von Ihrer Internetverbindung und dem Dienststatus von Apple ab.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Karten, Online-Ortssuche und Routenschätzungen bereitgestellt von Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Optionale Wetterdaten am Zielort bereitgestellt von Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Optionale geräteübergreifende Synchronisierung in Ihrer persönlichen privaten Apple-iCloud-Datenbank.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Integrierter globaler Offline-Städteindex auf Basis geografischer Daten von GeoNames unter der Lizenz Creative Commons Namensnennung 4.0 International.",
      "terms.s3.attr5.title": "Schriftart Outfit (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "Die Typografie in Anchor nutzt Teile der Schriftart Outfit, lizenziert unter der SIL Open Font License, Version 1.1.",
      "terms.s4.title": "4. Gewährleistungsausschluss",
      "terms.s4.p1":
        "Soweit gesetzlich zulässig, wird Anchor <strong>„WIE BESEHEN“</strong> und <strong>„WIE VERFÜGBAR“</strong> ohne jegliche ausdrückliche, stillschweigende oder gesetzliche Gewährleistung bereitgestellt, einschließlich stillschweigender Gewährleistungen der Marktgängigkeit, Eignung für einen bestimmten Zweck, Genauigkeit oder Nichtverletzung von Rechten. Wir übernehmen keine Gewähr dafür, dass Kompassanzeigen, Entfernungen, Wetterdaten oder die iCloud-Synchronisierung jederzeit unterbrechungs- oder fehlerfrei funktionieren.",
      "terms.s5.title": "5. Haftungsbeschränkung",
      "terms.s5.p1":
        "Soweit nach geltendem Recht zulässig, haftet der Entwickler von Anchor nicht für indirekte, zufällige, besondere oder Folgeschäden sowie nicht für Personenschäden, Sachschäden oder Datenverluste, die aus der Nutzung oder Nichtnutzbarkeit von Anchor entstehen – einschließlich jeglichen Vertrauens auf Richtungsanzeigen, Entfernungsschätzungen, Ankunftsbenachrichtigungen oder Wetterinformationen.",
      "terms.s6.title": "6. Änderungen dieser Bedingungen",
      "terms.s6.p1":
        "Wir können diese Nutzungsbedingungen von Zeit zu Zeit anpassen. Aktualisierte Bedingungen treten mit ihrer Veröffentlichung und dem aktualisierten Stand-Datum auf dieser Seite in Kraft. Durch die weitere Nutzung von Anchor erklären Sie sich mit den überarbeiteten Bedingungen einverstanden.",
      "terms.s7.title": "7. Kontakt",
      "terms.s7.p1":
        'Bei Fragen zu diesen Nutzungsbedingungen, zur Lizenzierung oder zu Quellenangaben wenden Sie sich bitte an <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Datenschutzerklärung →",
      "terms.related.support": "Support & FAQ →",

      /* Support */
      "support.meta.title": "Support & FAQ — Anchor · Herzenskompass",
      "support.meta.description":
        "Support und häufig gestellte Fragen zu Anchor · Herzenskompass für iOS.",
      "support.hero.eyebrow": "Support · 03",
      "support.hero.title": "Support & FAQ",
      "support.hero.lead":
        "Antworten auf häufige Fragen zu Anchor · Herzenskompass sowie direkter E-Mail-Support.",
      "support.contact.aria": "Support kontaktieren",
      "support.contact.title": "Direkter Support",
      "support.contact.desc":
        "Bitte geben Sie Ihre iOS-Version, Ihr Gerätemodell und eine kurze Beschreibung Ihres Anliegens an, damit wir Ihnen schnell helfen können.",
      "support.faq.aria": "Häufig gestellte Fragen",
      "support.faq.eyebrow": "Häufig gestellte Fragen",
      "support.faq.q1.title": "Widgets auf Home- und Sperrbildschirm hinzufügen",
      "support.faq.q1.body":
        "Halten Sie auf dem Home-Bildschirm einen freien Bereich gedrückt, tippen Sie auf <strong>Bearbeiten &rarr; Widget hinzufügen</strong> (oder auf <strong>+</strong>), suchen Sie nach <strong>Anchor</strong> und wählen Sie die gewünschte Größe. Halten Sie für den Sperrbildschirm diesen gedrückt, tippen Sie auf <strong>Anpassen</strong>, wählen Sie den Widget-Bereich und fügen Sie Anchor hinzu. Halten Sie ein platziertes Widget gedrückt und wählen Sie <strong>Widget bearbeiten</strong>, um einen bestimmten Anker anzupinnen oder dem aktiven Kompassziel zu folgen.",
      "support.faq.q2.title": "Standort- & Kompassgenauigkeit",
      "support.faq.q2.body":
        "Anchor nutzt die Standortfreigabe <strong>Beim Verwenden der App</strong> und das integrierte Magnetometer Ihres iPhones, um Richtung und Entfernung lokal zu berechnen. Wirkt die Nadel versetzt oder unruhig, halten Sie Abstand zu Magnethalterungen, MagSafe-Zubehör oder Stahlkonstruktionen, prüfen Sie unter <strong>iOS-Einstellungen &rarr; Datenschutz &amp; Sicherheit &rarr; Ortungsdienste &rarr; Systemdienste</strong>, ob <strong>Kompasskalibrierung</strong> aktiviert ist, und bewegen Sie Ihr Gerät im Freien sanft in einer Acht.",
      "support.faq.q3.title": "iCloud-Sync zwischen iPhone & iPad",
      "support.faq.q3.body":
        "Aktivieren Sie <strong>iCloud-Sync</strong> im Einstellungs-Tab von Anchor, während beide Geräte mit demselben Apple Account angemeldet sind und iCloud Drive aktiviert ist. Ihre Anker, persönlichen Notizen und Besuchsstempel werden automatisch über Ihre private Apple-iCloud-Datenbank synchronisiert. Erscheint eine Änderung nicht sofort, prüfen Sie, ob beide Geräte online sind und der Datensparmodus deaktiviert ist.",
      "support.faq.q4.title": "Orte aus Karten-Apps importieren",
      "support.faq.q4.body":
        "Öffnen Sie Apple Karten, Google Maps oder eine andere unterstützte Karten-App, wählen Sie einen Ort oder eine Stecknadel, tippen Sie auf <strong>Teilen</strong> und wählen Sie <strong>Anchor</strong> im Teilen-Menü, um den Ort direkt als Anker zu sichern. Außerdem können Sie innerhalb von Anchor den QR-Code einer geteilten Entfernungs-Postkarte scannen und den Ort in einem Schritt übernehmen.",
      "support.faq.q5.title": "Ankunftsradius & Besuchsstempel",
      "support.faq.q5.body":
        "Sobald Sie den eingestellten <strong>Ankunftsradius</strong> eines gespeicherten Ankers erreichen, erkennt Anchor Ihre Ankunft und hält den Moment mit einem <strong>Besuchsstempel</strong> zu diesem Ort fest. Sie können den Ankunftsradius jederzeit in den Einstellungen von Anchor anpassen – passend für kleine Cafés, Straßenzüge oder weitläufige Wahrzeichen.",
      "support.faq.q6.title": "Datenschutz & Offline-Nutzung",
      "support.faq.q6.body":
        "Gespeicherte Orte, Kompasspeilungen, Luftliniendistanzen und die Suche im integrierten globalen Städteindex funktionieren vollständig offline – ohne Tracking, ohne Werbung und ohne Entwickler-Server. Optionale Online-Funktionen wie die Apple-MapKit-Suche, Routenvorschauen, Zielwetter über Apple WeatherKit und die private iCloud-Synchronisierung kommunizieren nur dann direkt mit Apple-Diensten, wenn Sie diese aktiv nutzen oder einschalten.",
      "support.related.privacy": "Datenschutzerklärung →",
      "support.related.terms": "Nutzungsbedingungen →"
    },

    es: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Inicio de Anchor",
      "common.navAria": "Navegación principal",
      "common.langAria": "Idioma",
      "common.nav.privacy": "Privacidad",
      "common.nav.terms": "Condiciones",
      "common.nav.support": "Soporte",
      "common.relatedAria": "Páginas relacionadas",
      "common.footer.overview": "Resumen",
      "common.footer.privacy": "Política de privacidad",
      "common.footer.terms": "Condiciones de uso",
      "common.footer.support": "Soporte",

      /* Home */
      "home.meta.title": "Anchor · Brújula del corazón — Avisos legales y soporte",
      "home.meta.description":
        "Política de privacidad, condiciones de uso y centro de soporte oficiales de Anchor · Brújula del corazón para iOS.",
      "home.hero.eyebrow": "App para iOS · Legal y soporte",
      "home.hero.title": "Anchor · Brújula del corazón",
      "home.hero.lead":
        "Una brújula serena para los lugares y las personas que te importan: muestra rumbo, distancia en línea recta, matasellos de visita e instantes lejanos de forma privada en tu iPhone y iPad.",
      "home.cards.aria": "Documentación",
      "home.cards.privacy.title": "Política de privacidad",
      "home.cards.privacy.desc":
        "Cero rastreo, sin servidores del desarrollador, cálculo de ubicación en el dispositivo y sincronización privada opcional con iCloud.",
      "home.cards.privacy.cta": "Leer política",
      "home.cards.terms.title": "Condiciones de uso",
      "home.cards.terms.desc":
        "Licencia del App Store, aviso de orientación y seguridad, responsabilidad al compartir y créditos.",
      "home.cards.terms.cta": "Leer condiciones",
      "home.cards.support.title": "Soporte y preguntas frecuentes",
      "home.cards.support.desc":
        "Guías sobre widgets de pantalla de inicio y bloqueo, precisión de la brújula, sincronización con iCloud, importación de lugares y contacto.",
      "home.cards.support.cta": "Ver soporte",
      "home.contact.aria": "Contacto",
      "home.contact.title": "¿Necesitas ayuda con Anchor?",
      "home.contact.desc":
        "Tus preguntas, sugerencias o consultas sobre privacidad son siempre bienvenidas por correo electrónico.",

      /* Privacy */
      "privacy.meta.title": "Política de privacidad — Anchor · Brújula del corazón",
      "privacy.meta.description":
        "Política de privacidad de Anchor · Brújula del corazón. Cero rastreo, sin servidores del desarrollador, cálculo local y sincronización privada opcional con iCloud.",
      "privacy.hero.eyebrow": "Legal · 01",
      "privacy.hero.title": "Política de privacidad",
      "privacy.hero.lead":
        "Anchor está diseñado desde su base para que tus lugares, recuerdos y ubicación te pertenezcan exclusivamente a ti.",
      "privacy.hero.metaProduct":
        "<strong>Producto:</strong> Anchor · Brújula del corazón (iOS)",
      "privacy.hero.metaDate":
        "<strong>Fecha de entrada en vigor:</strong> 12 de diciembre de 2026",
      "privacy.summary.aria": "Resumen de privacidad",
      "privacy.summary.eyebrow": "De un vistazo",
      "privacy.summary.item1":
        "<strong>Cero rastreo</strong> — Nunca te rastreamos entre apps ni sitios web.",
      "privacy.summary.item2":
        "<strong>Sin anuncios ni SDK de analítica</strong> — Cero publicidad de terceros o telemetría de comportamiento.",
      "privacy.summary.item3":
        "<strong>Sin servidores del desarrollador</strong> — El desarrollador de Anchor no recopila, recibe ni almacena tus datos.",
      "privacy.summary.item4":
        "<strong>Sin cuenta obligatoria</strong> — Empieza a usar Anchor al instante sin registrarte.",
      "privacy.s1.title": "1. Descripción general y compromiso de privacidad",
      "privacy.s1.p1":
        "Esta Política de privacidad explica cómo <strong>Anchor</strong> («nosotros»), creada por el desarrollador de Anchor, trata la información cuando utilizas la app de Anchor para iOS, sus widgets de pantalla de inicio y pantalla bloqueada, y su extensión para compartir.",
      "privacy.s1.p2":
        'En estricta consonancia con nuestro Manifiesto de privacidad de Apple (<span class="code-pill">PrivacyInfo.xcprivacy</span>), Anchor no realiza ningún rastreo entre apps (<span class="code-pill">NSPrivacyTracking = false</span>) y no recopila ningún tipo de datos hacia infraestructuras controladas por el desarrollador (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Datos de ubicación",
      "privacy.s2.p1":
        "Cuando concedes permiso de ubicación, Anchor lee la posición de tu dispositivo únicamente de forma local mediante Apple CoreLocation para calcular la distancia en línea recta, el rumbo de la brújula, la detección de llegada y la visualización en widgets.",
      "privacy.s2.li1":
        "Tu ubicación en tiempo real <strong>nunca se sube</strong> a ningún servidor del desarrollador ni se vende o comparte con anunciantes.",
      "privacy.s2.li2":
        "Puedes revocar el permiso de ubicación en cualquier momento desde <strong>Ajustes de iOS &rarr; Privacidad y seguridad &rarr; Localización &rarr; Anchor</strong>.",
      "privacy.s2.li3":
        "Al revocar el permiso se detiene de inmediato el acceso a la ubicación y se borran las lecturas en vivo de los widgets de Anchor.",
      "privacy.s3.title": "3. Anclas, notas y matasellos de visita",
      "privacy.s3.p1":
        "Tus anclas guardadas, nombres de lugares, coordenadas, notas personales y matasellos de visita se almacenan localmente en tu dispositivo.",
      "privacy.s3.p2":
        "Si decides activar la <strong>Sincronización en iCloud</strong>, tus datos se sincronizan entre tus dispositivos Apple personales exclusivamente a través de tu propia <strong>base de datos privada de Apple iCloud (CloudKit Private Database)</strong>. El desarrollador de Anchor no tiene acceso a tu base privada de iCloud y no puede ver, leer ni recuperar su contenido.",
      "privacy.s4.title": "4. Luz del día y clima en destino (opcional)",
      "privacy.s4.p1":
        "Anchor ofrece una función opcional que muestra la luz ambiental y el clima actual de tus destinos guardados. Al activarla, Anchor envía <strong>únicamente las coordenadas geográficas de tu ancla de destino guardada</strong> —nunca tu propia ubicación actual— directamente a <strong>Apple WeatherKit</strong>, y guarda la respuesta en caché en tu dispositivo.",
      "privacy.s4.p2":
        "Puedes desactivar «Luz del día y clima» en cualquier momento desde los Ajustes de Anchor.",
      "privacy.s5.title": "5. Mapas, búsqueda y rutas",
      "privacy.s5.p1":
        "Para ayudarte a encontrar lugares con rapidez y privacidad, Anchor combina un índice mundial de ciudades sin conexión integrado (derivado de GeoNames bajo licencia CC BY 4.0) con <strong>Apple MapKit</strong> para la búsqueda en línea, visualización de mapas y estimación de rutas.",
      "privacy.s5.p2":
        "Cualquier búsqueda en línea, carga de mapas o cálculo de ruta enviado mediante Apple MapKit es procesado directamente por Apple conforme a la Política de privacidad de Apple.",
      "privacy.s6.title": "6. Postales de distancia, cámara, fotos y extensión para compartir",
      "privacy.s6.li1":
        "<strong>Postales de distancia:</strong> Las imágenes de las postales se generan localmente en tu dispositivo solo cuando decides crear o compartir una. Los códigos QR están desactivados de forma predeterminada y dispones de interruptores específicos para ocultar tu dirección de origen y tu nota personal antes de exportar.",
      "privacy.s6.li2":
        "<strong>Extensión para compartir:</strong> Los enlaces o lugares externos se importan únicamente cuando eliges Anchor de forma activa en la hoja para compartir de iOS.",
      "privacy.s6.li3":
        "<strong>Cámara (opcional):</strong> Solo se solicita si decides escanear el código QR de una postal de Anchor compartida. Los fotogramas de la cámara se procesan estrictamente en el dispositivo y jamás se guardan ni transmiten.",
      "privacy.s6.li4":
        "<strong>Fototeca solo para añadir (opcional):</strong> Solo se solicita cuando eliges guardar una postal generada en tu app Fotos. Anchor no lee tus fotos existentes.",
      "privacy.s7.title": "7. Almacenamiento compartido en el dispositivo (UserDefaults y App Group)",
      "privacy.s7.p1":
        'De acuerdo con nuestro Manifiesto de privacidad de Apple (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, motivos <span class="code-pill">CA92.1</span> y <span class="code-pill">1C8F.1</span>), Anchor utiliza UserDefaults locales y un contenedor App Group de Apple únicamente para conservar tus preferencias (unidades de distancia, apariencia y rango de llegada) e instantáneas ligeras de visualización compartidas entre la app principal, sus widgets de inicio y bloqueo, y su extensión para compartir. Este almacenamiento nunca sale de tu dispositivo.',
      "privacy.s8.title": "8. Eliminación de datos y tu control",
      "privacy.s8.p1":
        "Mantienes el control total sobre todos los datos creados en Anchor:",
      "privacy.s8.li1":
        "Elimina anclas individuales, notas o matasellos de visita en cualquier momento dentro de la app.",
      "privacy.s8.li2":
        "Borra todos los datos locales desinstalando Anchor de tu dispositivo.",
      "privacy.s8.li3":
        "Desactiva la sincronización con iCloud en los Ajustes de Anchor o elimina los datos de Anchor en iCloud desde <strong>Ajustes de iOS &rarr; Cuenta de Apple &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Privacidad de los menores",
      "privacy.s9.p1":
        "Anchor no recopila información personal de ningún usuario y, por consiguiente, no recopila intencionadamente datos personales de menores de 13 años (o de la edad mínima de consentimiento digital aplicable en tu jurisdicción).",
      "privacy.s10.title": "10. Cambios en esta política",
      "privacy.s10.p1":
        "Podemos actualizar esta Política de privacidad periódicamente para reflejar mejoras de la app o requisitos legales. Cualquier cambio se publicará en esta página indicando la nueva fecha de entrada en vigor.",
      "privacy.s11.title": "11. Contacto",
      "privacy.s11.p1":
        'Si tienes preguntas sobre esta Política de privacidad o sobre cómo Anchor trata tu información, escríbenos a <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Condiciones de uso →",
      "privacy.related.support": "Soporte y preguntas frecuentes →",

      /* Terms */
      "terms.meta.title": "Condiciones de uso — Anchor · Brújula del corazón",
      "terms.meta.description":
        "Condiciones de uso, aviso de seguridad espacial y atribuciones de terceros de Anchor · Brújula del corazón.",
      "terms.hero.eyebrow": "Legal · 02",
      "terms.hero.title": "Condiciones de uso",
      "terms.hero.lead":
        "Lee atentamente estas condiciones y el aviso de seguridad espacial antes de utilizar Anchor · Brújula del corazón.",
      "terms.hero.metaProduct":
        "<strong>Producto:</strong> Anchor · Brújula del corazón (iOS)",
      "terms.hero.metaDate":
        "<strong>Fecha de entrada en vigor:</strong> 12 de diciembre de 2026",
      "terms.disclaimer.aria": "Aviso importante sobre orientación y seguridad",
      "terms.disclaimer.label": "Aviso importante · Orientación y seguridad",
      "terms.disclaimer.title":
        "Solo como recuerdo personal y referencia — No apto para navegación crítica de seguridad",
      "terms.disclaimer.p1":
        "Los rumbos de brújula, distancias en línea recta o estimadas, avisos de llegada, matasellos de visita y datos meteorológicos en destino de Anchor se ofrecen exclusivamente como recuerdo personal, vínculo emocional y referencia cotidiana.",
      "terms.disclaimer.p2":
        "<strong>No utilices Anchor para navegación de seguridad en automóvil, bicicleta o a pie, aviación, navegación marítima o náutica, supervivencia en entornos naturales, topografía ni rescate de emergencia.</strong> Las interferencias magnéticas, estructuras metálicas, fundas o accesorios con imanes, la atenuación de señal en interiores, el estado de calibración de los sensores y la deriva del GPS pueden afectar significativamente a la precisión del rumbo y la distancia. Mantén siempre la atención en tu entorno físico y respeta la señalización oficial y la normativa local.",
      "terms.s1.title": "1. Licencia y CLUF estándar de Apple",
      "terms.s1.p1":
        '<strong>Anchor · Brújula del corazón</strong> es una aplicación de pago para iOS concedida bajo licencia —no vendida— por el desarrollador de Anchor a través del App Store de Apple. Al descargar o utilizar Anchor aceptas estas Condiciones de uso además del <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Contrato de licencia de usuario final de aplicación con licencia (CLUF estándar)</a> de Apple.',
      "terms.s1.p2":
        "Las compras, la facturación, la disponibilidad de En familia y las solicitudes de reembolso son gestionadas exclusivamente por Apple conforme a los Términos y condiciones de los Servicios Multimedia de Apple. En caso de conflicto entre estas Condiciones y el CLUF estándar de Apple respecto a la licencia del App Store o la función de Apple como distribuidor, prevalecerá el CLUF estándar de Apple.",
      "terms.s2.title": "2. Contenido del usuario y responsabilidad al compartir",
      "terms.s2.p1":
        "Conservas la plena titularidad sobre todas las anclas, coordenadas, notas personales, matasellos de visita y postales de distancia que crees en Anchor.",
      "terms.s2.p2":
        "Cuando decidas exportar o compartir una postal de distancia o un enlace de lugar, eres el único responsable de revisar los datos incluidos (como coordenadas, dirección de origen, notas personales o códigos QR opcionales) y de respetar la privacidad, el consentimiento y la seguridad propios y de terceros.",
      "terms.s3.title": "3. Servicios de terceros y atribuciones de código abierto",
      "terms.s3.p1":
        "Anchor integra determinados servicios del sistema de Apple y recursos bajo licencias abiertas. La disponibilidad y exactitud de los servicios en red de Apple dependen de la conectividad de tu dispositivo y del estado de los servicios de Apple.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Mapas, búsqueda de lugares en línea y estimación de rutas proporcionados por Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Datos meteorológicos opcionales del destino proporcionados por Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Sincronización opcional entre dispositivos almacenada en tu base de datos privada personal de Apple iCloud.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Índice mundial de ciudades sin conexión integrado, derivado de datos geográficos de GeoNames bajo licencia Creative Commons Atribución 4.0 Internacional.",
      "terms.s3.attr5.title": "Tipografía Outfit (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "La tipografía de Anchor incluye la fuente Outfit, distribuida bajo la licencia SIL Open Font License, versión 1.1.",
      "terms.s4.title": "4. Exclusión de garantías",
      "terms.s4.p1":
        "En la máxima medida permitida por la legislación aplicable, Anchor se proporciona <strong>«TAL CUAL»</strong> y <strong>«SEGÚN DISPONIBILIDAD»</strong>, sin garantías de ningún tipo, ya sean expresas, implícitas o legales, incluidas las garantías implícitas de comerciabilidad, idoneidad para un fin determinado, exactitud o ausencia de infracción. No garantizamos que las lecturas de brújula, distancias, datos meteorológicos o la sincronización con iCloud funcionen sin interrupciones ni errores.",
      "terms.s5.title": "5. Limitación de responsabilidad",
      "terms.s5.p1":
        "En la máxima medida permitida por la ley aplicable, el desarrollador de Anchor no será responsable de ningún daño indirecto, incidental, especial, consecuente o punitivo, ni de lesiones personales, daños materiales o pérdida de datos derivados del uso o la imposibilidad de uso de Anchor, incluida cualquier confianza depositada en rumbos, estimaciones de distancia, avisos de llegada o información meteorológica remota.",
      "terms.s6.title": "6. Cambios en estas condiciones",
      "terms.s6.p1":
        "Podemos actualizar estas Condiciones de uso ocasionalmente. Las condiciones revisadas entrarán en vigor al publicarse en esta página con una nueva fecha de vigencia. El uso continuado de Anchor tras una actualización implica la aceptación de las nuevas condiciones.",
      "terms.s7.title": "7. Contacto",
      "terms.s7.p1":
        'Para cualquier consulta sobre estas Condiciones de uso, licencias o atribuciones, escríbenos a <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Política de privacidad →",
      "terms.related.support": "Soporte y preguntas frecuentes →",

      /* Support */
      "support.meta.title": "Soporte y preguntas frecuentes — Anchor · Brújula del corazón",
      "support.meta.description":
        "Soporte y preguntas frecuentes sobre Anchor · Brújula del corazón para iOS.",
      "support.hero.eyebrow": "Soporte · 03",
      "support.hero.title": "Soporte y preguntas frecuentes",
      "support.hero.lead":
        "Respuestas a las dudas más habituales sobre Anchor · Brújula del corazón y atención directa por correo electrónico.",
      "support.contact.aria": "Contactar con soporte",
      "support.contact.title": "Soporte directo",
      "support.contact.desc":
        "Incluye tu versión de iOS, el modelo de tu dispositivo y una breve descripción de lo ocurrido para ayudarte cuanto antes.",
      "support.faq.aria": "Preguntas frecuentes",
      "support.faq.eyebrow": "Preguntas frecuentes",
      "support.faq.q1.title": "Añadir widgets en la pantalla de inicio y de bloqueo",
      "support.faq.q1.body":
        "En la pantalla de inicio, mantén pulsada una zona vacía, toca <strong>Editar &rarr; Añadir widget</strong> (o el botón <strong>+</strong>), busca <strong>Anchor</strong> y elige el tamaño que prefieras. En la pantalla bloqueada, mantén pulsada la pantalla, toca <strong>Personalizar</strong>, selecciona el área de widgets y añade Anchor. Mantén pulsado cualquier widget colocado y toca <strong>Editar widget</strong> para fijar un ancla concreta o seguir el objetivo activo de la brújula.",
      "support.faq.q2.title": "Ubicación y precisión de la brújula",
      "support.faq.q2.body":
        "Anchor utiliza el permiso de ubicación <strong>Cuando se use la app</strong> y el magnetómetro integrado del iPhone para calcular rumbo y distancia en el dispositivo. Si notas la aguja desviada o inestable, aléjate de soportes magnéticos, accesorios MagSafe o estructuras metálicas, comprueba que <strong>Calibración de la brújula</strong> esté activada en <strong>Ajustes de iOS &rarr; Privacidad y seguridad &rarr; Localización &rarr; Servicios del sistema</strong> e inclina suavemente el dispositivo dibujando un ocho al aire libre.",
      "support.faq.q3.title": "Sincronización en iCloud entre iPhone y iPad",
      "support.faq.q3.body":
        "Activa <strong>Sincronización en iCloud</strong> en la pestaña Ajustes de Anchor habiendo iniciado sesión con la misma Cuenta de Apple y con iCloud Drive activado en cada dispositivo. Tus anclas, notas personales y matasellos de visita se sincronizan automáticamente mediante tu base de datos privada de Apple iCloud. Si un cambio tarda en aparecer, verifica que ambos dispositivos tengan conexión y no estén en modo de datos reducidos.",
      "support.faq.q4.title": "Importar lugares desde apps de mapas",
      "support.faq.q4.body":
        "Abre Mapas de Apple, Google Maps u otra app de mapas compatible, selecciona un lugar o marcador, toca el botón <strong>Compartir</strong> de iOS y elige <strong>Anchor</strong> en la hoja para compartir para guardarlo directamente como ancla. También puedes escanear desde Anchor el código QR de una postal de distancia compartida por un amigo para añadir su lugar en un solo paso.",
      "support.faq.q5.title": "Rango de llegada y matasellos de visita",
      "support.faq.q5.body":
        "Cuando te acercas dentro del <strong>Rango de llegada</strong> configurado para un ancla guardada, Anchor reconoce tu llegada y te permite conmemorar el momento con un <strong>matasellos de visita</strong> junto a ese lugar. Puedes cambiar el rango predeterminado en cualquier momento desde los Ajustes de Anchor para adaptarlo a cafeterías, barrios o grandes monumentos.",
      "support.faq.q6.title": "Privacidad y uso sin conexión",
      "support.faq.q6.body":
        "Anchor funciona sin conexión para tus lugares guardados, rumbos de brújula, distancia en línea recta y búsquedas en su índice mundial de ciudades integrado, con cero rastreo, sin anuncios y sin servidores del desarrollador. Las funciones en línea opcionales —como búsqueda y rutas con Apple MapKit, clima en destino con Apple WeatherKit y sincronización privada en iCloud— se comunican directamente con los servicios de Apple solo cuando las usas o activas.",
      "support.related.privacy": "Política de privacidad →",
      "support.related.terms": "Condiciones de uso →"
    },

    it: {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Home di Anchor",
      "common.navAria": "Navigazione principale",
      "common.langAria": "Lingua",
      "common.nav.privacy": "Privacy",
      "common.nav.terms": "Condizioni",
      "common.nav.support": "Supporto",
      "common.relatedAria": "Pagine correlate",
      "common.footer.overview": "Panoramica",
      "common.footer.privacy": "Informativa sulla privacy",
      "common.footer.terms": "Condizioni d’uso",
      "common.footer.support": "Supporto",

      /* Home */
      "home.meta.title": "Anchor · Bussola del cuore — Note legali e supporto",
      "home.meta.description":
        "Informativa sulla privacy, condizioni d’uso e centro assistenza ufficiali di Anchor · Bussola del cuore per iOS.",
      "home.hero.eyebrow": "App iOS · Note legali e supporto",
      "home.hero.title": "Anchor · Bussola del cuore",
      "home.hero.lead":
        "Una bussola silenziosa dedicata ai luoghi e alle persone che porti nel cuore: mostra direzione, distanza in linea d’aria, timbri di visita e atmosfera lontana in totale riservatezza su iPhone e iPad.",
      "home.cards.aria": "Documentazione",
      "home.cards.privacy.title": "Informativa sulla privacy",
      "home.cards.privacy.desc":
        "Zero tracciamento, nessun server dello sviluppatore, calcolo della posizione sul dispositivo e sincronizzazione iCloud privata facoltativa.",
      "home.cards.privacy.cta": "Leggi l’informativa",
      "home.cards.terms.title": "Condizioni d’uso",
      "home.cards.terms.desc":
        "Termini di licenza App Store, avvertenza su orientamento e sicurezza, responsabilità di condivisione e riconoscimenti.",
      "home.cards.terms.cta": "Leggi le condizioni",
      "home.cards.support.title": "Supporto e FAQ",
      "home.cards.support.desc":
        "Guide per widget sulla schermata Home e di blocco, precisione della bussola, sincronizzazione iCloud, importazione dei luoghi e contatti.",
      "home.cards.support.cta": "Vai al supporto",
      "home.contact.aria": "Contatto",
      "home.contact.title": "Hai bisogno di aiuto con Anchor?",
      "home.contact.desc":
        "Domande, suggerimenti o richieste relative alla privacy sono sempre benvenuti via e-mail.",

      /* Privacy */
      "privacy.meta.title": "Informativa sulla privacy — Anchor · Bussola del cuore",
      "privacy.meta.description":
        "Informativa sulla privacy di Anchor · Bussola del cuore. Zero tracciamento, nessun server dello sviluppatore, calcolo locale e sincronizzazione iCloud privata facoltativa.",
      "privacy.hero.eyebrow": "Note legali · 01",
      "privacy.hero.title": "Informativa sulla privacy",
      "privacy.hero.lead":
        "Anchor è progettata fin dalle fondamenta affinché i tuoi luoghi, i tuoi ricordi e la tua posizione restino esclusivamente tuoi.",
      "privacy.hero.metaProduct":
        "<strong>Prodotto:</strong> Anchor · Bussola del cuore (iOS)",
      "privacy.hero.metaDate":
        "<strong>Data di efficacia:</strong> 12 dicembre 2026",
      "privacy.summary.aria": "Riepilogo sulla privacy",
      "privacy.summary.eyebrow": "In sintesi",
      "privacy.summary.item1":
        "<strong>Zero tracciamento</strong> — Non ti tracciamo mai tra app o siti web.",
      "privacy.summary.item2":
        "<strong>Nessuna pubblicità né SDK di analisi</strong> — Zero reti pubblicitarie di terze parti o telemetria comportamentale.",
      "privacy.summary.item3":
        "<strong>Nessun server dello sviluppatore</strong> — Lo sviluppatore di Anchor non raccoglie, riceve né conserva i tuoi dati.",
      "privacy.summary.item4":
        "<strong>Nessun account richiesto</strong> — Inizia subito a usare Anchor senza alcuna registrazione.",
      "privacy.s1.title": "1. Panoramica e impegno per la riservatezza",
      "privacy.s1.p1":
        "La presente Informativa sulla privacy spiega come <strong>Anchor</strong> («noi»), realizzata dallo sviluppatore di Anchor, gestisce le informazioni quando utilizzi l’app iOS Anchor, i widget per la schermata Home e la schermata di blocco e l’estensione di condivisione.",
      "privacy.s1.p2":
        'In rigorosa conformità con il nostro Privacy Manifest Apple (<span class="code-pill">PrivacyInfo.xcprivacy</span>), Anchor non effettua alcun tracciamento tra app (<span class="code-pill">NSPrivacyTracking = false</span>) e non raccoglie alcuna categoria di dati verso infrastrutture controllate dallo sviluppatore (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Dati sulla posizione",
      "privacy.s2.p1":
        "Quando concedi l’autorizzazione alla posizione, Anchor legge la posizione del dispositivo esclusivamente in locale tramite Apple CoreLocation per calcolare distanza in linea d’aria, direzione della bussola, rilevamento dell’arrivo e visualizzazione nei widget.",
      "privacy.s2.li1":
        "La tua posizione in tempo reale <strong>non viene mai caricata</strong> su server dello sviluppatore e non viene mai venduta né condivisa con inserzionisti.",
      "privacy.s2.li2":
        "Puoi revocare l’autorizzazione alla posizione in qualsiasi momento da <strong>Impostazioni iOS &rarr; Privacy e sicurezza &rarr; Localizzazione &rarr; Anchor</strong>.",
      "privacy.s2.li3":
        "La revoca dell’autorizzazione interrompe immediatamente l’accesso alla posizione e cancella le letture in tempo reale dai widget di Anchor.",
      "privacy.s3.title": "3. Ancore, note e timbri di visita",
      "privacy.s3.p1":
        "Le ancore salvate, i nomi dei luoghi, le coordinate, le note personali e i timbri di visita sono memorizzati localmente sul tuo dispositivo.",
      "privacy.s3.p2":
        "Se scegli di attivare la <strong>Sincronizzazione iCloud</strong>, i tuoi dati vengono sincronizzati tra i tuoi dispositivi Apple personali esclusivamente tramite il tuo <strong>database privato Apple iCloud (CloudKit Private Database)</strong>. Lo sviluppatore di Anchor non ha alcun accesso al tuo database privato iCloud e non può visualizzarne, leggerne né recuperarne i dati.",
      "privacy.s4.title": "4. Luce e meteo a destinazione (facoltativo)",
      "privacy.s4.p1":
        "Anchor offre una funzione facoltativa che mostra la luce del giorno e il meteo attuale delle tue destinazioni salvate. Quando è attiva, Anchor invia <strong>esclusivamente le coordinate geografiche dell’ancora di destinazione salvata</strong> — mai la tua posizione attuale — direttamente ad <strong>Apple WeatherKit</strong>, memorizzando la risposta nella cache locale del dispositivo.",
      "privacy.s4.p2":
        "Puoi disattivare «Luce e meteo» in qualsiasi momento nelle Impostazioni interne di Anchor.",
      "privacy.s5.title": "5. Mappe, ricerca e percorsi",
      "privacy.s5.p1":
        "Per aiutarti a trovare i luoghi in modo rapido e riservato, Anchor affianca un indice globale di città offline integrato (derivato da GeoNames con licenza CC BY 4.0) ad <strong>Apple MapKit</strong> per la ricerca online, il rendering delle mappe e la stima dei percorsi.",
      "privacy.s5.p2":
        "Qualsiasi ricerca online, tassello di mappa o richiesta di percorso inviata tramite Apple MapKit viene elaborata direttamente da Apple in conformità con l’Informativa sulla privacy di Apple.",
      "privacy.s6.title": "6. Cartoline di distanza, fotocamera, foto ed estensione di condivisione",
      "privacy.s6.li1":
        "<strong>Cartoline di distanza:</strong> Le immagini delle cartoline vengono generate localmente sul dispositivo solo quando scegli esplicitamente di crearne o condividerne una. I codici QR sono disattivati per impostazione predefinita e appositi interruttori ti consentono di nascondere direzione di partenza e nota personale prima dell’esportazione.",
      "privacy.s6.li2":
        "<strong>Estensione di condivisione:</strong> Link o luoghi esterni vengono importati solo quando selezioni attivamente Anchor nel menu di condivisione di iOS.",
      "privacy.s6.li3":
        "<strong>Fotocamera (facoltativa):</strong> Richiesta solo se scegli di scansionare il codice QR su una cartolina Anchor condivisa. I fotogrammi della fotocamera vengono elaborati esclusivamente sul dispositivo e non vengono mai salvati né trasmessi.",
      "privacy.s6.li4":
        "<strong>Libreria Foto in sola aggiunta (facoltativa):</strong> Richiesta solo quando decidi di salvare una cartolina generata nell’app Foto. Anchor non legge mai la tua libreria fotografica esistente.",
      "privacy.s7.title": "7. Archiviazione condivisa sul dispositivo (UserDefaults e App Group)",
      "privacy.s7.p1":
        'In conformità con il nostro Privacy Manifest Apple (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, motivazioni <span class="code-pill">CA92.1</span> e <span class="code-pill">1C8F.1</span>), Anchor utilizza UserDefaults locali e un contenitore Apple App Group esclusivamente per conservare le tue preferenze (come unità di distanza, aspetto e raggio d’arrivo) e istantanee leggere condivise tra l’app principale Anchor, i widget della schermata Home e di blocco e l’estensione di condivisione. Questi dati non lasciano mai il dispositivo.',
      "privacy.s8.title": "8. Eliminazione dei dati e pieno controllo",
      "privacy.s8.p1":
        "Mantieni il pieno controllo su tutti i dati creati in Anchor:",
      "privacy.s8.li1":
        "Elimina singole ancore, note o timbri di visita in qualsiasi momento direttamente nell’app.",
      "privacy.s8.li2":
        "Rimuovi tutti i dati locali disinstallando Anchor dal dispositivo.",
      "privacy.s8.li3":
        "Disattiva la sincronizzazione iCloud nelle Impostazioni di Anchor oppure elimina i dati iCloud di Anchor in <strong>Impostazioni iOS &rarr; Apple Account &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Privacy dei minori",
      "privacy.s9.p1":
        "Poiché Anchor non raccoglie informazioni personali da alcun utente, non raccoglie consapevolmente dati personali di minori di 13 anni (o dell’età minima prevista per il consenso digitale nella tua giurisdizione).",
      "privacy.s10.title": "10. Modifiche alla presente informativa",
      "privacy.s10.p1":
        "Potremmo aggiornare periodicamente la presente Informativa sulla privacy per riflettere novità dell’app o obblighi normativi. Eventuali modifiche saranno pubblicate su questa pagina con la data di efficacia aggiornata.",
      "privacy.s11.title": "11. Contatti",
      "privacy.s11.p1":
        'Per qualsiasi domanda su questa Informativa sulla privacy o sul trattamento delle informazioni in Anchor, contattaci all’indirizzo <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Condizioni d’uso →",
      "privacy.related.support": "Supporto e FAQ →",

      /* Terms */
      "terms.meta.title": "Condizioni d’uso — Anchor · Bussola del cuore",
      "terms.meta.description":
        "Condizioni d’uso, avvertenza sulla sicurezza spaziale e riconoscimenti di terze parti per Anchor · Bussola del cuore.",
      "terms.hero.eyebrow": "Note legali · 02",
      "terms.hero.title": "Condizioni d’uso",
      "terms.hero.lead":
        "Ti invitiamo a leggere attentamente le presenti condizioni e l’avvertenza sulla sicurezza spaziale prima di utilizzare Anchor · Bussola del cuore.",
      "terms.hero.metaProduct":
        "<strong>Prodotto:</strong> Anchor · Bussola del cuore (iOS)",
      "terms.hero.metaDate":
        "<strong>Data di efficacia:</strong> 12 dicembre 2026",
      "terms.disclaimer.aria": "Avvertenza importante su orientamento e sicurezza",
      "terms.disclaimer.label": "Avvertenza importante · Orientamento e sicurezza",
      "terms.disclaimer.title":
        "Solo per ricordo personale e riferimento — Non destinata alla navigazione critica per la sicurezza",
      "terms.disclaimer.p1":
        "Direzioni della bussola, distanze in linea d’aria o stimate, avvisi d’arrivo, timbri di visita e meteo a destinazione in Anchor sono forniti esclusivamente come ricordo personale, legame affettivo e riferimento indicativo.",
      "terms.disclaimer.p2":
        "<strong>Non utilizzare Anchor per la navigazione stradale, ciclistica o pedonale legata alla sicurezza, per l’aviazione, la navigazione marittima o nautica, l’orientamento di sopravvivenza, i rilievi topografici o il soccorso d’emergenza.</strong> Interferenze magnetiche, strutture metalliche, custodie o accessori magnetici, attenuazione del segnale al chiuso, stato di calibrazione dei sensori e deriva GPS possono influire sensibilmente sulla precisione di direzione e distanza. Presta sempre attenzione all’ambiente circostante e rispetta la segnaletica ufficiale e le norme locali.",
      "terms.s1.title": "1. Licenza ed EULA standard di Apple",
      "terms.s1.p1":
        '<strong>Anchor · Bussola del cuore</strong> è un’applicazione iOS a pagamento concessa in licenza, e non venduta, dallo sviluppatore di Anchor tramite Apple App Store. Scaricando o utilizzando Anchor accetti le presenti Condizioni d’uso unitamente al <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Contratto di licenza con l’utente finale per le applicazioni concesse in licenza (EULA standard)</a> di Apple.',
      "terms.s1.p2":
        "Acquisti, fatturazione, idoneità a «In famiglia» e richieste di rimborso sono gestiti esclusivamente da Apple secondo i Termini e condizioni dei Servizi multimediali Apple. In caso di conflitto tra le presenti Condizioni e l’EULA standard di Apple in merito alla licenza App Store o al ruolo di distributore di Apple, prevale l’EULA standard di Apple.",
      "terms.s2.title": "2. Contenuti dell’utente e responsabilità di condivisione",
      "terms.s2.p1":
        "Mantieni la piena proprietà di tutte le ancore, coordinate, note personali, timbri di visita e cartoline di distanza che crei in Anchor.",
      "terms.s2.p2":
        "Quando scegli di esportare o condividere una cartolina di distanza o il link di un luogo, sei l’unico responsabile della verifica dei dettagli inclusi (come coordinate, direzione di partenza, note personali o codici QR facoltativi) e del rispetto della privacy, del consenso e della sicurezza tua e altrui.",
      "terms.s3.title": "3. Servizi di terze parti e riconoscimenti open source",
      "terms.s3.p1":
        "Anchor integra specifici servizi di sistema Apple e risorse con licenza aperta. La disponibilità e l’accuratezza dei servizi Apple basati su rete dipendono dalla connettività del dispositivo e dallo stato dei servizi Apple.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Mappe, ricerca online dei luoghi e stime dei percorsi fornite da Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Dati meteo facoltativi della destinazione forniti da Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Sincronizzazione multi-dispositivo facoltativa salvata nel tuo database privato personale Apple iCloud.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Indice globale offline delle città derivato dai dati geografici GeoNames, concesso in licenza Creative Commons Attribuzione 4.0 Internazionale.",
      "terms.s3.attr5.title": "Carattere Outfit (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "La tipografia di Anchor include il carattere Outfit, rilasciato con licenza SIL Open Font License versione 1.1.",
      "terms.s4.title": "4. Esclusione di garanzie",
      "terms.s4.p1":
        "Nella misura massima consentita dalla legge applicabile, Anchor viene fornita <strong>«COSÌ COM’È»</strong> e <strong>«SECONDO DISPONIBILITÀ»</strong>, senza garanzie di alcun tipo, espresse, implicite o di legge, incluse le garanzie implicite di commerciabilità, idoneità a uno scopo specifico, accuratezza o non violazione. Non garantiamo che le indicazioni della bussola, le distanze, i dati meteo o la sincronizzazione iCloud siano privi di interruzioni o errori.",
      "terms.s5.title": "5. Limitazione di responsabilità",
      "terms.s5.p1":
        "Nella misura massima consentita dalla legge applicabile, lo sviluppatore di Anchor non sarà responsabile per danni indiretti, incidentali, speciali, consequenziali o punitivi, né per lesioni personali, danni materiali o perdita di dati derivanti dall’uso o dall’impossibilità di usare Anchor, incluso qualsiasi affidamento su direzioni, stime di distanza, avvisi d’arrivo o informazioni meteo a distanza.",
      "terms.s6.title": "6. Modifiche alle presenti condizioni",
      "terms.s6.p1":
        "Potremmo aggiornare periodicamente le presenti Condizioni d’uso. Le condizioni aggiornate entrano in vigore al momento della pubblicazione su questa pagina con la nuova data di efficacia. L’uso continuato di Anchor dopo un aggiornamento costituisce accettazione delle condizioni modificate.",
      "terms.s7.title": "7. Contatti",
      "terms.s7.p1":
        'Per domande riguardanti le presenti Condizioni d’uso, la licenza o i riconoscimenti, scrivi a <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Informativa sulla privacy →",
      "terms.related.support": "Supporto e FAQ →",

      /* Support */
      "support.meta.title": "Supporto e FAQ — Anchor · Bussola del cuore",
      "support.meta.description":
        "Assistenza e domande frequenti per Anchor · Bussola del cuore su iOS.",
      "support.hero.eyebrow": "Supporto · 03",
      "support.hero.title": "Supporto e FAQ",
      "support.hero.lead":
        "Risposte alle domande più frequenti su Anchor · Bussola del cuore e assistenza diretta via e-mail.",
      "support.contact.aria": "Contatta il supporto",
      "support.contact.title": "Assistenza diretta",
      "support.contact.desc":
        "Indica la versione di iOS, il modello del dispositivo e una breve descrizione di ciò che è accaduto per permetterci di aiutarti rapidamente.",
      "support.faq.aria": "Domande frequenti",
      "support.faq.eyebrow": "Domande frequenti",
      "support.faq.q1.title": "Aggiungere widget sulla schermata Home e sulla schermata di blocco",
      "support.faq.q1.body":
        "Sulla schermata Home, tieni premuta un’area vuota, tocca <strong>Modifica &rarr; Aggiungi widget</strong> (o il pulsante <strong>+</strong>), cerca <strong>Anchor</strong> e scegli la dimensione preferita. Sulla schermata di blocco, tieni premuto lo schermo, tocca <strong>Personalizza</strong>, scegli l’area dei widget e aggiungi Anchor. Tieni premuto un widget aggiunto e tocca <strong>Modifica widget</strong> per fissare un’ancora specifica o seguire la destinazione attiva della bussola.",
      "support.faq.q2.title": "Posizione e precisione della bussola",
      "support.faq.q2.body":
        "Anchor utilizza l’autorizzazione alla posizione <strong>Mentre usi l’app</strong> e il magnetometro integrato di iPhone per calcolare direzione e distanza sul dispositivo. Se l’ago appare disallineato o instabile, allontanati da supporti magnetici, accessori MagSafe o strutture in acciaio, verifica che <strong>Calibrazione bussola</strong> sia attiva in <strong>Impostazioni iOS &rarr; Privacy e sicurezza &rarr; Localizzazione &rarr; Servizi di sistema</strong> e inclina delicatamente il dispositivo disegnando un otto all’aperto.",
      "support.faq.q3.title": "Sincronizzazione iCloud tra iPhone e iPad",
      "support.faq.q3.body":
        "Attiva <strong>Sincronizzazione iCloud</strong> nella scheda Impostazioni di Anchor avendo effettuato l’accesso allo stesso Apple Account con iCloud Drive attivo su ciascun dispositivo. Ancore, note personali e timbri di visita vengono sincronizzati automaticamente tramite il tuo database privato Apple iCloud. Se una modifica non compare subito, verifica che entrambi i dispositivi siano online e non in modalità Consumo dati ridotto.",
      "support.faq.q4.title": "Importare luoghi dalle app di mappe",
      "support.faq.q4.body":
        "Apri Mappe di Apple, Google Maps o un’altra app compatibile, seleziona un luogo o un segnaposto, tocca il pulsante <strong>Condividi</strong> di iOS e scegli <strong>Anchor</strong> dal menu di condivisione per salvarlo direttamente come ancora. Puoi anche scansionare dall’interno di Anchor il codice QR della cartolina di distanza di un amico per aggiungere il luogo in un solo passaggio.",
      "support.faq.q5.title": "Raggio d’arrivo e timbri di visita",
      "support.faq.q5.body":
        "Quando entri nel <strong>Raggio d’arrivo</strong> impostato per un’ancora salvata, Anchor riconosce il tuo arrivo e ti permette di celebrare il momento con un <strong>timbro di visita</strong> associato a quel luogo. Puoi regolare il raggio in qualsiasi momento nelle Impostazioni di Anchor per adattarlo a locali, quartieri o grandi punti di riferimento.",
      "support.faq.q6.title": "Privacy e utilizzo offline",
      "support.faq.q6.body":
        "Anchor funziona offline per i luoghi salvati, la direzione della bussola, la distanza in linea d’aria e la ricerca nell’indice globale di città integrato — senza tracciamento, senza pubblicità e senza server dello sviluppatore. Le funzioni online facoltative, come ricerca e percorsi con Apple MapKit, meteo a destinazione con Apple WeatherKit e sincronizzazione privata su iCloud, comunicano direttamente con i servizi Apple solo quando le usi o le attivi.",
      "support.related.privacy": "Informativa sulla privacy →",
      "support.related.terms": "Condizioni d’uso →"
    },

    "pt-BR": {
      /* Common */
      "common.brandName": "Anchor",
      "common.brandHomeAria": "Início do Anchor",
      "common.navAria": "Navegação principal",
      "common.langAria": "Idioma",
      "common.nav.privacy": "Privacidade",
      "common.nav.terms": "Termos",
      "common.nav.support": "Suporte",
      "common.relatedAria": "Páginas relacionadas",
      "common.footer.overview": "Visão geral",
      "common.footer.privacy": "Política de Privacidade",
      "common.footer.terms": "Termos de Uso",
      "common.footer.support": "Suporte",

      /* Home */
      "home.meta.title": "Anchor · Bússola do Coração — Jurídico e Suporte",
      "home.meta.description":
        "Política de Privacidade, Termos de Uso e central de suporte oficiais do Anchor · Bússola do Coração para iOS.",
      "home.hero.eyebrow": "App para iOS · Jurídico e Suporte",
      "home.hero.title": "Anchor · Bússola do Coração",
      "home.hero.lead":
        "Uma bússola tranquila para os lugares e as pessoas que importam para você — mostrando direção, distância em linha reta, carimbos de visita e momentos distantes com total privacidade no seu iPhone e iPad.",
      "home.cards.aria": "Documentação",
      "home.cards.privacy.title": "Política de Privacidade",
      "home.cards.privacy.desc":
        "Zero rastreamento, sem servidores do desenvolvedor, cálculo de localização no aparelho e sincronização privada opcional com o iCloud.",
      "home.cards.privacy.cta": "Ler Política",
      "home.cards.terms.title": "Termos de Uso",
      "home.cards.terms.desc":
        "Termos de licença da App Store, aviso de orientação e segurança, responsabilidade ao compartilhar e créditos.",
      "home.cards.terms.cta": "Ler Termos",
      "home.cards.support.title": "Suporte e Perguntas Frequentes",
      "home.cards.support.desc":
        "Guias para widgets na Tela de Início e na Tela Bloqueada, precisão da bússola, sincronização do iCloud, importação de lugares e contato.",
      "home.cards.support.cta": "Ver Suporte",
      "home.contact.aria": "Contato",
      "home.contact.title": "Precisa de ajuda com o Anchor?",
      "home.contact.desc":
        "Dúvidas, sugestões ou solicitações sobre privacidade são sempre bem-vindas por e-mail.",

      /* Privacy */
      "privacy.meta.title": "Política de Privacidade — Anchor · Bússola do Coração",
      "privacy.meta.description":
        "Política de Privacidade do Anchor · Bússola do Coração. Zero rastreamento, sem servidores do desenvolvedor, cálculo no aparelho e sincronização privada opcional com o iCloud.",
      "privacy.hero.eyebrow": "Jurídico · 01",
      "privacy.hero.title": "Política de Privacidade",
      "privacy.hero.lead":
        "O Anchor foi projetado desde a base para manter seus lugares, memórias e localização estritamente com você.",
      "privacy.hero.metaProduct":
        "<strong>Produto:</strong> Anchor · Bússola do Coração (iOS)",
      "privacy.hero.metaDate":
        "<strong>Data de vigência:</strong> 12 de dezembro de 2026",
      "privacy.summary.aria": "Resumo de Privacidade",
      "privacy.summary.eyebrow": "Em resumo",
      "privacy.summary.item1":
        "<strong>Zero rastreamento</strong> — Nunca rastreamos você entre apps ou sites.",
      "privacy.summary.item2":
        "<strong>Sem anúncios nem SDKs de análise</strong> — Zero publicidade de terceiros ou telemetria comportamental.",
      "privacy.summary.item3":
        "<strong>Sem servidores do desenvolvedor</strong> — O desenvolvedor do Anchor não coleta, recebe nem armazena seus dados.",
      "privacy.summary.item4":
        "<strong>Sem necessidade de conta</strong> — Comece a usar o Anchor imediatamente, sem cadastro.",
      "privacy.s1.title": "1. Visão geral e compromisso com a privacidade",
      "privacy.s1.p1":
        "Esta Política de Privacidade explica como o <strong>Anchor</strong> (“nós”), criado pelo desenvolvedor do Anchor, lida com informações quando você usa o app Anchor para iOS, seus widgets da Tela de Início e da Tela Bloqueada e sua Extensão de Compartilhamento.",
      "privacy.s1.p2":
        'Em total conformidade com nosso Manifesto de Privacidade da Apple (<span class="code-pill">PrivacyInfo.xcprivacy</span>), o Anchor não realiza nenhum rastreamento entre apps (<span class="code-pill">NSPrivacyTracking = false</span>) e não coleta nenhum tipo de dado para infraestruturas controladas pelo desenvolvedor (<span class="code-pill">NSPrivacyCollectedDataTypes = []</span>).',
      "privacy.s2.title": "2. Dados de localização",
      "privacy.s2.p1":
        "Quando você concede permissão de localização, o Anchor lê a posição do seu aparelho exclusivamente de forma local por meio do Apple CoreLocation para calcular a distância em linha reta, a direção da bússola, a detecção de chegada e a exibição nos widgets.",
      "privacy.s2.li1":
        "Sua localização em tempo real <strong>nunca é enviada</strong> para servidores do desenvolvedor e jamais é vendida ou compartilhada com anunciantes.",
      "privacy.s2.li2":
        "Você pode revogar a permissão de localização a qualquer momento em <strong>Ajustes do iOS &rarr; Privacidade e Segurança &rarr; Serviços de Localização &rarr; Anchor</strong>.",
      "privacy.s2.li3":
        "Ao revogar a permissão, o acesso à localização é interrompido imediatamente e as leituras em tempo real são limpas dos widgets do Anchor.",
      "privacy.s3.title": "3. Âncoras, recados e carimbos de visita",
      "privacy.s3.p1":
        "Suas âncoras salvas, nomes de lugares, coordenadas, recados pessoais e carimbos de visita ficam armazenados localmente no seu aparelho.",
      "privacy.s3.p2":
        "Se você optar por ativar a <strong>Sincronização do iCloud</strong>, seus dados serão sincronizados entre seus aparelhos Apple pessoais exclusivamente por meio do seu próprio <strong>Banco de Dados Privado do Apple iCloud (CloudKit Private Database)</strong>. O desenvolvedor do Anchor não tem acesso a esse banco privado e não pode visualizar, ler nem recuperar os dados armazenados nele.",
      "privacy.s4.title": "4. Luz do dia e clima no destino (opcional)",
      "privacy.s4.p1":
        "O Anchor oferece um recurso opcional que exibe a luz natural e o clima atual dos seus destinos salvos. Quando ativado, o Anchor envia <strong>apenas as coordenadas geográficas da sua âncora de destino salva</strong> — nunca a sua própria localização atual — diretamente ao <strong>Apple WeatherKit</strong>, guardando a resposta em cache local no seu aparelho.",
      "privacy.s4.p2":
        "Você pode desativar “Luz do dia e clima” a qualquer momento nos Ajustes internos do Anchor.",
      "privacy.s5.title": "5. Mapas, busca e rotas",
      "privacy.s5.p1":
        "Para ajudar você a encontrar lugares com rapidez e privacidade, o Anchor combina um índice global de cidades offline integrado (derivado do GeoNames sob licença CC BY 4.0) com o <strong>Apple MapKit</strong> para busca online de lugares, exibição de mapas e estimativas de rota.",
      "privacy.s5.p2":
        "Qualquer busca online, carregamento de mapa ou solicitação de rota enviada pelo Apple MapKit é processada diretamente pela Apple de acordo com a Política de Privacidade da Apple.",
      "privacy.s6.title": "6. Cartões-postais de distância, câmera, fotos e extensão de compartilhamento",
      "privacy.s6.li1":
        "<strong>Cartões-postais de distância:</strong> As imagens dos postais são geradas localmente no seu aparelho somente quando você decide criar ou compartilhar um postal. Os códigos QR ficam desativados por padrão, e controles dedicados permitem ocultar sua direção de origem e seu recado pessoal antes de exportar.",
      "privacy.s6.li2":
        "<strong>Extensão de compartilhamento:</strong> Links ou lugares externos só são importados quando você seleciona ativamente o Anchor na folha de compartilhamento do iOS.",
      "privacy.s6.li3":
        "<strong>Câmera (opcional):</strong> Solicitada apenas se você escolher escanear um código QR em um postal compartilhado do Anchor. As imagens da câmera são processadas estritamente no aparelho e nunca são salvas nem transmitidas.",
      "privacy.s6.li4":
        "<strong>Fototeca – Apenas adicionar (opcional):</strong> Solicitada somente quando você escolhe salvar um postal gerado no app Fotos. O Anchor não lê sua fototeca existente.",
      "privacy.s7.title": "7. Armazenamento compartilhado no aparelho (UserDefaults e App Group)",
      "privacy.s7.p1":
        'De acordo com nosso Manifesto de Privacidade da Apple (<span class="code-pill">NSPrivacyAccessedAPICategoryUserDefaults</span>, motivos <span class="code-pill">CA92.1</span> e <span class="code-pill">1C8F.1</span>), o Anchor utiliza UserDefaults locais e um contêiner Apple App Group exclusivamente para salvar suas preferências (como unidade de distância, aparência e raio de chegada) e instantâneos leves de exibição compartilhados entre o app principal Anchor, seus widgets da Tela de Início e da Tela Bloqueada e sua Extensão de Compartilhamento. Esse armazenamento nunca sai do seu aparelho.',
      "privacy.s8.title": "8. Exclusão de dados e seu controle",
      "privacy.s8.p1":
        "Você mantém controle total sobre todos os dados criados no Anchor:",
      "privacy.s8.li1":
        "Exclua âncoras individuais, recados ou carimbos de visita a qualquer momento dentro do app.",
      "privacy.s8.li2":
        "Remova todos os dados locais desinstalando o Anchor do seu aparelho.",
      "privacy.s8.li3":
        "Desative a Sincronização do iCloud nos Ajustes do Anchor ou apague os dados do Anchor no iCloud em <strong>Ajustes do iOS &rarr; Conta Apple &rarr; iCloud</strong>.",
      "privacy.s9.title": "9. Privacidade de crianças",
      "privacy.s9.p1":
        "O Anchor não coleta informações pessoais de nenhum usuário e, portanto, não coleta intencionalmente dados pessoais de crianças menores de 13 anos (ou da idade mínima aplicável para consentimento digital em sua jurisdição).",
      "privacy.s10.title": "10. Alterações nesta Política",
      "privacy.s10.p1":
        "Podemos atualizar esta Política de Privacidade periodicamente para refletir atualizações do app ou exigências legais. Quaisquer alterações serão publicadas nesta página com a Data de vigência atualizada.",
      "privacy.s11.title": "11. Contato",
      "privacy.s11.p1":
        'Se você tiver alguma dúvida sobre esta Política de Privacidade ou sobre como o Anchor trata suas informações, entre em contato pelo e-mail <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "privacy.related.terms": "Termos de Uso →",
      "privacy.related.support": "Suporte e Perguntas Frequentes →",

      /* Terms */
      "terms.meta.title": "Termos de Uso — Anchor · Bússola do Coração",
      "terms.meta.description":
        "Termos de Uso, aviso de segurança espacial e créditos de terceiros do Anchor · Bússola do Coração.",
      "terms.hero.eyebrow": "Jurídico · 02",
      "terms.hero.title": "Termos de Uso",
      "terms.hero.lead":
        "Leia atentamente estes termos e o aviso de segurança espacial antes de usar o Anchor · Bússola do Coração.",
      "terms.hero.metaProduct":
        "<strong>Produto:</strong> Anchor · Bússola do Coração (iOS)",
      "terms.hero.metaDate":
        "<strong>Data de vigência:</strong> 12 de dezembro de 2026",
      "terms.disclaimer.aria": "Aviso importante sobre orientação espacial e segurança",
      "terms.disclaimer.label": "Aviso importante · Orientação e segurança",
      "terms.disclaimer.title":
        "Apenas para lembrança pessoal e referência — Não use para navegação crítica de segurança",
      "terms.disclaimer.p1":
        "As direções da bússola, distâncias em linha reta ou estimadas, alertas de chegada, carimbos de visita e informações de clima no destino no Anchor são fornecidos estritamente como lembrança pessoal, conexão afetiva e referência casual.",
      "terms.disclaimer.p2":
        "<strong>Não utilize o Anchor para navegação de segurança automotiva, ciclística ou de pedestres, aviação, navegação marítima ou náutica, sobrevivência em áreas remotas, topografia ou resgate de emergência.</strong> Interferências magnéticas, estruturas metálicas, capas ou acessórios magnéticos, atenuação de sinal em ambientes internos, estado de calibragem dos sensores e variações de GPS podem afetar significativamente a precisão da direção e da distância. Mantenha sempre atenção ao ambiente ao seu redor e respeite a sinalização oficial e as leis locais.",
      "terms.s1.title": "1. Licença e EULA Padrão da Apple",
      "terms.s1.p1":
        'O <strong>Anchor · Bússola do Coração</strong> é um aplicativo pago para iOS licenciado — e não vendido — a você pelo desenvolvedor do Anchor por meio da Apple App Store. Ao baixar ou usar o Anchor, você concorda com estes Termos de Uso além do <a class="inline-link" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Contrato de Licença de Usuário Final de Aplicativo Licenciado (EULA Padrão)</a> da Apple.',
      "terms.s1.p2":
        "Compras, cobranças, elegibilidade ao Compartilhamento Familiar e solicitações de reembolso são processadas exclusivamente pela Apple nos termos dos Serviços de Mídia da Apple. Em caso de conflito entre estes Termos e o EULA Padrão da Apple quanto ao licenciamento na App Store ou ao papel da Apple como distribuidora, prevalecerá o EULA Padrão da Apple.",
      "terms.s2.title": "2. Conteúdo do usuário e responsabilidade ao compartilhar",
      "terms.s2.p1":
        "Você mantém total titularidade sobre todas as âncoras, coordenadas, recados pessoais, carimbos de visita e cartões-postais de distância criados no Anchor.",
      "terms.s2.p2":
        "Ao exportar ou compartilhar um cartão-postal de distância ou link de lugar, você é o único responsável por revisar as informações incluídas (como coordenadas, direção de origem, recados pessoais ou códigos QR opcionais) e por respeitar a privacidade, o consentimento e a segurança de si mesmo e de terceiros.",
      "terms.s3.title": "3. Serviços de terceiros e créditos de código aberto",
      "terms.s3.p1":
        "O Anchor integra determinados serviços do sistema da Apple e recursos de licença aberta. A disponibilidade e a precisão dos serviços online da Apple dependem da conexão do seu aparelho e do status dos serviços da Apple.",
      "terms.s3.attr1.title": "Apple MapKit",
      "terms.s3.attr1.desc":
        "Mapas, busca online de lugares e estimativas de rota fornecidos pela Apple Inc.",
      "terms.s3.attr2.title": "Apple WeatherKit",
      "terms.s3.attr2.desc":
        "Dados meteorológicos opcionais do destino fornecidos pela Apple Inc.",
      "terms.s3.attr3.title": "Apple iCloud (CloudKit)",
      "terms.s3.attr3.desc":
        "Sincronização opcional entre aparelhos armazenada no seu Banco de Dados Privado pessoal do Apple iCloud.",
      "terms.s3.attr4.title": "GeoNames (CC BY 4.0)",
      "terms.s3.attr4.desc":
        "Índice global de cidades offline integrado, derivado de dados geográficos do GeoNames sob a licença Creative Commons Atribuição 4.0 Internacional.",
      "terms.s3.attr5.title": "Fonte Outfit (SIL OFL 1.1)",
      "terms.s3.attr5.desc":
        "A tipografia do Anchor inclui a família tipográfica Outfit, licenciada sob a SIL Open Font License, versão 1.1.",
      "terms.s4.title": "4. Isenção de garantias",
      "terms.s4.p1":
        "Na extensão máxima permitida pela legislação aplicável, o Anchor é fornecido <strong>“NO ESTADO EM QUE SE ENCONTRA”</strong> e <strong>“CONFORME DISPONÍVEL”</strong>, sem garantias de qualquer espécie, expressas, implícitas ou legais, incluindo garantias implícitas de comercialização, adequação a uma finalidade específica, precisão ou não violação. Não garantimos que as leituras da bússola, distâncias, dados de clima ou a sincronização do iCloud funcionem sem interrupções ou livres de erros.",
      "terms.s5.title": "5. Limitação de responsabilidade",
      "terms.s5.p1":
        "Na extensão máxima permitida pela lei aplicável, o desenvolvedor do Anchor não será responsável por quaisquer danos indiretos, incidentais, especiais, consequenciais ou punitivos, nem por danos pessoais, danos materiais ou perda de dados decorrentes do uso ou da impossibilidade de uso do Anchor, incluindo qualquer confiança depositada em direções, estimativas de distância, avisos de chegada ou informações de clima remoto.",
      "terms.s6.title": "6. Alterações nestes Termos",
      "terms.s6.p1":
        "Podemos atualizar estes Termos de Uso periodicamente. Os termos revisados entram em vigor ao serem publicados nesta página com uma nova Data de vigência. O uso contínuo do Anchor após uma atualização constitui aceitação dos Termos revisados.",
      "terms.s7.title": "7. Contato",
      "terms.s7.p1":
        'Em caso de dúvidas sobre estes Termos de Uso, licenciamento ou créditos, entre em contato pelo e-mail <a class="inline-link" href="mailto:lin7946dev@outlook.com">lin7946dev@outlook.com</a>.',
      "terms.related.privacy": "Política de Privacidade →",
      "terms.related.support": "Suporte e Perguntas Frequentes →",

      /* Support */
      "support.meta.title": "Suporte e Perguntas Frequentes — Anchor · Bússola do Coração",
      "support.meta.description":
        "Suporte e perguntas frequentes sobre o Anchor · Bússola do Coração para iOS.",
      "support.hero.eyebrow": "Suporte · 03",
      "support.hero.title": "Suporte e Perguntas Frequentes",
      "support.hero.lead":
        "Respostas para as dúvidas mais comuns sobre o Anchor · Bússola do Coração e suporte direto por e-mail.",
      "support.contact.aria": "Falar com o suporte",
      "support.contact.title": "Suporte direto",
      "support.contact.desc":
        "Informe sua versão do iOS, o modelo do aparelho e uma breve descrição do que aconteceu para ajudarmos mais rápido.",
      "support.faq.aria": "Perguntas frequentes",
      "support.faq.eyebrow": "Perguntas frequentes",
      "support.faq.q1.title": "Adicionar widgets na Tela de Início e na Tela Bloqueada",
      "support.faq.q1.body":
        "Na Tela de Início, toque e segure uma área vazia, toque em <strong>Editar &rarr; Adicionar Widget</strong> (ou no botão <strong>+</strong>), busque por <strong>Anchor</strong> e escolha o tamanho desejado. Na Tela Bloqueada, toque e segure a tela, toque em <strong>Personalizar</strong>, selecione a área de widgets e adicione o Anchor. Toque e segure qualquer widget adicionado e escolha <strong>Editar Widget</strong> para fixar uma âncora específica ou acompanhar o alvo ativo da bússola.",
      "support.faq.q2.title": "Localização e precisão da bússola",
      "support.faq.q2.body":
        "O Anchor utiliza a permissão de localização <strong>Durante o Uso do App</strong> e o magnetômetro integrado do iPhone para calcular direção e distância no próprio aparelho. Se a agulha parecer deslocada ou instável, afaste-se de suportes magnéticos, acessórios MagSafe ou estruturas metálicas, verifique se <strong>Calibragem da Bússola</strong> está ativada em <strong>Ajustes do iOS &rarr; Privacidade e Segurança &rarr; Serviços de Localização &rarr; Serviços do Sistema</strong> e incline suavemente o aparelho fazendo um movimento em forma de oito ao ar livre.",
      "support.faq.q3.title": "Sincronização do iCloud entre iPhone e iPad",
      "support.faq.q3.body":
        "Ative a <strong>Sincronização do iCloud</strong> na aba Ajustes do Anchor mantendo a sessão iniciada na mesma Conta Apple com o iCloud Drive ativado em cada aparelho. Suas âncoras, recados pessoais e carimbos de visita são sincronizados automaticamente pelo seu Banco de Dados Privado do Apple iCloud. Se uma alteração não aparecer na hora, verifique se ambos os aparelhos estão conectados à internet e fora do Modo de Economia de Dados.",
      "support.faq.q4.title": "Importar lugares de apps de mapas",
      "support.faq.q4.body":
        "Abra o Mapas da Apple, Google Maps ou outro app de mapas compatível, selecione um lugar ou alfinete, toque no botão <strong>Compartilhar</strong> do iOS e escolha <strong>Anchor</strong> na folha de compartilhamento para salvá-lo diretamente como âncora. Você também pode escanear, dentro do Anchor, o código QR do cartão-postal de distância de um amigo para adicionar o lugar em um só passo.",
      "support.faq.q5.title": "Raio de chegada e carimbos de visita",
      "support.faq.q5.body":
        "Quando você entra no <strong>Raio de chegada</strong> configurado para uma âncora salva, o Anchor reconhece sua chegada e permite registrar o momento com um <strong>carimbo de visita</strong> associado àquele lugar. Você pode ajustar o raio predefinido a qualquer momento nos Ajustes do Anchor para cafés, quarteirões ou grandes marcos.",
      "support.faq.q6.title": "Privacidade e uso offline",
      "support.faq.q6.body":
        "O Anchor funciona offline para lugares salvos, direção da bússola, distância em linha reta e buscas no índice global de cidades integrado — com zero rastreamento, sem anúncios e sem servidores do desenvolvedor. Recursos online opcionais, como busca e prévia de rotas pelo Apple MapKit, clima no destino pelo Apple WeatherKit e Sincronização privada do iCloud, comunicam-se diretamente com os serviços da Apple apenas quando você os utiliza ou ativa.",
      "support.related.privacy": "Política de Privacidade →",
      "support.related.terms": "Termos de Uso →"
    }
  };

  function applyLang(lang, options) {
    var resolved = normalizeLang(lang) || "en";
    var dict = TRANSLATIONS[resolved] || TRANSLATIONS.en;
    var fallback = TRANSLATIONS.en;

    if (typeof document === "undefined") return resolved;

    var docEl = document.documentElement;
    docEl.lang = resolved;

    var page = docEl.getAttribute("data-page");
    if (page) {
      var titleKey = page + ".meta.title";
      if (dict[titleKey] || fallback[titleKey]) {
        document.title = dict[titleKey] || fallback[titleKey];
      }
      var descKey = page + ".meta.description";
      var descMeta = document.querySelector('meta[name="description"]');
      if (descMeta && (dict[descKey] || fallback[descKey])) {
        descMeta.setAttribute("content", dict[descKey] || fallback[descKey]);
      }
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      var val = Object.prototype.hasOwnProperty.call(dict, key)
        ? dict[key]
        : fallback[key];
      if (typeof val === "string") {
        el.textContent = val;
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hel = htmlNodes[j];
      var hkey = hel.getAttribute("data-i18n-html");
      var hval = Object.prototype.hasOwnProperty.call(dict, hkey)
        ? dict[hkey]
        : fallback[hkey];
      if (typeof hval === "string") {
        hel.innerHTML = hval;
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var ael = ariaNodes[k];
      var akey = ael.getAttribute("data-i18n-aria");
      var aval = Object.prototype.hasOwnProperty.call(dict, akey)
        ? dict[akey]
        : fallback[akey];
      if (typeof aval === "string") {
        ael.setAttribute("aria-label", aval);
      }
    }

    var selects = document.querySelectorAll(".lang-select");
    for (var s = 0; s < selects.length; s++) {
      selects[s].value = resolved;
    }

    docEl.classList.remove("i18n-pending");

    if (options && options.persist) {
      saveStoredLang(resolved);
    }

    if (options && options.updateUrl) {
      try {
        if (window.history && typeof window.history.replaceState === "function") {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", resolved);
          window.history.replaceState(
            null,
            "",
            url.pathname + url.search + url.hash
          );
        }
      } catch (_) {}
    }

    return resolved;
  }

  function init() {
    var initial = detectLang();
    applyLang(initial, { persist: false, updateUrl: false });

    var selects = document.querySelectorAll(".lang-select");
    for (var i = 0; i < selects.length; i++) {
      selects[i].addEventListener("change", function (event) {
        var next = normalizeLang(event.target.value) || "en";
        applyLang(next, { persist: true, updateUrl: true });
      });
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    TRANSLATIONS: TRANSLATIONS,
    normalizeLang: normalizeLang,
    getQueryLang: getQueryLang,
    detectLang: detectLang,
    applyLang: applyLang
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.AnchorLegalI18n = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
