/**
 * Footer background fix - forces transparent on all Astra footer children
 * so the parent gradient shows through uniformly.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	function fixFooterBackground() {
		var selectors = [
			'.site-footer > *',
			'footer.site-footer > *',
			'.site-below-footer-wrap',
			'.site-primary-footer-wrap',
			'.ast-builder-footer-grid-columns',
			'.ast-footer-overlay',
			'.site-footer-section',
			'.ast-builder-grid-row',
			'.footer-widget-area',
			'.ast-builder-layout-element',
			'.site-footer .widget',
			'.site-footer nav',
			'.site-footer .ast-builder-html-element'
		];

		document.querySelectorAll( selectors.join( ', ' ) ).forEach( function( el ) {
			el.style.setProperty( 'background', 'transparent', 'important' );
			el.style.setProperty( 'background-color', 'transparent', 'important' );
		} );

		document.querySelectorAll( '.site-footer div, footer.site-footer div' ).forEach( function( el ) {
			el.style.setProperty( 'background', 'transparent', 'important' );
			el.style.setProperty( 'background-color', 'transparent', 'important' );
		} );
	}

	document.addEventListener( 'DOMContentLoaded', function() {
		fixFooterBackground();
		setTimeout( fixFooterBackground, 100 );
		setTimeout( fixFooterBackground, 500 );
	} );
} )();
