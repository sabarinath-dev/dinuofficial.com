<?php
/* CONTACT: details card + enquiry form */
defined( 'ABSPATH' ) || exit;
?>
<section id="contact" class="sec">
	<?php dinu_head( dinu_opt( 'contact_eyebrow' ), dinu_opt( 'contact_title' ) ); ?>
	<div class="contact-grid">
		<?php dinu_contact_details(); ?>
		<div class="rel">
			<div class="halo"></div>
			<div class="form-card glass lift" data-reveal=""<?php echo dinu_d( '.1s' ); // phpcs:ignore ?>><?php dinu_contact_form(); ?></div>
		</div>
	</div>
</section>
