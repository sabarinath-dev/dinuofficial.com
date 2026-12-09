<?php
/**
 * The repeating lists (Services, Skills, Tools, Testimonials, FAQ, Process, Why me, Projects)
 * as private post types under "Dinu Site". The "Order" box sets their order on the site.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	foreach ( dinu_lists() as $type => $l ) {
		$public = ! empty( $l['public'] );
		register_post_type( $type, array(
			'labels'              => array(
				'name'          => $l['label'],
				'singular_name' => $l['single'],
				'add_new_item'  => sprintf( __( 'Add %s', 'dinu' ), $l['single'] ),
				'edit_item'     => sprintf( __( 'Edit %s', 'dinu' ), $l['single'] ),
				'all_items'     => $l['label'],
				'menu_name'     => $l['label'],
			),
			'public'              => $public,
			'publicly_queryable'  => $public,
			'exclude_from_search' => true,
			'show_ui'             => true,
			'show_in_menu'        => 'dinu-site',
			'show_in_nav_menus'   => false,
			'show_in_rest'        => false,
			'menu_icon'           => $l['icon'],
			'supports'            => $public ? array( 'title', 'page-attributes', 'thumbnail' ) : array( 'title', 'page-attributes' ),
			'has_archive'         => $public ? 'work' : false,
			'rewrite'             => $public ? array( 'slug' => 'work', 'with_front' => false ) : false,
		) );
	}
} );

/* projects stay unreachable (404, out of the sitemap) until "Show projects" is on */
add_action( 'template_redirect', function () {
	if ( ! dinu_show_work() && ( is_post_type_archive( 'dinu_project' ) || is_singular( 'dinu_project' ) ) ) {
		global $wp_query;
		$wp_query->set_404();
		status_header( 404 );
	}
} );
add_filter( 'wp_sitemaps_post_types', function ( $types ) {
	foreach ( array_keys( dinu_lists() ) as $t ) {
		if ( 'dinu_project' !== $t || ! dinu_show_work() ) {
			unset( $types[ $t ] );
		}
	}
	return $types;
} );

add_filter( 'enter_title_here', function ( $t, $post ) {
	$l = dinu_lists();
	return isset( $l[ $post->post_type ] ) ? $l[ $post->post_type ]['title'] : $t;
}, 10, 2 );

add_action( 'add_meta_boxes', function () {
	foreach ( dinu_lists() as $type => $l ) {
		add_meta_box( 'dinu_fields', $l['single'], 'dinu_list_box', $type, 'normal', 'high' );
	}
} );

function dinu_list_box( $post ) {
	$l = dinu_lists()[ $post->post_type ];
	wp_nonce_field( 'dinu_list_' . $post->ID, 'dinu_list_nonce' );
	echo '<table class="form-table dinu-box" role="presentation">';
	foreach ( $l['fields'] as $f ) {
		dinu_render_field( $f, 'dinu_f[' . $f['key'] . ']', get_post_meta( $post->ID, '_dinu_' . $f['key'], true ) );
	}
	echo '</table><p class="description">' . esc_html__( 'Lower "Order" numbers come first (Page Attributes box).', 'dinu' ) . '</p>';
}

add_action( 'save_post', function ( $post_id, $post ) {
	$lists = dinu_lists();
	if ( ! isset( $lists[ $post->post_type ] ) || ! isset( $_POST['dinu_list_nonce'] ) ) {
		return;
	}
	if ( ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['dinu_list_nonce'] ) ), 'dinu_list_' . $post_id ) || ! current_user_can( 'edit_post', $post_id ) || wp_is_post_autosave( $post_id ) ) {
		return;
	}
	$in = isset( $_POST['dinu_f'] ) && is_array( $_POST['dinu_f'] ) ? $_POST['dinu_f'] : array(); // phpcs:ignore -- cleaned per field
	foreach ( $lists[ $post->post_type ]['fields'] as $f ) {
		if ( array_key_exists( $f['key'], $in ) ) {
			update_post_meta( $post_id, '_dinu_' . $f['key'], dinu_clean_field( $f, $in[ $f['key'] ] ) );
		}
	}
}, 10, 2 );

/* list screens: sorted by Order, with an Order column */
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() && $q->is_main_query() && isset( dinu_lists()[ (string) $q->get( 'post_type' ) ] ) && ! $q->get( 'orderby' ) ) {
		$q->set( 'orderby', array( 'menu_order' => 'ASC', 'date' => 'ASC' ) );
	}
} );
foreach ( array_keys( dinu_lists() ) as $dinu_type ) {
	add_filter( "manage_{$dinu_type}_posts_columns", function ( $c ) {
		$c['dinu_order'] = __( 'Order', 'dinu' );
		unset( $c['date'] );
		return $c;
	} );
	add_action( "manage_{$dinu_type}_posts_custom_column", function ( $c, $id ) {
		if ( 'dinu_order' === $c ) {
			echo (int) get_post_field( 'menu_order', $id );
		}
	}, 10, 2 );
}

/* ---------- per-post fields for blog posts: reading time ---------- */
add_action( 'add_meta_boxes_post', function () {
	add_meta_box( 'dinu_post', __( 'Article card', 'dinu' ), function ( $post ) {
		wp_nonce_field( 'dinu_post_' . $post->ID, 'dinu_post_nonce' );
		echo '<p><label for="dinu_read">' . esc_html__( 'Reading time', 'dinu' ) . '</label><br><input type="text" id="dinu_read" name="dinu_read" class="widefat" placeholder="' . esc_attr( dinu_read_time( $post ) ) . '" value="' . esc_attr( get_post_meta( $post->ID, '_dinu_read', true ) ) . '"></p>';
		echo '<p class="description">' . esc_html__( 'Empty = worked out from the length. The cover is the featured image, the label the first category, the intro the excerpt. Make a post sticky to feature it.', 'dinu' ) . '</p>';
	}, 'post', 'side' );
} );
add_action( 'save_post_post', function ( $post_id ) {
	if ( ! isset( $_POST['dinu_post_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['dinu_post_nonce'] ) ), 'dinu_post_' . $post_id ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	update_post_meta( $post_id, '_dinu_read', sanitize_text_field( wp_unslash( isset( $_POST['dinu_read'] ) ? $_POST['dinu_read'] : '' ) ) );
} );
