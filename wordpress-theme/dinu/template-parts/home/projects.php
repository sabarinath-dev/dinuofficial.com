<?php
/* PROJECTS: 3-D rail into a grid; the cards are added by assets/js/motion.js. Hidden until Work is switched on. */
defined( 'ABSPATH' ) || exit;
if ( ! dinu_show_work() || ! dinu_items( 'dinu_project' ) ) {
	return;
}
$dinu_more = dinu_work_url();
?>
<section id="projects">
	<div class="p-sticky">
		<div class="p-head">
			<span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'projects_eyebrow' ) ); ?></span>
			<h2 class="h2" data-reveal=""<?php echo dinu_d( '.08s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'projects_title' ) ); ?></h2>
			<div class="bar" data-reveal=""<?php echo dinu_d( '.16s' ); // phpcs:ignore ?>></div>
			<a href="<?php echo esc_url( $dinu_more ); ?>" class="more-btn glass hov" data-reveal=""<?php echo dinu_d( '.24s' ); // phpcs:ignore ?><?php echo preg_match( '#^https?://#', $dinu_more ) && false === strpos( $dinu_more, home_url() ) ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="#ef4444"><path d="M4 11h4v9H4zM10 4h4v16h-4zM16 8h4v12h-4z"/></svg>
				<span><?php echo esc_html( dinu_opt( 'projects_more' ) ); ?></span><span class="arr">↗</span>
			</a>
		</div>
		<div class="p-scene" id="pScene"><div class="p-world" id="pWorld"></div></div>
		<div class="p-progress"><i id="pProg"></i></div>
	</div>
	<div class="p-tip glass" id="pTip"><span class="c"></span><span class="t"></span><span class="s"></span></div>
</section>
