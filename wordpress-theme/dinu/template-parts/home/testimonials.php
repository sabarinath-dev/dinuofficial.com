<?php
/* TESTIMONIALS: auto-advancing quotes (assets/js/app.js) */
defined( 'ABSPATH' ) || exit;
$dinu_list = dinu_items( 'dinu_testimonial' );
if ( ! $dinu_list ) {
	return;
}
$dinu_n = count( $dinu_list );
$dinu_t = $dinu_list[0];
$dinu_json = array_map( function ( $t ) { return array( 'quote' => $t['quote'], 'hl' => $t['hl'], 'name' => $t['title'], 'role' => $t['role'], 'img' => dinu_img( $t['img'], 'thumbnail' ) ); }, $dinu_list );
?>
<section id="testimonials" class="sec">
	<?php dinu_head( dinu_opt( 'testimonials_eyebrow' ), dinu_opt( 'testimonials_title' ) ); ?>
	<div class="tst glass" data-reveal=""<?php echo dinu_d( '.1s' ); // phpcs:ignore ?>>
		<span class="tst-mark" aria-hidden="true">&ldquo;</span>
		<div class="tst-count"><span class="cur">01</span> / <?php echo esc_html( dinu_pad( $dinu_n ) ); ?></div>
		<blockquote class="tst-q"><?php echo dinu_words( $dinu_t['quote'], $dinu_t['hl'] ); // phpcs:ignore ?></blockquote>
		<div class="tst-who"><?php echo dinu_avatar( $dinu_t ); // phpcs:ignore ?><span><b><?php echo esc_html( $dinu_t['title'] ); ?></b><small><?php echo esc_html( $dinu_t['role'] ); ?></small></span></div>
		<div class="tst-ctrl">
			<div class="tst-tabs" role="tablist">
				<?php foreach ( $dinu_list as $dinu_k => $dinu_x ) : ?>
					<button role="tab" aria-selected="<?php echo 0 === $dinu_k ? 'true' : 'false'; ?>" aria-label="<?php echo esc_attr( $dinu_x['title'] ); ?>" class="tst-tab<?php echo 0 === $dinu_k ? ' on' : ''; ?>"><?php echo dinu_avatar( $dinu_x, true ); // phpcs:ignore ?><i class="tst-prog" style="animation-play-state:running"></i></button>
				<?php endforeach; ?>
			</div>
			<div class="tst-btns">
				<button class="chip rnd" aria-label="<?php echo esc_attr( dinu_opt( 'l_prev' ) ); ?>"><?php echo dinu_arrow_right(); // phpcs:ignore ?></button>
				<button class="chip rnd" aria-label="<?php echo esc_attr( dinu_opt( 'l_next' ) ); ?>"><?php echo dinu_arrow_right(); // phpcs:ignore ?></button>
			</div>
		</div>
		<script type="application/json" id="tstData"><?php echo wp_json_encode( $dinu_json, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE ); ?></script>
	</div>
</section>
