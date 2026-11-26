export interface ArticleSection {
  headingBn: string;
  headingEn: string;
  paragraphsBn: string[];
  paragraphsEn: string[];
  calloutBn?: string;
  calloutEn?: string;
}

export interface WorkerArticle {
  id: string;
  slug: string;
  category: 'test-prep' | 'paperwork' | 'abroad-life';
  categoryLabelBn: string;
  categoryLabelEn: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  readTimeBn: string;
  readTimeEn: string;
  datePublished: string;
  corridorTag: string;
  coverImage: string;
  recommendedTradeId: string;
  authorBn: string;
  authorEn: string;
  sections: ArticleSection[];
  checklistTitleBn: string;
  checklistTitleEn: string;
  checklistBn: string[];
  checklistEn: string[];
}

export const WORKER_ARTICLES: WorkerArticle[] = [
  {
    id: 'wa-1',
    slug: 'dhanmondi-trade-test-real-experience',
    category: 'test-prep',
    categoryLabelBn: 'টেস্ট প্রস্তুতি',
    categoryLabelEn: 'Test Prep',
    titleBn: 'দালাল নয়, নিজের হাতের কাজই আসল পরিচয় — ধানমন্ডির টেস্ট সেন্টারে এক সকাল',
    titleEn: 'Skill Over Middlemen — Inside One Morning at Our Dhanmondi Trade Testing Bays',
    excerptBn: 'ঢাকার ধানমন্ডি ১৬ নম্বর রোডের এই টেস্ট সেন্টারে আসলে কী হয়? ওয়েল্ডিং মেশিনের সামনে দাঁড়ানো থেকে শুরু করে ভিডিও রেকর্ড পর্যন্ত পুরো সকালটার গল্প।',
    excerptEn: 'Curious what actually happens inside Sobhanbag Road No. 16? A step-by-step look from NID check-in to stepping into the live camera testing bay.',
    readTimeBn: '৪ মিনিট পড়া',
    readTimeEn: '4 min read',
    datePublished: '2026-11-26',
    corridorTag: 'Dhanmondi Bays 01–05',
    coverImage: '/hero-bangladeshi-workers-europe.webp',
    recommendedTradeId: '6g-welder',
    authorBn: 'কীস্টোন ওভারসিজ কারিগরি টিম · RL-1840 সাব-এজেন্ট',
    authorEn: 'Keystone Overseas Technical Desk · RL-1840 Sub-Agent',
    sections: [
      {
        headingBn: 'দরজার বাইরে দাঁড়ানো জড়তাটুকু',
        headingEn: 'Leaving hesitation outside the gate',
        paragraphsBn: [
          'দেশের মফস্বল থেকে কিংবা নারায়ণগঞ্জ-চট্টগ্রামের ওয়ার্কশপ থেকে অনেকেই ঢাকার বড় অফিসে ঢুকতে একটু দ্বিধায় থাকেন। মনে হয়, ভেতরে ঢুকলেই বুঝি জটিল কাগজ আর লম্বা প্রশ্নের মুখে পড়তে হবে।',
          'ধানমন্ডি সোবহানবাগের ১৬ নম্বর রোডের ৫/৪ নম্বর বাড়িতে চিত্রটা একদমই আলাদা। সকাল সাড়ে নয়টার দিকে এখানে চা-বিস্কুটের আড্ডা নয়, বরং মেশিনের খটখট আওয়াজ আর আর্গন গ্যাসের হালকা গন্ধ টের পাবেন। এখানে মানুষ কথা বলে কাজের ভাষায়।'
        ],
        paragraphsEn: [
          'Many skilled tradespeople arriving from Chattogram, Narayanganj, or regional workshops hesitate outside large Dhaka recruitment offices, expecting closed doors and confusing middlemen.',
          'At House 5/4, Sobhanbag Road No. 16, the morning sounds different: workshop steel, calibrated welding hums, and straight technical conversation.'
        ]
      },
      {
        headingBn: 'রিসেপশন থেকে সরাসরি বে ০১-এ',
        headingEn: 'From check-in directly to Bay 01',
        paragraphsBn: [
          'প্রথমেই আপনার মূল জাতীয় পরিচয়পত্র বা পাসপোর্ট মিলিয়ে একটা সাধারণ ডিজিটাল পাস দেওয়া হয়। কোনো তৃতীয় পক্ষ বা দালালের সুপারিশ এখানে লাগে না। আপনার নাম ডাকা হলে আপনাকে নিয়ে যাওয়া হবে সেফটি বুট আর হেলমেট পরানোর জায়গায়।',
          'মেশিনের সামনে দাঁড়ানোর আগে পরীক্ষক আপনাকে ৫ মিনিট সময় দেবেন। মেশিনের ভোল্টেজ, গ্যাস প্রেশার কিংবা সিএনসি কন্ট্রোল প্যানেল ঠিক আপনার হাতের মতো করে সেট করে নেওয়ার সুযোগ পাবেন। ইউরোপের বায়াররা সরাসরি লাইভ ক্যামেরায় দেখেন, তাই তাড়াহুড়ো করার কিছু নেই।'
        ],
        paragraphsEn: [
          'Reception checks your original NID or Passport and issues a personal digital gate pass—no district agent or referral needed.',
          'Before your recorded test starts, evaluators give you 5 minutes to adjust amperage, shielding gas flow, or control panels so the machine matches your natural hand speed.'
        ],
        calloutBn: 'মনে রাখবেন: আপনার কাজের পুরো পরীক্ষাটি ৩টি অ্যাঙ্গেল থেকে এইচডি ভিডিও করা হয়। সুন্দর কথা নয়, পরিষ্কার ওয়েল্ড বিড আর মাপের নিখুঁত হিসাবই আপনার আসল নম্বর।',
        calloutEn: 'Tip: Three synchronized HD cameras record your practical execution. Clean bead geometry and dimensional accuracy speak louder than any interview.'
      },
      {
        headingBn: 'পরীক্ষা শেষে কী হয়?',
        headingEn: 'What happens right after the bell?',
        paragraphsBn: [
          'হাত ধুয়ে বেরোনোর আগেই বেশির ভাগ ট্রেডের প্রাথমিক রেজাল্ট বোঝা যায়। ৬জি ওয়েল্ডিংয়ের ক্ষেত্রে জোড়া দেওয়া পাইপ ঠান্ডা করে এক্স-রে আর ১৮০ ডিগ্রি বেন্ড টেস্টে পাঠানো হয়। পাস করলে আপনার ফাইলটি সরাসরি বিদেশের কোম্পানির তালিকায় চলে যায়।'
        ],
        paragraphsEn: [
          'Once your piece cools, 6G pipe welds undergo radiographic X-ray and 180-degree bend verification. Passing dossiers enter our active employer allocation pool immediately.'
        ]
      }
    ],
    checklistTitleBn: 'টেস্ট দিতে আসার সকালে পকেটে যা যা রাখবেন',
    checklistTitleEn: 'Morning Pocket Checklist for Testing Day',
    checklistBn: [
      'মূল জাতীয় পরিচয়পত্র (NID) অথবা বৈধ পাসপোর্ট',
      'আগের কাজের অভিজ্ঞতার সনদ বা ছবি থাকলে (যদি থাকে)',
      'হাত খোলা ও আরামদায়ক সুতির জামা এবং মজবুত জুতো',
      'সকাল ৯টা থেকে সাড়ে ৯টার মধ্যে উপস্থিত থাকার চেষ্টা'
    ],
    checklistEn: [
      'Original National ID (NID) or valid Passport',
      'Prior shipyard/factory experience certificates (if available)',
      'Comfortable cotton work shirt and sturdy closed-toe footwear',
      'Target check-in between 09:00 AM and 09:30 AM'
    ]
  },
  {
    id: 'wa-2',
    slug: '6g-welding-xray-mistakes-to-avoid',
    category: 'test-prep',
    categoryLabelBn: 'টেস্ট প্রস্তুতি',
    categoryLabelEn: 'Welding Craft',
    titleBn: '৬জি ওয়েল্ডিং টেস্টে যে তিনটি ছোট ভুলে এক্স-রে আটকে যায়',
    titleEn: '3 Small Workshop Mistakes That Fail 6G Pipe Welds in X-Ray Inspection',
    excerptBn: 'বছরের পর বছর কাজ জানা ওস্তাদ ওয়েল্ডাররাও টেস্টের সময় তাড়াহুড়োয় ছোট্ট ৩টি ভুল করে বসেন। রুট পাস থেকে ক্যাপিং পর্যন্ত নিখুঁত রাখার সহজ কৌশল।',
    excerptEn: 'Even veteran shipyard welders trip up on three tiny habits under 45-degree X-ray scrutiny. Here is how to keep your root pass and cap clean.',
    readTimeBn: '৫ মিনিট পড়া',
    readTimeEn: '5 min read',
    datePublished: '2026-11-26',
    corridorTag: 'EN ISO 9606-1 · TIG/MIG',
    coverImage: '/worker-thumb-welder.webp',
    recommendedTradeId: '6g-welder',
    authorBn: 'প্রধান ওয়েল্ডিং পরীক্ষক, বে ০১–০২',
    authorEn: 'Lead Welding Inspector, Bays 01–02',
    sections: [
      {
        headingBn: '১. রুট পাসের ভেতর স্ল্যাগ বা ময়লা রেখে দেওয়া',
        headingEn: '1. Leaving trace slag between root and hot pass',
        paragraphsBn: [
          'দেশের সাধারণ কাজে অনেকেই গ্রাইন্ডিং চাকতি একবার চালিয়েই পরের লেয়ার শুরু করে দেন। কিন্তু ৪৫ ডিগ্রি কোণে বসানো ৬জি পাইপে এক্স-রে আলো সামান্য কালো দাগও ধরে ফেলে।',
          'রুট পাস দেওয়ার পর ওয়্যার ব্রাশ আর গ্রাইন্ডার দিয়ে কোণায় কোণায় পরিষ্কার করুন। বিশেষ করে রিস্টার্টের জায়গাটুকু, অর্থাৎ যেখানে আগের রড শেষ হয়ে নতুন রড ধরেছেন, সেখানে সামান্য ফেদার গ্রাইন্ডিং করে নিলে পোরোসিটি আসার ভয় থাকে না।'
        ],
        paragraphsEn: [
          'On regular fabrication sites, one quick grinder pass before the hot pass often slips by. Under EN ISO 9606-1 radiographic X-ray on a 45-degree fixed pipe, even pinhole slag shows up clearly.',
          'Feather-grind every tie-in and restart point cleanly down to bright metal before striking your next arc.'
        ]
      },
      {
        headingBn: '২. নিচের দিকে (৬টা পজিশন) হাত তাড়াতাড়ি টানা',
        headingEn: '2. Rushing travel speed at the 6 o’clock bottom quadrant',
        paragraphsBn: [
          'সব ওয়েল্ডারের আসল পরীক্ষা হয় পাইপের একদম নিচের অংশে। সেখানে মাধ্যাকর্ষণের কারণে গলিত ধাতু ঝুলে পড়ার ভয়ে অনেকেই টর্চ বা রড একটু দ্রুত টেনে ওপরে উঠে আসেন। ফলে ভেতরে আন্ডারকাট বা ইনকমপ্লিট ফিউশন তৈরি হয়।',
          'নিচের অংশে ভয় পাবেন না। ওয়েভিং ছোট রাখুন এবং কিনারায় আধা সেকেন্ড থেমে ভেতরটা পূর্ণ হতে দিন।'
        ],
        paragraphsEn: [
          'At 6 o’clock overhead, gravity makes welders speed up to keep the puddle from sagging—causing undercut or lack of root fusion.',
          'Tighten your weave and pause half a beat on each bevel wall so molten metal wets out evenly.'
        ],
        calloutBn: 'বে ০১–০২ টিপস: টিগ রুট করার সময় আর্গন গ্যাসের পার্জ এবং ফিলার তারের ডগা গ্যাসের ভেতর রেখেই চালান, নইলে অক্সিডেশন হয়ে রঙ কালো হয়ে যাবে।',
        calloutEn: 'Bay 01–02 Note: Keep your TIG filler tip tucked inside the argon shielding envelope at all times to prevent black oxidation.'
      },
      {
        headingBn: '৩. রড শুকনো কি না তা না দেখা',
        headingEn: '3. Ignoring electrode moisture & wind draft',
        paragraphsBn: [
          'লো-হাইড্রোজেন রড (৭০১৮) খোলা বাতাসে থাকলে আর্দ্রতা টেনে নেয়। টেস্ট শুরু করার আগে আমাদের ওয়েল্ডিং বে-তে থাকা ওভেন থেকে গরম রড চেয়ে নেবেন। ঠান্ডা বা স্যাঁতসেঁতে রড দিয়ে কখনোই ফাইনাল ক্যাপ দেবেন না।'
        ],
        paragraphsEn: [
          'Always pull your 7018 electrodes directly from the heated holding oven at Bays 01–02. Damp flux causes hydrogen porosity on final bend tests.'
        ]
      }
    ],
    checklistTitleBn: 'আর্ক ধরার আগে ৩ সেকেন্ডের চেক',
    checklistTitleEn: '3-Second Pre-Arc Checklist',
    checklistBn: [
      'ফিট-আপ গ্যাপ এবং রুট ফেস মাপমতো ৩ থেকে ৩.৫ মিমি আছে কি না',
      'আর্থ ক্ল্যাম্প শক্ত করে আটকানো আছে কি না (আর্ক ব্লো এড়াতে)',
      'হোল্ডিং ওভেন থেকে একদম শুকনো ইলেকট্রোড নেওয়া হয়েছে কি না',
      'প্রতি পাস শেষে স্ল্যাগ আর স্প্যাটার পুরোপুরি পরিষ্কার করা হয়েছে কি না'
    ],
    checklistEn: [
      'Root gap and landing set evenly around 3.0–3.5 mm',
      'Ground clamp tight to prevent magnetic arc blow',
      'Low-hydrogen rods taken straight from holding oven',
      'Every pass wire-brushed and feathered before hot pass & cap'
    ]
  },
  {
    id: 'wa-3',
    slug: 'bmet-smart-card-passport-medical-guide',
    category: 'paperwork',
    categoryLabelBn: 'সরকারি কাগজপত্র',
    categoryLabelEn: 'BMET & Permits',
    titleBn: 'মেডিকেল আর পাসপোর্ট হাতে — এরপর বিএমইটি স্মার্ট কার্ড পর্যন্ত ঠিক কী কী হয়?',
    titleEn: 'Passport & Medical Ready — Every Official Step Up to Your BMET Smart Card',
    excerptBn: 'পুলিশ ক্লিয়ারেন্স, ওয়ার্ক পারমিট, অ্যাম্বাসি স্ট্যাম্পিং আর বিএমইটি স্মার্ট কার্ড নিয়ে নানা রকম কথা শোনা যায়। আসল সরকারি ধাপগুলো খুব সহজ করে জেনে নিন।',
    excerptEn: 'Cut through bazaar rumors around Police Clearance, embassy VFS biometrics, and your official BMET Emigration Smart Card under RL-1840.',
    readTimeBn: '৪ মিনিট পড়া',
    readTimeEn: '4 min read',
    datePublished: '2026-11-26',
    corridorTag: 'BMET · RL-1840 Sub-Agent',
    coverImage: '/worker-thumb-cnc.webp',
    recommendedTradeId: 'cnc-operator',
    authorBn: 'কনস্যুলার ও বিএমইটি ডেস্ক · RL-1840 সাব-এজেন্ট',
    authorEn: 'Consular & BMET Desk · RL-1840 Sub-Agent',
    sections: [
      {
        headingBn: 'অজানা থাকলে ভয় বেশি লাগে',
        headingEn: 'Paperwork feels scary only when invisible',
        paragraphsBn: [
          'অনেকে ভাবেন ফাইল জমা দিলেই সব কাজ অন্ধকারে হয়। আসলে প্রতিটি কাজেই সরকারি সিল আর ডিজিটাল নম্বর থাকে। আপনি নিজের মোবাইল থেকেই সেগুলোর খবর রাখতে পারেন।'
        ],
        paragraphsEn: [
          'Nothing in licensed overseas deployment happens behind closed curtains. Every government milestone carries a verifiable digital record.'
        ]
      },
      {
        headingBn: 'পর পর ৪টি পরিষ্কার ধাপ',
        headingEn: 'The 4 clean milestones in order',
        paragraphsBn: [
          '১. ট্রেড টেস্ট ও সিলেকশন: ধানমন্ডিতে প্র্যাকটিক্যাল পাস করার পর বিদেশের কোম্পানি আপনার নাম অনুমোদন করে এবং ওয়ার্ক পারমিটের (যেমন রোমানিয়ার Aviz de Muncă বা পোল্যান্ডের Type A) জন্য আবেদন করে।',
          '২. গামকা মেডিকেল ও পুলিশ ক্লিয়ারেন্স: বিদেশের পারমিট প্রক্রিয়ায় থাকা অবস্থাতেই নির্ধারিত গামকা (GAMCA Wafid) মেডিকেল সেন্টারে রক্ত ও বুকের এক্স-রে পরীক্ষা এবং থানার পুলিশ ক্লিয়ারেন্স সার্টিফিকেট সম্পন্ন হয়।',
          '৩. অ্যাম্বাসি বা ভিসা স্ট্যাম্পিং: মূল ওয়ার্ক পারমিট এলে ঢাকার ভিএফএস (VFS Global) বা সংশ্লিষ্ট দূতাবাসে আপনার আসল পাসপোর্ট আর বায়োমেট্রিক আঙুলের ছাপ নেওয়া হয়।',
          '৪. বিএমইটি ফিঙ্গারপ্রিন্ট ও স্মার্ট কার্ড: ভিসা লেগে যাওয়ার পর সরকারি অনুমোদিত এজেন্সি RL-1840 এর মাধ্যমে বিএমইটি (BMET) অফিসে আপনার আঙুলের ছাপ, ওরিয়েন্টেশন ট্রেনিং এবং হাতে স্মার্ট কার্ড চলে আসে।'
        ],
        paragraphsEn: [
          '1. Employer Selection & Work Permit Filing: Passing contractors apply for your destination Work Notice (Romania IGI, Poland Voivodeship, Italy Nulla Osta, or GCC/Malaysia quota).',
          '2. Medical & Police Verification: Certified GAMCA Wafid medical screening and Police Clearance run concurrently.',
          '3. Embassy Biometrics & Visa Stamping: Once permits arrive, your original passport goes through official VFS/Embassy biometric verification.',
          '4. BMET Fingerprint & Smart Card: Under RL-1840, BMET completes PDO orientation and issues your official Smart Card.'
        ],
        calloutBn: 'গুরুত্বপূর্ণ কথা: পাসপোর্টের মেয়াদ সবসময় কমপক্ষে ১৮ মাস (দেড় বছর) থাকা ভালো। এতে অ্যাম্বাসিতে কোনো সময় নষ্ট হয় না।',
        calloutEn: 'Important: Keep at least 18 months validity remaining on your MRP or e-Passport so consular processing never stalls.'
      }
    ],
    checklistTitleBn: 'ফাইলের ৪টি মূল কাগজ গুছিয়ে রাখুন',
    checklistTitleEn: 'Keep These 4 Documents Clean & Ready',
    checklistBn: [
      'কমপক্ষে ১৮ মাস মেয়াদী মূল মেশিন রিডেবল বা ই-পাসপোর্ট',
      'NID এবং পাসপোর্টের নামের বানান ও জন্মতারিখ হুবহু এক থাকা',
      'হালনাগাদ থানা পুলিশ ক্লিয়ারেন্স (QR কোড যুক্ত)',
      'অনুমোদিত গামকা (GAMCA) বা মেডিকেল ফিট স্লিপ'
    ],
    checklistEn: [
      'Machine Readable or e-Passport with 18+ months validity',
      'Exact spelling & date-of-birth match between NID and Passport',
      'QR-verified Police Clearance Certificate',
      'Authorized GAMCA Wafid / Medical Fit Certificate'
    ]
  },
  {
    id: 'wa-4',
    slug: 'romania-vs-poland-work-life-comparison',
    category: 'abroad-life',
    categoryLabelBn: 'বিদেশের কাজের পরিবেশ',
    categoryLabelEn: 'European Corridors',
    titleBn: 'রোমানিয়া নাকি পোল্যান্ড — কারখানার কাজ, শীত আর থাকার ব্যবস্থা কেমন হয়?',
    titleEn: 'Romania vs. Poland — Shift Culture, Cold Weather & Daily Camp Life Explained',
    excerptBn: 'ইউরোপে পৌঁছানোর পর প্রথম দিন থেকেই কী ধরনের কাজের পরিবেশে পড়তে হয়? সময়নিষ্ঠা, সেফটি নিয়ম আর সুপারমার্কেটের সহজ হিসাব।',
    excerptEn: 'What daily shifts look like on European job sites: 7:00 AM safety briefings, cold weather layering, PPE rules, and essential shop-floor words.',
    readTimeBn: '৫ মিনিট পড়া',
    readTimeEn: '5 min read',
    datePublished: '2026-11-26',
    corridorTag: 'Romania · Poland (EU)',
    coverImage: '/hero-welder.webp',
    recommendedTradeId: 'mep-electrician',
    authorBn: 'ইউরোপ করিডোর ডিরেক্টরেট · কীস্টোন ওভারসিজ',
    authorEn: 'European Corridor Directorate · Keystone Overseas',
    sections: [
      {
        headingBn: 'ঘড়ির কাঁটা ধরে জীবন',
        headingEn: 'European shift discipline runs to the minute',
        paragraphsBn: [
          'রোমানিয়ার শিপইয়ার্ড বা বুখারেস্টের নির্মান সাইট কিংবা পোল্যান্ডের আধুনিক ওয়্যারহাউস—সব জায়গায় একটা মিল আছে। সেটা হলো সময়ের মূল্য। সকাল ৭টায় শিফট মানে ৬টা ৫৫ মিনিটে আপনার বুট, হেলমেট আর ভেস্ট গায়ে থাকতে হবে।',
          'প্রথম কয়েক দিন ভাষা না বোঝা নিয়ে একটু টেনশন হতে পারে। কিন্তু ফ্যাক্টরির ফ্লোরে বেশির ভাগ নির্দেশনা আসে ছবির চার্ট আর হাতের ইশারায়। পাশাপাশি আমাদের ধানমন্ডি সেন্টার থেকেই দরকারি ৫০টা শব্দ শিখিয়ে পাঠানো হয়।'
        ],
        paragraphsEn: [
          'Whether inside a Romanian shipyard or a Polish automated warehouse, a 7:00 AM shift means helmet, boots, and high-vis vest are already on at 6:55 AM.',
          'You do not need fluent Polish or Romanian on day one—supervisors use clear visual signage alongside core English shop-floor safety terms learned during Dhanmondi orientation.'
        ]
      },
      {
        headingBn: 'শীতের কাপড় আর থাকার ঘর',
        headingEn: 'Housing blocks & cold-season layers',
        paragraphsBn: [
          'নভেম্বর থেকে মার্চ পর্যন্ত ইউরোপে প্রচণ্ড ঠান্ডা পড়ে। কোম্পানির পক্ষ থেকে ক্যান্টিন, হিটার-যুক্ত ঘর এবং গরম জ্যাকেট দেওয়া হয়। তবে দেশ থেকেই ভালো মানের দুটি থার্মাল ইনার, উলের মোজা আর হাতমোজা নিয়ে গেলে প্রথম সপ্তাহ খুব আরামে কাটে।'
        ],
        paragraphsEn: [
          'Winters run cold from November through March. Employer dormitories provide central heating, kitchen areas, and winter PPE jackets, while packing two sets of thermal innerwear from Dhaka keeps week one comfortable.'
        ],
        calloutBn: 'কাজের ফ্লোরের ৫টি জরুরি শব্দ: Helmet (হেলমেট), Safety Harness (সেফটি বেল্ট), Blueprint (নকশা), Forklift Zone (ফর্কলিফট রাস্তা), Break Time (বিরতি)।',
        calloutEn: '5 Core Shop-Floor Words: Helmet, Safety Harness, Blueprint, Forklift Zone, Break Time.'
      }
    ],
    checklistTitleBn: 'ইউরোপ ফ্লোরে টিকে থাকার ৫টি ভালো অভ্যাস',
    checklistTitleEn: '5 Habits European Supervisors Respect Immediately',
    checklistBn: [
      'কখনোই সেফটি জুতো আর হেলমেট ছাড়া সাইটে পা না রাখা',
      'যন্ত্রপাতি ব্যবহার শেষে পরিষ্কার করে নির্দিষ্ট র‍্যাকে রাখা',
      'কাজ বুঝতে অসুবিধা হলে অনুমান না করে সুপারভাইজারকে ইশারায় জিজ্ঞেস করা',
      'সময়মতো হাজিরা দেওয়া এবং ছুটির আগে পরিষ্কার-পরিচ্ছন্ন থাকা'
    ],
    checklistEn: [
      'Never step onto a job zone without helmet and steel-toe boots',
      'Return shared hand tools cleaned to their rack after shift',
      'Confirm tolerance or blueprint markings instead of guessing',
      'Consistent 5-minute-early shift readiness'
    ]
  },
  {
    id: 'wa-5',
    slug: 'saudi-qiwa-malaysia-jtks-document-rights',
    category: 'paperwork',
    categoryLabelBn: 'সরকারি কাগজপত্র',
    categoryLabelEn: 'Contract Literacy',
    titleBn: 'সৌদি আরব বা মালয়েশিয়ায় যাওয়ার আগে কোন কাগজগুলো নিজের চোখে দেখে নেবেন',
    titleEn: 'Documents You Should Verify Yourself Before Departing for Saudi Arabia or Malaysia',
    excerptBn: 'সৌদি আরবের কিওয়া (Qiwa) ডিজিটাল চুক্তি, মালয়েশিয়ার কলিং ভিসা (FWCMS) আর নিজের পাসপোর্ট নিজের কাছে রাখার সরকারি নিয়মগুলো সহজ ভাষায় জানুন।',
    excerptEn: 'How to read your digital Qiwa employment contract (Saudi Arabia) or FWCMS Calling Visa and Act 150 passport protection rules (Malaysia).',
    readTimeBn: '৪ মিনিট পড়া',
    readTimeEn: '4 min read',
    datePublished: '2026-11-26',
    corridorTag: 'Qiwa · FWCMS · Sec 60K',
    coverImage: '/worker-thumb-welder.webp',
    recommendedTradeId: 'forklift-driver',
    authorBn: 'কমপ্লায়েন্স ও সুরক্ষা ডেস্ক · RL-1840 সাব-এজেন্ট',
    authorEn: 'Compliance & Welfare Desk · RL-1840 Sub-Agent',
    sections: [
      {
        headingBn: 'অন্ধকারে সই নয়, নিজের কাগজ বুঝে নেওয়া',
        headingEn: 'Read your contract clearly before signing',
        paragraphsBn: [
          'আগে মানুষ না বুঝেই যেকোনো কাগজে টিপসই বা স্বাক্ষর করে দিতেন। এখন সময় বদলেছে। সৌদি আরবে ভিশন ২০৩০ এর অধীনে বড় প্রকল্পগুলোতে যাওয়ার আগেই অনলাইনে কিওয়া (Qiwa) চুক্তি দেখা যায়। সেখানে আপনার কাজের ধরন, মূল সময় ও থাকার নিয়ম লেখা থাকে।',
          'অন্যদিকে মালয়েশিয়ার ক্ষেত্রে কলিং ভিসা বা ই-ভিসা (e-VDR) হাতে পাওয়ার পর কোম্পানির আসল নাম আর বিএমইটি অনুমোদন মিলিয়ে নেওয়া খুবই জরুরি।'
        ],
        paragraphsEn: [
          'Gone are the days of blind signatures. Under Saudi Arabia’s digital Qiwa framework, employment terms, trade title, and working hours are logged digitally.',
          'For Malaysia, verified Calling Visas (FWCMS / e-VDR) must match both your registered BMET agency approval and the direct employer entity.'
        ]
      },
      {
        headingBn: 'নিজের পাসপোর্ট নিজের হেফাজতে',
        headingEn: 'Your passport belongs in your own hands',
        paragraphsBn: [
          'মালয়েশিয়ার অ্যাক্ট ১৫০ এবং আন্তর্জাতিক RBA 7.0 শ্রম নীতিমালা অনুযায়ী কোনো কর্মীর পাসপোর্ট কেউ জোর করে আটকে রাখতে পারে না। কীস্টোন ওভারসিজ (RL-1840 অনুমোদিত সাব-এজেন্ট) কেবল সেই সব বিদেশি কোম্পানির কাজেই সমন্বয় করে, যারা কর্মীদের সম্মান আর বৈধ অধিকার মেনে চলে।'
        ],
        paragraphsEn: [
          'Under Malaysian Passports Act 150 and RBA 7.0 standards, workers retain possession of their personal identity documents. Keystone Overseas (authorized sub-agent under RL-1840) coordinates strictly with compliant employers.'
        ],
        calloutBn: 'যেকোনো সন্দেহে: অচেনা কারো কথায় বিশ্বাস না করে ফ্লাইটের আগে ধানমন্ডি অফিসের সরাসরি নম্বরে (+৮৮০ ১৯৪১ ৬৪৬২৭৮) কথা বলে কাগজ যাচাই করে নিন।',
        calloutEn: 'Verification Line: Always cross-check any travel or contract update directly with our Dhanmondi desk at +880 1941 646278.'
      }
    ],
    checklistTitleBn: 'বিমানবন্দরে যাওয়ার আগে নিজের কাছে রাখা কপি',
    checklistTitleEn: 'Personal Paperwork Copy to Carry',
    checklistBn: [
      'চাকরির মূল চুক্তিপত্রের (Contract / Qiwa) ১টি ফটোকপি ও মোবাইল ছবি',
      'বিএমইটি (BMET) স্মার্ট কার্ড ও ইমিগ্রেশন ক্লিয়ারেন্স স্লিপ',
      'নিয়োগকর্তা কোম্পানি ও ম্যানেজারের জরুরি যোগাযোগের নম্বর',
      'বাড়ির জরুরি হোয়াটসঅ্যাপ ও ফোন নম্বর লেখা একটি ছোট কাগজ'
    ],
    checklistEn: [
      '1 printed copy & phone scan of your employment contract',
      'BMET Emigration Smart Card with active QR clearance',
      'Direct employer site contact & accommodation address',
      'Emergency Dhaka desk and family phone numbers on paper'
    ]
  },
  {
    id: 'wa-6',
    slug: 'first-flight-packing-and-day-one-checklist',
    category: 'abroad-life',
    categoryLabelBn: 'বিদেশের কাজের পরিবেশ',
    categoryLabelEn: 'Departure Guide',
    titleBn: 'ফ্লাইটের আগের রাত — ব্যাগ গোছানো, এয়ারপোর্ট আর বিদেশের প্রথম সকাল',
    titleEn: 'The Night Before Your Flight — Packing, Airport Check-In & Settling In',
    excerptBn: 'প্রথমবার বিদেশ যাওয়ার আগের রাতে পরিবারের সবাইকে রেখে মন একটু ভারী হয়েই থাকে। ঠিক কী কী ব্যাগে নেবেন আর এয়ারপোর্টে কোথায় কী দেখাবেন, তার সহজ গল্প।',
    excerptEn: 'A calm, practical walkthrough for the night before flying from Dhaka—carry-on document pouch, baggage weight discipline, and first arrival steps.',
    readTimeBn: '৪ মিনিট পড়া',
    readTimeEn: '4 min read',
    datePublished: '2026-11-26',
    corridorTag: 'Airport · Day 1 Guide',
    coverImage: '/hero-bangladeshi-workers-europe.webp',
    recommendedTradeId: 'crane-operator',
    authorBn: 'কীস্টোন ওভারসিজ ডিপার্চার টিম · RL-1840',
    authorEn: 'Departure Orientation Desk · RL-1840',
    sections: [
      {
        headingBn: 'বড় ব্যাগের চেয়ে হালকা হাতের ব্যাগ বেশি জরুরি',
        headingEn: 'Your shoulder bag matters more than your suitcase',
        paragraphsBn: [
          'যাওয়ার আগের রাতে বড় লাগেজে কাপড়-চোপড় ভরতে গিয়ে অনেকেই আসল ভুলটা করেন। দরকারি সব কাগজ—পাসপোর্ট, বিমানের টিকিট, মেডিকেল ক্লিয়ারেন্স আর বিএমইটি কার্ড বড় স্যুটকেসে ভরে ফেলেন। এয়ারপোর্টে নেমে স্যুটকেস হাতে পেতে অনেক সময় লাগে, অথচ ইমিগ্রেশনে ঢোকার আগেই সব কাগজ হাতে চাই।',
          'তাই একটি ছোট কাঁধের ব্যাগ বা ক্রস-ব্যাগ আলাদা রাখুন। আপনার পাসপোর্ট, কলম, মোবাইল চার্জার আর এক সেট হালকা কাপড় যেন সবসময় আপনার শরীরের সঙ্গে থাকে।'
        ],
        paragraphsEn: [
          'The biggest rookie mistake is packing medical slips or contract copies inside checked suitcases. Keep a light cross-body shoulder bag on you from home right through destination arrivals.',
          'Your shoulder bag holds your Passport, BMET Smart Card, pen, phone charger, and boarding documents within immediate reach.'
        ]
      },
      {
        headingBn: 'হযরত শাহজালাল বিমানবন্দর থেকে পৌঁছানো পর্যন্ত',
        headingEn: 'From Dhaka terminal to airport pickup abroad',
        paragraphsBn: [
          'বিমানবন্দরের প্রবাসী কল্যাণ ডেস্কে গিয়ে আপনার বিএমইটি স্মার্ট কার্ড স্ক্যান করতে হবে। সেখানে ভয়ের কিছু নেই, লাইনে দাঁড়ালেই কর্মীরা সাহায্য করেন। আর ফ্লাইটে ওঠার আগেই পরিবারের কাউকে আপনার বিমানের নম্বর আর পৌঁছানোর সময় জানিয়ে রাখুন।',
          'বিদেশের এয়ারপোর্টে নামার পর নির্ধারিত গেটের বাইরে আমাদের পার্টনার কোম্পানির রিসিভিং টিম প্ল্যাকার্ড নিয়ে অপেক্ষা করে। নামামাত্র ব্যাগ নিয়ে তাড়াহুড়ো না করে একসঙ্গে দলের বাকি ভাইদের নিয়ে বেরোবেন।'
        ],
        paragraphsEn: [
          'Scan your BMET Smart Card calmly at the Dhaka expatriate welfare desk prior to immigration.',
          'Upon landing abroad, stay grouped with your batch mates at baggage claim and walk out together toward the employer reception team waiting outside arrivals.'
        ],
        calloutBn: 'ব্যাগে যা ভুলেও নেবেন না: পাওয়ার ব্যাংক কখনোই বড় লাগেজে দেবেন না, সবসময় হাতের ব্যাগে রাখুন। কোনো ধারালো কেঁচি বা কাটার হাতের ব্যাগে নেবেন না।',
        calloutEn: 'Airport Rule: Always keep power banks inside cabin/hand luggage, and never pack sharp knives or blades inside carry-on bags.'
      }
    ],
    checklistTitleBn: 'ফ্লাইটের আগের রাতের চূড়ান্ত চেকলিস্ট',
    checklistTitleEn: 'Final Night Before Departure Checklist',
    checklistBn: [
      'হাতের ছোট ব্যাগে পাসপোর্ট, ভিসা কপি, BMET কার্ড ও কলম রাখা',
      'নিয়মিত কোনো ওষুধ খেলে ডাক্তারের প্রেসক্রিপশন সাথে নেওয়া',
      'মোবাইলে অফলাইন ট্রান্সলেট ও জরুরি সব কাগজের ছবি সেভ করা',
      'হযরত শাহজালাল বিমানবন্দরে ফ্লাইটের অন্তত ৪ ঘণ্টা আগে পৌঁছানো'
    ],
    checklistEn: [
      'Passport, visa copy, BMET Smart Card, and pen inside hand bag',
      'Doctor prescription attached to any regular medication',
      'Offline document photos & translation app saved on phone',
      'Arrive at Dhaka International Terminal 4 hours before flight time'
    ]
  }
];

export function getWorkerArticleBySlug(slug: string): WorkerArticle | undefined {
  return WORKER_ARTICLES.find((a) => a.slug === slug);
}
