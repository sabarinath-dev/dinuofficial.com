<?php
/**
 * Any other page (privacy policy, etc.): page hero and the page content in the article layout.
 */
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
?>
<main class="page pg-plain" id="main">
	<article class="art">
		<?php dinu_page_hero( get_bloginfo( 'name' ), get_the_title(), has_excerpt() ? get_the_excerpt() : '' ); ?>
		<div class="art-body" id="artBody"><?php the_content(); ?></div>
	</article>
</main>
<?php
get_footer();
