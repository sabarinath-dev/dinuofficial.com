<?php
/* PROCESS: a timeline whose red line draws as you scroll */
defined( 'ABSPATH' ) || exit;
?>
<section id="process" class="sec">
	<?php dinu_head( dinu_opt( 'process_eyebrow' ), dinu_opt( 'process_title' ) ); ?>
	<div class="proc" data-proc="">
		<div class="proc-track"><i></i></div>
		<?php foreach ( dinu_items( 'dinu_process' ) as $dinu_i => $dinu_s ) : ?>
			<div class="step" data-reveal=""<?php echo dinu_delay( $dinu_i, .12 ); // phpcs:ignore ?>>
				<span class="node"><b><?php echo esc_html( dinu_pad( $dinu_i + 1 ) ); ?></b></span>
				<div class="step-card glass card"><span class="spot"></span>
					<div class="step-top"><span class="step-k"><?php echo esc_html( dinu_opt( 'process_step' ) . ' ' . dinu_pad( $dinu_i + 1 ) ); ?></span><span class="chip step-t"><?php echo esc_html( $dinu_s['time'] ); ?></span></div>
					<h3><?php echo esc_html( $dinu_s['title'] ); ?></h3>
					<p><?php echo esc_html( $dinu_s['text'] ); ?></p>
					<ul><?php foreach ( (array) $dinu_s['gets'] as $dinu_g ) : ?><li><?php echo esc_html( $dinu_g ); ?></li><?php endforeach; ?></ul>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
</section>
