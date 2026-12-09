<?php
/**
 * Renders and cleans the fields described in inc/schema.php (options page and list meta boxes).
 */
defined( 'ABSPATH' ) || exit;

/* value as text in the form */
function dinu_field_text_value( $f, $v ) {
	if ( 'lines' === $f['type'] ) {
		return implode( "\n", array_map( 'strval', dinu_list( $v ) ) );
	}
	if ( 'rows' === $f['type'] ) {
		return implode( "\n", array_map( function ( $r ) { return implode( ' | ', (array) $r ); }, dinu_list( $v ) ) );
	}
	return is_array( $v ) ? '' : (string) $v;
}

function dinu_field_options( $f ) {
	if ( 'tool_status' === ( isset( $f['options'] ) ? $f['options'] : '' ) ) {
		$o = array();
		foreach ( dinu_tool_status() as $k => $s ) {
			$o[ $k ] = $s['label'];
		}
		return $o;
	}
	return isset( $f['options'] ) ? (array) $f['options'] : array();
}

/* one field row; $name is the form name, $v the current value */
function dinu_render_field( $f, $name, $v ) {
	$id   = 'dinu_' . preg_replace( '/[^a-z0-9_]/i', '_', $name );
	$help = ! empty( $f['help'] ) ? '<p class="description">' . esc_html( $f['help'] ) . '</p>' : '';
	echo '<tr><th scope="row"><label for="' . esc_attr( $id ) . '">' . esc_html( $f['label'] ) . '</label></th><td>';
	switch ( $f['type'] ) {
		case 'textarea':
			echo '<textarea class="large-text" rows="3" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '">' . esc_textarea( (string) $v ) . '</textarea>';
			break;
		case 'lines':
		case 'rows':
			$t = dinu_field_text_value( $f, $v );
			echo '<textarea class="large-text code" rows="' . max( 3, min( 12, substr_count( $t, "\n" ) + 2 ) ) . '" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '">' . esc_textarea( $t ) . '</textarea>';
			echo '<p class="description">' . ( 'rows' === $f['type'] ? esc_html( sprintf( 'One per line: %s', implode( ' | ', $f['cols'] ) ) ) : esc_html__( 'One per line.', 'dinu' ) ) . '</p>';
			break;
		case 'checkbox':
			echo '<input type="hidden" name="' . esc_attr( $name ) . '" value="0"><label><input type="checkbox" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="1" ' . checked( (bool) $v, true, false ) . '> ' . esc_html__( 'Yes', 'dinu' ) . '</label>';
			break;
		case 'select':
			echo '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '">';
			foreach ( dinu_field_options( $f ) as $k => $l ) {
				echo '<option value="' . esc_attr( $k ) . '" ' . selected( (string) $v, (string) $k, false ) . '>' . esc_html( $l ) . '</option>';
			}
			echo '</select>';
			break;
		case 'number':
			echo '<input type="number" step="any" class="small-text" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( (string) $v ) . '">';
			break;
		case 'image':
			$url = dinu_img( $v, 'medium' );
			echo '<div class="dinu-image">';
			echo '<img class="dinu-image-preview" src="' . esc_url( $url ) . '" alt=""' . ( $url ? '' : ' hidden' ) . '>';
			echo '<input type="text" class="regular-text dinu-image-value" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( (string) $v ) . '">';
			echo ' <button type="button" class="button dinu-image-pick">' . esc_html__( 'Choose image', 'dinu' ) . '</button>';
			echo ' <button type="button" class="button-link dinu-image-clear">' . esc_html__( 'Clear', 'dinu' ) . '</button>';
			echo '<p class="description">' . esc_html__( 'Media library image, or a link. "theme:assets/img/..." points to a picture inside the theme.', 'dinu' ) . '</p>';
			echo '</div>';
			break;
		default:
			$type = in_array( $f['type'], array( 'url', 'email' ), true ) ? $f['type'] : 'text';
			echo '<input type="' . esc_attr( $type ) . '" class="regular-text" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( (string) $v ) . '">';
	}
	echo $help . '</td></tr>'; // phpcs:ignore WordPress.Security.EscapeOutput -- escaped above
}

/* clean one submitted value */
function dinu_clean_field( $f, $raw ) {
	$raw = is_string( $raw ) ? wp_unslash( $raw ) : $raw;
	switch ( $f['type'] ) {
		case 'checkbox':
			return ! empty( $raw ) && '0' !== $raw;
		case 'number':
			return '' === trim( (string) $raw ) ? '' : 0 + (float) $raw;
		case 'email':
			return sanitize_email( $raw );
		case 'url':
			return esc_url_raw( $raw );
		case 'textarea':
			return sanitize_textarea_field( $raw );
		case 'lines':
			return array_values( array_filter( array_map( 'sanitize_text_field', preg_split( '/\r?\n/', (string) $raw ) ), 'strlen' ) );
		case 'rows':
			$out = array();
			foreach ( preg_split( '/\r?\n/', (string) $raw ) as $line ) {
				if ( '' === trim( $line ) ) {
					continue;
				}
				$cells = array_map( 'trim', explode( '|', $line ) );
				/* a link column may itself contain "|"-free URLs only, so a plain split is enough */
				$out[] = array_map( 'sanitize_text_field', array_pad( $cells, count( $f['cols'] ), '' ) );
			}
			return $out;
		case 'select':
			$o = dinu_field_options( $f );
			return isset( $o[ $raw ] ) ? $raw : ( isset( $f['default'] ) ? $f['default'] : '' );
		case 'image':
			$raw = trim( (string) $raw );
			return is_numeric( $raw ) ? (int) $raw : ( 0 === strpos( $raw, 'theme:' ) ? sanitize_text_field( $raw ) : esc_url_raw( $raw ) );
		default:
			return sanitize_text_field( $raw );
	}
}

/* media picker for image fields (options page and list edit screens) */
add_action( 'admin_enqueue_scripts', function ( $hook ) {
	$screen = get_current_screen();
	$ours   = ( $screen && ( 0 === strpos( (string) $screen->post_type, 'dinu_' ) || 'post' === $screen->post_type || 'page' === $screen->post_type ) ) || false !== strpos( $hook, 'dinu-site' );
	if ( ! $ours ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_script( 'dinu-admin', DINU_URI . '/assets/js/admin.js', array( 'jquery' ), DINU_VERSION, true );
	wp_enqueue_style( 'dinu-admin', DINU_URI . '/assets/css/admin.css', array(), DINU_VERSION );
} );
