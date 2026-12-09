<?php
/**
 * Fallback for archives and search: a page hero and a grid of post cards.
 */
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main class="page" id="main">
	<?php dinu_page_hero( dinu_opt( 'blog_eyebrow' ), wp_strip_all_tags( get_the_archive_title() ?: dinu_opt( 'blog_title' ) ), wp_strip_all_tags( get_the_archive_description() ) ); ?>
	<section class="sec pt0">
		<div class="blog-grid">
			<?php $dinu_i = 0; while ( have_posts() ) { the_post(); echo dinu_post_card( get_the_ID(), false, $dinu_i++ % 3 ); } // phpcs:ignore ?>
		</div>
		<?php the_posts_pagination(); ?>
	</section>
</main>
<?php
get_footer();
