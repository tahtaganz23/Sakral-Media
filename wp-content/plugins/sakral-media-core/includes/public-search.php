<?php
/** Batasi pencarian publik pada berita. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Cari hanya pos berita pada query utama pencarian publik.
 *
 * @param WP_Query $query Query WordPress saat ini.
 */
function sakral_media_core_limit_public_search_to_news( $query ) {
	if ( is_admin() || ! $query->is_main_query() || ! $query->is_search() ) {
		return;
	}

	$query->set( 'post_type', 'post' );
}
add_action( 'pre_get_posts', 'sakral_media_core_limit_public_search_to_news', 9 );
