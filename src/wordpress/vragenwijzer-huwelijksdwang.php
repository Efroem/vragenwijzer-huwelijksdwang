<?php
/**
 * Plugin Name:       Vragenwijzer huwelijksdwang en uitbuiting
 * Description:       Zet de vragenwijzer en de uitlegpagina's op deze website. Alles begint als concept; jij bepaalt wat online komt.
 * Version:           {{VERSIE}}
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Studenten van de minor Mensenhandel, Hogeschool Rotterdam
 * Update URI:        false
 *
 * De plugin haalt niets op bij andere servers, plaatst geen cookies en bewaart geen antwoorden van bezoekers.
 * Shortcode: [vragenwijzer] of [vragenwijzer taal="en"] (nl, en, ar).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const VWH_VERSIE = '{{VERSIE}}';
const VWH_OPTIE  = 'vwh_paginas'; // [ id van de pagina in de plugin => nummer van de pagina in WordPress ]

/** De lijst met pagina's uit inhoud/paginas.json, met de id als sleutel. */
function vwh_lijst() {
	static $lijst = null;
	if ( null === $lijst ) {
		$lijst = array();
		foreach ( (array) json_decode( (string) file_get_contents( __DIR__ . '/inhoud/paginas.json' ), true ) as $pagina ) {
			$lijst[ $pagina['id'] ] = $pagina;
		}
	}
	return $lijst;
}

/** De pagina in WordPress die bij een id hoort, of null als die er niet (meer) is. */
function vwh_post( $id ) {
	$nummers = get_option( VWH_OPTIE, array() );
	$post    = empty( $nummers[ $id ] ) ? null : get_post( (int) $nummers[ $id ] );
	return $post && 'trash' !== $post->post_status ? $post : null;
}

/* ---------- De vragenwijzer op een pagina ---------- */

add_action( 'wp_enqueue_scripts', 'vwh_bestanden' );
function vwh_bestanden() {
	wp_register_style( 'vwh', plugins_url( 'vragenwijzer.css', __FILE__ ), array(), VWH_VERSIE );
	wp_register_style( 'vwh-paginas', plugins_url( 'paginas.css', __FILE__ ), array(), VWH_VERSIE );
	wp_register_script( 'vwh', plugins_url( 'vragenwijzer.js', __FILE__ ), array(), VWH_VERSIE, true );
	$post = is_singular() ? get_post() : null;
	if ( $post && has_shortcode( $post->post_content, 'vragenwijzer' ) ) {
		wp_enqueue_style( 'vwh' );
	}
	if ( $post && get_post_meta( $post->ID, '_vwh_id', true ) ) {
		wp_enqueue_style( 'vwh-paginas' );
	}
}

add_filter( 'body_class', 'vwh_body_class' );
function vwh_body_class( $klassen ) {
	if ( is_singular() && get_post_meta( get_the_ID(), '_vwh_id', true ) ) {
		$klassen[] = 'vwh-pagina';
	}
	return $klassen;
}

add_shortcode( 'vragenwijzer', 'vwh_shortcode' );
function vwh_shortcode( $atts ) {
	static $getoond = false;
	if ( $getoond ) {
		return ''; // Eén vragenwijzer per pagina.
	}
	$atts    = shortcode_atts( array( 'taal' => 'nl' ), $atts, 'vragenwijzer' );
	$bestand = __DIR__ . '/inhoud/vragenwijzer-' . sanitize_key( $atts['taal'] ) . '.html';
	if ( ! is_readable( $bestand ) ) {
		$bestand = __DIR__ . '/inhoud/vragenwijzer-nl.html';
	}
	$getoond = true;
	wp_enqueue_style( 'vwh' );
	wp_enqueue_script( 'vwh' );
	$html = (string) file_get_contents( $bestand );
	if ( 'nl' === $atts['taal'] ) {
		$html = vwh_contactgegevens( $html );
	}
	// Links in de vragenwijzer: alleen naar pagina's die online staan (of die de ingelogde beheerder mag bekijken).
	return vwh_links(
		$html,
		function ( $id ) {
			$post = vwh_post( $id );
			return $post && ( 'publish' === $post->post_status || current_user_can( 'edit_post', $post->ID ) ) ? get_permalink( $post ) : '';
		}
	);
}

/**
 * De contactgegevens van een organisatie op de pagina "Hulp en contact": [ lijst (HTML), controledatum ], of null als de
 * pagina niet online staat of de organisatie er niet op staat.
 */
function vwh_contact_van_pagina( $org ) {
	$post = vwh_post( 'hulp' );
	if ( ! $post || 'publish' !== $post->post_status
		|| ! preg_match( '~<article[^>]*\sid="org-' . preg_quote( $org, '~' ) . '"[^>]*>(.*?)</article>~s', $post->post_content, $artikel )
		|| ! preg_match( '~<ul[^>]*>(.*?)</ul>~s', $artikel[1], $lijst ) ) {
		return null;
	}
	preg_match( '~Gegevens gecontroleerd op [^<]+~', $artikel[1], $datum );
	return array( wp_kses_post( $lijst[1] ), $datum ? esc_html( trim( html_entity_decode( $datum[0] ) ) ) : '' );
}

/** De vragenwijzer neemt telefoonnummers en tijden over van de pagina "Hulp en contact": één plek om ze te wijzigen. */
function vwh_contactgegevens( $html ) {
	return preg_replace_callback(
		'~<template data-vw-org="([\w-]+)">.*?</template>~s',
		function ( $m ) {
			$contact = vwh_contact_van_pagina( $m[1] );
			if ( ! $contact ) {
				return $m[0];
			}
			$kaart = preg_replace_callback(
				'~(<ul class="org__contact">).*?(</ul>)~s',
				function ( $u ) use ( $contact ) {
					return $u[1] . $contact[0] . $u[2];
				},
				$m[0]
			);
			return preg_replace( '~Gegevens gecontroleerd op [^<]+~', $contact[1], $kaart );
		},
		$html
	);
}

/**
 * Vult {{link:id}} in. $adres( id ) geeft het adres of een lege tekst. Zonder adres blijft de tekst van de link staan,
 * maar is het geen link meer.
 */
function vwh_links( $html, $adres ) {
	$html = preg_replace_callback(
		'~<a\b[^>]*\shref="\{\{link:([^}]+)\}\}[^"]*"[^>]*>(.*?)</a>~s',
		function ( $m ) use ( $adres ) {
			$url = $adres( $m[1] );
			return $url ? str_replace( '{{link:' . $m[1] . '}}', esc_url( $url ), $m[0] ) : $m[2];
		},
		$html
	);
	return preg_replace_callback(
		'~\{\{link:([^}]+)\}\}~',
		function ( $m ) use ( $adres ) {
			return esc_url( $adres( $m[1] ) );
		},
		$html
	);
}

/* WP Rocket (snelheidsplugin): de vragenwijzer meteen laden en de stijlen niet inkorten. */
add_filter( 'rocket_delay_js_exclusions', 'vwh_uitzondering' );
add_filter( 'rocket_rucss_external_exclusions', 'vwh_uitzondering' );
function vwh_uitzondering( $lijst ) {
	$lijst   = (array) $lijst;
	$lijst[] = 'vragenwijzer-huwelijksdwang';
	return $lijst;
}

/* ---------- Het beheerscherm ---------- */

if ( ! is_admin() ) {
	return;
}

add_action( 'admin_menu', 'vwh_menu' );
function vwh_menu() {
	add_menu_page( 'Vragenwijzer', 'Vragenwijzer', 'manage_options', 'vwh', 'vwh_scherm', 'dashicons-yes-alt', 21 );
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'vwh_actielink' );
function vwh_actielink( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'admin.php?page=vwh' ) ) . '">Begin hier</a>' );
	return $links;
}

/** Controleert de rechten en het formulier; stopt als er iets niet klopt. */
function vwh_controle( $actie ) {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Je hebt geen rechten om dit te doen.' );
	}
	check_admin_referer( $actie );
}

/** De aangevinkte pagina's uit het formulier (alleen id's die bestaan, in de volgorde van de lijst). */
function vwh_gekozen() {
	// phpcs:ignore WordPress.Security.NonceVerification.Missing -- vwh_controle() is al gedaan.
	$gekozen = isset( $_POST['paginas'] ) ? array_map( 'sanitize_text_field', wp_unslash( (array) $_POST['paginas'] ) ) : array();
	return array_values( array_intersect( array_keys( vwh_lijst() ), $gekozen ) );
}

function vwh_terug( $melding, $aantal, $anker ) {
	wp_safe_redirect( admin_url( 'admin.php?page=vwh&melding=' . $melding . '&aantal=' . (int) $aantal . '#' . $anker ) );
	exit;
}

/** Stap 1: pagina's aanmaken als concept. Pagina's die niemand heeft aangepast, krijgen de nieuwste tekst. */
add_action( 'admin_post_vwh_maak', 'vwh_maak' );
function vwh_maak() {
	vwh_controle( 'vwh_maak' );
	$lijst   = vwh_lijst();
	$nummers = get_option( VWH_OPTIE, array() );
	$boven   = isset( $_POST['ouder'] ) ? absint( $_POST['ouder'] ) : 0;
	$nieuw   = 0;
	// Eerst alle pagina's, daarna de teksten: dan kloppen de links tussen de pagina's.
	foreach ( vwh_gekozen() as $id ) {
		if ( vwh_post( $id ) ) {
			continue;
		}
		$ouder  = $lijst[ $id ]['ouder'] ? vwh_post( $lijst[ $id ]['ouder'] ) : null;
		$nummer = wp_insert_post(
			array(
				'post_type'    => 'page',
				'post_status'  => 'draft',
				'post_title'   => wp_slash( $lijst[ $id ]['titel'] ),
				'post_name'    => $lijst[ $id ]['slug'],
				'post_excerpt' => wp_slash( $lijst[ $id ]['beschrijving'] ),
				'post_parent'  => $ouder ? $ouder->ID : $boven,
				'menu_order'   => $lijst[ $id ]['volgorde'],
			)
		);
		if ( ! $nummer ) {
			continue;
		}
		$nummers[ $id ] = $nummer;
		update_option( VWH_OPTIE, $nummers, false );
		update_post_meta( $nummer, '_vwh_id', $id );
		update_post_meta( $nummer, '_vwh_tekst', md5( '' ) );
		++$nieuw;
	}
	foreach ( array_keys( $lijst ) as $id ) {
		$post = vwh_post( $id );
		if ( ! $post || md5( $post->post_content ) !== get_post_meta( $post->ID, '_vwh_tekst', true ) ) {
			continue; // Bestaat niet, of is met de hand aangepast.
		}
		$tekst = vwh_links(
			(string) file_get_contents( __DIR__ . '/inhoud/' . str_replace( '/', '--', $id ) . '.html' ),
			function ( $doel ) {
				$pagina = vwh_post( $doel );
				// Dit adres blijft werken als de pagina een andere naam krijgt.
				return $pagina ? home_url( '/?page_id=' . $pagina->ID ) : '';
			}
		);
		wp_update_post(
			array(
				'ID'           => $post->ID,
				'post_content' => wp_slash( $tekst ),
			)
		);
		update_post_meta( $post->ID, '_vwh_tekst', md5( get_post( $post->ID )->post_content ) );
	}
	vwh_terug( 'gemaakt', $nieuw, 'stap-2' );
}

/** Stap 2: de aangevinkte concepten online zetten. */
add_action( 'admin_post_vwh_publiceer', 'vwh_publiceer' );
function vwh_publiceer() {
	vwh_controle( 'vwh_publiceer' );
	if ( empty( $_POST['nagekeken'] ) ) {
		vwh_terug( 'niet-nagekeken', 0, 'stap-2' );
	}
	$aantal = 0;
	foreach ( vwh_gekozen() as $id ) {
		$post = vwh_post( $id );
		if ( $post && 'publish' !== $post->post_status ) {
			wp_publish_post( $post->ID );
			++$aantal;
		}
	}
	vwh_terug( 'online', $aantal, 'stap-3' );
}

/** Stap 3: pagina's toevoegen onder een bestaande knop in het menu. */
add_action( 'admin_post_vwh_inmenu', 'vwh_inmenu' );
function vwh_inmenu() {
	vwh_controle( 'vwh_inmenu' );
	$knop  = isset( $_POST['knop'] ) ? absint( $_POST['knop'] ) : 0;
	$menus = $knop ? wp_get_object_terms( $knop, 'nav_menu', array( 'fields' => 'ids' ) ) : array();
	if ( ! $menus || is_wp_error( $menus ) ) {
		vwh_terug( 'geen-knop', 0, 'stap-3' );
	}
	$aanwezig = array();
	foreach ( (array) wp_get_nav_menu_items( $menus[0] ) as $item ) {
		if ( (int) $item->menu_item_parent === $knop ) {
			$aanwezig[] = (int) $item->object_id;
		}
	}
	$aantal = 0;
	foreach ( vwh_gekozen() as $id ) {
		$post = vwh_post( $id );
		if ( ! $post || 'publish' !== $post->post_status || in_array( $post->ID, $aanwezig, true ) ) {
			continue;
		}
		wp_update_nav_menu_item(
			$menus[0],
			0,
			array(
				'menu-item-object-id' => $post->ID,
				'menu-item-object'    => 'page',
				'menu-item-type'      => 'post_type',
				'menu-item-parent-id' => $knop,
				'menu-item-status'    => 'publish',
			)
		);
		++$aantal;
	}
	vwh_terug( 'in-menu', $aantal, 'stap-3' );
}

function vwh_melding() {
	// phpcs:disable WordPress.Security.NonceVerification.Recommended -- alleen tekst tonen.
	$soort  = isset( $_GET['melding'] ) ? sanitize_key( $_GET['melding'] ) : '';
	$aantal = isset( $_GET['aantal'] ) ? absint( $_GET['aantal'] ) : 0;
	// phpcs:enable
	$paginas = 1 === $aantal ? '1 pagina' : $aantal . ' pagina\'s';
	$staan   = 1 === $aantal ? ' staat' : ' staan';
	$teksten = array(
		'gemaakt'        => array( 'success', $aantal ? 'Gelukt: ' . $paginas . $staan . ' klaar als concept. Bezoekers zien ze nog niet. Ga verder met stap 2.' : 'Er zijn geen nieuwe pagina\'s bijgekomen. Pagina\'s die je niet zelf had aangepast, hebben de nieuwste tekst.' ),
		'online'         => $aantal
			? array( 'success', $paginas . $staan . ' nu online. Ga verder met stap 3.' )
			: array( 'warning', 'Er is niets online gezet: je had geen pagina\'s aangevinkt, of ze stonden al online.' ),
		'niet-nagekeken' => array( 'error', 'Er is niets online gezet. Zet eerst het vinkje bij "De inhoud is nagekeken".' ),
		'in-menu'        => $aantal
			? array( 'success', $paginas . $staan . ' nu in het submenu. Bekijk je website om het te controleren.' )
			: array( 'warning', 'Er is niets toegevoegd: je had geen pagina\'s aangevinkt, of ze stonden al in dit submenu.' ),
		'geen-knop'      => array( 'error', 'Kies eerst onder welke knop de pagina\'s moeten komen.' ),
	);
	if ( isset( $teksten[ $soort ] ) ) {
		printf( '<div class="notice notice-%s"><p>%s</p></div>', esc_attr( $teksten[ $soort ][0] ), esc_html( $teksten[ $soort ][1] ) );
	}
}

/** Begin van een formulier dat naar vwh_<actie> gaat. */
function vwh_formulier( $actie ) {
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="' . esc_attr( $actie ) . '">';
	wp_nonce_field( $actie );
}

function vwh_vakje( $id, $aan, $label ) {
	printf(
		'<label><input type="checkbox" name="paginas[]" value="%s"%s> %s</label>',
		esc_attr( $id ),
		checked( $aan, true, false ),
		esc_html( $label )
	);
}

function vwh_scherm() {
	$lijst   = vwh_lijst();
	$gemaakt = array_filter( array_map( 'vwh_post', array_combine( array_keys( $lijst ), array_keys( $lijst ) ) ) );
	$online  = array_filter(
		$gemaakt,
		function ( $post ) {
			return 'publish' === $post->post_status;
		}
	);
	echo '<div class="wrap"><h1>Vragenwijzer huwelijksdwang en uitbuiting</h1>';
	vwh_melding();
	echo '<p>In drie stappen staat alles op je website. Er komt niets online zonder dat jij dat kiest.</p>';

	// Stap 1.
	echo '<h2 id="stap-1">Stap 1. Maak de pagina\'s aan</h2>';
	echo '<p>De pagina\'s komen als <strong>concept</strong> in WordPress. Links tussen de pagina\'s kloppen meteen. Weet je het niet? Laat de vinkjes staan zoals ze zijn.</p>';
	vwh_formulier( 'vwh_maak' );
	echo '<p><label for="vwh-ouder"><strong>Onder welke pagina moeten ze komen?</strong></label><br>';
	wp_dropdown_pages(
		array(
			'name'             => 'ouder',
			'id'               => 'vwh-ouder',
			'show_option_none' => '(geen: als losse pagina\'s)',
			'selected'         => isset( $gemaakt['vragenwijzer'] ) ? $gemaakt['vragenwijzer']->post_parent : 0,
			'exclude'          => implode( ',', wp_list_pluck( $gemaakt, 'ID' ) ), // phpcs:ignore WordPressVIPMinimum.Performance.WPQueryParams.PostNotIn_exclude
		)
	);
	echo '<br><span class="description">Bijvoorbeeld "Ik ben een professional". Dit bepaalt alleen het webadres.</span></p><fieldset><legend class="screen-reader-text">Pagina\'s</legend>';
	$groep = '';
	foreach ( $lijst as $id => $pagina ) {
		if ( $groep !== $pagina['groep'] ) {
			echo ( $groep ? '</ul>' : '' ) . '<h3>' . esc_html( $pagina['groep'] ) . '</h3><ul>';
			$groep = $pagina['groep'];
		}
		echo '<li' . ( $pagina['ouder'] ? ' style="margin-inline-start:2em"' : '' ) . '>';
		if ( isset( $gemaakt[ $id ] ) ) {
			echo '✓ ' . esc_html( $pagina['titel'] ) . ' <em>(aangemaakt)</em>';
		} else {
			vwh_vakje( $id, $pagina['standaard'], $pagina['titel'] );
		}
		echo '</li>';
	}
	echo '</ul></fieldset>';
	submit_button( $gemaakt ? 'Maak aan en werk bij' : 'Maak de pagina\'s aan als concept' );
	if ( $gemaakt ) {
		echo '<p class="description">Deze knop zet ook de nieuwste tekst in pagina\'s die je niet zelf hebt aangepast. Pagina\'s die je wel hebt aangepast, blijven zoals ze zijn.</p>';
	}
	echo '</form>';

	// Stap 2.
	echo '<h2 id="stap-2">Stap 2. Kijk alles na en zet het online</h2>';
	if ( ! $gemaakt ) {
		echo '<p>Doe eerst stap 1.</p>';
	} else {
		echo '<p>Open elke pagina, lees de tekst en pas aan wat je wilt. Gele teksten tussen [haken] moeten nog worden ingevuld of gecontroleerd.</p>';
		vwh_formulier( 'vwh_publiceer' );
		echo '<table class="widefat striped"><thead><tr><th>Pagina</th><th>Status</th><th>Nog in te vullen</th><th>Openen</th></tr></thead><tbody>';
		foreach ( $gemaakt as $id => $post ) {
			$open  = preg_match_all( '/\[(AANVULLEN|CONTROLEREN)/', $post->post_content );
			$staat = isset( $online[ $id ] );
			echo '<tr><td>';
			if ( $staat ) {
				echo esc_html( get_the_title( $post ) );
			} else {
				vwh_vakje( $id, ! $open, get_the_title( $post ) );
			}
			echo '</td><td>' . ( $staat ? 'Online' : 'Concept' ) . '</td><td>' . ( $open ? '<strong>' . (int) $open . '</strong>' : '-' ) . '</td><td>';
			echo '<a href="' . esc_url( $staat ? get_permalink( $post ) : get_preview_post_link( $post ) ) . '">Bekijken</a> | <a href="' . esc_url( get_edit_post_link( $post ) ) . '">Bewerken</a></td></tr>';
		}
		echo '</tbody></table>';
		if ( isset( $online['hulp'] ) ) {
			$mist = array_filter(
				array( 'veilig-thuis', 'lkha', 'nederland-wereldwijd', 'kindertelefoon', 'comensha' ),
				function ( $org ) {
					return ! vwh_contact_van_pagina( $org );
				}
			);
			echo '<p>' . ( $mist
				? '<strong>Let op:</strong> de vragenwijzer vindt op de pagina "Hulp en contact" geen contactgegevens van: ' . esc_html( implode( ', ', $mist ) ) . '. Voor deze organisaties toont de vragenwijzer de gegevens uit de plugin. Controleer of die nog kloppen.'
				: '✓ De vragenwijzer gebruikt de contactgegevens van de pagina "Hulp en contact". Wijzig je daar een telefoonnummer, dan klopt het ook in de vragenwijzer.' ) . '</p>';
		}
		if ( count( $online ) < count( $gemaakt ) ) {
			echo '<p><label><input type="checkbox" name="nagekeken" value="1"> De inhoud is nagekeken. De beslisregels van de vragenwijzer zijn getoetst door een juridisch expert.</label></p>';
			submit_button( 'Zet de aangevinkte pagina\'s online' );
		}
		echo '</form>';
	}

	// Stap 3.
	echo '<h2 id="stap-3">Stap 3. Zet de pagina\'s in het menu</h2>';
	$menus = wp_get_nav_menus();
	$keuze = array_filter(
		array_keys( $online ),
		function ( $id ) use ( $lijst ) {
			return ! $lijst[ $id ]['ouder'];
		}
	);
	if ( ! $keuze ) {
		echo '<p>Doe eerst stap 2. Alleen pagina\'s die online staan, kunnen in het menu.</p>';
	} elseif ( ! $menus ) {
		echo '<p>Je website heeft nog geen klassiek menu. Voeg de pagina\'s toe via <strong>Weergave</strong> &gt; <strong>Editor</strong> &gt; <strong>Navigatie</strong>.</p>';
	} else {
		echo '<p>Kies de knop waar het submenu bij hoort. De pagina\'s staan daarna meteen in het submenu op je website.</p>';
		vwh_formulier( 'vwh_inmenu' );
		echo '<p><label for="vwh-knop"><strong>Onder welke knop?</strong></label><br><select name="knop" id="vwh-knop"><option value="">(kies een knop)</option>';
		foreach ( $menus as $menu ) {
			echo '<optgroup label="' . esc_attr( $menu->name ) . '">';
			foreach ( (array) wp_get_nav_menu_items( $menu ) as $item ) {
				if ( ! (int) $item->menu_item_parent ) {
					echo '<option value="' . (int) $item->ID . '">' . esc_html( $item->title ) . '</option>';
				}
			}
			echo '</optgroup>';
		}
		echo '</select></p><ul>';
		foreach ( $keuze as $id ) {
			echo '<li>';
			vwh_vakje( $id, $lijst[ $id ]['menu'], $lijst[ $id ]['titel'] );
			echo '</li>';
		}
		echo '</ul>';
		submit_button( 'Zet in het submenu' );
		echo '</form><p>De volgorde wijzigen of iets weghalen? Dat doe je bij <a href="' . esc_url( admin_url( 'nav-menus.php' ) ) . '">Weergave &gt; Menu\'s</a>.</p>';
	}
	echo '<h2>Alleen de vragenwijzer op een eigen pagina?</h2><p>Zet deze tekst op die pagina: <code>[vragenwijzer]</code></p></div>';
}
