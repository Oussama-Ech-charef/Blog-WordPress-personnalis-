/**
 * Loading spinner for mobile page transitions.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	var spinnerTimeout = null;

	function showLoadingSpinner() {
		var spinner = document.getElementById( 'wpwriter-loading-spinner' );
		if ( spinner ) {
			spinner.classList.add( 'active' );
			if ( spinnerTimeout ) {
				clearTimeout( spinnerTimeout );
			}
			spinnerTimeout = setTimeout( hideLoadingSpinner, 5000 );
		}
	}

	function hideLoadingSpinner() {
		var spinner = document.getElementById( 'wpwriter-loading-spinner' );
		if ( spinner ) {
			spinner.classList.remove( 'active' );
		}
		if ( spinnerTimeout ) {
			clearTimeout( spinnerTimeout );
			spinnerTimeout = null;
		}
	}

	/* Hide spinner on back/forward navigation (bfcache). */
	window.addEventListener( 'pageshow', function( e ) {
		if ( e.persisted ) {
			hideLoadingSpinner();
		}
	} );

	/* Safety: hide on load in case navigation didn't happen. */
	window.addEventListener( 'load', function() {
		hideLoadingSpinner();
	} );

	document.addEventListener( 'click', function( e ) {
		var link = e.target.closest( 'a' );
		if ( ! link || ! link.href ) {
			return;
		}

		var href = link.getAttribute( 'href' ) || '';
		if ( href.startsWith( '#' ) || link.target ) {
			return;
		}
		if ( link.hostname !== window.location.hostname ) {
			return;
		}

		var isMobile = ( window.innerWidth <= 921 ) || link.closest( '.ast-mobile-header-content' );
		if ( ! isMobile ) {
			return;
		}

		if ( link.closest( '.elementor-lightbox, .dialog-lightbox-widget, .fancybox__container, .pswp, .lg-outer, .mfp-wrap, .swipebox-container' ) ) {
			return;
		}

		if ( /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test( href ) ) {
			return;
		}

		showLoadingSpinner();
	}, true );
} )();
