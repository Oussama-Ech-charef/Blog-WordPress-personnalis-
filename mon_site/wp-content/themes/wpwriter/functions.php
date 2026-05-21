<?php
/**
 * WPWriter Theme functions and definitions.
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package wpwriter
 * @since 3.1.2
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'WPWRITER_THEME_VERSION', '3.4.3' );

/**
 * Sets up theme defaults and registers support for various WordPress features.
 */
function wpwriter_theme_setup() {
	load_theme_textdomain( 'wpwriter', get_stylesheet_directory() . '/languages' );

	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'customize-selective-refresh-widgets' );

	add_theme_support(
		'html5',
		array(
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
			'style',
			'script',
		)
	);

	add_theme_support(
		'custom-logo',
		array(
			'height'      => 250,
			'width'       => 250,
			'flex-width'  => true,
			'flex-height' => true,
		)
	);

	register_nav_menus(
		array(
			'footer_menu' => __( 'Footer Menu', 'wpwriter' ),
			'footer'      => __( 'Footer Menu (alias)', 'wpwriter' ),
		)
	);
}
add_action( 'after_setup_theme', 'wpwriter_theme_setup' );

/**
 * Render footer menu before the Astra footer.
 * Scans ALL registered menu locations for any whose slug or description
 * contains "footer" and renders the first one that has a menu assigned.
 * This makes the feature robust regardless of what slug name is used.
 */
function wpwriter_render_footer_menu() {
	$registered  = get_registered_nav_menus();
	$assignments = get_nav_menu_locations();
	$footer_location = null;

	// Find the first footer-related location that has a menu assigned.
	foreach ( $registered as $slug => $description ) {
		$is_footer = ( stripos( $slug, 'footer' ) !== false )
		          || ( stripos( $description, 'footer' ) !== false );

		if ( $is_footer && ! empty( $assignments[ $slug ] ) ) {
			$footer_location = $slug;
			break;
		}
	}

	if ( $footer_location ) {
		echo '<div class="site-footer-menu">';
		wp_nav_menu(
			array(
				'theme_location' => $footer_location,
				'container'      => 'nav',
				'container_class' => 'footer-navigation',
				'depth'          => 1,
				'fallback_cb'    => false,
			)
		);
		echo '</div>';
	}
}
add_action( 'astra_footer_before', 'wpwriter_render_footer_menu' );

/**
 * Set the content width in pixels.
 *
 * @global int $content_width
 */
function wpwriter_content_width() {
	$GLOBALS['content_width'] = apply_filters( 'wpwriter_content_width', 1200 );
}
add_action( 'after_setup_theme', 'wpwriter_content_width', 0 );

/**
 * Add support for wp_body_open action (WordPress 5.2+).
 */
if ( ! function_exists( 'wp_body_open' ) ) {
	/**
	 * Fire the wp_body_open action.
	 */
	function wp_body_open() {
		do_action( 'wp_body_open' );
	}
}

/**
 * Force Astra blog layout options.
 * Layout 1 (standard) outputs clean ast-article-post elements inside ast-row,
 * which our style-base.css flex rules handle. Layout 4 adds ast-grid-common-col
 * and ast-blog-layout-4-grid classes that fight our flex CSS.
 */
add_filter( 'astra_get_option_blog-layout', function() {
	return 'blog-layout-1';
} );

add_filter( 'astra_get_option_blog-grid', function() {
	return 1;
} );

add_filter( 'astra_get_option_blog-meta', function() {
	return array( 'comments', 'category', 'author', 'date' );
} );

add_filter( 'astra_get_option_blog-post-content', function() {
	return 'excerpt';
} );

/**
 * Force featured images on blog/archive listings.
 * The card design relies on thumbnails; without them cards look bare.
 */
function wpwriter_force_blog_thumbnails() {
	add_filter( 'astra_get_option_blog-post-structure', function( $value ) {
		if ( ! is_array( $value ) ) {
			$value = array();
		}
		if ( ! in_array( 'image', $value, true ) ) {
			array_unshift( $value, 'image' );
		}
		return $value;
	} );
}
add_action( 'after_setup_theme', 'wpwriter_force_blog_thumbnails' );

/**
 * Ensure single-title and single-meta are in Astra's single post structure.
 * Without single-title in the structure, Astra never outputs the title HTML
 * and the astra_the_title_enabled filter below has no effect.
 */
add_filter( 'astra_get_option_blog-single-post-structure', function( $value ) {
	if ( ! is_array( $value ) ) {
		$value = array();
	}
	if ( ! in_array( 'single-title', $value, true ) ) {
		array_unshift( $value, 'single-title' );
	}
	if ( ! in_array( 'single-meta', $value, true ) ) {
		$value[] = 'single-meta';
	}
	return $value;
} );

/**
 * Hide featured image and entry title on single posts/pages.
 * WPWriter-generated content includes its own H1 and hero images,
 * so the WordPress-rendered title and featured image are redundant.
 */
add_filter( 'astra_featured_image_enabled', function ( $enabled ) {
	return is_singular() ? false : $enabled;
} );
add_filter( 'astra_the_title_enabled', function ( $enabled ) {
	if ( is_singular() ) {
		global $post;
		if ( $post && is_string( $post->post_content ) && false !== stripos( $post->post_content, '<h1' ) ) {
			return false;
		}
		return true;
	}
	return $enabled;
} );

/**
 * Add body class when content includes an H1 (common in AI-generated content).
 */
function wpwriter_body_class_content_h1( $classes ) {
	if ( is_singular() ) {
		global $post;
		if ( $post && is_string( $post->post_content ) && false !== stripos( $post->post_content, '<h1' ) ) {
			$classes[] = 'wpwriter-content-h1';
		}
	}
	return $classes;
}
add_filter( 'body_class', 'wpwriter_body_class_content_h1' );

/**
 * Replace Astra footer copyright with WPWriter credit.
 */
add_filter( 'astra_footer_copyright_text', function() {
	return '<a href="https://www.wpwriter.com" target="_blank" rel="noopener">' . esc_html__( 'Built with WPWriter', 'wpwriter' ) . '</a>';
} );

/* Astra Header/Footer Builder stores copyright in this option. */
add_filter( 'astra_get_option_footer-copyright-editor', function() {
	return 'Built with <a href="https://www.wpwriter.com" target="_blank" rel="noopener">' . esc_html__( 'WPWriter', 'wpwriter' ) . '</a>';
} );

/**
 * Enqueue styles.
 */
function wpwriter_enqueue_styles() {
	$theme_dir = get_stylesheet_directory();
	$theme_uri = get_stylesheet_directory_uri();

	// 1. style-base.css (shared structural CSS: galleries, lightbox, content layout).
	$base_css_path = $theme_dir . '/style-base.css';
	if ( file_exists( $base_css_path ) ) {
		wp_enqueue_style(
			'wpwriter-base-css',
			$theme_uri . '/style-base.css',
			array( 'astra-theme-css' ),
			filemtime( $base_css_path ),
			'all'
		);
	}

	// 2. style.css (theme identity: colors, header/footer, branding).
	$style_css_path = $theme_dir . '/style.css';
	$style_version  = file_exists( $style_css_path ) ? filemtime( $style_css_path ) : WPWRITER_THEME_VERSION;
	wp_enqueue_style(
		'wpwriter-theme-css',
		$theme_uri . '/style.css',
		array( 'astra-theme-css', 'wpwriter-base-css' ),
		$style_version,
		'all'
	);
}
add_action( 'wp_enqueue_scripts', 'wpwriter_enqueue_styles', 15 );

/**
 * Critical header CSS (prevents white flash before theme CSS loads).
 * Inline CSS in wp_head is the standard WordPress approach for critical styles.
 */
function wpwriter_header_critical_css() {
	$brand_dark = '#2C3E50';
	?>
	<style id="wpwriter-header-critical-css">
		.ast-main-header-wrap,
		#masthead,
		.site-header,
		header.site-header,
		.main-header-bar-wrap {
			background: var(--header-gradient, <?php echo esc_attr( $brand_dark ); ?>) !important;
			background-color: <?php echo esc_attr( $brand_dark ); ?> !important;
		}
		.ast-primary-header-bar,
		.ast-primary-header,
		.main-header-bar,
		#ast-desktop-header,
		.ast-desktop-header-content,
		.ast-builder-header-row,
		.site-header-primary-section-left,
		.site-header-primary-section-center,
		.site-header-primary-section-right,
		.ast-builder-layout-element,
		.ast-builder-grid-row,
		.site-header-section,
		.ast-builder-menu,
		.ast-builder-menu-1,
		.main-header-bar-navigation,
		.ast-site-identity,
		.site-branding,
		.ast-header-break-point .ast-primary-header-bar,
		.ast-header-break-point .main-header-bar,
		#masthead > *,
		.site-header > *,
		.ast-main-header-wrap > *,
		#masthead div,
		.site-header div,
		.ast-main-header-wrap div {
			background: transparent !important;
			background-color: transparent !important;
		}
	</style>
	<?php
}
add_action( 'wp_head', 'wpwriter_header_critical_css', 1 );

/**
 * Admin bar spacing fix (only for logged-in users).
 */
function wpwriter_admin_bar_fix() {
	if ( is_admin_bar_showing() ) {
		$css = 'body.admin-bar header.site-header { top: 32px; }
			@media screen and (max-width: 782px) {
				body.admin-bar header.site-header { top: 46px; }
			}';
		wp_add_inline_style( 'wpwriter-theme-css', $css );
	}
}
add_action( 'wp_enqueue_scripts', 'wpwriter_admin_bar_fix', 20 );

/**
 * Enqueue front-end scripts.
 */
function wpwriter_enqueue_scripts() {
	$theme_uri = get_stylesheet_directory_uri();
	$theme_dir = get_stylesheet_directory();

	// Header background fix.
	wp_enqueue_script(
		'wpwriter-header-fix',
		$theme_uri . '/js/header-fix.js',
		array(),
		filemtime( $theme_dir . '/js/header-fix.js' ),
		true
	);

	// Footer background fix.
	wp_enqueue_script(
		'wpwriter-footer-fix',
		$theme_uri . '/js/footer-fix.js',
		array(),
		filemtime( $theme_dir . '/js/footer-fix.js' ),
		true
	);

	// Footer credit injection (safety net when Astra footer has no copyright widget).
	wp_enqueue_script(
		'wpwriter-footer-credit',
		$theme_uri . '/js/footer-credit.js',
		array(),
		filemtime( $theme_dir . '/js/footer-credit.js' ),
		true
	);

	// Active tab fix.
	wp_enqueue_script(
		'wpwriter-active-tab',
		$theme_uri . '/js/active-tab.js',
		array(),
		filemtime( $theme_dir . '/js/active-tab.js' ),
		true
	);

	// Mobile menu fix.
	wp_enqueue_script(
		'wpwriter-mobile-menu',
		$theme_uri . '/js/mobile-menu.js',
		array(),
		filemtime( $theme_dir . '/js/mobile-menu.js' ),
		true
	);

	// Submenu hover-intent fix.
	wp_enqueue_script(
		'wpwriter-submenu-fix',
		$theme_uri . '/js/submenu-fix.js',
		array(),
		filemtime( $theme_dir . '/js/submenu-fix.js' ),
		true
	);

	// Loading spinner.
	wp_enqueue_script(
		'wpwriter-spinner',
		$theme_uri . '/js/spinner.js',
		array(),
		filemtime( $theme_dir . '/js/spinner.js' ),
		true
	);

	// 360° Product Spin Viewer (only if file exists).
	$wp360_path = $theme_dir . '/js/wp360-viewer.js';
	if ( file_exists( $wp360_path ) ) {
		wp_enqueue_script(
			'wpwriter-wp360-viewer',
			$theme_uri . '/js/wp360-viewer.js',
			array(),
			filemtime( $wp360_path ),
			true
		);
	}
}
add_action( 'wp_enqueue_scripts', 'wpwriter_enqueue_scripts', 20 );

/**
 * Output loading spinner HTML in the footer.
 */
function wpwriter_spinner_html() {
	?>
	<div id="wpwriter-loading-spinner" aria-hidden="true">
		<div class="spinner"></div>
		<div class="spinner-text"><?php echo esc_html__( 'Loading...', 'wpwriter' ); ?></div>
	</div>
	<?php
}
add_action( 'wp_footer', 'wpwriter_spinner_html', 50 );
