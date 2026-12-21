<?php
/* Bij het verwijderen van de plugin: alleen de eigen gegevens weg. De pagina's blijven staan. */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
delete_option( 'vwh_paginas' );
delete_post_meta_by_key( '_vwh_id' );
delete_post_meta_by_key( '_vwh_tekst' );
