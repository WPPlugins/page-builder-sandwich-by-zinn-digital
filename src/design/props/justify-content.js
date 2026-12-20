/**
 * Design prop `justifyContent` (pbs-p4). Twin: includes/design/props/class-justify-content.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'justifyContent',
	group: 'layout',
	target: 'layout',
	property: 'justify-content',
	choices: [
		'start',
		'center',
		'end',
		'space-between',
		'space-around',
		'space-evenly',
		'stretch',
	],
	label: __( 'Justify content', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'buttons',
	options: () => ( {
		start: __( 'Start', 'page-builder-sandwich-by-zinn-digital' ),
		center: __( 'Centre', 'page-builder-sandwich-by-zinn-digital' ),
		end: __( 'End', 'page-builder-sandwich-by-zinn-digital' ),
		'space-between': __( 'Space between', 'page-builder-sandwich-by-zinn-digital' ),
		'space-around': __( 'Space around', 'page-builder-sandwich-by-zinn-digital' ),
		'space-evenly': __( 'Space evenly', 'page-builder-sandwich-by-zinn-digital' ),
		stretch: __( 'Stretch', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
