<?php
/* WHY WORK WITH ME */
defined( 'ABSPATH' ) || exit;
$dinu_points = dinu_items( 'dinu_why' );
?>
<section id="why" class="sec">
	<div class="why-grid">
		<div class="why-side">
			<?php dinu_head( dinu_opt( 'why_eyebrow' ), dinu_opt( 'why_title' ), true ); ?>
			<p class="why-intro" data-reveal=""<?php echo dinu_d( '.2s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'why_intro' ) ); ?></p>
			<a href="#process" class="text-link" data-reveal=""<?php echo dinu_d( '.28s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'why_link' ) ); ?> <?php echo dinu_arrow_right(); // phpcs:ignore ?></a>
		</div>
		<ol class="why-list focus-blur">
			<?php foreach ( $dinu_points as $dinu_i => $dinu_p ) : ?>
				<li class="why glass card" data-reveal=""<?php echo dinu_delay( $dinu_i, .08 ); // phpcs:ignore ?>><span class="spot"></span>
					<span class="why-n" aria-hidden="true"><?php echo esc_html( dinu_pad( $dinu_i + 1 ) ); ?></span>
					<div><h3><?php echo esc_html( $dinu_p['title'] ); ?></h3><p><?php echo esc_html( $dinu_p['text'] ); ?></p></div>
					<span class="why-bar"></span>
				</li>
			<?php endforeach; ?>
		</ol>
	</div>
</section>
