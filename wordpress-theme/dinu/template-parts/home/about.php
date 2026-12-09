<?php
/* ABOUT: text, strengths, and the photo hanging on strings */
defined( 'ABSPATH' ) || exit;
$dinu_portrait = dinu_opt( 'portrait' );
$dinu_alt      = sprintf( '%s, %s in %s, working at a desk', dinu_name_cased(), mb_strtolower( dinu_opt( 'ability_cls' ) ), dinu_city_short() );
if ( is_numeric( $dinu_portrait ) ) {
	$dinu_alt = get_post_meta( (int) $dinu_portrait, '_wp_attachment_image_alt', true ) ?: $dinu_alt;
}
?>
<section id="about" class="sec">
	<div class="about-grid">
		<div class="about-copy">
			<div>
				<span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'about_eyebrow' ) ); ?></span>
				<h2 class="about-h" data-reveal=""<?php echo dinu_d( '.08s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_txt( 'about_title' ) ); ?></h2>
				<div class="bar" data-reveal="" style="--d:.16s;width:6rem"></div>
			</div>
			<div class="rel">
				<div class="halo"></div>
				<div class="panel glass lift hov" data-reveal=""<?php echo dinu_d( '.2s' ); // phpcs:ignore ?>>
					<p><?php echo esc_html( dinu_opt( 'bio' ) ); ?></p>
					<div>
						<h3 class="kit-h"><?php echo esc_html( dinu_opt( 'kit_title' ) ); ?></h3>
						<div class="pills">
							<?php foreach ( dinu_list( dinu_opt( 'pills' ) ) as $dinu_i => $dinu_p ) : ?>
								<span class="pill chip" data-reveal=""<?php echo dinu_d( number_format( .3 + $dinu_i * .06, 2, '.', '' ) . 's' ); // phpcs:ignore ?>><?php echo esc_html( $dinu_p ); ?></span>
							<?php endforeach; ?>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="about-frame" data-reveal=""<?php echo dinu_d( '.2s' ); // phpcs:ignore ?>>
			<div class="rig">
				<span class="nail"></span>
				<div class="swing" id="swing">
					<svg class="strings" id="strings" preserveAspectRatio="none"><line id="strL"></line><line id="strR"></line></svg>
					<div class="frame" id="frame">
						<span class="ring ring-l"></span><span class="ring ring-r"></span>
						<div class="photo">
							<?php if ( 'theme:assets/img/about-1000.webp' === $dinu_portrait || '/assets/about-1000.webp' === $dinu_portrait ) : $dinu_b = DINU_URI . '/assets/img/'; ?>
								<picture>
									<source type="image/avif" srcset="<?php echo esc_url( $dinu_b . 'about-640.avif' ); ?> 640w, <?php echo esc_url( $dinu_b . 'about-1000.avif' ); ?> 1000w" sizes="(max-width: 760px) 86vw, 380px">
									<img src="<?php echo esc_url( $dinu_b . 'about-1000.webp' ); ?>" srcset="<?php echo esc_url( $dinu_b . 'about-640.webp' ); ?> 640w, <?php echo esc_url( $dinu_b . 'about-1000.webp' ); ?> 1000w" sizes="(max-width: 760px) 86vw, 380px" width="1000" height="1250" loading="lazy" decoding="async" alt="<?php echo esc_attr( $dinu_alt ); ?>" draggable="false">
								</picture>
							<?php else : $dinu_set = dinu_srcset( $dinu_portrait ); ?>
								<picture>
									<img src="<?php echo esc_url( dinu_img( $dinu_portrait ) ); ?>"<?php echo $dinu_set ? ' srcset="' . esc_attr( $dinu_set ) . '" sizes="(max-width: 760px) 86vw, 380px"' : ''; ?> width="1000" height="1250" loading="lazy" decoding="async" alt="<?php echo esc_attr( $dinu_alt ); ?>" draggable="false">
								</picture>
							<?php endif; ?>
							<div class="fade"></div>
							<div class="glare" id="frameGlare"></div>
							<div class="cap"><b><?php echo esc_html( dinu_opt( 'short_name' ) ); ?></b><span><?php echo esc_html( dinu_opt( 'role1' ) ); ?></span></div>
						</div>
					</div>
					<div class="frame-shadow"></div>
				</div>
			</div>
			<p class="hint"><?php echo esc_html( dinu_opt( 'about_hint' ) ); ?></p>
		</div>
	</div>
</section>
