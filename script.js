const MAX_ENERGY = 20;
const ENERGY_REGEN_MS = 0.2 * 60 * 1000;
const MAX_SPINS_FREE = 1;
const MAX_SPINS_AD = 1;
const LIKE_ENDPOINTS = [window.OAK_LIKES_ENDPOINT, document.body.dataset.likesEndpoint].filter(Boolean);

const STORY_ENERGY_COST = {
  "loop-2359": 4,
  "ember-crown": 4,
  "clockwork-heist": 4,
  "signal-zero": 4,
  "dead-signal": 4
};

const WHEEL_SEGMENTS = [
  { labelKey: "reward_energy_1_title", color: "#275e47", reward: { type: "energy", val: 1 } },
  { labelKey: "reward_diamonds_10_title", color: "#2c4965", reward: { type: "diamond", val: 10 } },
  { labelKey: "reward_energy_2_title", color: "#50692b", reward: { type: "energy", val: 2 } },
  { labelKey: "reward_empty_title", color: "#4d4538", reward: { type: "empty", val: 0 } },
  { labelKey: "reward_diamonds_25_title", color: "#234a7c", reward: { type: "diamond", val: 25 } },
  { labelKey: "reward_energy_3_title", color: "#7f5f28", reward: { type: "energy", val: 3 } },
  { labelKey: "reward_extra_spin_title", color: "#563063", reward: { type: "spin", val: 1 } },
  { labelKey: "reward_empty_title", color: "#3a3733", reward: { type: "empty", val: 0 } }
];

const CHARACTER_ASSET_FILES = [
  "images/Clock_Work_Heist/clockworkheart.png",
  "images/Clock_Work_Heist/conductor.png",
  "images/Clock_Work_Heist/juniormechanic.png",
  "images/Clock_Work_Heist/liora.png",
  "images/Clock_Work_Heist/pickpocketnun.png",
  "images/Clock_Work_Heist/protagonist.png",
  "images/Clock_Work_Heist/retiredboxer.png",
  "images/Clock_Work_Heist/twin1.png",
  "images/Clock_Work_Heist/twin2.png",
  "images/Ember_Crown/chamberlain.png",
  "images/Ember_Crown/dragon.png",
  "images/Ember_Crown/king.png",
  "images/Ember_Crown/player.png",
  "images/Ember_Crown/prenses sara.png",
  "images/Ember_Crown/seer.png",
  "images/Ember_Crown/talin.png",
  "images/Signal_Zero/aria.png",
  "images/Signal_Zero/memoryecho.png",
  "images/Signal_Zero/playersignalzero.png",
  "images/Signal_Zero/unknownsignalentity.png"
];

const stories = [
  {
    key: "loop-2359",
    title: {
      en: "Loop 23:59",
      tr: "Loop 23:59"
    },
    category: "mystery",
    description: {
      en: "You wake up at 23:59 again and again. Every choice brings you closer to the truth you tried to bury.",
      tr: "23:59'da tekrar tekrar uyanıyorsun. Her seçim seni gömmeye çalıştığın gerçeğe biraz daha yaklaştırıyor."
    },
    cover: "images/23_59_pic.png",
    overview: {
      en: "A psychological horror mystery about memory, guilt, and a night that refuses to move forward. Strange messages, fractured reflections, and repeating choices slowly pull you toward a truth your mind has been trying to avoid.",
      tr: "Hafıza, suçluluk ve ilerlemeyi reddeden bir gece etrafında kurulan psikolojik bir korku gizemi. Tuhaf mesajlar, kırılmış yansımalar ve tekrar eden seçimler seni zihninin kaçtığı gerçeğe doğru sürüklüyor."
    },
    characters: [
      { name: "You" },
      { name: "Unknown Number" },
      { name: "Older You" },
      { name: "The Woman" }
    ],
    type: "branch",
    seedLikes: 842,
    likes: 842
  },
  {
    key: "signal-zero",
    title: {
      en: "Signal Zero",
      tr: "Signal Zero"
    },
    category: "sci-fi",
    description: {
      en: "Year 2147. You are alone at humanity's last signal station. One impossible transmission learns your heartbeat.",
      tr: "Yıl 2147. İnsanlığın son sinyal istasyonunda yalnızsın. İmkansız bir yayın senin kalp atışını öğreniyor."
    },
    cover: "images/signal_zero_pic.png",
    overview: {
      en: "A lonely sci-fi thriller set at the last human signal station in the Arctic. One impossible transmission arrives from deep space, and every answer pushes you closer to first contact, paranoia, and a choice no one else is awake to make.",
      tr: "Kuzey Kutbu'ndaki son insan sinyal istasyonunda geçen yalnız bir bilim kurgu gerilimi. Derin uzaydan gelen imkansız bir yayın, seni ilk temas, paranoya ve kimsenin senin yerine veremeyeceği bir kararın eşiğine taşıyor."
    },
    characters: [
      { name: "unknown signal entity" },
      { name: "aria" },
      { name: "you" },
      { name: "memory echo" }
    ],
    type: "branch",
    seedLikes: 917,
    likes: 917
  },
  {
    key: "ember-crown",
    title: {
      en: "Ember Crown",
      tr: "Ember Crown"
    },
    category: "fantasy",
    description: {
      en: "A city of dragons, masks, and rebellion. At the royal eclipse ball, every choice can crown a hero or a traitor.",
      tr: "Ejderhaların, maskelerin ve isyanın şehri. Kraliyet tutulma balosunda her seçim bir kahramanı da bir haini de taçlandırabilir."
    },
    cover: "images/Ember_crown_pic.png",
    overview: {
      en: "A fantasy rebellion story wrapped inside a royal ball. Beneath silk, masks, and dragon myths, every decision pushes you toward uprising, betrayal, power, or sacrifice before dawn reaches the city.",
      tr: "Kraliyet balosunun içine gizlenmiş bir fantastik isyan hikayesi. İpeklerin, maskelerin ve ejderha efsanelerinin altında her karar seni şafak sökmeden önce isyan, ihanet, güç ya da fedakarlığa yaklaştırıyor."
    },
    characters: [
      { name: "king" },
      { name: "dragon" },
      { name: "prenses sera" },
      { name: "chamberlain" },
      { name: "talin" },
      { name: "seer" },
      { name: "you" }
    ],
    type: "branch",
    seedLikes: 1014,
    likes: 1014
  },
  {
    key: "clockwork-heist",
    title: {
      en: "Clockwork Heist",
      tr: "Clockwork Heist"
    },
    category: "mystery",
    description: {
      en: "Board a flying casino train, outsmart nobles and thieves, and decide whether the score is worth your heart.",
      tr: "Uçan bir kumarhane trenine bin, soyluları ve hırsızları alt et, sonra bu vurgunun kalbine değip değmeyeceğine karar ver."
    },
    cover: "images/Clockwork_heist_pic.png",
    overview: {
      en: "A stylish sky-train caper where glamour, theft, and class tension collide above the clouds. What begins as a heist can become a revolution, a romance, or a disaster depending on how far you are willing to push the night.",
      tr: "Gökyüzünde süzülen bir trenin üstünde ihtişam, hırsızlık ve sınıf geriliminin çarpıştığı şık bir soygun hikayesi. Bir vurgun olarak başlayan gece, ne kadar ileri gitmeye hazır olduğuna bağlı olarak devrime, aşka ya da felakete dönüşebilir."
    },
    characters: [
      { name: "twin 1" },
      { name: "twin 2" },
      { name: "juniormechanic" },
      { name: "clockwork heart" },
      { name: "conductor" },
      { name: "liora" },
      { name: "protagonist" },
      { name: "retired boxer" },
      { name: "pickpocketnun" }
    ],
    type: "branch",
    seedLikes: 1262,
    likes: 1262
  },
  {
    key: "dead-signal",
    title: {
      en: "Dead Signal",
      tr: "Dead Signal"
    },
    category: "sci-fi",
    description: {
      en: "Voss City, 2031. A murdered informant sends you one last message and pulls you into Project ECHO.",
      tr: "Voss Şehri, 2031. Öldürülen bir muhbir sana son bir mesaj gönderiyor ve seni Project ECHO'nun içine çekiyor."
    },
    cover: "images/Dead_signal_pic.png",
    overview: {
      en: "A noir detective mystery set in the future city of Voss. Uncover what happened inside Project ECHO and why the last message was sent to you.",
      tr: "Geleceğin Voss şehrinde geçen noir bir dedektif gizemi. Project ECHO'nun içinde ne yaşandığını ve son mesajın neden sana gönderildiğini ortaya çıkar."
    },
    characters: [
      { name: "You" },
      { name: "Aurora Voss" },
      { name: "Felix Crane" },
      { name: "Nadia Osei" }
    ],
    type: "branch",
    seedLikes: 788,
    likes: 788
  }
];

const comingSoonItems = [
  {
    title: {
      en: "Ashfall Protocol",
      tr: "Ashfall Protocol"
    },
    badge: {
      en: "Coming soon",
      tr: "Yakinda"
    },
    detail: {
      en: "Military sci-fi route teased with a locked card, blurred art, and release countdown energy.",
      tr: "Askeri bilim kurgu rotasi, kilitli kartlar, bulanık görseller ve geri sayim hissiyle teaser olarak sunuluyor."
    },
    status: {
      en: "12 days",
      tr: "12 gun"
    }
  },
  {
    title: {
      en: "Velvet Court",
      tr: "Velvet Court"
    },
    badge: {
      en: "Locked preview",
      tr: "Kilitli on izleme"
    },
    detail: {
      en: "A romance intrigue drop reserved for a future premium season update.",
      tr: "Gelecekteki premium sezon guncellemesi icin ayrilmis bir romantik entrika hikayesi."
    },
    status: {
      en: "Reveal planned",
      tr: "Duyuru planlandi"
    }
  },
  {
    title: {
      en: "Night Library",
      tr: "Night Library"
    },
    badge: {
      en: "Soon",
      tr: "Cok yakinda"
    },
    detail: {
      en: "Anthology-style mystery collection planned as a flexible editorial release slot.",
      tr: "Antoloji tarzinda gizem koleksiyonu, esnek bir yayin takvimi icin planlaniyor."
    },
    status: {
      en: "Editorial slot",
      tr: "Yayin sirasi"
    }
  }
];

const UI_TEXTS = {
  en: {
    category_all: "All",
    category_fantasy: "Fantasy",
    category_sci_fi: "Sci-fi",
    category_mystery: "Mystery",
    category_horror: "Horror",
    brand_tagline: "Premium branching adventures",
    nav_explore: "Explore",
    nav_daily_spin: "Daily Spin",
    nav_market: "Market",
    nav_about: "About",
    search_placeholder: "Search stories, moods, endings...",
    open_story: "Open story",
    play_story: "Play",
    spotlight_label: "Featured of the Week",
    spotlight_action: "Open featured story",
    likes_suffix: "likes",
    energy_label: "Energy",
    rewards_label: "Rewards",
    hero_daily_spin_title: "Daily Spin",
    hero_daily_spin_copy: "Unlock energy, diamonds, or an extra spin from a dedicated reward wheel.",
    hero_open_daily_spin: "Open Daily Spin",
    resources_label: "Resources",
    hero_market_title: "Market",
    hero_market_copy: "Spend diamonds on energy, browse future boosts, and keep the economy separate from discovery.",
    diamonds_label: "Diamonds",
    ready_spin_label: "Ready spin",
    hero_enter_market: "Enter Market",
    story_library_label: "Story Library",
    top_liked_title: "Top liked stories",
    top_liked_copy: "Stories are ordered by like count descending. Search and category filters refine the list without breaking the ranking order.",
    roadmap_label: "Roadmap",
    coming_soon_title: "Coming soon",
    coming_soon_copy: "Teasers use locked treatments, blurred visuals, and countdown-style copy so future drops feel exciting without overwhelming the live catalog.",
    vault_label: "Vault",
    market_intro: "Dark fantasy store layout with tabbed categories, glass cards, and premium resource treatments.",
    back_home: "Back to home",
    back_menu: "Back to menu",
    available_diamonds: "Available diamonds",
    market_categories_aria: "Market categories",
    energy_section_title: "Refill the run",
    energy_section_copy: "Starter, best value, and shortcut choices are separated clearly so price, value, and action are obvious at a glance.",
    starter_pack: "Starter Pack",
    energy_5_copy: "Fast refill for one more story session.",
    diamonds_cost_20: "20 diamonds",
    best_value: "Best Value",
    energy_10_copy: "Better for longer sessions.",
    diamonds_cost_35: "35 diamonds",
    daily_spin_shortcut: "Daily Spin Shortcut",
    go_to_daily_spin: "Go to Daily Spin",
    daily_spin_shortcut_copy: "Use free rewards before spending diamonds.",
    free_label: "FREE",
    boosts_label: "Boosts",
    boosts_title: "Locked utility slots",
    boosts_copy: "Every locked card is dimmed, slightly blurred, and bordered with a restrained glow to hint at future value without looking unfinished.",
    locked: "Locked",
    choice_saver: "Choice Saver",
    choice_saver_copy: "Placeholder card for future utility like undo, retry, or branch protection.",
    night_event_pack: "Night Event Pack",
    night_event_pack_copy: "Reserved for time-limited bundles, event rewards, or premium story nights.",
    creator_support: "Creator Support",
    creator_support_copy: "Reserved for future premium support rewards or cosmetic creator bundles.",
    premium_label: "Premium",
    premium_title: "Reserved premium lane",
    premium_copy: "Scaffolded for future subscriber perks, collector bundles, or season drops.",
    season_pass: "Season Pass",
    season_pass_copy: "Future long-form premium progression slot.",
    collector_bundle: "Collector Bundle",
    collector_bundle_copy: "Reserved for premium cosmetic or story bundle offers.",
    misc_label: "Misc",
    misc_title: "Flexible utility shelf",
    misc_copy: "A flexible space for future event keys, temporary currencies, or limited utilities.",
    event_key: "Event Key",
    event_key_copy: "Reserved for seasonal access tokens.",
    vault_cache: "Vault Cache",
    vault_cache_copy: "Reserved for future rotating store experiments.",
    spin_intro: "Spin the wheel for energy, diamonds, or an extra chance. The center button is the main action and the legend stays visible for quick value scanning.",
    spin_status_label: "Status",
    spin_status_ready: "Your free daily spin is ready.",
    spin_status_bonus: "Bonus spin unlocked. Spin again.",
    spin_status_watch_ad: "Free spin used. Watch an ad to unlock one more.",
    spin_status_done: "All spins used today. Come back tomorrow.",
    spin_status_ad_playing: "Playing ad... {remaining}s",
    spin_status_ad_finished: "Ad finished. Bonus spin unlocked.",
    spin_ready: "FREE SPIN",
    spin_used: "WATCH AD",
    spin_done: "DONE",
    spin_bonus: "BONUS",
    watch_ad: "Watch Ad",
    reward_legend_label: "Reward legend",
    reward_legend_title: "Possible rewards",
    reward_energy_1_title: "1 Energy",
    reward_energy_1_copy: "Quick refill for one extra chapter.",
    reward_energy_2_title: "2 Energy",
    reward_energy_2_copy: "Balanced reward for a longer session.",
    reward_energy_3_title: "3 Energy",
    reward_energy_3_copy: "High-value refill.",
    reward_diamonds_10_title: "10 Diamonds",
    reward_diamonds_10_copy: "Small market boost.",
    reward_diamonds_25_title: "25 Diamonds",
    reward_diamonds_25_copy: "Strong value for energy purchases.",
    reward_extra_spin_title: "Extra Spin",
    reward_extra_spin_copy: "Rare reward that reopens the wheel.",
    reward_empty_title: "Empty",
    reward_empty_copy: "No reward this time.",
    close: "Close",
    about_title: "About Oak Stories",
    about_intro: "A structured brand page that stays complete even while future content is still being added.",
    site_goals_label: "Site goals",
    site_goals_title: "Choice-led discovery",
    site_goals_copy: "Oak Stories aims to feel like a premium narrative game hub where discovery, economy, and rewards all support the reading flow instead of competing with it.",
    credits_label: "Credits",
    credits_title: "Created by Oğuzhan and Atacan",
    credits_copy: "This section is ready for founder bios, mission copy, or a short project origin story.",
    social_label: "Social",
    social_title: "Community links",
    placeholder_label: "Placeholder",
    future_updates_title: "Future updates",
    future_updates_copy: "Reserved for roadmap notes, editorial process, or creator program information.",
    story_cover_alt: "Story cover",
    detail_overview_label: "Overview",
    character_showcase_label: "Character showcase",
    character_showcase_note: "All playable characters are visible before you start.",
    character_showcase_hint: "Tap a card to open its future info slot.",
    character_panel_placeholder: "Placeholder panel",
    character_expand_aria: "Toggle character panel",
    energy_cost: "Costs {cost} Energy",
    energy_warning_prefix: "Not enough energy. Refills in",
    no_stories_match: "No stories match your filters right now.",
    final_choice_title: "Your Final Choice",
    play_again: "Play Again",
    round_label: "Round {round}",
    choice_alt_1: "Choice 1",
    choice_alt_2: "Choice 2",
    market_tab_energy: "Energy",
    market_tab_boosts: "Boosts",
    market_tab_premium: "Premium",
    market_tab_misc: "Misc",
    not_enough_diamonds: "Not enough diamonds.",
    reward_popup_energy: "Energy",
    reward_popup_diamonds: "Diamonds",
    reward_popup_spin: "Spin",
    reward_popup_empty: "Empty",
    reward_popup_energy_gain: "+{value} Energy",
    reward_popup_diamond_gain: "+{value} Diamonds",
    reward_popup_extra_spin: "Extra spin unlocked",
    reward_popup_empty_text: "No reward this time",
    spin_core: "SPIN"
  },
  tr: {
    category_all: "Tumu",
    category_fantasy: "Fantastik",
    category_sci_fi: "Bilim kurgu",
    category_mystery: "Gizem",
    category_horror: "Korku",
    brand_tagline: "Premium dallanan maceralar",
    nav_explore: "Kesfet",
    nav_daily_spin: "Gunluk Cark",
    nav_market: "Pazar",
    nav_about: "Hakkinda",
    search_placeholder: "Hikaye, tema veya son ara...",
    open_story: "Hikayeyi ac",
    play_story: "Oyna",
    spotlight_label: "Haftanin one cikani",
    spotlight_action: "One cikan hikayeyi ac",
    likes_suffix: "begeni",
    energy_label: "Enerji",
    rewards_label: "Oduller",
    hero_daily_spin_title: "Gunluk Cark",
    hero_daily_spin_copy: "Enerji, elmas veya ekstra cark sansi kazan.",
    hero_open_daily_spin: "Gunluk Carki Ac",
    resources_label: "Kaynaklar",
    hero_market_title: "Pazar",
    hero_market_copy: "Enerji icin elmas harca, gelecek guclendirmelere goz at ve ekonomiyi kesiften ayri tut.",
    diamonds_label: "Elmas",
    ready_spin_label: "Hazir cark",
    hero_enter_market: "Pazara Gir",
    story_library_label: "Hikaye Kutuphanesi",
    top_liked_title: "En cok begenilen hikayeler",
    top_liked_copy: "Hikayeler begeni sayisina gore siralanir. Arama ve kategori filtreleri bu siralamayi bozmadan listeyi daraltir.",
    roadmap_label: "Yol Haritasi",
    coming_soon_title: "Cok yakinda",
    coming_soon_copy: "Teaser kartlari, canli katalogu yormadan gelecek yayinlari heyecanli hissettirmek icin kilitli ve puslu bir sunum kullanir.",
    vault_label: "Kasa",
    market_intro: "Karanlik fantastik magazada sekmeli kategoriler, cam kartlar ve premium kaynak sunumlari bulunur.",
    back_home: "Ana sayfaya don",
    back_menu: "Menuye don",
    available_diamonds: "Mevcut elmaslar",
    market_categories_aria: "Pazar kategorileri",
    energy_section_title: "Kosuyu doldur",
    energy_section_copy: "Baslangic, en iyi deger ve kisayol secenekleri fiyat ve degeri hizlica gormen icin ayri tutulur.",
    starter_pack: "Baslangic Paketi",
    energy_5_copy: "Bir hikaye oturumu daha icin hizli dolum.",
    diamonds_cost_20: "20 elmas",
    best_value: "En iyi deger",
    energy_10_copy: "Daha uzun oturumlar icin daha iyi.",
    diamonds_cost_35: "35 elmas",
    daily_spin_shortcut: "Gunluk Cark Kisayolu",
    go_to_daily_spin: "Gunluk Carka Git",
    daily_spin_shortcut_copy: "Elmas harcamadan once ucretsiz odulleri kullan.",
    free_label: "UCRETSIZ",
    boosts_label: "Guclendirmeler",
    boosts_title: "Kilitli arac yuvalari",
    boosts_copy: "Her kilitli kart, gelecekteki degeri hissettirmek icin hafif bulanik ve kisitli bir pariltiyla sunulur.",
    locked: "Kilitli",
    choice_saver: "Secim Koruyucu",
    choice_saver_copy: "Geri alma, tekrar deneme veya dallanma korumasi gibi gelecek araclar icin yer tutucu.",
    night_event_pack: "Gece Etkinlik Paketi",
    night_event_pack_copy: "Sinirli sureli paketler, etkinlik odulleri veya premium hikaye geceleri icin ayrildi.",
    creator_support: "Uretici Destegi",
    creator_support_copy: "Gelecekteki premium destek odulleri veya kozmetik paketler icin ayrildi.",
    premium_label: "Premium",
    premium_title: "Ayrilmis premium serit",
    premium_copy: "Gelecekteki abone avantalari, koleksiyon paketleri veya sezon dususleri icin hazirlandi.",
    season_pass: "Sezon Bileti",
    season_pass_copy: "Gelecekteki uzun soluklu premium ilerleme yuvasi.",
    collector_bundle: "Koleksiyon Paketi",
    collector_bundle_copy: "Premium kozmetik veya hikaye paketleri icin ayrildi.",
    misc_label: "Diger",
    misc_title: "Esnek arac rafi",
    misc_copy: "Gelecekteki etkinlik anahtarlari, gecici para birimleri veya sinirli araclar icin esnek bir alan.",
    event_key: "Etkinlik Anahtari",
    event_key_copy: "Mevsimsel erisim jetonlari icin ayrildi.",
    vault_cache: "Kasa Onbellegi",
    vault_cache_copy: "Gelecekteki donen magaza denemeleri icin ayrildi.",
    spin_intro: "Enerji, elmas veya ekstra sans icin carki cevir. Ana aksiyon merkez dugmede, odul listesi ise hizli tarama icin gorunur kalir.",
    spin_status_label: "Durum",
    spin_status_ready: "Gunluk ucretsiz carkin hazir.",
    spin_status_bonus: "Bonus cark acildi. Tekrar cevir.",
    spin_status_watch_ad: "Ucretsiz cark kullanildi. Bir tane daha icin reklam izle.",
    spin_status_done: "Bugunku tum carklar kullanildi. Yarini bekle.",
    spin_status_ad_playing: "Reklam oynatiliyor... {remaining}s",
    spin_status_ad_finished: "Reklam bitti. Bonus cark acildi.",
    spin_ready: "UCRETSIZ CARK",
    spin_used: "REKLAM IZLE",
    spin_done: "BITTI",
    spin_bonus: "BONUS",
    watch_ad: "Reklam Izle",
    reward_legend_label: "Odul rehberi",
    reward_legend_title: "Olasi oduller",
    reward_energy_1_title: "1 Enerji",
    reward_energy_1_copy: "Bir ekstra bolum icin hizli dolum.",
    reward_energy_2_title: "2 Enerji",
    reward_energy_2_copy: "Daha uzun bir oturum icin dengeli odul.",
    reward_energy_3_title: "3 Enerji",
    reward_energy_3_copy: "Yuksek degerli dolum.",
    reward_diamonds_10_title: "10 Elmas",
    reward_diamonds_10_copy: "Kucuk pazar destegi.",
    reward_diamonds_25_title: "25 Elmas",
    reward_diamonds_25_copy: "Enerji satin alimlari icin guclu deger.",
    reward_extra_spin_title: "Ekstra Cark",
    reward_extra_spin_copy: "Nadir odul; carki yeniden acar.",
    reward_empty_title: "Bos",
    reward_empty_copy: "Bu turda odul yok.",
    close: "Kapat",
    about_title: "Oak Stories Hakkinda",
    about_intro: "Icerik genislerken bile tam hissedilen yapili bir marka sayfasi.",
    site_goals_label: "Site hedefleri",
    site_goals_title: "Secim odakli kesif",
    site_goals_copy: "Oak Stories, kesif, ekonomi ve odullerin okuma akisini bozmak yerine destekledigi premium bir anlati merkezi gibi hissettirmeyi hedefler.",
    credits_label: "Ekip",
    credits_title: "Oguzhan ve Atacan tarafindan",
    credits_copy: "Bu alan kurucu biyografileri, misyon metni veya proje cikis hikayesi icin hazir.",
    social_label: "Sosyal",
    social_title: "Topluluk baglantilari",
    placeholder_label: "Yer tutucu",
    future_updates_title: "Gelecek guncellemeler",
    future_updates_copy: "Yol haritasi notlari, editorluk sureci veya uretici programi bilgileri icin ayrildi.",
    story_cover_alt: "Hikaye kapagi",
    detail_overview_label: "Ozet",
    character_showcase_label: "Karakter vitrini",
    character_showcase_note: "Tum oynanabilir karakterler baslamadan once gorunur.",
    character_showcase_hint: "Gelecekteki bilgi alanini acmak icin karta dokun.",
    character_panel_placeholder: "Yer tutucu panel",
    character_expand_aria: "Karakter panelini ac veya kapat",
    energy_cost: "{cost} Enerji gerekir",
    energy_warning_prefix: "Yeterli enerji yok. Dolum su kadar sonra",
    no_stories_match: "Su an filtrelerine uyan hikaye yok.",
    final_choice_title: "Son Secimin",
    play_again: "Tekrar Oyna",
    round_label: "Tur {round}",
    choice_alt_1: "Secim 1",
    choice_alt_2: "Secim 2",
    market_tab_energy: "Enerji",
    market_tab_boosts: "Gucler",
    market_tab_premium: "Premium",
    market_tab_misc: "Diger",
    not_enough_diamonds: "Yeterli elmas yok.",
    reward_popup_energy: "Enerji",
    reward_popup_diamonds: "Elmas",
    reward_popup_spin: "Cark",
    reward_popup_empty: "Bos",
    reward_popup_energy_gain: "+{value} Enerji",
    reward_popup_diamond_gain: "+{value} Elmas",
    reward_popup_extra_spin: "Ekstra cark acildi",
    reward_popup_empty_text: "Bu turda odul yok",
    spin_core: "CEVIR"
  }
};

let currentUILang = "en";
let filteredStories = [...stories];
let selectedStory = null;
let currentItems = [];
let nextRound = [];
let currentIndex = 0;
let activeCategory = "all";
let wheelRotation = 0;
let isSpinning = false;
let activeMarketTab = "energy";
let bonusSpinUnlocked = false;
let cardObserver = null;
const CHARACTER_ASSET_INDEX = CHARACTER_ASSET_FILES.map((path) => {
  const segments = path.split("/");
  const fileName = segments[segments.length - 1].replace(/\.[^.]+$/, "");
  const storyFolder = segments[segments.length - 2] || "";
  return {
    path,
    storyKey: normalizeAssetKey(storyFolder),
    assetKey: normalizeAssetKey(fileName)
  };
});

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getUIText(key, replacements = {}) {
  const template = UI_TEXTS[currentUILang]?.[key] || UI_TEXTS.en[key] || key;
  return Object.entries(replacements).reduce(
    (result, [token, value]) => result.replaceAll(`{${token}}`, String(value)),
    template
  );
}

function getLocalizedValue(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[currentUILang] || value.en || Object.values(value)[0] || "";
  }

  return value ?? "";
}

function getStoryTitle(story) {
  return getLocalizedValue(story?.title);
}

function getStoryDescription(story) {
  return getLocalizedValue(story?.description);
}

function getStoryOverview(story) {
  return getLocalizedValue(story?.overview);
}

function getCategoryLabel(category) {
  return getUIText(`category_${String(category).replaceAll("-", "_")}`);
}

function normalizeAssetKey(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "");
}

function levenshteinDistance(a, b) {
  const source = String(a);
  const target = String(b);
  const rows = source.length + 1;
  const cols = target.length + 1;
  const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));

  for (let i = 0; i < rows; i += 1) matrix[i][0] = i;
  for (let j = 0; j < cols; j += 1) matrix[0][j] = j;

  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = source[i - 1] === target[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[rows - 1][cols - 1];
}

function buildCharacterSearchKeys(storyKey, characterName) {
  const normalizedStory = normalizeAssetKey(storyKey);
  const normalizedName = normalizeAssetKey(characterName);
  const keys = new Set([normalizedName]);

  if (/\d/.test(characterName)) keys.add(normalizedName.replace(/^(.+?)(\d+)$/, "$1$2"));

  if (normalizedName === "you") {
    keys.add("player");
    keys.add("protagonist");
    keys.add(`player${normalizedStory}`);
    keys.add(`protagonist${normalizedStory}`);
  }

  return [...keys].filter(Boolean);
}

function createMediaPlaceholder(label, subtitle = "") {
  const title = String(label || "").trim() || "Story";
  const hint = String(subtitle || "").trim();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="920" viewBox="0 0 720 920">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#19140d" />
          <stop offset="55%" stop-color="#241b0f" />
          <stop offset="100%" stop-color="#0d1017" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="30%" r="56%">
          <stop offset="0%" stop-color="rgba(255,215,140,0.32)" />
          <stop offset="100%" stop-color="rgba(255,215,140,0)" />
        </radialGradient>
      </defs>
      <rect width="720" height="920" rx="42" fill="url(#bg)" />
      <rect x="28" y="28" width="664" height="864" rx="34" fill="none" stroke="rgba(255,222,168,0.18)" stroke-width="2" />
      <circle cx="360" cy="280" r="180" fill="url(#glow)" />
      <text x="360" y="452" text-anchor="middle" fill="#f7e6bf" font-size="56" font-weight="700" font-family="Cinzel, serif">${escapeHtml(title)}</text>
      <text x="360" y="520" text-anchor="middle" fill="#aa9f8a" font-size="24" font-weight="600" font-family="Manrope, sans-serif">${escapeHtml(hint)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createStoryCoverPlaceholder(title) {
  return createMediaPlaceholder(title, getUIText("story_cover_alt"));
}

function createCharacterPlaceholder(characterName) {
  return createMediaPlaceholder(characterName, getUIText("character_panel_placeholder"));
}

function resolveCharacterImage(storyKey, characterName) {
  const normalizedStory = normalizeAssetKey(storyKey);
  const searchKeys = buildCharacterSearchKeys(storyKey, characterName);
  let bestMatch = null;

  CHARACTER_ASSET_INDEX.forEach((asset) => {
    if (asset.storyKey !== normalizedStory) return;

    searchKeys.forEach((key) => {
      const distance = levenshteinDistance(key, asset.assetKey);
      const exactBonus = key === asset.assetKey ? -3 : 0;
      const combinedBonus = asset.assetKey === `${key}${normalizedStory}` ? -2 : 0;
      const partialBonus = asset.assetKey.includes(key) || key.includes(asset.assetKey) ? -0.5 : 0;
      const score = distance + exactBonus + combinedBonus + partialBonus;

      if (!bestMatch || score < bestMatch.score) {
        bestMatch = { score, path: asset.path };
      }
    });
  });

  if (bestMatch && bestMatch.score <= 2.5) return bestMatch.path;
  return createCharacterPlaceholder(characterName);
}

function createImageMarkup(src, alt, className, fallbackSrc) {
  return `<img class="${escapeHtml(className)}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" data-fallback-src="${escapeHtml(fallbackSrc)}">`;
}

function bindFallbackImages(scope = document) {
  scope.querySelectorAll("img[data-fallback-src]").forEach((img) => {
    if (img.dataset.fallbackBound === "true") return;
    img.dataset.fallbackBound = "true";
    img.addEventListener("error", () => {
      const fallbackSrc = img.dataset.fallbackSrc;
      if (!fallbackSrc || img.src === fallbackSrc) return;
      img.src = fallbackSrc;
      img.closest(".character-card")?.classList.add("character-card-placeholder");
    });
  });
}

function getCharacterGridMinWidth(count) {
  if (count <= 4) return 220;
  if (count <= 7) return 176;
  return 148;
}

function sortStoriesByLikes() {
  stories.sort((a, b) => b.likes - a.likes);
}

function normalizeLikePayload(payload) {
  if (Array.isArray(payload)) {
    return Object.fromEntries(payload.map((item) => [item.key, Number(item.likes)]));
  }

  if (payload && Array.isArray(payload.stories)) {
    return Object.fromEntries(payload.stories.map((item) => [item.key, Number(item.likes)]));
  }

  if (payload && typeof payload === "object") {
    return Object.fromEntries(
      Object.entries(payload).map(([key, value]) => [key, Number(typeof value === "object" ? value.likes : value)])
    );
  }

  return {};
}

async function loadStoryLikes() {
  for (const endpoint of LIKE_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) continue;

      const payload = await response.json();
      const likeMap = normalizeLikePayload(payload);
      let applied = false;

      stories.forEach((story) => {
        if (Number.isFinite(likeMap[story.key])) {
          story.likes = likeMap[story.key];
          applied = true;
        }
      });

      if (applied) {
        sortStoriesByLikes();
        applyFilters();
        renderSpotlight();
        return;
      }
    } catch (error) {
      console.warn("Like source unavailable:", endpoint, error);
    }
  }

  stories.forEach((story) => {
    story.likes = story.seedLikes;
  });
  sortStoriesByLikes();
  applyFilters();
  renderSpotlight();
}

function getEnergyData() {
  const energy = parseInt(localStorage.getItem("oak_energy") ?? String(MAX_ENERGY), 10);
  const lastTime = parseInt(localStorage.getItem("oak_last_energy") ?? String(Date.now()), 10);
  return { energy, lastTime };
}

function computeCurrentEnergy() {
  let { energy, lastTime } = getEnergyData();

  if (energy < MAX_ENERGY) {
    const elapsed = Date.now() - lastTime;
    const gained = Math.floor(elapsed / ENERGY_REGEN_MS);
    if (gained > 0) {
      energy = Math.min(MAX_ENERGY, energy + gained);
      lastTime += gained * ENERGY_REGEN_MS;
      localStorage.setItem("oak_energy", String(energy));
      localStorage.setItem("oak_last_energy", String(lastTime));
    }
  }

  return { energy, lastTime };
}

function setEnergy(value) {
  localStorage.setItem("oak_energy", String(Math.max(0, Math.min(MAX_ENERGY, value))));
  localStorage.setItem("oak_last_energy", String(Date.now()));
}

function spendEnergy(amount) {
  const { energy } = computeCurrentEnergy();
  if (energy < amount) return false;
  setEnergy(energy - amount);
  updateResourceUI();
  return true;
}

function getDiamonds() {
  return parseInt(localStorage.getItem("oak_diamonds") ?? "0", 10);
}

function setDiamonds(value) {
  localStorage.setItem("oak_diamonds", String(Math.max(0, value)));
  updateResourceUI();
}

function addDiamonds(amount) {
  setDiamonds(getDiamonds() + amount);
}

function updateResourceUI() {
  const { energy } = computeCurrentEnergy();
  const diamonds = getDiamonds();

  const headerEnergy = document.getElementById("header-energy-count");
  const diamondCount = document.getElementById("diamond-count");
  const marketDiamond = document.getElementById("market-diamond-count");
  const homeDiamond = document.getElementById("home-diamond-count");

  if (headerEnergy) headerEnergy.textContent = `${energy}/${MAX_ENERGY}`;
  if (diamondCount) diamondCount.textContent = String(diamonds);
  if (marketDiamond) marketDiamond.textContent = String(diamonds);
  if (homeDiamond) homeDiamond.textContent = String(diamonds);
}

function startEnergyTimer() {
  setInterval(() => {
    computeCurrentEnergy();
    updateResourceUI();
    updateDetailEnergyCost(selectedStory?.key);
  }, 1000);
}

function updateDetailEnergyCost(storyKey) {
  if (!storyKey) return;

  const cost = STORY_ENERGY_COST[storyKey] ?? 3;
  const { energy, lastTime } = computeCurrentEnergy();
  const costText = document.getElementById("energy-cost-text");
  const warning = document.getElementById("energy-warning");
  const playBtn = document.getElementById("play-btn");

  if (costText) costText.textContent = getUIText("energy_cost", { cost });

  if (energy < cost) {
    const needed = cost - energy;
    const remaining = needed * ENERGY_REGEN_MS - ((Date.now() - lastTime) % ENERGY_REGEN_MS);
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    const warningTimer = document.getElementById("warning-timer");
    const warningPrefix = document.getElementById("warning-prefix");

    if (warning) warning.classList.remove("hidden");
    if (warningPrefix) warningPrefix.textContent = getUIText("energy_warning_prefix");
    if (warningTimer) warningTimer.textContent = `${mins}m ${secs}s`;
    if (playBtn) playBtn.disabled = true;
    return;
  }

  if (warning) warning.classList.add("hidden");
  if (playBtn) playBtn.disabled = false;
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getSpinCount() {
  const today = getTodayStr();
  const saved = localStorage.getItem("oak_last_spin");

  if (saved !== today) {
    localStorage.setItem("oak_last_spin", today);
    localStorage.setItem("oak_spin_count", "0");
    return 0;
  }

  return parseInt(localStorage.getItem("oak_spin_count") ?? "0", 10);
}

function incrementSpin() {
  localStorage.setItem("oak_spin_count", String(getSpinCount() + 1));
}

function updateSpinUI() {
  const count = getSpinCount();
  const spinButton = document.getElementById("spin-core-btn");
  const adButton = document.getElementById("watch-ad-btn");
  const statusEl = document.getElementById("spin-status");
  const badgeEl = document.getElementById("spin-ready-label");
  const homeBadge = document.getElementById("spin-badge");

  if (!spinButton || !adButton || !statusEl || !badgeEl || !homeBadge) return;

  if (count === 0) {
    bonusSpinUnlocked = false;
    spinButton.disabled = false;
    adButton.classList.add("hidden");
    statusEl.textContent = getUIText("spin_status_ready");
    badgeEl.textContent = getUIText("spin_ready");
    homeBadge.textContent = getUIText("spin_ready");
  } else if (count < MAX_SPINS_FREE + MAX_SPINS_AD && bonusSpinUnlocked) {
    spinButton.disabled = false;
    adButton.classList.add("hidden");
    statusEl.textContent = getUIText("spin_status_bonus");
    badgeEl.textContent = getUIText("spin_bonus");
    homeBadge.textContent = getUIText("spin_bonus");
  } else if (count < MAX_SPINS_FREE + MAX_SPINS_AD) {
    spinButton.disabled = true;
    adButton.classList.remove("hidden");
    adButton.disabled = false;
    statusEl.textContent = getUIText("spin_status_watch_ad");
    badgeEl.textContent = getUIText("spin_used");
    homeBadge.textContent = getUIText("spin_used");
  } else {
    spinButton.disabled = true;
    adButton.classList.add("hidden");
    statusEl.textContent = getUIText("spin_status_done");
    badgeEl.textContent = getUIText("spin_done");
    homeBadge.textContent = getUIText("spin_done");
  }
}

function drawWheel(rotation) {
  const canvas = document.getElementById("spin-wheel");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cx = size / 2;
  const cy = size / 2;
  const r = 208;
  const arc = (Math.PI * 2) / WHEEL_SEGMENTS.length;

  ctx.clearRect(0, 0, size, size);

  ctx.beginPath();
  ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
  const outerGlow = ctx.createRadialGradient(cx, cy, r - 40, cx, cy, r + 28);
  outerGlow.addColorStop(0, "rgba(255, 194, 84, 0.04)");
  outerGlow.addColorStop(0.72, "rgba(255, 194, 84, 0.28)");
  outerGlow.addColorStop(1, "rgba(255, 194, 84, 0)");
  ctx.fillStyle = outerGlow;
  ctx.fill();

  WHEEL_SEGMENTS.forEach((segment, index) => {
    const start = rotation + index * arc - Math.PI / 2;
    const end = start + arc;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = segment.color;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 216, 148, 0.26)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f7eddc";
    ctx.font = "700 20px Manrope";
    ctx.fillText(getUIText(segment.labelKey), r - 22, 8);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 206, 103, 0.82)";
  ctx.lineWidth = 8;
  ctx.shadowColor = "rgba(255, 196, 92, 0.36)";
  ctx.shadowBlur = 24;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.arc(cx, cy, 58, 0, Math.PI * 2);
  const centerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 58);
  centerGradient.addColorStop(0, "#ffe29a");
  centerGradient.addColorStop(1, "#d08c31");
  ctx.fillStyle = centerGradient;
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 241, 212, 0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#171105";
  ctx.font = "700 22px Cinzel";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(getUIText("spin_core"), cx, cy);
}

function doSpin() {
  if (isSpinning) return;

  const count = getSpinCount();
  if (count >= MAX_SPINS_FREE + MAX_SPINS_AD) return;

  isSpinning = true;
  bonusSpinUnlocked = false;
  const spinButton = document.getElementById("spin-core-btn");
  if (spinButton) spinButton.disabled = true;

  const chosenIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
  const arc = (Math.PI * 2) / WHEEL_SEGMENTS.length;
  const targetAngle = -(chosenIndex * arc + arc / 2);
  const spins = 7 + Math.random() * 3;
  const finalRotation = targetAngle + spins * Math.PI * 2;
  const startRotation = wheelRotation;
  const duration = 4200;
  const startTime = performance.now();

  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    wheelRotation = startRotation + (finalRotation - startRotation) * eased;
    drawWheel(wheelRotation);

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    wheelRotation = finalRotation % (Math.PI * 2);
    isSpinning = false;
    incrementSpin();
    applySpinReward(WHEEL_SEGMENTS[chosenIndex]);
    updateSpinUI();
  }

  requestAnimationFrame(animate);
}

function watchAd() {
  const adButton = document.getElementById("watch-ad-btn");
  const statusEl = document.getElementById("spin-status");
  const spinButton = document.getElementById("spin-core-btn");

  if (!adButton || !statusEl || !spinButton) return;

  adButton.disabled = true;
  statusEl.textContent = getUIText("spin_status_ad_playing", { remaining: 5 });
  let remaining = 5;

  const interval = setInterval(() => {
    remaining -= 1;
    statusEl.textContent = getUIText("spin_status_ad_playing", { remaining });

    if (remaining <= 0) {
      clearInterval(interval);
      statusEl.textContent = getUIText("spin_status_ad_finished");
      bonusSpinUnlocked = true;
      spinButton.disabled = false;
      adButton.classList.add("hidden");
    }
  }, 1000);
}

function applySpinReward(segment) {
  const { type, val } = segment.reward;
  let icon = "";
  let text = "";

  if (type === "energy") {
    const { energy } = computeCurrentEnergy();
    setEnergy(Math.min(MAX_ENERGY, energy + val));
    icon = getUIText("reward_popup_energy");
    text = getUIText("reward_popup_energy_gain", { value: val });
  } else if (type === "diamond") {
    addDiamonds(val);
    icon = getUIText("reward_popup_diamonds");
    text = getUIText("reward_popup_diamond_gain", { value: val });
  } else if (type === "spin") {
    localStorage.setItem("oak_spin_count", String(Math.max(0, getSpinCount() - 1)));
    icon = getUIText("reward_popup_spin");
    text = getUIText("reward_popup_extra_spin");
  } else {
    icon = getUIText("reward_popup_empty");
    text = getUIText("reward_popup_empty_text");
  }

  updateResourceUI();
  showWinPopup(icon, text);
}

function showWinPopup(icon, text) {
  const popup = document.getElementById("win-popup");
  const iconEl = document.getElementById("win-icon");
  const textEl = document.getElementById("win-text");
  if (!popup || !iconEl || !textEl) return;

  iconEl.textContent = icon;
  textEl.textContent = text;
  popup.classList.remove("hidden");
}

function closeWinPopup() {
  const popup = document.getElementById("win-popup");
  if (popup) popup.classList.add("hidden");
}

function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = getUIText(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = getUIText(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", getUIText(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.textContent = getCategoryLabel(button.dataset.category);
  });

  document.querySelectorAll(".market-tab").forEach((button) => {
    button.textContent = getUIText(`market_tab_${button.dataset.marketTab}`);
  });
}

function applyUILang() {
  document.documentElement.lang = currentUILang;
  document.title = "Oak Stories";
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = getUIText("search_placeholder");

  document.querySelectorAll(".lang-pill").forEach((button) => {
    button.classList.toggle("active-lang", button.textContent.toLowerCase() === currentUILang);
  });

  applyStaticTranslations();
  renderSpotlight();
  applyFilters();
  renderComingSoon();
  updateSpinUI();
  drawWheel(wheelRotation);
  renderSelectedStoryDetail();
  updateDetailEnergyCost(selectedStory?.key);
  updateRoundLabel();
}

function setUILang(lang) {
  currentUILang = lang;
  localStorage.setItem("oak_ui_lang", lang);
  applyUILang();
}

function syncActiveNav(screenId) {
  document.querySelectorAll(".top-nav-link").forEach((button) => {
    button.classList.toggle("active-nav", button.dataset.target === screenId);
  });
}

function showScreen(screenId) {
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  const page = document.getElementById(screenId);
  if (page) page.classList.add("active");
  syncActiveNav(screenId);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSpinScreen() {
  showScreen("spin-screen");
  drawWheel(wheelRotation);
  updateSpinUI();
}

function openShopModal() {
  showScreen("market-screen");
  setMarketTab(activeMarketTab);
  updateResourceUI();
}

function setMarketTab(tab) {
  activeMarketTab = tab;
  document.querySelectorAll(".market-tab").forEach((button) => {
    button.classList.toggle("active-market-tab", button.dataset.marketTab === tab);
  });

  document.querySelectorAll(".market-group").forEach((group) => {
    group.classList.toggle("active-market-group", group.dataset.marketGroup === tab);
  });
}

function renderSpotlight() {
  const card = document.getElementById("spotlight-card");
  if (!card || stories.length === 0) return;

  const story = stories[0];
  const title = getStoryTitle(story);
  const description = getStoryDescription(story);
  const coverFallback = createStoryCoverPlaceholder(title);
  card.innerHTML = `
    ${createImageMarkup(story.cover, title, "spotlight-cover", coverFallback)}
    <div class="spotlight-overlay">
      <div class="spotlight-meta">
        <span class="panel-label">${escapeHtml(getUIText("spotlight_label"))}</span>
        <span class="story-likes">${story.likes} ${escapeHtml(getUIText("likes_suffix"))}</span>
      </div>
      <h2 class="spotlight-title">${escapeHtml(title)}</h2>
      <p class="spotlight-desc">${escapeHtml(description)}</p>
      <div class="spotlight-meta">
        <span class="story-tag">${escapeHtml(getCategoryLabel(story.category))}</span>
        <button class="story-action-button" type="button" onclick="openStory('${story.key}')">${escapeHtml(getUIText("spotlight_action"))}</button>
      </div>
    </div>
  `;
  bindFallbackImages(card);
}

function renderStories(data = filteredStories) {
  const grid = document.getElementById("story-grid");
  if (!grid) return;

  if (data.length === 0) {
    grid.innerHTML = `<p class="empty-text">${escapeHtml(getUIText("no_stories_match"))}</p>`;
    return;
  }

  grid.innerHTML = data.map((story) => `
    <article class="story-card">
      ${createImageMarkup(story.cover, getStoryTitle(story), "", createStoryCoverPlaceholder(getStoryTitle(story)))}
      <div class="story-overlay">
        <span class="story-tag">${escapeHtml(getCategoryLabel(story.category))}</span>
        <h3>${escapeHtml(getStoryTitle(story))}</h3>
        <p>${escapeHtml(getStoryDescription(story))}</p>
        <div class="story-footer">
          <span class="story-likes">${story.likes} ${escapeHtml(getUIText("likes_suffix"))}</span>
          <button class="story-action-button" type="button" onclick="openStory('${story.key}')">${escapeHtml(getUIText("open_story"))}</button>
        </div>
      </div>
    </article>
  `).join("");
  bindFallbackImages(grid);
  observeAnimatedCards();
}

function renderComingSoon() {
  const grid = document.getElementById("coming-grid");
  if (!grid) return;

  grid.innerHTML = comingSoonItems.map((item) => `
    <article class="coming-card">
      <div class="blurred-art" aria-hidden="true"></div>
      <span class="panel-label">${escapeHtml(getLocalizedValue(item.badge))}</span>
      <h3>${escapeHtml(getLocalizedValue(item.title))}</h3>
      <p>${escapeHtml(getLocalizedValue(item.detail))}</p>
      <div class="story-footer">
        <span class="locked-chip">${escapeHtml(getUIText("locked"))}</span>
        <span class="countdown">${escapeHtml(getLocalizedValue(item.status))}</span>
      </div>
    </article>
  `).join("");
  observeAnimatedCards();
}

function filterByCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.classList.toggle("active-chip", button.dataset.category === category);
  });
  applyFilters();
}

function filterStories() {
  applyFilters();
}

function applyFilters() {
  const query = (document.getElementById("search-input")?.value || "").trim().toLowerCase();

  filteredStories = stories.filter((story) => {
    const matchesCategory = activeCategory === "all" || story.category === activeCategory;
    const matchesSearch =
      getStoryTitle(story).toLowerCase().includes(query) ||
      getStoryDescription(story).toLowerCase().includes(query) ||
      getCategoryLabel(story.category).toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderStories(filteredStories);
}

function openStory(storyKey) {
  selectedStory = stories.find((story) => story.key === storyKey);
  if (!selectedStory) return;

  renderSelectedStoryDetail();
  showScreen("story-detail-screen");
  updateDetailEnergyCost(storyKey);
}

function renderSelectedStoryDetail() {
  if (!selectedStory) return;

  const detailImage = document.getElementById("detail-image");
  const detailTitle = document.getElementById("detail-title");
  const detailDescription = document.getElementById("detail-description");
  const detailCategory = document.getElementById("detail-category");
  const detailOverview = document.getElementById("detail-overview");
  const detailLikes = document.getElementById("detail-likes");
  const charactersEl = document.getElementById("detail-characters");
  const characterNote = document.getElementById("detail-characters-note");
  const playBtn = document.getElementById("play-btn");
  const storyTitle = getStoryTitle(selectedStory);
  const storyDescription = getStoryDescription(selectedStory);
  const storyOverview = getStoryOverview(selectedStory) || storyDescription;
  const characterCount = selectedStory.characters?.length || 0;
  const gridMinWidth = getCharacterGridMinWidth(characterCount);

  if (detailImage) {
    detailImage.src = selectedStory.cover;
    detailImage.alt = storyTitle;
    detailImage.dataset.fallbackSrc = createStoryCoverPlaceholder(storyTitle);
  }
  if (detailTitle) detailTitle.textContent = storyTitle;
  if (detailDescription) detailDescription.textContent = storyDescription;
  if (detailCategory) detailCategory.textContent = getCategoryLabel(selectedStory.category);
  if (detailOverview) detailOverview.textContent = storyOverview;
  if (detailLikes) detailLikes.textContent = `${selectedStory.likes} ${getUIText("likes_suffix")}`;
  if (characterNote) characterNote.textContent = getUIText("character_showcase_note");
  if (playBtn) playBtn.textContent = getUIText("play_story");

  if (charactersEl) {
    charactersEl.style.setProperty("--character-card-min", `${gridMinWidth}px`);
    charactersEl.dataset.characterCount = String(characterCount);
    charactersEl.dataset.characterDensity =
      characterCount <= 4 ? "spacious" : characterCount <= 7 ? "balanced" : "compact";
    charactersEl.innerHTML = (selectedStory.characters || []).map((character) => {
      const imageSrc = resolveCharacterImage(selectedStory.key, character.name);
      const fallbackSrc = createCharacterPlaceholder(character.name);
      return `
      <article class="character-card">
        <div class="character-portrait-shell">
          ${createImageMarkup(imageSrc, character.name, "character-portrait", fallbackSrc)}
        </div>
        <div class="character-copy">
          <div class="character-card-head">
            <h3>${escapeHtml(character.name)}</h3>
            <button class="character-toggle" type="button" aria-expanded="false" aria-label="${escapeHtml(getUIText("character_expand_aria"))}" onclick="toggleCharacterAccordion(this)">
              <span class="character-toggle-icon">+</span>
            </button>
          </div>
          <div class="character-panel" hidden>
            <div class="character-panel-placeholder">${escapeHtml(getUIText("character_panel_placeholder"))}</div>
          </div>
        </div>
      </article>
    `;
    }).join("");
    bindFallbackImages(charactersEl);
  }

  bindFallbackImages(document.getElementById("story-detail-screen") || document);
}

function toggleCharacterAccordion(button) {
  const card = button.closest(".character-card");
  const panel = card?.querySelector(".character-panel");
  const icon = button.querySelector(".character-toggle-icon");
  if (!card || !panel || !icon) return;

  const shouldOpen = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(shouldOpen));
  panel.hidden = !shouldOpen;
  card.classList.toggle("character-card-open", shouldOpen);
  icon.textContent = shouldOpen ? "-" : "+";
}

function goHome() {
  showScreen("home-screen");
}

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getRandomEightItems(items) {
  return shuffleArray(items).slice(0, 8);
}

function createItemCover(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a1e27" />
          <stop offset="100%" stop-color="#0d0d0b" />
        </linearGradient>
      </defs>
      <rect width="700" height="700" rx="42" fill="url(#bg)" />
      <circle cx="350" cy="230" r="124" fill="rgba(255,209,122,0.08)" />
      <text x="350" y="420" text-anchor="middle" fill="#f8ead1" font-size="56" font-weight="700" font-family="Arial">${escapeHtml(name)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function startGame() {
  if (!selectedStory) return;

  const cost = STORY_ENERGY_COST[selectedStory.key] ?? 3;
  if (!spendEnergy(cost)) {
    updateDetailEnergyCost(selectedStory.key);
    return;
  }

  if (selectedStory.type === "branch") {
    if (selectedStory.key === "loop-2359") window.location.href = "23_59story/story.html";
    if (selectedStory.key === "signal-zero") window.location.href = "signal_zero/story.html";
    if (selectedStory.key === "ember-crown") window.location.href = "ember_crown/story.html";
    if (selectedStory.key === "clockwork-heist") window.location.href = "clockwork_heist/story.html";
    if (selectedStory.key === "dead-signal") window.location.href = "dead-signal/story.html";
    return;
  }

  currentItems = getRandomEightItems(selectedStory.items);
  currentItems = shuffleArray(currentItems);
  nextRound = [];
  currentIndex = 0;
  showScreen("match-screen");
  showMatch();
}

function showMatch() {
  const item1 = currentItems[currentIndex];
  const item2 = currentItems[currentIndex + 1];
  if (!item1 || !item2) return;

  updateRoundLabel();
  document.getElementById("img1").src = item1.image || createItemCover(item1.name);
  document.getElementById("img2").src = item2.image || createItemCover(item2.name);
  document.getElementById("img1").alt = getUIText("choice_alt_1");
  document.getElementById("img2").alt = getUIText("choice_alt_2");
  document.getElementById("name1").textContent = item1.name;
  document.getElementById("name2").textContent = item2.name;
}

function updateRoundLabel() {
  const roundTitle = document.getElementById("round-title");
  if (!roundTitle || currentItems.length === 0) return;
  roundTitle.textContent = getUIText("round_label", { round: Math.floor(currentIndex / 2) + 1 });
}

function selectWinner(index) {
  const winner = currentItems[currentIndex + index];
  nextRound.push(winner);
  currentIndex += 2;

  if (currentIndex >= currentItems.length) {
    if (nextRound.length === 1) {
      showResult(nextRound[0]);
      return;
    }

    currentItems = shuffleArray(nextRound);
    nextRound = [];
    currentIndex = 0;
  }

  showMatch();
}

function showResult(winner) {
  document.getElementById("winner-img").src = winner.image || createItemCover(winner.name);
  document.getElementById("winner-name").textContent = winner.name;
  showScreen("result-screen");
}

function playAgain() {
  if (!selectedStory) return;
  openStory(selectedStory.key);
}

function buyEnergyWithDiamonds(energyAmount, diamondCost) {
  const diamonds = getDiamonds();
  if (diamonds < diamondCost) {
    alert(getUIText("not_enough_diamonds"));
    return;
  }

  const { energy } = computeCurrentEnergy();
  setDiamonds(diamonds - diamondCost);
  setEnergy(Math.min(MAX_ENERGY, energy + energyAmount));
  updateResourceUI();
}

function observeAnimatedCards() {
  if (!cardObserver) {
    cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.08 });
  }

  document.querySelectorAll(".story-card, .coming-card, .store-card, .about-card").forEach((element, index) => {
    if (element.dataset.observed === "true") return;
    element.dataset.observed = "true";
    element.style.transitionDelay = `${index * 30}ms`;
    cardObserver.observe(element);
  });
}

function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = Array.from({ length: Math.floor((width * height) / 18000) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.1 + 0.5,
      speedX: (Math.random() - 0.5) * 0.22,
      speedY: (Math.random() - 0.5) * 0.22,
      hue: Math.random() > 0.45 ? "255,201,102" : "107,215,255",
      alpha: Math.random() * 0.5 + 0.12
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${particle.hue}, ${particle.alpha})`;
      ctx.fill();
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function initCursor() {
  const cursor = document.querySelector(".cursor-shell");
  if (!cursor) return;

  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!finePointerQuery.matches || reducedMotionQuery.matches) return;

  const interactiveSelector = [
    "button",
    "a",
    "input",
    "textarea",
    "select",
    "label",
    "[role='button']",
    ".story-card",
    ".store-card",
    ".choice-card"
  ].join(", ");

  let targetX = -120;
  let targetY = -120;
  let currentX = -120;
  let currentY = -120;
  let clickTimer = null;

  document.documentElement.classList.add("cursor-enabled");

  const setHoverState = (target) => {
    cursor.classList.toggle("is-hovering", Boolean(target?.closest(interactiveSelector)));
  };

  const triggerClickPulse = () => {
    cursor.classList.remove("is-clicking");
    window.clearTimeout(clickTimer);
    void cursor.offsetWidth;
    cursor.classList.add("is-clicking");
    clickTimer = window.setTimeout(() => {
      cursor.classList.remove("is-clicking");
    }, 190);
  };

  const revealCursor = () => {
    cursor.classList.add("is-visible");
  };

  const hideCursor = () => {
    cursor.classList.remove("is-visible", "is-hovering", "is-pressing");
  };

  const handlePointerMove = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    targetX = event.clientX;
    targetY = event.clientY;
    revealCursor();
    setHoverState(event.target);
  };

  document.addEventListener("pointermove", handlePointerMove);
  document.addEventListener("pointerover", (event) => setHoverState(event.target));
  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    cursor.classList.add("is-pressing");
    triggerClickPulse();
  });
  document.addEventListener("pointerup", () => cursor.classList.remove("is-pressing"));
  document.addEventListener("pointercancel", () => cursor.classList.remove("is-pressing"));
  document.documentElement.addEventListener("pointerleave", hideCursor);
  window.addEventListener("blur", hideCursor);

  function animateCursor() {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

document.addEventListener("DOMContentLoaded", async () => {
  const savedLang = localStorage.getItem("oak_ui_lang");
  if (savedLang && UI_TEXTS[savedLang]) currentUILang = savedLang;
  sortStoriesByLikes();
  filteredStories = [...stories];
  updateResourceUI();
  startEnergyTimer();
  initParticles();
  initCursor();
  renderSpotlight();
  renderStories(filteredStories);
  renderComingSoon();
  drawWheel(wheelRotation);
  updateSpinUI();
  setMarketTab(activeMarketTab);
  applyUILang();
  syncActiveNav("home-screen");
  observeAnimatedCards();
  await loadStoryLikes();
  observeAnimatedCards();
});
