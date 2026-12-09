<?php
/**
 * A case study. Empty fields fall back to the demo text (challenge, approach, quote).
 */
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$dinu_all = dinu_items( 'dinu_project' );
$dinu_idx = 0;
foreach ( $dinu_all as $dinu_k => $dinu_x ) {
	if ( (int) $dinu_x['id'] === get_the_ID() ) {
		$dinu_idx = $dinu_k;
	}
}
$dinu_p    = $dinu_all[ $dinu_idx ];
$dinu_def  = dinu_demo()['CASE_DEFAULTS'];
$dinu_n    = count( $dinu_all );
$dinu_next = $dinu_all[ ( $dinu_idx + 1 ) % $dinu_n ];
$dinu_gal  = array( $dinu_all[ ( $dinu_idx + 3 ) % $dinu_n ]['img'], $dinu_all[ ( $dinu_idx + 5 ) % $dinu_n ]['img'] );
$dinu_ch   = $dinu_p['challenge'] ? $dinu_p['challenge'] : $dinu_def['challenge'];
$dinu_ap   = $dinu_p['approach'] ? array_map( function ( $r ) { $r = array_pad( (array) $r, 2, '' ); return array( 'title' => $r[0], 'text' => $r[1] ); }, $dinu_p['approach'] ) : $dinu_def['approach'];
$dinu_res  = $dinu_p['results'];
$dinu_q    = $dinu_p['quote_text'] ? array( 'text' => $dinu_p['quote_text'], 'name' => $dinu_p['quote_name'], 'role' => $dinu_p['quote_role'] ) : $dinu_def['quote'];
$dinu_meta = '<dl class="cs-meta" data-hero="">';
foreach ( array( dinu_opt( 'l_cs_client' ) => 'client', dinu_opt( 'l_cs_role' ) => 'role', dinu_opt( 'l_cs_year' ) => 'year', dinu_opt( 'l_cs_timeline' ) => 'duration' ) as $dinu_l => $dinu_f ) {
	if ( $dinu_p[ $dinu_f ] ) {
		$dinu_meta .= '<div><dt>' . esc_html( $dinu_l ) . '</dt><dd>' . esc_html( $dinu_p[ $dinu_f ] ) . '</dd></div>';
	}
}
$dinu_meta .= '</dl>';
?>
<main class="page" id="main">
	<article class="cs">
		<?php dinu_page_hero( $dinu_p['cat'], $dinu_p['title'], $dinu_p['summary'], array( get_post_type_archive_link( 'dinu_project' ), dinu_opt( 'l_cs_all' ) ), $dinu_meta ); ?>
		<div class="cs-cover" data-reveal=""><div class="cs-cover-in glass"><div class="cs-img" data-parallax=".12" style="background-image:url('<?php echo esc_url( dinu_img( $dinu_p['img'] ) ); ?>')"></div></div></div>
		<section class="sec cs-sec">
			<div class="cs-row">
				<div class="cs-label" data-reveal=""><span>01</span><?php echo esc_html( dinu_opt( 'l_cs_challenge' ) ); ?></div>
				<div class="cs-text"><?php foreach ( $dinu_ch as $dinu_i => $dinu_t ) : ?><p data-reveal=""<?php echo dinu_delay( $dinu_i, .08 ); // phpcs:ignore ?>><?php echo esc_html( $dinu_t ); ?></p><?php endforeach; ?></div>
			</div>
			<div class="cs-row">
				<div class="cs-label" data-reveal=""><span>02</span><?php echo esc_html( dinu_opt( 'l_cs_approach' ) ); ?></div>
				<ol class="cs-steps">
					<?php foreach ( $dinu_ap as $dinu_i => $dinu_s ) : ?>
						<li class="glass card" data-reveal=""<?php echo dinu_delay( $dinu_i, .08 ); // phpcs:ignore ?>><span class="spot"></span><span class="cs-sn"><?php echo esc_html( dinu_pad( $dinu_i + 1 ) ); ?></span><div><h3><?php echo esc_html( $dinu_s['title'] ); ?></h3><p><?php echo esc_html( $dinu_s['text'] ); ?></p></div></li>
					<?php endforeach; ?>
				</ol>
			</div>
			<?php if ( $dinu_res ) : ?>
				<div class="cs-row">
					<div class="cs-label" data-reveal=""><span>03</span><?php echo esc_html( dinu_opt( 'l_cs_results' ) ); ?></div>
					<div class="cs-results">
						<?php foreach ( $dinu_res as $dinu_i => $dinu_r ) : $dinu_r = array_pad( (array) $dinu_r, 3, '' ); ?>
							<div class="stat glass" data-reveal=""<?php echo dinu_delay( $dinu_i, .1 ); // phpcs:ignore ?>><div class="stat-light"></div><div class="stat-fig"><span data-count="<?php echo esc_attr( (float) $dinu_r[0] ); ?>">0</span><span class="stat-suf"><?php echo esc_html( $dinu_r[1] ); ?></span></div><div class="stat-line"></div><div class="stat-label"><?php echo esc_html( $dinu_r[2] ); ?></div></div>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
			<div class="cs-gallery">
				<?php foreach ( $dinu_gal as $dinu_i => $dinu_g ) : ?><div class="cs-g glass" data-reveal=""<?php echo dinu_delay( $dinu_i, .1 ); // phpcs:ignore ?>><div data-parallax="<?php echo $dinu_i ? '.08' : '-.08'; ?>" style="background-image:url('<?php echo esc_url( dinu_img( $dinu_g, 'large' ) ); ?>')"></div></div><?php endforeach; ?>
			</div>
			<figure class="cs-quote" data-reveal="">
				<blockquote>&ldquo;<?php echo esc_html( $dinu_q['text'] ); ?>&rdquo;</blockquote>
				<figcaption><b><?php echo esc_html( $dinu_q['name'] ); ?></b> · <?php echo esc_html( $dinu_q['role'] ); ?></figcaption>
			</figure>
		</section>
		<section class="sec cs-end">
			<a href="<?php echo esc_url( $dinu_next['url'] ); ?>" class="next-p" data-reveal="">
				<span class="eyebrow"><?php echo esc_html( dinu_opt( 'l_cs_next' ) ); ?></span>
				<span class="next-t"><?php echo esc_html( $dinu_next['title'] ); ?><?php echo dinu_arrow_up_right( 48, 1.6 ); // phpcs:ignore ?></span>
				<span class="next-img" style="background-image:url('<?php echo esc_url( dinu_img( $dinu_next['img'], 'large' ) ); ?>')"></span>
			</a>
			<div class="cs-cta glass" data-reveal="">
				<p><?php echo esc_html( dinu_opt( 'cs_cta' ) ); ?></p>
				<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="talk-btn btn-red"><?php echo esc_html( dinu_opt( 'cs_cta_button' ) ); ?></a>
			</div>
		</section>
	</article>
</main>
<?php
get_footer();
