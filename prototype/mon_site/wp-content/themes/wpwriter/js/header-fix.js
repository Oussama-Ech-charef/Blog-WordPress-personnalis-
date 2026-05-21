/**
 * Header background fix - forces transparent on all Astra header children
 * so the parent gradient shows through uniformly.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	function fixHeaderBackground() {
		var selectors = [
			'.ast-primary-header-bar',
			'.ast-primary-header',
			'.main-header-bar',
			'#ast-desktop-header',
			'.ast-desktop-header-content',
			'.ast-builder-header-row',
			'.site-header-primary-section-left',
			'.site-header-primary-section-center',
			'.site-header-primary-section-right',
			'.ast-builder-layout-element',
			'.ast-builder-grid-row',
			'.site-header-section',
			'.ast-builder-menu',
			'.ast-builder-menu-1',
			'.main-header-bar-navigation',
			'.ast-site-identity',
			'.site-branding',
			'.ast-header-break-point .ast-primary-header-bar',
			'.ast-header-break-point .main-header-bar',
			'#masthead > *',
			'.site-header > *',
			'.ast-main-header-wrap > *'
		];

		document.querySelectorAll( selectors.join( ', ' ) ).forEach( function( el ) {
			el.style.setProperty( 'background', 'transparent', 'important' );
			el.style.setProperty( 'background-color', 'transparent', 'important' );
		} );

		document.querySelectorAll( '#masthead div, .site-header div, .ast-main-header-wrap div' ).forEach( function( el ) {
			el.style.setProperty( 'background', 'transparent', 'important' );
			el.style.setProperty( 'background-color', 'transparent', 'important' );
		} );
	}

	document.addEventListener( 'DOMContentLoaded', function() {
		fixHeaderBackground();
		setTimeout( fixHeaderBackground, 100 );
		setTimeout( fixHeaderBackground, 500 );
	} );
} )();
