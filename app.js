/* Nouran Mahmoud — Interactive Portfolio Logic (EN / AR, Theme, Filters, Lightbox) */

const I18N = {
  en: {
    navWork: 'Work', navServices: 'Services', navExp: 'Experience', navReviews: 'Reviews', navContact: 'Contact', navHire: 'Hire Me',
    heroKicker: 'Motion Designer · Video Editor · AI Video Creator',
    heroTitleHTML: 'Crafting motion,<br /><em>edits &amp; AI stories</em><br />that move brands.',
    heroSub: 'Helping agencies, startups, and creators across Saudi Arabia, the UAE, Egypt, and worldwide turn ideas into high-impact 2D motion graphics, B2B campaigns, documentaries, and cinematic AI videos — delivered on schedule, every time.',
    ctaReel: 'Watch Showreel', ctaCv: 'Download CV (PDF)', ctaWork: 'Explore Work ↓',
    stat1: 'Years Experience', stat2: 'Projects Delivered', stat3: 'On-Time Rate', stat4: 'Client Comm. (8×5★)',
    reelCardTitle: '2026 Motion & Editing Reel', reelCardSub: 'Kinetic typography · Fast cuts · Highlights',
    clientsLabel: 'Trusted by brands & creators',
    workKicker: 'Selected Work', workTitle: 'Portfolio Showcase',
    workSub: 'Real frames from delivered campaigns, motion explainers, documentaries, and AI storytelling. Select any project to inspect details & watch.',
    svcKicker: 'Capabilities', svcTitle: 'What I Create',
    svc1Title: '2D Motion Graphics & Ads',
    svc1Desc: 'Explainers, SaaS & app promos, cinematic book-launch trailers, editorial collage animation, 3D wireframe overlays, and Arabic kinetic typography.',
    svc2Title: 'Video Editing, Documentaries & Reels',
    svc2Desc: 'Full documentary edits, long-form YouTube videos, corporate drone reels, talking-head social content, and real-estate Before & After campaigns.',
    svc3Title: 'AI Video Storytelling',
    svc3Desc: 'End-to-end AI narrative productions across 3D animated, anime, and cinematic styles — scripting, prompt direction, consistency, and final cut.',
    expKicker: 'Background', expTitle: 'Experience & Education',
    exp1Role: 'Motion Designer & Video Editor', exp1Date: '6 Months',
    exp1Org: "Da'am Al-Mashrou (Project Support) · Saudi Arabia (Remote)",
    exp1Desc: 'Produced the 1:52 corporate brand film overlooking Riyadh and multi-video B2B campaigns for GeoDrill KSA — blending drone & site footage with 3D wireframe overlays, soil cross-sections, cyan land-plot tracking, and turnkey real-estate ads.',
    exp2Role: 'Motion Designer, Video Editor & AI Creator', exp2Date: 'Jan 2024 – Present',
    exp2Org: 'Freelance · Egypt, Saudi Arabia & UAE (Remote)',
    exp2Desc: 'Delivered 25+ projects across SaaS, publishing, healthcare, real estate, telecom, finishing, and education. Completed 10 client contracts with 100% on-time delivery and 8 five-star reviews (4.9/5 communication; 4.7/5 quality).',
    eduTitle: "Bachelor's Degree — Faculty of Agriculture", eduYear: '2024', eduSub: 'Cairo University · Giza, Egypt',
    dlClassic: 'CV — Classic 2-Page PDF ↗', dlModern: 'CV — 1-Page Modern PDF ↗',
    toolsKicker: 'Toolkit & Training', toolsTitle: 'Software & Courses',
    toolCat1: 'Motion & Video Editing', toolCat2: 'Design & Illustration', toolCat3: 'AI Creative Workflow',
    coursesHead: 'Specialized Training', langLabel: 'Languages:', langVal: ' Arabic (Native) · English (Advanced)',
    revKicker: 'Client Feedback', revTitle: 'Verified 5-Star Reviews', revStat: '8× 5★ · 4.9/5 Comm. · 100% On-Time',
    cntKicker: 'Open for Freelance Projects & Remote Roles', cntTitle: "Let's build your next standout video.",
    cntSub: 'Based in Al-Sheikh Zayed, Giza, Egypt — collaborating smoothly across Saudi Arabia, the UAE, Europe & worldwide.',
    copyEmail: 'Copy Email', copied: 'Email copied!',
    footerTag: 'Motion Designer · Video Editor · AI Video Creator',
    modalToolsLabel: 'Tools Used', modalWatch: 'Watch Video ↗', modalPrev: 'Prev', modalNext: 'Next',
    projectsSuffix: 'projects',
    filters: [
      { id: 'all', label: 'All Work' },
      { id: 'reel', label: 'Showreel & BTS' },
      { id: 'gulf', label: 'Saudi & Gulf' },
      { id: 'motion', label: 'Motion Graphics' },
      { id: 'editing', label: 'Video Editing' },
      { id: 'ai', label: 'AI Video' },
    ]
  },
  ar: {
    navWork: 'أعمالي', navServices: 'خدماتي', navExp: 'الخبرات', navReviews: 'التقييمات', navContact: 'تواصل', navHire: 'تواصل للعمل',
    heroKicker: 'مصممة موشن جرافيك · مونتيرة فيديو · صانعة فيديو بالـ AI',
    heroTitleHTML: 'أصنع فيديوهات موشن<br /><em>ومونتاج وقصص AI</em><br />تخلي براندك يفرق.',
    heroSub: 'أساعد الوكالات والشركات وصنّاع المحتوى في السعودية والإمارات ومصر وحول العالم على تحويل أفكارهم لفيديوهات موشن 2D، حملات B2B، أفلام وثائقية، وإعلانات AI سينمائية — بالتزام تام بالمواعيد.',
    ctaReel: 'شاهد الـ Showreel', ctaCv: 'تحميل الـ CV (PDF)', ctaWork: 'استعرض الأعمال ↓',
    stat1: 'سنوات خبرة', stat2: 'مشروع منفذ', stat3: 'تسليم بالموعد', stat4: 'تقييم التواصل (8×5★)',
    reelCardTitle: 'Showreel الموشن والمونتاج 2026', reelCardSub: 'تايبوجرافي · إيقاع سريع · أبرز اللقطات',
    clientsLabel: 'شركات وعملاء اشتغلت معاهم',
    workKicker: 'معرض الأعمال', workTitle: 'أبرز المشاريع المختارة',
    workSub: 'لقطات حقيقية من حملات عملاء، فيديوهات توضيحية، وثائقيات، وقصص AI. اضغط على أي مشروع للتفاصيل والمشاهدة.',
    svcKicker: 'التخصصات', svcTitle: 'كيف أقدر أساعد مشروعك؟',
    svc1Title: 'موشن جرافيك 2D وإعلانات',
    svc1Desc: 'فيديوهات توضيحية، إعلانات تطبيقات وSaaS، بروموهات روايات، أنيميشن كولاج، جرافيك 3D Wireframe، وتايبوجرافي عربي حركي.',
    svc2Title: 'مونتاج فيديو، وثائقيات وريلز',
    svc2Desc: 'مونتاج أفلام وثائقية، فيديوهات يوتيوب طويلة، لقطات درون للشركات، ريلز وتيك توك، وفيديوهات قبل وبعد للعقارات والتشطيبات.',
    svc3Title: 'فيديوهات وقصص بالـ AI',
    svc3Desc: 'إنتاج قصص وإعلانات كاملة بالذكاء الاصطناعي بستايلات 3D وأنيمي وسينمائي — من السكربت والبرومبت حتى المونتاج النهائي.',
    expKicker: 'المسيرة المهنية', expTitle: 'الخبرات والتعليم',
    exp1Role: 'مصممة موشن ومونتيرة فيديو', exp1Date: '6 شهور',
    exp1Org: 'شركة دعم المشروع · السعودية (عن بُعد)',
    exp1Desc: 'تنفيذ الفيلم التعريفي (1:52) لشركة دعم المشروع وحملات B2B لشركة GeoDrill KSA — دمج لقطات المواقع والدرون مع جرافيك 3D Wireframe، مقطع عرضي للتربة، تتبع قطع الأراضي بالرياض، وإعلانات عقارية.',
    exp2Role: 'مصممة موشن ومونتيرة وصانعة AI', exp2Date: 'يناير 2024 – الآن',
    exp2Org: 'العمل الحر · مصر والسعودية والإمارات (عن بُعد)',
    exp2Desc: 'تسليم أكثر من 25 مشروعاً في مجالات التقنية، النشر، الطب، العقارات، الاتصالات، والتشطيبات. إكمال 10 عقود بنسبة التزام 100% و8 تقييمات 5 نجوم (تواصل 4.9/5 · جودة 4.7/5).',
    eduTitle: 'بكالوريوس — كلية الزراعة', eduYear: '2024', eduSub: 'جامعة القاهرة · الجيزة، مصر',
    dlClassic: 'تحميل CV — كلاسيكي صفحتين ↗', dlModern: 'تحميل CV — صفحة واحدة ↗',
    toolsKicker: 'الأدوات والتدريب', toolsTitle: 'البرامج والكورسات',
    toolCat1: 'الموشن والمونتاج', toolCat2: 'التصميم والرسم', toolCat3: 'الذكاء الاصطناعي (AI)',
    coursesHead: 'الدورات التخصصية', langLabel: 'اللغات:', langVal: ' العربية (اللغة الأم) · الإنجليزية (متقدم)',
    revKicker: 'ثقة العملاء', revTitle: 'تقييمات 5 نجوم حقيقية', revStat: '8× 5★ · تواصل 4.9/5 · التزام 100%',
    cntKicker: 'متاحة للمشاريع والعمل عن بُعد', cntTitle: 'جاهزين نعمل فيديوك الجاي؟',
    cntSub: 'الشيخ زايد، الجيزة، مصر · أعمل بمرونة مع فرق وشركات في السعودية والإمارات ومصر وحول العالم.',
    copyEmail: 'نسخ الإيميل', copied: 'تم نسخ الإيميل!',
    footerTag: 'مصممة موشن جرافيك · مونتيرة فيديو · صانعة فيديو AI',
    modalToolsLabel: 'الأدوات المستخدمة', modalWatch: 'مشاهدة الفيديو ↗', modalPrev: 'السابق', modalNext: 'التالي',
    projectsSuffix: 'مشروع',
    filters: [
      { id: 'all', label: 'الكل' },
      { id: 'reel', label: 'Showreel وكواليس' },
      { id: 'gulf', label: 'السعودية والخليج' },
      { id: 'motion', label: 'موشن جرافيك' },
      { id: 'editing', label: 'مونتاج فيديو' },
      { id: 'ai', label: 'فيديو AI' },
    ]
  }
};

const PROJECTS = [
  {
    thumb: 'showreel.jpg', dur: '0:29', format: '9:16', cats: ['reel', 'motion', 'editing'],
    url: 'https://drive.google.com/file/d/1n5cAppWIEFEvVKPFVxuVg-mmc22dApNL/view?usp=drive_link',
    tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
    en: { title: '2026 Vertical Showreel', cat: 'Showreel', client: 'Self-Directed Reel', desc: 'High-energy 29-second vertical showreel featuring bold neon kinetic typography ("I LOVE CREATING.") and beat-synced cuts highlighting motion design and editing craft.' },
    ar: { title: 'Showreel رأسي 2026', cat: 'Showreel', client: 'عرض أعمال شخصي', desc: 'شورييل سريع ومليان طاقة بستايل Neon وتايبوجرافي حركي ("I LOVE CREATING.") ومونتاج متناغم مع الإيقاع.' }
  },
  {
    thumb: 'daam_film.jpg', dur: '1:52', format: '9:16', cats: ['gulf', 'editing', 'ai'],
    url: 'https://drive.google.com/file/d/15Y11VTFenD8L12JAS6X5EZBlqhBWpWSs/view?usp=drive_link',
    tools: ['Premiere Pro', 'After Effects', 'Google Flow', 'Higgsfield AI'],
    en: { title: "Da'am Al-Mashrou — Corporate Brand Film", cat: 'Corporate Film', client: "Da'am Al-Mashrou (KSA)", desc: 'Executive 1:52 brand storytelling film overlooking the Riyadh Kingdom Tower skyline at sunset, combining moody corporate visuals, pacing, and crisp Arabic captions.' },
    ar: { title: 'الفيلم التعريفي — شركة دعم المشروع', cat: 'فيلم مؤسسي', client: 'دعم المشروع (السعودية)', desc: 'فيلم مؤسسي فاخر مدته 1:52 يطل على سكايلين الرياض وبرج المملكة وقت الغروب مع سرد بصري سينمائي وترجمة عربية.' }
  },
  {
    thumb: 'geodrill_3d.jpg', dur: '0:46', format: '9:16', cats: ['gulf', 'motion', 'editing'],
    url: 'https://drive.google.com/file/d/1zzJATXLDPHesM6ooyHMBsKLUdzQ0tpnC/view?usp=drive_link',
    tools: ['After Effects', 'Premiere Pro', 'Photoshop'],
    en: { title: 'GeoDrill KSA — 3D Wireframe Excavation', cat: 'B2B Campaign', client: "GeoDrill KSA · Da'am Al-Mashrou", desc: 'Tracked 3D wireframe building overlay seamlessly integrated into a real excavation pit, visualizing structural engineering foundations for Saudi decision-makers.' },
    ar: { title: 'GeoDrill KSA — جرافيك 3D لاستقرار المنشآت', cat: 'حملة B2B', client: 'GeoDrill KSA · دعم المشروع', desc: 'دمج مجسم مبنى 3D Wireframe داخل موقع حفر حقيقي لتوضيح أهمية استقرار المنشآت بأسلوب هندسي مبهر.' }
  },
  {
    thumb: 'geodrill_soil.jpg', dur: '0:50', format: '9:16', cats: ['gulf', 'motion'],
    url: 'https://drive.google.com/file/d/1yf4IAzqZ1jgynPaexAZn-LORZ9oGDQoi/view?usp=drive_link',
    tools: ['After Effects', 'Photoshop', 'Premiere Pro'],
    en: { title: 'GeoDrill KSA — Underground Soil Investigation', cat: 'B2B Explainer', client: "GeoDrill KSA · Da'am Al-Mashrou", desc: 'Visualizing what lies beneath the surface before excavation using custom glowing geological cross-section graphics composited onto real construction footage.' },
    ar: { title: 'GeoDrill KSA — ما تحت السطح قبل الحفر', cat: 'توضيحي B2B', client: 'GeoDrill KSA · دعم المشروع', desc: 'تصميم مقطع عرضي توضيحي للتربة تحت الأرض مدمج مع لقطات موقع بناء حقيقي.' }
  },
  {
    thumb: 'land_track.jpg', dur: '0:26', format: '9:16', cats: ['gulf', 'editing', 'motion'],
    url: 'https://drive.google.com/file/d/1qDganZmePOW0NJIyJj27yZ12elfbAOP5/view?usp=drive_link',
    tools: ['After Effects', 'Premiere Pro'],
    en: { title: 'Riyadh Land Plot Tracking Ad', cat: 'Real Estate Ad', client: 'Saudi Real Estate Campaign', desc: 'Dynamic aerial shot featuring glowing cyan motion-tracked land-plot boundaries overlooking the Riyadh skyline to hook landowners in the first two seconds.' },
    ar: { title: 'إعلان عقاري — تتبع قطعة أرض بالرياض', cat: 'إعلان عقاري', client: 'حملة عقارية سعودية', desc: 'لقطة جوية بتتبع حركي (Motion Tracking) لإطار الأرض باللون السيان أمام سكايلين الرياض.' }
  },
  {
    thumb: 'villa_ad.jpg', dur: '0:22', format: '9:16', cats: ['gulf', 'motion'],
    url: 'https://drive.google.com/file/d/1oKZrDK89C0VZr1LfFhIGp3wb9cdg3elK/view?usp=drive_link',
    tools: ['After Effects', 'Illustrator', 'Photoshop'],
    en: { title: 'Turnkey Modern Villa Promo', cat: 'Motion Ad', client: 'Contracting & Finishing', desc: 'Clean architectural illustration and warm editorial typography designed for high-converting Saudi real-estate and turnkey construction social ads.' },
    ar: { title: 'إعلان تشطيب وتسليم على المفتاح', cat: 'إعلان موشن', client: 'قطاع المقاولات (السعودية)', desc: 'تصميم معماري هادي وألوان متناسقة وتايبوجرافي عربي أنيق مثالي لإعلانات السوشيال ميديا.' }
  },
  {
    thumb: 'cat_syndrome.jpg', dur: '0:22', format: '9:16', cats: ['motion', 'gulf'],
    url: 'https://www.youtube.com/shorts/itaTos5efo0',
    tools: ['After Effects', 'Photoshop', 'Premiere Pro'],
    en: { title: 'Cat Syndrome — Novel Launch Promo', cat: 'Book Promo', client: 'Author Eman Al-Thumairi', desc: 'Moody, cinematic vertical promo for the novel Cat Syndrome — warm bookstore lighting, subtle depth motion, and refined book reveal. Highest-viewed short on channel.' },
    ar: { title: 'برومو رواية متلازمة قط — إيمان الثميري', cat: 'إعلان كتاب', client: 'الكاتبة إيمان الثميري', desc: 'إعلان رأسي سينمائي بأجواء مكتبة دافئة وإضاءة عميقة — أعلى فيديو مشاهدة على قناة يوتيوب.' }
  },
  {
    thumb: 'noha_dawoud.jpg', dur: 'Promo', format: '16:9', cats: ['motion'],
    url: 'https://drive.google.com/file/d/12dwtxSLUWwFAM20SEZP5-nKw9WeoHiBz/view?usp=drive_link',
    tools: ['After Effects', 'Photoshop', 'Premiere Pro'],
    en: { title: 'Novel Promo — Noha Dawoud', cat: 'Book Promo', client: 'Author Noha Dawoud', desc: 'Atmospheric candlelit tabletop book promo blending warm bokeh, dried florals, and suspenseful pacing to match the tone of the mystery novel.' },
    ar: { title: 'برومو رواية نهى داوود', cat: 'إعلان كتاب', client: 'الكاتبة نهى داوود', desc: 'إعلان غامض ودافئ بإضاءة الشموع يعكس روح الرواية ويشد القارئ من أول لقطة.' }
  },
  {
    thumb: 'ai_3d_family.jpg', dur: '1:06', format: '9:16', cats: ['ai', 'editing'],
    url: 'https://www.youtube.com/shorts/ieieyubMB_E',
    tools: ['Google Flow (Veo)', 'Higgsfield AI', 'Gemini', 'Claude', 'CapCut'],
    en: { title: 'Youngest in the House — Full 3D AI Story', cat: 'AI Storytelling', client: 'Original AI Production', desc: 'Complete 66-second animated family comedy built end-to-end with AI — consistent 3D stylized characters, expressive acting, lighting continuity, and comedic edit timing.' },
    ar: { title: 'أصغر واحد في البيت — قصة 3D بالـ AI', cat: 'فيديو AI', client: 'إنتاج شخصي بالـ AI', desc: 'قصة كوميدية كاملة (1:06) بالذكاء الاصطناعي بستايل 3D مع ثبات الشخصيات وإيقاع مونتاج كوميدي.' }
  },
  {
    thumb: 'ai_anime.jpg', dur: '0:28', format: '9:16', cats: ['ai', 'editing'],
    url: 'https://www.youtube.com/shorts/35EmE2M70iw',
    tools: ['Google Flow (Veo)', 'Higgsfield AI', 'Gemini', 'CapCut'],
    en: { title: 'POV: Anime Kitchen — Stylized AI Reel', cat: 'AI Storytelling', client: 'Original AI Production', desc: 'Vibrant stylized anime cooking short (Tteokbokki) showcasing aesthetic prompt direction, warm culinary mood, and snappy vertical pacing.' },
    ar: { title: 'POV: مطبخ أنيمي — ريل بالـ AI', cat: 'فيديو AI', client: 'إنتاج شخصي بالـ AI', desc: 'فيديو أنيمي دافئ وحيوي لتحضير التوكبوكي يُظهر تنوع أساليب الإخراج بالذكاء الاصطناعي.' }
  },
  {
    thumb: 'national_day.jpg', dur: '0:45', format: '9:16', cats: ['gulf', 'editing', 'motion'],
    url: 'https://drive.google.com/file/d/1ihiEG9t3Z84rklCI9OJofd538msyVW3y/view?usp=drive_link',
    tools: ['After Effects', 'Premiere Pro'],
    en: { title: 'Saudi National Day — Cinematic Typography', cat: 'Campaign Reel', client: 'Saudi National Day', desc: 'Emotional patriotic edit uniting Saudi flag footage, Riyadh sunset skyline, and bold golden Arabic kinetic typography.' },
    ar: { title: 'اليوم الوطني السعودي — تايبوجرافي سينمائي', cat: 'حملة مناسبة', client: 'اليوم الوطني السعودي', desc: 'مونتاج وطني مؤثر يجمع علم السعودية وسكايلين الرياض عند الغروب مع تايبوجرافي عربي ذهبي.' }
  },
  {
    thumb: 'price_quality.jpg', dur: '0:19', format: '9:16', cats: ['gulf', 'motion', 'editing'],
    url: 'https://drive.google.com/file/d/1qMYS5Dn690fotqUhTWWsKW7MXOS6SE9j/view?usp=drive_link',
    tools: ['After Effects', 'Premiere Pro'],
    en: { title: 'Cheapest Price ≠ Best Quality', cat: 'Kinetic Reel', client: 'Construction Marketing', desc: 'Fast-paced 19-second social hook combining raw construction crane footage with punchy hand-drawn underlines and kinetic text.' },
    ar: { title: 'أرخص سعر ≠ أفضل جودة', cat: 'تايبوجرافي سريع', client: 'تسويق مقاولات وإنشاءات', desc: 'فيديو سريع (19 ثانية) بـ Hook قوي فوق تصوير موقع بناء حقيقي مع خطوط يدوية متفاعلة.' }
  },
  {
    thumb: 'geodrill_drone.jpg', dur: '1:08', format: '9:16', cats: ['gulf', 'editing'],
    url: 'https://drive.google.com/file/d/1L7RB1sHFBAFoetSGRnyzpeW3mvxpU7hY/view?usp=drive_link',
    tools: ['Premiere Pro', 'After Effects'],
    en: { title: 'GeoDrill KSA — Sunrise Site Drone Edit', cat: 'Corporate Edit', client: 'GeoDrill KSA', desc: 'Cinematic aerial drone compilation over a large-scale engineering site at sunrise, paced with clean branded title treatments.' },
    ar: { title: 'GeoDrill KSA — مونتاج درون وقت الشروق', cat: 'مونتاج شركات', client: 'GeoDrill KSA', desc: 'مونتاج سينمائي للقطات درون فوق مشروع هندسي كبير وقت الشروق مع هوية وعناوين GeoDrill.' }
  },
  {
    thumb: 'mohkam.jpg', dur: '0:58', format: '16:9', cats: ['motion', 'gulf'],
    url: 'https://www.youtube.com/watch?v=OdfG6i8AY_8',
    tools: ['After Effects', 'Illustrator'],
    en: { title: 'Mohkam — Cloud Accounting SaaS Explainer', cat: '2D Explainer', client: 'Mohkam App', desc: 'Polished 2D flat-vector explainer showing SME owners how Mohkam simplifies financial management anywhere, built with clean iconography and smooth transitions.' },
    ar: { title: 'محكم — فيديو موشن لنظام محاسبي سحابي', cat: 'موشن توضيحي', client: 'تطبيق محكم', desc: 'فيديو موشن 2D أنيق يوضح لأصحاب المشاريع الناشئة كيف يسهّل تطبيق محكم الإدارة المالية.' }
  },
  {
    thumb: 'kopi_behance.jpg', dur: '0:21', format: '16:9', cats: ['motion'],
    url: 'https://www.youtube.com/watch?v=DJCMJE7pvNM',
    tools: ['After Effects', 'Illustrator'],
    en: { title: 'KOPI — Coffee Ordering App Promo', cat: 'App Promo', client: 'KOPI App', desc: 'Warm, moody green promo commercial featuring custom character illustration, cozy lighting, and crisp mobile app mockup animation.' },
    ar: { title: 'كوبي (KOPI) — إعلان تطبيق قهوة', cat: 'إعلان تطبيق', client: 'تطبيق كوبي', desc: 'إعلان موشن بألوان خضراء دافئة وشخصية مرسومة خصيصاً مع تحريك واجهة التطبيق.' }
  },
  {
    thumb: 'collage_arsenal.jpg', dur: '0:45', format: '16:9', cats: ['motion'],
    url: 'https://www.youtube.com/watch?v=n-2qm2QboRw',
    tools: ['Photoshop', 'After Effects'],
    en: { title: 'The Military Arsenal — Editorial Collage', cat: 'Collage Motion', client: 'Documentary / Editorial', desc: 'Textured paper-cut and photo-manipulation collage animation inspired by modern geopolitical documentary filmmaking.' },
    ar: { title: 'الترسانة العسكرية — ستايل كولاج وثائقي', cat: 'موشن كولاج', client: 'محتوى وثائقي', desc: 'موشن بستايل الكولاج آرت والدمج على فوتوشوب والتحريك بأفتر إفكتس.' }
  },
  {
    thumb: 'fawzia_comic.jpg', dur: 'Series', format: '9:16', cats: ['ai', 'motion'],
    url: 'https://drive.google.com/file/d/1a0TZiU7on9eZDbcaT8ilNxv6psPFqfhB/view?usp=drive_link',
    tools: ['Google Flow', 'Higgsfield AI', 'Claude', 'After Effects'],
    en: { title: 'Mahmoud & Fawzia — Illustrated AI Series', cat: 'AI Comedy', client: 'Original Creative Series', desc: 'Playful character-driven storytelling series blending witty Arabic voiceover, custom comic art, and AI-assisted production.' },
    ar: { title: 'محمود وفوزية — سلسلة كوميك بالـ AI', cat: 'قصة كوميدية AI', client: 'سلسلة إبداعية أصلية', desc: 'فكرة مبتكرة تجمع الشخصيات الكرتونية والفويس أوفر العربي الساخر مع الذكاء الاصطناعي.' }
  },
  {
    thumb: 'ae_bts.jpg', dur: '0:16', format: '9:16', cats: ['reel', 'motion'],
    url: 'https://drive.google.com/file/d/11qXPWLQYkF-lkCbC5JSHD2uWKHSuPZuQ/view?usp=drive_link',
    tools: ['After Effects', 'Illustrator', 'CapCut'],
    en: { title: 'Behind the Scenes — After Effects Workflow', cat: 'Process Reel', client: 'Creative Breakdown', desc: 'Cozy behind-the-scenes look inside After Effects animating a custom 2D delivery rider on a scooter with layered timeline choreography.' },
    ar: { title: 'كواليس العمل داخل After Effects', cat: 'كواليس', client: 'محتوى تعريفي بالعمل', desc: 'نظرة سريعة من داخل تايم لاين After Effects أثناء تحريك مشهد توصيل دليفري 2D.' }
  }
];

const REVIEWS = [
  {
    enQuote: 'Creative, fast, and truly professional — she finished before the deadline and handled multi-party revisions with patience and a great attitude. I highly recommend working with her.',
    arQuote: 'مبدعة ما شاء الله تبارك الله وسريعة في العمل.. لم أتوقع أن تنتهي قبل المدة المحددة وكانت مستعدة لأي تعديل برحابة صدر. أنصح كل من أراد التعامل معها ألا يتردد إطلاقاً.',
    enRole: 'Full Documentary Film Production & Edit', arRole: 'إنتاج ومونتاج فيلم وثائقي احترافي', author: 'Abdulaziz A.'
  },
  {
    enQuote: 'Creative, distinctive, and very fast. I strongly recommend working with her!',
    arQuote: 'مبدعة ومميزة وسريعة، أنصح جداً بالعمل معها. بارك الله فيكي.',
    enRole: '4 Calm Ad Videos & Website Explainer', arRole: 'مونتاج 4 فيديوهات إعلانية وشرح موقع', author: 'Salim K.'
  },
  {
    enQuote: 'Mastery of her craft, generous patience with every revision requested, effortless communication, and quick responses.',
    arQuote: 'أستاذة نوران متمكنة من عملها، أشكر لها رحابة صدرها على جميع التعديلات وسهولة التواصل والرد السريع.',
    enRole: 'Short-Form Social Reels', arRole: 'إنشاء مقاطع ريلز', author: 'Ahmed R.'
  },
  {
    enQuote: 'Excellent quality, fast execution, and very punctual with deadlines.',
    arQuote: 'ممتازة وسريعة بالعمل والمواعيد.',
    enRole: '3-Video Reels Package', arRole: 'صناعة 3 فيديوهات ريلز', author: 'Ziad H.'
  }
];

let lang = 'en';
let activeFilter = 'all';
let visibleList = PROJECTS;
let modalIndex = 0;

const filterBar = document.getElementById('filterBar');
const projectsGrid = document.getElementById('projectsGrid');
const projectCount = document.getElementById('projectCount');
const reviewsGrid = document.getElementById('reviewsGrid');
const modal = document.getElementById('projectModal');

function applyTranslations() {
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langToggle').textContent = lang === 'en' ? 'عربي' : 'EN';
  document.getElementById('heroTitle').innerHTML = t.heroTitleHTML;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (t[k]) el.textContent = t[k];
  });
  renderFilters();
  renderProjects();
  renderReviews();
}

function renderFilters() {
  const t = I18N[lang];
  filterBar.innerHTML = t.filters.map(f => {
    const count = f.id === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.cats.includes(f.id)).length;
    return `<button type="button" role="tab" aria-selected="${activeFilter === f.id}" data-filter="${f.id}" class="filter-btn ${activeFilter === f.id ? 'active' : ''}">
      <span>${f.label}</span>
      <span class="filter-count">${count}</span>
    </button>`;
  }).join('');

  filterBar.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  visibleList = activeFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cats.includes(activeFilter));
  projectCount.textContent = `${visibleList.length} ${I18N[lang].projectsSuffix}`;
  projectsGrid.innerHTML = visibleList.map((p, idx) => {
    const m = p[lang];
    const isLand = p.format === '16:9';
    return `<button type="button" class="proj-card" data-idx="${idx}" aria-label="${m.title}">
      <div class="proj-media">
        ${isLand ? `<img src="assets/thumbs/${p.thumb}" alt="" aria-hidden="true" class="proj-blur" />` : ''}
        <img src="assets/thumbs/${p.thumb}" alt="${m.title}" loading="lazy" class="proj-img ${isLand ? 'contain' : ''}" />
        <div class="proj-play"><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span></div>
        <div class="proj-badges">
          <span class="tag-glass">${m.cat}</span>
          <span class="tag-glass mono">${p.dur}</span>
        </div>
      </div>
      <div class="proj-info">
        <div>
          <div class="proj-title">${m.title}</div>
          <div class="proj-client">${m.client}</div>
        </div>
        <div class="proj-tools">
          ${p.tools.slice(0, 3).map(tool => `<span>${tool}</span>`).join('')}
        </div>
      </div>
    </button>`;
  }).join('');

  projectsGrid.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('click', () => openModal(parseInt(card.dataset.idx, 10)));
  });
}

function renderReviews() {
  reviewsGrid.innerHTML = REVIEWS.map(r => `
    <blockquote class="review-card">
      <div>
        <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p style="margin-top:10px">“${lang === 'ar' ? r.arQuote : r.enQuote}”</p>
      </div>
      <footer class="review-meta">
        <span class="review-author">${r.author}</span>
        <span class="review-role">${lang === 'ar' ? r.arRole : r.enRole}</span>
      </footer>
    </blockquote>
  `).join('');
}

function openModal(idx) {
  modalIndex = idx;
  const p = visibleList[idx];
  if (!p) return;
  const m = p[lang];
  const img = document.getElementById('modalImg');
  img.src = `assets/thumbs/${p.thumb}`;
  img.alt = m.title;
  document.getElementById('modalCat').textContent = m.cat;
  document.getElementById('modalDur').textContent = `${p.dur} · ${p.format}`;
  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalClient').textContent = m.client;
  document.getElementById('modalDesc').textContent = m.desc;
  document.getElementById('modalTools').innerHTML = p.tools.map(t => `<span>${t}</span>`).join('');
  document.getElementById('modalLink').href = p.url;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') openModal((modalIndex + 1) % visibleList.length);
  if (e.key === 'ArrowLeft') openModal((modalIndex - 1 + visibleList.length) % visibleList.length);
});
document.getElementById('modalPrev').addEventListener('click', () => openModal((modalIndex - 1 + visibleList.length) % visibleList.length));
document.getElementById('modalNext').addEventListener('click', () => openModal((modalIndex + 1) % visibleList.length));

function openShowreel() {
  activeFilter = 'all';
  renderFilters();
  renderProjects();
  openModal(0);
}
document.getElementById('heroReelBtn').addEventListener('click', openShowreel);
document.getElementById('heroPosterBtn').addEventListener('click', openShowreel);

document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'ar' : 'en';
  applyTranslations();
});

document.getElementById('themeToggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
});

document.getElementById('copyEmailBtn').addEventListener('click', async () => {
  const email = 'nouran.mahmoud3522@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = email;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  const toast = document.getElementById('toast');
  toast.textContent = I18N[lang].copied;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});

// Subtle scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

applyTranslations();
