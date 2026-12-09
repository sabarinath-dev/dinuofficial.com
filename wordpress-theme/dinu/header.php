<?php
/**
 * Page start: <head>, then the intro (home only), background, cursor canvas and navigation.
 */
defined( 'ABSPATH' ) || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php
wp_body_open();
if ( is_front_page() ) {
	get_template_part( 'template-parts/parts/loader' );
}
get_template_part( 'template-parts/parts/background' );
get_template_part( 'template-parts/parts/nav' );
