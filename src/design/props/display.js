/**
 * Design prop `display` (pbs-p4). Twin: includes/design/props/class-display.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'display',
	group: 'layout',
	target: 'layout',
	property: 'display',
	choices: [
		'block',
		'flex',
		'grid',
		'inline',
		'inline-block',
		'inline-flex',
		'inline-grid',
		'contents',
		'none',
	],
	label: __( 'Display', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'select',
	options: () => ( {
		block: __( 'Block', 'page-builder-sandwich-by-zinn-digital' ),
		flex: __( 'Flexbox', 'page-builder-sandwich-by-zinn-digital' ),
		grid: __( 'Grid', 'page-builder-sandwich-by-zinn-digital' ),
		inline: __( 'Inline', 'page-builder-sandwich-by-zinn-digital' ),
		'inline-block': __( 'Inline block', 'page-builder-sandwich-by-zinn-digital' ),
		'inline-flex': __( 'Inline flexbox', 'page-builder-sandwich-by-zinn-digital' ),
		'inline-grid': __( 'Inline grid', 'page-builder-sandwich-by-zinn-digital' ),
		contents: __( 'Contents only', 'page-builder-sandwich-by-zinn-digital' ),
		none: __( 'Hidden', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
