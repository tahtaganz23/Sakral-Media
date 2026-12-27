(function () {
	'use strict';
	const nav = document.querySelector('.sm-public-nav');
	if (!nav) return;
	const publicHeader = document.querySelector('.sm-public-header');
	const toggle = nav.querySelector('.sm-menu-toggle');
	const searchToggle = nav.querySelector('.sm-search-toggle');
	const mobileSearch = nav.querySelector('.sm-public-search-mobile');
	const searchCancel = nav.querySelector('.sm-search-cancel');
	const menu = nav.querySelector('.sm-public-nav-inner');
	const information = nav.querySelector('.sm-nav-information');
	if (!toggle || !menu) return;
	const mobile = window.matchMedia('(max-width: 760px)');

	function setOpen(open) {
		nav.classList.toggle('is-open', open);
		toggle.setAttribute('aria-expanded', String(open));
		if (!open && information) information.open = false;
	}

	toggle.addEventListener('click', function () {
		setSearchOpen(false);
		setOpen(toggle.getAttribute('aria-expanded') !== 'true');
	});
	function setSearchOpen(open) {
		if (!searchToggle || !mobileSearch) return;
		nav.classList.toggle('has-search-open', open);
		searchToggle.setAttribute('aria-expanded', String(open));
		searchToggle.setAttribute('aria-label', open ? 'Tutup pencarian' : 'Buka pencarian');
		if (open) mobileSearch.querySelector('input').focus();
	}
	if (searchToggle) {
		searchToggle.addEventListener('click', function () {
			setOpen(false);
			setSearchOpen(searchToggle.getAttribute('aria-expanded') !== 'true');
		});
	}
	if (searchCancel && mobileSearch) {
		searchCancel.addEventListener('click', function () {
			mobileSearch.querySelector('input').value = '';
			setSearchOpen(false);
			if (searchToggle) searchToggle.focus();
		});
	}
	nav.addEventListener('keydown', function (event) {
		if (event.key !== 'Escape') return;
		if (nav.classList.contains('has-search-open')) {
			setSearchOpen(false);
			searchToggle.focus();
		} else if (information && information.open) {
			information.open = false;
			information.querySelector('summary').focus();
		} else if (mobile.matches && nav.classList.contains('is-open')) {
			setOpen(false);
			toggle.focus();
		}
	});
	menu.addEventListener('click', function (event) {
		if (mobile.matches && event.target.closest('a')) setOpen(false);
	});
	mobile.addEventListener('change', function () {
		setOpen(false);
		setSearchOpen(false);
	});
	if (publicHeader) {
		let previousScrollY = window.scrollY;
		let scrollTicking = false;
		window.addEventListener('scroll', function () {
			if (scrollTicking) return;
			scrollTicking = true;
			window.requestAnimationFrame(function () {
				const currentScrollY = window.scrollY;
				if (mobile.matches) {
					const scrollingDown = currentScrollY > previousScrollY;
					publicHeader.classList.toggle('is-scroll-hidden', scrollingDown && currentScrollY > 80);
				} else {
					publicHeader.classList.remove('is-scroll-hidden');
				}
				previousScrollY = currentScrollY;
				scrollTicking = false;
			});
		}, { passive: true });
		mobile.addEventListener('change', function () {
			publicHeader.classList.remove('is-scroll-hidden');
			previousScrollY = window.scrollY;
		});
	}
	nav.classList.add('sm-menu-ready');
	toggle.hidden = false;
	if (searchToggle) searchToggle.hidden = false;
})();
