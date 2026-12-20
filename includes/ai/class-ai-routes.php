<?php
/**
 * AI inside the builder (P12, free): REST routes and the editor bundle.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS\Ai;

use ZinnDigital\PBS\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Every free AI feature is one function (Writer, Seo_Writer) reached with the same permission
 * check from the editor (REST) and any REST client.
 */
final class Ai_Routes {

	/** Editor script handle. */
	public const HANDLE = 'pbsw-ai';

	/**
	 * Hook in.
	 *
	 * @return void
	 */
	public static function register(): void {
		add_action( 'rest_api_init', array( self::class, 'routes' ) );
		add_action( 'enqueue_block_editor_assets', array( self::class, 'enqueue' ) );
	}

	/**
	 * May the current user edit this post (or posts at all, when none is named)?
	 *
	 * @param int $post_id Post, 0 for none.
	 * @return bool
	 */
	public static function can_edit( int $post_id ): bool {
		return $post_id > 0 ? current_user_can( 'edit_post', $post_id ) : current_user_can( 'edit_posts' );
	}

	/**
	 * A callable's answer as a REST response.
	 *
	 * @param array<string, mixed>|\WP_Error $out Answer.
	 * @return \WP_REST_Response|\WP_Error
	 */
	private static function respond( $out ) {
		return is_wp_error( $out ) ? $out : new \WP_REST_Response( $out );
	}

	/**
	 * REST routes.
	 *
	 * @return void
	 */
	public static function routes(): void {
		$post_arg = array(
			'type'    => 'integer',
			'minimum' => 0,
			'default' => 0,
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/status',
			array(
				'methods'             => \WP_REST_Server::READABLE,
				'callback'            => static fn() => new \WP_REST_Response( self::status() ),
				'permission_callback' => static fn(): bool => current_user_can( 'edit_posts' ),
			)
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/text',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Writer::text( $request->get_params() ) ),
				'permission_callback' => static fn( \WP_REST_Request $request ): bool => (int) $request['post_id'] > 0 ? current_user_can( 'edit_post', (int) $request['post_id'] ) : current_user_can( 'edit_posts' ),
				'args'                => array(
					'post_id'     => $post_arg,
					'text'        => array(
						'type'    => 'string',
						'default' => '',
					),
					'action'      => array(
						'type'     => 'string',
						'enum'     => Writer::ACTIONS,
						'required' => true,
					),
					'tone'        => array(
						'type' => 'string',
						'enum' => Writer::TONES,
					),
					'instruction' => array(
						'type'    => 'string',
						'default' => '',
					),
					'context'     => array(
						'type'    => 'string',
						'default' => '',
					),
				),
			)
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/section',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Writer::section( $request->get_params() ) ),
				'permission_callback' => static fn( \WP_REST_Request $request ): bool => (int) $request['post_id'] > 0 ? current_user_can( 'edit_post', (int) $request['post_id'] ) : current_user_can( 'edit_posts' ),
				'args'                => array(
					'description' => array(
						'type'     => 'string',
						'required' => true,
					),
					'section'     => array(
						'type'    => 'string',
						'default' => '',
					),
					'post_id'     => $post_arg,
					'position'    => array(
						'type'    => 'string',
						'enum'    => array( 'start', 'end' ),
						'default' => 'end',
					),
				),
			)
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/seo-meta',
			array(
				array(
					'methods'             => \WP_REST_Server::READABLE,
					'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Seo_Writer::suggest( (int) $request['post_id'], (string) $request['keyword'] ) ),
					'permission_callback' => static fn( \WP_REST_Request $request ): bool => current_user_can( 'edit_post', (int) $request['post_id'] ),
					'args'                => array(
						'post_id' => array(
							'type'     => 'integer',
							'required' => true,
						),
						'keyword' => array(
							'type'    => 'string',
							'default' => '',
						),
					),
				),
				array(
					'methods'             => \WP_REST_Server::EDITABLE,
					'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Seo_Writer::apply( (int) $request['post_id'], (string) $request['title'], (string) $request['description'] ) ),
					'permission_callback' => static fn( \WP_REST_Request $request ): bool => current_user_can( 'edit_post', (int) $request['post_id'] ),
					'args'                => array(
						'post_id'     => array(
							'type'     => 'integer',
							'required' => true,
						),
						'title'       => array(
							'type'     => 'string',
							'required' => true,
						),
						'description' => array(
							'type'     => 'string',
							'required' => true,
						),
					),
				),
			)
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/alt-text',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Seo_Writer::alt_text( $request->get_params() ) ),
				'permission_callback' => static fn( \WP_REST_Request $request ): bool => current_user_can( 'upload_files' ) && ( (int) $request['attachment_id'] > 0 ? current_user_can( 'edit_post', (int) $request['attachment_id'] ) : current_user_can( 'edit_post', (int) $request['post_id'] ) ),
				'args'                => array(
					'attachment_id' => $post_arg,
					'post_id'       => $post_arg,
					'only_missing'  => array(
						'type'    => 'boolean',
						'default' => true,
					),
					'language'      => array(
						'type'    => 'string',
						'default' => '',
					),
				),
			)
		);
		register_rest_route(
			Rest::NAMESPACE,
			'/ai/undo',
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => static fn( \WP_REST_Request $request ) => self::respond( Ai::undo( (int) $request['post_id'], (int) $request['revision'] ) ),
				'permission_callback' => static fn( \WP_REST_Request $request ): bool => current_user_can( 'edit_post', (int) $request['post_id'] ),
				'args'                => array(
					'post_id'  => array(
						'type'     => 'integer',
						'required' => true,
					),
					'revision' => array(
						'type'     => 'integer',
						'required' => true,
					),
				),
			)
		);
	}

	/**
	 * What the editor needs to know before it offers AI.
	 *
	 * @return array<string, mixed>
	 */
	public static function status(): array {
		// The Pro features add themselves (their names) when the premium code is loaded.
		/**
		 * Filters the Pro AI features the editor offers (the premium layer adds its names:
		 * agent, site, block, design, image, css, a11y).
		 *
		 * @param array<int, string> $features Feature names.
		 */
		$pro = array_values( array_map( 'strval', (array) apply_filters( 'pbsw_ai_pro_features', array() ) ) );

		return array(
			'available'    => Ai::available(),
			'ready'        => Ai::ready(),
			'settings_url' => Ai::settings_url(),
			'seo_plugins'  => Seo_Writer::plugins(),
			'actions'      => Writer::ACTIONS,
			'tones'        => Writer::TONES,
			'pro_features' => $pro,
		);
	}


	/**
	 * The editor bundle: the AI menu on text blocks and the AI sidebar (block editor and Studio).
	 *
	 * @return void
	 */
	public static function enqueue(): void {
		if ( ! current_user_can( 'edit_posts' ) ) {
			return;
		}
		$asset_file = PBSW_DIR . 'build/ai.asset.php';
		if ( ! is_readable( $asset_file ) ) {
			return;
		}
		$asset = require $asset_file;
		wp_enqueue_script(
			self::HANDLE,
			PBSW_URL . 'build/ai.js',
			(array) ( $asset['dependencies'] ?? array() ),
			(string) ( $asset['version'] ?? PBSW_VERSION ),
			true
		);
		wp_set_script_translations( self::HANDLE, 'page-builder-sandwich-by-zinn-digital', PBSW_DIR . 'languages' );
		wp_add_inline_script( self::HANDLE, 'window.pbswAi = ' . wp_json_encode( self::status() ) . ';', 'before' );
		/**
		 * Fires after the AI editor bundle is enqueued, so an add-on (and the Pro layer) can enqueue
		 * its own AI panels after it.
		 *
		 * @param string $handle The AI bundle's script handle.
		 */
		do_action( 'pbsw_ai_enqueue', self::HANDLE );
	}
}
