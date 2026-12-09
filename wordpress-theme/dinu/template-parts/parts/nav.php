<?php
/**
 * Navigation. Uses the "Main navigation" menu if one is assigned, otherwise the links in Dinu Site > Navigation & footer.
 */
defined( 'ABSPATH' ) || exit;
?>
<nav id="nav">
	<a href="#main" class="skip"><?php esc_html_e( 'Skip to content', 'dinu' ); ?></a>
	<div class="nav-in glass">
		<?php get_template_part( 'template-parts/parts/logo' ); ?>
		<div class="links" id="nav-links">
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false, 'items_wrap' => '<ul>%3$s</ul>', 'link_after' => '<i></i>', 'depth' => 1, 'fallback_cb' => false ) );
			} else {
				if ( dinu_show_work() ) {
					echo '<a href="' . esc_url( is_front_page() ? '#projects' : get_post_type_archive_link( 'dinu_project' ) ) . '"' . ( is_post_type_archive( 'dinu_project' ) || is_singular( 'dinu_project' ) ? ' class="active"' : '' ) . '>' . esc_html__( 'Work', 'dinu' ) . '<i></i></a>';
				}
				foreach ( dinu_list( dinu_opt( 'nav_links' ) ) as $dinu_l ) {
					$dinu_l = array_pad( (array) $dinu_l, 2, '' );
					echo '<a href="' . esc_url( dinu_link( $dinu_l[1] ) ) . '"' . ( dinu_is_current( $dinu_l[1] ) ? ' class="active"' : '' ) . '>' . esc_html( $dinu_l[0] ) . '<i></i></a>';
				}
			}
			?>
		</div>
		<div class="nav-r">
			<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="talk btn-red"><?php echo esc_html( dinu_opt( 'nav_cta' ) ); ?></a>
			<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="<?php esc_attr_e( 'Open menu', 'dinu' ); ?>" data-close="<?php esc_attr_e( 'Close menu', 'dinu' ); ?>"><span></span></button>
		</div>
	</div>
</nav>
