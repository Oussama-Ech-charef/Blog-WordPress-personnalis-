<?php
/**
 * Front Page template.
 *
 * Used when a static page is set as the front page.
 * Renders page content WITHOUT the .ast-article-single card wrapper,
 * allowing full-width homepage sections to display correctly.
 *
 * @package wpwriter
 * @since 3.2.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<div id="primary" class="content-area homepage-content entry-content">
	<?php
	while ( have_posts() ) :
		the_post();
		the_content();
	endwhile;
	?>
</div>
<?php
get_footer();
