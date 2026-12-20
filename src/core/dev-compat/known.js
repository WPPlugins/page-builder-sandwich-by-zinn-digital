/**
 * Friendly settings for well-known shortcodes that no add-on declared (pbs-b3): WordPress's own
 * media shortcodes and the four form plugins. A definition has the legacy `pbswAddInspector`
 * shape, so it is drawn by the same OptionControl as an add-on's; any attribute it does not name
 * stays editable in the generic "Other attributes" list, so nothing a user typed is ever hidden.
 */
import { __ } from '@wordpress/i18n';

/**
 * The form choices for a form plugin's shortcode, from the Form block's provider list.
 *
 * @param {Array}  providers `pbsw/v1/forms`.
 * @param {string} provider  Provider key.
 * @return {Array<{value: string, label: string}>} Choices.
 */
function formChoices( providers, provider ) {
	const row = ( providers || [] ).find( ( p ) => p.provider === provider );
	return [
		{ value: '', label: __( 'Choose a form…', 'page-builder-sandwich-by-zinn-digital' ) },
		...( row?.forms || [] ).map( ( f ) => ( {
			value: f.id,
			label: f.title,
		} ) ),
	];
}

const yesNo = ( id, name ) => ( {
	type: 'checkbox',
	id,
	name,
	checked: 'true',
	unchecked: 'false',
} );

/**
 * The definition for a tag, or null.
 *
 * @param {string} tag     Shortcode tag.
 * @param {Object} context `{ providers }` (the form lists).
 * @return {Object|null} Legacy-shaped definition `{ label, desc, options }`.
 */
export function knownDefinition( tag, context = {} ) {
	const { providers } = context;
	switch ( tag ) {
		case 'gallery':
			return {
				label: __( 'Gallery', 'page-builder-sandwich-by-zinn-digital' ),
				options: [
					{
						type: 'image',
						id: 'ids',
						name: __( 'Images', 'page-builder-sandwich-by-zinn-digital' ),
						multiple: true,
					},
					{
						type: 'number',
						id: 'columns',
						name: __( 'Columns', 'page-builder-sandwich-by-zinn-digital' ),
						min: 1,
						max: 9,
						default: '3',
					},
					{
						type: 'select',
						id: 'size',
						name: __( 'Image size', 'page-builder-sandwich-by-zinn-digital' ),
						options: {
							thumbnail: __(
								'Thumbnail',
								'page-builder-sandwich-by-zinn-digital'
							),
							medium: __( 'Medium', 'page-builder-sandwich-by-zinn-digital' ),
							large: __( 'Large', 'page-builder-sandwich-by-zinn-digital' ),
							full: __( 'Full size', 'page-builder-sandwich-by-zinn-digital' ),
						},
					},
					{
						type: 'select',
						id: 'link',
						name: __( 'Link to', 'page-builder-sandwich-by-zinn-digital' ),
						options: {
							'': __(
								'Attachment page',
								'page-builder-sandwich-by-zinn-digital'
							),
							file: __( 'Media file', 'page-builder-sandwich-by-zinn-digital' ),
							none: __( 'None', 'page-builder-sandwich-by-zinn-digital' ),
						},
					},
				],
			};
		case 'audio':
		case 'video':
			return {
				label:
					'audio' === tag
						? __( 'Audio', 'page-builder-sandwich-by-zinn-digital' )
						: __( 'Video', 'page-builder-sandwich-by-zinn-digital' ),
				options: [
					{
						type: 'link',
						id: 'src',
						name: __( 'File address', 'page-builder-sandwich-by-zinn-digital' ),
					},
					yesNo( 'loop', __( 'Loop', 'page-builder-sandwich-by-zinn-digital' ) ),
					yesNo(
						'autoplay',
						__( 'Play automatically', 'page-builder-sandwich-by-zinn-digital' )
					),
					...( 'video' === tag
						? [
								{
									type: 'image',
									id: 'poster',
									name: __(
										'Poster image',
										'page-builder-sandwich-by-zinn-digital'
									),
								},
							]
						: [] ),
				],
			};
		case 'playlist':
			return {
				label: __( 'Playlist', 'page-builder-sandwich-by-zinn-digital' ),
				options: [
					{
						type: 'select',
						id: 'type',
						name: __( 'Type', 'page-builder-sandwich-by-zinn-digital' ),
						options: {
							audio: __( 'Audio', 'page-builder-sandwich-by-zinn-digital' ),
							video: __( 'Video', 'page-builder-sandwich-by-zinn-digital' ),
						},
					},
					{
						type: 'text',
						id: 'ids',
						name: __(
							'Media IDs, separated by commas',
							'page-builder-sandwich-by-zinn-digital'
						),
					},
					yesNo(
						'tracklist',
						__( 'Show the track list', 'page-builder-sandwich-by-zinn-digital' )
					),
				],
			};
		case 'embed':
			return {
				label: __( 'Embed', 'page-builder-sandwich-by-zinn-digital' ),
				options: [
					{
						type: 'link',
						id: 'content',
						name: __( 'Address to embed', 'page-builder-sandwich-by-zinn-digital' ),
					},
					{
						type: 'number',
						id: 'width',
						name: __( 'Maximum width', 'page-builder-sandwich-by-zinn-digital' ),
						min: 0,
					},
				],
			};
		case 'caption':
			return {
				label: __( 'Caption', 'page-builder-sandwich-by-zinn-digital' ),
				options: [
					{
						type: 'textarea',
						id: 'content',
						name: __(
							'Image and caption HTML',
							'page-builder-sandwich-by-zinn-digital'
						),
					},
					{
						type: 'select',
						id: 'align',
						name: __( 'Alignment', 'page-builder-sandwich-by-zinn-digital' ),
						options: {
							alignnone: __( 'None', 'page-builder-sandwich-by-zinn-digital' ),
							alignleft: __( 'Start', 'page-builder-sandwich-by-zinn-digital' ),
							aligncenter: __(
								'Centre',
								'page-builder-sandwich-by-zinn-digital'
							),
							alignright: __( 'End', 'page-builder-sandwich-by-zinn-digital' ),
						},
					},
					{
						type: 'number',
						id: 'width',
						name: __( 'Width', 'page-builder-sandwich-by-zinn-digital' ),
						min: 0,
					},
				],
			};
		case 'contact-form-7':
			return {
				label: 'Contact Form 7',
				desc: __(
					'Tip: the Form block shows this form styled to match your site.',
					'page-builder-sandwich-by-zinn-digital'
				),
				options: [
					{
						type: 'select',
						id: 'id',
						name: __( 'Form', 'page-builder-sandwich-by-zinn-digital' ),
						options: formChoices( providers, 'cf7' ),
					},
				],
			};
		case 'wpforms':
			return {
				label: 'WPForms',
				desc: __(
					'Tip: the Form block shows this form styled to match your site.',
					'page-builder-sandwich-by-zinn-digital'
				),
				options: [
					{
						type: 'select',
						id: 'id',
						name: __( 'Form', 'page-builder-sandwich-by-zinn-digital' ),
						options: formChoices( providers, 'wpforms' ),
					},
					yesNo(
						'title',
						__( 'Show the form title', 'page-builder-sandwich-by-zinn-digital' )
					),
					yesNo(
						'description',
						__(
							'Show the form description',
							'page-builder-sandwich-by-zinn-digital'
						)
					),
				],
			};
		case 'gravityform':
			return {
				label: 'Gravity Forms',
				desc: __(
					'Tip: the Form block shows this form styled to match your site.',
					'page-builder-sandwich-by-zinn-digital'
				),
				options: [
					{
						type: 'select',
						id: 'id',
						name: __( 'Form', 'page-builder-sandwich-by-zinn-digital' ),
						options: formChoices( providers, 'gravityforms' ),
					},
					yesNo(
						'title',
						__( 'Show the form title', 'page-builder-sandwich-by-zinn-digital' )
					),
					yesNo(
						'description',
						__(
							'Show the form description',
							'page-builder-sandwich-by-zinn-digital'
						)
					),
					yesNo(
						'ajax',
						__(
							'Submit without reloading the page',
							'page-builder-sandwich-by-zinn-digital'
						)
					),
				],
			};
		case 'fluentform':
			return {
				label: 'Fluent Forms',
				desc: __(
					'Tip: the Form block shows this form styled to match your site.',
					'page-builder-sandwich-by-zinn-digital'
				),
				options: [
					{
						type: 'select',
						id: 'id',
						name: __( 'Form', 'page-builder-sandwich-by-zinn-digital' ),
						options: formChoices( providers, 'fluentforms' ),
					},
				],
			};
		default:
			return null;
	}
}
