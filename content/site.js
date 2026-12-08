/* =====================================================================
   CONTENT — every piece of demo text and every image lives here.
   Edit this file to make the site yours; nothing else needs to change.
   ===================================================================== */
export const SITE = {
  name: "DINU SHIBU",                // hero headline, logo, footer
  shortName: "Dinu",                 // "About ___." and the photo caption
  kicker: "Digital Marketer • Trivandrum, Kerala",
  role1: "Digital Marketing",
  role2: "Freelancer",
  tagline: "SEO, social media, content strategy and paid ads for businesses in Trivandrum and beyond.",
  bio: "I'm Dinu, a digital marketer from Trivandrum. I help businesses get found online, reach the people most likely to buy and turn that attention into enquiries and sales. I trained in digital marketing at AIBI Campus and keep learning as the platforms change.",
  footerLine: "Digital Marketing Freelancer, Trivandrum.",
  phoneDisplay: "+91 73560 02824",
  phoneTel: "+917356002824",          // used for the "Call" link
  whatsappNumber: "917356002824",     // digits only, with country code
  whatsappGreeting: "Hi Dinu, I visited your portfolio and would like to talk about digital marketing for my business.",
  moreLink: "/work",                  // "View all case studies" button
  url: "https://dinuofficial.com",   // live domain, used for share previews and page links
  email: "dinuxgod0507@gmail.com",
  location: "Trivandrum, Kerala",
  timezone: "IST (UTC+5:30)",
  availability: { open: true, label: "Available for freelance", note: "Taking on new digital marketing projects" },
  responseTime: "Usually replies within a day",   // TODO confirm with Dinu
  socials: [
    { label: "Instagram", handle: "@dinu._______", href: "https://www.instagram.com/dinu._______" },
    { label: "LinkedIn",  handle: "in/dinu-s",     href: "https://www.linkedin.com/in/dinu-s-b67993432" },
  ],
  loaderWords: ["RESULTS", "THAT", "SPEAK", "THROUGH", "DATA"], // last word is shown in red

  /* images in public/assets */
  heroArt: "/assets/hero-banner.svg",  // banner behind the hero (Dinu's photo is embedded in it), aspect 1775:785
  portrait: "/assets/about-1000.webp", // about-section photo (desk shot, 4:5); about-640/1000 .webp + .avif are served by size
  cardFront: "/assets/dinu-front.webp", // ability card front: varsity-jacket cut-out, transparent background
  cardBack: "/assets/dinu-back.webp", // ability card back: back pose cut-out with the D logo on the shirt
  logo: "/assets/brand-emblem.svg",    // angular emblem, shared by the navigation, footer and ability card
};

/* ---------- SEO: what search engines and share previews read (see lib/seo.js) ----------
   Keep the name, phone and city here identical to the Google Business Profile (same spelling). */
export const SEO = {
  title: "Dinu Shibu · Digital Marketing Freelancer in Trivandrum, Kerala",   // home page <title>, about 60 characters
  description: "Dinu Shibu is a digital marketing freelancer in Trivandrum, Kerala, offering SEO, local SEO, social media, content and Google Ads. Free first call.",
  jobTitle: "Digital Marketing Freelancer",
  /* the official city name, with the name most people search for */
  city: "Thiruvananthapuram", cityAlt: "Trivandrum", region: "Kerala", country: "IN", countryName: "India",
  training: "AIBI Campus",            // where Dinu trained (said in the bio)
  /* Google Search Console "HTML tag" code (the content="..." part). Or set GOOGLE_SITE_VERIFICATION in the host's environment variables. */
  googleVerification: "",
};

/* "At a glance" numbers under the hero. The row is hidden while this list is empty.
   Add only real, checkable numbers, e.g. { value: 3, suffix: "+", label: "Years in digital marketing" }.
   TODO: ask Dinu for 1–3 real figures (years working, clients served, a campaign result). */
export const STATS = [];

/* Projects section, /work and /work/<slug> stay hidden until this is true.
   Switch it on only once PROJECTS below holds real work (titles, clients, results Dinu can back up). */
export const SHOW_WORK = false;

/* 9 cards fill a 3x3 grid at the end of the scroll animation.
   Each card opens its case study at /work/<slug>. Any case-study field left out
   (challenge, approach, results, quote) falls back to CASE_DEFAULTS below. */
export const PROJECTS = [
  { slug: "project-one",   cat: "Category 1", title: "Project Title One",   sub: "Short line · What you did · Result", img: "/assets/projects/p1.svg",
    client: "Demo Client A", year: "2026", role: "Strategy & creative lead", duration: "8 weeks",
    summary: "A demo case study: a brand that needed a clearer story and a launch people would actually notice." },
  { slug: "project-two",   cat: "Category 2", title: "Project Title Two",   sub: "Short line · What you did · Result", img: "/assets/projects/p2.svg",
    client: "Demo Client B", year: "2026", role: "Content system", duration: "12 weeks",
    summary: "A demo case study: turning scattered posting into a calm, repeatable content system." },
  { slug: "project-three", cat: "Category 3", title: "Project Title Three", sub: "Short line · What you did · Result", img: "/assets/projects/p3.svg",
    client: "Demo Client C", year: "2025", role: "Campaign concept", duration: "6 weeks",
    summary: "A demo case study: one big idea, stretched across every channel without losing its shape." },
  { slug: "project-four",  cat: "Category 4", title: "Project Title Four",  sub: "Short line · What you did · Result", img: "/assets/projects/p4.svg",
    client: "Demo Client D", year: "2025", role: "Search & discovery", duration: "10 weeks",
    summary: "A demo case study: helping the right people find a small business without paying for every click." },
  { slug: "project-five",  cat: "Category 5", title: "Project Title Five",  sub: "Short line · What you did · Result", img: "/assets/projects/p5.svg",
    client: "Demo Client E", year: "2025", role: "Brand voice", duration: "5 weeks",
    summary: "A demo case study: finding a voice that sounds like the founder, then writing it down so others can use it." },
  { slug: "project-six",   cat: "Category 6", title: "Project Title Six",   sub: "Short line · What you did · Result", img: "/assets/projects/p6.svg",
    client: "Demo Client F", year: "2024", role: "Landing page", duration: "4 weeks",
    summary: "A demo case study: rebuilding one page around one decision, and making that decision easy." },
  { slug: "project-seven", cat: "Category 7", title: "Project Title Seven", sub: "Short line · What you did · Result", img: "/assets/projects/p7.svg",
    client: "Demo Client G", year: "2024", role: "Social strategy", duration: "16 weeks",
    summary: "A demo case study: a social plan built on three pillars, a calendar, and honest monthly reviews." },
  { slug: "project-eight", cat: "Category 8", title: "Project Title Eight", sub: "Short line · What you did · Result", img: "/assets/projects/p8.svg",
    client: "Demo Client H", year: "2024", role: "Email & retention", duration: "6 weeks",
    summary: "A demo case study: a newsletter people open, because every issue is useful on its own." },
  { slug: "project-nine",  cat: "Category 9", title: "Project Title Nine",  sub: "Short line · What you did · Result", img: "/assets/projects/p9.svg",
    client: "Demo Client I", year: "2023", role: "Launch campaign", duration: "9 weeks",
    summary: "A demo case study: launching a new product line with a small budget and a big story." },
];

/* shared demo text for every case study page — override any of these per project above */
export const CASE_DEFAULTS = {
  challenge: [
    "Placeholder: describe the situation before you arrived. Who was the client, what were they trying to do, and what was getting in the way?",
    "Keep it specific — a number, a deadline, or a real constraint makes the story believable.",
  ],
  approach: [
    { title: "Listen first", text: "Placeholder: how you learned about the audience, the market and the client's goals before making anything." },
    { title: "Find the idea", text: "Placeholder: the insight or direction you chose, and why it beat the alternatives." },
    { title: "Make it real", text: "Placeholder: what you produced — pages, posts, campaigns, systems — and how you kept quality high." },
    { title: "Measure & refine", text: "Placeholder: what you tracked after launch and what you changed because of it." },
  ],
  results: [],   // add real results per project, e.g. { value: 40, suffix: "%", label: "More enquiries" }; the row is hidden while empty
  quote: { text: "Placeholder testimonial for this project. One or two sentences from the client about what changed.", name: "Client Name", role: "Founder, Demo Co." },
};
export const PILLS = ["SEO", "Social Media", "Content Strategy", "Paid Ads", "Google Ads", "Local SEO", "Email Marketing", "Analytics"];

/* includes = "what you get" chips · img = picture that floats in when you hover the row */
export const SERVICES = [
  { title: "Search Engine Optimization (SEO)", desc: "Keyword research, on-page and technical fixes, and local SEO, so your business shows up when people nearby search for what you sell.", badge: "Core", img: "/assets/services/s1.jpg",
    includes: ["Keyword research", "On-page & technical SEO", "Local SEO", "Website audit"] },
  { title: "Social Media Marketing", desc: "A content plan for Instagram, Facebook and LinkedIn, the posts to go with it, and a monthly look at which ones got a response.", img: "/assets/services/s2.jpg",
    includes: ["Strategy & content plan", "Content creation", "Audience engagement", "Performance analysis"] },
  { title: "Content Marketing", desc: "Blog posts, website pages and social content written around what your customers search for and ask about.", img: "/assets/services/s3.jpg",
    includes: ["Blog & website content", "SEO-friendly articles", "Social content", "Content strategy"] },
  { title: "Google Ads & Paid Marketing", desc: "Search and display campaigns with conversion tracking, so you can see which ads bring in enquiries and what each enquiry costs.", img: "/assets/services/s4.jpg",
    includes: ["Search & display ads", "Ad copy", "Audience targeting", "Conversion tracking"] },
  { title: "Digital Marketing Strategy", desc: "A written plan that starts from your business, your customers and your competitors, and says which channels to use and how to measure them.", img: "/assets/services/s5.jpg",
    includes: ["Business & audience analysis", "Competitor research", "Channel plan", "Performance measurement"] },
  { title: "Website & Conversion Optimization", desc: "A review of your site's content and layout, clearer calls-to-action and fixes to the pages people land on first.", img: "/assets/services/s6.jpg",
    includes: ["Content & UX review", "Clear calls-to-action", "Landing page fixes"] },
];

/* tools: names from TOOLS below; their logos show on each skill card (edit to match what Dinu really uses) */
export const SKILLS = [
  { title: "SEO & Search Marketing", sub: "Organic Growth", level: "Advanced",   pct: 90, tools: ["Google Search Console", "Google Keyword Planner", "Ahrefs", "SEMrush"] },
  { title: "Social Media Marketing", sub: "Community",      level: "Advanced",   pct: 90, tools: ["Meta", "Canva", "HubSpot"] },
  { title: "Content Marketing",      sub: "Storytelling",   level: "Advanced",   pct: 85, tools: ["ChatGPT", "WordPress", "Grammarly", "Canva"] },
  { title: "Google Ads",             sub: "Paid Reach",     level: "Proficient", pct: 80, tools: ["Google Ads", "Google Keyword Planner", "Google Tag Manager"] },
  { title: "Digital Strategy",       sub: "Planning",       level: "Advanced",   pct: 90, tools: ["Google Analytics", "Looker Studio", "Microsoft Clarity"] },
];

/* tool status labels shown on each tool chip */
export const TOOL_STATUS = {
  daily:     { label: "Daily",     note: "Part of my everyday work" },
  learning:  { label: "Learning",  note: "Using it on real projects, still growing" },
  exploring: { label: "Exploring", note: "Testing it on side projects" },
};
/* { name, logo, status } — split across two marquee rows. status must be a key of TOOL_STATUS.
   TODO: the statuses are a first guess — ask Dinu which tools are daily / learning / exploring. */
export const TOOLS = [
  { name: "Google Keyword Planner", logo: "/assets/tools/keyword-planner.jpg",  status: "daily" },
  { name: "Google Search Console",  logo: "/assets/tools/search-console.jpg",   status: "daily" },
  { name: "Google Analytics",       logo: "/assets/tools/google-analytics.jpg", status: "daily" },
  { name: "Google Ads",             logo: "/assets/tools/google-ads.jpg",       status: "daily" },
  { name: "Meta",                   logo: "/assets/tools/meta.jpg",             status: "daily" },
  { name: "Canva",                  logo: "/assets/tools/canva.jpg",            status: "daily" },
  { name: "ChatGPT",                logo: "/assets/tools/chatgpt.jpg",          status: "daily" },
  { name: "WordPress",              logo: "/assets/tools/wordpress.jpg",        status: "daily" },
  { name: "Grammarly",              logo: "/assets/tools/grammarly.jpg",        status: "daily" },
  { name: "Ahrefs",                 logo: "/assets/tools/ahrefs.jpg",           status: "learning" },
  { name: "SEMrush",                logo: "/assets/tools/semrush.jpg",          status: "learning" },
  { name: "Looker Studio",          logo: "/assets/tools/looker-studio.jpg",    status: "learning" },
  { name: "Google Tag Manager",     logo: "/assets/tools/tag-manager.jpg",      status: "learning" },
  { name: "Ads Insights",           logo: "/assets/tools/ads-insights.jpg",     status: "learning" },
  { name: "HubSpot",                logo: "/assets/tools/hubspot.jpg",          status: "exploring" },
  { name: "Microsoft Clarity",      logo: "/assets/tools/clarity.jpg",          status: "exploring" },
  { name: "Ubersuggest",            logo: "/assets/tools/ubersuggest.jpg",      status: "exploring" },
];

/* ---------- WHY WORK WITH ME (home) ---------- */
export const WHY = {
  intro: "Your customers search, scroll and compare before they call anyone. My job is to make sure they find you, and that they have a reason to get in touch.",
  points: [
    { title: "A plan built for your business", text: "No fixed packages. I look at your business, your customers, your competitors and what you already have online before I recommend anything." },
    { title: "Tracked to leads and sales", text: "Every channel is measured by the enquiries and sales it brings in, and that is how we decide what to keep, change or stop." },
    { title: "One plan across every channel", text: "SEO, social media, content and ads share one goal and one set of numbers." },
    { title: "Advice you can act on", text: "Recommendations in plain language, each with the next step spelled out." },
    { title: "Up to date", text: "Google and Meta change how their platforms work all the time. I keep up with those changes so your campaigns don't fall behind." },
  ],
};

/* ---------- HOW I WORK (home process timeline) ---------- */
export const PROCESS = [
  { title: "Discover", time: "First call", text: "We talk about your business, your current digital marketing challenges and your growth goals.", gets: ["Free discovery call", "Goals & challenges", "Current presence review"] },
  { title: "Analyze", time: "Research", text: "I look at your audience, your competitors and your current presence to find where you can grow first.", gets: ["Audience insights", "Competitor research", "Opportunity list"] },
  { title: "Plan & launch", time: "Execution", text: "A plan across SEO, social, content and ads, then the campaigns go live.", gets: ["Written marketing plan", "Content & campaigns", "Tracking set-up"] },
  { title: "Measure & grow", time: "Ongoing", text: "We track traffic, leads and conversions, and keep improving what works.", gets: ["Performance reports", "Optimization", "Next-step ideas"] },
];

/* ---------- TESTIMONIALS (home carousel) ---------- */
/* real reviews from dinuofficial.com (two trimmed: the phrase "one of the best digital marketing freelancers in Trivandrum" was removed; TODO check with those clients) · hl = phrase shown in crimson · img = avatar in public/assets/people */
export const TESTIMONIALS = [
  { quote: "Dinu understood our business goals and created a clear digital marketing strategy for us. His communication was excellent, and his recommendations were practical, effective, and easy to implement.", hl: "clear digital marketing strategy", name: "Sabari Nath", role: "Business Owner", img: "/assets/people/sabari-nath.jpg" },
  { quote: "Working with Dinu helped us understand where our digital marketing efforts were going wrong. The strategy was structured, data-driven, and focused on actual business results.", hl: "focused on actual business results", name: "Chaithanya K", role: "Web Designer", img: "/assets/people/chaithanya-k.jpg" },
  { quote: "Professional, knowledgeable, and easy to work with. Dinu brought fresh ideas to our digital marketing strategy and helped us improve our online presence.", hl: "fresh ideas", name: "Aqeel A", role: "Business Owner", img: "/assets/people/aqeel-a.jpg" },
  { quote: "Working with Dinu was a great experience. He understood our business requirements and helped us improve our digital presence with the right strategies. His creative approach, dedication, and professional attitude made the entire process smooth and effective.", hl: "great experience", name: "Gokul Sankar", role: "Business Owner", img: "/assets/people/gokul-sankar.jpg" },
  { quote: "Dinu has a great understanding of digital marketing and modern web experiences. His innovative ideas, attention to detail, and passion for delivering quality work really stand out. It was a pleasure collaborating with him.", hl: "innovative ideas", name: "Thasmal T", role: "Digital Marketer", img: "/assets/people/thasmal-t.jpg" },
  { quote: "I really appreciate Dinu's creativity and commitment to his work. He brings fresh perspectives, understands project goals quickly, and always focuses on delivering meaningful results. His professionalism and problem-solving skills make him great to work with.", hl: "meaningful results", name: "Nazriya", role: "Digital Marketer", img: "/assets/people/nazriya.jpg" },
];

/* ---------- FAQ (home + contact page) ---------- */
export const FAQS = [
  { q: "How much does it cost?", a: "It depends on what you need. Every project is quoted after a free first call, once I know your goals and which channels make sense. You can share a budget range in the enquiry form." },
  { q: "How soon will I see results?", a: "Paid ads can bring visitors as soon as the campaigns go live. SEO is slower and usually takes a few months to show in rankings. On the first call I'll tell you what to expect in your case." },
  { q: "Do you provide customized digital marketing strategies?", a: "Yes. Instead of a one-size-fits-all approach, I analyze the business, audience, competitors, current digital presence and objectives before developing a suitable strategy." },
  { q: "Do you work with businesses outside Trivandrum?", a: "Yes. I'm based in Thiruvananthapuram (Trivandrum) and work remotely, so businesses anywhere can work with me over calls, WhatsApp and email." },
  { q: "How do we get started?", a: "Send a message through the form, WhatsApp or email with a little about your business. We'll set up a free first call about your goals, and then I'll suggest a plan." },
];

/* ---------- ENQUIRY FORM options ---------- */
export const ENQUIRY = {
  topics: ["SEO", "Social Media Marketing", "Content Marketing", "Google Ads & Paid Marketing", "Digital Marketing Strategy", "Website & Conversion Optimization", "Something else"],
  timelines: ["As soon as possible", "Within a month", "1–3 months", "Just exploring"],
  budgets: ["Under ₹10k / month", "₹10k–25k / month", "₹25k–50k / month", "₹50k+ / month", "Not sure yet"],   // TODO confirm ranges with Dinu
};

/* ---------- BLOG / INSIGHTS ----------
   body blocks: { h: "heading" } · { p: "paragraph" } · { quote: "pull quote" } · { list: ["a","b"] } */
export const BLOG = {
  title: "Insights.",
  intro: "Notes on SEO, social media and digital marketing for businesses in Kerala and beyond.",
};

/* each post: cover = .jpg (share previews); the page also serves <name>-640.webp and <name>-1200.webp if they exist next to it.
   coverAlt describes the cover picture for search engines and screen readers. updated = date of the last real edit (optional). */
export const POSTS = [
  { slug: "digital-marketing-trends-to-watch-in-2027", featured: true, cat: "Trends", title: "Digital Marketing Trends to Watch in 2027", date: "2026-11-05", read: "3 min", cover: "/assets/blog/digital-marketing-trends-2027.jpg",
    coverAlt: "Laptop with a rising digital marketing chart, surrounded by icons for AI, voice search, short-form video, local SEO and the other 2027 trends",
    excerpt: "AI, evolving SEO, voice search, short-form video and more: the ten digital marketing trends businesses should watch in 2027.",
    body: [
      { p: "Digital marketing in 2027 is expected to be more personalized, more automated and more driven by data. These are ten trends worth watching, with what a business can do about each." },
      { h: "1. Artificial Intelligence in Digital Marketing" },
      { p: "Businesses are using AI tools to create content, analyze customer behaviour, automate marketing campaigns, and improve advertising performance." },
      { p: "AI tools can help marketers understand audience interests and develop more relevant marketing strategies. They also reduce repetitive tasks, allowing marketing professionals to focus on creativity and business growth." },
      { h: "2. Search Engine Optimization (SEO) is Evolving" },
      { p: "Search is changing as Google adds AI answers and people type longer, more conversational queries." },
      { p: "Businesses must focus on high-quality content, search intent, website performance, and user experience rather than simply targeting keywords." },
      { p: "What still works:" },
      { list: ["Creating helpful and informative content.", "Improving website loading speed.", "Optimizing websites for mobile devices.", "Building relevant and trustworthy backlinks.", "Targeting conversational and long-tail keywords."] },
      { h: "3. Voice Search Optimization" },
      { p: "More people search by speaking to their phones and smart assistants." },
      { p: "Instead of typing short keywords, users often ask complete questions through voice commands. This creates opportunities for businesses to optimize their websites using natural language and conversational search terms." },
      { p: "In practice that means question-based keywords, local search optimization, and clear answers to the questions customers ask most." },
      { h: "4. Short-form Video Marketing" },
      { p: "Platforms such as Instagram Reels, YouTube Shorts, and TikTok allow businesses to promote their products and services through engaging visual content." },
      { p: "Video marketing helps brands explain complex ideas, showcase products, share customer experiences, and communicate their brand personality." },
      { p: "Businesses can benefit from creating educational videos, behind-the-scenes content, product demonstrations, and customer testimonials." },
      { h: "5. Personalization and Customer Experience" },
      { p: "Generic ads get less engagement than messages that match what a person is interested in." },
      { p: "Personalization allows businesses to deliver relevant product recommendations, customized emails, and targeted advertisements." },
      { p: "By using customer insights and analytics, marketers can understand audience preferences and create campaigns that connect with potential customers." },
      { h: "6. Social Media Marketing and Influencer Collaboration" },
            { p: "Instagram, Facebook, LinkedIn and YouTube remain the main platforms for brand awareness." },
      { p: "Influencer marketing is also becoming more strategic. Businesses are increasingly collaborating with niche creators and micro-influencers who have strong connections with specific audiences." },
      { h: "7. Marketing Automation and Chatbots" },
      { p: "Marketing automation helps businesses manage repetitive marketing activities with less manual effort. Automated email campaigns, customer follow-ups, lead nurturing, and chatbot communication can improve marketing efficiency." },
      { p: "AI-powered chatbots can answer common customer questions, provide product information, and assist visitors at different stages of their buying journey." },
      { p: "Businesses can use automation tools to save time, improve customer support, and manage leads more effectively." },
      { h: "8. Data-driven Marketing and Predictive Analytics" },
      { p: "Businesses can use analytics tools to understand website traffic, customer engagement, advertising performance, and conversion rates." },
      { p: "Predictive analytics takes this process further by using historical data to identify possible customer behaviours and future trends." },
      { p: "In 2027, marketers should focus on responsible data collection, customer privacy, and accurate performance measurement to develop better marketing strategies." },
      { h: "9. Local SEO" },
      { p: "Local SEO helps businesses attract customers searching for products and services in specific geographical areas." },
      { p: "Optimizing Google Business Profiles, collecting genuine customer reviews, maintaining accurate business information, and creating location-based content can improve local search visibility." },
      { p: "For example, businesses in Kerala can use local search strategies to reach customers in Trivandrum and other nearby locations." },
      { h: "10. Interactive Content" },
      { p: "Interactive content is changing how customers engage with brands online. Quizzes, polls, interactive videos, product demonstrations, and augmented reality experiences encourage users to participate rather than simply consume information." },
      { p: "These experiences can make marketing campaigns more engaging and help businesses understand customer preferences." },
      { h: "Where to start" },
      { p: "You don't need to act on all ten. Pick the one or two that fit your business goals and your customers, and do those well." },
    ] },
  { slug: "digital-marketing-for-real-estate-businesses-in-kerala", cat: "Industry Guide", title: "Digital Marketing for Real Estate Businesses in Kerala", date: "2026-09-18", read: "8 min", cover: "/assets/blog/real-estate-kerala.jpg",
    coverAlt: "A property website on a laptop and phone in front of a Kerala backwater, with icons for SEO, Google Ads, social media, content and WhatsApp marketing",
    excerpt: "How builders, agents and property consultants in Kerala can use SEO, local search, social media, Google Ads and WhatsApp to generate quality leads.",
    body: [
      { p: "The real estate industry in Kerala is changing rapidly, and digital marketing has become an essential part of how property businesses attract buyers, generate leads, and build trust. Whether you are a real estate developer, property consultant, builder, or real estate agent, having a strong online presence can help you connect with potential customers across Kerala and beyond." },
      { p: "From luxury villas in Trivandrum to apartments in Kochi and residential properties in Kozhikode, digital marketing offers real estate businesses an effective way to showcase properties and reach the right audience." },
      { h: "Why Digital Marketing is Important for Real Estate Businesses in Kerala" },
      { p: "Buying a property is a major financial decision. Before contacting a builder or visiting a property, many customers search online for locations, property prices, builders, amenities, and reviews." },
      { p: "A professional digital marketing strategy helps real estate businesses appear where potential buyers are searching. It also allows businesses to communicate property details, share visuals, and build credibility before a customer makes an inquiry." },
      { p: "Some important benefits of digital marketing for real estate businesses include:" },
      { list: ["Increased online visibility", "More property inquiries and leads", "Better brand awareness", "Targeted advertising", "Improved customer engagement", "Stronger trust and credibility", "Opportunities to reach NRIs interested in Kerala properties"] },
      { p: "For real estate businesses, the goal is to connect the right property with the right buyer." },
      { h: "1. Search Engine Optimization (SEO) for Real Estate" },
      { p: "Search Engine Optimization is one of the most important digital marketing strategies for real estate businesses. SEO helps your property website appear in search engine results when people search for relevant keywords." },
      { p: "For example, potential customers may search for:" },
      { list: ["Flats for sale in Trivandrum", "Villas in Kochi", "Apartments in Kakkanad", "Luxury homes in Kerala", "Commercial properties in Calicut", "Best builders in Trivandrum"] },
      { p: "By creating useful website pages and blog content around relevant search terms, real estate businesses can attract people who are already interested in purchasing property." },
      { h: "How to Improve Real Estate SEO" },
      { p: "A real estate website should include:" },
      { list: ["Property listing pages with accurate information.", "Location-specific landing pages.", "SEO-friendly page titles and descriptions.", "High-quality property images.", "Mobile-friendly website design.", "Useful blogs about property buying and investment.", "Clear contact forms and inquiry options."] },
      { p: "For example, a builder targeting Trivandrum can create a dedicated page titled “Apartments for Sale in Trivandrum” and provide information about available projects, locations, amenities, and contact details." },
      { h: "2. Local SEO for Property Businesses in Kerala" },
      { p: "Local SEO helps businesses become more visible to people searching for services in a specific location. This is especially useful for real estate agencies and builders serving particular cities or districts." },
      { p: "A real estate company in Kerala can optimize its online presence for locations such as Trivandrum, Kochi, Thrissur, Kottayam, and Kozhikode." },
      { h: "Important Local SEO Strategies" },
      { list: ["Create and maintain a Google Business Profile.", "Keep your business name, address, and phone number accurate.", "Add property-related photos and business updates.", "Collect genuine customer reviews.", "Create location-specific website content.", "Use relevant local keywords naturally."] },
      { p: "For example, a real estate agency in Trivandrum can target searches related to property dealers, flats, villas, and residential plots in its service areas." },
      { p: "Local SEO can help people discover your business when they are looking for real estate services nearby." },
      { h: "3. Social Media Marketing for Real Estate" },
      { p: "Social media platforms are powerful tools for showcasing properties and building relationships with potential buyers." },
      { p: "Real estate is a visual industry, which makes platforms such as Instagram, Facebook, and YouTube useful for marketing homes, apartments, villas, and commercial properties." },
      { h: "Types of Real Estate Content" },
      { p: "Real estate businesses can share:" },
      { list: ["Property walkthrough videos", "Apartment and villa photographs", "Project construction updates", "Customer testimonials", "Amenities and location highlights", "Before-and-after development updates", "Home-buying tips", "Frequently asked property questions"] },
      { p: "Short-form videos can be used to highlight a property’s interiors, exterior design, nearby facilities, and unique features." },
      { p: "For example, a builder in Kochi could create a video showcasing a new apartment project, including its location, floor plans, amenities, and contact information." },
      { p: "Consistent social media content helps a real estate brand remain visible and gives potential customers more opportunities to learn about available properties." },
      { h: "4. Google Ads for Real Estate Lead Generation" },
      { p: "Google Ads can help real estate businesses reach potential customers who are actively searching for properties or real estate services." },
      { p: "A business can create campaigns targeting relevant search terms, locations, and customer interests." },
      { p: "For example, a real estate company promoting villas in Trivandrum may target searches such as:" },
      { list: ["Villas for sale in Trivandrum", "New villas in Kerala", "Gated community villas near Trivandrum"] },
      { p: "When users click on an advertisement, they can be directed to a dedicated landing page containing property details and an inquiry form." },
      { h: "Tips for Effective Real Estate Google Ads" },
      { list: ["Use relevant and specific keywords.", "Create separate campaigns for different property projects.", "Write clear and accurate ad copy.", "Use dedicated landing pages.", "Include easy inquiry options.", "Track leads and campaign performance.", "Review advertising costs regularly."] },
      { p: "Google Ads can be useful for generating inquiries, but the quality of the landing page and follow-up process also plays an important role in converting leads into customers." },
      { h: "5. Content Marketing for Real Estate Businesses" },
      { p: "Content marketing involves creating useful information that answers customer questions and builds trust." },
      { p: "Property buyers often have questions about pricing, home loans, legal documents, locations, construction quality, and investment opportunities." },
      { p: "A real estate business can use blogs and videos to answer these questions." },
      { h: "Real Estate Blog Topics for Kerala" },
      { p: "Some useful blog topics include:" },
      { list: ["Things to Consider Before Buying a Flat in Kerala", "Best Locations to Buy Property in Trivandrum", "Apartment vs Villa: Which Is Right for Your Family?", "How to Choose a Reliable Builder in Kerala", "Important Documents Required for Property Purchase", "How to Evaluate a Residential Property", "Home-Buying Tips for First-Time Buyers", "Questions to Ask Before Booking an Apartment"] },
      { p: "Helpful content allows customers to understand the property-buying process and can encourage them to contact your business for more information." },
      { h: "6. WhatsApp Marketing and Lead Follow-up" },
      { p: "Many real estate inquiries require ongoing communication. Customers may ask for brochures, price details, floor plans, site visit appointments, or additional photographs." },
      { p: "WhatsApp can be used as a convenient communication channel, provided customers have given appropriate consent to receive messages." },
      { p: "Real estate businesses can use WhatsApp to:" },
      { list: ["Share property brochures.", "Send project updates.", "Answer customer questions.", "Confirm site visits.", "Provide location details.", "Follow up on inquiries."] },
      { p: "A quick and professional response can make the customer experience smoother." },
      { p: "However, businesses should avoid sending unwanted promotional messages and should respect customer privacy and communication preferences." },
      { h: "7. Video Marketing for Property Promotion" },
      { p: "Video marketing is an effective way to present real estate properties in an engaging format." },
      { p: "A property video can show details that are difficult to communicate through text alone, such as room layouts, natural lighting, interiors, landscaping, and amenities." },
      { h: "Video Ideas for Real Estate" },
      { list: ["Complete villa walkthrough.", "Apartment tour.", "Project location video.", "Construction progress video.", "Interview with the builder.", "Customer testimonial video.", "Neighborhood and nearby facilities video."] },
      { p: "Videos can be shared on YouTube, Instagram, Facebook, and the company’s website." },
      { p: "For properties targeting NRI buyers, detailed videos and virtual tours can also help potential customers understand a project before arranging an in-person visit." },
      { h: "8. Website Design and Landing Pages" },
      { p: "A real estate website is often the first major point of contact between a business and a potential buyer." },
      { p: "A professional website should be easy to navigate and provide important property information clearly." },
      { h: "Essential Website Features" },
      { list: ["Mobile-friendly design", "Fast-loading pages", "Property images and videos", "Project details", "Location information", "Amenities", "Floor plans", "Inquiry forms", "Click-to-call buttons", "WhatsApp contact options", "Clear company information"] },
      { p: "Each property project should ideally have a dedicated landing page. This makes it easier for visitors to understand the project and take action." },
      { p: "For example, a landing page for an apartment project in Kochi could include the project overview, available unit types, amenities, location, and a request-for-details form." },
      { h: "9. Digital Marketing for NRI Property Buyers" },
      { p: "Kerala has a large NRI community, and some real estate businesses may want to reach customers living outside India." },
      { p: "Digital marketing can help businesses present property projects to audiences in countries such as the UAE, Qatar, Saudi Arabia, the United Kingdom, and other regions, where relevant to their target market." },
      { p: "Useful strategies include:" },
      { list: ["Location-targeted advertising.", "Website content for NRI buyers.", "Online property consultations.", "Virtual property tours.", "Clear project documentation.", "Responsive customer support."] },
      { p: "Real estate businesses should provide accurate information about pricing, approvals, documentation, and purchase procedures. Buyers should also seek independent legal and financial advice before making a property investment." },
      { h: "10. Measuring Digital Marketing Success" },
      { p: "A successful digital marketing strategy should be measured regularly." },
      { p: "Important metrics for real estate businesses include:" },
      { list: ["Website traffic", "Property page views", "Search engine rankings", "Number of inquiries", "Cost per lead", "Landing page conversion rate", "Social media engagement", "Site visit bookings", "Lead-to-customer conversion rate"] },
      { p: "Tracking these metrics helps businesses understand which marketing activities are generating inquiries and where improvements are needed." },
      { p: "For example, if a property landing page receives many visitors but very few inquiries, the business may need to improve its content, call-to-action, or inquiry form." },
      { h: "Conclusion" },
      { p: "Whether you are a builder in Trivandrum, a property consultant in Kochi, or a real estate agency serving customers across Kerala, a well-planned digital marketing strategy can support your business goals." },
      { p: "The key is to focus on accurate property information, useful content, professional communication, and consistent online visibility." },
      { p: "If you run a property business in Kerala and want help with any of this, get in touch." },
    ] },
];

/* posts without their own body use this demo body */
export const POST_DEFAULT_BODY = [
  { p: "Placeholder intro paragraph for this article. Replace this with your own writing in content/site.js." },
  { h: "The problem" },
  { p: "Placeholder paragraph describing the problem your reader has and why it matters to them." },
  { quote: "A short, memorable pull quote goes here." },
  { h: "What to do about it" },
  { p: "Placeholder paragraph with practical advice." },
  { list: ["First practical step", "Second practical step", "Third practical step"] },
  { h: "In short" },
  { p: "Placeholder closing paragraph. End with one clear next step for the reader." },
];

/* ability card (opens from the hero pill and the Skills section) */
export const ABILITY = {
  no: "No. 001",
  cls: "Digital Marketer",
  element: "Growth",
  stats: [
    { k: "SEO",      v: 90 },
    { k: "SOCIAL",   v: 90 },
    { k: "CONTENT",  v: 85 },
    { k: "ADS",      v: 80 },
    { k: "STRATEGY", v: 90 },
  ],
  special: { name: "Data Sense", text: "Turns raw numbers into the next move, so every campaign gets sharper than the last." },
  backLine: "SEO, social, content and ads, planned as one.",
  /* the three pills along the bottom of the card */
  pills: [["Based", "Trivandrum"], ["Works", "Remotely"], ["Replies", "Within a day"]],
  hint: "Move across the card · tap to flip",
};
