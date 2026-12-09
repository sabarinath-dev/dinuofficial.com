<?php
/**
 * /work: every project as a card (only when Dinu Site > Work is switched on).
 */
defined( 'ABSPATH' ) || exit;
get_header();
?>
<main class="page" id="main">
	<?php dinu_page_hero( dinu_opt( 'work_eyebrow' ), dinu_opt( 'work_title' ), dinu_txt( 'work_intro' ) ); ?>
	<section class="sec pt0">
		<div class="work-grid">
			<?php foreach ( dinu_items( 'dinu_project' ) as $dinu_i => $dinu_p ) : ?>
				<a href="<?php echo esc_url( $dinu_p['url'] ); ?>" class="wk glass card" data-reveal="" data-tilt=""<?php echo dinu_delay( $dinu_i % 3, .08 ); // phpcs:ignore ?>>
					<span class="spot"></span>
					<div class="wk-img"><div style="background-image:url('<?php echo esc_url( dinu_img( $dinu_p['img'], 'large' ) ); ?>')"></div><span class="chip wk-cat"><?php echo esc_html( $dinu_p['cat'] ); ?></span><span class="chip wk-go"><?php echo dinu_arrow_up_right( 14 ); // phpcs:ignore ?></span></div>
					<div class="wk-body"><span class="wk-n"><?php echo esc_html( dinu_pad( $dinu_i + 1 ) ); ?></span><div><h3><?php echo esc_html( $dinu_p['title'] ); ?></h3><p><?php echo esc_html( $dinu_p['summary'] ); ?></p></div></div>
				</a>
			<?php endforeach; ?>
		</div>
	</section>
</main>
<?php
get_footer();
