<?php

/**
 * Plugin Name:       Page Builder Sandwich by Zinn Digital®
 * Plugin URI:        https://zinndigital.com/wordpress-plugins/page-builder-sandwich
 * Description:       Build pages from 47 blocks, section by section, in the block editor or Sandwich Studio, with clean front-end HTML and no builder wrappers.
 * Version:           6.37.70
 * Requires at least: 6.8
 * Requires PHP:      8.2
 * Author:            Neil Lock — CEO, Zinn Digital® Ltd
 * Author URI:        https://zinndigital.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       page-builder-sandwich-by-zinn-digital
 * Domain Path:       /languages
 *
 * @package ZinnDigital\PBS
 *
 * ⛔⛔ THIS FILE IS NAMED `class-plugin.php` ON PURPOSE AND MUST NEVER BE RENAMED. Every site running
 * the legacy plugin has `page-builder-sandwich/class-plugin.php` recorded as the active basename; WordPress
 * deactivates a plugin whose basename disappears during an update (plugins.json
 * `legacy_main_file`, CONTRACT §1 / G10).
 */
defined( 'ABSPATH' ) || exit;
if ( defined( 'PBSW_FILE' ) ) {
    return;
}
define( 'PBSW_VERSION', '6.37.70' );
define( 'PBSW_FILE', __FILE__ );
define( 'PBSW_DIR', plugin_dir_path( __FILE__ ) );
define( 'PBSW_URL', plugin_dir_url( __FILE__ ) );
require_once __DIR__ . '/includes/bootstrap.php';