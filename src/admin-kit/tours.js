/* Generated from wp/packages/zinn-admin-kit/src/js/tours.js by wp/bin/build-admin-kit.php. Edit the package, never this copy. */
import { __ } from '@wordpress/i18n';

/**
 * The guided tour for each of the kit's own screens (feature adm-3). A host route brings its own
 * `tour` array; a route with no tour hides the "Take the tour" item.
 *
 * @return {Object<string, Array<Object>>} Route id -> steps.
 */
export default function kitTours() {
	const nav = {
		target: '[data-zak-tour="nav"]',
		title: __( 'Everything in one place', 'page-builder-sandwich-by-zinn-digital' ),
		content: __(
			'These tabs lead to every screen of the plugin: setup, settings, your licence, help and more.',
			'page-builder-sandwich-by-zinn-digital'
		),
	};
	const help = {
		target: '[data-zak-tour="help"]',
		title: __( 'Help on every screen', 'page-builder-sandwich-by-zinn-digital' ),
		content: __(
			'Open this menu for the guide to the screen you are on, this tour, or to ask us for help.',
			'page-builder-sandwich-by-zinn-digital'
		),
	};
	const theme = {
		target: '[data-zak-tour="theme"]',
		title: __( 'Light or dark', 'page-builder-sandwich-by-zinn-digital' ),
		content: __(
			'Choose light, dark, or the same as your computer. Your choice is remembered for you only.',
			'page-builder-sandwich-by-zinn-digital'
		),
	};

	// A property, not a `let`: the dotorg build strips the region that sets `pro` (no-useless-assignment).
	const offers = { free: __( 'Plans and upgrades', 'page-builder-sandwich-by-zinn-digital' ), pro: '' };
	const offersTitle = offers.pro || offers.free;
	return {
		overview: [
			{
				title: __( 'Welcome', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'This short tour shows where things are. You can leave it at any time with Escape.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
			nav,
			{
				target: '[data-zak-tour="status"]',
				title: __( 'Your site at a glance', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Setup progress and your plan are shown here, with the next thing worth doing.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
			help,
			theme,
		],
		plans: [
			{
				target: '[data-zak-tour="licence"]',
				title: __( 'Your licence', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Your plan, how many sites it covers, and whether this copy of the site counts toward that limit.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
			{
				target: '[data-zak-tour="offers"]',
				title: offersTitle,
				content: __(
					'Compare plans, upgrade or renew, all from here.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
			{
				target: '[data-zak-tour="compare"]',
				title: __( 'Compare the plans', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Every feature and the plan that includes it. Search for a feature or show one area at a time.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
		],
		addons: [
			{
				target: '[data-zak-tour="addons"]',
				title: __( 'More from Zinn Digital®', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Plugins that work with this one, and services from the same team. Cards you hid on other screens can be shown again here.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
		],
		help: [
			{
				target: '[data-zak-tour="connection"]',
				title: __( 'Connect for faster help', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Connecting is optional. It lets you send requests without typing your e-mail each time, and you can disconnect whenever you like.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
			{
				target: '[data-zak-tour="ticket"]',
				title: __( 'Ask for help or report a bug', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Describe what happened. You choose whether to attach site information, and you can see exactly what it contains first.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
		],
		feedback: [
			{
				target: '[data-zak-tour="ticket"]',
				title: __( 'Tell us what to build', 'page-builder-sandwich-by-zinn-digital' ),
				content: __(
					'Send an idea, a feature request or any feedback. It goes straight to the team.',
					'page-builder-sandwich-by-zinn-digital'
				),
			},
		],
	};
}
