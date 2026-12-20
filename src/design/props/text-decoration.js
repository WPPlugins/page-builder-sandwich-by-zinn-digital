/**
 * Design prop `textDecoration` (pbs-p4). Twin: includes/design/props/class-text-decoration.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'textDecoration',
	group: 'typography',
	property: 'text-decoration-line',
	choices: [ 'none', 'underline', 'overline', 'line-through' ],
	label: __( 'Decoration', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'buttons',
	options: () => ( {
		none: __( 'None', 'page-builder-sandwich-by-zinn-digital' ),
		underline: __( 'Underline', 'page-builder-sandwich-by-zinn-digital' ),
		overline: __( 'Overline', 'page-builder-sandwich-by-zinn-digital' ),
		'line-through': __( 'Strikethrough', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
