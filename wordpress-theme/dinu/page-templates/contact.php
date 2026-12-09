<?php
/**
 * Template Name: Contact
 * The contact page: details, enquiry form and the first questions of the FAQ.
 */
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main class="page" id="main">
	<?php dinu_page_hero( dinu_opt( 'cpage_eyebrow' ), dinu_opt( 'cpage_title' ), dinu_opt( 'cpage_intro' ) ); ?>
	<section class="sec pt0" id="contact">
		<div class="contact-grid">
			<?php dinu_contact_details(); ?>
			<div class="rel"><div class="halo"></div><div class="form-card glass" data-reveal=""<?php echo dinu_d( '.1s' ); // phpcs:ignore ?>><?php dinu_contact_form(); ?></div></div>
		</div>
	</section>
	<?php dinu_faq( (int) dinu_opt( 'cpage_faq' ) ); ?>
</main>
<?php
get_footer();
