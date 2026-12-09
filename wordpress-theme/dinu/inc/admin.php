<?php
/**
 * The "Dinu Site" options page: one tab per group of fields, plus Import / Export.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_menu_page( __( 'Dinu Site', 'dinu' ), __( 'Dinu Site', 'dinu' ), 'edit_theme_options', 'dinu-site', 'dinu_options_page', 'dashicons-id-alt', 3 );
	add_submenu_page( 'dinu-site', __( 'Dinu Site', 'dinu' ), __( 'Text, images & SEO', 'dinu' ), 'edit_theme_options', 'dinu-site', 'dinu_options_page' );
}, 9 );
/* the lists (Services, Skills...) sit in between; "Design & motion" goes last */
add_action( 'admin_menu', function () {
	add_submenu_page( 'dinu-site', __( 'Design & motion', 'dinu' ), __( 'Design & motion', 'dinu' ), 'edit_theme_options', 'customize.php?autofocus[panel]=dinu_design' );
}, 20 );

function dinu_options_page() {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		return;
	}
	$tabs = dinu_option_tabs();
	$tab  = isset( $_GET['tab'] ) ? sanitize_key( $_GET['tab'] ) : 'identity'; // phpcs:ignore WordPress.Security.NonceVerification
	if ( 'tools' !== $tab && ! isset( $tabs[ $tab ] ) ) {
		$tab = 'identity';
	}
	echo '<div class="wrap dinu-wrap"><h1>' . esc_html__( 'Dinu Site', 'dinu' ) . '</h1>';
	if ( isset( $_GET['dinu_msg'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		echo '<div class="notice notice-success is-dismissible"><p>' . esc_html( sanitize_text_field( wp_unslash( $_GET['dinu_msg'] ) ) ) . '</p></div>'; // phpcs:ignore
	}
	echo '<nav class="nav-tab-wrapper">';
	foreach ( $tabs as $k => $t ) {
		echo '<a class="nav-tab' . ( $k === $tab ? ' nav-tab-active' : '' ) . '" href="' . esc_url( admin_url( 'admin.php?page=dinu-site&tab=' . $k ) ) . '">' . esc_html( $t['label'] ) . '</a>';
	}
	echo '<a class="nav-tab' . ( 'tools' === $tab ? ' nav-tab-active' : '' ) . '" href="' . esc_url( admin_url( 'admin.php?page=dinu-site&tab=tools' ) ) . '">' . esc_html__( 'Import / Export', 'dinu' ) . '</a>';
	echo '<a class="nav-tab" href="' . esc_url( admin_url( 'customize.php?autofocus[panel]=dinu_design' ) ) . '">' . esc_html__( 'Design & motion ↗', 'dinu' ) . '</a>';
	echo '</nav>';

	if ( 'tools' === $tab ) {
		dinu_tools_tab();
		echo '</div>';
		return;
	}
	$t = $tabs[ $tab ];
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
	wp_nonce_field( 'dinu_save' );
	echo '<input type="hidden" name="action" value="dinu_save"><input type="hidden" name="tab" value="' . esc_attr( $tab ) . '">';
	if ( ! empty( $t['intro'] ) ) {
		echo '<p class="dinu-intro">' . esc_html( $t['intro'] ) . '</p>';
	}
	echo '<table class="form-table" role="presentation">';
	foreach ( $t['fields'] as $f ) {
		if ( 'heading' === $f['type'] ) {
			echo '</table><h2 class="dinu-h">' . esc_html( $f['label'] ) . '</h2><table class="form-table" role="presentation">';
			continue;
		}
		dinu_render_field( $f, 'dinu[' . $f['key'] . ']', dinu_opt( $f['key'] ) );
	}
	echo '</table>';
	submit_button();
	echo '</form></div>';
}

add_action( 'admin_post_dinu_save', function () {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'dinu' ) );
	}
	check_admin_referer( 'dinu_save' );
	$tabs  = dinu_option_tabs();
	$tab   = isset( $_POST['tab'] ) ? sanitize_key( $_POST['tab'] ) : '';
	$input = isset( $_POST['dinu'] ) && is_array( $_POST['dinu'] ) ? $_POST['dinu'] : array(); // phpcs:ignore -- cleaned per field below
	$saved = get_option( 'dinu_options', array() );
	if ( isset( $tabs[ $tab ] ) ) {
		foreach ( $tabs[ $tab ]['fields'] as $f ) {
			if ( ! empty( $f['key'] ) && array_key_exists( $f['key'], $input ) ) {
				$saved[ $f['key'] ] = dinu_clean_field( $f, $input[ $f['key'] ] );
			}
		}
	}
	update_option( 'dinu_options', $saved );
	if ( in_array( 'show_work', array_keys( $input ), true ) ) {
		flush_rewrite_rules( false );
	}
	wp_safe_redirect( add_query_arg( array( 'page' => 'dinu-site', 'tab' => $tab, 'dinu_msg' => rawurlencode( __( 'Saved.', 'dinu' ) ) ), admin_url( 'admin.php' ) ) );
	exit;
} );

function dinu_tools_tab() {
	$export = wp_json_encode( array( 'dinu_options' => get_option( 'dinu_options', array() ), 'theme_mods' => get_theme_mods() ), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
	?>
	<h2 class="dinu-h"><?php esc_html_e( 'Demo content', 'dinu' ); ?></h2>
	<p><?php esc_html_e( 'Adds the content of the current dinuofficial.com site: services, skills, tools, testimonials, FAQ, process, reasons, projects (hidden), the two blog posts with their covers, and the Home, Insights and Contact pages. Lists that already have items are skipped, so nothing you wrote is replaced.', 'dinu' ); ?></p>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<?php wp_nonce_field( 'dinu_seed' ); ?>
		<input type="hidden" name="action" value="dinu_seed">
		<p><label><input type="checkbox" name="pages" value="1" checked> <?php esc_html_e( 'Also set the front page, the blog page and pretty links (/blog/post-name/) if they are not set yet', 'dinu' ); ?></label></p>
		<?php submit_button( __( 'Import demo content', 'dinu' ), 'secondary', 'submit', false ); ?>
	</form>

	<h2 class="dinu-h"><?php esc_html_e( 'Export settings', 'dinu' ); ?></h2>
	<p><?php esc_html_e( 'Every "Dinu Site" option and every Customizer setting (colours, fonts, motion, sections). Keep a copy before big changes, or move the setup to another site. Lists and posts are exported with Tools > Export.', 'dinu' ); ?></p>
	<textarea class="large-text code" rows="8" readonly onclick="this.select()"><?php echo esc_textarea( $export ); ?></textarea>

	<h2 class="dinu-h"><?php esc_html_e( 'Import settings', 'dinu' ); ?></h2>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<?php wp_nonce_field( 'dinu_import' ); ?>
		<input type="hidden" name="action" value="dinu_import">
		<textarea class="large-text code" rows="6" name="json" placeholder="{ ... }"></textarea>
		<?php submit_button( __( 'Import settings', 'dinu' ), 'secondary' ); ?>
	</form>

	<h2 class="dinu-h"><?php esc_html_e( 'Reset', 'dinu' ); ?></h2>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" onsubmit="return confirm('<?php echo esc_js( __( 'Reset every Dinu Site option to the original text? Lists, posts and Customizer settings are kept.', 'dinu' ) ); ?>')">
		<?php wp_nonce_field( 'dinu_reset' ); ?>
		<input type="hidden" name="action" value="dinu_reset">
		<?php submit_button( __( 'Reset Dinu Site options', 'dinu' ), 'delete', 'submit', false ); ?>
	</form>
	<?php
}

add_action( 'admin_post_dinu_import', function () {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'dinu' ) );
	}
	check_admin_referer( 'dinu_import' );
	$data = json_decode( isset( $_POST['json'] ) ? wp_unslash( $_POST['json'] ) : '', true ); // phpcs:ignore -- each value is cleaned below
	$msg  = __( 'That is not a settings export.', 'dinu' );
	if ( is_array( $data ) && isset( $data['dinu_options'] ) && is_array( $data['dinu_options'] ) ) {
		$fields = dinu_option_fields();
		$clean  = array();
		foreach ( $data['dinu_options'] as $k => $v ) {
			if ( isset( $fields[ $k ] ) ) {
				$f = $fields[ $k ];
				if ( in_array( $f['type'], array( 'lines', 'rows' ), true ) && is_array( $v ) ) {
					$v = 'rows' === $f['type'] ? implode( "\n", array_map( function ( $r ) { return implode( ' | ', (array) $r ); }, $v ) ) : implode( "\n", $v );
				}
				$clean[ $k ] = dinu_clean_field( $f, is_bool( $v ) ? ( $v ? '1' : '0' ) : wp_slash( (string) $v ) );
			}
		}
		update_option( 'dinu_options', $clean );
		if ( isset( $data['theme_mods'] ) && is_array( $data['theme_mods'] ) ) {
			foreach ( $data['theme_mods'] as $k => $v ) {
				if ( 0 === strpos( $k, 'dinu_' ) && is_scalar( $v ) ) {
					set_theme_mod( $k, sanitize_text_field( (string) $v ) );
				}
			}
		}
		$msg = __( 'Settings imported.', 'dinu' );
	}
	wp_safe_redirect( add_query_arg( array( 'page' => 'dinu-site', 'tab' => 'tools', 'dinu_msg' => rawurlencode( $msg ) ), admin_url( 'admin.php' ) ) );
	exit;
} );

add_action( 'admin_post_dinu_reset', function () {
	if ( ! current_user_can( 'edit_theme_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'dinu' ) );
	}
	check_admin_referer( 'dinu_reset' );
	delete_option( 'dinu_options' );
	wp_safe_redirect( add_query_arg( array( 'page' => 'dinu-site', 'tab' => 'tools', 'dinu_msg' => rawurlencode( __( 'Options reset.', 'dinu' ) ) ), admin_url( 'admin.php' ) ) );
	exit;
} );

/* a pointer on the dashboard and the themes screen */
add_action( 'admin_notices', function () {
	$s = get_current_screen();
	if ( ! $s || ! in_array( $s->id, array( 'dashboard', 'themes' ), true ) || ! current_user_can( 'edit_theme_options' ) ) {
		return;
	}
	echo '<div class="notice notice-info"><p>' . wp_kses_post( sprintf(
		/* translators: 1: options page link, 2: customizer link */
		__( 'Dinu Portfolio: edit the text and SEO in <a href="%1$s">Dinu Site</a>, colours, fonts, motion and section order in <a href="%2$s">Design & motion</a>.', 'dinu' ),
		esc_url( admin_url( 'admin.php?page=dinu-site' ) ),
		esc_url( admin_url( 'customize.php?autofocus[panel]=dinu_design' ) )
	) ) . '</p></div>';
} );
