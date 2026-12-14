const furnishedTitleEmphasis = "day one.";
const rows = {
  whatsAppGreeting: [
    "Hi MetProperty! 👋",
    "MetProperty，你好！👋",
    "Hai MetProperty! 👋",
  ],
  whatsAppBrochure: [
    "I'm interested in LoftPark Cyberjaya. Could you share the latest e-brochure, pricing and floor plans with me?",
    "我对 LoftPark Cyberjaya 感兴趣。可以发我最新的电子楼书、售价和户型图吗？",
    "Saya berminat dengan LoftPark Cyberjaya. Boleh kongsikan e-brosur, harga terkini dan pelan lantai dengan saya?",
  ],
  whatsAppDetails: [
    "I'm interested in LoftPark Cyberjaya. Could you share me more details?",
    "我对 LoftPark Cyberjaya 感兴趣。可以发我更多项目资料吗？",
    "Saya berminat dengan LoftPark Cyberjaya. Boleh kongsikan lebih banyak maklumat tentang projek ini?",
  ],
  projectLabel: ["THE PROJECT", "项目介绍", "TENTANG PROJEK"],
  bookWhatsApp: [
    "Book a Visit on WhatsApp",
    "通过 WhatsApp 预约看房",
    "Tempah Lawatan melalui WhatsApp",
  ],
  bookingFields: [
    "Enter your name and choose your visit date, time and preferred layout.",
    "请填写姓名，并选择看房日期、时间和意向户型。",
    "Masukkan nama anda dan pilih tarikh, masa dan susun atur unit pilihan anda.",
  ],
  bookingName: ["Name", "姓名", "Nama"],
  whatsAppEnquiry: ["WhatsApp enquiry", "WhatsApp 咨询", "Pertanyaan WhatsApp"],
  bookingLayout: ["Preferred layout", "意向户型", "Susun atur pilihan"],
  selectTime: ["Select a time", "请选择时间", "Pilih masa"],
  selectLayout: ["Select a layout", "请选择户型", "Pilih susun atur"],

  artistCredit: [
    "Artist’s impression",
    "Artist’s impression",
    "Gambaran artis",
  ],
  aerialCredit: ["Location overview", "Location overview", "Gambaran lokasi"],
  startingPrice: ["From RM372k*", "RM372k* 起", "Dari RM372k*"],
  earlyLabel: ["EARLY BIRD", "EARLY BIRD", "PAKEJ EARLY BIRD"],
  areaUnit: ["sq.ft.", "sq.ft.", "kaki persegi"],
  shuttleLabel: ["Shuttle*", "Shuttle*", "Bas Pengantara*"],
  erlLabel: ["ERL*", "ERL*", "Sambungan ERL*"],
  unitIntro: [
    "",
    "",
    "Bandingkan keluasan, susun atur dan ciri setiap pilihan unit.",
  ],
  finalVisit: [
    "",
    "",
    "Tempah lawatan ke showroom dan tebus baucar RM20 apabila anda hadir. Tak perlu membeli unit.",
  ],

  mobileVoucherAction: [
    "Get Voucher Now",
    "立即领取礼券",
    "Dapatkan Baucar Sekarang",
  ],
  navEarlyBird: ["Early Bird Package", "早鸟配套", "Pakej Early Bird"],
  heroClaim: ["Claim Reward", "领取礼券", "Tebus Ganjaran"],
  heroBrochure: ["Get E-Brochure", "索取电子楼书", "Dapatkan E-Brosur"],
  languageMenu: ["Choose language", "选择语言", "Pilih bahasa"],
  mobileBook: ["Book a visit", "预约看房", "Tempah lawatan"],
  mobileVisitReward: [
    "Visit the showroom. Get an RM20 voucher.",
    "到访示范单位，即可领取 RM20 礼券。",
    "Hadir ke showroom untuk tebus baucar RM20.",
  ],
  mobileRewards: [
    "Three steps, up to RM1,000",
    "三步累计，最高 RM1,000",
    "Tiga Langkah, Ganjaran Sehingga RM1,000",
  ],
  mobileTotal: [
    "Cumulative voucher value",
    "累计礼券金额",
    "Nilai baucar terkumpul",
  ],
  mobileRewardTerms: [
    "No purchase required for the RM20 visit voucher. Limited to 100 campaign slots. T&C apply.",
    "RM20 到访礼券无需购房。活动限 100 个名额，须符合条款。",
    "Tak perlu membeli unit untuk tebus baucar RM20. Terhad kepada 100 slot kempen. Tertakluk pada terma dan syarat.",
  ],
  mobileBookingIntro: [
    "Choose a date and time for your showroom visit.",
    "选择参观示范单位的日期和时间。",
    "Pilih tarikh dan masa lawatan showroom anda.",
  ],
  navReward: ["Rewards", "奖励机制", "Ganjaran"],
  navExplore: ["Project", "项目亮点", "Projek"],
  navUnits: ["Floor Plans", "房型选择", "Pelan Lantai"],
  navLocation: ["Location", "地理位置", "Lokasi"],
  cta: [
    "Book My Showroom Visit",
    "立即预约参观示范单位",
    "Tempah Lawatan Showroom",
  ],
  ctaBrochure: [
    "WhatsApp for Brochure",
    "WhatsApp 索取 Brochure",
    "Dapatkan E-Brosur melalui WhatsApp",
  ],
  hero: [
    "Book a showroom visit to unlock up to",
    "预约示范单位，解锁高达",
    "Tempah lawatan showroom untuk buka ganjaran sehingga",
  ],
  voucher: [
    "In Village Grocer vouchers",
    "Village Grocer 购物礼券",
    "Dalam bentuk baucar Village Grocer.",
  ],
  voucherUnlock: [
    "Village Grocer vouchers · Early bird package · Exclusive access when you book through MetProperty",
    "Village Grocer 礼券 · 早鸟配套 · 通过 MetProperty 预约享专属权益",
    "Baucar Village Grocer · Pakej early bird · Akses eksklusif apabila anda menempah melalui MetProperty",
  ],
  hook: [
    "Book your showroom visit and unlock exclusive buyer rewards.",
    "预约示范单位，解锁专属买家奖励。",
    "Tempah lawatan showroom melalui MetProperty untuk menyertai kempen ini.",
  ],
  noBuy: [
    "Attend and claim RM20. No purchase required.",
    "到场即可领取 RM20，无需购买。",
    "Hadir dan tebus RM20. Tanpa perlu membeli.",
  ],
  heroBadge1: [
    "Up to RM1,000 in Rewards",
    "高达 RM1,000 奖励",
    "Ganjaran sehingga RM1,000",
  ],
  heroBadge2: ["Early Bird Package", "早鸟配套", "Pakej Early Bird"],
  heroBadge3: [
    "Only When You Book With Us",
    "只限通过我们预约",
    "Hanya Jika Anda Tempah Dengan Kami",
  ],
  heroSub: [
    "Limited to 100 eligible reward slots · 1-hour guided visit · Exclusive rewards and early bird package when you book with MetProperty",
    "仅限100个符合资格的奖励名额 · 1小时示范单位导览 · 通过 MetProperty 预约可享专属奖励及早鸟配套",
    "Terhad kepada 100 slot ganjaran yang layak · Lawatan berpandu 1 jam · Ganjaran eksklusif dan pakej awal apabila anda menempah melalui MetProperty",
  ],
  heroCardKicker: [
    "MetProperty Buyer Route",
    "MetProperty 专属购房路径",
    "Laluan Pembeli MetProperty",
  ],
  heroCardTitle: [
    "Rewards + Early Bird",
    "奖励 + 早鸟配套",
    "Ganjaran + Early Bird",
  ],
  heroCardDesc: [
    "Visit, explore the project and ask about launch offers — only when you book with us.",
    "预约参观、了解项目，并咨询开盘优惠——仅限通过我们预约。",
    "Lawat, terokai projek dan tanya tentang tawaran pelancaran — hanya apabila anda menempah dengan kami.",
  ],
  concept: [
    "Concept illustration · Replace with official Loftpark visuals",
    "设计示意图 · 需替换为 Loftpark 官方素材",
    "Ilustrasi konsep · Gantikan dengan visual rasmi Loftpark",
  ],
  from: ["Starting price", "起售价", "Harga permulaan"],
  freehold: ["Freehold", "永久地契", "Pegangan bebas"],
  commercial: ["Commercial title", "商业地契", "Hak milik komersial"],
  rewardTitle: [
    "Three steps. More rewards.",
    "三个阶段，奖励层层叠加",
    "Tiga langkah. Lebih ganjaran.",
  ],
  rewardDesc: [
    "Explore each milestone to see how your potential rewards add up.",
    "点击不同阶段，查看奖励如何累计。",
    "Terokai setiap peringkat untuk melihat jumlah ganjaran terkumpul anda.",
  ],
  potential: [
    "Potential accumulated rewards",
    "潜在累计奖励",
    "Jumlah ganjaran sehingga",
  ],
  limitedLabel: ["EXCLUSIVE CAMPAIGN", "专属活动", "KEMPEN TERHAD"],
  limited: [
    "Only 100 campaign slots.",
    "仅限100个活动名额。",
    "Hanya 100 Slot Kempen",
  ],
  limitedDesc: [
    "Book through MetProperty to access this reward route. Live remaining count pending final campaign rules.",
    "通过 MetProperty 预约方可参与奖励路径。实时余量显示仍待最终活动规则确认。",
    "Tempah melalui MetProperty untuk mengakses laluan ganjaran ini. Paparan baki langsung menunggu peraturan kempen muktamad.",
  ],
  furnTitle: [
    "Ready to rent from",
    "从第一天起，即可轻松出租。*",
    "Lengkap Berperabot, Sedia Diduduki*",
  ],
  furnDesc: [
    "Explore the furnishing package for eligible SOHO units.",
    "探索适用 SOHO 单位的家具及电器配套。",
    "Lihat perabot dan peralatan yang disertakan untuk unit SOHO terpilih.",
  ],
  furnNote: [
    "*SOHO package only, subject to developer confirmation.",
    "*仅适用 SOHO 配套，以发展商确认为准。",
    "*Pakej perabot hanya untuk unit SOHO terpilih dan tertakluk pada pengesahan pihak pemaju.",
  ],
  unitTitle: [
    "Find a space that fits your plans.",
    "找到适合你的理想空间。",
    "Pilih Susun Atur yang Sesuai untuk Anda",
  ],
  planPlaceholder: [
    "Official floor plan to be supplied",
    "待提供官方平面图",
    "Pelan lantai rasmi belum dibekalkan",
  ],
  unitCta: [
    "Interested in this layout",
    "我对这个房型感兴趣",
    "Saya Berminat dengan Unit Ini",
  ],
  lifestyle: ["LIFESTYLE", "生活体验", "GAYA HIDUP"],
  lifeTitle: [
    "More than a place to live.",
    "不止是一个居住空间。",
    "Lebih daripada tempat tinggal.",
  ],
  lifeDesc: [
    "Discover spaces for everyday relaxation and recreation.",
    "探索日常休闲与生活设施。",
    "Terokai ruang santai dan rekreasi harian.",
  ],
  locTitle: [
    "In the heart of Cyberjaya",
    "位于 Cyberjaya 核心地段",
    "Di tengah-tengah Cyberjaya",
  ],
  locConnectivity: ["Connectivity", "交通连接", "Akses Pengangkutan"],
  locEducation: ["Education", "教育", "Pendidikan"],
  locRecreation: ["Recreation", "休闲", "Rekreasi"],
  locShopping: ["Shopping Mall", "购物商场", "Pusat Beli-belah"],
  locMedical: ["Medical", "医疗", "Perubatan"],
  shuttle: [
    "Feeder to universities and MRT",
    "接驳大学及 MRT",
    "Perkhidmatan ke universiti dan stesen MRT.",
  ],
  erl: [
    "Airport rail connectivity",
    "机场铁路连接",
    "Akses kereta api ke lapangan terbang.",
  ],
  locNote: [
    "*Distances are approximate; shuttle and ERL details pending verification.",
    "*距离为约数；接驳服务及 ERL 详情待核实。",
    "*Jarak yang dinyatakan ialah anggaran. Maklumat tentang bas pengantara dan sambungan ERL tertakluk pada pengesahan.",
  ],
  earlyTitle: [
    "Secure your early bird package through MetProperty.",
    "通过 MetProperty 抢先锁定早鸟配套。",
    "Dapatkan pakej early bird anda melalui MetProperty.",
  ],
  earlyDesc: [
    "Book through MetProperty to discover available units, current launch packages and early bird opportunities. Offers remain subject to developer confirmation.",
    "通过 MetProperty 预约，到示范单位了解可售单位、当前开盘配套及早鸟机会。所有优惠仍以发展商确认为准。",
    "Tempah melalui MetProperty untuk mengetahui unit tersedia, pakej pelancaran semasa dan peluang early bird. Semua tawaran tertakluk kepada pengesahan pemaju.",
  ],
  bookTitle: [
    "Your next property journey starts here.",
    "你的购房之旅，从这里开始。",
    "Tempah Lawatan ke Showroom",
  ],
  bookDesc: [
    "Choose your preferred date and time. Book with MetProperty to unlock RM20 attendance rewards, explore the project and ask about the early bird package.",
    "选择你偏好的日期与时间。通过 MetProperty 预约，即可解锁 RM20 到场奖励、了解项目，并咨询早鸟配套。",
    "Pilih tarikh dan masa pilihan anda. Tempah dengan MetProperty untuk membuka ganjaran kehadiran RM20, meneroka projek dan bertanya tentang pakej early bird.",
  ],
  duration: [
    "Appointment duration: 1 hour",
    "预约时长：1小时",
    "Tempoh lawatan: 1 jam",
  ],
  directions: ["Get directions ↗", "查看路线 ↗", "Dapatkan Arah ↗"],
  faqLabel: ["FAQ", "FAQ", "FAQ"],
  faqTitle: [
    "Questions Everyone Asks",
    "大家常问的问题",
    "Soalan yang Sering Ditanya",
  ],
  terms: [
    "*Price, specifications, eligibility and rewards are subject to final developer and campaign terms. One registration per eligible participant.",
    "*价格、规格、资格及奖励以发展商及最终活动条款为准。每位符合资格的参与者限登记一次。",
    "*Harga, spesifikasi, kelayakan dan ganjaran tertakluk pada terma dan syarat muktamad pihak pemaju serta kempen. Setiap peserta yang layak boleh mendaftar sekali sahaja.",
  ],
  visit: ["Attend showroom viewing", "到场参观示范单位", "Hadir ke Showroom"],
  booking: [
    "Sign property booking form",
    "签署房产预订表格",
    "Tandatangani Borang Tempahan",
  ],
  spa: [
    "Sign sale & purchase agreement",
    "签署买卖合约（SPA）",
    "Tandatangani Perjanjian Jual Beli (SPA)",
  ],
  extra: ["Additional voucher reward", "额外叠加礼券", "Baucar tambahan"],
  size: ["Built-up", "建筑面积", "Keluasan"],
  parking: ["Car parks", "停车位", "Petak kereta"],
  layout: ["Layout", "格局", "Susun atur"],
  feature: ["Features", "特色", "Ciri-ciri Unit"],
  choose: ["Choose your visit", "选择参观时间", "Pilih Tarikh dan Masa"],
  date: ["Preferred date", "预约日期", "Tarikh lawatan"],
  time: ["Preferred time", "预约时间", "Masa lawatan"],
  next: ["Continue", "继续", "Teruskan"],
  details: ["Your details", "填写资料", "Maklumat anda"],
  name: ["Full name", "姓名", "Nama penuh"],
  phone: ["Mobile number", "手机号码", "Nombor telefon"],
  email: ["Email address", "电子邮箱", "Alamat e-mel"],
  interest: [
    "Interested unit (optional)",
    "感兴趣的房型（选填）",
    "Unit diminati (pilihan)",
  ],
  undecided: ["Not decided", "尚未决定", "Belum pasti"],
  back: ["Back", "返回", "Kembali"],
  review: ["Review your appointment", "确认预约资料", "Semak lawatan anda"],
  consent: [
    "I understand this is a demo and no real appointment will be made.",
    "我明白这是演示，不会产生真实预约。",
    "Saya faham ini demonstrasi dan tiada tempahan sebenar.",
  ],
  confirm: ["Confirm demo appointment", "确认模拟预约", "Sahkan tempahan demo"],
  success: [
    "Demo appointment complete!",
    "模拟预约完成！",
    "Tempahan demo selesai!",
  ],
  successDesc: [
    "This is a prototype confirmation. No booking or message was sent.",
    "这是原型确认页面，未提交真实预约或发送消息。",
    "Ini pengesahan prototaip. Tiada tempahan atau mesej dihantar.",
  ],
  reset: ["Start again", "重新体验", "Mula semula"],
  sample: [
    "Sample appointment times only — not live availability.",
    "仅为示例时段，并非实时可预约时间。",
    "Masa yang dipaparkan ialah contoh dan tertakluk pada pengesahan.",
  ],
  demoDetails: [
    "Use sample details only.",
    "请仅填写示例资料。",
    "Gunakan maklumat contoh sahaja.",
  ],
  closePopup: ["Close", "关闭", "Tutup"],
  collect: [
    "Collect eligible vouchers at the showroom counter after verification.",
    "核实资格后于示范单位柜台领取礼券。",
    "Tebus baucar yang layak di kaunter showroom selepas pengesahan.",
  ],
};
Object.assign(rows, {
  exclusive: [
    "EXCLUSIVELY THROUGH METPROPERTY",
    "METPROPERTY 专属礼遇",
    "EKSKLUSIF MELALUI METPROPERTY",
  ],
  hero: [
    "Book a showroom visit.",
    "预约参观示范单位。",
    "Tempah Lawatan Showroom.",
  ],
  upto: ["UP TO", "高达", "SEHINGGA"],
  voucherTotal: [
    "CUMULATIVE VILLAGE GROCER VOUCHERS",
    "Village Grocer 累计购物礼券",
    "BAUCAR VILLAGE GROCER TERKUMPUL",
  ],
  displayOnly: ["Reward illustration", "奖励示意", "Ilustrasi ganjaran"],
  noBuy: [
    "Attend & claim RM20. No purchase required.",
    "到场即领 RM20，无需购买。",
    "Hadir ke showroom untuk tebus baucar RM20. Tak perlu membeli unit.",
  ],
  earlyShort: [
    "Enquire about Early Bird Packages",
    "了解早鸟购房配套",
    "Ketahui pakej early bird",
  ],
  heroSub: [
    "Limited to 100 campaign slots · T&C apply",
    "仅限100个活动名额 · 须符合条款",
    "Terhad kepada 100 slot kempen. Tertakluk pada terma dan syarat.",
  ],
  projectTitle: [
    "Discover Loftpark Residence with",
    "认识 Loftpark Residence，",
    "Kenali Loftpark Residence dengan",
  ],
  projectDownpayment: [
    "0% Downpayment",
    "享 0% 首付",
    "Bayaran Pendahuluan 0%",
  ],
  projectDesc: [
    "Flexible living, thoughtfully landscaped spaces and everyday convenience in the heart of Cyberjaya.",
    "坐落于 Cyberjaya 核心地段，融合灵活居住空间、精心规划的园林与便利日常。",
    "Ruang kediaman yang fleksibel, landskap yang dirancang rapi dan kemudahan harian di tengah-tengah Cyberjaya.",
  ],
  projectFreehold: ["Freehold", "永久地契", "Pegangan Bebas"],
  projectTitleType: ["Commercial Title", "商业地契", "Hak Milik Komersial"],
  projectPropertyTypes: [
    "SOHO & Serviced Residence",
    "SOHO 与服务式公寓",
    "SOHO dan Residensi Servis",
  ],
  projectDeveloper: [
    "Developed by Lofthill Development Sdn. Bhd.",
    "由 Lofthill Development Sdn. Bhd. 开发",
    "Dibangunkan oleh Lofthill Development Sdn. Bhd.",
  ],
  interiorNote: [
    "Interior illustration only",
    "室内设计示意图",
    "Ilustrasi dalaman sahaja",
  ],
  zoom: ["Enlarge image", "放大图片", "Besarkan imej"],
  finalTitle: [
    "See it. Experience it. Get rewarded.",
    "亲身体验，领取专属奖励。",
    "Lihat Sendiri Loftpark Residence",
  ],
  earlyTitle: [
    "Discover the early bird opportunity.",
    "探索早鸟购房机会。",
    "Terokai peluang early bird.",
  ],
  earlyDesc: [
    "Ask about available units and launch packages. Offers subject to developer confirmation.",
    "了解可售房型与开盘配套，优惠以发展商确认为准。",
    "Semak pilihan unit dan pakej yang ditawarkan sempena pelancaran Loftpark Residence. Tawaran tertakluk pada ketersediaan dan pengesahan pihak pemaju.",
  ],
  limitedDesc: [
    "Exclusive rewards through MetProperty. One eligible registration per participant.",
    "仅限通过 MetProperty 预约参与，每位符合资格的参与者限登记一次。",
    "Tempah lawatan melalui MetProperty untuk menyertai kempen ganjaran ini. Setiap peserta yang layak boleh mendaftar sekali sahaja. Tertakluk pada terma dan syarat kempen.",
  ],
  bookDesc: [
    "Choose your preferred date and time. Attend & claim your eligible RM20 voucher.",
    "选择日期及时间，到场领取符合资格的 RM20 礼券。",
    "Pilih tarikh dan masa lawatan anda. Hadir ke showroom untuk tebus baucar RM20, tertakluk pada kelayakan kempen.",
  ],
});
Object.assign(rows, {
  heroSecond: [
    "Unlock exclusive rewards.",
    "解锁专属购房奖励。",
    "Tebus Ganjaran Eksklusif.",
  ],
  claim: [
    "Book My Visit to Claim RM20",
    "预约参观，领取 RM20",
    "Tempah Lawatan & Tebus Baucar RM20",
  ],
  rewardTitle: [
    "Every step. More rewards.",
    "每进一步，奖励更多。",
    "Ganjaran Bertambah pada Setiap Langkah",
  ],
  rewardDesc: [
    "Your first RM20 is just a visit away.",
    "只需到场参观，RM20 等你领取。",
    "Mulakan dengan lawatan ke showroom Loftpark Residence untuk tebus baucar RM20.",
  ],
  lifeTitle: [
    "A life above the ordinary.",
    "不凡的生活体验。",
    "Ruang untuk Berehat dan Beriadah",
  ],
  lifeDesc: [
    "Spaces to unwind, reconnect and enjoy every day.",
    "放松身心，享受每一天。",
    "Luangkan masa di taman podium, nikmati kemudahan rekreasi di aras bumbung atau kunjungi destinasi berdekatan.",
  ],
  doorLabel: ["DOORSTEP CONVENIENCE", "家门口的便利", "KEMUDAHAN BERDEKATAN"],
  doorTitle: [
    "Everyday essentials. Just steps away.",
    "日常所需，近在咫尺。",
    "Keperluan harian, hanya beberapa langkah.",
  ],
  earlyShort: [
    "From RM372k* · Enquire about Early Bird Packages",
    "RM372k* 起 · 了解早鸟配套",
    "Dari RM372k* · Lihat Pakej Early Bird",
  ],
  earlyTitle: [
    "Discover early bird opportunities.",
    "探索早鸟购房机会。",
    "Terokai Tawaran Pelancaran",
  ],
  displayOnly: [
    "Reward illustration · cumulative total",
    "奖励示意 · 累计总额",
    "Ilustrasi baucar dan jumlah ganjaran terkumpul.",
  ],
  voucherTotal: [
    "CUMULATIVE GROCERY VOUCHERS",
    "累计购物礼券",
    "BAUCAR VILLAGE GROCER",
  ],
});
const voucherPics = [
  "bonnie-assets/images/voucher-rm20.webp",
  "bonnie-assets/images/voucher-rm100.webp",
  "bonnie-assets/images/voucher-rm880.webp",
];
const faqItems = [
  [
    [
      "Where is Loftpark Residence located?",
      "Loftpark Residence 位于哪里？",
      "Di manakah lokasi Loftpark Residence?",
    ],
    [
      "Loftpark Residence is located in Lingkaran Cyber Point Barat, Cyber 12, 63000 Cyberjaya, Selangor, between Multimedia University (MMU) and DPULZE Shopping Centre. Register your interest to learn more about its location, nearby amenities and connectivity.",
      "Loftpark Residence 位于雪兰莪州 Cyberjaya 的 Lingkaran Cyber Point Barat, Cyber 12, 63000，坐落在多媒体大学（MMU）与 DPULZE 购物中心之间。登记意向，即可了解项目位置、周边设施和交通连接。",
      "Loftpark Residence terletak di Lingkaran Cyber Point Barat, Cyber 12, 63000 Cyberjaya, Selangor, di antara Multimedia University (MMU) dan DPULZE Shopping Centre. Daftar minat untuk mengetahui lebih lanjut tentang lokasi, kemudahan berdekatan dan akses ke kawasan sekitar.",
    ],
  ],
  [
    [
      "What is the starting price of Loftpark Residence?",
      "Loftpark Residence 的起售价是多少？",
      "Berapakah harga permulaan Loftpark Residence?",
    ],
    [
      "Units are available from RM372k*. Register your interest to explore the latest pricing, available units and early-bird packages.",
      "单位售价从 RM372k* 起。登记意向，即可了解最新售价、可售单位和早鸟配套。",
      "Harga unit bermula daripada RM372k*. Daftar minat untuk mengetahui harga terkini, unit yang masih tersedia dan pakej Early Bird.",
    ],
  ],
  [
    [
      "Is Loftpark Residence suitable for own stay or investment?",
      "Loftpark Residence 适合自住还是投资？",
      "Adakah Loftpark Residence sesuai untuk didiami sendiri atau dijadikan pelaburan?",
    ],
    [
      "Loftpark Residence may appeal to both homebuyers and property investors. Visit the showroom to explore the project details, facilities and potential benefits.",
      "Loftpark Residence 可供自住买家和房产投资者考虑。欢迎参观展示厅，了解项目详情、设施，以及项目可为您带来的潜在优势。",
      "Loftpark Residence boleh dipertimbangkan oleh pembeli yang ingin mendiami unit sendiri dan juga pelabur hartanah. Kunjungi showroom untuk melihat butiran projek, kemudahan dan kelebihan yang mungkin sesuai dengan keperluan anda.",
    ],
  ],
  [
    ["Who is the developer?", "发展商是谁？", "Siapakah pemajunya?"],
    [
      "Lofthill Development Sdn Bhd, under the Tre Towers brand (Australia-based). Freehold, commercial title, 1,275 units on 4.5 acres.",
      "发展商为 Lofthill Development Sdn Bhd，隶属总部位于澳大利亚的 Tre Towers 品牌。项目为永久地契、商业地契，占地 4.5 英亩，共有 1,275 个单位。",
      "Pemajunya ialah Lofthill Development Sdn Bhd di bawah jenama Tre Towers yang berpangkalan di Australia. Projek pegangan bebas dengan hak milik komersial ini merangkumi 1,275 unit di atas tanah seluas 4.5 ekar.",
    ],
  ],
  [
    [
      "Do I need to purchase a unit to enjoy the RM20 voucher?",
      "领取 RM20 礼券需要购买单位吗？",
      "Adakah saya perlu membeli unit untuk mendapatkan baucar RM20?",
    ],
    [
      "No. Simply visit the showroom and complete the redemption requirements to receive your RM20 voucher. No purchase is required.",
      "不需要。到访展示厅并完成兑换要求，即可领取 RM20 礼券，无须购买单位。",
      "Tak perlu. Hadir ke showroom dan penuhi syarat penebusan untuk menerima baucar RM20. Pembelian unit tidak diperlukan.",
    ],
  ],
  [
    [
      "How can I claim the showroom visit voucher?",
      "如何领取到访展示厅礼券？",
      "Bagaimanakah cara menebus baucar lawatan showroom?",
    ],
    [
      "Simply follow these steps:",
      "请按以下步骤领取：",
      "Ikuti langkah berikut:",
    ],
    [
      [
        "Register your interest through our website.",
        "通过我们的网站登记意向。",
        "Daftar minat melalui laman web kami.",
      ],
      [
        "Receive confirmation of your showroom visit.",
        "收到展示厅参观确认。",
        "Terima pengesahan lawatan showroom anda.",
      ],
      [
        "Visit the Loftpark Residence showroom.",
        "到访 Loftpark Residence 展示厅。",
        "Hadir ke showroom Loftpark Residence.",
      ],
      [
        "Complete the verification process to redeem your voucher.",
        "完成资格验证并兑换礼券。",
        "Lengkapkan pengesahan kelayakan untuk menebus baucar anda.",
      ],
    ],
  ],
];
let L = 0,
  stage = 0,
  unit = 0,
  life = 0;
const data = { name: "", date: "", time: "", unit: "" };
const t = (k) => rows[k][L];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const furnData = [
  [
    ["Living", "客厅", "Ruang tamu"],
    [
      "TV · Sofa · Coffee table · 2-seater dining table",
      "电视 · 沙发 · 茶几 · 双人餐桌",
      "TV · Sofa · Meja kopi · Meja makan dua tempat duduk",
    ],
  ],
  [
    ["Bedroom", "卧室", "Bilik tidur"],
    [
      "Queen bed & mattress · Wardrobe · Curtains",
      "双人床及床垫 · 衣柜 · 窗帘",
      "Katil dan tilam saiz queen · Almari pakaian · Langsir",
    ],
  ],
  [
    ["Kitchen", "厨房", "Dapur"],
    [
      "Kitchen cabinet · Hood & hob · Mini fridge",
      "橱柜 · 抽油烟机及炉具 · 小冰箱",
      "Kabinet dapur · Hud dan dapur memasak · Peti sejuk mini",
    ],
  ],
  [
    ["Study", "书房", "Ruang belajar"],
    ["Study table & chair", "书桌及椅子", "Meja dan kerusi belajar"],
  ],
  [
    ["Appliances", "电器", "Peralatan Elektrik"],
    [
      "2 air-conditioners · Washer-dryer · Water heaters",
      "2台冷气 · 洗烘一体机 · 热水器",
      "Dua unit penyaman udara · Mesin basuh dan pengering · Pemanas air",
    ],
  ],
];
const unitData = [
  [
    "SOHO Type A",
    "450",
    "1–2",
    ["1 bed · 2 baths", "1房2卫", "1 bilik tidur · 2 bilik air"],
    [
      "Dual key · 22 sq.ft. accessory parcel · Fully furnished*",
      "双钥匙 · 附属面积22平方尺 · 全家具*",
      "Susun atur Dual-Key · Petak aksesori seluas 22 kaki persegi · Pakej perabot*",
    ],
  ],
  [
    "Serviced Apartment Type B",
    "657",
    "2",
    ["2 bed · 2 bath", "2房2卫", "2 bilik · 2 bilik air"],
    ["Dual key · Balcony", "双钥匙 · 阳台", "Susun atur Dual-Key · Balkoni"],
  ],
  [
    "Serviced Apartment Type C",
    "550",
    "—",
    ["1 bed · 2 baths", "1房2卫", "1 bilik tidur · 2 bilik air"],
    [
      "Dual key · 22 sq.ft. accessory parcel",
      "双钥匙 · 附属面积22平方尺",
      "Susun atur Dual-Key · Petak aksesori 22 kaki persegi",
    ],
  ],
  [
    "Serviced Apartment Type A",
    "851",
    "2",
    ["3 bed · 2 bath", "3房2卫", "3 bilik · 2 bilik air"],
    [
      "Dual key · 11 sq.ft. accessory parcel",
      "双钥匙 · 附属面积11平方尺",
      "Susun atur Dual-Key · Petak aksesori 11 kaki persegi",
    ],
  ],
];
const lifeData = [
  [
    ["Podium garden", "空中花园", "Taman podium"],
    ["1.5-acre podium garden", "1.5英亩空中花园", "Taman podium 1.5 ekar"],
  ],
  [
    ["Rooftop lifestyle", "屋顶生活设施", "Kemudahan bumbung"],
    [
      "Swimming pool · Gym · Leisure facilities",
      "泳池 · 健身房 · 休闲设施",
      "Kolam renang · Gim · Kemudahan santai",
    ],
  ],
  [
    ["Convenience", "便利生活", "Kemudahan"],
    [
      "Loftpark Avenue · Approximately 50m",
      "Loftpark Avenue · 约50米",
      "Loftpark Avenue · Kira-kira 50m",
    ],
  ],
];
Object.entries({
  hero: "预约看房",
  heroSecond: "开启专属礼遇",
  rewardTitle: "三重礼遇，层层解锁",
  limited: "100席专属礼遇",
  furnTitle: "全家具配套，轻松开启出租计划*",
  lifeTitle: "悦享生活，不止于居所",
}).forEach(([key, value]) => (rows[key][1] = value));
function formatLocalizedHeadings() {
  if (L === 0) {
    const heading = document.querySelector('#property h2[data-t="furnTitle"]');
    const emphasis = document.createElement("strong");
    emphasis.textContent = furnishedTitleEmphasis;
    heading.append(" ", emphasis);
  }
  if (L !== 1) return;
  document
    .querySelectorAll("h2[data-t],h3[data-t],h2 > span[data-t]")
    .forEach((el) => {
      const value = el.textContent;
      if (!value.includes("，")) return;
      const parts = value.split(/(?<=，)/);
      el.replaceChildren(
        ...parts.map((part) => {
          const span = document.createElement("span");
          span.className = "title-clause";
          span.textContent = part;
          return span;
        }),
      );
    });
}
function switchLanguage(x) {
  L = ["en", "zh", "ms"].indexOf(x);
  document.documentElement.lang = x;
  document
    .querySelectorAll("[data-t]")
    .forEach((e) => (e.textContent = t(e.dataset.t)));
  document
    .querySelectorAll("[data-bm-only]")
    .forEach((e) => (e.hidden = L !== 2));
  document.querySelector("[data-final-note]").textContent = t(
    L === 2 ? "finalVisit" : "noBuy",
  );
  const heroCaption = document.querySelector(".hero-caption small");
  if (heroCaption)
    heroCaption.textContent = t(
      document.querySelector(".hero-aerial.is-active")
        ? "aerialCredit"
        : "artistCredit",
    );
  document
    .querySelectorAll("[data-t-label]")
    .forEach((e) => e.setAttribute("aria-label", t(e.dataset.tLabel)));
  const languageToggle = document.querySelector(".language-toggle");
  languageToggle.querySelector(".language-current").textContent = {
    en: "EN",
    zh: "中文",
    ms: "BM",
  }[x];
  if (languageToggle.getAttribute("aria-expanded") === "true") {
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  }
  document.querySelectorAll(".langs button").forEach((e) => {
    e.classList.toggle("on", e.id === x);
    e.setAttribute("aria-pressed", String(e.id === x));
  });
  render();
  formatLocalizedHeadings();
  document
    .querySelector(".floating-wa")
    ?.setAttribute("aria-label", t("whatsAppEnquiry"));
  document
    .querySelector(".mobile-whatsapp")
    .setAttribute("aria-label", t("whatsAppEnquiry"));
}
function render() {
  document.getElementById("steps").innerHTML = ["visit", "booking", "spa"]
    .map(
      (k, i) =>
        `<div class="step" role="listitem"><span class="dot">0${i + 1}</span><img src="${voucherPics[i]}" alt="Village Grocer ${["RM20", "RM100", "RM880"][i]} reward illustration"><strong>${["RM20", "+RM100", "+RM880"][i]}</strong><small>${t(k)}</small><small>${L === 2 ? ["Hadir untuk lawatan showroom dan tebus baucar RM20. Tak perlu membeli unit.", "Dapatkan baucar tambahan RM100 apabila anda menandatangani borang tempahan.", "Dapatkan baucar tambahan RM880 selepas anda menandatangani Perjanjian Jual Beli."][i] : t(i === 0 ? "noBuy" : "extra")}</small></div>`,
    )
    .join("");
  renderRewards(false);
  renderFurn();
  renderUnit();
  renderLife();
  renderForm();
  document.getElementById("faq").innerHTML = faqItems
    .map(([question, answer, steps]) => {
      const list = steps
        ? `<ol>${steps.map((step) => `<li>${esc(step[L])}</li>`).join("")}</ol>`
        : "";
      return `<details><summary>${esc(question[L])}</summary><p>${esc(answer[L])}</p>${list}</details>`;
    })
    .join("");
}
const rewardTotals = [20, 120, 1000];
const rewardMotion = matchMedia("(prefers-reduced-motion: reduce)");
let rewardFrame = 0,
  shownReward = 20;
function renderRewards(animate = true) {
  const target = rewardTotals[stage];
  const start = shownReward;
  const total = document.getElementById("total");
  const steps = document.getElementById("steps");
  cancelAnimationFrame(rewardFrame);
  steps.style.setProperty("--progress", stage * 34 + "%");
  Array.from(steps.children).forEach((step, i) => {
    step.classList.toggle("active", i <= stage);
    step.classList.toggle("current", i === stage);
  });
  function show(value) {
    shownReward = value;
    total.textContent = "RM" + value.toLocaleString("en-MY");
  }
  if (!animate || rewardMotion.matches) {
    show(target);
    return;
  }
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - startTime) / 650);
    show(Math.round(start + (target - start) * (1 - (1 - progress) ** 3)));
    if (progress < 1) rewardFrame = requestAnimationFrame(tick);
  }
  rewardFrame = requestAnimationFrame(tick);
}
function observeRewards() {
  const rewards = document.getElementById("rewards");
  const steps = document.getElementById("steps");
  let visible = false,
    timer,
    entered = false;

  function syncPlayback() {
    clearInterval(timer);
    const playing = visible && !document.hidden && !rewardMotion.matches;
    steps.classList.toggle("is-playing", playing);
    if (!playing) {
      renderRewards(false);
      return;
    }
    timer = setInterval(() => {
      stage = (stage + 1) % rewardTotals.length;
      renderRewards(stage !== 0);
    }, 2500);
  }

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.2;
      if (visible && !entered && !rewardMotion.matches) {
        entered = true;
        Array.from(steps.children).forEach((step, i) => {
          step.animate(
            [
              { opacity: 0.2, transform: "translateY(12px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 600, delay: i * 170, fill: "backwards" },
          );
        });
      }
      syncPlayback();
    },
    { threshold: 0.2 },
  ).observe(rewards);
  document.addEventListener("visibilitychange", syncPlayback);
  rewardMotion.addEventListener("change", syncPlayback);
}
function renderFurn() {
  document.getElementById("furnishing-list").innerHTML = furnData
    .map(
      ([category, items]) =>
        `<div><dt>${esc(category[L])}</dt><dd>${esc(items[L])}</dd></div>`,
    )
    .join("");
}

const languageSwitch = document.querySelector(".language-switch");
const languageToggle = languageSwitch.querySelector(".language-toggle");
languageToggle.addEventListener("click", () => {
  languageToggle.setAttribute(
    "aria-expanded",
    String(languageToggle.getAttribute("aria-expanded") === "false"),
  );
});
document.addEventListener("click", (event) => {
  if (!languageSwitch.contains(event.target))
    languageToggle.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    languageToggle.getAttribute("aria-expanded") === "true"
  ) {
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  }
});
const galleryPics = [
  [
    "bonnie-assets/images/gallery-garden-lounge.webp",
    "bonnie-assets/images/gallery-yoga-deck.webp",
    "bonnie-assets/images/gallery-playground.webp",
  ],
  [
    "bonnie-assets/images/gallery-infinity-pool.webp",
    "bonnie-assets/images/gallery-panoramic-views.webp",
  ],
];
galleryPics.push(["bonnie-assets/images/gallery-doorstep-convenience.webp"]);
const galleryNames = [
  [
    ["Garden Lounge", "花园休闲区", "Ruang santai taman"],
    ["Yoga Deck", "瑜伽平台", "Dek yoga"],
    ["Playground", "儿童游乐场", "Taman permainan"],
  ],
  [
    ["Infinity Pool", "无边际泳池", "Kolam infiniti"],
    ["Panoramic Views", "全景城市景观", "Pemandangan panoramik"],
  ],
];
galleryNames.push([
  ["Doorstep Convenience", "家门口的便利", "Kemudahan Berdekatan"],
]);
const galleryThemes = [
  ["Garden Living", "花园生活", "Taman & Landskap"],
  ["Rooftop Escape", "高空休闲", "Rekreasi di Bumbung"],
  ["Doorstep Convenience", "便捷生活", "Kemudahan Berdekatan"],
];
const galleryCopy = [
  [
    "A 1.5-acre podium garden for relaxation and recreation.",
    "1.5英亩空中花园，享受绿意与休闲时光。",
    "Berehat atau beriadah di taman podium seluas 1.5 ekar.",
  ],
  [
    "Rooftop leisure with sweeping city views.",
    "在高空泳池，尽享城市全景。",
    "Rekreasi atas bumbung dengan pemandangan bandar.",
  ],
  [
    "50m to Loftpark Avenue · 400m to DPulze Shopping Centre",
    "约50米至 Loftpark Avenue · 约400米至 DPulze 购物中心",
    "50m ke Loftpark Avenue · 400m ke DPulze Shopping Centre",
  ],
];
let galleryIndex = 0,
  galleryPaused = false,
  galleryTouched = 0;
const galleryAll = galleryPics.flatMap((group, g) =>
  group.map((_, i) => [g, i]),
);
function galleryPosition() {
  return galleryAll.findIndex(([g, i]) => g === life && i === galleryIndex);
}
function galleryGo(n) {
  [life, galleryIndex] =
    galleryAll[(n + galleryAll.length) % galleryAll.length];
  galleryTouched = Date.now();
  renderLife();
}
function galleryMove(d) {
  galleryGo(galleryPosition() + d);
}
function toggleGallery() {
  galleryPaused = !galleryPaused;
  renderLife();
}
function renderLife() {
  document.getElementById("lifeBtns").innerHTML = galleryThemes
    .map(
      (a, i) =>
        `<button aria-pressed="${life === i}" class="${life === i ? "on" : ""}" onclick="life=${i};galleryIndex=0;galleryTouched=Date.now();renderLife()">${a[L]}</button>`,
    )
    .join("");
  let im = document.getElementById("lifeImage"),
    src = galleryPics[life][galleryIndex];
  if (im.getAttribute("src") !== src) {
    im.src = src;
    im.style.animation = "none";
    void im.offsetWidth;
    im.style.animation = "";
  }
  im.alt = galleryNames[life][galleryIndex][L];
  document.getElementById("lifeKicker").textContent = galleryThemes[life][L];
  document.getElementById("lifeDetail").textContent =
    galleryNames[life][galleryIndex][L];
  document.getElementById("lifeDescription").textContent = galleryCopy[life][L];
  document.getElementById("galleryCount").textContent =
    String(galleryPosition() + 1).padStart(2, "0") +
    " / " +
    String(galleryAll.length).padStart(2, "0");
  document.getElementById("galleryDots").innerHTML = galleryAll
    .map(
      (_, i) =>
        `<button aria-label="Image ${i + 1}" class="${i === galleryPosition() ? "on" : ""}" onclick="galleryGo(${i})">●</button>`,
    )
    .join("");
  document.getElementById("galleryPause").textContent = galleryPaused
    ? ["Play", "播放", "Main"][L]
    : ["Pause", "暂停", "Jeda"][L];
}
function renderUnit() {
  let a = unitData[unit];
  document.getElementById("unitBtns").innerHTML = unitData
    .map(
      (a, i) =>
        `<button class="${unit === i ? "on" : ""}" onclick="unit=${i};renderUnit()">${["SOHO A", "Residence B", "Residence C", "Residence A"][i]}</button>`,
    )
    .join("");
  document.getElementById("unitName").textContent = a[0];
  document.getElementById("planName").textContent = a[0];
  document.getElementById("planImage").src = plans[unit];
  document.getElementById("unitInfo").innerHTML = [
    [t("size"), a[1] + " " + t("areaUnit")],
    [t("parking"), a[2]],
    [t("layout"), a[3][L]],
  ]
    .map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`)
    .join("");
  const features = a[4][L].split(" · ");
  document.getElementById("unitInfo").insertAdjacentHTML(
    "beforeend",
    `
    <div class="unit-features">
      <span>${t("feature")}</span>
      <ul role="list">${features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
    </div>`,
  );
}
function pickUnit() {
  data.unit = unitData[unit][0];
  renderForm();
  document.getElementById("book").scrollIntoView();
}

function renderForm() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  const minimum = date.toISOString().slice(0, 10);
  const times = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
  const options = (values, selected) =>
    values
      .map(
        (value) =>
          `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(value)}</option>`,
      )
      .join("");
  document.getElementById("formBody").innerHTML = `
    <label for="visit-name">${t("bookingName")}</label>
    <input id="visit-name" name="name" type="text" autocomplete="name" required pattern=".*\\S.*" value="${esc(data.name)}" oninput="data.name=this.value">
    <label for="visit-date">${t("date")}</label>
    <input id="visit-date" name="date" type="date" min="${minimum}" required value="${esc(data.date)}" oninput="data.date=this.value">
    <label for="visit-time">${t("time")}</label>
    <select id="visit-time" name="time" required onchange="data.time=this.value">
      <option value="" disabled ${data.time ? "" : "selected"}>${t("selectTime")}</option>
      ${options(times, data.time)}
    </select>
    <label for="visit-layout">${t("bookingLayout")}</label>
    <select id="visit-layout" name="layout" required onchange="data.unit=this.value">
      <option value="" disabled ${data.unit ? "" : "selected"}>${t("selectLayout")}</option>
      ${options(
        unitData.map((item) => item[0]),
        data.unit,
      )}
    </select>
    <p>${t("sample")}</p>
    <button type="submit" class="cta">${t("bookWhatsApp")}</button>`;
  requestAnimationFrame(updateFloatingWhatsApp);
}

const whatsAppNumber = "601162767828";
const whatsAppReference = "*Ref: LP01*";

function openWhatsApp(message) {
  const text = `${t("whatsAppGreeting")} ${message}\n${whatsAppReference}`;
  window.open(
    `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

function brochure() {
  openWhatsApp(t("whatsAppBrochure"));
}

function enquire() {
  openWhatsApp(t("whatsAppDetails"));
}

function bookViaWhatsApp(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const name = values.get("name").trim();
  const date = values.get("date");
  const time = values.get("time");
  const layout = values.get("layout");
  const messages = [
    `I'm ${name}. I would like to book a showroom visit on ${date} at ${time}.\nMy preferred unit layout is ${layout}.\nThank you!`,
    `我是 ${name}。我想预约在 ${date} 的 ${time} 参观示范单位。\n我想了解的户型是 ${layout}。\n谢谢！`,
    `Saya ${name}. Saya ingin menempah lawatan ke bilik pameran pada ${date}, pukul ${time}.\nSusun atur unit pilihan saya ialah ${layout}.\nTerima kasih!`,
  ];
  openWhatsApp(messages[L]);
}
function updateFloatingWhatsApp() {
  const button = document.querySelector(".floating-wa");
  if (!button) return;
  const bar = document.querySelector(".mobilebar");
  const headerBottom = document
    .querySelector("header")
    .getBoundingClientRect().bottom;
  const heroButton = document
    .querySelector(".hero-claim")
    .getBoundingClientRect();
  const booking = document.getElementById("book").getBoundingClientRect();
  bar.classList.toggle(
    "is-inactive",
    heroButton.bottom > headerBottom ||
      (booking.top < window.innerHeight * 0.8 && booking.bottom > headerBottom),
  );
  const barHeight = bar.offsetHeight + "px";
  if (
    document.documentElement.style.getPropertyValue("--mobile-bar-height") !==
    barHeight
  ) {
    document.documentElement.style.setProperty(
      "--mobile-bar-height",
      barHeight,
    );
  }
  if (!button.offsetWidth) return;
  const buttonRect = button.getBoundingClientRect();
  const controls = document.querySelectorAll(
    "#book :is(input, select, button, a), #lifestyle button",
  );
  const overlaps = Array.from(controls).some((control) => {
    const rect = control.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.left < buttonRect.right + 8 &&
      rect.right > buttonRect.left - 8 &&
      rect.top < buttonRect.bottom + 8 &&
      rect.bottom > buttonRect.top - 8
    );
  });
  button.toggleAttribute("data-obstructing", overlaps);
}
const plans = [
  "bonnie-assets/images/floor-plan-soho-a.webp",
  "bonnie-assets/images/floor-plan-residence-b.webp",
  "bonnie-assets/images/floor-plan-residence-c.webp",
  "bonnie-assets/images/floor-plan-residence-a.webp",
];
function zoomImage(src) {
  const d = document.getElementById("lightbox");
  d.querySelector("img").src = src;
  d.showModal();
}
switchLanguage("en");
let galleryVisible = false;
const gallery = document.querySelector(".gallery-frame");
new IntersectionObserver((entries) => {
  galleryVisible = entries[0].isIntersecting;
}).observe(gallery);
setInterval(() => {
  if (
    galleryVisible &&
    !galleryPaused &&
    Date.now() - galleryTouched > 6000 &&
    !gallery.matches(":hover") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    galleryGo(galleryPosition() + 1);
  }
}, 6000);
let touchX = 0;
gallery.addEventListener(
  "touchstart",
  (e) => (touchX = e.changedTouches[0].clientX),
  { passive: true },
);
gallery.addEventListener(
  "touchend",
  (e) => {
    let dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) galleryMove(dx < 0 ? 1 : -1);
  },
  { passive: true },
);
observeRewards();
