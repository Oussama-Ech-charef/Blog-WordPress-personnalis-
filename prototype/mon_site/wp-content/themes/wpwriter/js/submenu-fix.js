/**
 * Submenu hover-intent fix — gap-safe open/close with viewport overflow detection.
 *
 * @package wpwriter
 */
document.addEventListener('DOMContentLoaded', function() {
	/* Only on desktop */
	if (window.innerWidth <= 921) return;

	document.querySelectorAll('.menu-item-has-children').forEach(function(item) {
		var openTimer = null;
		var closeTimer = null;

		function openSubmenu() {
			item.classList.add('wpwriter-open');
			var submenu = item.querySelector(':scope > .sub-menu');
			if (submenu) {
				setTimeout(function() {
					var rect = submenu.getBoundingClientRect();
					if (rect.left < 0 || rect.right > window.innerWidth) {
						submenu.classList.add('wpwriter-flip');
					}
				}, 10);
			}
		}

		function closeSubmenu() {
			item.classList.remove('wpwriter-open');
			var submenu = item.querySelector(':scope > .sub-menu');
			if (submenu) submenu.classList.remove('wpwriter-flip');
		}

		item.addEventListener('mouseenter', function() {
			if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
			if (openTimer) clearTimeout(openTimer);
			openTimer = setTimeout(function() {
				openTimer = null;
				openSubmenu();
			}, 120);
		});

		item.addEventListener('mouseleave', function() {
			if (openTimer) { clearTimeout(openTimer); openTimer = null; }
			if (closeTimer) clearTimeout(closeTimer);
			closeTimer = setTimeout(function() {
				closeTimer = null;
				closeSubmenu();
			}, 600);
		});
	});
});
