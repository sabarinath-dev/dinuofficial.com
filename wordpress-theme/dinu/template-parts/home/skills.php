<?php
/* SKILLS: 3-D rail into a grid; the cards are drawn by assets/js/skill-rail.js. The hidden list carries the same text for search engines and screen readers. */
defined( 'ABSPATH' ) || exit;
?>
<section id="skills" class="s-rail">
	<div class="p-sticky">
		<div class="p-head">
			<span class="eyebrow" data-reveal=""><?php echo esc_html( dinu_opt( 'skills_eyebrow' ) ); ?></span>
			<h2 class="h2" data-reveal=""<?php echo dinu_d( '.08s' ); // phpcs:ignore ?>><?php echo esc_html( dinu_opt( 'skills_title' ) ); ?></h2>
			<div class="bar" data-reveal=""<?php echo dinu_d( '.16s' ); // phpcs:ignore ?>></div>
		</div>
		<ul class="sr-only">
			<?php foreach ( dinu_items( 'dinu_skill' ) as $dinu_s ) : ?>
				<li><h3><?php echo esc_html( $dinu_s['title'] ); ?></h3><p><?php echo esc_html( $dinu_s['sub'] . ', ' . $dinu_s['level'] . '. Tools: ' . implode( ', ', (array) $dinu_s['tools'] ) . '.' ); ?></p></li>
			<?php endforeach; ?>
		</ul>
		<div class="p-scene" id="sScene"><div class="p-world" id="sWorld"></div></div>
		<div class="p-progress"><i id="sProg"></i></div>
	</div>
</section>
