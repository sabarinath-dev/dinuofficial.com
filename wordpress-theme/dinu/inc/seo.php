<?php
/**
 * SEO: titles, descriptions, canonical links, robots, Open Graph / Twitter previews, site verification,
 * and schema.org JSON-LD (Person, ProfessionalService, WebSite, FAQPage, Blog, BlogPosting, ContactPage,
 * BreadcrumbList). The same output as lib/seo.js in the Next.js site.
 *
 * Dinu Site > SEO > "Theme SEO output":
 *   auto (default)  full output, unless Yoast SEO or Rank Math is active; then only the local business
 *                   and FAQ data (the plugin handles titles, descriptions, previews and its own schema)
 *   on / off        always full / nothing
 */
defined( 'ABSPATH' ) || exit;

function dinu_seo_plugin() {
	return defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}
/* 'full', 'schema' (local business + FAQ only) or 'off' */
function dinu_seo_level() {
	$m = dinu_opt( 'seo_mode' );
	if ( 'off' === $m ) {
		return 'off';
	}
	if ( 'on' === $m ) {
		return 'full';
	}
	return dinu_seo_plugin() ? 'schema' : 'full';
}
function dinu_is_contact_page() {
	return is_page_template( 'page-templates/contact.php' );
}

/* ---------- per post / page SEO box (used when the theme does the SEO) ---------- */
add_action( 'add_meta_boxes', function () {
	if ( 'full' !== dinu_seo_level() ) {
		return;
	}
	foreach ( array( 'post', 'page', 'dinu_project' ) as $t ) {
		add_meta_box( 'dinu_seo', __( 'SEO', 'dinu' ), 'dinu_seo_box', $t, 'normal', 'low' );
	}
} );
function dinu_seo_box( $post ) {
	wp_nonce_field( 'dinu_seo_' . $post->ID, 'dinu_seo_nonce' );
	$t = get_post_meta( $post->ID, '_dinu_seo_title', true );
	$d = get_post_meta( $post->ID, '_dinu_seo_desc', true );
	$n = get_post_meta( $post->ID, '_dinu_seo_noindex', true );
	echo '<p><label for="dinu_seo_title"><b>' . esc_html__( 'Title in search results', 'dinu' ) . '</b></label><input class="widefat" id="dinu_seo_title" name="dinu_seo_title" value="' . esc_attr( $t ) . '" placeholder="' . esc_attr( get_the_title( $post ) ) . '"><span class="description">' . esc_html__( 'Empty = the post title. The site name is added after it. About 60 characters.', 'dinu' ) . '</span></p>';
	echo '<p><label for="dinu_seo_desc"><b>' . esc_html__( 'Description in search results', 'dinu' ) . '</b></label><textarea class="widefat" rows="2" id="dinu_seo_desc" name="dinu_seo_desc" placeholder="' . esc_attr( wp_strip_all_tags( get_the_excerpt( $post ) ) ) . '">' . esc_textarea( $d ) . '</textarea><span class="description">' . esc_html__( 'Empty = the excerpt. About 155 characters.', 'dinu' ) . '</span></p>';
	echo '<p><label><input type="checkbox" name="dinu_seo_noindex" value="1" ' . checked( (bool) $n, true, false ) . '> ' . esc_html__( 'Keep this out of search engines (noindex)', 'dinu' ) . '</label></p>';
}
add_action( 'save_post', function ( $id ) {
	if ( ! isset( $_POST['dinu_seo_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['dinu_seo_nonce'] ) ), 'dinu_seo_' . $id ) || ! current_user_can( 'edit_post', $id ) ) {
		return;
	}
	update_post_meta( $id, '_dinu_seo_title', sanitize_text_field( wp_unslash( isset( $_POST['dinu_seo_title'] ) ? $_POST['dinu_seo_title'] : '' ) ) );
	update_post_meta( $id, '_dinu_seo_desc', sanitize_textarea_field( wp_unslash( isset( $_POST['dinu_seo_desc'] ) ? $_POST['dinu_seo_desc'] : '' ) ) );
	update_post_meta( $id, '_dinu_seo_noindex', empty( $_POST['dinu_seo_noindex'] ) ? '' : '1' );
} );

/* ---------- what each page is called and how it is described ---------- */
function dinu_seo_title() {
	if ( is_front_page() ) {
		return array( dinu_opt( 'seo_title' ), true );
	}
	if ( is_home() ) {
		return array( dinu_opt( 'blog_seo_title' ), false );
	}
	if ( is_singular() ) {
		$t = get_post_meta( get_queried_object_id(), '_dinu_seo_title', true );
		if ( $t ) {
			return array( $t, false );
		}
		if ( dinu_is_contact_page() ) {
			return array( sprintf( __( 'Contact a Digital Marketer in %s', 'dinu' ), dinu_city_short() ), false );
		}
	}
	if ( is_post_type_archive( 'dinu_project' ) ) {
		return array( __( 'Work', 'dinu' ), false );
	}
	return array( '', false );
}
function dinu_seo_description() {
	if ( is_front_page() ) {
		return dinu_opt( 'seo_description' );
	}
	if ( is_home() ) {
		return dinu_opt( 'blog_intro' );
	}
	if ( is_singular() ) {
		$id = get_queried_object_id();
		$d  = get_post_meta( $id, '_dinu_seo_desc', true );
		if ( $d ) {
			return $d;
		}
		if ( dinu_is_contact_page() ) {
			return sprintf( __( 'Talk to %s about SEO, social media, content or Google Ads for your business. Send an enquiry by WhatsApp, email or phone.', 'dinu' ), dinu_name_cased() );
		}
		if ( is_singular( 'dinu_project' ) ) {
			return (string) get_post_meta( $id, '_dinu_summary', true );
		}
		$e = has_excerpt( $id ) ? get_the_excerpt( $id ) : '';
		if ( $e ) {
			return wp_strip_all_tags( $e );
		}
	}
	if ( is_category() && category_description() ) {
		return wp_strip_all_tags( category_description() );
	}
	return dinu_opt( 'seo_description' );
}
function dinu_seo_canonical() {
	if ( is_front_page() ) {
		return home_url( '/' );
	}
	if ( is_home() ) {
		return dinu_blog_url();
	}
	if ( is_singular() ) {
		return get_permalink( get_queried_object_id() );
	}
	if ( is_post_type_archive() ) {
		return get_post_type_archive_link( get_query_var( 'post_type' ) );
	}
	if ( is_category() || is_tag() || is_tax() ) {
		return get_term_link( get_queried_object() );
	}
	return '';
}
function dinu_seo_image() {
	if ( is_singular() && has_post_thumbnail( get_queried_object_id() ) ) {
		$id = get_post_thumbnail_id( get_queried_object_id() );
		$s  = wp_get_attachment_image_src( $id, 'full' );
		return array( $s[0], $s[1], $s[2], get_post_meta( $id, '_wp_attachment_image_alt', true ) );
	}
	if ( is_singular( 'dinu_project' ) ) {
		return array( dinu_img( get_post_meta( get_queried_object_id(), '_dinu_img', true ) ), 0, 0, '' );
	}
	$v = dinu_opt( 'share_image' );
	return array( dinu_img( $v ), 1200, 630, sprintf( '%s, %s in %s', dinu_name_cased(), mb_strtolower( dinu_opt( 'job_title' ) ), dinu_opt( 'city_alt' ) ) );
}

/* ---------- <title> ---------- */
add_filter( 'document_title_separator', function ( $s ) {
	return 'full' === dinu_seo_level() ? dinu_opt( 'seo_separator' ) : $s;
} );
add_filter( 'pre_get_document_title', function ( $t ) {
	if ( 'full' !== dinu_seo_level() ) {
		return $t;
	}
	list( $title, $absolute ) = dinu_seo_title();
	if ( $title && $absolute ) {
		return $title;
	}
	return $t;
} );
add_filter( 'document_title_parts', function ( $parts ) {
	if ( 'full' !== dinu_seo_level() ) {
		return $parts;
	}
	list( $title ) = dinu_seo_title();
	if ( $title ) {
		$parts['title'] = $title;
	}
	$parts['site'] = dinu_name_cased();
	unset( $parts['tagline'] );
	return $parts;
} );

/* ---------- robots ---------- */
add_filter( 'wp_robots', function ( $r ) {
	if ( 'full' !== dinu_seo_level() ) {
		return $r;
	}
	if ( ( is_singular() && get_post_meta( get_queried_object_id(), '_dinu_seo_noindex', true ) ) || is_search() || is_404() ) {
		$r['noindex'] = true;
		unset( $r['max-image-preview'] );
	} else {
		$r['max-image-preview'] = 'large';
		$r['max-snippet']       = '-1';
		$r['max-video-preview'] = '-1';
	}
	return $r;
} );
add_filter( 'robots_txt', function ( $txt ) {
	if ( 'full' === dinu_seo_level() ) {
		$path = wp_parse_url( DINU_URI . '/ability-card/', PHP_URL_PATH );
		$txt  = preg_replace( '/^(User-agent: \*\s*)$/mi', "$1\nDisallow: " . $path, $txt, 1 );
	}
	return $txt;
}, 20 );

/* ---------- head tags ---------- */
add_action( 'wp', function () {
	if ( 'full' === dinu_seo_level() ) {
		remove_action( 'wp_head', 'rel_canonical' );
	}
} );
add_action( 'wp_head', function () {
	$level = dinu_seo_level();
	if ( 'off' === $level ) {
		return;
	}
	if ( 'full' === $level ) {
		$desc  = trim( preg_replace( '/\s+/', ' ', (string) dinu_seo_description() ) );
		$canon = dinu_seo_canonical();
		$title = wp_get_document_title();
		list( $img, $w, $h, $alt ) = dinu_seo_image();
		$art   = is_singular( 'post' );
		$m     = array();
		if ( $desc ) {
			$m[] = '<meta name="description" content="' . esc_attr( $desc ) . '">';
		}
		if ( $canon && ! is_wp_error( $canon ) ) {
			$m[] = '<link rel="canonical" href="' . esc_url( $canon ) . '">';
		}
		foreach ( array( 'google' => 'google-site-verification', 'bing' => 'msvalidate.01' ) as $k => $name ) {
			$v = trim( (string) dinu_opt( $k . '_verification' ) );
			if ( $v ) {
				$m[] = '<meta name="' . $name . '" content="' . esc_attr( $v ) . '">';
			}
		}
		$og = array(
			'og:type'        => $art ? 'article' : 'website',
			'og:url'         => is_wp_error( $canon ) ? '' : $canon,
			'og:site_name'   => dinu_name_cased(),
			'og:locale'      => str_replace( '-', '_', get_bloginfo( 'language' ) ),
			'og:title'       => $title,
			'og:description' => $desc,
			'og:image'       => $img,
			'og:image:width' => $w ? $w : '',
			'og:image:height' => $h ? $h : '',
			'og:image:alt'   => $alt ? $alt : $title,
		);
		if ( $art ) {
			$og['article:published_time'] = get_the_date( 'c', get_queried_object_id() );
			$og['article:modified_time']  = get_the_modified_date( 'c', get_queried_object_id() );
			$og['article:section']        = dinu_post_cat( get_queried_object_id() );
			$og['article:author']         = home_url( '/' );
		}
		foreach ( $og as $p => $v ) {
			if ( '' !== (string) $v ) {
				$m[] = '<meta property="' . esc_attr( $p ) . '" content="' . esc_attr( $v ) . '">';
			}
		}
		foreach ( array( 'twitter:card' => 'summary_large_image', 'twitter:title' => $title, 'twitter:description' => $desc, 'twitter:image' => $img ) as $p => $v ) {
			if ( $v ) {
				$m[] = '<meta name="' . esc_attr( $p ) . '" content="' . esc_attr( $v ) . '">';
			}
		}
		echo "\n<!-- Dinu theme SEO -->\n" . implode( "\n", $m ) . "\n"; // phpcs:ignore -- escaped above
	}
	$graph = dinu_schema_graph( $level );
	if ( $graph ) {
		echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG ) . "</script>\n";
	}
}, 3 );

/* ---------- schema.org ---------- */
function dinu_schema_graph( $level ) {
	$home  = home_url( '/' );
	$id    = array( 'person' => $home . '#person', 'business' => $home . '#business', 'website' => $home . '#website' );
	$name  = dinu_name_cased();
	$city  = array( '@type' => 'City', 'name' => dinu_opt( 'city' ), 'alternateName' => dinu_opt( 'city_alt' ) );
	$addr  = array( '@type' => 'PostalAddress', 'addressLocality' => dinu_opt( 'city' ), 'addressRegion' => dinu_opt( 'region' ), 'addressCountry' => dinu_opt( 'country' ) );
	$same  = array_values( array_filter( array_map( function ( $s ) { $s = array_pad( (array) $s, 3, '' ); return $s[2]; }, dinu_list( dinu_opt( 'socials' ) ) ) ) );
	$pills = dinu_list( dinu_opt( 'pills' ) );
	$photo = dinu_img( dinu_opt( 'portrait' ) );
	$g     = array();

	if ( dinu_opt( 'schema_business' ) ) {
		$person = array(
			'@type' => 'Person', '@id' => $id['person'], 'name' => $name, 'alternateName' => dinu_opt( 'short_name' ), 'url' => $home,
			'jobTitle' => dinu_opt( 'job_title' ), 'description' => dinu_opt( 'bio' ), 'image' => $photo,
			'email' => 'mailto:' . dinu_opt( 'email' ), 'telephone' => dinu_opt( 'phone_tel' ), 'address' => $addr, 'homeLocation' => $city,
			'knowsAbout' => $pills, 'sameAs' => $same, 'worksFor' => array( '@id' => $id['business'] ),
		);
		if ( dinu_opt( 'training' ) ) {
			$person['alumniOf'] = array( '@type' => 'EducationalOrganization', 'name' => dinu_opt( 'training' ) );
		}
		$g[] = $person;
		$g[] = array(
			'@type' => 'ProfessionalService', '@id' => $id['business'], 'name' => $name, 'url' => $home, 'description' => dinu_opt( 'seo_description' ),
			'image' => $photo, 'logo' => dinu_img( dinu_opt( 'apple_icon' ) ), 'telephone' => dinu_opt( 'phone_tel' ), 'email' => dinu_opt( 'email' ), 'address' => $addr,
			'areaServed' => array( $city, array( '@type' => 'State', 'name' => dinu_opt( 'region' ) ), array( '@type' => 'Country', 'name' => dinu_opt( 'country_name' ) ) ),
			'founder' => array( '@id' => $id['person'] ), 'sameAs' => $same, 'knowsAbout' => $pills,
			'hasOfferCatalog' => array(
				'@type' => 'OfferCatalog', 'name' => 'Digital marketing services',
				'itemListElement' => array_map( function ( $s ) use ( $id, $city ) {
					return array( '@type' => 'Offer', 'itemOffered' => array( '@type' => 'Service', 'name' => $s['title'], 'description' => $s['desc'], 'provider' => array( '@id' => $id['business'] ), 'areaServed' => $city ) );
				}, dinu_items( 'dinu_service' ) ),
			),
		);
	}
	if ( is_front_page() && dinu_opt( 'schema_faq' ) ) {
		$g[] = array( '@type' => 'FAQPage', 'mainEntity' => array_map( function ( $f ) {
			return array( '@type' => 'Question', 'name' => $f['title'], 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $f['a'] ) );
		}, dinu_items( 'dinu_faq' ) ) );
	}
	if ( 'full' !== $level ) {
		return $g;
	}

	$lang = get_bloginfo( 'language' );
	$g[]  = array( '@type' => 'WebSite', '@id' => $id['website'], 'url' => $home, 'name' => $name, 'description' => dinu_opt( 'seo_description' ), 'inLanguage' => $lang, 'publisher' => array( '@id' => $id['person'] ) );
	$crumb = function ( $trail ) {
		$items = array();
		foreach ( $trail as $i => $t ) {
			$items[] = array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => $t[0], 'item' => $t[1] );
		}
		return array( '@type' => 'BreadcrumbList', 'itemListElement' => $items );
	};
	$blog_name = wp_strip_all_tags( dinu_opt( 'insights_title' ) ? rtrim( dinu_opt( 'insights_title' ), '.' ) : 'Blog' );
	if ( is_home() ) {
		$posts = array();
		foreach ( $GLOBALS['wp_query']->posts as $p ) {
			$posts[] = array( '@type' => 'BlogPosting', 'headline' => get_the_title( $p ), 'url' => get_permalink( $p ), 'datePublished' => get_the_date( 'Y-m-d', $p ) );
		}
		$g[] = array( '@type' => 'Blog', '@id' => dinu_blog_url() . '#blog', 'url' => dinu_blog_url(), 'name' => $name . ' · ' . $blog_name, 'inLanguage' => $lang, 'publisher' => array( '@id' => $id['person'] ), 'blogPost' => $posts );
		$g[] = $crumb( array( array( 'Home', $home ), array( $blog_name, dinu_blog_url() ) ) );
	} elseif ( is_singular( 'post' ) ) {
		$p     = get_queried_object();
		$url   = get_permalink( $p );
		$thumb = get_the_post_thumbnail_url( $p, 'full' );
		$g[]   = array_filter( array(
			'@type' => 'BlogPosting', '@id' => $url . '#article', 'mainEntityOfPage' => $url, 'url' => $url, 'headline' => get_the_title( $p ),
			'description' => wp_strip_all_tags( get_the_excerpt( $p ) ), 'image' => $thumb ? array( $thumb ) : null,
			'datePublished' => get_the_date( 'c', $p ), 'dateModified' => get_the_modified_date( 'c', $p ), 'inLanguage' => $lang,
			'articleSection' => dinu_post_cat( $p ), 'wordCount' => str_word_count( wp_strip_all_tags( $p->post_content ) ),
			'author' => array( '@id' => $id['person'], '@type' => 'Person', 'name' => $name, 'url' => $home ), 'publisher' => array( '@id' => $id['person'] ), 'isPartOf' => array( '@id' => $id['website'] ),
		) );
		$g[] = $crumb( array( array( 'Home', $home ), array( $blog_name, dinu_blog_url() ), array( get_the_title( $p ), $url ) ) );
	} elseif ( dinu_is_contact_page() ) {
		$url = get_permalink();
		$g[] = array( '@type' => 'ContactPage', '@id' => $url . '#page', 'url' => $url, 'name' => 'Contact ' . $name, 'about' => array( '@id' => $id['business'] ) );
		$g[] = $crumb( array( array( 'Home', $home ), array( get_the_title(), $url ) ) );
	} elseif ( is_page() && ! is_front_page() ) {
		$g[] = $crumb( array( array( 'Home', $home ), array( get_the_title(), get_permalink() ) ) );
	}
	return $g;
}

/* the author archive and the users sitemap add nothing on a one-person site */
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );
