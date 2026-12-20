/**
 * Design prop `alignSelf` (pbs-p4). Twin: includes/design/props/class-align-self.php.
 */
import { __ } from '@wordpress/i18n';

import { choiceProp } from '../kinds';

export default choiceProp( {
	key: 'alignSelf',
	group: 'layout',
	property: 'align-self',
	choices: [ 'auto', 'start', 'center', 'end', 'stretch', 'baseline' ],
	label: __( 'Align self', 'page-builder-sandwich-by-zinn-digital' ),
	control: 'buttons',
	options: () => ( {
		auto: __( 'Auto', 'page-builder-sandwich-by-zinn-digital' ),
		start: __( 'Start', 'page-builder-sandwich-by-zinn-digital' ),
		center: __( 'Centre', 'page-builder-sandwich-by-zinn-digital' ),
		end: __( 'End', 'page-builder-sandwich-by-zinn-digital' ),
		stretch: __( 'Stretch', 'page-builder-sandwich-by-zinn-digital' ),
		baseline: __( 'Baseline', 'page-builder-sandwich-by-zinn-digital' ),
	} ),
} );
