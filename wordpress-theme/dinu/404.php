<?php
defined( 'ABSPATH' ) || exit;
status_header( 404 );
get_header();
?>
<main class="page nf" id="main">
	<?php dinu_page_hero( '404', __( 'Page not found.', 'dinu' ), __( 'The page you were looking for has moved or never existed.', 'dinu' ), array( home_url( '/' ), __( 'Back home', 'dinu' ) ) ); ?>
</main>
<?php
get_footer();
