(function ($) {
	'use strict';

	$(function () {
		const $photoId = $('#sakral-media-team-photo-id');
		const $preview = $('#sakral-media-team-photo-preview');
		const $select = $('#sakral-media-team-photo-select');
		const $remove = $('#sakral-media-team-photo-remove');
		let frame;

		if (!$photoId.length || !$preview.length || !$select.length) return;

		$select.on('click', function (event) {
			event.preventDefault();
			if (!frame) {
				frame = wp.media({
					title: 'Pilih foto profil',
					button: { text: 'Gunakan foto ini' },
					library: { type: 'image' },
					multiple: false
				});
				frame.on('select', function () {
					const attachment = frame.state().get('selection').first().toJSON();
					const imageUrl = attachment.sizes && attachment.sizes.thumbnail ? attachment.sizes.thumbnail.url : attachment.url;
					$photoId.val(attachment.id);
					$preview.empty().append($('<img>', { src: imageUrl, alt: '', css: { display: 'block', maxWidth: '180px', height: 'auto' } }));
					$select.text('Ubah Foto');
					$remove.prop('disabled', false);
				});
			}
			frame.open();
		});

		$remove.on('click', function (event) {
			event.preventDefault();
			$photoId.val('0');
			$preview.empty().append($('<p>', { class: 'description', text: 'Belum ada foto profil.' }));
			$select.text('Pilih Foto');
			$remove.prop('disabled', true);
		});
	});
})(jQuery);
