<?php
/**
 * Pieces used on more than one page (the PHP versions of components/Sections.jsx and Pages.jsx):
 * post card, FAQ, testimonials, contact details, enquiry form, page hero.
 */
defined( 'ABSPATH' ) || exit;

/* ---------- blog card ---------- */
function dinu_post_card( $post, $big = false, $i = 0, $delay = null ) {
	$post  = get_post( $post );
	$thumb = get_post_thumbnail_id( $post );
	$sizes = $big ? '(max-width: 900px) 92vw, 50vw' : '(max-width: 700px) 92vw, 33vw';
	$img   = $thumb ? wp_get_attachment_image( $thumb, 'dinu-cover', false, array( 'sizes' => $sizes, 'loading' => 'lazy', 'decoding' => 'async' ) ) : '';
	$d     = null === $delay ? rtrim( rtrim( number_format( $i * .08, 2, '.', '' ), '0' ), '.' ) . 's' : $delay;
	ob_start();
	?>
	<a href="<?php echo esc_url( get_permalink( $post ) ); ?>" class="post glass card<?php echo $big ? ' big' : ''; ?>" data-reveal="" data-tilt="" style="--d:<?php echo esc_attr( $d ); ?>">
		<span class="spot"></span>
		<div class="post-img"><div><?php echo $img; // phpcs:ignore -- core output ?></div><span class="chip post-cat"><?php echo esc_html( dinu_post_cat( $post ) ); ?></span></div>
		<div class="post-body">
			<div class="post-meta"><span><?php echo esc_html( dinu_date( get_post_time( 'U', false, $post ) ) ); ?></span><i></i><span><?php echo esc_html( dinu_read_time( $post ) . ' ' . dinu_opt( 'read_suffix' ) ); ?></span></div>
			<h3><?php echo esc_html( dinu_title( $post ) ); ?></h3>
			<p><?php echo esc_html( get_the_excerpt( $post ) ); ?></p>
			<span class="post-go"><?php echo esc_html( dinu_opt( 'read_more' ) ); ?> <?php echo dinu_arrow_up_right( 14 ); // phpcs:ignore ?></span>
		</div>
	</a>
	<?php
	return trim( ob_get_clean() );
}

/* ---------- FAQ accordion (first one open); $count limits the questions ---------- */
function dinu_faq( $count = 0 ) {
	$items = dinu_items( 'dinu_faq' );
	if ( $count > 0 ) {
		$items = array_slice( $items, 0, $count );
	}
	?>
	<section id="faq" class="sec">
		<div class="faq-grid">
			<div class="faq-side">
				<?php dinu_head( dinu_opt( 'faq_eyebrow' ), dinu_opt( 'faq_title' ), true ); ?>
				<div class="faq-ask glass" data-reveal=""<?php echo dinu_d( '.2s' ); // phpcs:ignore ?>>
					<p><?php echo esc_html( dinu_opt( 'faq_ask' ) ); ?></p>
					<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="text-link"><?php echo esc_html( dinu_opt( 'faq_ask_link' ) ); ?> <?php echo dinu_arrow_right(); // phpcs:ignore ?></a>
				</div>
			</div>
			<div class="faq-list">
				<?php foreach ( $items as $k => $f ) : ?>
					<div data-reveal=""<?php echo dinu_delay( $k, .06 ); // phpcs:ignore ?>><div class="faq glass<?php echo 0 === $k ? ' open' : ''; ?>">
						<button class="faq-q" aria-expanded="<?php echo 0 === $k ? 'true' : 'false'; ?>">
							<span class="faq-n"><?php echo esc_html( dinu_pad( $k + 1 ) ); ?></span><span class="faq-t"><?php echo esc_html( $f['title'] ); ?></span><span class="pm" aria-hidden="true"></span>
						</button>
						<div class="faq-a"><div><p><?php echo esc_html( $f['a'] ); ?></p></div></div>
					</div></div>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
	<?php
}

/* ---------- testimonials: the first quote is in the page, the rest come from #tstData ---------- */
function dinu_words( $text, $hl ) {
	$parts = ( $hl && false !== mb_strpos( $text, $hl ) )
		? array( array( mb_substr( $text, 0, mb_strpos( $text, $hl ) ), 0 ), array( $hl, 1 ), array( mb_substr( $text, mb_strpos( $text, $hl ) + mb_strlen( $hl ) ), 0 ) )
		: array( array( $text, 0 ) );
	$i   = 0;
	$out = '';
	foreach ( $parts as $p ) {
		foreach ( preg_split( '/(\s+)/u', $p[0], -1, PREG_SPLIT_DELIM_CAPTURE | PREG_SPLIT_NO_EMPTY ) as $w ) {
			$out .= preg_match( '/^\s+$/u', $w ) ? ' ' : '<span class="qw' . ( $p[1] ? ' em' : '' ) . '" style="--i:' . $i++ . '">' . esc_html( $w ) . '</span>';
		}
	}
	return $out;
}
function dinu_avatar( $t, $sm = false ) {
	$img = dinu_img( $t['img'], 'thumbnail' );
	return '<span class="av' . ( $sm ? ' sm' : '' ) . '">' . ( $img ? '<img src="' . esc_url( $img ) . '" alt="">' : esc_html( dinu_initials( $t['title'] ) ) ) . '</span>';
}

/* ---------- contact: details card ---------- */
function dinu_icon( $n ) {
	$p = array(
		'mail'  => 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 1.5V7l8 5.5L20 7v-.5z',
		'pin'   => 'M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z',
		'clock' => 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-.9 4.5v6.3l5 3 .9-1.5-4.1-2.4V6.5z',
		'phone' => 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z',
		'wa'    => 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63.49-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z',
	);
	return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="' . $p[ $n ] . '"/></svg>';
}

function dinu_contact_details() {
	$wa = 'https://wa.me/' . preg_replace( '/\D/', '', (string) dinu_opt( 'whatsapp_number' ) ) . '?text=' . rawurlencode( (string) dinu_opt( 'whatsapp_greeting' ) );
	?>
	<aside class="c-details">
		<div class="avail-card glass<?php echo dinu_opt( 'availability_open' ) ? '' : ' off'; ?>" data-reveal="">
			<span class="pulse"><i></i></span>
			<div><b><?php echo esc_html( dinu_opt( 'availability_label' ) ); ?></b><small><?php echo esc_html( dinu_opt( 'availability_note' ) ); ?></small></div>
		</div>
		<div class="c-item glass card" data-reveal=""<?php echo dinu_d( '.06s' ); // phpcs:ignore ?>><span class="spot"></span>
			<span class="c-ic"><?php echo dinu_icon( 'mail' ); // phpcs:ignore ?></span>
			<div><small><?php echo esc_html( dinu_opt( 'l_email' ) ); ?></small><a href="<?php echo esc_url( 'mailto:' . dinu_opt( 'email' ) ); ?>"><?php echo esc_html( dinu_opt( 'email' ) ); ?></a></div>
			<button class="chip copy" data-copy="<?php echo esc_attr( dinu_opt( 'email' ) ); ?>"><?php echo esc_html( dinu_opt( 'l_copy' ) ); ?></button>
		</div>
		<a href="<?php echo esc_url( 'tel:' . dinu_opt( 'phone_tel' ) ); ?>" class="c-item glass card" data-reveal=""<?php echo dinu_d( '.12s' ); // phpcs:ignore ?>><span class="spot"></span>
			<span class="c-ic"><?php echo dinu_icon( 'phone' ); // phpcs:ignore ?></span><div><small><?php echo esc_html( dinu_opt( 'l_call' ) ); ?></small><span><?php echo esc_html( dinu_opt( 'phone_display' ) ); ?></span></div>
		</a>
		<a href="<?php echo esc_url( $wa ); ?>" target="_blank" rel="noopener noreferrer" class="c-item glass card wa" data-reveal=""<?php echo dinu_d( '.18s' ); // phpcs:ignore ?>><span class="spot"></span>
			<span class="c-ic"><?php echo dinu_icon( 'wa' ); // phpcs:ignore ?></span><div><small><?php echo esc_html( dinu_opt( 'l_whatsapp' ) ); ?></small><span><?php echo esc_html( dinu_opt( 'l_chat' ) ); ?></span></div>
		</a>
		<div class="c-item glass card" data-reveal=""<?php echo dinu_d( '.24s' ); // phpcs:ignore ?>><span class="spot"></span>
			<span class="c-ic"><?php echo dinu_icon( 'pin' ); // phpcs:ignore ?></span><div><small><?php echo esc_html( dinu_opt( 'l_based' ) ); ?></small><span><?php echo esc_html( dinu_opt( 'location' ) ); ?></span><small class="sub"><?php echo esc_html( dinu_opt( 'timezone' ) ); ?> · <?php echo esc_html( dinu_opt( 'l_remote' ) ); ?></small></div>
		</div>
		<div class="c-item glass card" data-reveal=""<?php echo dinu_d( '.3s' ); // phpcs:ignore ?>><span class="spot"></span>
			<span class="c-ic"><?php echo dinu_icon( 'clock' ); // phpcs:ignore ?></span><div><small><?php echo esc_html( dinu_opt( 'l_response' ) ); ?></small><span><?php echo esc_html( dinu_opt( 'response_time' ) ); ?></span></div>
		</div>
		<div class="socials" data-reveal=""<?php echo dinu_d( '.36s' ); // phpcs:ignore ?>>
			<?php foreach ( dinu_list( dinu_opt( 'socials' ) ) as $s ) : $s = array_pad( (array) $s, 3, '' ); ?>
				<a href="<?php echo esc_url( $s[2] ); ?>" target="_blank" rel="noopener noreferrer" class="soc chip"><b><?php echo esc_html( $s[0] ); ?></b><small><?php echo esc_html( $s[1] ); ?></small><?php echo dinu_arrow_up_right( 13 ); // phpcs:ignore ?></a>
			<?php endforeach; ?>
		</div>
	</aside>
	<?php
}

/* ---------- contact: enquiry form (opens WhatsApp or email; assets/js/app.js) ---------- */
function dinu_pills( $name, $options, $value ) {
	echo '<div class="pill-pick" role="radiogroup">';
	foreach ( $options as $o ) {
		echo '<label class="pp chip' . ( $value === $o ? ' on' : '' ) . '"><input type="radio" name="' . esc_attr( $name ) . '" value="' . esc_attr( $o ) . '"' . checked( $value, $o, false ) . '>' . esc_html( $o ) . '</label>';
	}
	echo '</div>';
}
function dinu_contact_form() {
	$tl  = dinu_list( dinu_opt( 'enq_timelines' ) );
	$def = isset( $tl[ max( 0, (int) dinu_opt( 'enq_timeline_default' ) - 1 ) ] ) ? $tl[ max( 0, (int) dinu_opt( 'enq_timeline_default' ) - 1 ) ] : '';
	?>
	<form class="enq">
		<div class="row2">
			<div class="field"><label for="fName"><?php echo esc_html( dinu_opt( 'l_f_name' ) ); ?></label><input id="fName" name="name" class="input" required placeholder="<?php echo esc_attr( dinu_opt( 'l_f_name_ph' ) ); ?>" type="text" autocomplete="name"></div>
			<div class="field"><label for="fEmail"><?php echo esc_html( dinu_opt( 'l_f_email' ) ); ?></label><input id="fEmail" name="email" class="input" required placeholder="<?php echo esc_attr( dinu_opt( 'l_f_email_ph' ) ); ?>" type="email" autocomplete="email"></div>
		</div>
		<div class="row2">
			<div class="field"><label for="fPhone"><?php echo esc_html( dinu_opt( 'l_f_phone' ) ); ?> <em><?php echo esc_html( dinu_opt( 'l_f_optional' ) ); ?></em></label><input id="fPhone" name="phone" class="input" placeholder="<?php echo esc_attr( dinu_opt( 'l_f_phone_ph' ) ); ?>" type="tel" autocomplete="tel"></div>
			<div class="field"><label for="fTopic"><?php echo esc_html( dinu_opt( 'l_f_topic' ) ); ?></label>
				<div class="sel"><select id="fTopic" name="topic" class="input" required>
					<option value="" disabled selected><?php echo esc_html( dinu_opt( 'l_f_choose' ) ); ?></option>
					<?php foreach ( dinu_list( dinu_opt( 'enq_topics' ) ) as $t ) : ?><option><?php echo esc_html( $t ); ?></option><?php endforeach; ?>
				</select></div>
			</div>
		</div>
		<fieldset class="field"><legend><?php echo esc_html( dinu_opt( 'l_f_timeline' ) ); ?></legend><?php dinu_pills( 'timeline', $tl, $def ); ?></fieldset>
		<fieldset class="field"><legend><?php echo esc_html( dinu_opt( 'l_f_budget' ) ); ?> <em><?php echo esc_html( dinu_opt( 'l_f_optional' ) ); ?></em></legend><?php dinu_pills( 'budget', dinu_list( dinu_opt( 'enq_budgets' ) ), '' ); ?></fieldset>
		<div class="field"><label for="fMsg"><?php echo esc_html( dinu_opt( 'l_f_message' ) ); ?></label><textarea id="fMsg" name="message" class="input" required rows="5" placeholder="<?php echo esc_attr( dinu_opt( 'form_message_ph' ) ); ?>"></textarea></div>
		<div class="form-end">
			<button type="submit" class="liquid" data-liquid="<?php echo esc_attr( dinu_opt( 'form_submit' ) ); ?>" style="width:260px;height:60px"></button>
			<button type="button" class="text-link"><?php echo esc_html( dinu_opt( 'form_email' ) ); ?> <?php echo dinu_arrow_right(); // phpcs:ignore ?></button>
		</div>
		<p class="form-note"><?php echo esc_html( dinu_opt( 'form_note' ) ); ?></p>
	</form>
	<?php
}

/* ---------- sub-page hero (eyebrow, big split title, intro) ---------- */
function dinu_page_hero( $eyebrow, $title, $intro = '', $back = null, $extra = '' ) {
	echo '<header class="pg-hero">';
	if ( $back ) {
		echo '<a href="' . esc_url( $back[0] ) . '" class="back" data-hero="">' . dinu_arrow_right( 16 ) . ' ' . esc_html( $back[1] ) . '</a>'; // phpcs:ignore
	}
	echo '<span class="eyebrow" data-hero="">' . esc_html( $eyebrow ) . '</span>';
	echo dinu_split( $title, 'h1', 'pg-h', true ); // phpcs:ignore -- escaped inside
	if ( $intro ) {
		echo '<p class="pg-intro" data-hero="">' . esc_html( $intro ) . '</p>';
	}
	echo $extra; // phpcs:ignore -- built from escaped parts
	echo '</header>';
}
