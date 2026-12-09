<?php
/* BLOG PREVIEW: the featured (sticky or newest) post and the next two */
defined( 'ABSPATH' ) || exit;
$dinu_ids = get_posts( array( 'numberposts' => 12, 'fields' => 'ids', 'ignore_sticky_posts' => true ) );
if ( ! $dinu_ids ) {
	return;
}
$dinu_feat = dinu_featured_post_id( $dinu_ids );
$dinu_rest = array_slice( array_values( array_diff( $dinu_ids, array( $dinu_feat ) ) ), 0, 2 );
?>
<section id="insights" class="sec">
	<div class="row-head">
		<?php dinu_head( dinu_opt( 'insights_eyebrow' ), dinu_opt( 'insights_title' ), true ); ?>
		<a href="<?php echo esc_url( dinu_blog_url() ); ?>" class="more-btn glass hov" data-reveal=""><span><?php echo esc_html( dinu_opt( 'insights_button' ) ); ?></span><span class="arr">↗</span></a>
	</div>
	<div class="blog-prev">
		<?php echo dinu_post_card( $dinu_feat, true ); // phpcs:ignore ?>
		<div class="blog-side"><?php foreach ( $dinu_rest as $dinu_i => $dinu_p ) { echo dinu_post_card( $dinu_p, false, $dinu_i + 1 ); } // phpcs:ignore ?></div>
	</div>
</section>
