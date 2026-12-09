<?php
/* TOOLS: two marquee rows, with a status on each chip */
defined( 'ABSPATH' ) || exit;
$dinu_tools  = dinu_items( 'dinu_tool' );
$dinu_half   = (int) ceil( count( $dinu_tools ) / 2 );
$dinu_status = dinu_tool_status();
$dinu_row    = function ( $list ) use ( $dinu_status ) {
	foreach ( array_merge( $list, $list ) as $t ) {
		echo '<div class="tool chip"><img class="ic logo" src="' . esc_url( dinu_img( $t['logo'], 'thumbnail' ) ) . '" alt="" loading="lazy">' . esc_html( $t['title'] );
		if ( $t['status'] ) {
			echo '<span class="t-st ' . esc_attr( $t['status'] ) . '"><i></i>' . esc_html( isset( $dinu_status[ $t['status'] ] ) ? $dinu_status[ $t['status'] ]['label'] : '' ) . '</span>';
		}
		echo '</div>';
	}
};
?>
<section id="toolkit" class="sec">
	<div class="ab-cta" data-reveal="">
		<p><?php echo esc_html( dinu_opt( 'toolkit_cta' ) ); ?></p>
		<?php dinu_ability_button( 'glass hov', dinu_opt( 'toolkit_button' ) ); ?>
	</div>
	<div class="toolkit">
		<span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'tools_eyebrow' ) ); ?></span>
		<h3 data-reveal=""<?php echo dinu_d( '.08s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'tools_title' ) ); ?></h3>
		<div class="marquee" data-reveal=""<?php echo dinu_d( '.16s' ); // phpcs:ignore ?>><div class="marquee-track"><?php $dinu_row( array_slice( $dinu_tools, 0, $dinu_half ) ); ?></div></div>
		<div class="marquee rev" data-reveal=""<?php echo dinu_d( '.22s' ); // phpcs:ignore ?>><div class="marquee-track"><?php $dinu_row( array_slice( $dinu_tools, $dinu_half ) ); ?></div></div>
		<div class="t-legend" data-reveal=""<?php echo dinu_d( '.28s' ); // phpcs:ignore ?>>
			<?php foreach ( $dinu_status as $dinu_k => $dinu_v ) : ?>
				<span class="t-st <?php echo esc_attr( $dinu_k ); ?>"><i></i><?php echo esc_html( $dinu_v['label'] ); ?><small><?php echo esc_html( $dinu_v['note'] ); ?></small></span>
			<?php endforeach; ?>
		</div>
	</div>
</section>
