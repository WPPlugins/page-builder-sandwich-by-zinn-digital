/**
 * Design prop `position` (pbs-p4). Twin: includes/design/props/class-position.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'position',
	group: 'position',
	property: 'position',
	choices: [ 'static', 'relative', 'absolute', 'fixed', 'sticky' ],
	label: __( 'Position', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'select',
	options: () => ( {
		static: __( 'Default', 'page-builder-sandwich-by-zinn-digital' ),
		relative: __( 'Relative', 'page-builder-sandwich-by-zinn-digital' ),
		absolute: __( 'Absolute', 'page-builder-sandwich-by-zinn-digital' ),
		fixed: __( 'Fixed', 'page-builder-sandwich-by-zinn-digital' ),
		sticky: __( 'Sticky', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
