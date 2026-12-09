<?php
/**
 * An article: hero, cover, the post body, closing box, three related posts (same category first).
 */
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$dinu_id    = get_the_ID();
$dinu_cat   = dinu_post_cat();
$dinu_thumb = get_post_thumbnail_id();
$dinu_meta  = '<div class="art-meta" data-hero=""><span class="av">' . esc_html( mb_substr( dinu_opt( 'short_name' ), 0, 1 ) ) . '</span><span><a href="' . esc_url( home_url( '/#about' ) ) . '" rel="author"><b>' . esc_html( dinu_opt( 'name' ) ) . '</b></a><small><time datetime="' . esc_attr( get_the_date( 'c' ) ) . '">' . esc_html( dinu_date( get_post_time( 'U' ) ) ) . '</time> · ' . esc_html( dinu_read_time() . ' ' . dinu_opt( 'read_suffix' ) ) . '</small></span></div>';
$dinu_rel   = get_posts( array( 'numberposts' => 20, 'post__not_in' => array( $dinu_id ), 'fields' => 'ids', 'ignore_sticky_posts' => true ) );
usort( $dinu_rel, function ( $a, $b ) use ( $dinu_cat ) { return ( dinu_post_cat( $b ) === $dinu_cat ) - ( dinu_post_cat( $a ) === $dinu_cat ); } );
$dinu_rel = array_slice( $dinu_rel, 0, 3 );
?>
<main class="page" id="main">
	<article class="art">
		<div class="read-bar"><i id="readBar"></i></div>
		<?php dinu_page_hero( $dinu_cat, get_the_title(), '', array( dinu_blog_url(), dinu_opt( 'back_label' ) ), $dinu_meta ); ?>
		<?php if ( $dinu_thumb ) : ?>
			<div class="cs-cover" data-reveal=""><div class="cs-cover-in glass"><div class="cs-img" data-parallax=".1"><?php echo wp_get_attachment_image( $dinu_thumb, 'full', false, array( 'sizes' => '(max-width: 1280px) 92vw, 1200px', 'fetchpriority' => 'high', 'loading' => 'eager', 'decoding' => 'async' ) ); ?></div></div></div>
		<?php endif; ?>
		<div class="art-body" id="artBody">
			<?php if ( has_excerpt() ) : ?><p class="art-lead" data-reveal=""><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
			<?php the_content(); ?>
			<div class="art-end glass" data-reveal="">
				<p><?php echo esc_html( dinu_opt( 'article_cta' ) ); ?></p>
				<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="talk-btn btn-red"><?php echo esc_html( dinu_opt( 'article_cta_button' ) ); ?></a>
			</div>
		</div>
		<?php if ( $dinu_rel ) : ?>
			<section class="sec">
				<div class="row-head"><div class="head head-l"><span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'related_eyebrow' ) ); ?></span><h2 class="h2 sm" data-reveal=""><?php echo esc_html( dinu_opt( 'related_title' ) ); ?></h2></div></div>
				<div class="blog-grid"><?php foreach ( $dinu_rel as $dinu_i => $dinu_r ) { echo dinu_post_card( $dinu_r, false, $dinu_i ); } // phpcs:ignore ?></div>
			</section>
		<?php endif; ?>
	</article>
</main>
<?php
get_footer();
