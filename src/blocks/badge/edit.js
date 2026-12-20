/**
 * pbsw/badge editor: the front end's own markup, the label edited in place.
 */
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';

import { cls } from '../shared/cls';

export const justifyOptions = () => [
	{ value: 'start', label: __( 'Start', 'page-builder-sandwich-by-zinn-digital' ) },
	{ value: 'center', label: __( 'Centre', 'page-builder-sandwich-by-zinn-digital' ) },
	{ value: 'end', label: __( 'End', 'page-builder-sandwich-by-zinn-digital' ) },
];

export default function Edit( { attributes, setAttributes } ) {
	const { content, variant, justify } = attributes;
	const blockProps = useBlockProps( {
		className: cls( 'badge', `badge--${ justify }` ),
	} );
	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Badge', 'page-builder-sandwich-by-zinn-digital' ) }>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Colour', 'page-builder-sandwich-by-zinn-digital' ) }
						value={ variant }
						options={ [
							{
								value: 'accent',
								label: __(
									'Theme accent',
									'page-builder-sandwich-by-zinn-digital'
								),
							},
							{
								value: 'neutral',
								label: __( 'Neutral', 'page-builder-sandwich-by-zinn-digital' ),
							},
							{
								value: 'info',
								label: __(
									'Information',
									'page-builder-sandwich-by-zinn-digital'
								),
							},
							{
								value: 'success',
								label: __( 'Success', 'page-builder-sandwich-by-zinn-digital' ),
							},
							{
								value: 'warning',
								label: __( 'Warning', 'page-builder-sandwich-by-zinn-digital' ),
							},
							{
								value: 'error',
								label: __( 'Error', 'page-builder-sandwich-by-zinn-digital' ),
							},
						] }
						onChange={ ( v ) => setAttributes( { variant: v } ) }
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Position', 'page-builder-sandwich-by-zinn-digital' ) }
						value={ justify }
						options={ justifyOptions() }
						onChange={ ( v ) => setAttributes( { justify: v } ) }
					/>
				</PanelBody>
			</InspectorControls>
			<p { ...blockProps }>
				<RichText
					tagName="span"
					className={ cls(
						'badge__label',
						`badge__label--${ variant }`
					) }
					value={ content }
					onChange={ ( v ) => setAttributes( { content: v } ) }
					placeholder={ __( 'Label', 'page-builder-sandwich-by-zinn-digital' ) }
					allowedFormats={ [] }
					withoutInteractiveFormatting
				/>
			</p>
		</>
	);
}
