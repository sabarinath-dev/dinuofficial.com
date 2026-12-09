<?php
/**
 * The intro: the emblem draws itself, the slogan rises, the veil splits (timed in assets/js/motion.js).
 * Customizer > Motion can shorten it or switch it off.
 */
defined( 'ABSPATH' ) || exit;
if ( ! dinu_mod( 'dinu_loader' ) ) {
	return;
}
$dinu_emblem = 'M95 505 224 138 414 151 248 161 153 460 352 410 512 254 480 226 315 202 481 206 532 254 372 422Z';
$dinu_words  = preg_split( '/\s+/', trim( (string) dinu_opt( 'loader_words' ) ) );
?>
<div class="loader" id="loader">
	<div class="ld-veil" aria-hidden="true"><i></i><i></i></div>
	<div class="ld-glow" aria-hidden="true"></div>
	<div class="ld-stage" aria-hidden="true">
		<svg class="ld-mark" viewBox="80 120 470 400">
			<defs>
				<linearGradient id="ldFill" x1="0" y1="1" x2="1" y2="0">
					<stop offset="0" style="stop-color:var(--accent-deep)"></stop><stop offset=".45" style="stop-color:var(--accent)"></stop><stop offset="1" style="stop-color:var(--glow)"></stop>
				</linearGradient>
				<linearGradient id="ldSweep" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stop-color="#fff" stop-opacity="0"></stop><stop offset=".5" stop-color="#fff" stop-opacity=".75"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop>
				</linearGradient>
				<clipPath id="ldClip"><path d="<?php echo esc_attr( $dinu_emblem ); ?>"></path></clipPath>
			</defs>
			<path class="ld-fill" d="<?php echo esc_attr( $dinu_emblem ); ?>" fill="url(#ldFill)"></path>
			<g clip-path="url(#ldClip)"><g transform="skewX(-18)"><rect class="ld-sweep" x="0" y="100" width="120" height="440" fill="url(#ldSweep)"></rect></g></g>
			<path class="ld-line" d="<?php echo esc_attr( $dinu_emblem ); ?>" pathLength="1"></path>
			<path class="ld-spark" d="<?php echo esc_attr( $dinu_emblem ); ?>" pathLength="1"></path>
		</svg>
		<p class="ld-tag"><?php
		foreach ( $dinu_words as $dinu_i => $dinu_w ) {
			echo ( $dinu_i ? ' ' : '' ) . '<span class="ld-w"><span style="--i:' . (int) $dinu_i . '"' . ( count( $dinu_words ) - 1 === $dinu_i ? ' class="red"' : '' ) . '>' . esc_html( $dinu_w ) . '</span></span>';
		}
		?></p>
	</div>
	<svg class="ld-seam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="58" y1="0" x2="42" y2="100" pathLength="1"></line></svg>
	<p class="ld-meta" aria-hidden="true"><span><?php echo esc_html( dinu_opt( 'name' ) ); ?></span><b id="ldPct">000</b></p>
	<div class="ld-bar" id="ldBar" aria-hidden="true"></div>
	<button type="button" class="ld-skip" id="ldSkip"><?php echo esc_html( dinu_opt( 'l_skip_intro' ) ); ?><kbd>Esc</kbd></button>
</div>
