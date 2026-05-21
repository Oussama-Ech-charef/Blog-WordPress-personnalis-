/**
 * Mobile menu styling - applies brand colors and layout to Astra mobile menu.
 *
 * @package wpwriter-theme
 */
( function() {
	'use strict';

	function fixMobileMenu() {
		var rootStyle = getComputedStyle( document.documentElement );
		var brandDark = ( rootStyle.getPropertyValue( '--brand-dark' ) || '#2C3E50' ).trim();

		document.querySelectorAll( '.ast-mobile-header-content' ).forEach( function( el ) {
			el.style.setProperty( 'background', brandDark, 'important' );
			el.style.setProperty( 'background-color', brandDark, 'important' );
			el.style.setProperty( 'padding', '15px 0', 'important' );
		} );

		var containerSelectors = [
			'.ast-mobile-header-content .ast-builder-menu-mobile',
			'.ast-mobile-header-content .ast-main-header-bar-alignment',
			'.ast-mobile-header-content .main-header-bar-navigation',
			'.ast-mobile-header-content .site-navigation',
			'.ast-mobile-header-content #ast-hf-mobile-menu',
			'.ast-mobile-header-content .main-navigation',
			'.ast-mobile-header-content .main-header-menu',
			'.ast-mobile-header-content .ast-nav-menu',
			'.ast-mobile-header-content nav',
			'.ast-mobile-header-content ul',
			'.ast-mobile-header-content div'
		];
		document.querySelectorAll( containerSelectors.join( ', ' ) ).forEach( function( el ) {
			el.style.setProperty( 'background', 'transparent', 'important' );
			el.style.setProperty( 'background-color', 'transparent', 'important' );
		} );

		var linkSelectors = [
			'#ast-mobile-header a.menu-link',
			'.ast-mobile-header-content a.menu-link',
			'#ast-hf-mobile-menu a.menu-link',
			'.ast-mobile-header-content .menu-item > a',
			'.ast-mobile-header-content a'
		];
		document.querySelectorAll( linkSelectors.join( ', ' ) ).forEach( function( link ) {
			link.style.setProperty( 'color', '#FFFFFF', 'important' );
			link.style.setProperty( 'background', 'rgba(255, 255, 255, 0.15)', 'important' );
			link.style.setProperty( 'font-size', '1.1rem', 'important' );
			link.style.setProperty( 'font-weight', '600', 'important' );
			link.style.setProperty( 'padding', '12px 16px', 'important' );
			link.style.setProperty( 'margin', '5px 10px', 'important' );
			link.style.setProperty( 'border-radius', '8px', 'important' );
			link.style.setProperty( 'display', 'block', 'important' );
			link.style.setProperty( 'border', '1px solid rgba(255, 255, 255, 0.3)', 'important' );
			link.style.setProperty( 'text-decoration', 'none', 'important' );
		} );

		document.querySelectorAll( '.ast-mobile-header-content .menu-item, .ast-mobile-header-content li' ).forEach( function( li ) {
			li.style.setProperty( 'background', 'transparent', 'important' );
			li.style.setProperty( 'list-style', 'none', 'important' );
		} );

		document.querySelectorAll( '#ast-mobile-header .menu-toggle svg, .ast-mobile-header-wrap .menu-toggle svg' ).forEach( function( svg ) {
			svg.style.setProperty( 'fill', '#FFFFFF', 'important' );
		} );

		document.querySelectorAll( '#ast-mobile-header button.menu-toggle, .ast-mobile-header-wrap button.menu-toggle' ).forEach( function( btn ) {
			btn.style.setProperty( 'background', 'rgba(255, 255, 255, 0.1)', 'important' );
			btn.style.setProperty( 'border', '2px solid rgba(255, 255, 255, 0.5)', 'important' );
			btn.style.setProperty( 'border-radius', '6px', 'important' );
		} );
	}

	function closeMenuInstantly() {
		var menuContent = document.querySelector( '.ast-mobile-header-content' );
		if ( menuContent ) {
			menuContent.style.display = 'none';
		}

		var toggleBtn = document.querySelector( '.menu-toggle.toggled' );
		if ( toggleBtn ) {
			toggleBtn.classList.remove( 'toggled' );
			toggleBtn.setAttribute( 'aria-expanded', 'false' );
		}

		var nav = document.querySelector( '.ast-mobile-header-content .main-header-bar-navigation' );
		if ( nav ) {
			nav.style.display = 'none';
			nav.classList.remove( 'toggle-on' );
		}
	}

	document.addEventListener( 'DOMContentLoaded', function() {
		fixMobileMenu();

		document.querySelectorAll( '.menu-toggle' ).forEach( function( btn ) {
			btn.addEventListener( 'click', function() {
				setTimeout( fixMobileMenu, 50 );
				setTimeout( fixMobileMenu, 150 );
				setTimeout( fixMobileMenu, 300 );
				setTimeout( fixMobileMenu, 500 );
			} );
		} );

		var observer = new MutationObserver( function() {
			fixMobileMenu();
		} );
		var mobileHeader = document.getElementById( 'ast-mobile-header' );
		if ( mobileHeader ) {
			observer.observe( mobileHeader, { childList: true, subtree: true, attributes: true } );
		}

		var closeLinkSelectors = [
			'.ast-mobile-header-content a.menu-link',
			'.ast-mobile-header-content .menu-item > a',
			'#ast-hf-mobile-menu a'
		];
		document.querySelectorAll( closeLinkSelectors.join( ', ' ) ).forEach( function( link ) {
			link.addEventListener( 'click', function() {
				closeMenuInstantly();
			} );
		} );
	} );
} )();
