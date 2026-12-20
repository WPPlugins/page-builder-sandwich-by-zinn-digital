/**
 * Design prop `fontWeight` (pbs-p4). Twin: includes/design/props/class-font-weight.php.
 */
import { __ } from '@wordpress/i18n';

export default {
	key: 'fontWeight',
	group: 'typography',
	target: '',
	blocks: [],
	label: __( 'Weight', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'select',
	options: () => ( {
		100: __( 'Thin (100)', 'page-builder-sandwich-by-zinn-digital' ),
		200: __( 'Extra light (200)', 'page-builder-sandwich-by-zinn-digital' ),
		300: __( 'Light (300)', 'page-builder-sandwich-by-zinn-digital' ),
		400: __( 'Regular (400)', 'page-builder-sandwich-by-zinn-digital' ),
		500: __( 'Medium (500)', 'page-builder-sandwich-by-zinn-digital' ),
		600: __( 'Semi bold (600)', 'page-builder-sandwich-by-zinn-digital' ),
		700: __( 'Bold (700)', 'page-builder-sandwich-by-zinn-digital' ),
		800: __( 'Extra bold (800)', 'page-builder-sandwich-by-zinn-digital' ),
		900: __( 'Black (900)', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
	sanitize( value ) {
		if ( Number.isInteger( value ) ) {
			value = String( value );
		}
		if ( typeof value !== 'string' ) {
			return null;
		}
		value = value.trim().toLowerCase();
		return /^(?:[1-9]00|normal|bold)$/.test( value ) ? value : null;
	},
	toCss: ( value ) => ( { 'font-weight': String( value ) } ),
};
