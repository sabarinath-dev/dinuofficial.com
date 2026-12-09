<?php
/**
 * Dinu Portfolio theme.
 *
 * Where things are edited in wp-admin:
 *   Dinu Site (menu)              all text, contact details, images, ability card, contact form, SEO, import/export
 *   Services, Skills, Tools, ...  the repeating lists (one post per item; drag order with the "Order" field)
 *   Posts                         the blog ("Insights"); featured image = cover, sticky = featured post
 *   Appearance > Customize        colours, fonts, motion settings, home sections (on/off and order)
 *   Appearance > Menus            optional: main navigation and the two footer link columns
 *
 * Code map (inc/):
 *   helpers.php     reading options, lists and images; small output helpers
 *   schema.php      every option field and list field (labels, types, defaults)
 *   fields.php      renders those fields in wp-admin
 *   admin.php       the "Dinu Site" options page, import/export
 *   lists.php       the custom post types (Services, Skills...) and their fields
 *   customizer.php  colours, fonts, motion, home sections
 *   assets.php      styles, scripts and the data passed to them
 *   seo.php         meta tags, canonical, Open Graph, schema.org JSON-LD (steps aside for Yoast / Rank Math)
 *   seed.php        imports the demo content (the Next.js site's content) on activation
 */

defined( 'ABSPATH' ) || exit;

define( 'DINU_VERSION', '1.0.0' );
define( 'DINU_DIR', get_template_directory() );
define( 'DINU_URI', get_template_directory_uri() );

foreach ( array( 'helpers', 'schema', 'fields', 'admin', 'lists', 'customizer', 'assets', 'components', 'seo', 'seed' ) as $dinu_file ) {
	require DINU_DIR . '/inc/' . $dinu_file . '.php';
}

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'dinu', DINU_DIR . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/editor.css' );
	add_image_size( 'dinu-cover', 1400, 933, true );
	register_nav_menus( array(
		'dinu_main'         => __( 'Dinu: main navigation', 'dinu' ),
		'dinu_footer_pages' => __( 'Dinu: footer Pages column', 'dinu' ),
		'dinu_footer_site'  => __( 'Dinu: footer On this site column', 'dinu' ),
	) );
} );

/* the blog keeps every post on one page, like the Next.js site (the category filter works in the browser) */
add_action( 'pre_get_posts', function ( $q ) {
	if ( ! is_admin() && $q->is_main_query() && ( $q->is_home() || $q->is_category() ) ) {
		$q->set( 'posts_per_page', (int) dinu_opt( 'blog_per_page' ) );
		$q->set( 'ignore_sticky_posts', 1 );
	}
} );

/* "loading" lets the intro play before the page can scroll (removed by assets/js/motion.js) */
add_filter( 'body_class', function ( $c ) {
	/* WordPress's own "page", "post" and "tag" classes clash with the site's .page/.post/.tag styles */
	$c   = array_values( array_diff( $c, array( 'page', 'post', 'tag' ) ) );
	$c[] = 'loading';
	return $c;
} );

/* keep the front end lean: no emoji script, no block CSS on pages that have no blocks */
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
add_action( 'wp_enqueue_scripts', function () {
	if ( is_front_page() || is_home() || is_archive() || is_404() || is_page_template( 'page-templates/contact.php' ) || is_singular( 'dinu_project' ) ) {
		wp_dequeue_style( 'wp-block-library' );
		wp_dequeue_style( 'global-styles' );
		wp_dequeue_style( 'classic-theme-styles' );
	}
}, 100 );
