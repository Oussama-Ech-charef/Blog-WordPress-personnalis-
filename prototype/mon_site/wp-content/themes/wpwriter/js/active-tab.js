/**
 * Active menu tab styling - highlights current page in navigation.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	function fixActiveTabs() {
		var activeItems = document.querySelectorAll(
			'.current-menu-item > a, .current_page_item > a, .current-menu-ancestor > a'
		);

		activeItems.forEach( function( link ) {
			var rootStyle = getComputedStyle( document.documentElement );
			var brandLight = ( rootStyle.getPropertyValue( '--brand-light' ) || '#5DADE2' ).trim();

			link.style.setProperty( 'color', brandLight, 'important' );
			link.style.setProperty( 'background', 'transparent', 'important' );
			link.style.setProperty( 'background-color', 'transparent', 'important' );
			link.style.setProperty( 'border-bottom', '2px solid ' + brandLight, 'important' );
			link.style.setProperty( 'font-weight', '700', 'important' );
		} );
	}

	document.addEventListener( 'DOMContentLoaded', function() {
		fixActiveTabs();
		setTimeout( fixActiveTabs, 100 );
		setTimeout( fixActiveTabs, 500 );
	} );
} )();
