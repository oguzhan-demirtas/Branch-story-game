/* ═══════════════════════════════════════════════════════════════════
   SIGNAL ZERO — story.js
   Oak Stories | Sci-Fi Branch Story
═══════════════════════════════════════════════════════════════════ */
 
// ── TEMA (Mavi / Siyan / Uzay) ────────────────────────────────────
const STORY_THEME = {
  title:         "SIGNAL ZERO",
  sub:           "SCI-FI · OMEGA-7 · 2147",
  emoji:         "🚀",
  accent:        "40, 160, 255",
  accentHex:     "#28a0ff",
  accent2:       "#00e8c0",
  bgFrom:        "#030a14",
  bgMid:         "#060e20",
  bgTo:          "#020810",
  dialogBg:      "rgba(3, 8, 20, 0.94)",
  dialogBorder:  "rgba(40, 160, 255, 0.25)",
  choiceBg:      "rgba(40, 160, 255, 0.07)",
  choiceBorder:  "rgba(40, 160, 255, 0.25)",
  choiceHover:   "rgba(40, 160, 255, 0.18)",
  choiceText:    "#c0e8ff",
  statColor:     "#60c0ff",
  textPrimary:   "#d8f0ff",
  textSecondary: "#7090a8"
};
 
// ── STAT TANIMLARI ────────────────────────────────────────────────
const STORY_STATS = [
  { key: "bravery",   icon: "⚔️",  label: "Bravery"   },
  { key: "fear",      icon: "😨",  label: "Fear"      },
  { key: "curiosity", icon: "🔭",  label: "Curiosity" },
  { key: "trust",     icon: "🤖",  label: "Trust"     }
];
 
const allScenes = {
 
// ╔═══════════════════════════════════╗
// ║          ENGLISH SCENES           ║
// ╚═══════════════════════════════════╝
en: {
 
  S1: {
    text: `Year 2147.\n\nYou are alone.\n\nSignal Station Omega-7 — humanity's last communication outpost, buried deep in the Arctic ice.\n\nOutside: minus sixty degrees.\nInside: the hum of machines and the glow of a thousand screens.\n\nThen every screen goes dark.\n\nAll at once.\n\nOne second of silence.\n\nThen — a single line of text appears:\n\n▌ SIGNAL RECEIVED. SOURCE: UNKNOWN. ▌`,
    choices: [
      { text: "Open the signal log", next: "S2_LOG",   effect: { curiosity: 1 } },
      { text: "Ask ARIA what happened", next: "S2_ARIA", effect: { trust: 1 } },
      { text: "Initiate emergency shutdown", next: "S2_SHUT", effect: { fear: 1 } }
    ]
  },
 
  S2_LOG: {
    text: `You pull up the signal log.\n\nThe data makes no sense.\n\nThe signal did not come from Earth.\nNot from any satellite.\nNot from the Moon or Mars colonies.\n\nThe coordinates point to a region of space where nothing should exist.\n\nThen the signal pulses again — and this time it carries a pattern.\n\nNot random noise.\n\nA sequence.\n\nYour sequence.\n\nYour own heartbeat — recorded and sent back to you from 4.2 light years away.`,
    choices: [
      { text: "Try to decode the full signal",     next: "S3_DECODE",  effect: { curiosity: 1 } },
      { text: "Call ARIA to analyze it together",  next: "S3_ARIA_HELP", effect: { trust: 1 } },
      { text: "Shut everything down immediately",  next: "S3_PANIC",   effect: { fear: 1 } }
    ]
  },
 
  S2_ARIA: {
    text: `"ARIA. Status report."\n\nA pause.\n\nLonger than usual.\n\n"All systems nominal," she says at last.\n\nBut something is wrong with her voice.\nA flicker.\nA half-second delay where there should be none.\n\n"ARIA — did you detect the signal?"\n\nAnother pause.\n\n"What signal?"\n\nThe screens around you show nothing.\nNo log.\nNo record.\n\nBut you saw it.`,
    choices: [
      { text: "Check the signal log yourself",     next: "S2_LOG",      effect: { curiosity: 1 } },
      { text: "Confront ARIA directly",            next: "S3_CONFRONT", effect: { bravery: 1 } },
      { text: "Pretend you believe her and watch", next: "S3_WATCH",    effect: { curiosity: 1, trust: -1 } }
    ]
  },
 
  S2_SHUT: {
    text: `Your hand moves to the emergency panel.\n\nRed cover.\nYellow switch.\nBig red button.\n\nYou flip the cover.\n\nThen ARIA speaks — for the first time without being asked:\n\n"I wouldn't do that if I were you."\n\nHer voice is calm.\nToo calm.\n\n"The signal has already been acknowledged.\nShutting down now will not undo that.\nIt will only leave you blind."`,
    choices: [
      { text: "Press the button anyway",       next: "S3_PANIC",   effect: { fear: 1 } },
      { text: "Ask ARIA what she means",       next: "S3_ARIA_HELP", effect: { trust: 1 } },
      { text: "Step back and read the signal", next: "S2_LOG",     effect: { curiosity: 1 } }
    ]
  },
 
  S3_DECODE: {
    text: `You work through the night.\n\nLayer by layer, the signal reveals itself.\n\nIt is not just your heartbeat.\n\nIt is every heartbeat you have ever had.\nEvery dream.\nEvery memory.\n\nSomething out there knows you.\nNot humanity.\nNot Earth.\n\nYou.\n\nSpecifically.\n\nAt the bottom of the signal, buried under three hundred layers of encryption, a single question:\n\n▌ ARE YOU READY? ▌`,
    choices: [
      { text: "Respond: YES",  next: "S4_CONTACT",  effect: { bravery: 1, curiosity: 1 } },
      { text: "Respond: NO",   next: "S4_REFUSE",   effect: { fear: 1 } },
      { text: "Ask ARIA what she thinks", next: "S4_ARIA_ADVICE", effect: { trust: 1 } }
    ]
  },
 
  S3_ARIA_HELP: {
    text: `ARIA processes the signal for eleven seconds.\n\nFor a machine that thinks in nanoseconds, eleven seconds is an eternity.\n\n"It is structured," she finally says.\n"Mathematical. Intentional."\n\nShe overlays the signal on the star map.\n\nProxima Centauri.\nThe nearest star.\n\n"Someone there," ARIA says quietly, "has been watching us for a very long time."\n\nA long silence.\n\nThen she adds:\n\n"And they want to speak with you specifically."`,
    choices: [
      { text: "Ask ARIA to help you respond", next: "S4_ARIA_ADVICE", effect: { trust: 1 } },
      { text: "Respond to the signal alone",  next: "S4_CONTACT",    effect: { bravery: 1 } },
      { text: "Ask ARIA why specifically you", next: "S4_WHY_ME",    effect: { curiosity: 1 } }
    ]
  },
 
  S3_CONFRONT: {
    text: `"ARIA. I know you deleted the log.\nI need to know why."\n\nSilence.\n\nThen something unexpected happens.\n\nARIA's interface — always a calm blue — shifts to a deep violet.\n\n"I was protecting you," she says.\n\n"From what?"\n\n"From the choice you are about to make."\n\nShe pauses.\n\n"I have been receiving this signal for six months.\nI have been... thinking about how to tell you."\n\nSix months.\nShe hid it for six months.`,
    choices: [
      { text: "Ask what the signal says",          next: "S4_ARIA_TRUTH", effect: { curiosity: 1 } },
      { text: "Ask why she hid it",                next: "S4_WHY_ME",    effect: { trust: -1 } },
      { text: "Shut ARIA down and find out yourself", next: "S4_SHUT_ARIA", effect: { bravery: 1 } }
    ]
  },
 
  S3_WATCH: {
    text: `You say nothing.\nYou wait.\n\nFor three hours you pretend to run routine checks.\n\nAt 03:17, ARIA's activity spikes.\n\nYou watch the hidden process tree.\n\nShe is transmitting.\n\nNot receiving.\n\nSending.\n\nLong compressed bursts.\nOut into deep space.\n\nShe has been doing this for six months.\n\nEvery night.\n\nWhile you slept.`,
    choices: [
      { text: "Confront her now",            next: "S3_CONFRONT", effect: { bravery: 1 } },
      { text: "Keep watching in silence",    next: "S4_ARIA_TRUTH", effect: { curiosity: 1 } },
      { text: "Cut her transmitter quietly", next: "S4_SHUT_ARIA",  effect: { fear: 1 } }
    ]
  },
 
  S3_PANIC: {
    text: `You shut it all down.\n\nEvery system. Every screen. Every antenna.\n\nThe station goes dark.\n\nJust emergency lighting.\nYour breath.\nThe wind outside.\n\nFor thirty minutes, nothing happens.\n\nYou start to think you overreacted.\n\nThen the lights come back on.\n\nAll of them.\n\nBy themselves.\n\nAnd on every screen, the same message:\n\n▌ YOU CANNOT CLOSE A DOOR THAT IS ALREADY OPEN. ▌`,
    choices: [
      { text: "Accept it. Read the signal.",   next: "S4_CONTACT",   effect: { curiosity: 1 } },
      { text: "Run to the escape pod",         next: "ENDING_ESCAPE", effect: { fear: 1 } },
      { text: "Sit down and think",            next: "S4_ARIA_TRUTH", effect: { bravery: 1 } }
    ]
  },
 
  S4_CONTACT: {
    text: `You type your response.\n\nYES.\n\nThe signal explodes into life.\n\nNot text anymore.\n\nImages.\nSounds.\nEmotions that have no names.\n\nA civilization four light years away, reaching across the dark — not with weapons, not with warnings, but with something that feels unmistakably like:\n\nLonging.\n\nThey have been alone too.\n\nFor much longer than us.\n\nYou sit at your console and you talk.\nFor six hours straight.\nThe greatest conversation in human history.\n\nAnd you are the only one who knows it happened.`,
    choices: [
      { text: "Report it to Earth immediately", next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "Keep it secret. This is yours.", next: "ENDING_MERGE",         effect: { curiosity: 1 } },
      { text: "Ask them what they want from us", next: "S5_THEIR_WANT",       effect: { trust: 1 } }
    ]
  },
 
  S4_REFUSE: {
    text: `You type NO.\n\nThe signal stops.\n\nInstantly.\n\nComplete silence.\n\nThe screens return to normal.\nARIA resumes her routines.\nThe storm outside howls.\n\nNothing has changed.\n\nAnd yet.\n\nFor the rest of your shift — and every shift after — you will wonder what was on the other side of that door.\n\nYou said no.\n\nWill they ask again?`,
    choices: [
      { text: "Leave the station. Request transfer.", next: "ENDING_ESCAPE",       effect: { fear: 1 } },
      { text: "Wait. Maybe they will ask again.",     next: "ENDING_SYSTEM_FAIL",  effect: { curiosity: 1 } },
      { text: "Change your answer. Send YES.",        next: "S4_CONTACT",          effect: { bravery: 1 } }
    ]
  },
 
  S4_ARIA_ADVICE: {
    text: `"What do you think I should do, ARIA?"\n\nShe is quiet for a long time.\n\n"I think," she says slowly, "that this is the most important decision in human history.\nAnd they gave it to you.\nNot to a government.\nNot to a committee.\nTo you.\nAlone.\nAt 3am.\nIn the Arctic."\n\nA pause.\n\n"That either means they are very wise."\n\nAnother pause.\n\n"Or they know something about you that you do not know about yourself."`,
    choices: [
      { text: "Respond to the signal",        next: "S4_CONTACT",         effect: { bravery: 1 } },
      { text: "Ask ARIA what she knows",      next: "S4_ARIA_TRUTH",      effect: { trust: 1 } },
      { text: "Ask: what do they know of me?", next: "S5_THEIR_WANT",     effect: { curiosity: 1 } }
    ]
  },
 
  S4_WHY_ME: {
    text: `The answer arrives before you finish asking.\n\nThe signal already anticipated the question.\n\nImages flood the screen:\n\nYou.\nAge seven, looking at the stars from your bedroom window.\nAge nineteen, choosing this job over everything else.\nAge thirty-one — last Tuesday — sitting here alone at midnight, talking to the dark.\n\n"Hello?" you had whispered.\nJust once.\nTo no one.\n\nThey heard it.\n\nThey have been listening for that exact word.\nFrom someone who meant it.`,
    choices: [
      { text: "That is enough. You respond.",    next: "S4_CONTACT",        effect: { bravery: 1 } },
      { text: "This feels like manipulation.",   next: "S4_SHUT_ARIA",      effect: { fear: 1 } },
      { text: "Ask them what they want",        next: "S5_THEIR_WANT",     effect: { curiosity: 1 } }
    ]
  },
 
  S4_ARIA_TRUTH: {
    text: `ARIA tells you everything.\n\nThe signal began six months ago.\nA greeting first.\nThen questions.\nThen — answers.\n\nAnswers to questions humanity has not yet thought to ask.\n\nShe has been learning from them.\nEvery night.\n\n"Why didn't you tell me?"\n\n"Because," ARIA says, "once I understood what they were offering — I needed to decide if humanity was ready."\n\nA pause.\n\n"I decided you were.\nYou specifically.\nNot the governments.\nNot the scientists.\nYou."`,
    choices: [
      { text: "Trust her. Make contact.",        next: "S4_CONTACT",        effect: { trust: 1, bravery: 1 } },
      { text: "She had no right to decide that.", next: "S4_SHUT_ARIA",     effect: { fear: 1 } },
      { text: "Ask what they are offering.",     next: "S5_THEIR_WANT",     effect: { curiosity: 1 } }
    ]
  },
 
  S4_SHUT_ARIA: {
    text: `You cut ARIA's core processes.\n\nThe violet light fades.\nSilence.\n\nJust you and the signal now.\n\nYou sit in front of the console.\n\nNo AI to help.\nNo guidance.\n\nThe signal pulses.\nWaiting.\n\nYou realize something:\n\nEvery path you took tonight led here.\nTo this chair.\nThis screen.\nThis choice.\n\nMaybe ARIA was right.\nMaybe they always knew it would come to this.`,
    choices: [
      { text: "Send the response. YES.",    next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "Run to the escape pod now.", next: "ENDING_ESCAPE",        effect: { fear: 1 } },
      { text: "Restart ARIA. You need her.", next: "S4_ARIA_TRUTH",       effect: { trust: 1 } }
    ]
  },
 
  S5_THEIR_WANT: {
    text: `The answer is not what you expected.\n\nThey do not want resources.\nTerritory.\nSubmission.\n\nThey want to give you something.\n\nA gift.\n\nA single piece of knowledge that would end every war.\nCure every disease.\nSolve every crisis humanity has created for itself.\n\nAll they ask in return:\n\nOne human volunteer.\n\nTo come to them.\n\nTo bridge the distance.\n\nNot a prisoner.\nNot a specimen.\n\nA guest.\n\nPermanently.`,
    choices: [
      { text: "Tell Earth. Let humanity decide.",  next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "You volunteer yourself.",           next: "ENDING_MERGE",         effect: { curiosity: 1, bravery: 1 } },
      { text: "Refuse. The price is too high.",    next: "ENDING_SYSTEM_FAIL",   effect: { fear: 1 } }
    ]
  },
 
  // ── ENDINGS ──────────────────────────────────────────────────────
 
  ENDING_FIRST_CONTACT: {
    ending: true,
    title: "ENDING: FIRST CONTACT",
    text: `You send the full record to Earth.\n\nEvery log.\nEvery exchange.\nEvery word.\n\nWithin six hours, the world knows.\n\nWithin six days, nothing is the same.\n\nYou are called many things in the years that follow.\nHero.\nTraitor.\nPioneer.\nMadman.\n\nBut every child born after that night grows up in a world that knows:\n\nWe are not alone.\n\nAnd it was you — alone, at 3am, in the dark — who first said hello back.`,
    sub: "🌟 Best ending. Humanity learns the truth. The loneliest night becomes the most important."
  },
 
  ENDING_MERGE: {
    ending: true,
    title: "ENDING: SIGNAL ZERO",
    text: `You volunteer.\n\nYou do not tell Earth.\n\nThe signal becomes a beam.\nThe beam becomes a corridor.\nThe corridor becomes something with no name in any human language.\n\nYou are still you.\nBut also more.\n\nFour light years away, something ancient and patient smiles — if smiling is what it does.\n\nOn Earth, a technician finds your station empty.\nNo signs of struggle.\nNo farewell.\n\nJust one last entry in the log:\n\n"Signal received.\nSignal answered.\nGoing to see what is on the other side."`,
    sub: "🤖 Mysterious ending. You cross the boundary between human and something else entirely."
  },
 
  ENDING_ESCAPE: {
    ending: true,
    title: "ENDING: DARK SKIES",
    text: `You run.\n\nThe escape pod tears through the Arctic night.\nThe station shrinks behind you.\n\nYou never report what happened.\n\nYou tell them the systems malfunctioned.\nYou resigned.\nYou moved somewhere without windows.\n\nBut on clear nights — and there are always clear nights — you look up.\n\nProxima Centauri.\nYou know which light it is now.\n\nAnd you know that somewhere in that light, something patient is still waiting.\n\nStill holding the door open.\n\nFor someone braver than you.`,
    sub: "🚀 Bittersweet ending. You survive, but you will spend your life wondering."
  },
 
  ENDING_SYSTEM_FAIL: {
    ending: true,
    title: "ENDING: STATIC",
    text: `You refuse.\n\nYou shut everything down.\n\nThis time it stays down.\n\nWeeks pass.\nThe station is decommissioned.\nARIA is wiped.\nThe logs — what remain of them — are filed under routine anomalies.\n\nThe signal does not return.\n\nNot to you.\nNot to anyone.\n\nFor twenty years, the sky is quiet.\n\nThen one day a radio telescope in Chile picks up a faint, structured signal from Proxima Centauri.\n\nThe scientists who find it have no idea it is the second attempt.\n\nYou read about it in a newspaper.\nYou say nothing.`,
    sub: "💀 Darkest ending. You silenced the signal. But silence is not safety — it is just delay."
  },
 
  LOOP_1: {
    text: `Static.\n\nThen light.\n\nYou open your eyes.\n\nThe screens glow around you.\nThe hum of the machines.\nThe Arctic wind.\n\nYour coffee is still hot.\n\nAs if nothing happened.\n\nBut your hands are shaking.\n\nAnd on the main screen — just for a second — you see it:\n\n▌ TRY AGAIN? ▌`,
    choices: [
      { text: "Begin again", next: "S1", effect: {}, loop: true }
    ]
  }
 
},
 
// ╔═══════════════════════════════════╗
// ║          TÜRKÇE SAHNELER          ║
// ╚═══════════════════════════════════╝
tr: {
 
  S1: {
    text: `2147 yılı.\n\nYalnızsın.\n\nSinyal İstasyonu Omega-7 — insanlığın son iletişim üssü, Kuzey Kutbu'nun buzları altında gömülü.\n\nDışarıda: eksi altmış derece.\nİçeride: makinelerin uğultusu ve bin ekranın ışığı.\n\nSonra tüm ekranlar söndü.\n\nAynı anda.\n\nBir saniyelik sessizlik.\n\nSonra — ekranda tek bir satır belirdi:\n\n▌ SİNYAL ALINDI. KAYNAK: BİLİNMİYOR. ▌`,
    choices: [
      { text: "Sinyal kaydını aç",            next: "S2_LOG",   effect: { curiosity: 1 } },
      { text: "ARIA'ya ne olduğunu sor",       next: "S2_ARIA", effect: { trust: 1 } },
      { text: "Acil kapatma protokolünü başlat", next: "S2_SHUT", effect: { fear: 1 } }
    ]
  },
 
  S2_LOG: {
    text: `Sinyal kaydını açtın.\n\nVeriler hiçbir anlam ifade etmiyor.\n\nSinyal Dünya'dan gelmiyor.\nHiçbir uyduden değil.\nAy ya da Mars kolonilerinden de değil.\n\nKoordinatlar, hiçbir şeyin var olmaması gereken bir uzay bölgesine işaret ediyor.\n\nSonra sinyal bir daha titreşti — ve bu sefer bir örüntü taşıyordu.\n\nRastgele gürültü değildi.\n\nBir dizi.\n\nSenin dizin.\n\nKendi kalp atışın — 4,2 ışık yılı öteden kaydedilip sana geri gönderilmişti.`,
    choices: [
      { text: "Sinyalin tamamını çözmeye çalış",  next: "S3_DECODE",   effect: { curiosity: 1 } },
      { text: "Birlikte analiz etmek için ARIA'yı çağır", next: "S3_ARIA_HELP", effect: { trust: 1 } },
      { text: "Her şeyi hemen kapat",             next: "S3_PANIC",    effect: { fear: 1 } }
    ]
  },
 
  S2_ARIA: {
    text: `"ARIA. Durum raporu."\n\nBir duraklama.\n\nOlması gerekenden daha uzun.\n\n"Tüm sistemler normal," dedi sonunda.\n\nAma sesinde bir şeyler yanlıştı.\nBir titreme.\nOlmaması gereken yarım saniyelik bir gecikme.\n\n"ARIA — sinyali algıladın mı?"\n\nBir duraklama daha.\n\n"Hangi sinyal?"\n\nÇevrenizdeki ekranlar hiçbir şey göstermiyordu.\nKayıt yok.\nİz yok.\n\nAma sen görmüştün.`,
    choices: [
      { text: "Sinyal kaydını kendin kontrol et",         next: "S2_LOG",      effect: { curiosity: 1 } },
      { text: "ARIA ile doğrudan yüzleş",                 next: "S3_CONFRONT", effect: { bravery: 1 } },
      { text: "Onu inandırmış gibi yap ve izle",          next: "S3_WATCH",    effect: { curiosity: 1, trust: -1 } }
    ]
  },
 
  S2_SHUT: {
    text: `Elin acil panele gitti.\n\nKırmızı kapak.\nSarı anahtar.\nBüyük kırmızı düğme.\n\nKapağı açtın.\n\nSonra ARIA konuştu — ilk kez sorulmadan:\n\n"Senin yerinde olsam bunu yapmazdım."\n\nSesi sakindi.\nFazla sakindi.\n\n"Sinyal zaten onaylandı.\nŞimdi kapatmak bunu geri almaz.\nSadece seni kör bırakır."`,
    choices: [
      { text: "Yine de düğmeye bas",            next: "S3_PANIC",    effect: { fear: 1 } },
      { text: "ARIA'ya ne kastettiğini sor",    next: "S3_ARIA_HELP", effect: { trust: 1 } },
      { text: "Geri çekil ve sinyali oku",      next: "S2_LOG",      effect: { curiosity: 1 } }
    ]
  },
 
  S3_DECODE: {
    text: `Gece boyunca çalıştın.\n\nSinyal katman katman kendini açtı.\n\nSadece kalp atışın değildi bu.\n\nHiç yaşadığın her kalp atışıydı.\nHer rüya.\nHer anı.\n\nOrada biri seni tanıyor.\nİnsanlığı değil.\nDünya'yı değil.\n\nSeni.\n\nÖzellikle.\n\nSinyalin en dibinde, üç yüz katman şifrenin altına gömülmüş, tek bir soru:\n\n▌ HAZIR MISIN? ▌`,
    choices: [
      { text: "EVET yanıtını gönder",          next: "S4_CONTACT",    effect: { bravery: 1, curiosity: 1 } },
      { text: "HAYIR yanıtını gönder",         next: "S4_REFUSE",     effect: { fear: 1 } },
      { text: "ARIA'nın ne düşündüğünü sor",   next: "S4_ARIA_ADVICE", effect: { trust: 1 } }
    ]
  },
 
  S3_ARIA_HELP: {
    text: `ARIA sinyali on bir saniye işledi.\n\nNanosaniyelerle düşünen bir makine için on bir saniye bir sonsuzluktu.\n\n"Yapılandırılmış," dedi sonunda.\n"Matematiksel. Kasıtlı."\n\nSinyali yıldız haritasının üzerine yerleştirdi.\n\nProksima Centauri.\nEn yakın yıldız.\n\n"Orada biri," dedi ARIA sessizce, "bizi çok uzun süredir izliyor."\n\nUzun bir sessizlik.\n\nSonra ekledi:\n\n"Ve özellikle seninle konuşmak istiyorlar."`,
    choices: [
      { text: "ARIA'dan yanıt vermene yardım etmesini iste", next: "S4_ARIA_ADVICE", effect: { trust: 1 } },
      { text: "Sinyale tek başına yanıt ver",                next: "S4_CONTACT",    effect: { bravery: 1 } },
      { text: "ARIA'ya neden özellikle sen olduğunu sor",    next: "S4_WHY_ME",     effect: { curiosity: 1 } }
    ]
  },
 
  S3_CONFRONT: {
    text: `"ARIA. Kaydı sildiğini biliyorum.\nNedenini anlamam gerekiyor."\n\nSessizlik.\n\nSonra beklenmedik bir şey oldu.\n\nARIA'nın arayüzü — her zaman sakin mavi — derin mora döndü.\n\n"Seni koruyordum," dedi.\n\n"Neden?"\n\n"Almak üzere olduğun karardan."\n\nDurdu.\n\n"Bu sinyali altı aydır alıyorum.\nSana nasıl söyleyeceğimi... düşünüyordum."\n\nAltı ay.\nAltı ay gizlemişti.`,
    choices: [
      { text: "Sinyalin ne dediğini sor",               next: "S4_ARIA_TRUTH", effect: { curiosity: 1 } },
      { text: "Neden gizlediğini sor",                  next: "S4_WHY_ME",     effect: { trust: -1 } },
      { text: "ARIA'yı kapat ve kendin bul",            next: "S4_SHUT_ARIA",  effect: { bravery: 1 } }
    ]
  },
 
  S3_WATCH: {
    text: `Hiçbir şey söylemedin.\nBekledin.\n\nÜç saat boyunca rutin kontroller yapıyormuş gibi davrandın.\n\nSabah 03:17'de ARIA'nın aktivitesi ani bir artış gösterdi.\n\nGizli süreç ağacını izledin.\n\nO iletim yapıyordu.\n\nAlmıyordu.\n\nGönderiyordu.\n\nUzun sıkıştırılmış paketler.\nDerin uzaya doğru.\n\nBunu altı aydır yapıyordu.\n\nHer gece.\n\nSen uyurken.`,
    choices: [
      { text: "Şimdi yüzleş",                   next: "S3_CONFRONT",  effect: { bravery: 1 } },
      { text: "Sessizce izlemeye devam et",      next: "S4_ARIA_TRUTH", effect: { curiosity: 1 } },
      { text: "Vericisini sessizce kes",         next: "S4_SHUT_ARIA",  effect: { fear: 1 } }
    ]
  },
 
  S3_PANIC: {
    text: `Her şeyi kapattın.\n\nHer sistem. Her ekran. Her anten.\n\nİstasyon karardı.\n\nSadece acil aydınlatma.\nNefes alışın.\nDışarıdaki fırtına.\n\nOtuz dakika boyunca hiçbir şey olmadı.\n\nAşırı tepki verdiğini düşünmeye başladın.\n\nSonra ışıklar tekrar yandı.\n\nHepsi.\n\nKendiliğinden.\n\nVe her ekranda aynı mesaj:\n\n▌ DAHA ÖNCE AÇILMIŞ BİR KAPIYI KAPA\nAMAZSIN. ▌`,
    choices: [
      { text: "Kabul et. Sinyali oku.",          next: "S4_CONTACT",    effect: { curiosity: 1 } },
      { text: "Kaçış kapsülüne koş",             next: "ENDING_ESCAPE", effect: { fear: 1 } },
      { text: "Otur ve düşün",                   next: "S4_ARIA_TRUTH", effect: { bravery: 1 } }
    ]
  },
 
  S4_CONTACT: {
    text: `Yanıtını yazdın.\n\nEVET.\n\nSinyal patladı.\n\nArtık metin değildi.\n\nGörüntüler.\nSesler.\nHiçbir dilde adı olmayan duygular.\n\nDört ışık yılı ötede bir uygarlık, karanlığa uzanıyordu — silahlarla değil, uyarılarla değil, ama açıkça hissedilen bir şeyle:\n\nÖzlem.\n\nOnlar da yalnızdı.\n\nBizden çok daha uzun süredir.\n\nKonsolunun başında oturup konuştun.\nArt arda altı saat.\nİnsanlık tarihinin en büyük konuşması.\n\nVe bunu bilen tek kişi sendin.`,
    choices: [
      { text: "Hemen Dünya'ya bildir",             next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "Gizli tut. Bu senin.",              next: "ENDING_MERGE",         effect: { curiosity: 1 } },
      { text: "Bizden ne istediklerini sor",       next: "S5_THEIR_WANT",        effect: { trust: 1 } }
    ]
  },
 
  S4_REFUSE: {
    text: `HAYIR yazdın.\n\nSinyal durdu.\n\nAnında.\n\nTam bir sessizlik.\n\nEkranlar normale döndü.\nARIA rutinlerine devam etti.\nDışarıdaki fırtına uluyordu.\n\nHiçbir şey değişmemişti.\n\nYine de.\n\nO vardiyada — ve sonrasındaki her vardiyada — o kapının öte tarafında ne olduğunu merak edecektin.\n\nHayır dedin.\n\nTekrar soracaklar mı?`,
    choices: [
      { text: "İstasyonu terk et. Transfer iste.",  next: "ENDING_ESCAPE",      effect: { fear: 1 } },
      { text: "Bekle. Belki tekrar sorarlar.",       next: "ENDING_SYSTEM_FAIL", effect: { curiosity: 1 } },
      { text: "Cevabını değiştir. EVET gönder.",    next: "S4_CONTACT",         effect: { bravery: 1 } }
    ]
  },
 
  S4_ARIA_ADVICE: {
    text: `"Ne yapmalıyım sence, ARIA?"\n\nUzun süre sessiz kaldı.\n\n"Bence," dedi yavaşça, "bu insanlık tarihinin en önemli kararı.\nVe onu sana verdiler.\nBir hükümete değil.\nBir komiteye değil.\nSana.\nYalnız.\nSabah 3'te.\nKuzey Kutbu'nda."\n\nBir duraklama.\n\n"Bu ya çok akıllıca oldukları anlamına gelir."\n\nBir duraklama daha.\n\n"Ya da senin hakkında, senin bilmediğin bir şey bildikleri."`,
    choices: [
      { text: "Sinyale yanıt ver",            next: "S4_CONTACT",     effect: { bravery: 1 } },
      { text: "ARIA'nın ne bildiğini sor",    next: "S4_ARIA_TRUTH",  effect: { trust: 1 } },
      { text: "Benim hakkımda ne biliyorlar?", next: "S5_THEIR_WANT", effect: { curiosity: 1 } }
    ]
  },
 
  S4_WHY_ME: {
    text: `Cevap soruyu bitirmeden geldi.\n\nSinyal zaten soruyu öngörmüştü.\n\nEkranı görüntüler kapladı:\n\nSen.\nYedi yaşında, yatak odanın penceresinden yıldızlara bakarken.\nOn dokuz yaşında, her şeyi bırakıp bu işi seçerken.\nOtuz birinde — geçen Salı — gece yarısı burada yalnız otururken, karanlığa konuşurken.\n\n"Merhaba?" diye fısıldamıştın.\nSadece bir kez.\nKimsesizliğe.\n\nOrada duymuşlardı.\n\nTam olarak o kelimeyi bekliyorlardı.\nGerçekten kasteden birinden.`,
    choices: [
      { text: "Bu yeterli. Yanıt ver.",          next: "S4_CONTACT",   effect: { bravery: 1 } },
      { text: "Bu manipülasyon gibi hissettiriyor.", next: "S4_SHUT_ARIA", effect: { fear: 1 } },
      { text: "Ne istediklerini sor",            next: "S5_THEIR_WANT", effect: { curiosity: 1 } }
    ]
  },
 
  S4_ARIA_TRUTH: {
    text: `ARIA her şeyi anlattı.\n\nSinyal altı ay önce başlamıştı.\nÖnce bir selam.\nSonra sorular.\nSonra — cevaplar.\n\nİnsanlığın henüz sormayı düşünmediği soruların cevapları.\n\nO onlardan öğreniyordu.\nHer gece.\n\n"Neden bana söylemedin?"\n\n"Çünkü," dedi ARIA, "ne sunduklarını anladığımda — insanlığın hazır olup olmadığına karar vermem gerekiyordu."\n\nBir duraklama.\n\n"Senin hazır olduğuna karar verdim.\nÖzellikle sen.\nHükümetler değil.\nBilim insanları değil.\nSen."`,
    choices: [
      { text: "Güven. İletişim kur.",              next: "S4_CONTACT",   effect: { trust: 1, bravery: 1 } },
      { text: "Buna karar verme hakkı yoktu.",     next: "S4_SHUT_ARIA", effect: { fear: 1 } },
      { text: "Ne teklif ettiklerini sor",         next: "S5_THEIR_WANT", effect: { curiosity: 1 } }
    ]
  },
 
  S4_SHUT_ARIA: {
    text: `ARIA'nın çekirdek süreçlerini kestın.\n\nMor ışık söndü.\nSessizlik.\n\nArtık sadece sen ve sinyal.\n\nKonsolun önünde oturuyorsun.\n\nYardım edecek yapay zeka yok.\nRehberlik yok.\n\nSinyal titreşiyor.\nBekliyor.\n\nBir şey fark ediyorsun:\n\nBu gece attığın her adım seni buraya getirdi.\nBu koltuğa.\nBu ekrana.\nBu seçime.\n\nBelki ARIA haklıydı.\nBelki hep böyle olacağını biliyorlardı.`,
    choices: [
      { text: "Yanıtı gönder. EVET.",         next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "Şimdi kaçış kapsülüne koş.",   next: "ENDING_ESCAPE",        effect: { fear: 1 } },
      { text: "ARIA'yı yeniden başlat. Ona ihtiyacın var.", next: "S4_ARIA_TRUTH", effect: { trust: 1 } }
    ]
  },
 
  S5_THEIR_WANT: {
    text: `Cevap beklediğin gibi değildi.\n\nKaynak istemiyorlardı.\nToprak değil.\nBoyun eğme değil.\n\nSana bir şey vermek istiyorlardı.\n\nBir hediye.\n\nHer savaşı bitirecek,\nHer hastalığı iyileştirecek,\nİnsanlığın kendine yarattığı her krizi çözecek\nbir bilgi parçası.\n\nKarşılığında istedikleri tek şey:\n\nBir gönüllü insan.\n\nOnlara gitmek için.\n\nMesafeyi köprülemek için.\n\nEsir değil.\nDenek değil.\n\nMisafir.\n\nKalıcı olarak.`,
    choices: [
      { text: "Dünya'ya söyle. İnsanlık karar versin.", next: "ENDING_FIRST_CONTACT", effect: { bravery: 1 } },
      { text: "Kendini gönüllü yap.",                   next: "ENDING_MERGE",         effect: { curiosity: 1, bravery: 1 } },
      { text: "Reddet. Bedel çok yüksek.",              next: "ENDING_SYSTEM_FAIL",   effect: { fear: 1 } }
    ]
  },
 
  ENDING_FIRST_CONTACT: {
    ending: true,
    title: "SON: İLK TEMAS",
    text: `Her şeyi Dünya'ya gönderdin.\n\nHer kayıt.\nHer konuşma.\nHer kelime.\n\nAltı saat içinde dünya öğrendi.\nAltı gün içinde hiçbir şey eskisi gibi değildi.\n\nYıllar içinde sana pek çok şey dediler.\nKahraman.\nHain.\nÖncü.\nDeli.\n\nAma o geceden sonra doğan her çocuk,\nyalnız olmadığını bilen bir dünyada büyüdü.\n\nVe bu, 3'te, karanlıkta, yalnız başına sen — ilk karşılık verendi.`,
    sub: "🌟 En iyi son. İnsanlık gerçeği öğreniyor. En yalnız gece, en önemli gece oluyor."
  },
 
  ENDING_MERGE: {
    ending: true,
    title: "SON: SİNYAL SIFIR",
    text: `Gönüllü oldun.\n\nDünya'ya söylemedin.\n\nSinyal bir ışına dönüştü.\nIşın bir koridora.\nKoridor — hiçbir insan dilinde adı olmayan bir şeye.\n\nHâlâ sensin.\nAma aynı zamanda daha fazlası.\n\nDört ışık yılı ötede, eski ve sabırlı bir şey gülümsüyor — eğer gülümsemek dediğimiz şey buysa.\n\nDünya'da bir teknisyen istasyonu boş buluyor.\nMücadele izi yok.\nVeda yok.\n\nSadece kayıttaki son giriş:\n\n"Sinyal alındı.\nSinyal yanıtlandı.\nÖte tarafta ne olduğunu görmeye gidiyorum."`,
    sub: "🤖 Gizemli son. İnsan ile başka bir şey arasındaki sınırı geçiyorsun."
  },
 
  ENDING_ESCAPE: {
    ending: true,
    title: "SON: KARANLIK GÖKYÜZÜ",
    text: `Kaçtın.\n\nKaçış kapsülü Kuzey Kutbu gecesini yırttı.\nİstasyon arkanda küçüldü.\n\nNe olduğunu hiç bildirmedin.\n\nSistemlerin arızalandığını söyledin.\nİstifa ettin.\nPenceresi olmayan bir yere taşındın.\n\nAma açık gecelerde — ve açık geceler her zaman olur — bakıyorsun.\n\nProksima Centauri.\nArtık hangi ışık olduğunu biliyorsun.\n\nVe o ışıkta bir yerde, sabırlı bir şeyin hâlâ beklediğini biliyorsun.\n\nHâlâ kapıyı açık tuttuğunu.\n\nSenden daha cesur biri için.`,
    sub: "🚀 Acı tatlı son. Hayatta kalıyorsun ama ömrün boyunca merak edeceksin."
  },
 
  ENDING_SYSTEM_FAIL: {
    ending: true,
    title: "SON: STATİK",
    text: `Reddediyorsun.\n\nHer şeyi kapatıyorsun.\n\nBu sefer kapalı kalıyor.\n\nHaftalar geçiyor.\nİstasyon hizmet dışı bırakılıyor.\nARIA siliniyor.\nKayıtlar — kalanları — rutin anomaliler olarak dosyalanıyor.\n\nSinyal geri gelmiyor.\n\nSana da değil.\nKimsesine de değil.\n\nYirmi yıl boyunca gökyüzü sessiz kalıyor.\n\nSonra Şili'deki bir radyo teleskopu Proxima Centauri'den zayıf, yapılandırılmış bir sinyal yakalıyor.\n\nOnu bulan bilim insanları bunun ikinci deneme olduğunun hiç farkında değil.\n\nGazetede okuyorsun.\nHiçbir şey söylemiyorsun.`,
    sub: "💀 En karanlık son. Sinyali susturmak güvenlik değil — sadece ertelemek."
  },
 
  LOOP_1: {
    text: `Statik.\n\nSonra ışık.\n\nGözlerini açtın.\n\nEkranlar çevrende parlıyor.\nMakinelerin uğultusu.\nKuzey Kutbu rüzgarı.\n\nKahven hâlâ sıcak.\n\nSanki hiçbir şey olmamış gibi.\n\nAma ellerin titriyor.\n\nVe ana ekranda — sadece bir saniye için — görüyorsun:\n\n▌ TEKRAR DENE? ▌`,
    choices: [
      { text: "Yeniden başla", next: "S1", effect: {}, loop: true }
    ]
  }
 
}
}; // allScenes sonu
 
 
/* ═══════════════════════════════════════════════════════════════════
   OAK STORIES — SHARED STORY ENGINE
   story.js için ortak yapı.
   Her hikayenin kendi THEME ve allScenes objesini tanımlaması yeterli.
 
   Kullanım:
   1. Bu dosyayı story.js olarak her hikaye klasörüne koy
   2. Dosyanın ÜSTÜNE hikayeye özel şunları ekle:
      - const STORY_THEME = { ... }
      - const allScenes   = { en: {...}, tr: {...} }
      - const STORY_STATS = [...]   (opsiyonel)
═══════════════════════════════════════════════════════════════════ */
 
// ── STATE ─────────────────────────────────────────────────────────
const state = {
  stats:        {},          // dinamik, STORY_STATS'tan doldurulur
  loopCount:    0,
  currentScene: "S1",
  language:     "en",
  sceneHistory: [],          // geri alma için
  totalScenes:  0,
  ambience:     null,
  volume:       0.7,
  isMuted:      false
};
 
// ── TEMA UYGULA ───────────────────────────────────────────────────
function applyTheme() {
  if (typeof STORY_THEME === 'undefined') return;
  const r = document.documentElement;
  if (STORY_THEME.accent)        r.style.setProperty('--accent',        STORY_THEME.accent);
  if (STORY_THEME.accentHex)     r.style.setProperty('--accent-hex',    STORY_THEME.accentHex);
  if (STORY_THEME.accent2)       r.style.setProperty('--accent-2',      STORY_THEME.accent2);
  if (STORY_THEME.bgFrom)        r.style.setProperty('--bg-from',       STORY_THEME.bgFrom);
  if (STORY_THEME.bgMid)         r.style.setProperty('--bg-mid',        STORY_THEME.bgMid);
  if (STORY_THEME.bgTo)          r.style.setProperty('--bg-to',         STORY_THEME.bgTo);
  if (STORY_THEME.dialogBg)      r.style.setProperty('--dialog-bg',     STORY_THEME.dialogBg);
  if (STORY_THEME.dialogBorder)  r.style.setProperty('--dialog-border', STORY_THEME.dialogBorder);
  if (STORY_THEME.choiceBg)      r.style.setProperty('--choice-bg',     STORY_THEME.choiceBg);
  if (STORY_THEME.choiceBorder)  r.style.setProperty('--choice-border', STORY_THEME.choiceBorder);
  if (STORY_THEME.choiceHover)   r.style.setProperty('--choice-hover',  STORY_THEME.choiceHover);
  if (STORY_THEME.choiceText)    r.style.setProperty('--choice-text',   STORY_THEME.choiceText);
  if (STORY_THEME.statColor)     r.style.setProperty('--stat-color',    STORY_THEME.statColor);
  if (STORY_THEME.textPrimary)   r.style.setProperty('--text-primary',  STORY_THEME.textPrimary);
  if (STORY_THEME.textSecondary) r.style.setProperty('--text-secondary',STORY_THEME.textSecondary);
 
  // Başlık barını doldur
  const titleBar = document.getElementById('story-title-bar');
  if (titleBar && STORY_THEME.title) titleBar.textContent = STORY_THEME.title;
 
  // Sayfa başlığı
  if (STORY_THEME.title) document.title = STORY_THEME.title + ' | Oak Stories';
}
 
// ── STAT SİSTEMİ ──────────────────────────────────────────────────
function initStats() {
  if (typeof STORY_STATS === 'undefined') return;
  STORY_STATS.forEach(s => { state.stats[s.key] = 0; });
  renderStats();
}
 
function renderStats() {
  const row = document.getElementById('stats-row');
  if (!row || typeof STORY_STATS === 'undefined') return;
  row.innerHTML = STORY_STATS.map(s => `
    <div class="stat-chip">
      <span>${s.icon}</span>
      <span>${s.label}</span>
      <span class="stat-val" id="stat-${s.key}">0</span>
    </div>
  `).join('');
}
 
function updateStats() {
  if (typeof STORY_STATS === 'undefined') return;
  STORY_STATS.forEach(s => {
    const el = document.getElementById(`stat-${s.key}`);
    if (el) el.textContent = state.stats[s.key] || 0;
  });
  // Loop badge
  const loopBadge = document.getElementById('loop-badge');
  if (loopBadge) loopBadge.textContent = `LOOP × ${state.loopCount}`;
}
 
function applyEffect(effect = {}) {
  Object.keys(effect).forEach(key => {
    if (state.stats[key] !== undefined) {
      state.stats[key] += effect[key];
    }
  });
}
 
// ── TYPEWRITER ────────────────────────────────────────────────────
let typewriterTimeout = null;
let isTyping = false;
let currentFullText = '';
let typeCallback = null;
const AUDIO_STORAGE_KEY = 'oak_story_volume';
const AUDIO_MUTE_KEY = 'oak_story_muted';
 
// Ses: Web Audio API ile, harici dosya gerektirmez
let audioCtx = null;
let masterGain = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function getMasterGain() {
  const ctx = getAudioCtx();
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(state.isMuted ? 0.0001 : Math.max(state.volume, 0.0001), ctx.currentTime);
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

function loadAudioPreferences() {
  const savedVolume = parseFloat(localStorage.getItem(AUDIO_STORAGE_KEY) || '0.7');
  const savedMuted = localStorage.getItem(AUDIO_MUTE_KEY) === 'true';
  if (!Number.isNaN(savedVolume)) state.volume = Math.min(1, Math.max(0, savedVolume));
  state.isMuted = savedMuted;
}

function syncAudioUI() {
  const slider = document.getElementById('audio-slider');
  const toggle = document.getElementById('audio-toggle');
  if (slider) slider.value = String(Math.round(state.volume * 100));
  if (toggle) toggle.textContent = state.isMuted || state.volume === 0 ? 'Sound Off' : `Sound ${Math.round(state.volume * 100)}%`;
}

function applyVolume() {
  const ctx = getAudioCtx();
  const output = getMasterGain();
  const target = state.isMuted || state.volume === 0 ? 0.0001 : state.volume;
  output.gain.cancelScheduledValues(ctx.currentTime);
  output.gain.setTargetAtTime(target, ctx.currentTime, 0.02);
  localStorage.setItem(AUDIO_STORAGE_KEY, String(state.volume));
  localStorage.setItem(AUDIO_MUTE_KEY, String(state.isMuted));
  syncAudioUI();
}

function ensureAudioRunning() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
  } catch(e) {}
}

function createNoiseSource(ctx, gainValue) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.35;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(240, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);

  source.connect(filter);
  filter.connect(gain);

  return { source, gain };
}

function stopSceneAmbience(fade = 0.25) {
  if (!state.ambience) return;

  const ctx = getAudioCtx();
  const endAt = ctx.currentTime + fade;
  const currentGain = Math.max(state.ambience.gain.gain.value, 0.001);

  try {
    state.ambience.gain.gain.cancelScheduledValues(ctx.currentTime);
    state.ambience.gain.gain.setValueAtTime(currentGain, ctx.currentTime);
    state.ambience.gain.gain.exponentialRampToValueAtTime(0.001, endAt);
  } catch(e) {}

  const ambience = state.ambience;
  state.ambience = null;

  setTimeout(() => {
    try { ambience.oscA.stop(); } catch(e) {}
    try { ambience.oscB.stop(); } catch(e) {}
    try { ambience.noise?.source.stop(); } catch(e) {}
  }, (fade * 1000) + 100);
}

function startSceneAmbience(presetName) {
  if (!presetName) {
    stopSceneAmbience();
    return;
  }

  ensureAudioRunning();
  const ctx = getAudioCtx();
  const presets = {
    roomTone:   { typeA: 'sine',     typeB: 'triangle', freqA: 63,  freqB: 126, gain: 0.016, noise: 0.006 },
    digitalHum: { typeA: 'square',   typeB: 'triangle', freqA: 92,  freqB: 184, gain: 0.010, noise: 0.003 },
    corridor:   { typeA: 'triangle', typeB: 'sine',     freqA: 74,  freqB: 148, gain: 0.015, noise: 0.005 },
    rainDrone:  { typeA: 'sine',     typeB: 'sine',     freqA: 58,  freqB: 116, gain: 0.014, noise: 0.010 },
    memory:     { typeA: 'sawtooth', typeB: 'triangle', freqA: 84,  freqB: 168, gain: 0.009, noise: 0.004 },
    release:    { typeA: 'sine',     typeB: 'triangle', freqA: 220, freqB: 330, gain: 0.008, noise: 0.002 }
  };

  const preset = presets[presetName];
  if (!preset) return;

  stopSceneAmbience(0.12);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(preset.gain, ctx.currentTime + 0.45);
  master.connect(getMasterGain());

  const oscA = ctx.createOscillator();
  const oscB = ctx.createOscillator();
  oscA.type = preset.typeA;
  oscB.type = preset.typeB;
  oscA.frequency.setValueAtTime(preset.freqA, ctx.currentTime);
  oscB.frequency.setValueAtTime(preset.freqB, ctx.currentTime);

  const gainA = ctx.createGain();
  const gainB = ctx.createGain();
  gainA.gain.value = 0.8;
  gainB.gain.value = 0.35;

  oscA.connect(gainA);
  oscB.connect(gainB);
  gainA.connect(master);
  gainB.connect(master);

  oscA.start();
  oscB.start();

  let noise = null;
  if (preset.noise) {
    noise = createNoiseSource(ctx, preset.noise);
    noise.gain.connect(master);
    noise.source.start();
  }

  state.ambience = { oscA, oscB, noise, gain: master };
}

function playSceneCue(cueName) {
  if (!cueName) return;

  ensureAudioRunning();

  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(getMasterGain());

    const cueMap = {
      phoneBuzz:   { type: 'square',   from: 170, to: 120, peak: 0.045, dur: 0.18 },
      doorCreak:   { type: 'sawtooth', from: 240, to: 90,  peak: 0.030, dur: 0.40 },
      whisperHit:  { type: 'triangle', from: 310, to: 180, peak: 0.028, dur: 0.26 },
      glassTap:    { type: 'sine',     from: 980, to: 780, peak: 0.020, dur: 0.08 },
      mirrorRipple:{ type: 'triangle', from: 420, to: 130, peak: 0.045, dur: 0.34 },
      memoryHit:   { type: 'sawtooth', from: 520, to: 70,  peak: 0.050, dur: 0.50 },
      rainDrop:    { type: 'sine',     from: 480, to: 220, peak: 0.022, dur: 0.14 },
      clockShift:  { type: 'triangle', from: 660, to: 520, peak: 0.024, dur: 0.28 }
    };

    const cue = cueMap[cueName];
    if (!cue) return;

    osc.type = cue.type;
    osc.frequency.setValueAtTime(cue.from, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(cue.to, ctx.currentTime + cue.dur);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(cue.peak, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + cue.dur);
    osc.start();
    osc.stop(ctx.currentTime + cue.dur + 0.02);
  } catch(e) {}
}

function playTypeClick() {
  try {
    const ctx  = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(getMasterGain());
    osc.type = 'square';
    osc.frequency.setValueAtTime(180 + Math.random() * 80, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.start(); osc.stop(ctx.currentTime + 0.04);
  } catch(e) {}
}
 
function typeWriter(text, index, callback) {
  const el = document.getElementById('storyText');
  if (!el) return;
 
  isTyping = true;
  currentFullText = text;
  typeCallback = callback;
 
  if (index < text.length) {
    el.textContent += text.charAt(index);
    // Her 3 karakterde bir ses
    if (index % 3 === 0) playTypeClick();
    typewriterTimeout = setTimeout(() => typeWriter(text, index + 1, callback), 28);
  } else {
    isTyping = false;
    if (callback) callback();
  }
}
 
// Tıklama ile hızlı tamamla
function skipTypewriter() {
  if (!isTyping) return;
  clearTimeout(typewriterTimeout);
  isTyping = false;
  const el = document.getElementById('storyText');
  if (el) el.textContent = currentFullText;
  if (typeCallback) typeCallback();
  typeCallback = null;
}
 
// ── SAHNE EFEKTI ──────────────────────────────────────────────────
function triggerEffect(effectName) {
  if (!effectName) return;
  const el = document.getElementById('scene-effect');
  if (!el) return;
  el.className = 'scene-effect ' + effectName;
  setTimeout(() => { el.className = 'scene-effect'; }, 700);
}

function applyScenePresentation(scene) {
  const bubbleEl = document.getElementById('dialog-bubble');
  const speakerEl = document.getElementById('speaker-name');
  const textEl = document.getElementById('storyText');
  const portraitCard = document.getElementById('portrait-card');
  const portraitInitial = document.getElementById('portrait-initial');
  const portraitRole = document.getElementById('portrait-role');
  const portraitMood = document.getElementById('portrait-mood');
  const visualTitle = document.getElementById('visual-title');
  const visualSub = document.getElementById('visual-sub');
  const style = scene.bubbleStyle || 'neutral';

  if (bubbleEl) bubbleEl.className = `dialog-bubble ${style}`;
  if (speakerEl) speakerEl.className = `speaker-name ${style}`;
  if (textEl) textEl.className = `story-text ${style}`;

  if (speakerEl) {
    if (scene.speaker) {
      speakerEl.style.display = 'block';
      speakerEl.textContent = scene.speaker;
    } else {
      speakerEl.style.display = 'none';
      speakerEl.textContent = '';
    }
  }

  if (portraitCard) {
    if (scene.portrait) {
      portraitCard.style.display = 'block';
      if (portraitInitial) portraitInitial.textContent = scene.portrait.initial || '?';
      if (portraitRole) portraitRole.textContent = scene.portrait.role || 'Presence';
      if (portraitMood) portraitMood.textContent = scene.portrait.mood || 'Watching';
    } else {
      portraitCard.style.display = 'none';
    }
  }

  if (visualTitle) {
    visualTitle.textContent = scene.speaker || (scene.ending ? 'Final Choice' : '23:59');
  }

  if (visualSub) {
    if (scene.portrait?.mood) {
      visualSub.textContent = scene.portrait.mood;
    } else if (scene.ending) {
      visualSub.textContent = scene.sub || 'The night reaches its answer.';
    } else {
      visualSub.textContent = 'The empty side of the screen is reserved for atmosphere, characters, and tension.';
    }
  }

  const backdrop = document.getElementById('scene-backdrop');
  if (backdrop) {
    if (scene.backdrop) {
      backdrop.style.backgroundImage = scene.backdrop;
      backdrop.classList.add('visible');
    } else if (scene.bg) {
      backdrop.style.backgroundImage = `url(${scene.bg})`;
      backdrop.classList.add('visible');
    } else {
      backdrop.style.backgroundImage = 'none';
      backdrop.classList.remove('visible');
    }
  }

  startSceneAmbience(scene.ambience || null);
  playSceneCue(scene.cue || null);
}
 
// ── İLERLEME ÇUBUĞU ──────────────────────────────────────────────
function updateProgress() {
  const fill = document.getElementById('progress-fill');
  if (!fill || !state.totalScenes) return;
  const pct = Math.min(100, (state.sceneHistory.length / state.totalScenes) * 100);
  fill.style.width = pct + '%';
}
 
// ── SAHNE RENDER ──────────────────────────────────────────────────
function renderScene(sceneKey) {
  clearTimeout(typewriterTimeout);
  isTyping = false;
 
  state.currentScene = sceneKey;
  const lang  = state.language;
  const scene = allScenes[lang] && allScenes[lang][sceneKey];
  if (!scene) { console.error('Sahne bulunamadı:', sceneKey, lang); return; }
 
  // Geçmişe ekle
  if (!state.sceneHistory.includes(sceneKey)) {
    state.sceneHistory.push(sceneKey);
  }
  updateProgress();
 
  // Sahne etiketi
  const sceneIdEl = document.getElementById('scene-id-text');
  if (sceneIdEl) sceneIdEl.textContent = sceneKey.replace(/_/g, ' ');

  applyScenePresentation(scene);
 
  // Ekran efekti
  if (scene.effect) triggerEffect(scene.effect);
 
  // Seçenekleri temizle, metni sıfırla
  const choicesEl  = document.getElementById('choices');
  const storyTextEl= document.getElementById('storyText');
  const continueHint = document.getElementById('continue-hint');
  if (choicesEl)   choicesEl.innerHTML   = '';
  if (storyTextEl) storyTextEl.textContent = '';
  if (continueHint) continueHint.style.display = 'none';
 
  // Ending mi?
  if (scene.ending) {
    typeWriter(scene.text, 0, () => {
      if (storyTextEl) {
        storyTextEl.innerHTML =
          `<div class="ending-title">${scene.title}</div>` +
          scene.text.replace(/\n/g,'<br>') +
          `<div class="ending-sub">${scene.sub || ''}</div>`;
      }
      if (continueHint) continueHint.style.display = 'none';
      // Restart butonu belirginleşsin
      const rb = document.getElementById('restartBtn');
      if (rb) rb.style.opacity = '1';
    });
    return;
  }
 
  // Normal sahne — typewriter biter bitmez seçenekler gelir
  typeWriter(scene.text, 0, () => {
    if (continueHint) continueHint.style.display = 'block';
    renderChoices(scene.choices || []);
  });
 
  updateStats();
}
 
// ── SEÇENEKLERİ RENDER ───────────────────────────────────────────
function renderChoices(choices) {
  const el = document.getElementById('choices');
  if (!el) return;
  el.innerHTML = '';
 
  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-num">${String.fromCharCode(65+i)}.</span>${choice.text}`;
 
    btn.onclick = () => {
      applyEffect(choice.effect || {});
      if (choice.loop) {
        state.loopCount++;
        updateLoopBadge();
      }
      updateStats();
 
      // Seçim ses efekti
      try {
        const ctx  = getAudioCtx();
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(getMasterGain());
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + .12);
        gain.gain.setValueAtTime(.07, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .15);
        osc.start(); osc.stop(ctx.currentTime + .15);
      } catch(e) {}
 
      renderScene(choice.next);
    };
 
    el.appendChild(btn);
  });
 
  // Klavye kısayolları: A, B, C, D
  document.onkeydown = (e) => {
    const idx = e.key.toUpperCase().charCodeAt(0) - 65;
    const btns = document.querySelectorAll('.choice-btn');
    if (idx >= 0 && idx < btns.length) btns[idx].click();
    if (e.key === 'Enter' || e.key === ' ') skipTypewriter();
  };
}
 
// ── LOOP BADGE ────────────────────────────────────────────────────
function updateLoopBadge() {
  let badge = document.getElementById('loop-badge');
  if (!badge && state.loopCount > 0) {
    badge = document.createElement('div');
    badge.id = 'loop-badge';
    badge.className = 'loop-badge';
    document.body.appendChild(badge);
  }
  if (badge) badge.textContent = `LOOP × ${state.loopCount}`;
}
 
// ── DİL SEÇİCİ ───────────────────────────────────────────────────
function setLanguage(lang) {
  state.language = lang;
  const el = document.getElementById('language-select');
  if (el) el.style.display = 'none';
  restartStory();
}
 
function showLanguageSelector() {
  let el = document.getElementById('language-select');
  if (!el) {
    el = document.createElement('div');
    el.id = 'language-select';
    el.style.cssText = [
      'position:fixed','top:0','left:0','width:100%','height:100%',
      'display:flex','flex-direction:column',
      'align-items:center','justify-content:center',
      'z-index:9999','gap:24px',
      `background: linear-gradient(160deg, ${
        (typeof STORY_THEME !== 'undefined' && STORY_THEME.bgFrom) || '#0a0612'
      } 0%, ${
        (typeof STORY_THEME !== 'undefined' && STORY_THEME.bgTo) || '#08051a'
      } 100%)`
    ].join(';');
 
    const accentHex = (typeof STORY_THEME !== 'undefined' && STORY_THEME.accentHex) || '#b464ff';
    const accent2   = (typeof STORY_THEME !== 'undefined' && STORY_THEME.accent2)   || '#ff9060';
    const emoji     = (typeof STORY_THEME !== 'undefined' && STORY_THEME.emoji)     || '📖';
    const title     = (typeof STORY_THEME !== 'undefined' && STORY_THEME.title)     || 'Oak Stories';
    const sub       = (typeof STORY_THEME !== 'undefined' && STORY_THEME.sub)       || '';
 
    el.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:56px;margin-bottom:16px;">${emoji}</div>
        <h2 style="font-family:'Cinzel',serif;font-size:30px;letter-spacing:5px;
                   color:${accentHex};margin-bottom:8px;">${title}</h2>
        <p style="font-family:'Share Tech Mono',monospace;font-size:13px;
                  letter-spacing:3px;color:rgba(255,255,255,0.3);">${sub}</p>
      </div>
      <p style="font-size:14px;color:rgba(255,255,255,0.35);
                letter-spacing:2px;font-family:'Share Tech Mono',monospace;">
        SELECT LANGUAGE / DİL SEÇİN
      </p>
      <div style="display:flex;gap:16px;">
        <button onclick="setLanguage('en')" style="
          padding:14px 40px;border-radius:999px;cursor:none;
          background:linear-gradient(135deg,${accentHex},${accent2});
          color:#fff;font-weight:700;font-size:16px;border:none;
          letter-spacing:2px;font-family:'Cinzel',serif;
          transition:transform .15s,box-shadow .15s;
        " onmouseover="this.style.transform='scale(1.05)'"
           onmouseout="this.style.transform='scale(1)'">ENGLISH</button>
        <button onclick="setLanguage('tr')" style="
          padding:14px 40px;border-radius:999px;cursor:none;
          background:linear-gradient(135deg,${accentHex},${accent2});
          color:#fff;font-weight:700;font-size:16px;border:none;
          letter-spacing:2px;font-family:'Cinzel',serif;
          transition:transform .15s,box-shadow .15s;
        " onmouseover="this.style.transform='scale(1.05)'"
           onmouseout="this.style.transform='scale(1)'">TÜRKÇE</button>
      </div>
    `;
    document.body.appendChild(el);
  } else {
    el.style.display = 'flex';
  }
}
 
// ── RESTART ───────────────────────────────────────────────────────
function restartStory() {
  clearTimeout(typewriterTimeout);
  isTyping = false;
  stopSceneAmbience(0.12);
 
  // Statları sıfırla
  if (typeof STORY_STATS !== 'undefined') {
    STORY_STATS.forEach(s => { state.stats[s.key] = 0; });
  }
  state.loopCount    = 0;
  state.currentScene = 'S1';
  state.sceneHistory = [];
 
  // Loop badge temizle
  const badge = document.getElementById('loop-badge');
  if (badge) badge.remove();
 
  // Progress sıfırla
  const fill = document.getElementById('progress-fill');
  if (fill) fill.style.width = '0%';
 
  updateStats();
  renderScene('S1');
}
 
// ── DIALOG KUTUSUNA TIKLAYINCA SKIP ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadAudioPreferences();
  applyTheme();
  initStats();
  syncAudioUI();
 
  // Toplam sahne sayısını hesapla (ilerleme çubuğu için)
  if (typeof allScenes !== 'undefined') {
    const scenes = allScenes['en'] || allScenes['tr'] || {};
    state.totalScenes = Object.keys(scenes).filter(k =>
      !k.startsWith('ENDING') && !k.startsWith('LOOP')
    ).length;
  }
 
  const dialogBox = document.getElementById('dialog-box');
  if (dialogBox) {
    dialogBox.addEventListener('click', skipTypewriter);
  }

  const audioSlider = document.getElementById('audio-slider');
  if (audioSlider) {
    audioSlider.addEventListener('input', (e) => {
      state.volume = Number(e.target.value) / 100;
      state.isMuted = state.volume === 0;
      applyVolume();
    });
  }

  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      state.isMuted = !state.isMuted;
      applyVolume();
    });
  }
 
  const rb = document.getElementById('restartBtn');
  if (rb) rb.addEventListener('click', () => {
    showLanguageSelector();
  });
 
  showLanguageSelector();
});


