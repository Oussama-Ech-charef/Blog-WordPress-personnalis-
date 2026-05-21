<?php
/**
 * The footer for the WPWriter theme.
 *
 * Mirrors the Astra parent theme structure using its action hooks,
 * so the Astra Footer Builder and Customizer options continue to work.
 *
 * @package wpwriter
 * @since 3.1.2
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
		</div><!-- .ast-container -->
	</div><!-- #content -->
	<?php
	do_action( 'astra_content_after' );
	do_action( 'astra_footer_before' );
	do_action( 'astra_footer' );
	do_action( 'astra_footer_after' );
	?>
</div><!-- #page -->
<?php
do_action( 'astra_body_bottom' );
wp_footer();
?>
</body>
</html>
