<?php
/**
 * Footer: big "Let's talk", four columns, copyright.
 */
defined( 'ABSPATH' ) || exit;
$dinu_big = (string) dinu_opt( 'foot_big' );
$dinu_col = function ( $location, $key ) {
	if ( has_nav_menu( $location ) ) {
		wp_nav_menu( array( 'theme_location' => $location, 'container' => false, 'items_wrap' => '<ul>%3$s</ul>', 'depth' => 1, 'fallback_cb' => false ) );
		return;
	}
	foreach ( dinu_list( dinu_opt( $key ) ) as $l ) {
		$l    = array_pad( (array) $l, 2, '' );
		$href = ( '/' === $l[1] && is_front_page() ) ? '#hero' : dinu_link( $l[1] );
		echo '<a href="' . esc_url( $href ) . '">' . esc_html( $l[0] ) . '</a>';
		if ( '/' === $l[1] && dinu_show_work() ) {
			echo '<a href="' . esc_url( get_post_type_archive_link( 'dinu_project' ) ) . '">' . esc_html( dinu_opt( 'l_work' ) ) . '</a>';
		}
	}
};
?>
<footer>
	<div class="foot-cta" data-reveal="">
		<p class="eyebrow"><?php echo esc_html( dinu_opt( 'foot_eyebrow' ) ); ?></p>
		<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="foot-big" aria-label="<?php echo esc_attr( $dinu_big ); ?>"><span class="fb-txt" aria-hidden="true"><?php
		$dinu_words = explode( ' ', $dinu_big );
		foreach ( $dinu_words as $dinu_wi => $dinu_w ) {
			echo '<span class="fw">';
			foreach ( preg_split( '//u', $dinu_w, -1, PREG_SPLIT_NO_EMPTY ) as $dinu_ci => $dinu_c ) {
				echo '<span class="fl" style="--i:' . (int) ( $dinu_wi * 6 + $dinu_ci ) . '">' . esc_html( $dinu_c ) . '</span>';
			}
			echo ( $dinu_wi < count( $dinu_words ) - 1 ? ' ' : '' ) . '</span>';
		}
		?></span><span class="fb-ar"><?php echo dinu_arrow_up_right( 40, 1.6 ); // phpcs:ignore ?></span></a>
	</div>
	<div class="foot-grid" data-reveal="">
		<div>
			<?php get_template_part( 'template-parts/parts/logo' ); ?>
			<p class="foot-line"><?php echo esc_html( dinu_opt( 'tagline' ) ); ?></p>
			<p class="avail<?php echo dinu_opt( 'availability_open' ) ? '' : ' off'; ?>"><i></i><?php echo esc_html( dinu_opt( 'availability_label' ) ); ?></p>
		</div>
		<div>
			<h2><?php echo esc_html( dinu_opt( 'foot_pages' ) ); ?></h2>
			<?php $dinu_col( 'dinu_footer_pages', 'foot_pages_links' ); ?>
		</div>
		<div>
			<h2><?php echo esc_html( dinu_opt( 'foot_site' ) ); ?></h2>
			<?php $dinu_col( 'dinu_footer_site', 'foot_site_links' ); ?>
		</div>
		<div>
			<h2><?php echo esc_html( dinu_opt( 'foot_else' ) ); ?></h2>
			<a href="<?php echo esc_url( 'mailto:' . dinu_opt( 'email' ) ); ?>"><?php echo esc_html( dinu_opt( 'email' ) ); ?></a>
			<a href="<?php echo esc_url( 'tel:' . dinu_opt( 'phone_tel' ) ); ?>"><?php echo esc_html( dinu_opt( 'phone_display' ) ); ?></a>
			<?php foreach ( dinu_list( dinu_opt( 'socials' ) ) as $dinu_s ) : $dinu_s = array_pad( (array) $dinu_s, 3, '' ); ?>
				<a href="<?php echo esc_url( $dinu_s[2] ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( $dinu_s[0] ); ?></a>
			<?php endforeach; ?>
			<span class="foot-loc"><?php echo esc_html( dinu_opt( 'location' ) ); ?></span>
		</div>
	</div>
	<div class="foot">
		<small>© <?php echo esc_html( gmdate( 'Y' ) . ' ' . dinu_opt( 'name' ) . '. ' . dinu_opt( 'footer_line' ) ); ?></small>
		<a href="#top" class="to-top"><?php echo esc_html( dinu_opt( 'to_top' ) ); ?></a>
	</div>
</footer>
