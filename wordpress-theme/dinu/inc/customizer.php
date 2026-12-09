<?php
/**
 * Appearance > Customize > "Dinu: design & motion": colours, fonts, motion settings, home sections.
 * Every setting is a theme_mod; dinu_mod() reads it with its default.
 */
defined( 'ABSPATH' ) || exit;

/* key => [label, default, type, section, extra] */
function dinu_mods() {
	return array(
		/* colours: the CSS variables at the top of assets/css/main.css */
		'dinu_c_bg'      => array( 'Page background', '#08080A', 'color', 'dinu_colors' ),
		'dinu_c_panel'   => array( 'Glass panels', '#141418', 'color', 'dinu_colors' ),
		'dinu_c_accent'  => array( 'Accent (crimson): key words, buttons', '#E11D2E', 'color', 'dinu_colors' ),
		'dinu_c_glow'    => array( 'Glow: lines, sparks, highlights', '#FF3B3B', 'color', 'dinu_colors' ),
		'dinu_c_ember'   => array( 'Ember: warm highlight', '#FF7A45', 'color', 'dinu_colors' ),
		'dinu_c_deep'    => array( 'Deep red: dark end of gradients', '#8A0E18', 'color', 'dinu_colors' ),
		'dinu_c_tint'    => array( 'Tint: light red borders', '#FF8F87', 'color', 'dinu_colors' ),
		'dinu_c_ink'     => array( 'Headlines', '#F4F1EE', 'color', 'dinu_colors' ),
		'dinu_c_soft'    => array( 'Lead paragraphs', '#C9C5C0', 'color', 'dinu_colors' ),
		'dinu_c_muted'   => array( 'Body text', '#9A9AA3', 'color', 'dinu_colors' ),
		'dinu_c_dim'     => array( 'Small print', '#6B6B74', 'color', 'dinu_colors' ),

		/* fonts: empty = the bundled font (assets/fonts) */
		'dinu_f_display' => array( 'Headline font (Google Fonts name)', '', 'text', 'dinu_fonts', 'Empty = Syne (bundled). Any family from fonts.google.com, e.g. "Space Grotesk".' ),
		'dinu_f_body'    => array( 'Body font (Google Fonts name)', '', 'text', 'dinu_fonts', 'Empty = Geist (bundled).' ),
		'dinu_f_mono'    => array( 'Label & number font (Google Fonts name)', '', 'text', 'dinu_fonts', 'Empty = JetBrains Mono (bundled).' ),

		/* motion: the numbers used by assets/js/motion.js */
		'dinu_motion'        => array( 'Motion on', true, 'checkbox', 'dinu_motion', 'Off = the calm version the site shows to visitors who ask their device for less motion.' ),
		'dinu_loader'        => array( 'Play the intro (logo + slogan)', true, 'checkbox', 'dinu_motion' ),
		'dinu_loader_once'   => array( 'Intro only once per visit', true, 'checkbox', 'dinu_motion' ),
		'dinu_loader_ms'     => array( 'Intro length (ms)', 3000, 'number', 'dinu_motion', 'Visitors can skip it any time.' ),
		'dinu_shard_gap'     => array( 'Hero: gap between glass shards (px)', 5, 'number', 'dinu_motion', 'The visible crack is twice this.' ),
		'dinu_hero_tilt'     => array( 'Hero: tilt toward the pointer (degrees)', 6, 'number', 'dinu_motion' ),
		'dinu_shard_scatter' => array( 'Hero: how far shards fly apart on scroll', 1.8, 'number', 'dinu_motion' ),
		'dinu_shard_spring'  => array( 'Hero: spring-back after dragging a shard (0.01-0.2)', 0.07, 'number', 'dinu_motion' ),
		'dinu_particles'     => array( 'Background particles', true, 'checkbox', 'dinu_motion' ),
		'dinu_particle_k'    => array( 'Particle amount (1 = normal)', 1, 'number', 'dinu_motion' ),
		'dinu_cursor'        => array( 'Cursor sparks and trail', true, 'checkbox', 'dinu_motion' ),
		'dinu_grain'         => array( 'Film grain', true, 'checkbox', 'dinu_motion' ),
		'dinu_orbs'          => array( 'Drifting red light in the background', true, 'checkbox', 'dinu_motion' ),
		'dinu_reveal'        => array( 'Reveal sections as they scroll into view', true, 'checkbox', 'dinu_motion' ),
		'dinu_swing'         => array( 'About photo swings on its strings', true, 'checkbox', 'dinu_motion' ),
		'dinu_rail_ease'     => array( 'Skills / projects rail smoothing (higher = snappier)', 7, 'number', 'dinu_motion' ),
		'dinu_tst_ms'        => array( 'Testimonials: time per quote (ms)', 7000, 'number', 'dinu_motion' ),
		'dinu_marquee_s'     => array( 'Tools strip: seconds per loop', 32, 'number', 'dinu_motion', 'The second row runs 6 s slower, in reverse.' ),
		'dinu_marquee_boost' => array( 'Tools strip speeds up while scrolling', true, 'checkbox', 'dinu_motion' ),

		/* home sections: order and visibility, "key:1,key:0,..." */
		'dinu_sections'      => array( 'Sections', 'stats:1,projects:1,about:1,why:1,services:1,process:1,skills:1,toolkit:1,testimonials:1,insights:1,faq:1,contact:1', 'sections', 'dinu_sections' ),
	);
}

function dinu_mod( $key ) {
	$m = dinu_mods();
	return get_theme_mod( $key, isset( $m[ $key ] ) ? $m[ $key ][1] : '' );
}

function dinu_section_labels() {
	return array(
		'stats' => 'At a glance (numbers; hidden while empty)', 'projects' => 'Projects rail (needs Work switched on)', 'about' => 'About',
		'why' => 'Why work with me', 'services' => 'Services', 'process' => 'Process', 'skills' => 'Skills rail', 'toolkit' => 'Tools',
		'testimonials' => 'Testimonials', 'insights' => 'Blog preview', 'faq' => 'FAQ', 'contact' => 'Contact',
	);
}

/* the sections to show, in order */
function dinu_sections() {
	$labels = dinu_section_labels();
	$out    = array();
	$seen   = array();
	foreach ( explode( ',', (string) dinu_mod( 'dinu_sections' ) ) as $pair ) {
		$p = explode( ':', trim( $pair ) );
		if ( isset( $labels[ $p[0] ] ) && ! isset( $seen[ $p[0] ] ) ) {
			$seen[ $p[0] ] = 1;
			if ( ! isset( $p[1] ) || '0' !== $p[1] ) {
				$out[] = $p[0];
			}
		}
	}
	foreach ( array_keys( $labels ) as $k ) { // sections added in a later version appear at the end
		if ( ! isset( $seen[ $k ] ) ) {
			$out[] = $k;
		}
	}
	return $out;
}

add_action( 'customize_register', function ( $wp ) {
	$wp->add_panel( 'dinu_design', array( 'title' => __( 'Dinu: design & motion', 'dinu' ), 'priority' => 20 ) );
	$wp->add_section( 'dinu_colors', array( 'title' => __( 'Colours', 'dinu' ), 'panel' => 'dinu_design' ) );
	$wp->add_section( 'dinu_fonts', array( 'title' => __( 'Fonts', 'dinu' ), 'panel' => 'dinu_design', 'description' => __( 'Headlines, body text and the small mono labels. Leave empty to keep the bundled fonts (fastest).', 'dinu' ) ) );
	$wp->add_section( 'dinu_motion', array( 'title' => __( 'Motion', 'dinu' ), 'panel' => 'dinu_design' ) );
	$wp->add_section( 'dinu_sections', array( 'title' => __( 'Home sections', 'dinu' ), 'panel' => 'dinu_design', 'description' => __( 'Drag to reorder, untick to hide. The hero always comes first.', 'dinu' ) ) );

	if ( ! class_exists( 'Dinu_Sections_Control' ) ) {
		class Dinu_Sections_Control extends WP_Customize_Control {
			public $type = 'dinu_sections';
			public function render_content() {
				$labels = dinu_section_labels();
				$state  = array();
				foreach ( explode( ',', (string) $this->value() ) as $pair ) {
					$p = explode( ':', $pair );
					if ( isset( $labels[ $p[0] ] ) ) {
						$state[ $p[0] ] = ! isset( $p[1] ) || '0' !== $p[1];
					}
				}
				foreach ( $labels as $k => $l ) {
					if ( ! isset( $state[ $k ] ) ) {
						$state[ $k ] = true;
					}
				}
				echo '<ul class="dinu-sortable">';
				foreach ( $state as $k => $on ) {
					echo '<li data-key="' . esc_attr( $k ) . '"><span class="dashicons dashicons-menu"></span><label><input type="checkbox" ' . checked( $on, true, false ) . '> ' . esc_html( $labels[ $k ] ) . '</label></li>';
				}
				echo '</ul><input type="hidden" class="dinu-sections-value" ';
				$this->link();
				echo ' value="' . esc_attr( $this->value() ) . '">';
			}
		}
	}

	foreach ( dinu_mods() as $key => $m ) {
		list( $label, $default, $type, $section ) = $m;
		$sanitize = array(
			'color'    => 'sanitize_hex_color',
			'number'   => function ( $v ) { return 0 + (float) $v; },
			'checkbox' => function ( $v ) { return (bool) $v; },
			'text'     => 'sanitize_text_field',
			'sections' => function ( $v ) { return preg_replace( '/[^a-z:,01]/', '', (string) $v ); },
		);
		$wp->add_setting( $key, array( 'default' => $default, 'sanitize_callback' => $sanitize[ $type ], 'transport' => 'refresh' ) );
		$args = array( 'label' => $label, 'section' => $section, 'description' => isset( $m[4] ) ? $m[4] : '' );
		if ( 'color' === $type ) {
			$wp->add_control( new WP_Customize_Color_Control( $wp, $key, $args ) );
		} elseif ( 'sections' === $type ) {
			$wp->add_control( new Dinu_Sections_Control( $wp, $key, $args ) );
		} else {
			$args['type'] = $type;
			if ( 'number' === $type ) {
				$args['input_attrs'] = array( 'step' => 'any' );
			}
			$wp->add_control( $key, $args );
		}
	}
} );

add_action( 'customize_controls_enqueue_scripts', function () {
	wp_enqueue_script( 'dinu-customizer', DINU_URI . '/assets/js/customizer.js', array( 'jquery', 'jquery-ui-sortable', 'customize-controls' ), DINU_VERSION, true );
	wp_add_inline_style( 'customize-controls', '.dinu-sortable li{display:flex;gap:.5rem;align-items:center;background:#fff;border:1px solid #dcdcde;padding:.45rem .6rem;margin:0 0 .35rem;cursor:move}.dinu-sortable .dashicons{color:#8c8f94}' );
} );

/* "#E11D2E" -> "225,29,46" */
function dinu_rgb( $hex ) {
	$h = ltrim( (string) $hex, '#' );
	if ( 3 === strlen( $h ) ) {
		$h = $h[0] . $h[0] . $h[1] . $h[1] . $h[2] . $h[2];
	}
	return hexdec( substr( $h, 0, 2 ) ) . ',' . hexdec( substr( $h, 2, 2 ) ) . ',' . hexdec( substr( $h, 4, 2 ) );
}

/* the CSS variables and motion-related CSS that follow the settings */
function dinu_custom_css() {
	$c   = function ( $k ) { return sanitize_hex_color( dinu_mod( 'dinu_c_' . $k ) ) ?: dinu_mods()[ 'dinu_c_' . $k ][1]; };
	$css = ':root{--bg:' . $c( 'bg' ) . ';--panel:' . $c( 'panel' ) . ';--panel-rgb:' . dinu_rgb( $c( 'panel' ) )
		. ';--accent:' . $c( 'accent' ) . ';--accent-rgb:' . dinu_rgb( $c( 'accent' ) )
		. ';--glow:' . $c( 'glow' ) . ';--glow-rgb:' . dinu_rgb( $c( 'glow' ) )
		. ';--ember:' . $c( 'ember' ) . ';--ember-rgb:' . dinu_rgb( $c( 'ember' ) )
		. ';--accent-deep:' . $c( 'deep' ) . ';--deep-rgb:' . dinu_rgb( $c( 'deep' ) )
		. ';--tint:' . $c( 'tint' ) . ';--tint-rgb:' . dinu_rgb( $c( 'tint' ) )
		. ';--ink:' . $c( 'ink' ) . ';--soft:' . $c( 'soft' ) . ';--muted:' . $c( 'muted' ) . ';--dim:' . $c( 'dim' ) . ';';
	foreach ( array( 'display' => 'syne', 'body' => 'geist', 'mono' => 'jbmono' ) as $role => $var ) {
		$fam = trim( (string) dinu_mod( 'dinu_f_' . $role ) );
		if ( '' !== $fam ) {
			$css .= '--font-' . $var . ':"' . esc_attr( $fam ) . '";';
		}
	}
	$css .= '}';
	$m    = (float) dinu_mod( 'dinu_marquee_s' );
	if ( $m > 0 && 32.0 !== $m ) {
		$css .= '.marquee-track{animation-duration:' . $m . 's}.marquee.rev .marquee-track{animation-duration:' . ( $m + 6 ) . 's}';
	}
	$t = (int) dinu_mod( 'dinu_tst_ms' );
	if ( $t > 0 && 7000 !== $t ) {
		$css .= '.tst-tab.on .tst-prog::after{animation-duration:' . ( $t / 1000 ) . 's}';
	}
	if ( ! dinu_mod( 'dinu_grain' ) ) {
		$css .= 'body::after{display:none}';
	}
	if ( ! dinu_mod( 'dinu_orbs' ) ) {
		$css .= '.ambient,.drift{display:none}';
	}
	return $css;
}

/* Google Fonts stylesheet for any family typed in the Customizer */
function dinu_google_fonts_url() {
	$fams = array();
	/* 400 and 700 exist for nearly every family (asking for a weight a family lacks makes Google refuse the request) */
	foreach ( array( 'display' => '400;700', 'body' => '400;700', 'mono' => '400;700' ) as $role => $w ) {
		$f = trim( (string) dinu_mod( 'dinu_f_' . $role ) );
		if ( '' !== $f ) {
			$fams[] = 'family=' . str_replace( ' ', '+', preg_replace( '/[^A-Za-z0-9 ]/', '', $f ) ) . ':wght@' . $w;
		}
	}
	return $fams ? 'https://fonts.googleapis.com/css2?' . implode( '&', array_unique( $fams ) ) . '&display=swap' : '';
}
