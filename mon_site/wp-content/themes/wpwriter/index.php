<?php
/**
 * The main template file.
 *
 * Uses Astra's content rendering functions when available,
 * with a standalone fallback that satisfies WordPress.org requirements.
 *
 * @package wpwriter
 * @since 3.1.2
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<div id="primary" <?php echo function_exists( 'astra_primary_class' ) ? astra_primary_class() : 'class="content-area primary"'; ?>>
	<?php
	if ( function_exists( 'astra_primary_content_top' ) ) {
		astra_primary_content_top();
	}

	if ( function_exists( 'astra_content_loop' ) ) {
		astra_content_loop();
	} elseif ( have_posts() ) {
		while ( have_posts() ) :
			the_post();
			?>
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<header class="entry-header">
					<?php
					if ( is_singular() ) {
						the_title( '<h1 class="entry-title">', '</h1>' );
					} else {
						the_title( '<h2 class="entry-title"><a href="' . esc_url( get_permalink() ) . '" rel="bookmark">', '</a></h2>' );
					}
					?>
				</header>
				<div class="entry-content">
					<?php
					the_content();
					wp_link_pages(
						array(
							'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'wpwriter' ),
							'after'  => '</div>',
						)
					);
					?>
				</div>
			</article>
			<?php
		endwhile;
		the_posts_navigation();
	} else {
		?>
		<p><?php esc_html_e( 'No posts found.', 'wpwriter' ); ?></p>
		<?php
	}

	if ( function_exists( 'astra_pagination' ) ) {
		astra_pagination();
	}

	if ( function_exists( 'astra_primary_content_bottom' ) ) {
		astra_primary_content_bottom();
	}
	?>
</div>
<?php
get_footer();
