<?php
/**
 * Styles, scripts, and the content the scripts need (window.DINU).
 */
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	$v = DINU_VERSION;
	wp_enqueue_style( 'dinu-fonts', DINU_URI . '/assets/css/fonts.css', array(), $v );
	$gf = dinu_google_fonts_url();
	if ( $gf ) {
		wp_enqueue_style( 'dinu-google-fonts', $gf, array(), null ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
	}
	wp_enqueue_style( 'dinu-main', DINU_URI . '/assets/css/main.css', array( 'dinu-fonts' ), $v );
	wp_enqueue_style( 'dinu-wp', DINU_URI . '/assets/css/wp.css', array( 'dinu-main' ), $v );
	wp_add_inline_style( 'dinu-wp', dinu_custom_css() );

	wp_enqueue_script( 'dinu-skill-rail', DINU_URI . '/assets/js/skill-rail.js', array(), $v, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_enqueue_script( 'dinu-motion', DINU_URI . '/assets/js/motion.js', array( 'dinu-skill-rail' ), $v, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_enqueue_script( 'dinu-app', DINU_URI . '/assets/js/app.js', array( 'dinu-motion' ), $v, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_add_inline_script( 'dinu-skill-rail', 'window.DINU=' . wp_json_encode( dinu_script_data() ) . ';', 'before' );
} );

/* hero picture and the two main fonts start downloading before the CSS asks for them */
add_action( 'wp_head', function () {
	echo '<link rel="preload" href="' . esc_url( DINU_URI . '/assets/fonts/syne.woff2' ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	echo '<link rel="preload" href="' . esc_url( DINU_URI . '/assets/fonts/geist.woff2' ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	if ( is_front_page() ) {
		echo '<link rel="preload" href="' . esc_url( dinu_img( dinu_opt( 'hero_art' ) ) ) . '" as="image" fetchpriority="high">' . "\n";
	}
	$logo = dinu_img( dinu_opt( 'logo' ) );
	if ( ! has_site_icon() && $logo ) {
		echo '<link rel="icon" href="' . esc_url( $logo ) . '"' . ( preg_match( '/\.svg(\?|$)/i', $logo ) ? ' type="image/svg+xml"' : '' ) . '>' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( dinu_img( dinu_opt( 'apple_icon' ) ) ) . '">' . "\n";
	}
	echo '<meta name="theme-color" content="' . esc_attr( dinu_mod( 'dinu_c_bg' ) ) . '">' . "\n";
}, 2 );

/* everything the scripts read: content for the 3-D rails and the ability card, and the motion settings */
function dinu_script_data() {
	$tools = array_map( function ( $t ) { return array( 'name' => $t['title'], 'logo' => dinu_img( $t['logo'], 'thumbnail' ) ); }, dinu_items( 'dinu_tool' ) );
	$skills = array_map( function ( $s ) {
		return array( 'title' => $s['title'], 'sub' => $s['sub'], 'level' => $s['level'], 'pct' => (int) $s['pct'], 'line' => $s['line'], 'tools' => array_values( (array) $s['tools'] ) );
	}, dinu_items( 'dinu_skill' ) );
	$projects = dinu_show_work() ? array_map( function ( $p ) {
		return array( 'slug' => $p['slug'], 'url' => $p['url'], 'cat' => $p['cat'], 'title' => $p['title'], 'sub' => $p['sub'], 'img' => dinu_img( $p['img'], 'large' ) );
	}, dinu_items( 'dinu_project' ) ) : array();
	$pills = array_map( function ( $r ) { return array_values( array_pad( (array) $r, 2, '' ) ); }, dinu_list( dinu_opt( 'ability_pills' ) ) );
	$enq   = dinu_list( dinu_opt( 'enq_timelines' ) );
	return array(
		'heroArt'   => dinu_img( dinu_opt( 'hero_art' ) ),
		'heroW'     => (float) dinu_opt( 'hero_art_w' ) ?: 1775,
		'heroH'     => (float) dinu_opt( 'hero_art_h' ) ?: 785,
		'heroFocus' => (float) dinu_opt( 'hero_focus' ) ?: 1235,
		'projects'  => $projects,
		'skills'    => $skills,
		'tools'     => $tools,
		'cardSrc'   => DINU_URI . '/ability-card/index.html',
		'cardBase'  => DINU_URI . '/ability-card/',
		'card'      => array(
			'name' => dinu_opt( 'name' ), 'cls' => dinu_opt( 'ability_cls' ), 'location' => dinu_opt( 'location' ), 'no' => dinu_opt( 'ability_no' ),
			'element' => dinu_opt( 'ability_element' ),
			'stats' => array_map( function ( $s ) { return array( 'k' => $s['title'], 'v' => (int) $s['pct'] ); }, dinu_items( 'dinu_skill' ) ),
			'special' => array( 'name' => dinu_opt( 'ability_special_name' ), 'text' => dinu_opt( 'ability_special_text' ) ),
			'pills' => $pills ? $pills : array( array( 'Based', dinu_city_short() ), array( 'Works', 'Remotely' ), array( 'Replies', 'Within a day' ) ),
			'backLine' => dinu_opt( 'ability_back_line' ), 'email' => dinu_opt( 'email' ),
			'portrait' => dinu_img( dinu_opt( 'card_front' ) ), 'back' => dinu_img( dinu_opt( 'card_back' ) ), 'logo' => dinu_img( dinu_opt( 'logo' ) ),
		),
		'lite'      => array(
			'stats' => array_map( function ( $r ) { $r = array_pad( (array) $r, 2, 0 ); return array( 'k' => $r[0], 'v' => (int) $r[1] ); }, dinu_list( dinu_opt( 'ability_stats' ) ) ),
			'hint'  => dinu_opt( 'ability_hint' ),
		),
		'site'      => array(
			'name' => dinu_opt( 'name' ), 'shortName' => dinu_opt( 'short_name' ), 'email' => dinu_opt( 'email' ), 'whatsapp' => dinu_opt( 'whatsapp_number' ),
			'timelineDefault' => isset( $enq[ max( 0, (int) dinu_opt( 'enq_timeline_default' ) - 1 ) ] ) ? $enq[ max( 0, (int) dinu_opt( 'enq_timeline_default' ) - 1 ) ] : ( $enq ? $enq[0] : '' ),
		),
		'motion'    => array(
			'on'          => (bool) dinu_mod( 'dinu_motion' ),
			'loader'      => (bool) dinu_mod( 'dinu_loader' ),
			'loaderOnce'  => (bool) dinu_mod( 'dinu_loader_once' ),
			'loaderMs'    => (int) dinu_mod( 'dinu_loader_ms' ),
			'shardGap'    => (float) dinu_mod( 'dinu_shard_gap' ),
			'heroTilt'    => (float) dinu_mod( 'dinu_hero_tilt' ),
			'scatter'     => (float) dinu_mod( 'dinu_shard_scatter' ),
			'spring'      => (float) dinu_mod( 'dinu_shard_spring' ),
			'particles'   => (bool) dinu_mod( 'dinu_particles' ),
			'particleK'   => (float) dinu_mod( 'dinu_particle_k' ),
			'cursor'      => (bool) dinu_mod( 'dinu_cursor' ),
			'reveal'      => (bool) dinu_mod( 'dinu_reveal' ),
			'swing'       => (bool) dinu_mod( 'dinu_swing' ),
			'railEase'    => (float) dinu_mod( 'dinu_rail_ease' ),
			'tstMs'       => (int) dinu_mod( 'dinu_tst_ms' ),
			'marqueeBoost' => (bool) dinu_mod( 'dinu_marquee_boost' ),
		),
		'i18n'      => array(
			'whatsappToast' => __( 'Opening WhatsApp with your enquiry...', 'dinu' ),
			'emailToast'    => __( 'Opening your email app...', 'dinu' ),
			'copied'        => __( 'Copied', 'dinu' ),
			'copy'          => __( 'Copy', 'dinu' ),
			'loading'       => __( 'Loading the card', 'dinu' ),
			'close'         => __( 'Close', 'dinu' ),
			'cardTitle'     => sprintf( __( "%s's ability card", 'dinu' ), dinu_opt( 'name' ) ),
			'flip'          => __( 'Flip card', 'dinu' ),
			'caseStudy'     => __( 'case study', 'dinu' ),
			'hi'            => __( "Hi %1\$s, I'm %2\$s.", 'dinu' ),
			'topic'         => __( 'Topic', 'dinu' ), 'timeline' => __( 'Timeline', 'dinu' ), 'budget' => __( 'Budget', 'dinu' ),
			'emailL'        => __( 'Email', 'dinu' ), 'phoneL' => __( 'Phone', 'dinu' ), 'enquiry' => __( 'Enquiry', 'dinu' ),
		),
	);
}
