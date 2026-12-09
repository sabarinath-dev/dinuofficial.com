<?php
/**
 * Demo content: the dinuofficial.com content (inc/demo-content.json, exported from content/site.js
 * by wordpress-theme/tools/export-content.mjs). Runs once when the theme is activated, and again from
 * Dinu Site > Import / Export. Lists that already have items and posts that already exist are skipped.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'after_switch_theme', function () {
	if ( ! get_option( 'dinu_seeded' ) ) {
		dinu_seed( true );
	}
	flush_rewrite_rules( false );
} );

add_action( 'admin_post_dinu_seed', function () {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'dinu' ) );
	}
	check_admin_referer( 'dinu_seed' );
	$n = dinu_seed( ! empty( $_POST['pages'] ) );
	wp_safe_redirect( add_query_arg( array( 'page' => 'dinu-site', 'tab' => 'tools', 'dinu_msg' => rawurlencode( sprintf( __( 'Demo content imported: %d items added.', 'dinu' ), $n ) ) ), admin_url( 'admin.php' ) ) );
	exit;
} );

/* returns how many things were created */
function dinu_seed( $pages = true ) {
	$made = 0;
	$d    = dinu_demo();

	/* the lists */
	foreach ( dinu_lists() as $type => $l ) {
		$have = get_posts( array( 'post_type' => $type, 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) );
		if ( ! $have ) {
			foreach ( dinu_demo_items( $type ) as $i => $it ) {
				$id = wp_insert_post( array( 'post_type' => $type, 'post_status' => 'publish', 'post_title' => $it['title'], 'post_name' => $it['slug'], 'menu_order' => $i ) );
				if ( $id && ! is_wp_error( $id ) ) {
					foreach ( $l['fields'] as $f ) {
						if ( isset( $it[ $f['key'] ] ) && '' !== $it[ $f['key'] ] && array() !== $it[ $f['key'] ] ) {
							update_post_meta( $id, '_dinu_' . $f['key'], $it[ $f['key'] ] );
						}
					}
					$made++;
				}
			}
		}
		update_option( 'dinu_seeded_' . $type, 1 );
	}

	/* the blog posts, with their covers in the media library */
	foreach ( array_reverse( isset( $d['POSTS'] ) ? $d['POSTS'] : array() ) as $p ) {
		if ( get_page_by_path( $p['slug'], OBJECT, 'post' ) ) {
			continue;
		}
		$cat = term_exists( $p['cat'], 'category' );
		if ( ! $cat ) {
			$cat = wp_insert_term( $p['cat'], 'category' );
		}
		$id = wp_insert_post( array(
			'post_type' => 'post', 'post_status' => 'publish', 'post_title' => $p['title'], 'post_name' => $p['slug'],
			'post_excerpt' => $p['excerpt'], 'post_content' => dinu_blocks( isset( $p['body'] ) ? $p['body'] : array() ),
			'post_date' => $p['date'] . ' 09:00:00', 'post_category' => is_array( $cat ) ? array( (int) $cat['term_id'] ) : array(),
		) );
		if ( ! $id || is_wp_error( $id ) ) {
			continue;
		}
		$made++;
		if ( ! empty( $p['read'] ) ) {
			update_post_meta( $id, '_dinu_read', $p['read'] );
		}
		if ( ! empty( $p['featured'] ) ) {
			stick_post( $id );
		}
		$att = dinu_sideload( $p['cover'], $id, isset( $p['coverAlt'] ) ? $p['coverAlt'] : $p['title'] );
		if ( $att ) {
			set_post_thumbnail( $id, $att );
		}
	}

	if ( $pages ) {
		$home    = dinu_seed_page( 'home', 'Home', '', '' );
		$blog    = dinu_seed_page( 'blog', 'Insights', '', '' );
		$contact = dinu_seed_page( 'contact', 'Contact', '', 'page-templates/contact.php' );
		if ( 'page' !== get_option( 'show_on_front' ) || ! get_option( 'page_on_front' ) ) {
			update_option( 'show_on_front', 'page' );
			update_option( 'page_on_front', $home );
			update_option( 'page_for_posts', $blog );
		}
		if ( ! get_option( 'permalink_structure' ) ) {
			update_option( 'permalink_structure', '/blog/%postname%/' );
		}
		if ( in_array( get_option( 'blogname' ), array( '', 'WordPress', 'My WordPress Website', 'My Blog' ), true ) ) {
			update_option( 'blogname', dinu_name_cased() );
			update_option( 'blogdescription', dinu_opt( 'job_title' ) . ', ' . dinu_opt( 'location' ) );
		}
		/* WordPress's own sample post and page, if untouched, go to the bin */
		foreach ( array( array( 'hello-world', 'post' ), array( 'sample-page', 'page' ) ) as $s ) {
			$x = get_page_by_path( $s[0], OBJECT, $s[1] );
			if ( $x && $x->post_modified === $x->post_date ) {
				wp_trash_post( $x->ID );
			}
		}
		$made += (int) (bool) $home + (int) (bool) $blog + (int) (bool) $contact;
	}

	update_option( 'dinu_seeded', 1 );
	flush_rewrite_rules( false );
	return $made;
}

function dinu_seed_page( $slug, $title, $content, $template ) {
	$p = get_page_by_path( $slug );
	if ( $p ) {
		return $p->ID;
	}
	$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => $slug, 'post_content' => $content ) );
	if ( $id && ! is_wp_error( $id ) && $template ) {
		update_post_meta( $id, '_wp_page_template', $template );
	}
	return is_wp_error( $id ) ? 0 : $id;
}

/* the Next.js body blocks -> block editor markup */
function dinu_blocks( $body ) {
	$out = array();
	foreach ( $body as $b ) {
		if ( isset( $b['h'] ) ) {
			$out[] = "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">" . esc_html( $b['h'] ) . "</h2>\n<!-- /wp:heading -->";
		} elseif ( isset( $b['quote'] ) ) {
			$out[] = "<!-- wp:quote -->\n<blockquote class=\"wp-block-quote\"><!-- wp:paragraph -->\n<p>" . esc_html( $b['quote'] ) . "</p>\n<!-- /wp:paragraph --></blockquote>\n<!-- /wp:quote -->";
		} elseif ( isset( $b['list'] ) ) {
			$li    = array_map( function ( $x ) { return "<!-- wp:list-item -->\n<li>" . esc_html( $x ) . "</li>\n<!-- /wp:list-item -->"; }, $b['list'] );
			$out[] = "<!-- wp:list -->\n<ul class=\"wp-block-list\">" . implode( "\n", $li ) . "</ul>\n<!-- /wp:list -->";
		} elseif ( isset( $b['p'] ) ) {
			$out[] = "<!-- wp:paragraph -->\n<p>" . esc_html( $b['p'] ) . "</p>\n<!-- /wp:paragraph -->";
		}
	}
	return implode( "\n\n", $out );
}

/* copy a picture from the theme into the media library */
function dinu_sideload( $src, $parent, $alt ) {
	$file = DINU_DIR . '/' . ltrim( 0 === strpos( $src, 'theme:' ) ? substr( $src, 6 ) : 'assets/img/' . ltrim( str_replace( '/assets/', '', $src ), '/' ), '/' );
	if ( ! file_exists( $file ) ) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$up = wp_upload_bits( basename( $file ), null, file_get_contents( $file ) ); // phpcs:ignore
	if ( ! empty( $up['error'] ) ) {
		return 0;
	}
	$type = wp_check_filetype( $up['file'] );
	$id   = wp_insert_attachment( array( 'post_mime_type' => $type['type'], 'post_title' => $alt, 'post_status' => 'inherit' ), $up['file'], $parent );
	if ( ! $id || is_wp_error( $id ) ) {
		return 0;
	}
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $up['file'] ) );
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	return $id;
}
