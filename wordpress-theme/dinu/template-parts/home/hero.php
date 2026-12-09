<?php
/* HERO: the glass shards are added by assets/js/motion.js from the hero banner */
defined( 'ABSPATH' ) || exit;
$dinu_work = dinu_show_work();
?>
<section id="hero">
	<div class="stage">
		<div class="banner" id="banner">
			<div class="hero-copy" id="heroCopy">
				<div class="hero-copy-in">
					<span class="kicker" data-hero=""><?php echo esc_html( dinu_opt( 'kicker' ) ); ?></span>
					<h1 class="h1" data-hero=""><?php echo esc_html( dinu_opt( 'name' ) ); ?><span class="sr-only">, <?php echo esc_html( mb_strtolower( dinu_opt( 'role1' ) . ' ' . dinu_opt( 'role2' ) ) . ' in ' . dinu_opt( 'location' ) ); ?></span></h1>
					<div class="role" data-hero=""><span><?php echo esc_html( dinu_opt( 'role1' ) ); ?></span><b>/</b><span><?php echo esc_html( dinu_opt( 'role2' ) ); ?></span></div>
					<p class="tag" data-hero=""><?php echo esc_html( dinu_opt( 'tagline' ) ); ?></p>
					<div class="ctas" data-hero="">
						<a href="<?php echo $dinu_work ? '#projects' : '#services'; ?>" class="cta-glow"><span class="cg-txt"><?php echo esc_html( dinu_opt( $dinu_work ? 'hero_cta_work' : 'hero_cta_services' ) ); ?></span><span class="cg-ar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span></a>
						<a href="<?php echo esc_url( dinu_contact_url() ); ?>" class="btn-ghost glass hov"><?php echo esc_html( dinu_opt( 'hero_cta_contact' ) ); ?></a>
					</div>
				</div>
			</div>
		</div>
	</div>
	<?php dinu_ability_button( 'ab-hero glass', dinu_opt( 'ability_button' ) ); ?>
	<div class="scroll-cue"><span></span><?php echo esc_html( dinu_opt( 'scroll_cue' ) ); ?></div>
</section>
