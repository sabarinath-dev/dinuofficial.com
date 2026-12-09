<?php
/* STATS: hidden while the list in Dinu Site > Home page text is empty */
defined( 'ABSPATH' ) || exit;
$dinu_stats = dinu_list( dinu_opt( 'stats' ) );
if ( ! $dinu_stats ) {
	return;
}
?>
<section id="stats" class="sec">
	<p class="stats-title" data-reveal=""><?php echo esc_html( dinu_opt( 'stats_title' ) ); ?></p>
	<div class="stats glass" data-reveal=""<?php echo dinu_d( '.1s' ); // phpcs:ignore ?>>
		<?php foreach ( $dinu_stats as $dinu_s ) : $dinu_s = array_pad( (array) $dinu_s, 3, '' ); ?>
			<div class="stat">
				<div class="stat-light"></div>
				<div class="stat-fig"><span data-count="<?php echo esc_attr( (float) $dinu_s[0] ); ?>">0</span><span class="stat-suf"><?php echo esc_html( $dinu_s[1] ); ?></span></div>
				<div class="stat-line"></div><div class="stat-label"><?php echo esc_html( $dinu_s[2] ); ?></div>
			</div>
		<?php endforeach; ?>
	</div>
</section>
