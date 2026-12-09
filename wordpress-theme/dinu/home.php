<?php
/**
 * The blog ("Insights"): category filter, featured post, grid. All posts are on one page
 * (Dinu Site > Blog sets how many); the filter works in the browser (assets/js/app.js).
 */
defined( 'ABSPATH' ) || exit;
get_header();
$dinu_ids  = wp_list_pluck( $GLOBALS['wp_query']->posts, 'ID' );
$dinu_feat = dinu_featured_post_id( $dinu_ids );
$dinu_cats = array();
foreach ( $dinu_ids as $dinu_id ) {
	$dinu_c = dinu_post_cat( $dinu_id );
	$dinu_cats[ $dinu_c ] = isset( $dinu_cats[ $dinu_c ] ) ? $dinu_cats[ $dinu_c ] + 1 : 1;
}
?>
<main class="page" id="main">
	<?php dinu_page_hero( dinu_opt( 'blog_eyebrow' ), dinu_opt( 'blog_title' ), dinu_opt( 'blog_intro' ) ); ?>
	<section class="sec pt0">
		<?php if ( $dinu_ids ) : ?>
			<div class="filters" data-reveal="" role="tablist">
				<button role="tab" aria-selected="true" class="chip flt on" data-cat="*"><?php echo esc_html( dinu_opt( 'blog_all' ) ); ?><small><?php echo count( $dinu_ids ); ?></small></button>
				<?php foreach ( $dinu_cats as $dinu_c => $dinu_n ) : ?>
					<button role="tab" aria-selected="false" class="chip flt" data-cat="<?php echo esc_attr( $dinu_c ); ?>"><?php echo esc_html( $dinu_c ); ?><small><?php echo (int) $dinu_n; ?></small></button>
				<?php endforeach; ?>
			</div>
			<div class="blog-list">
				<?php echo dinu_post_card( $dinu_feat, true ); // phpcs:ignore ?>
				<div class="blog-grid">
					<?php
					$dinu_i = 0;
					foreach ( $dinu_ids as $dinu_id ) {
						if ( $dinu_id !== $dinu_feat ) {
							echo dinu_post_card( $dinu_id, false, $dinu_i++ % 3 ); // phpcs:ignore
						}
					}
					?>
				</div>
			</div>
			<?php foreach ( $dinu_ids as $dinu_id ) : /* card markup the filter rebuilds the list from */ ?>
				<template class="post-tpl" data-id="<?php echo (int) $dinu_id; ?>" data-cat="<?php echo esc_attr( dinu_post_cat( $dinu_id ) ); ?>" data-featured="<?php echo $dinu_id === $dinu_feat ? '1' : '0'; ?>" data-big="<?php echo esc_attr( dinu_post_card( $dinu_id, true ) ); ?>"><?php echo dinu_post_card( $dinu_id, false, 0, '0s' ); // phpcs:ignore ?></template>
			<?php endforeach; ?>
		<?php else : ?>
			<p class="pg-intro"><?php echo esc_html( dinu_opt( 'l_no_posts' ) ); ?></p>
		<?php endif; ?>
	</section>
</main>
<?php
get_footer();
