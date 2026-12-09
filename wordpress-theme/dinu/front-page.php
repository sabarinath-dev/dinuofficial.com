<?php
/**
 * The home page: hero, then the sections in the order set in Customizer > Home sections.
 * Each section is template-parts/home/<name>.php.
 */
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main">
	<?php
	get_template_part( 'template-parts/home/hero' );
	foreach ( dinu_sections() as $dinu_section ) {
		get_template_part( 'template-parts/home/' . $dinu_section );
	}
	?>
</main>
<?php
get_footer();
