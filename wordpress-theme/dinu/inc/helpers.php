<?php
/**
 * Reading the content: options, lists, images, links. Small output helpers.
 */
defined( 'ABSPATH' ) || exit;

/* the Next.js site's content, used as defaults and as the demo import */
function dinu_demo() {
	static $d = null;
	if ( null === $d ) {
		$d = json_decode( file_get_contents( DINU_DIR . '/inc/demo-content.json' ), true );
		if ( ! is_array( $d ) ) {
			$d = array();
		}
	}
	return $d;
}

/* one option from "Dinu Site"; falls back to the field's default */
function dinu_opt( $key ) {
	static $saved = null;
	if ( null === $saved ) {
		$saved = get_option( 'dinu_options', array() );
		if ( ! is_array( $saved ) ) {
			$saved = array();
		}
	}
	if ( array_key_exists( $key, $saved ) ) {
		return $saved[ $key ];
	}
	$fields = dinu_option_fields();
	return isset( $fields[ $key ]['default'] ) ? $fields[ $key ]['default'] : '';
}

/* option text with {short_name} / {name} filled in */
function dinu_txt( $key ) {
	return strtr( (string) dinu_opt( $key ), array( '{short_name}' => dinu_opt( 'short_name' ), '{name}' => dinu_opt( 'name' ) ) );
}

/* "DINU SHIBU" -> "Dinu Shibu" */
/* a post title as plain text (get_the_title() returns HTML entities such as &#038;); escape it on output */
function dinu_title( $p = null ) {
	return html_entity_decode( wp_strip_all_tags( get_the_title( $p ) ), ENT_QUOTES, 'UTF-8' );
}
function dinu_name_cased() {
	return implode( ' ', array_map( function ( $w ) { return mb_strtoupper( mb_substr( $w, 0, 1 ) ) . mb_strtolower( mb_substr( $w, 1 ) ); }, preg_split( '/\s+/', trim( dinu_opt( 'name' ) ) ) ) );
}

function dinu_city_short() {
	$l = explode( ',', (string) dinu_opt( 'location' ) );
	return trim( $l[0] );
}

/**
 * Image value -> URL. A value is an attachment ID, a "theme:path" inside the theme,
 * a "/assets/..." path from the Next.js content, or a full URL.
 */
function dinu_img( $v, $size = 'full' ) {
	if ( is_numeric( $v ) && (int) $v > 0 ) {
		$u = wp_get_attachment_image_url( (int) $v, $size );
		return $u ? $u : '';
	}
	$v = (string) $v;
	if ( '' === $v ) {
		return '';
	}
	if ( 0 === strpos( $v, 'theme:' ) ) {
		return DINU_URI . '/' . ltrim( substr( $v, 6 ), '/' );
	}
	if ( 0 === strpos( $v, '/assets/' ) ) {
		return DINU_URI . '/assets/img/' . substr( $v, 8 );
	}
	return $v;
}

/* attachment srcset when the image is from the media library */
function dinu_srcset( $v, $size = 'full' ) {
	return ( is_numeric( $v ) && (int) $v > 0 ) ? (string) wp_get_attachment_image_srcset( (int) $v, $size ) : '';
}

/* a link from the content: "#about" (home section), "/blog" (site path) or a full URL */
function dinu_link( $href ) {
	$href = trim( (string) $href );
	if ( '' === $href ) {
		return home_url( '/' );
	}
	if ( '#' === $href[0] ) {
		return is_front_page() ? $href : home_url( '/' ) . $href;
	}
	if ( '/' === $href[0] && ( ! isset( $href[1] ) || '/' !== $href[1] ) ) {
		if ( '/blog' === untrailingslashit( $href ) ) {
			return dinu_blog_url();
		}
		if ( '/contact' === untrailingslashit( $href ) ) {
			return dinu_contact_url();
		}
		return home_url( $href );
	}
	return $href;
}

function dinu_blog_url() {
	$id = (int) get_option( 'page_for_posts' );
	return $id ? get_permalink( $id ) : home_url( '/blog/' );
}

function dinu_contact_url() {
	$pages = get_pages( array( 'meta_key' => '_wp_page_template', 'meta_value' => 'page-templates/contact.php', 'number' => 1 ) );
	return $pages ? get_permalink( $pages[0] ) : home_url( '/contact/' );
}

function dinu_work_url() {
	$more = (string) dinu_opt( 'more_link' );
	return $more ? dinu_link( $more ) : get_post_type_archive_link( 'dinu_project' );
}

function dinu_show_work() {
	return (bool) dinu_opt( 'show_work' );
}

/* "lines" / "rows" values arrive as arrays; text from older saves is split here */
function dinu_list( $v ) {
	if ( is_array( $v ) ) {
		return array_values( array_filter( $v, function ( $x ) { return '' !== ( is_array( $x ) ? implode( '', $x ) : trim( (string) $x ) ); } ) );
	}
	return array_values( array_filter( array_map( 'trim', preg_split( '/\r?\n/', (string) $v ) ) ) );
}

/**
 * The items of a list (Services, Skills...), as arrays of their fields plus 'title', 'id', 'slug'.
 * Before demo content is imported, the Next.js content is shown instead.
 */
function dinu_items( $type ) {
	static $cache = array();
	if ( isset( $cache[ $type ] ) ) {
		return $cache[ $type ];
	}
	$lists = dinu_lists();
	$def   = $lists[ $type ];
	$posts = get_posts( array( 'post_type' => $type, 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'date' => 'ASC' ), 'suppress_filters' => false ) );
	$items = array();
	if ( $posts ) {
		foreach ( $posts as $p ) {
			$it = array( 'id' => $p->ID, 'title' => dinu_title( $p ), 'slug' => $p->post_name, 'url' => get_permalink( $p ) );
			foreach ( $def['fields'] as $f ) {
				$v = get_post_meta( $p->ID, '_dinu_' . $f['key'], true );
				$it[ $f['key'] ] = in_array( $f['type'], array( 'lines', 'rows' ), true ) ? dinu_list( $v ) : $v;
			}
			$items[] = $it;
		}
	} elseif ( ! get_option( 'dinu_seeded_' . $type ) ) {
		$items = dinu_demo_items( $type );
	}
	return $cache[ $type ] = $items;
}

/* demo items in the same shape as dinu_items() */
function dinu_demo_items( $type ) {
	$lists = dinu_lists();
	$def   = $lists[ $type ]['demo'];
	$src   = dinu_demo();
	foreach ( explode( '.', $def['src'] ) as $k ) {
		$src = isset( $src[ $k ] ) ? $src[ $k ] : array();
	}
	$out = array();
	foreach ( (array) $src as $i => $x ) {
		$it = array( 'id' => 0, 'title' => $x[ $def['title'] ], 'slug' => isset( $def['slug'] ) ? $x[ $def['slug'] ] : sanitize_title( $x[ $def['title'] ] ) );
		$it['url'] = home_url( '/work/' . $it['slug'] . '/' );
		foreach ( $lists[ $type ]['fields'] as $f ) {
			$v = isset( $def['map'][ $f['key'] ], $x[ $def['map'][ $f['key'] ] ] ) ? $x[ $def['map'][ $f['key'] ] ] : ( in_array( $f['type'], array( 'lines', 'rows' ), true ) ? array() : '' );
			$it[ $f['key'] ] = $v;
		}
		$out[] = $it;
	}
	return $out;
}

/* tool status key => [label, note] */
function dinu_tool_status() {
	$out = array();
	foreach ( dinu_list( dinu_opt( 'tool_status' ) ) as $r ) {
		$r = array_pad( (array) $r, 3, '' );
		if ( '' !== $r[0] ) {
			$out[ $r[0] ] = array( 'label' => $r[1], 'note' => $r[2] );
		}
	}
	return $out;
}

/* ---------- output helpers ---------- */
function dinu_d( $s ) {
	return ' style="--d:' . esc_attr( $s ) . '"';
}
function dinu_delay( $i, $step ) {
	return dinu_d( rtrim( rtrim( number_format( $i * $step, 2, '.', '' ), '0' ), '.' ) . 's' );
}
function dinu_pad( $n ) {
	return str_pad( (string) $n, 2, '0', STR_PAD_LEFT );
}
function dinu_initials( $n ) {
	$w = preg_split( '/\s+/', trim( $n ) );
	return mb_strtoupper( implode( '', array_map( function ( $x ) { return mb_substr( $x, 0, 1 ); }, array_slice( $w, 0, 2 ) ) ) );
}
function dinu_date( $ts ) {
	return date_i18n( 'j M Y', $ts );
}

function dinu_arrow_up_right( $size = 16, $width = 2.4, $stroke = 'currentColor' ) {
	return '<svg width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="' . esc_attr( $stroke ) . '" stroke-width="' . esc_attr( $width ) . '" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
}
function dinu_arrow_right( $size = 18 ) {
	return '<svg width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
}

/* section heading block (eyebrow, title, red bar) */
function dinu_head( $eyebrow, $title, $left = false ) {
	echo '<div class="head' . ( $left ? ' head-l' : '' ) . '">';
	echo '<span class="eyebrow" data-reveal="">' . esc_html( $eyebrow ) . '</span>';
	echo '<h2 class="h2" data-reveal=""' . dinu_d( '.08s' ) . '>' . esc_html( $title ) . '</h2>';
	echo '<div class="bar" data-reveal=""' . dinu_d( '.16s' ) . '></div>';
	echo '</div>';
}

/* big headline whose letters rise one after another */
function dinu_split( $text, $tag = 'h1', $class = '', $hero = true ) {
	$i   = 0;
	$out = '<' . $tag . ' class="split ' . esc_attr( $class ) . '" ' . ( $hero ? 'data-hero=""' : 'data-reveal=""' ) . ' aria-label="' . esc_attr( $text ) . '">';
	foreach ( explode( ' ', $text ) as $w ) {
		$out .= '<span class="sw" aria-hidden="true">';
		foreach ( preg_split( '//u', $w, -1, PREG_SPLIT_NO_EMPTY ) as $c ) {
			$out .= '<span class="sc" style="--i:' . $i++ . '">' . esc_html( $c ) . '</span>';
		}
		$out .= '</span>';
	}
	return $out . '</' . $tag . '>';
}

/* reading time for a post: the "read_time" field, or words / 220 */
function dinu_read_time( $post = null ) {
	$post = get_post( $post );
	$set  = get_post_meta( $post->ID, '_dinu_read', true );
	if ( $set ) {
		return $set;
	}
	$words = str_word_count( wp_strip_all_tags( $post->post_content ) );
	return max( 1, (int) round( $words / 220 ) ) . ' min';
}

function dinu_post_cat( $post = null ) {
	$c = get_the_category( get_post( $post )->ID );
	return $c ? $c[0]->name : '';
}

/* the featured post: newest sticky post, else the newest post */
function dinu_featured_post_id( $ids ) {
	$sticky = array_map( 'intval', (array) get_option( 'sticky_posts' ) );
	foreach ( $ids as $id ) {
		if ( in_array( (int) $id, $sticky, true ) ) {
			return (int) $id;
		}
	}
	return $ids ? (int) $ids[0] : 0;
}

/* is this link the page being viewed (or its parent)? Used for the "active" state in the navigation */
function dinu_is_current( $href ) {
	$href = trim( (string) $href );
	if ( '' === $href || '#' === $href[0] ) {
		return false;
	}
	$target = untrailingslashit( (string) wp_parse_url( dinu_link( $href ), PHP_URL_PATH ) );
	$home   = untrailingslashit( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ) );
	if ( $target === $home ) {
		return false;
	}
	$cur = untrailingslashit( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '', PHP_URL_PATH ) );
	return $cur === $target || 0 === strpos( $cur . '/', $target . '/' );
}

/* menus from Appearance > Menus get the same "active" class as the built-in links */
add_filter( 'nav_menu_link_attributes', function ( $atts, $item ) {
	/* a menu link to a page called About / Services / Process / FAQ ... (e.g. left over from an older site)
	   jumps to that section of the home page instead, as long as the section is shown */
	if ( 'post_type' === $item->type && 'page' === $item->object ) {
		$slug = get_post_field( 'post_name', (int) $item->object_id );
		if ( $slug && 'contact' !== $slug && in_array( $slug, dinu_sections(), true ) ) {
			$atts['href'] = dinu_link( '#' . $slug );
			$item->current = false;
		}
	}
	if ( ! empty( $item->current )|| ! empty( $item->current_item_ancestor ) || ! empty( $item->current_item_parent ) ) {
		$atts['class'] = trim( ( isset( $atts['class'] ) ? $atts['class'] : '' ) . ' active' );
	}
	return $atts;
}, 10, 2 );

/* the pill that opens the ability card (assets/js/app.js) */
function dinu_ability_button( $class, $label ) {
	echo '<button type="button" class="ab-open ' . esc_attr( $class ) . '"><span class="ab-open-ic" aria-hidden="true"><i></i><i></i></span>' . esc_html( $label ) . '</button>';
}
