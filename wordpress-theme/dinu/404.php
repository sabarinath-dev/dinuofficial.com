<?php
defined( 'ABSPATH' ) || exit;
status_header( 404 );
get_header();
?>
<main class="page nf" id="main">
	<?php dinu_page_hero( '404', dinu_opt( 'l_404_title' ), dinu_opt( 'l_404_text' ), array( home_url( '/' ), dinu_opt( 'l_404_back' ) ) ); ?>
</main>
<?php
get_footer();
