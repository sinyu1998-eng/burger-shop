/* 中英切换：中文写在 HTML 里，这里只提供英文对照 */
(function () {
  var EN = {
    /* 导航与通用 */
    "nav.profile": "Profile",
    "nav.research": "Research",
    "nav.ventures": "Ventures",
    "ft.right": "Profile · Research · Ventures",

    /* 首页 */
    "hero.kicker": "Researcher · Operator · Founder",
    "hero.h1": "From communication research<br>to Yiwu,<br>building <em>export businesses and AI products</em>.",
    "hero.lede": "I am Qianru (Carol) Huang. Trained in communication research, now also pursuing a master's in computer science and AI. I build cross-border supply chains and brands in Yiwu, and AI products for real operating problems. <b>Research and past experience are the foundation of my business, not a separate life.</b>",
    "btn.cv": "Download CV (PDF)",
    "btn.research": "Research &amp; papers",
    "btn.ventures": "Ventures",

    "fact1b": "Zhejiang University",
    "fact1s": "BA in Broadcasting · MA in Communication (ranked 1st)",
    "fact2b": "ASU Computer Science &amp; AI",
    "fact2s": "M.Eng. in Computer Science and AI Innovation",
    "fact3b": "Yiwu · Export",
    "fact3s": "Supply chain, brand and cross-border growth",
    "fact4b": "North America",
    "fact4s": "Warehousing, showroom and live-commerce resources",

    "about.h2": "What I study, and what I build",
    "about.p1": "My research asks how people express themselves, become visible and make choices on platforms: internet memes, livestream commerce, cross-cultural consumption. These questions look far from business, yet they happen every day in Yiwu's factories, livestream rooms and store back-ends.",
    "about.p2": "So I connected the two: using research methods to judge a problem, and business results to test the judgment. I do not stock inventory on gut feeling, do not draw conclusions from a single viral order, and always ask whose real problem an AI product solves.",

    "edu.h2": "Education",
    "edu.more": "Full CV →",
    "e1t": "Atlantic International University · School of Social Sciences",
    "e1s": "PhD in Communication · Honolulu, USA",
    "e2t": "Universidad Europea de Madrid · School of Social Sciences and Communication",
    "e2s": "MBA · Madrid, Spain",
    "e3t": "Arizona State University · Ira A. Fulton Schools of Engineering",
    "e3s": "M.Eng. in Computer Science and AI Innovation · Phoenix, USA",
    "e4t": "Zhejiang University · College of Media and International Culture",
    "e4s": "MA in Communication · ranked 1/4",
    "e5t": "Zhejiang University · College of Media and International Culture",
    "e5s": "BA in Broadcasting and Television · ranked 1/69",
    "e6t": "Exchange and summer schools",
    "e6s": "Exchange student at Ohio State University; ZJU &amp; Harvard GSD “Social Media and the Built Environment”; UC Davis / OSU “Media and Communication”; UW-Madison &amp; UPenn “Communication Theory and Methods”",

    "exp.h2": "Internships and experience",
    "x1t": "CHAPING Internet Media · Documentary Executive Director",
    "x1s": "Hangzhou · Internet documentary series “Loading…”",
    "x1p": "Researched five topics — delivery riders, livestreaming, ride-hailing, e-commerce and cyberbullying — screened and contacted 30+ interviewees across four cities, and worked on shooting and post-production. The series ran on The Paper (澎湃新闻) and passed one million views.",
    "x1link": "Watch “Loading…” on The Paper →",
    "x2t": "Toastmasters International · Yiwu",
    "x2s": "Club President / Area Director",
    "x2p": "Organised and hosted 12 weekly public-speaking events, curated 12 themed sessions, and managed venues, guests and run-of-show.",
    "x3t": "Zhejiang Provincial Radio, Film and Television Bureau · Film Censor Assistant",
    "x3s": "Hangzhou",
    "x3p": "Consolidated expert opinions and completed 11 review reports covering six TV dramas and eight animated series.",
    "x4t": "Texas A&amp;M University · Teaching Assistant, Public Speaking",
    "x4s": "Department of Communication and Journalism · College Station",
    "x4p": "Supported class discussions, graded speech assignments and prepared course materials.",
    "x5t": "Zhejiang University · Research Assistant",
    "x5s": "Digital literacy and interdisciplinarity (China–UK comparison)",
    "x5p": "Co-designed and conducted semi-structured interviews with 20+ social-science researchers; contributed to literature review, interviewee selection and proofreading.",
    "x7t": "University of Georgia · Research Assistant (remote)",
    "x7s": "Image clustering: unsupervised categorization of visual data in social science",
    "x7p": "Crawled climate-change imagery from Instagram, Weibo and the Russian Internet Research Agency with Python; joined image coding, interpreted clustering results and computed Cohen's Kappa for intercoder reliability.",
    "honor.h2": "Honors and awards",
    "h1": "National Scholarship (2018, 2019; top 1%)",
    "h2": "Zhejiang University First-Class Scholarship (2018, 2019)",
    "h3": "Zhejiang University Government Scholarship (2017)",
    "h4": "College Top Ten Students (2020; top 1%)",
    "h5": "Graduate Freshman Scholarship (2021)",
    "h6": "Outstanding Graduate Student Scholarship (2022)",
    "h7": "ZJU Women's Basketball Team · CUBA Zhejiang Champion",
    "x6t": "KU Leuven · Collaborating researcher",
    "x6s": "GPT-powered Reddit communities: sentiment and community norms",
    "x6p": "Used sentiment analysis and thematic coding to study user perceptions of GPT interactions, and how community norms, moderation and curation shape satisfaction.",

    "cert.h2": "Certificates and skills",
    "c1": "C++ Programming (Peking University · Coursera)",
    "c2": "IRB Social and Behavioral Research (CITI Program)",
    "c3": "The Data Scientist’s Toolbox (Johns Hopkins · Coursera)",
    "c4": "Senior High School Psychology Teaching Certificate (NCTE, 2024)",
    "c5": "Psychological Counselling Certificate (Chinese Academy of Sciences, 2021)",
    "c6": "Miracles of Human Language: An Introduction to Linguistics (Leiden · Coursera, 2019)",
    "skill1": "<b>Tools:</b> Python, R, SPSS, NVivo, C++, Adobe Creative Suite",
    "skill2": "<b>Languages:</b> English (TOEFL 108; GRE V166 / Q169 / AW4.0), Cantonese, Japanese, Russian (B2)",
    "skill3": "<b>Research interests:</b> popular culture, public speaking, media sociology, mass communication, media psychology, computational social science",
    "cert.note": "The IRB certificate can be verified on the CITI Program website; the verification ID is included in the CV PDF.",

    "pub.h2": "Papers and research",
    "pub.more": "All papers and projects →",
    "p1t": "Identity Construction, Social Capital, and Digital Mobilization — “Sixology” Parody under the Internet Meme Theory",
    "p1m": "Single author · English · internet memes and subcultures",
    "p1s": "Working paper",
    "dl.pdf": "Download PDF",
    "p2t": "Mediated Companionship Based on Home Cameras: From Emotional Compensation for Mobile Youths to Family Construction",
    "p2m": "Single author · 2024 · home cameras and mediated companionship",
    "p2s": "Forthcoming",

    "v.h2": "Ventures",
    "v.more": "Projects and business model →",
    "v.p": "Marguerite &amp; Asbury starts from Yiwu's supply chain, builds warehousing, showroom and live-commerce resources in North America, and turns this capability into SellerPilot OS — a profit operating system that puts selection, fulfilment and owned traffic on one ledger. Alongside it: CloudSail growth services, the Chengxing AI meeting service, and an x402 payment-replay engineering demo.",
    "st1": "e-commerce stores in operation",
    "st2": "partner merchants in Yiwu",
    "st3": "contracted content creators",
    "ct.big": "Want to talk research, exports<br>or collaboration? Write to me.",

    /* 科研页 */
    "r.kicker": "Research · Communication &amp; Digital Media",
    "r.h1": "Ask <em>why</em> first,<br>then how.",
    "r.lede": "My research centres on one question: how people produce meaning, become visible and make consumption choices on platforms. Below is the public part — papers, projects and conference work.",
    "r.btn1": "Download key paper (PDF)",
    "r.btn2": "Download full CV",
    "ri.h2": "Research interests",
    "ri1": "Popular culture and internet memes",
    "ri2": "Media sociology",
    "ri3": "Media psychology",
    "ri4": "Computational social science",
    "ri5": "Human–AI interaction and community norms",
    "ri6": "Cross-cultural consumption and health beliefs",
    "ri7": "Public speaking and communication",
    "rp.h2": "Publications",
    "rp1m": "Single author · English working paper (an earlier version was titled “Sixology” (LiuXue): Internet Memes and the Construction of Collective Identity)",
    "st.working": "Working paper",
    "st.forth": "Forthcoming",
    "st.review": "Under review",
    "st.pub": "Published",
    "rp2m": "Single author · 2024 · home cameras and mediated companionship",
    "dl.request": "Request full text",
    "rp3m": "Single author · 2023 · cross-cultural health and food choices",
    "rp4m": "Co-authored · 2022 · digital literacy in China and the UK",
    "rp5m": "Co-authored · 2020 · Chinese journal (published)",
    "rp.note": "Papers marked “working paper” or “under review” have not been published or peer-reviewed and should not be cited as published results. Please contact me to confirm the version before citing.",
    "rx.h2": "Research projects",
    "rx1t": "GPT-powered Reddit communities: immersive use and community norms",
    "rx1s": "With Dr. Yang Zhao, KU Leuven · co-authored during doctoral study",
    "rx1p": "Using sentiment analysis and thematic coding to study users' emotions and perceptions of GPT interactions, and how community norms, moderation and content curation affect satisfaction and cohesion.",
    "rx2t": "Digital literacy and interdisciplinarity: China–UK comparison",
    "rx2s": "Zhejiang University · Prof. Yupei (Yvonne) Zhao",
    "rx2p": "Compared how social-science and humanities researchers in China and the UK use digital tools, proposing a Research Community of Practice (RCoP) for interdisciplinary digital capability; co-designed interviews with 20+ scholars and proofread the manuscript.",
    "rx3t": "Survey data vs. social media data in measuring public sentiment",
    "rx3s": "Zhejiang University · Prof. Chan (Chancita) Zhang",
    "rx3p": "Built a research framework around gamified surveys and virtual interviews, and proposed the concept of “Paradata” to discuss how web interactivity can improve survey quality.",
    "rx4t": "Climate-change imagery and cluster analysis",
    "rx4s": "Social media image coding · cross-platform comparison",
    "rx4p": "Crawled climate-change content from Instagram and Weibo with Python, joined image-coding training, computed Cohen's Kappa for intercoder reliability, and interpreted content clusters.",
    "rc.h2": "Conference presentation",
    "rc1t": "The 4th China Academic Conference on Public Communication · Yunnan",
    "rc1s": "Zhao, Y., &amp; Huang, Q. R. — Reflective Study of Chinese and Foreign Public Communication: the Exotic Imagination of “Chinese Carnival” on Dietfurt",
    "rb.h2": "How this training supports the business",
    "rb.p1": "Research taught me to separate a phenomenon from its explanation. In business, that means not treating one viral order as a pattern, or one failure as a verdict.",
    "rb.p2": "Fieldwork introduced me to real merchants, hosts and consumers, not just numbers in platform reports. That directly shapes how I look at supply chain, content and growth: who is actually making money, how, and for how long.",
    "rb.link": "→ See where these methods went in the ventures",
    "ct.research": "Research collaboration or citation?<br>Write to me.",

    /* 创业页 */
    "v.kicker": "Ventures · Yiwu × North America",
    "v.h1": "Connecting Yiwu's supply chain<br>to <em>North American warehouses, live commerce and ledgers</em>.",
    "v.lede": "I am not just running a store. I am building a circulation layer: Yiwu's factories and merchants on one side, warehouses, showroom, live commerce and creators in North America on the other, and a system that keeps the profit visible in between.",
    "vf1": "e-commerce stores in operation",
    "vf2": "partner merchants in Yiwu",
    "vf3": "contracted content creators",
    "vf4": "North American warehousing and live-commerce resources",
    "m.h3": "One goal in, one executable plan out",
    "m.role": "Founder &amp; CEO",
    "m.p1": "SellerPilot OS is a profit operating system for cross-border sellers. Every SKU carries a live cost ledger — commission, ads, sourcing, freight, labour, capital. The rule engine acts directly on those numbers; AI is used in exactly four places where judgment beats rules. Operations becomes threshold setting.",
    "m.p2": "Fulfilment is not split across five or six middlemen: ops centre, fulfilment centre, own international logistics and the Los Angeles warehouse answer to one accountable owner, so margin is not skimmed at every handoff. On top of that sits a federation protocol that lets non-competing merchants exchange customer access rights.",
    "ms1": "gross-margin lift at the pilot store (90 days)",
    "ms2": "lower CAC ($8.5 → $5.6)",
    "ms3": "shorter inventory turnover",
    "m.p3": "<b style='color:var(--ink)'>Four revenue curves:</b> product margin (cash today) → fulfilment and services (3–5% of fulfilled GMV) → OS subscription ($99–499 per store per month) → protocol fee (0.5–1%). Each curve funds the next.",
    "m.p4": "<b style='color:var(--ink)'>Go-to-market:</b> every new market starts with a $275, 45-day validation loop — 80 units, 20 real UGC reviews, sell out and re-buy. Failure costs a dinner; success becomes a case study, a signed merchant and one more data point.",
    "m.stage": "Current stage: OS v1.0 is live with Shopify Admin API, Amazon SP-API and CSV connectors; the LA showroom and warehouse are operating; recruiting US Amazon / TikTok Shop sellers as design partners.",
    "adv.h2": "Why us",
    "adv.p1": "Most cross-border service providers own one link: either the factory, or the warehouse, or the ad account. We hold all three — Yiwu supply, North American fulfilment and live commerce, and a system that puts them on one ledger.",
    "adv1": "owned LA showroom and warehouse",
    "adv2": "accessible North American warehousing and live-commerce space",
    "adv3": "selection · fulfilment · content · repurchase",
    "adv.note": "Operating figures come from company materials and pilot records to describe current capability, not a revenue promise. Warehouse area reflects available resources; actual availability is subject to contract.",
    "arch.h2": "One main site, two product lines",
    "arch.p1": "Everything funnels back to the <b>Marguerite &amp; Asbury</b> main site: merchants use Business Assistant to generate a subdomain site (e.g. cloudcell.margueriteasbury.com) so they are seen; inquiries return to the main site so they are trusted; <b>AllyNext</b> (formerly CloudSail) then turns inquiries into orders through its console and agents.",
    "arch1b": "Main site",
    "arch1s": "Marguerite &amp; Asbury · brand, cases and inquiry pool",
    "arch2b": "Business Assistant",
    "arch2s": "merchant subdomain sites, all funneling back to the main site",
    "arch3b": "AllyNext",
    "arch3s": "console, customer portal and five business agents",
    "arch.link": "See Business Assistant →",
    "as.h3": "Business Assistant",
    "as.role": "Product lead",
    "as.p": "Generates a ready-to-use brand website for small merchants: fill in the business details and it produces a homepage, product catalogue, bilingual copy and an inquiry form, hosted at xxx.margueriteasbury.com with inquiries returning to the main site.",
    "as.link": "View product page →",
    "an.h3": "AllyNext · formerly CloudSail",
    "an.role": "Founder · systems and growth",
    "an.p": "AllyNext is the layer that turns inquiries into orders: the SellerPilot OS profit ledger, the quoting and fulfilment console, the customer portal, and five agents for quotes, inventory, fulfilment, customers and content. Every number comes from backend rules; agents only advise, and writes require human approval with an audit trail.",
    "an.link": "View service proposal →",
    "o.h2": "Other projects",
    "c.role": "Founder · diagnostics and solution design",
    "c.p": "For small and mid-sized sellers on Amazon, TikTok Shop, Temu and independent stores: look at margin, inventory turnover and ad efficiency before deciding whether to spend. A rule-based five-question diagnostic gives a score and concrete advice, instead of selling a big package upfront.",
    "c.link": "View the service proposal →",
    "cx.role": "Co-founder · user research and growth",
    "cx.p": "An AI meeting service for people who would rather meet than swipe: instead of endless swiping, AI proposes 1–3 matches with reasons and arranges time, venue and reminders. I lead user research and growth.",
    "cx.link": "View Chengxing →",
    "k.role": "Independent developer · demo and validation",
    "k.p": "An HTTP 402 demo of how AI-to-AI payments can use signatures, nonce deduplication, expiry checks and receipts to prevent double charging and non-payment. It is a runnable local demo, not a claim of production-grade settlement.",
    "vm.h2": "The same method underneath",
    "vm.p1": "Research training gave me judgment: define the problem, find evidence, and never mistake one result for a pattern.",
    "vm.p2": "The field gave me instinct: how factories quote, how hosts grow an audience, how warehouses cut cost.",
    "vm.link": "→ See which research directions these methods come from",
    "ct.venture": "Supply chain, North American fulfilment<br>or AI product collaboration — let's talk."
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  nodes.forEach(function (el) { el.dataset.zh = el.innerHTML; });

  var lang = "zh";
  try { lang = localStorage.getItem("qh-lang") || "zh"; } catch (e) {}

  function apply(l) {
    document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
    nodes.forEach(function (el) {
      var k = el.dataset.i18n;
      el.innerHTML = (l === "en" && EN[k]) ? EN[k] : el.dataset.zh;
    });
    var btn = document.getElementById("lang");
    if (btn) btn.textContent = l === "zh" ? "EN" : "中";
  }

  apply(lang);

  var btn = document.getElementById("lang");
  if (btn) {
    btn.addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      try { localStorage.setItem("qh-lang", lang); } catch (e) {}
      apply(lang);
    });
  }
})();
