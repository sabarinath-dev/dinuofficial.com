<?php defined( 'ABSPATH' ) || exit; ?>
<a href="<?php echo esc_url( is_front_page() ? '#hero' : home_url( '/' ) ); ?>" class="logo brand-logo" aria-label="<?php echo esc_attr( dinu_opt( 'name' ) . ' — ' . __( 'Home', 'dinu' ) ); ?>">
	<img src="<?php echo esc_url( dinu_img( dinu_opt( 'logo' ) ) ); ?>" width="56" height="48" alt="" class="brand-emblem">
</a>
