/**
 * Design prop `cursor` (pbs-p4). Twin: includes/design/props/class-cursor.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'cursor',
	group: 'advanced',
	property: 'cursor',
	choices: [
		'auto',
		'default',
		'pointer',
		'text',
		'move',
		'grab',
		'not-allowed',
		'help',
		'crosshair',
		'zoom-in',
	],
	label: __( 'Cursor', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'select',
	options: () => ( {
		auto: __( 'Automatic', 'page-builder-sandwich-by-zinn-digital' ),
		default: __( 'Arrow', 'page-builder-sandwich-by-zinn-digital' ),
		pointer: __( 'Pointer', 'page-builder-sandwich-by-zinn-digital' ),
		text: __( 'Text', 'page-builder-sandwich-by-zinn-digital' ),
		move: __( 'Move', 'page-builder-sandwich-by-zinn-digital' ),
		grab: __( 'Grab', 'page-builder-sandwich-by-zinn-digital' ),
		'not-allowed': __( 'Not allowed', 'page-builder-sandwich-by-zinn-digital' ),
		help: __( 'Help', 'page-builder-sandwich-by-zinn-digital' ),
		crosshair: __( 'Crosshair', 'page-builder-sandwich-by-zinn-digital' ),
		'zoom-in': __( 'Zoom in', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
