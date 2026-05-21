<?php
/**
 * The header for the WPWriter theme.
 *
 * Mirrors the Astra parent theme structure using its action hooks,
 * so the Astra Header Builder and Customizer options continue to work.
 *
 * @package wpwriter
 * @since 3.1.2
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php
if ( function_exists( 'wp_body_open' ) ) {
	wp_body_open();
}

do_action( 'astra_body_top' );
?>
<div id="page" class="hfeed site">
	<a class="skip-link screen-reader-text" href="#content"><?php esc_html_e( 'Skip to content', 'wpwriter' ); ?></a>
	<?php
	do_action( 'astra_header_before' );
	do_action( 'astra_header' );
	do_action( 'astra_header_after' );
	?>
	<div id="content" class="site-content">
		<div class="ast-container">
