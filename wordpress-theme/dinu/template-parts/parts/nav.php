<?php
/**
 * Navigation. Uses the "Main navigation" menu if one is assigned, otherwise the links in Dinu Site > Navigation & footer.
 */
defined( 'ABSPATH' ) || exit;
?>
<nav id="nav">
	<a href="#main" class="skip"><?php echo esc_html( dinu_opt( 'l_skip_content' ) ); ?></a>
	<div class="nav-in glass">
		<?php get_template_part( 'template-parts/parts/logo' ); ?>
		<div class="links" id="nav-links">
			<?php
			if ( has_nav_menu( 'dinu_main' ) ) {
				wp_nav_menu( array( 'theme_location' => 'dinu_main', 'container' => false, 'items_wrap' => '<ul>%3$s</ul>', 'link_after' => '<i></i>', 'depth' => 1, 'fallback_cb' => false ) );
			} else {
				if ( dinu_show_work() ) {
					echo '<a href="' . esc_url( is_front_page() ? '#projects' : get_post_type_archive_link( 'dinu_project' ) ) . '"' . ( is_post_type_archive( 'dinu_project' ) || is_singular( 'dinu_project' ) ? ' class="active"' : '' ) . '>' . esc_html( dinu_opt( 'l_work' ) ) . '<i></i></a>';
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
			<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="<?php echo esc_attr( dinu_opt( 'l_menu_open' ) ); ?>" data-close="<?php echo esc_attr( dinu_opt( 'l_menu_close' ) ); ?>"><span></span></button>
		</div>
	</div>
</nav>
