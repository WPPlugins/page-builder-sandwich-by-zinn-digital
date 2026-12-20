<?php
/**
 * Starts Page Builder Sandwich: every class, the boot calls, the AI core, the admin kit and the
 * premium layer.
 *
 * Read by bootstrap.php through Cli_Start::start(): at once, or — in a WP-CLI command — on WP-CLI's
 * `after_wp_load`, with every already-fired action replayed (class-cli-start.php, stage PERF3).
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/core/load.php';
require_once __DIR__ . '/blocks/load.php';
require_once __DIR__ . '/design/icons/load.php';
require_once __DIR__ . '/migrate/load.php';
require_once __DIR__ . '/design/load.php';
require_once __DIR__ . '/assets/load.php';
require_once __DIR__ . '/design/globals/load.php';
require_once __DIR__ . '/workflow/load.php';
// Lane L12 P12: AI inside the builder (free part).
require_once __DIR__ . '/ai/load.php';
// Lane L12 P13: SEO plugins' analysis sees the rendered page (free part).
require_once __DIR__ . '/seo/load.php';
// Lane L12 P16: the developer platform (public PHP API for add-ons).
require_once __DIR__ . '/dev/load.php';
require_once __DIR__ . '/design/a11y/load.php';
// Lane L11 P11: the website-kit library, its importer and the translated section patterns.
require_once __DIR__ . '/cloud/load.php';

\ZinnDigital\PBS\Plugin::boot();

/*
 * The shared AI core (wp/packages/zinn-ai-core, rendered into ai-core/ by wp/bin/build-ai-core.php).
 * If another plugin on the site carries its own copy, the copies agree on one settings screen and
 * one set of keys by themselves; see ai-core/class-core.php.
 */
require_once __DIR__ . '/ai-core/load.php';
\ZinnDigital\PBS\AiCore\Core::boot(
	array(
		'slug'     => 'page-builder-sandwich',
		'name'     => 'Page Builder Sandwich',
		// Every AI request this plugin sends passes through `pbsw_ai_messages` ($messages, $context:
		// task, purpose, provider, model, user); the premium brand kit adds the brand (pbs-d10).
		'messages' => static fn( array $messages, array $context ): array => (array) apply_filters( 'pbsw_ai_messages', $messages, $context ),
	)
);

/*
 * The shared admin kit (wp/packages/zinn-admin-kit, rendered into admin-kit/ by
 * wp/bin/build-admin-kit.php): the shell around the settings screen — overview, plans, add-ons,
 * help and support, the setup wizard. Our own screens only; it adds nothing to other admin pages.
 */
require_once __DIR__ . '/admin-kit/load.php';
\ZinnDigital\PBS\AdminKit\Kit::boot(
	array(
		'slug'           => 'page-builder-sandwich',
		'name'           => 'Page Builder Sandwich',
		'version'        => PBSW_VERSION,
		// The WordPress.org build has no licensing SDK (review P0TDX382477HGN, 2026-12-03): no accessor.
		'pricing_url'    => 'https://pagebuildersandwich.com/pricing/',
		'menu_slug'      => \ZinnDigital\PBS\Admin::SLUG,
		'rest_namespace' => \ZinnDigital\PBS\Rest::NAMESPACE,
		'file'           => PBSW_FILE,
		// WordPress.org guideline 5: this package offers no in-plugin trial. The Pro package does.
		'no_free_trial'  => '1',
	)
);

