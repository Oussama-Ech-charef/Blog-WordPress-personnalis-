/**
 * Injects "Built with WPWriter" credit link inside the footer element.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	document.addEventListener( 'DOMContentLoaded', function() {
		var footer = document.querySelector( '.site-footer, footer.site-footer' );
		if ( ! footer ) {
			return;
		}
		var credit = document.createElement( 'div' );
		credit.className = 'wpwriter-footer-credit';
		credit.innerHTML = '<a href="https://www.wpwriter.com" target="_blank" rel="noopener noreferrer">' +
			( typeof wpwriterThemeData !== 'undefined' ? wpwriterThemeData.creditText : 'Built with WPWriter' ) +
			'</a>';
		footer.appendChild( credit );
	} );
} )();
