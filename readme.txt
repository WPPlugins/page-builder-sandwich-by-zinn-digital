=== Page Builder Sandwich by Zinn Digital® ===
Contributors: zinndigital
Plugin URI: https://zinndigital.com/wordpress-plugins/page-builder-sandwich
Author: Neil Lock — CEO, Zinn Digital® Ltd
Author URI: https://zinndigital.com
Tags: page builder, website builder, blocks, landing page, ai
Requires at least: 6.8
Tested up to: 7.2
Requires PHP: 8.2
Stable tag: 6.37.70
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Visual page builder for the block editor, with 44 free blocks, website kits, AI writing on your own key and clean, fast HTML.

== Description ==

Page Builder Sandwich is a visual page builder for the WordPress block editor: 44 blocks and ready-made website kits, clean HTML with no builder wrappers, and Sandwich Studio, its full-screen editor. Each page loads only the styles it uses.

= Free features =

* **44 free blocks:** layout, content, marketing (including a Form block for Contact Form 7, WPForms or Fluent Forms), media (map, booking calendar, QR code) and site blocks, including a navigation menu.
* **Sandwich Studio:** a full-screen editor with a command palette and an accessibility checker.
* **Website kits and section patterns** to start a page or a whole site.
* **Site design:** global styles synced with `theme.json`.
* **Footprint-free front end:** short class names with the fixed `pbsw` prefix and no generator tags.
* **AI writing with your own key:** text, sections, SEO titles and descriptions and image alt text, with OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, OpenRouter or a model you run yourself.
* **SEO plugins see the real page:** Yoast SEO, Rank Math, SEOPress and All in One SEO.
* **Import and export** of templates, patterns, site design and settings (also `wp pbsw export` / `wp pbsw import`).
* **Older pages** convert to blocks in the background, with undo per page.

Every free feature works without an account or a licence.

= Page Builder Sandwich Pro =

Pro is a separate plugin, sold at https://pagebuildersandwich.com/pricing/. It adds:

* **AI-ready: connect Claude, ChatGPT, Cursor and other AI apps (Pro)**, so your AI app can build and edit pages, sections and blocks on your site.
* **An AI assistant** that edits with real blocks (one-click undo), builds a website from a description or a design from a screenshot or link, plus images, a CSS helper and accessibility fixes.
* **Pro blocks and navigation:** mega menus, menu icons and badges, and a sticky, shrinking or hiding header.
* **Cloud library, roles and client mode,** a maintenance page, and site-wide find and replace with undo.
* **Performance and SEO:** a performance score with one-click image fixes, schema markup and site clean-up.
* **Agency:** white label, client review and templates shared across a multisite network.

== External services ==

= Zinn Digital® kit and cloud library =

Off by default: nothing is contacted until an administrator presses "Switch on the kit library" under Templates & kits (it can be switched off). Once on, opening the screen or importing a kit requests `https://api.zinndigital.com/v1/pbs-library/kits/` with the site's language and the plugin name; the site address, version and content are not sent. Terms: https://zinndigital.com/legal/terms · Privacy policy: https://zinndigital.com/legal/privacy

The plugin contacts no licensing or usage-tracking service. Its upgrade links only open the Pro pricing page, https://pagebuildersandwich.com/pricing/, in your browser when you click one.

Google Fonts are hosted on your own site. Only when an administrator adds a font (in wp-admin or with `wp pbsw fonts download`) does the plugin download its stylesheet from `https://fonts.googleapis.com` and its files from `https://fonts.gstatic.com`, sending nothing about your site or visitors. Visitors load the fonts from your site; Google is never contacted when a page is viewed.

* Service: https://fonts.google.com
* Terms: https://developers.google.com/terms
* Privacy policy: https://policies.google.com/privacy

Background videos from YouTube or Vimeo (sections from Page Builder Sandwich 5.x) show a poster stored on your site and a "Play background video" button; nothing loads from YouTube or Vimeo until a visitor presses it. Then their browser loads `https://www.youtube-nocookie.com` or `https://player.vimeo.com` ("do not track" on), which receives what any embed does (IP address, browser details, video ID).

* YouTube terms: https://www.youtube.com/t/terms
* YouTube (Google) privacy policy: https://policies.google.com/privacy
* Vimeo terms: https://vimeo.com/terms
* Vimeo privacy policy: https://vimeo.com/privacy

Map block. The map comes from OpenStreetMap (no key or account). The page shows only a notice, a "Show the map" button and a link; when a visitor presses the button, their browser loads `https://www.openstreetmap.org/export/embed.html` with the author's coordinates, sending what any embedded map does (IP address, browser details).

* Service: https://www.openstreetmap.org
* Terms: https://osmfoundation.org/wiki/Terms_of_Use
* Privacy policy: https://osmfoundation.org/wiki/Privacy_Policy

Maps saved with Page Builder Sandwich 5.x (new maps use OpenStreetMap) use Google's keyless map embed. The page shows a notice and a "Show map" button; only when a visitor presses it does their browser load `https://maps.google.com/maps` with the map's saved location, zoom and the page language, sending what any embedded map does (IP address, browser details and the address of the page). Pages without such a map never contact Google.

* Service: https://www.google.com/maps
* Terms: https://policies.google.com/terms
* Google Maps terms: https://www.google.com/intl/en/help/terms_maps/
* Privacy policy: https://policies.google.com/privacy

Booking calendar block (Calendly or Cal.com). The page shows a notice, a button and a link; only when a visitor presses the button does their browser load the author's booking page from `https://calendly.com` or `https://cal.com`, and they book directly with that service.

* Calendly terms: https://calendly.com/legal/customer-terms-conditions
* Calendly privacy policy: https://calendly.com/legal/privacy-notice
* Cal.com terms: https://cal.com/terms
* Cal.com privacy policy: https://cal.com/privacy

WhatsApp chat button and contact buttons. These are plain links to `https://wa.me/` with the number the author entered (and an optional message). Nothing is loaded from WhatsApp until a visitor presses one; WhatsApp then opens in the visitor's app or browser.

* WhatsApp terms: https://www.whatsapp.com/legal/terms-of-service
* WhatsApp privacy policy: https://www.whatsapp.com/legal/privacy-policy

Code and QR code blocks use no external service: highlight.js 11.12.0 (BSD-3-Clause) and qrcode-generator 2.0.4 (MIT) are bundled and served from your own site.

Importing an export file made by this plugin on another site. An image the file links to on another site is copied into your media library by WordPress's own `media_sideload_image()`: your site downloads that one image from the address in the file, which is usually the site the export came from. Nothing else is sent, and an import that links no outside images makes no request.

AI features use the provider you choose, with your own API key. Nothing is sent until you add a key under Settings → AI providers and use an AI feature; then the text the feature needs (for example, the content being written or translated) and your key go to that one provider only. Keys are stored encrypted in your database and are never sent to Zinn Digital®. The "Save and test" button sends one short test request to the provider.

* OpenAI: https://api.openai.com/v1 (terms: https://openai.com/policies/services-agreement/, privacy policy: https://openai.com/policies/privacy-policy/)
* Anthropic (Claude): https://api.anthropic.com/v1 (terms: https://www.anthropic.com/legal/commercial-terms, privacy policy: https://www.anthropic.com/legal/privacy)
* Google Gemini: https://generativelanguage.googleapis.com/v1beta (terms: https://ai.google.dev/gemini-api/terms, privacy policy: https://policies.google.com/privacy)
* Mistral AI: https://api.mistral.ai/v1 (terms: https://legal.mistral.ai/terms/commercial-terms-of-service/, privacy policy: https://legal.mistral.ai/terms/privacy-policy/)
* DeepSeek: https://api.deepseek.com (terms: https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html, privacy policy: https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)
* OpenRouter: https://openrouter.ai/api/v1 (terms: https://openrouter.ai/terms, privacy policy: https://openrouter.ai/privacy)
* A service you run yourself (any OpenAI-compatible address you enter): only that address is contacted.

Images and pages sent to AI (only when you use these features). Writing alt text sends that image (resized) to your AI provider.

Recommended models list (off until ticked). The daily check under Settings → AI providers requests the signed list from https://api.zinndigital.com/v1/ai-model-catalogue, sending no key, site address or content. Connecting to Zinn® credits does not turn it on.

* Service: https://zinndigital.com
* Terms: https://zinndigital.com/legal/terms
* Privacy policy: https://zinndigital.com/legal/privacy

= Help and support from Zinn Digital® (off until you use it) =

The plugin's Get help screen can send a support request to Zinn Digital®, the plugin's developer. Nothing is sent until you connect the site or send a request yourself.

* Connecting the site (Get help → Connect) calls `https://api.zinndigital.com/v1/plugin-support/connections` with the email address and name you type, the plugin's name and version, this site's address and title, the WordPress and PHP versions and your language. The answer is a connection token, stored encrypted in your database. The screen checks it with `/v1/plugin-support/connection`; Disconnect deletes it there and here.
* Sending a request calls `https://api.zinndigital.com/v1/plugin-support/tickets` with what you type (subject, message, your name), the plugin's name, your language, and your licence's plan and ids. Only if you tick "Include site details" does it add the site details the screen shows you before sending (site address, WordPress, PHP, theme and plugin versions, a few server settings and the last lines of the PHP error log).

== Installation ==

1. In wp-admin go to Plugins → Add New, search for "Page Builder Sandwich", then Install and Activate. Or upload the `page-builder-sandwich-by-zinn-digital` folder to the plugins folder.
2. Open **Page Builder Sandwich** in the admin menu to set up the builder.
3. Edit any page and add a section, or start from a website kit under Templates & kits.

== Frequently Asked Questions ==

= Is it free? =

Yes. Every feature listed under Free features works without an account or a licence. Page Builder Sandwich Pro is a separate paid plugin for the extra features listed above.

= Does the free plugin use AI? =

Yes, inside the builder, with your own AI provider key: writing, a section from a sentence, SEO titles and descriptions, and alt text. Connecting an AI app such as Claude, ChatGPT or Cursor to your site is part of Pro.

= Which class prefix does the front end use? =

The front-end class names start with `pbsw`, the plugin's own prefix. It is fixed and cannot be changed.

= Where do the front-end styles come from? =

From a copy in your uploads folder, written when the plugin is activated or updated.

= Can I use an AI model on localhost or my own network? =

Private and local addresses are refused by default; to allow one, add `define( 'PBSW_ALLOW_PRIVATE_AI_URL', true );` to `wp-config.php`. Only someone who can edit `wp-config.php` can turn this on, and requests to the AI address you set are then sent without the private-address check.

= Which icon sets are bundled? =

Font Awesome Free (CC BY 4.0), Lucide (ISC), Material Symbols (Apache 2.0) and Phosphor (MIT), as inline SVG; licences in `assets/icons/licenses/`.

= Where is the source code for the built scripts? =

The admin and editor scripts are built from the readable sources in `src/` with `@wordpress/scripts`; `package.json` and `package-lock.json` ship in the plugin folder. Run there:

`npm ci && npm run build`

The same source and build tools are public at https://github.com/Zinn-Digital/page-builder-sandwich

== Changelog ==

= 6.37.70 =
* Fix: on a phone a comparison table no longer scrolls up and down inside its own box, so swiping down the page never gets stuck on it. The table shows at full height and scrolls sideways only.

= 6.37.69 =
* Fix: an older plugin on the same site that shares these AI settings keeps its AI key. While such a copy is active, the shared key stays in the format it can read.

= 6.37.68 =
* Dependency security update (Renovate).

= 6.37.67 =
* Translations: one new editor string in every language.

= 6.37.66 =
* The the licensing service opt-in notice now re-renders in the site's language once its translations arrive, instead of staying in English.

= 6.37.65 =
* Heading colour for section, container, row, column and widget blocks (Design settings).

= 6.37.64 =
* AI agents: read-settings and change-settings now describe the plain RSS feed and search results setting.

= 6.37.63 =
* New: Settings > Feeds and search can show the plugin's blocks as plain content (text, links, images, tables) in RSS feeds and on search result pages.

= 6.37.62 =
* Dependency security update (Renovate).

= 6.37.61 =
* Pro: a form whose saved choices are not plain text no longer raises a PHP "Array to string conversion" warning when it renders or is sent.

The full history of every release is in changelog.txt, in the plugin's folder.
