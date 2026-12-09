<?php
/**
 * Every editable field: the "Dinu Site" options (grouped in tabs) and the fields of each list.
 * Defaults come from inc/demo-content.json (the Next.js site's content) so the theme looks
 * the same as the live site before anything is changed.
 *
 * Field types: text, textarea, url, email, number, checkbox, select, image,
 *   lines  (one item per line, stored as a list)
 *   rows   (one item per line, columns split by " | ", stored as a list of lists)
 */
defined( 'ABSPATH' ) || exit;

function dinu_option_tabs() {
	static $tabs = null;
	if ( null !== $tabs ) {
		return $tabs;
	}
	$d    = dinu_demo();
	$S    = $d['SITE'];
	$seo  = $d['SEO'];
	$ab   = $d['ABILITY'];
	$rows = function ( $list, $cols ) {
		return array_map( function ( $x ) use ( $cols ) {
			return array_map( function ( $c ) use ( $x ) { return (string) ( is_array( $x ) && isset( $x[ $c ] ) ? $x[ $c ] : '' ); }, $cols );
		}, (array) $list );
	};
	$status = array();
	foreach ( $d['TOOL_STATUS'] as $k => $v ) {
		$status[] = array( $k, $v['label'], $v['note'] );
	}

	$tabs = array(
		'identity' => array(
			'label'  => __( 'Name & intro', 'dinu' ),
			'fields' => array(
				array( 'key' => 'name', 'label' => 'Name', 'type' => 'text', 'default' => $S['name'], 'help' => 'Hero headline, logo label, footer. Written in capitals on the site.' ),
				array( 'key' => 'short_name', 'label' => 'Short name', 'type' => 'text', 'default' => $S['shortName'], 'help' => '"Hi, I\'m ___." and the photo caption.' ),
				array( 'key' => 'kicker', 'label' => 'Line above the name', 'type' => 'text', 'default' => $S['kicker'] ),
				array( 'key' => 'role1', 'label' => 'Role, first part', 'type' => 'text', 'default' => $S['role1'] ),
				array( 'key' => 'role2', 'label' => 'Role, second part', 'type' => 'text', 'default' => $S['role2'] ),
				array( 'key' => 'tagline', 'label' => 'Tagline', 'type' => 'textarea', 'default' => $S['tagline'], 'help' => 'Under the hero, and in the footer.' ),
				array( 'key' => 'bio', 'label' => 'About text', 'type' => 'textarea', 'default' => $S['bio'] ),
				array( 'key' => 'footer_line', 'label' => 'Footer line after the copyright', 'type' => 'text', 'default' => $S['footerLine'] ),
				array( 'key' => 'loader_words', 'label' => 'Intro words', 'type' => 'text', 'default' => implode( ' ', $S['loaderWords'] ), 'help' => 'The slogan the intro animation spells out. The last word is shown in red.' ),
			),
		),
		'contact'  => array(
			'label'  => __( 'Contact details', 'dinu' ),
			'fields' => array(
				array( 'key' => 'email', 'label' => 'Email', 'type' => 'email', 'default' => $S['email'] ),
				array( 'key' => 'phone_display', 'label' => 'Phone (as shown)', 'type' => 'text', 'default' => $S['phoneDisplay'] ),
				array( 'key' => 'phone_tel', 'label' => 'Phone (for the call link)', 'type' => 'text', 'default' => $S['phoneTel'], 'help' => 'With country code, no spaces, e.g. +917356002824.' ),
				array( 'key' => 'whatsapp_number', 'label' => 'WhatsApp number', 'type' => 'text', 'default' => $S['whatsappNumber'], 'help' => 'Digits only, with country code.' ),
				array( 'key' => 'whatsapp_greeting', 'label' => 'WhatsApp greeting', 'type' => 'textarea', 'default' => $S['whatsappGreeting'] ),
				array( 'key' => 'location', 'label' => 'Location', 'type' => 'text', 'default' => $S['location'] ),
				array( 'key' => 'timezone', 'label' => 'Time zone', 'type' => 'text', 'default' => $S['timezone'] ),
				array( 'key' => 'availability_open', 'label' => 'Available for work', 'type' => 'checkbox', 'default' => ! empty( $S['availability']['open'] ) ),
				array( 'key' => 'availability_label', 'label' => 'Availability label', 'type' => 'text', 'default' => $S['availability']['label'] ),
				array( 'key' => 'availability_note', 'label' => 'Availability note', 'type' => 'text', 'default' => $S['availability']['note'] ),
				array( 'key' => 'response_time', 'label' => 'Response time', 'type' => 'text', 'default' => $S['responseTime'] ),
				array( 'key' => 'socials', 'label' => 'Social profiles', 'type' => 'rows', 'cols' => array( 'Label', 'Handle', 'Link' ), 'default' => $rows( $S['socials'], array( 'label', 'handle', 'href' ) ) ),
			),
		),
		'images'   => array(
			'label'  => __( 'Images', 'dinu' ),
			'fields' => array(
				array( 'key' => 'logo', 'label' => 'Logo (emblem)', 'type' => 'image', 'default' => $S['logo'], 'help' => 'Navigation, footer, favicon and the ability card. SVG files need an SVG upload plugin; PNG works too.' ),
				array( 'key' => 'apple_icon', 'label' => 'Phone home-screen icon', 'type' => 'image', 'default' => 'theme:assets/img/brand-emblem-apple.png', 'help' => 'Square PNG, 180 x 180.' ),
				array( 'key' => 'hero_art', 'label' => 'Hero banner', 'type' => 'image', 'default' => $S['heroArt'], 'help' => 'Cut into the glass shards. Wide picture, 1775 x 785 works best.' ),
				array( 'key' => 'hero_art_w', 'label' => 'Hero banner width (px)', 'type' => 'number', 'default' => 1775 ),
				array( 'key' => 'hero_art_h', 'label' => 'Hero banner height (px)', 'type' => 'number', 'default' => 785 ),
				array( 'key' => 'hero_focus', 'label' => 'Face position in the banner (px from the left)', 'type' => 'number', 'default' => 1235, 'help' => 'On phones the banner is cropped to a tall poster centred on this point.' ),
				array( 'key' => 'portrait', 'label' => 'About photo', 'type' => 'image', 'default' => $S['portrait'], 'help' => 'Portrait, 4:5.' ),
				array( 'key' => 'card_front', 'label' => 'Ability card, front cut-out', 'type' => 'image', 'default' => $S['cardFront'], 'help' => 'Transparent background (PNG or WebP).' ),
				array( 'key' => 'card_back', 'label' => 'Ability card, back cut-out', 'type' => 'image', 'default' => $S['cardBack'] ),
			),
		),
		'home'     => array(
			'label'  => __( 'Home page text', 'dinu' ),
			'intro'  => 'Headings and short texts of the home page. The lists (services, skills, tools...) have their own menus. Turn sections on or off and change their order in Appearance > Customize > Home sections.',
			'fields' => array(
				array( 'type' => 'heading', 'label' => 'Hero' ),
				array( 'key' => 'hero_cta_work', 'label' => 'Main button (when Work is shown)', 'type' => 'text', 'default' => 'View my work' ),
				array( 'key' => 'hero_cta_services', 'label' => 'Main button (when Work is hidden)', 'type' => 'text', 'default' => 'See services' ),
				array( 'key' => 'hero_cta_contact', 'label' => 'Second button', 'type' => 'text', 'default' => 'Get in touch' ),
				array( 'key' => 'ability_button', 'label' => 'Ability card button', 'type' => 'text', 'default' => 'My ability card' ),
				array( 'key' => 'scroll_cue', 'label' => 'Scroll hint', 'type' => 'text', 'default' => 'Scroll' ),
				array( 'type' => 'heading', 'label' => 'At a glance (numbers)' ),
				array( 'key' => 'stats_title', 'label' => 'Title', 'type' => 'text', 'default' => 'At a glance' ),
				array( 'key' => 'stats', 'label' => 'Numbers', 'type' => 'rows', 'cols' => array( 'Number', 'Suffix', 'Label' ), 'default' => $rows( $d['STATS'], array( 'value', 'suffix', 'label' ) ), 'help' => 'Hidden while empty. Only real, checkable numbers, e.g. "3 | + | Years in digital marketing".' ),
				array( 'type' => 'heading', 'label' => 'Work (projects rail)' ),
				array( 'key' => 'projects_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'Selected work' ),
				array( 'key' => 'projects_title', 'label' => 'Title', 'type' => 'text', 'default' => 'Projects.' ),
				array( 'key' => 'projects_more', 'label' => 'Button', 'type' => 'text', 'default' => 'View all case studies' ),
				array( 'key' => 'more_link', 'label' => 'Button link', 'type' => 'text', 'default' => '', 'help' => 'Empty = the Work page.' ),
				array( 'type' => 'heading', 'label' => 'About' ),
				array( 'key' => 'about_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'About' ),
				array( 'key' => 'about_title', 'label' => 'Title', 'type' => 'text', 'default' => "Hi, I'm {short_name}.", 'help' => '{short_name} is replaced by the short name.' ),
				array( 'key' => 'kit_title', 'label' => 'Strengths heading', 'type' => 'text', 'default' => 'Core Toolkit & Strengths' ),
				array( 'key' => 'pills', 'label' => 'Strengths', 'type' => 'lines', 'default' => $d['PILLS'] ),
				array( 'key' => 'about_hint', 'label' => 'Photo hint', 'type' => 'text', 'default' => 'Drag or swipe the frame' ),
				array( 'type' => 'heading', 'label' => 'Why work with me' ),
				array( 'key' => 'why_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'Working together' ),
				array( 'key' => 'why_title', 'label' => 'Title', 'type' => 'text', 'default' => 'Why work with me.' ),
				array( 'key' => 'why_intro', 'label' => 'Intro', 'type' => 'textarea', 'default' => $d['WHY']['intro'] ),
				array( 'key' => 'why_link', 'label' => 'Link text', 'type' => 'text', 'default' => 'See how I work' ),
				array( 'type' => 'heading', 'label' => 'Services' ),
				array( 'key' => 'services_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'What I offer' ),
				array( 'key' => 'services_title', 'label' => 'Title', 'type' => 'text', 'default' => 'Services.' ),
				array( 'key' => 'services_includes', 'label' => '"What you get" label', 'type' => 'text', 'default' => 'What you get' ),
				array( 'key' => 'services_note', 'label' => 'Note under the list', 'type' => 'text', 'default' => 'Every project is quoted after a free first call, based on what you need.' ),
				array( 'type' => 'heading', 'label' => 'Process' ),
				array( 'key' => 'process_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'Process' ),
				array( 'key' => 'process_title', 'label' => 'Title', 'type' => 'text', 'default' => 'How a project runs.' ),
				array( 'key' => 'process_step', 'label' => '"Step" label', 'type' => 'text', 'default' => 'Step' ),
				array( 'type' => 'heading', 'label' => 'Skills and tools' ),
				array( 'key' => 'skills_eyebrow', 'label' => 'Skills eyebrow', 'type' => 'text', 'default' => 'Expertise' ),
				array( 'key' => 'skills_title', 'label' => 'Skills title', 'type' => 'text', 'default' => 'Skills.' ),
				array( 'key' => 'toolkit_cta', 'label' => 'Ability card prompt', 'type' => 'text', 'default' => 'See all of it on one card, with an overall rating.' ),
				array( 'key' => 'toolkit_button', 'label' => 'Ability card button', 'type' => 'text', 'default' => 'Open my ability card' ),
				array( 'key' => 'tools_eyebrow', 'label' => 'Tools eyebrow', 'type' => 'text', 'default' => 'Tools' ),
				array( 'key' => 'tools_title', 'label' => 'Tools title', 'type' => 'text', 'default' => 'What I work with.' ),
				array( 'key' => 'tool_status', 'label' => 'Tool status labels', 'type' => 'rows', 'cols' => array( 'Key', 'Label', 'Note' ), 'default' => $status, 'help' => 'Keep the keys (daily, learning, exploring); each tool picks one.' ),
				array( 'type' => 'heading', 'label' => 'Testimonials, blog, FAQ, contact' ),
				array( 'key' => 'testimonials_eyebrow', 'label' => 'Testimonials eyebrow', 'type' => 'text', 'default' => 'Testimonials' ),
				array( 'key' => 'testimonials_title', 'label' => 'Testimonials title', 'type' => 'text', 'default' => 'What people say.' ),
				array( 'key' => 'insights_eyebrow', 'label' => 'Blog eyebrow', 'type' => 'text', 'default' => 'Blog' ),
				array( 'key' => 'insights_title', 'label' => 'Blog title', 'type' => 'text', 'default' => 'Insights.' ),
				array( 'key' => 'insights_button', 'label' => 'Blog button', 'type' => 'text', 'default' => 'All articles' ),
				array( 'key' => 'faq_eyebrow', 'label' => 'FAQ eyebrow', 'type' => 'text', 'default' => 'FAQ' ),
				array( 'key' => 'faq_title', 'label' => 'FAQ title', 'type' => 'text', 'default' => 'Before you get in touch.' ),
				array( 'key' => 'faq_ask', 'label' => 'FAQ side question', 'type' => 'text', 'default' => 'Still have a question?' ),
				array( 'key' => 'faq_ask_link', 'label' => 'FAQ side link', 'type' => 'text', 'default' => 'Ask me directly' ),
				array( 'key' => 'contact_eyebrow', 'label' => 'Contact eyebrow', 'type' => 'text', 'default' => 'Contact' ),
				array( 'key' => 'contact_title', 'label' => 'Contact title', 'type' => 'text', 'default' => 'Tell me what you need.' ),
			),
		),
		'chrome'   => array(
			'label'  => __( 'Navigation & footer', 'dinu' ),
			'intro'  => 'Menu links come from Appearance > Menus when a menu is assigned to a location; otherwise the default links below are used.',
			'fields' => array(
				array( 'key' => 'nav_cta', 'label' => 'Navigation button', 'type' => 'text', 'default' => "Let's talk" ),
				array( 'key' => 'nav_links', 'label' => 'Default navigation links', 'type' => 'rows', 'cols' => array( 'Label', 'Link' ), 'default' => array( array( 'About', '#about' ), array( 'Services', '#services' ), array( 'Process', '#process' ), array( 'Insights', '/blog' ), array( 'Contact', '/contact' ) ), 'help' => '"#about" jumps to a home section (works from every page). Work is added automatically when shown.' ),
				array( 'key' => 'foot_eyebrow', 'label' => 'Footer prompt', 'type' => 'text', 'default' => 'Have a project in mind?' ),
				array( 'key' => 'foot_big', 'label' => 'Footer big link', 'type' => 'text', 'default' => "Let's talk" ),
				array( 'key' => 'foot_pages', 'label' => 'Footer column 1 heading', 'type' => 'text', 'default' => 'Pages' ),
				array( 'key' => 'foot_pages_links', 'label' => 'Footer column 1 default links', 'type' => 'rows', 'cols' => array( 'Label', 'Link' ), 'default' => array( array( 'Home', '/' ), array( 'Insights', '/blog' ), array( 'Contact', '/contact' ) ) ),
				array( 'key' => 'foot_site', 'label' => 'Footer column 2 heading', 'type' => 'text', 'default' => 'On this site' ),
				array( 'key' => 'foot_site_links', 'label' => 'Footer column 2 default links', 'type' => 'rows', 'cols' => array( 'Label', 'Link' ), 'default' => array( array( 'About', '#about' ), array( 'Services', '#services' ), array( 'Process', '#process' ), array( 'FAQ', '#faq' ) ) ),
				array( 'key' => 'foot_else', 'label' => 'Footer column 3 heading', 'type' => 'text', 'default' => 'Elsewhere' ),
				array( 'key' => 'to_top', 'label' => 'Back to top', 'type' => 'text', 'default' => 'Back to top ↑' ),
			),
		),
		'form'     => array(
			'label'  => __( 'Contact form & page', 'dinu' ),
			'intro'  => 'The form opens WhatsApp (or the visitor\'s email app) with the enquiry written out. Nothing is stored on the site.',
			'fields' => array(
				array( 'key' => 'enq_topics', 'label' => 'Topics', 'type' => 'lines', 'default' => $d['ENQUIRY']['topics'] ),
				array( 'key' => 'enq_timelines', 'label' => 'Timelines', 'type' => 'lines', 'default' => $d['ENQUIRY']['timelines'] ),
				array( 'key' => 'enq_timeline_default', 'label' => 'Timeline picked at first (line number)', 'type' => 'number', 'default' => 2 ),
				array( 'key' => 'enq_budgets', 'label' => 'Budgets', 'type' => 'lines', 'default' => $d['ENQUIRY']['budgets'] ),
				array( 'key' => 'form_submit', 'label' => 'Send button', 'type' => 'text', 'default' => 'Send via WhatsApp' ),
				array( 'key' => 'form_email', 'label' => 'Email link', 'type' => 'text', 'default' => 'or send by email' ),
				array( 'key' => 'form_note', 'label' => 'Privacy note', 'type' => 'text', 'default' => 'Your details are only used to reply to you. Nothing is stored on this site.' ),
				array( 'key' => 'form_message_ph', 'label' => 'Message placeholder', 'type' => 'text', 'default' => 'Tell me about your project, goals and anything I should know...' ),
				array( 'type' => 'heading', 'label' => 'Contact page' ),
				array( 'key' => 'cpage_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'Contact' ),
				array( 'key' => 'cpage_title', 'label' => 'Title', 'type' => 'text', 'default' => "Let's talk." ),
				array( 'key' => 'cpage_intro', 'label' => 'Intro', 'type' => 'textarea', 'default' => "Tell me about your business and what you want more of: calls, enquiries, visits or sales. I'll reply with next steps." ),
				array( 'key' => 'cpage_faq', 'label' => 'FAQ questions shown on the contact page', 'type' => 'number', 'default' => 5 ),
			),
		),
		'blog'     => array(
			'label'  => __( 'Blog', 'dinu' ),
			'intro'  => 'Articles are normal Posts. The featured image is the cover, the first category is the label, the excerpt is the intro, and a sticky post is the featured one.',
			'fields' => array(
				array( 'key' => 'blog_eyebrow', 'label' => 'Eyebrow', 'type' => 'text', 'default' => 'Blog' ),
				array( 'key' => 'blog_title', 'label' => 'Title', 'type' => 'text', 'default' => $d['BLOG']['title'] ),
				array( 'key' => 'blog_intro', 'label' => 'Intro', 'type' => 'textarea', 'default' => $d['BLOG']['intro'] ),
				array( 'key' => 'blog_seo_title', 'label' => 'Browser title of the blog page', 'type' => 'text', 'default' => 'Digital Marketing Insights' ),
				array( 'key' => 'blog_all', 'label' => '"All" filter', 'type' => 'text', 'default' => 'All' ),
				array( 'key' => 'blog_per_page', 'label' => 'Posts on the blog page', 'type' => 'number', 'default' => 60 ),
				array( 'key' => 'read_more', 'label' => 'Card link', 'type' => 'text', 'default' => 'Read article' ),
				array( 'key' => 'read_suffix', 'label' => '"read" after the reading time', 'type' => 'text', 'default' => 'read' ),
				array( 'key' => 'back_label', 'label' => 'Back link on articles', 'type' => 'text', 'default' => 'All articles' ),
				array( 'key' => 'article_cta', 'label' => 'Box at the end of articles', 'type' => 'text', 'default' => "Found this useful? Let's talk about your brand." ),
				array( 'key' => 'article_cta_button', 'label' => 'Its button', 'type' => 'text', 'default' => 'Get in touch' ),
				array( 'key' => 'related_eyebrow', 'label' => 'Related eyebrow', 'type' => 'text', 'default' => 'Keep reading' ),
				array( 'key' => 'related_title', 'label' => 'Related title', 'type' => 'text', 'default' => 'More insights.' ),
			),
		),
		'ability'  => array(
			'label'  => __( 'Ability card', 'dinu' ),
			'intro'  => 'The 3-D card shows the Skills list (title and percent). The flat card, used on devices without 3-D graphics, shows the numbers below.',
			'fields' => array(
				array( 'key' => 'ability_no', 'label' => 'Card number', 'type' => 'text', 'default' => $ab['no'] ),
				array( 'key' => 'ability_cls', 'label' => 'Class', 'type' => 'text', 'default' => $ab['cls'] ),
				array( 'key' => 'ability_element', 'label' => 'Element', 'type' => 'text', 'default' => $ab['element'] ),
				array( 'key' => 'ability_stats', 'label' => 'Flat card stats', 'type' => 'rows', 'cols' => array( 'Name', 'Value 0-100' ), 'default' => $rows( $ab['stats'], array( 'k', 'v' ) ) ),
				array( 'key' => 'ability_special_name', 'label' => 'Special move', 'type' => 'text', 'default' => $ab['special']['name'] ),
				array( 'key' => 'ability_special_text', 'label' => 'Special move text', 'type' => 'textarea', 'default' => $ab['special']['text'] ),
				array( 'key' => 'ability_back_line', 'label' => 'Back of the card', 'type' => 'text', 'default' => $ab['backLine'] ),
				array( 'key' => 'ability_pills', 'label' => 'Pills along the bottom', 'type' => 'rows', 'cols' => array( 'Label', 'Value' ), 'default' => $ab['pills'] ),
				array( 'key' => 'ability_hint', 'label' => 'Hint', 'type' => 'text', 'default' => $ab['hint'] ),
			),
		),
		'work'     => array(
			'label'  => __( 'Work', 'dinu' ),
			'intro'  => 'Projects stay hidden (no section, no pages, not in the sitemap) until you switch them on. Add only real work.',
			'fields' => array(
				array( 'key' => 'show_work', 'label' => 'Show projects and case studies', 'type' => 'checkbox', 'default' => ! empty( $d['SHOW_WORK'] ) ),
				array( 'key' => 'work_eyebrow', 'label' => 'Work page eyebrow', 'type' => 'text', 'default' => 'Selected work' ),
				array( 'key' => 'work_title', 'label' => 'Work page title', 'type' => 'text', 'default' => 'Case studies.' ),
				array( 'key' => 'work_intro', 'label' => 'Work page intro', 'type' => 'textarea', 'default' => 'Campaigns and projects {short_name} has worked on. Each one opens the full story.' ),
				array( 'key' => 'cs_cta', 'label' => 'Case study closing line', 'type' => 'text', 'default' => 'Want results like these for your brand?' ),
				array( 'key' => 'cs_cta_button', 'label' => 'Its button', 'type' => 'text', 'default' => 'Start a similar project' ),
			),
		),
		'labels'   => array(
			'label'  => __( 'Labels & small text', 'dinu' ),
			'intro'  => 'The small fixed words around the site: form labels, contact captions, buttons read out to screen readers, pop-up messages and the 404 page.',
			'fields' => array(
				array( 'key' => 'h_nav', 'label' => 'Navigation', 'type' => 'heading' ),
				array( 'key' => 'l_skip_content', 'label' => 'Skip link (keyboard users)', 'type' => 'text', 'default' => 'Skip to content' ),
				array( 'key' => 'l_work', 'label' => 'Work link (when Work is shown)', 'type' => 'text', 'default' => 'Work' ),
				array( 'key' => 'l_menu_open', 'label' => 'Phone menu button: open', 'type' => 'text', 'default' => 'Open menu' ),
				array( 'key' => 'l_menu_close', 'label' => 'Phone menu button: close', 'type' => 'text', 'default' => 'Close menu' ),
				array( 'key' => 'l_home', 'label' => 'Logo link (read out as)', 'type' => 'text', 'default' => 'Home' ),
				array( 'key' => 'l_skip_intro', 'label' => 'Intro: skip button', 'type' => 'text', 'default' => 'Skip intro' ),
				array( 'key' => 'l_prev', 'label' => 'Testimonials: previous button', 'type' => 'text', 'default' => 'Previous' ),
				array( 'key' => 'l_next', 'label' => 'Testimonials: next button', 'type' => 'text', 'default' => 'Next' ),
				array( 'key' => 'h_contact', 'label' => 'Contact details', 'type' => 'heading' ),
				array( 'key' => 'l_email', 'label' => 'Email caption', 'type' => 'text', 'default' => 'Email' ),
				array( 'key' => 'l_copy', 'label' => 'Copy button', 'type' => 'text', 'default' => 'Copy' ),
				array( 'key' => 'l_copied', 'label' => 'Copy button after copying', 'type' => 'text', 'default' => 'Copied' ),
				array( 'key' => 'l_call', 'label' => 'Phone caption', 'type' => 'text', 'default' => 'Call' ),
				array( 'key' => 'l_whatsapp', 'label' => 'WhatsApp caption', 'type' => 'text', 'default' => 'WhatsApp' ),
				array( 'key' => 'l_chat', 'label' => 'WhatsApp link text', 'type' => 'text', 'default' => 'Chat now' ),
				array( 'key' => 'l_based', 'label' => 'Location caption', 'type' => 'text', 'default' => 'Based in' ),
				array( 'key' => 'l_remote', 'label' => 'After the time zone', 'type' => 'text', 'default' => 'works remotely' ),
				array( 'key' => 'l_response', 'label' => 'Response time caption', 'type' => 'text', 'default' => 'Response time' ),
				array( 'key' => 'h_form', 'label' => 'Enquiry form', 'type' => 'heading' ),
				array( 'key' => 'l_f_name', 'label' => 'Name label', 'type' => 'text', 'default' => 'Your name *' ),
				array( 'key' => 'l_f_name_ph', 'label' => 'Name placeholder', 'type' => 'text', 'default' => 'Your name' ),
				array( 'key' => 'l_f_email', 'label' => 'Email label', 'type' => 'text', 'default' => 'Email *' ),
				array( 'key' => 'l_f_email_ph', 'label' => 'Email placeholder', 'type' => 'text', 'default' => 'you@example.com' ),
				array( 'key' => 'l_f_phone', 'label' => 'Phone label', 'type' => 'text', 'default' => 'Phone' ),
				array( 'key' => 'l_f_phone_ph', 'label' => 'Phone placeholder', 'type' => 'text', 'default' => '+00 00000 00000' ),
				array( 'key' => 'l_f_optional', 'label' => '"Optional" note', 'type' => 'text', 'default' => '(optional)' ),
				array( 'key' => 'l_f_topic', 'label' => 'Topic label', 'type' => 'text', 'default' => "What's it about? *" ),
				array( 'key' => 'l_f_choose', 'label' => 'Topic placeholder', 'type' => 'text', 'default' => 'Choose a topic' ),
				array( 'key' => 'l_f_timeline', 'label' => 'Timeline label', 'type' => 'text', 'default' => 'Timeline' ),
				array( 'key' => 'l_f_budget', 'label' => 'Budget label', 'type' => 'text', 'default' => 'Budget' ),
				array( 'key' => 'l_f_message', 'label' => 'Message label', 'type' => 'text', 'default' => 'Message *' ),
				array( 'key' => 'l_m_enquiry', 'label' => 'Sent message: heading / email subject', 'type' => 'text', 'default' => 'Enquiry' ),
				array( 'key' => 'l_m_hi', 'label' => 'Sent message: greeting', 'type' => 'text', 'default' => "Hi %1\$s, I'm %2\$s.", 'help' => '%1$s = your short name, %2$s = the visitor\'s name.' ),
				array( 'key' => 'l_m_topic', 'label' => 'Sent message: "Topic"', 'type' => 'text', 'default' => 'Topic' ),
				array( 'key' => 'l_toast_wa', 'label' => 'Pop-up when sending by WhatsApp', 'type' => 'text', 'default' => 'Opening WhatsApp with your enquiry...' ),
				array( 'key' => 'l_toast_email', 'label' => 'Pop-up when sending by email', 'type' => 'text', 'default' => 'Opening your email app...' ),
				array( 'key' => 'h_card', 'label' => 'Ability card window', 'type' => 'heading' ),
				array( 'key' => 'l_card_title', 'label' => 'Window name (read out as)', 'type' => 'text', 'default' => "%s's ability card", 'help' => '%s = your name.' ),
				array( 'key' => 'l_card_loading', 'label' => 'While loading', 'type' => 'text', 'default' => 'Loading the card' ),
				array( 'key' => 'l_card_close', 'label' => 'Close button', 'type' => 'text', 'default' => 'Close' ),
				array( 'key' => 'l_card_flip', 'label' => 'Flip button', 'type' => 'text', 'default' => 'Flip card' ),
				array( 'key' => 'h_misc', 'label' => 'Blog, case studies and 404', 'type' => 'heading' ),
				array( 'key' => 'l_no_posts', 'label' => 'Blog with no posts', 'type' => 'text', 'default' => 'No articles yet.' ),
				array( 'key' => 'l_case_study', 'label' => 'Project hover tag', 'type' => 'text', 'default' => 'case study' ),
				array( 'key' => 'l_cs_client', 'label' => 'Case study: Client', 'type' => 'text', 'default' => 'Client' ),
				array( 'key' => 'l_cs_role', 'label' => 'Case study: Role', 'type' => 'text', 'default' => 'Role' ),
				array( 'key' => 'l_cs_year', 'label' => 'Case study: Year', 'type' => 'text', 'default' => 'Year' ),
				array( 'key' => 'l_cs_timeline', 'label' => 'Case study: Timeline', 'type' => 'text', 'default' => 'Timeline' ),
				array( 'key' => 'l_cs_all', 'label' => 'Case study: back link', 'type' => 'text', 'default' => 'All case studies' ),
				array( 'key' => 'l_cs_challenge', 'label' => 'Case study: challenge heading', 'type' => 'text', 'default' => 'The challenge' ),
				array( 'key' => 'l_cs_approach', 'label' => 'Case study: approach heading', 'type' => 'text', 'default' => 'The approach' ),
				array( 'key' => 'l_cs_results', 'label' => 'Case study: results heading', 'type' => 'text', 'default' => 'The results' ),
				array( 'key' => 'l_cs_next', 'label' => 'Case study: next link', 'type' => 'text', 'default' => 'Next case study' ),
				array( 'key' => 'l_404_title', 'label' => '404 page: heading', 'type' => 'text', 'default' => 'Page not found.' ),
				array( 'key' => 'l_404_text', 'label' => '404 page: text', 'type' => 'text', 'default' => 'The page you were looking for has moved or never existed.' ),
				array( 'key' => 'l_404_back', 'label' => '404 page: button', 'type' => 'text', 'default' => 'Back home' ),
			),
		),
		'seo'      => array(
			'label'  => __( 'SEO', 'dinu' ),
			'intro'  => 'With Yoast SEO or Rank Math active, "Automatic" leaves titles, descriptions, canonical links, share previews and the sitemap to the plugin, and the theme only adds the local business and FAQ data. Each post and page also has its own SEO box.',
			'fields' => array(
				array( 'key' => 'seo_mode', 'label' => 'Theme SEO output', 'type' => 'select', 'default' => 'auto', 'options' => array( 'auto' => 'Automatic (step aside for an SEO plugin)', 'on' => 'Always on', 'off' => 'Off (a plugin does everything)' ) ),
				array( 'key' => 'seo_title', 'label' => 'Home page title', 'type' => 'text', 'default' => $seo['title'], 'help' => 'About 60 characters.' ),
				array( 'key' => 'seo_description', 'label' => 'Home page description', 'type' => 'textarea', 'default' => $seo['description'], 'help' => 'About 155 characters. Also used for pages without their own.' ),
				array( 'key' => 'seo_separator', 'label' => 'Title separator', 'type' => 'text', 'default' => '·' ),
				array( 'key' => 'share_image', 'label' => 'Default share picture', 'type' => 'image', 'default' => 'theme:assets/img/og-default.png', 'help' => '1200 x 630. Posts use their featured image.' ),
				array( 'type' => 'heading', 'label' => 'Local business (schema.org)' ),
				array( 'key' => 'job_title', 'label' => 'Job title', 'type' => 'text', 'default' => $seo['jobTitle'] ),
				array( 'key' => 'city', 'label' => 'City (official name)', 'type' => 'text', 'default' => $seo['city'] ),
				array( 'key' => 'city_alt', 'label' => 'City (other name)', 'type' => 'text', 'default' => $seo['cityAlt'] ),
				array( 'key' => 'region', 'label' => 'State', 'type' => 'text', 'default' => $seo['region'] ),
				array( 'key' => 'country', 'label' => 'Country code', 'type' => 'text', 'default' => $seo['country'] ),
				array( 'key' => 'country_name', 'label' => 'Country', 'type' => 'text', 'default' => $seo['countryName'] ),
				array( 'key' => 'training', 'label' => 'Trained at', 'type' => 'text', 'default' => $seo['training'] ),
				array( 'key' => 'schema_business', 'label' => 'Add Person + local business data', 'type' => 'checkbox', 'default' => true ),
				array( 'key' => 'schema_faq', 'label' => 'Add FAQ data on the home page', 'type' => 'checkbox', 'default' => true ),
				array( 'type' => 'heading', 'label' => 'Site verification' ),
				array( 'key' => 'google_verification', 'label' => 'Google Search Console code', 'type' => 'text', 'default' => $seo['googleVerification'], 'help' => 'Only the content="..." part of the HTML tag.' ),
				array( 'key' => 'bing_verification', 'label' => 'Bing Webmaster code', 'type' => 'text', 'default' => '' ),
			),
		),
	);
	return $tabs;
}

/* flat key => field map */
function dinu_option_fields() {
	static $map = null;
	if ( null === $map ) {
		$map = array();
		foreach ( dinu_option_tabs() as $tab ) {
			foreach ( $tab['fields'] as $f ) {
				if ( ! empty( $f['key'] ) ) {
					$map[ $f['key'] ] = $f;
				}
			}
		}
	}
	return $map;
}

/**
 * The lists. Each is a private post type: the post title is the first field, the rest are meta fields.
 * 'demo' maps the JSON item to the fields when demo content is imported.
 */
function dinu_lists() {
	return array(
		'dinu_service'     => array(
			'label' => 'Services', 'single' => 'Service', 'icon' => 'dashicons-megaphone', 'title' => 'Service name',
			'fields' => array(
				array( 'key' => 'desc', 'label' => 'Description', 'type' => 'textarea' ),
				array( 'key' => 'badge', 'label' => 'Badge', 'type' => 'text', 'help' => 'Optional, e.g. "Core".' ),
				array( 'key' => 'includes', 'label' => 'What you get', 'type' => 'lines' ),
				array( 'key' => 'img', 'label' => 'Picture shown on hover', 'type' => 'image' ),
			),
			'demo' => array( 'src' => 'SERVICES', 'title' => 'title', 'map' => array( 'desc' => 'desc', 'badge' => 'badge', 'includes' => 'includes', 'img' => 'img' ) ),
		),
		'dinu_why'         => array(
			'label' => 'Why me', 'single' => 'Reason', 'icon' => 'dashicons-yes-alt', 'title' => 'Reason',
			'fields' => array( array( 'key' => 'text', 'label' => 'Text', 'type' => 'textarea' ) ),
			'demo' => array( 'src' => 'WHY.points', 'title' => 'title', 'map' => array( 'text' => 'text' ) ),
		),
		'dinu_process'     => array(
			'label' => 'Process', 'single' => 'Step', 'icon' => 'dashicons-editor-ol', 'title' => 'Step name',
			'fields' => array(
				array( 'key' => 'time', 'label' => 'When', 'type' => 'text', 'help' => 'e.g. "First call".' ),
				array( 'key' => 'text', 'label' => 'Text', 'type' => 'textarea' ),
				array( 'key' => 'gets', 'label' => 'What the client gets', 'type' => 'lines' ),
			),
			'demo' => array( 'src' => 'PROCESS', 'title' => 'title', 'map' => array( 'time' => 'time', 'text' => 'text', 'gets' => 'gets' ) ),
		),
		'dinu_skill'       => array(
			'label' => 'Skills', 'single' => 'Skill', 'icon' => 'dashicons-chart-bar', 'title' => 'Skill',
			'fields' => array(
				array( 'key' => 'sub', 'label' => 'Subtitle', 'type' => 'text' ),
				array( 'key' => 'level', 'label' => 'Level', 'type' => 'text', 'help' => 'e.g. Advanced, Proficient.' ),
				array( 'key' => 'pct', 'label' => 'Rating (0-100)', 'type' => 'number', 'help' => 'Shown on the 3-D ability card.' ),
				array( 'key' => 'line', 'label' => 'Extra line', 'type' => 'text', 'help' => 'Optional.' ),
				array( 'key' => 'tools', 'label' => 'Tools', 'type' => 'lines', 'help' => 'Names exactly as in the Tools list; their logos show on the card.' ),
			),
			'demo' => array( 'src' => 'SKILLS', 'title' => 'title', 'map' => array( 'sub' => 'sub', 'level' => 'level', 'pct' => 'pct', 'line' => 'line', 'tools' => 'tools' ) ),
		),
		'dinu_tool'        => array(
			'label' => 'Tools', 'single' => 'Tool', 'icon' => 'dashicons-admin-tools', 'title' => 'Tool name',
			'fields' => array(
				array( 'key' => 'logo', 'label' => 'Logo', 'type' => 'image' ),
				array( 'key' => 'status', 'label' => 'Status', 'type' => 'select', 'options' => 'tool_status' ),
			),
			'demo' => array( 'src' => 'TOOLS', 'title' => 'name', 'map' => array( 'logo' => 'logo', 'status' => 'status' ) ),
		),
		'dinu_testimonial' => array(
			'label' => 'Testimonials', 'single' => 'Testimonial', 'icon' => 'dashicons-format-quote', 'title' => 'Name',
			'fields' => array(
				array( 'key' => 'quote', 'label' => 'Quote', 'type' => 'textarea' ),
				array( 'key' => 'hl', 'label' => 'Phrase shown in red', 'type' => 'text', 'help' => 'Copied exactly from the quote.' ),
				array( 'key' => 'role', 'label' => 'Role', 'type' => 'text' ),
				array( 'key' => 'img', 'label' => 'Photo', 'type' => 'image', 'help' => 'Optional; initials are shown without one.' ),
			),
			'demo' => array( 'src' => 'TESTIMONIALS', 'title' => 'name', 'map' => array( 'quote' => 'quote', 'hl' => 'hl', 'role' => 'role', 'img' => 'img' ) ),
		),
		'dinu_faq'         => array(
			'label' => 'FAQ', 'single' => 'Question', 'icon' => 'dashicons-editor-help', 'title' => 'Question',
			'fields' => array( array( 'key' => 'a', 'label' => 'Answer', 'type' => 'textarea' ) ),
			'demo' => array( 'src' => 'FAQS', 'title' => 'q', 'map' => array( 'a' => 'a' ) ),
		),
		'dinu_project'     => array(
			'label' => 'Projects', 'single' => 'Project', 'icon' => 'dashicons-portfolio', 'title' => 'Project title', 'public' => true,
			'fields' => array(
				array( 'key' => 'cat', 'label' => 'Category', 'type' => 'text' ),
				array( 'key' => 'sub', 'label' => 'Short line (on hover)', 'type' => 'text' ),
				array( 'key' => 'summary', 'label' => 'Summary', 'type' => 'textarea' ),
				array( 'key' => 'img', 'label' => 'Cover (16:9)', 'type' => 'image' ),
				array( 'key' => 'client', 'label' => 'Client', 'type' => 'text' ),
				array( 'key' => 'role', 'label' => 'Role', 'type' => 'text' ),
				array( 'key' => 'year', 'label' => 'Year', 'type' => 'text' ),
				array( 'key' => 'duration', 'label' => 'Timeline', 'type' => 'text' ),
				array( 'key' => 'challenge', 'label' => 'The challenge (one paragraph per line)', 'type' => 'lines' ),
				array( 'key' => 'approach', 'label' => 'The approach', 'type' => 'rows', 'cols' => array( 'Step title', 'Text' ) ),
				array( 'key' => 'results', 'label' => 'The results', 'type' => 'rows', 'cols' => array( 'Number', 'Suffix', 'Label' ), 'help' => 'Hidden while empty.' ),
				array( 'key' => 'quote_text', 'label' => 'Client quote', 'type' => 'textarea' ),
				array( 'key' => 'quote_name', 'label' => 'Quote: name', 'type' => 'text' ),
				array( 'key' => 'quote_role', 'label' => 'Quote: role', 'type' => 'text' ),
			),
			'demo' => array( 'src' => 'PROJECTS', 'title' => 'title', 'slug' => 'slug', 'map' => array( 'cat' => 'cat', 'sub' => 'sub', 'summary' => 'summary', 'img' => 'img', 'client' => 'client', 'role' => 'role', 'year' => 'year', 'duration' => 'duration' ) ),
		),
	);
}
