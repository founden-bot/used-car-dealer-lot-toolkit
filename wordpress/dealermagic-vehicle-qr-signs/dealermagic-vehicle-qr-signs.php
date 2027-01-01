<?php
/**
 * Plugin Name: DealerMagic Vehicle QR Signs
 * Plugin URI: https://dealermagic.co/wordpress-vehicle-qr-signs
 * Description: Print windshield signs in batches or save a QR code for a single published vehicle. Scans open the original listing on your own site.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: DealerMagic
 * Author URI: https://dealermagic.co/
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
 * Text Domain: dealermagic-vehicle-qr-signs
 *
 * @package DealerMagicVehicleSigns
 */

namespace DealerMagic\VehicleSigns;

defined( 'ABSPATH' ) || exit;

const SLUG    = 'dealermagic-vehicle-qr-signs';
const VERSION = '1.0.0';
const LIMIT   = 25;

/** Public post types which this editor can manage in the dashboard. */
function listing_types() {
	$types = get_post_types( array( 'show_ui' => true ), 'objects' );
	return array_filter(
		$types,
		static function ( $type ) {
			return 'attachment' !== $type->name && is_post_type_viewable( $type )
				&& current_user_can( $type->cap->edit_posts );
		}
	);
}

/**
 * Read the inventory plugin's own fields without changing the car or guessing
 * from the title. Inventory Presser's general getter can rewrite duplicate
 * fields, so use its key translator and the read-only WordPress metadata API.
 */
function inventory_fields( $post ) {
	$id    = $post->ID;
	$stock = '';
	$sold  = false;
	if ( 'inventory_vehicle' === $post->post_type && is_callable( array( 'INVP', 'translate_custom_field_names' ) ) ) {
		$stock  = get_post_meta( $id, \INVP::translate_custom_field_names( 'stock_number' ), true );
		$status = get_post_meta( $id, \INVP::translate_custom_field_names( 'availability' ), true );
		$sold   = is_string( $status ) && 0 === strcasecmp( $status, 'Sold' );
	} elseif ( 'lotpress_vehicle' === $post->post_type && defined( 'LOTPRESS_INVENTORY_PATH' ) ) {
		$stock = get_post_meta( $id, '_dinv_stock', true );
		$sold  = 'Sold' === get_post_meta( $id, '_dinv_status', true );
	} elseif ( 'listings' === $post->post_type && defined( 'STM_LISTINGS_FILE' ) ) {
		$stock = get_post_meta( $id, 'stock_number', true );
		$sold  = 'on' === get_post_meta( $id, 'car_mark_as_sold', true );
	}
	return array(
		'stock' => is_scalar( $stock ) ? trim( (string) $stock ) : '',
		'sold'  => $sold,
	);
}

/** Recheck on each view. Never expose a password, a preview URL or an off-site redirect. */
function listing_url( $post ) {
	if ( ! ( $post instanceof \WP_Post ) || 'publish' !== $post->post_status || '' !== $post->post_password
		|| 'attachment' === $post->post_type || ! is_post_publicly_viewable( $post )
		|| ! current_user_can( 'edit_post', $post->ID ) ) {
		return '';
	}
	if ( inventory_fields( $post )['sold'] ) {
		return '';
	}
	$url    = get_permalink( $post );
	$parts  = wp_parse_url( $url );
	$home   = wp_parse_url( home_url( '/' ) );
	if ( ! $url || empty( $parts['host'] ) || empty( $parts['scheme'] ) || empty( $home['host'] )
		|| ! in_array( $parts['scheme'], array( 'https', 'http' ), true ) || $parts['scheme'] !== $home['scheme']
		|| strtolower( $parts['host'] ) !== strtolower( $home['host'] )
		|| ( $parts['port'] ?? 0 ) !== ( $home['port'] ?? 0 )
		|| isset( $parts['user'] ) || isset( $parts['pass'] ) || isset( $parts['fragment'] )
		|| preg_match( '~[\x00-\x20\\\\]~', $url ) || strlen( $url ) > 700 ) {
		return '';
	}
	// Plain permalinks use p or page_id. A public custom post type can also use its own query variable.
	if ( isset( $parts['query'] ) ) {
		$type    = get_post_type_object( $post->post_type );
		$allowed = array( 'p', 'page_id', 'post_type', 'name', 'pagename' );
		if ( is_string( $type->query_var ) && '' !== $type->query_var ) {
			$allowed[] = $type->query_var;
		}
		foreach ( explode( '&', $parts['query'] ) as $pair ) {
			if ( ! in_array( rawurldecode( explode( '=', $pair, 2 )[0] ), $allowed, true ) ) {
				return '';
			}
		}
	}
	return $url;
}

/** Pass IDs only. The destination page reads public fields afresh with the visitor's capabilities. */
function tools_url( $ids ) {
	$ids = array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );
	$csv = implode( ',', array_slice( $ids, 0, LIMIT ) );
	return add_query_arg(
		array(
			'page'              => SLUG,
			'dmvs_ids'          => $csv,
			'dmvs_extra'        => max( 0, count( $ids ) - LIMIT ),
			'_dmvs_nonce'       => wp_create_nonce( SLUG . '-' . $csv ),
		),
		admin_url( 'tools.php' )
	);
}

/** Use the same actions for pages and non-hierarchical vehicle types. */
function row_link( $actions, $post ) {
	if ( '' !== trim( $post->post_title ) && listing_url( $post ) ) {
		$actions[ SLUG ] = sprintf(
			'<a href="%s" aria-label="%s">%s</a>',
			esc_url( tools_url( array( $post->ID ) ) ),
			/* translators: %s: vehicle listing title. */
			esc_attr( sprintf( __( 'Make a QR sign for %s', 'dealermagic-vehicle-qr-signs' ), get_the_title( $post ) ) ),
			esc_html__( 'Vehicle QR sign', 'dealermagic-vehicle-qr-signs' )
		);
	}
	return $actions;
}

/** The native list table checks its own bulk nonce before calling this filter. */
function bulk_url( $redirect, $action, $ids ) {
	return SLUG === $action ? tools_url( $ids ) : $redirect;
}

/** Limit list table hooks to screens that offer public, editable posts. */
function register_list_actions( $screen ) {
	if ( 'edit' !== $screen->base || ! isset( listing_types()[ $screen->post_type ] ) ) {
		return;
	}
	add_filter( 'post_row_actions', __NAMESPACE__ . '\row_link', 10, 2 );
	add_filter( 'page_row_actions', __NAMESPACE__ . '\row_link', 10, 2 );
	add_filter(
		'bulk_actions-' . $screen->id,
		static function ( $actions ) {
			$actions[ SLUG ] = __( 'Print vehicle QR signs', 'dealermagic-vehicle-qr-signs' );
			return $actions;
		}
	);
	add_filter( 'handle_bulk_actions-' . $screen->id, __NAMESPACE__ . '\bulk_url', 10, 3 );
}

/** Only enqueue local assets on this plugin's own screen. */
function register_tools() {
	if ( ! listing_types() ) {
		return;
	}
	$hook = add_management_page(
		__( 'Vehicle QR signs', 'dealermagic-vehicle-qr-signs' ),
		__( 'Vehicle QR signs', 'dealermagic-vehicle-qr-signs' ),
		'read',
		SLUG,
		__NAMESPACE__ . '\render_tools'
	);
	add_action(
		'admin_enqueue_scripts',
		static function ( $current ) use ( $hook ) {
			if ( $hook !== $current ) {
				return;
			}
			wp_enqueue_style( SLUG, plugins_url( 'signs.css', __FILE__ ), array(), VERSION );
			wp_enqueue_script( SLUG . '-encoder', plugins_url( 'vendor/qrcode.js', __FILE__ ), array(), '2.0.4', true );
			wp_enqueue_script( SLUG, plugins_url( 'signs.js', __FILE__ ), array( SLUG . '-encoder' ), VERSION, true );
		}
	);
}

/** Select only entries the editor still has permission to edit. */
function selected_signs( $types ) {
	$csv   = isset( $_GET['dmvs_ids'] ) && is_string( $_GET['dmvs_ids'] ) ? sanitize_text_field( wp_unslash( $_GET['dmvs_ids'] ) ) : '';
	$nonce = isset( $_GET['_dmvs_nonce'] ) && is_string( $_GET['_dmvs_nonce'] ) ? sanitize_text_field( wp_unslash( $_GET['_dmvs_nonce'] ) ) : '';
	if ( '' === $csv ) {
		return array( array(), false );
	}
	if ( ! wp_verify_nonce( $nonce, SLUG . '-' . $csv ) ) {
		return array( array(), true );
	}
	$signs   = array();
	$skipped = ! empty( $_GET['dmvs_extra'] );
	foreach ( array_slice( wp_parse_id_list( $csv ), 0, LIMIT ) as $id ) {
		$post = get_post( $id );
		$url  = listing_url( $post );
		if ( ! $url || '' === trim( $post->post_title ) || ! isset( $types[ $post->post_type ] ) ) {
			$skipped = true;
			continue;
		}
		$signs[ $id ] = array(
			'title' => wp_strip_all_tags( get_the_title( $post ) ),
			'stock' => inventory_fields( $post )['stock'],
			'url'   => $url,
		);
	}
	return array( $signs, $skipped );
}

/** Print locally. No settings, cookies, redirect service or remote QR provider. */
function render_tools() {
	$types = listing_types();
	if ( ! current_user_can( 'read' ) || ! $types ) {
		wp_die( esc_html__( 'You need permission to edit listings.', 'dealermagic-vehicle-qr-signs' ) );
	}
	list( $signs, $skipped ) = selected_signs( $types );
	$logo = wp_get_attachment_image_url( absint( get_theme_mod( 'custom_logo' ) ), 'medium' );
	// Keep printing local even when a theme serves images through a separate CDN.
	if ( $logo && 0 !== strpos( $logo, home_url( '/' ) ) ) {
		$logo = false;
	}
	?>
	<div class="wrap dmvs-wrap">
		<div class="dmvs-controls">
			<h1><?php esc_html_e( 'Vehicle QR signs', 'dealermagic-vehicle-qr-signs' ); ?></h1>
			<?php if ( $skipped ) : ?>
				<p role="alert"><?php esc_html_e( 'Some selections could not be printed. Select up to 25 public listings again. Check for sold vehicles, expired links, missing titles, restricted pages or private URL parameters.', 'dealermagic-vehicle-qr-signs' ); ?></p>
			<?php endif; ?>
			<?php if ( ! $signs ) : ?>
				<p><?php esc_html_e( 'Open your inventory below. Choose Vehicle QR sign under a published vehicle, or select up to 25 vehicles and choose Print vehicle QR signs in Bulk actions.', 'dealermagic-vehicle-qr-signs' ); ?></p>
				<ul>
					<?php foreach ( $types as $type ) : ?>
						<li><a href="<?php echo esc_url( admin_url( 'edit.php?post_type=' . $type->name ) ); ?>"><?php echo esc_html( $type->labels->name ); ?></a></li>
					<?php endforeach; ?>
				</ul>
			<?php else : ?>
				<p><?php esc_html_e( 'Each code opens your listing directly. Test each scan on a signed-out phone. Print in portrait with browser headers and footers off. Replace the sign if the link changes and remove it when the car sells.', 'dealermagic-vehicle-qr-signs' ); ?></p>
				<p><button type="button" class="button button-primary button-large" id="dmvs-print" disabled><?php esc_html_e( 'Print signs or save PDF', 'dealermagic-vehicle-qr-signs' ); ?></button></p>
				<p role="status" id="dmvs-status"><?php esc_html_e( 'Waiting for QR codes. Enable JavaScript to print.', 'dealermagic-vehicle-qr-signs' ); ?></p>
				<p><?php esc_html_e( 'Optional reel preview opens DealerMagic in a new tab with the public link filled in. Only submit listings and photos you may use. Printed signs and QR files contain no promotions.', 'dealermagic-vehicle-qr-signs' ); ?></p>
			<?php endif; ?>
		</div>
		<?php foreach ( $signs as $id => $sign ) : ?>
			<section class="dmvs-car">
				<div class="dmvs-sheet">
					<?php if ( $logo ) : ?>
						<img class="dmvs-logo" src="<?php echo esc_url( $logo ); ?>" alt="" />
					<?php endif; ?>
					<p class="dmvs-dealer"><?php echo esc_html( get_bloginfo( 'name' ) ); ?></p>
					<h2><?php echo esc_html( $sign['title'] ); ?></h2>
					<p class="dmvs-stock" hidden></p>
					<div class="dmvs-code" role="img" aria-label="<?php esc_attr_e( 'Scan to open the vehicle listing', 'dealermagic-vehicle-qr-signs' ); ?>"></div>
					<p class="dmvs-scan"><?php esc_html_e( 'Scan for vehicle details', 'dealermagic-vehicle-qr-signs' ); ?></p>
					<p class="dmvs-host"><?php echo esc_html( wp_parse_url( $sign['url'], PHP_URL_HOST ) ); ?></p>
				</div>
				<div class="dmvs-controls">
					<label><?php esc_html_e( 'Vehicle title (for this print only)', 'dealermagic-vehicle-qr-signs' ); ?>
						<input type="text" maxlength="96" autocomplete="off" class="dmvs-title-input" value="<?php echo esc_attr( $sign['title'] ); ?>" />
					</label>
					<label><?php esc_html_e( 'Stock number (optional, for this print only)', 'dealermagic-vehicle-qr-signs' ); ?>
						<input type="text" maxlength="24" autocomplete="off" class="dmvs-input" value="<?php echo esc_attr( $sign['stock'] ); ?>" />
					</label>
					<p><a class="dmvs-url" href="<?php echo esc_url( $sign['url'] ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( $sign['url'] ); ?></a></p>
					<button type="button" class="button dmvs-save" data-dmvs-id="<?php echo esc_attr( $id ); ?>" disabled><?php esc_html_e( 'Save QR as SVG', 'dealermagic-vehicle-qr-signs' ); ?></button>
					<a class="button" target="_blank" rel="noreferrer noopener" href="<?php echo esc_url( 'https://dealermagic.co/wordpress-vehicle-qr-signs#listing=' . rawurlencode( $sign['url'] ) ); ?>"><?php esc_html_e( 'Preview a reel on DealerMagic', 'dealermagic-vehicle-qr-signs' ); ?></a>
					<p class="dmvs-error" hidden role="alert"><?php esc_html_e( 'Unable to make this sign. Check the listing URL and shorten very long links, then select the listing again.', 'dealermagic-vehicle-qr-signs' ); ?></p>
				</div>
			</section>
		<?php endforeach; ?>
	</div>
	<?php
}

if ( is_admin() ) {
	add_action( 'current_screen', __NAMESPACE__ . '\register_list_actions' );
	add_action( 'admin_menu', __NAMESPACE__ . '\register_tools' );
}
