<?php
/* SERVICES: each row links to the contact page; the picture floats in on hover */
defined( 'ABSPATH' ) || exit;
?>
<section id="services" class="sec">
	<div class="head">
		<span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'services_eyebrow' ) ); ?></span>
		<h2 class="h2" data-reveal=""<?php echo dinu_d( '.08s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'services_title' ) ); ?></h2>
		<div class="bar" data-reveal="" style="--d:.16s;width:3rem;height:4px;margin-top:.5rem"></div>
	</div>
	<ul class="svc-list focus-blur">
		<?php foreach ( dinu_items( 'dinu_service' ) as $dinu_i => $dinu_s ) : ?>
			<li data-reveal=""<?php echo dinu_delay( $dinu_i, .08 ); // phpcs:ignore ?>>
				<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="svc glass card"><span class="spot"></span>
					<span class="num chip"><?php echo esc_html( dinu_pad( $dinu_i + 1 ) ); ?></span>
					<div class="svc-body">
						<div><h3><?php echo esc_html( $dinu_s['title'] ); ?></h3><?php if ( $dinu_s['badge'] ) : ?><span class="badge chip-red"><?php echo esc_html( $dinu_s['badge'] ); ?></span><?php endif; ?><p class="svc-d"><?php echo esc_html( $dinu_s['desc'] ); ?></p>
							<?php if ( $dinu_s['includes'] ) : ?><div class="incl"><span class="incl-l"><?php echo esc_html( dinu_opt( 'services_includes' ) ); ?></span><?php foreach ( $dinu_s['includes'] as $dinu_k => $dinu_x ) : ?><span class="incl-i" style="--k:<?php echo (int) $dinu_k; ?>"><?php echo esc_html( $dinu_x ); ?></span><?php endforeach; ?></div><?php endif; ?></div>
					</div>
					<span class="arrow chip"><?php echo dinu_arrow_up_right(); // phpcs:ignore ?></span>
					<?php if ( $dinu_s['img'] ) : ?><img class="svc-pic" src="<?php echo esc_url( dinu_img( $dinu_s['img'], 'medium_large' ) ); ?>" alt="" loading="lazy"><?php endif; ?>
				</a>
			</li>
		<?php endforeach; ?>
	</ul>
	<p class="note" data-reveal=""><?php echo esc_html( dinu_opt( 'services_note' ) ); ?></p>
</section>
