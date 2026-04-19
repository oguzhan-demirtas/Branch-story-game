/* ═══════════════════════════════════════════════════════════════════
   DEAD SIGNAL — Episode 1: Dead Frequency
   Oak Stories | Near-Future Detective Mystery
   Voss City, 2031. A whistleblower is dead.
   She sent her last message to you.
═══════════════════════════════════════════════════════════════════ */

// ── TEMA (Kırmızı / Karanlık Gelecek) ────────────────────────────
const STORY_THEME = {
  title:         "DEAD SIGNAL",
  sub:           "EP.01 · DEAD FREQUENCY · 2031",
  emoji:         "📡",
  accent:        "201, 75, 58",
  accentHex:     "#C94B3A",
  accent2:       "#4A8FD4",
  bgFrom:        "#07080D",
  bgMid:         "#0B0D18",
  bgTo:          "#060810",
  dialogBg:      "rgba(5, 5, 12, 0.95)",
  dialogBorder:  "rgba(201, 75, 58, 0.26)",
  choiceBg:      "rgba(201, 75, 58, 0.06)",
  choiceBorder:  "rgba(201, 75, 58, 0.26)",
  choiceHover:   "rgba(201, 75, 58, 0.18)",
  choiceText:    "#F0DEDA",
  statColor:     "#E08070",
  textPrimary:   "#EEE8E4",
  textSecondary: "#9A8E8A"
};

// ── STAT TANIMLARI ─────────────────────────────────────────────────
const STORY_STATS = [
  { key: "evidence",  icon: "🔍", label: "Evidence"  },
  { key: "trust",     icon: "🤝", label: "Trust"     },
  { key: "exposure",  icon: "⚠️", label: "Exposure"  },
  { key: "resolve",   icon: "🧠", label: "Resolve"   }
];

// ══════════════════════════════════════════════════════════════════
//  BÖLÜM 1 — SAHNELERİ
// ══════════════════════════════════════════════════════════════════
const allScenes = {

  // ─────────────────────────────────────────────────────────────────
  //  İNGİLİZCE
  // ─────────────────────────────────────────────────────────────────
  en: {

    // ── SOĞUK AÇILIŞ ──────────────────────────────────────────────
    S1: {
      ambience: "roomTone",
      cue: "phoneBuzz",
      bubbleStyle: "echo",
      backdrop: "radial-gradient(circle at 40% 18%, rgba(201,75,58,0.10), transparent 30%), linear-gradient(180deg, rgba(8,8,16,0.20), rgba(2,2,8,0.56))",
      text: `03:14 AM.\n\nYour device shouldn't be receiving signals at this hour.\nYou disabled encrypted channel monitoring three months ago.\n\nAnd yet—\n\nOne incoming transmission. Source: scrambled.\nEncryption: military-grade.\nSender ID resolving slowly...\n\n  AURORA VOSS\n\nA voice message. Seven seconds long.`,
      choices: [
        { text: "Play the message.",                              next: "S2_LISTEN",  effect: { evidence: 1 } },
        { text: "Trace the signal source first.",                 next: "S2_TRACE",   effect: { evidence: 1, exposure: 1 } },
        { text: "Delete it. You want no part of this.",           next: "S2_DELETE",  effect: { exposure: 1 } }
      ]
    },

    // ── MESAJI DİNLE ───────────────────────────────────────────────
    S2_LISTEN: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      speaker: "Aurora Voss",
      bubbleStyle: "phone",
      portrait: { initial: "AV", role: "Aurora Voss", mood: "Terrified" },
      backdrop: "radial-gradient(circle at 50% 20%, rgba(74,143,212,0.14), transparent 28%), linear-gradient(180deg, rgba(6,18,32,0.30), rgba(0,0,0,0.52))",
      text: `Static. Then her voice — low, urgent, barely above a whisper.\n\n"They're going to erase me. Tonight.\nI found the ECHO subject files.\nI found what they did to you.\n\nCheck the dead channel — 2.47. Everything is there.\n\nDon't trust—"\n\nA sharp cut. Static.\n\nSeven seconds. That's all.`,
      choices: [
        { text: "Play it again. Write down every word.",       next: "S3_RECORDED",  effect: { evidence: 1, resolve: 1 } },
        { text: "'What they did to you' — what does that mean?", next: "S3_CONFUSION", effect: { resolve: 1 } },
        { text: "Save it and find channel 2.47 immediately.",  next: "S3_SIGNAL",    effect: { evidence: 2 } }
      ]
    },

    // ── SİNYALİ İZLE ──────────────────────────────────────────────
    S2_TRACE: {
      ambience: "digitalHum",
      cue: "clockShift",
      bubbleStyle: "phone",
      backdrop: "radial-gradient(circle at 50% 18%, rgba(74,143,212,0.16), transparent 22%), linear-gradient(180deg, rgba(4,12,28,0.32), rgba(0,0,0,0.50))",
      text: `You run the trace.\n\nThe signal bounced through four relays before reaching you.\nAll MERIDIAN infrastructure. Everything in Voss runs through them.\n\nOrigin: MERIDIAN Research Lab — Level 7.\nSend time: 02:58 AM.\nSender: AURORA VOSS, Lead Researcher, Project ECHO.\n\nYou've never heard of Project ECHO.\n\nBut out of three million people in this city,\nshe chose you.`,
      choices: [
        { text: "Play the message now.",                         next: "S2_LISTEN",    effect: { evidence: 1 } },
        { text: "Search MERIDIAN's public records for ECHO.",   next: "S3_ECHO_SEARCH",effect: { evidence: 1 } },
        { text: "Screenshot the trace and cover your tracks.",   next: "S3_CAREFUL",   effect: { resolve: 1 } }
      ]
    },

    // ── SİL — GERİ DÖNER ──────────────────────────────────────────
    S2_DELETE: {
      ambience: "roomTone",
      cue: "glassTap",
      bubbleStyle: "whisper",
      text: `You delete the message.\n\nYou don't need this. You don't want this.\n\nThree minutes pass.\n\nYour device receives a second transmission.\nSame source. Same encryption.\nBut this one is different.\n\nAn image file.\n\nA photograph.\n\nOf you.\n\nTaken from outside your window. Tonight.\nTimestamped six minutes ago.`,
      choices: [
        { text: "Open the photograph.",                           next: "S3_PHOTO_WINDOW",effect: { exposure: 1, resolve: 1 } },
        { text: "Trace where the photo was taken from.",         next: "S2_TRACE",        effect: { evidence: 1, exposure: 1 } },
        { text: "Move away from the window immediately.",        next: "S3_CAREFUL",      effect: { resolve: 1 } }
      ]
    },

    // ── KAYDEDILEN MESAJ ──────────────────────────────────────────
    S3_RECORDED: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `You play it four times.\n\nOn the third listen, you catch something:\nHer last word wasn't random static.\nShe was cut off mid-name.\n\nFour letters, possibly five. Starts with an F.\n\nYou write the message word for word and hide the device.\n\n──\n\n07:23 AM. A news alert:\n\nAURORA VOSS, 29 — MERIDIAN LEAD RESEARCHER\nFOUND DEAD IN HER LABORATORY.\nCause of death: cardiac arrest.`,
      choices: [
        { text: "Go to the crime scene immediately.",            next: "S4_ARRIVE",     effect: { evidence: 1, exposure: 1 } },
        { text: "Research who Aurora was first.",                next: "S3_RESEARCH",   effect: { evidence: 1 } },
        { text: "Find the dead channel at 2.47 before anything.", next: "S3_SIGNAL",   effect: { evidence: 2 } }
      ]
    },

    // ── KİMLİK KAFA KARISIKLIĞI ───────────────────────────────────
    S3_CONFUSION: {
      ambience: "memory",
      cue: "mirrorRipple",
      bubbleStyle: "memory",
      text: `"What they did to you."\n\nYou sit with the phrase for twenty minutes.\n\nYour memories feel intact. Your name. Your work. Your home.\nAll present. All stable.\n\nSo why does that phrase sit differently than it should?\nNot like a mystery to solve.\nLike a warning about something you should already know.\n\n07:23 AM. The news alert cuts through:\n\nAURORA VOSS — DEAD. CARDIAC ARREST.\n\nShe said they would erase her tonight.\nShe was right.\nAnd she sent the warning to you.`,
      choices: [
        { text: "Go to the crime scene.",                        next: "S4_ARRIVE",      effect: { resolve: 1, exposure: 1 } },
        { text: "Research Project ECHO.",                        next: "S3_ECHO_SEARCH", effect: { evidence: 1 } },
        { text: "Check the dead channel she mentioned — 2.47.", next: "S3_SIGNAL",       effect: { evidence: 1 } }
      ]
    },

    // ── ÖLMÜŞ KANAL 2.47 ──────────────────────────────────────────
    S3_SIGNAL: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `Channel 2.47. Dead air. Nothing broadcast here for years.\n\nBut running an active scan, you find it:\na passive data stream, dormant, compressed tight.\n\nAccessing it requires a 64-character unlock key.\n\nAurora hid something here specifically because\nthey watch everything else on the network.\n\nYou don't have the key. Yet.\n\n──\n\n07:23 AM. Aurora Voss confirmed dead.`,
      choices: [
        { text: "Go to the scene. The key might be there.",        next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Mark the channel. Start working on the cipher.", next: "S3_CAREFUL",  effect: { evidence: 1 } }
      ]
    },

    // ── ECHO ARAŞTIRMASI ──────────────────────────────────────────
    S3_ECHO_SEARCH: {
      bubbleStyle: "echo",
      text: `You search MERIDIAN's public documentation.\n\nProject ECHO doesn't appear.\nNot in annual reports. Not in patents. Not in grants.\n\nBut in archived employee reviews from two years ago,\nyou find one buried reference:\na terminated researcher who mentioned "the ECHO division"\nin a complaint filing before it was quietly removed.\n\nThe researcher's name: redacted.\n\nAurora is dead.\nAnd whatever she worked on\nisn't supposed to exist.`,
      choices: [
        { text: "Go to the crime scene.",                          next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Save this and cover your search history.",        next: "S4_ARRIVE",  effect: { resolve: 1 } }
      ]
    },

    // ── FOTOĞRAF ──────────────────────────────────────────────────
    S3_PHOTO_WINDOW: {
      ambience: "corridor",
      cue: "whisperHit",
      effect: "glitch",
      bubbleStyle: "whisper",
      text: `The photograph is timestamped 03:08 AM.\n\nYou're in it. Standing at your window.\nFace visible. Building and floor identifiable.\n\nAngle from a building across the street —\nLevel 12, minimum. Professional equipment.\n\nAnd in the corner: a small icon.\nA MERIDIAN watermark.\n\nThey knew who you were before Aurora sent the message.\n\nWhy?`,
      choices: [
        { text: "Play Aurora's message. You need to know what she said.", next: "S2_LISTEN",  effect: { evidence: 1, resolve: 1 } },
        { text: "If they wanted to stop you, they already would have.",   next: "S4_ARRIVE",  effect: { resolve: 1 } }
      ]
    },

    // ── DİKKATLİ HAREKETLERİ ─────────────────────────────────────
    S3_CAREFUL: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Slow down. Think.\n\nAurora is dead.\nA photo proves MERIDIAN has eyes on your window.\nA message said they did something to you.\n\nYou don't know what.\n\nBut a woman chose you specifically.\nOut of three million people.\nThat has to mean something.\n\n07:23 AM. The news confirms it:\nCardiac arrest. Natural causes. Case closed.\n\nExcept it isn't.`,
      choices: [
        { text: "Go to the crime scene.",             next: "S4_ARRIVE",   effect: { resolve: 1, exposure: 1 } },
        { text: "Research Aurora before going out.",  next: "S3_RESEARCH", effect: { evidence: 1 } }
      ]
    },

    // ── AURORA ARAŞTIRMASI ────────────────────────────────────────
    S3_RESEARCH: {
      bubbleStyle: "echo",
      text: `Aurora Voss. 29. MERIDIAN founder's granddaughter.\n\nPhD in neural architecture at 24.\nLead researcher of an unnamed MERIDIAN division at 26.\nNo social media for the last 18 months.\nNo public appearances, interviews, or published papers\nafter joining the unnamed division.\n\nShe erased herself from public view\nat exactly the point she started working on ECHO.\n\nOne photograph survives — a gala, three years ago.\nShe is smiling. She looks like someone\nwho still believed in what she was building.`,
      choices: [
        { text: "Go to the crime scene.",              next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Try to find anyone she was close to.", next: "S4_ARRIVE",  effect: { trust: 1 } }
      ]
    },

    // ── SUÇA YERİNE VARMAK ────────────────────────────────────────
    S4_ARRIVE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      backdrop: "linear-gradient(180deg, rgba(8,10,22,0.20), rgba(0,0,0,0.60)), radial-gradient(circle at 50% 12%, rgba(201,75,58,0.08), transparent 20%)",
      text: `MERIDIAN Research Lab. Level 7.\nYellow tape across the main corridor.\nThree officers you don't recognize.\nSecurity personnel who are clearly not police.\n\nThe building was controlled before the body was cold.\n\nYou need to get inside.\n\nHow you do this depends on who you are.`,
      choices: [
        { text: "Flash your detective credentials. Official business.",         next: "S5_DET", effect: { evidence: 1 } },
        { text: "You looped their camera feed 40 minutes ago. You're already in.", next: "S5_HCK", effect: { evidence: 1, exposure: 1 } },
        { text: "You're press. A story on MERIDIAN is loading right now.",     next: "S5_JRN", effect: { trust: 1 } },
        { text: "Officer Malik is on duty. You trained together. He owes you.", next: "S5_EXP", effect: { trust: 1, resolve: 1 } }
      ]
    },

    S5_DET: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "echo",
      text: `Your credentials clear. Barely.\nThe desk officer checks three times before waving you through.\nSomeone makes a call. Eyes follow you down the corridor.\n\nYou have the authority to be here.\nBut someone is already working to change that.\n\nInside the lab: too clean.\nChemical smell layered over something they're covering.\nAurora's station arranged with artificial precision —\npeople don't leave their workspaces this way.\n\nSomeone tidied this\nafter she died.`,
      choices: [{ text: "Begin your examination of the scene.", next: "S6_CRIME_SCENE", effect: { evidence: 1 } }]
    },

    S5_HCK: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `You don't use the front entrance.\n\nCamera loop gives you four minutes thirty seconds.\nService elevator. Level 7.\nYou know the blind spot in their coverage grid.\n\nThe lab: sanitized — not by forensics, they haven't arrived yet.\nBy someone who knew they had a narrow window.\n\nYou run a LINK signal scan.\nEight registered devices in range. Normal.\n\nBut one unregistered signal. Faint. Moving slowly\nalong the east corridor.`,
      choices: [{ text: "Track the unregistered signal while you examine the scene.", next: "S6_CRIME_SCENE", effect: { evidence: 2 } }]
    },

    S5_JRN: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `The MERIDIAN spokesperson recognizes your name.\nThat means they know you've been investigating them.\n\nBut they can't afford to eject press right now.\nThey let you in. Restricted access. An escort. Three minders.\n\nWhile a PR rep talks over you, a lab technician catches your eye.\nShe glances deliberately toward a secondary workstation,\nthen back to her screen.\n\nShe's trying to show you something\nwithout being seen showing it.`,
      choices: [{ text: "Note the workstation. Examine the scene first.", next: "S6_CRIME_SCENE", effect: { trust: 1, evidence: 1 } }]
    },

    S5_EXP: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "whisper",
      text: `Malik recognizes you immediately.\nHe pulls you aside before anyone sees.\n\n"You shouldn't be here," he says. Not unkindly.\n\n"Neither should half the people inside."\n\nHe looks at the MERIDIAN security team. Something crosses his face.\n\nHe hands you a visitor lanyard.\n\n"Twenty minutes. Don't touch anything official.\nIf anyone asks — building permits."\n\nHe knows something is wrong here too.\nHe just doesn't know how wrong.`,
      choices: [{ text: "Go inside. Twenty minutes.", next: "S6_CRIME_SCENE", effect: { trust: 1, resolve: 1 } }]
    },

    // ── SUÇA YERİNDE ──────────────────────────────────────────────
    S6_CRIME_SCENE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Aurora's lab.\n\nThe more you look, the more wrong it becomes.\n\nCardiac arrest doesn't look like this.\nYou've seen cardiac arrest scenes.\n\nThree things don't fit:\n\nOne — her coffee cup is still warm. She died four hours ago.\nTwo — her research terminal is unlocked, displaying a blank document.\n  Every researcher's last action is to lock their terminal.\nThree — she has no LINK implant scar.\n  Every MERIDIAN employee is required to have one.`,
      choices: [
        { text: "Document all three discreetly. Tell no one.",                   next: "S7_DOCUMENT",      effect: { evidence: 2 } },
        { text: "Confront the MERIDIAN security lead directly.",                  next: "S7_CONFRONT",      effect: { exposure: 2, resolve: 1 } },
        { text: "Report your findings to Captain Yuen when he arrives.",         next: "S7_REPORT",        effect: { trust: 1 } },
        { text: "💎 Run a deeper scan. There's a fourth anomaly. [Premium]",     next: "S7_SCAN_PREMIUM",  effect: { evidence: 3 } }
      ]
    },

    S7_DOCUMENT: {
      bubbleStyle: "echo",
      text: `You photograph nothing. You write nothing in sight of cameras.\nYou use your memory.\n\nWarm coffee. Unlocked terminal. No LINK scar.\n\nThree things MERIDIAN either missed\nor left intentionally.\n\nThat means one of two things:\nThey were rushed.\nOr they want someone to chase these and see where they lead.`,
      choices: [{ text: "Felix Crane just arrived.", next: "S8_FELIX", effect: {} }]
    },

    S7_CONFRONT: {
      bubbleStyle: "echo",
      effect: "flash-red",
      text: `The MERIDIAN security lead listens to all three anomalies\nwith a completely flat expression.\n\n"I'll note that for the official report."\n\nHe walks away.\n\nTwo minutes later, you notice the coffee cup is gone.\n\nThey didn't miss it. They knew you'd find it.\nAnd now they know exactly what you're looking for.`,
      choices: [{ text: "Felix Crane just arrived.", next: "S8_FELIX", effect: { exposure: 1 } }]
    },

    S7_REPORT: {
      speaker: "Captain Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Captain Yuen", mood: "Evasive" },
      text: `Yuen listens. He nods. He does not write anything down.\n\nSomething is wrong about the way he's standing —\nslightly turned away, keeping the MERIDIAN team in his peripheral vision.\n\n"I'll look into it."\n\nHis eyes don't meet yours.\n\nHe's not afraid of you.\nHe's afraid of something else in this room.\n\nYou file that away.`,
      choices: [{ text: "Felix Crane just arrived.", next: "S8_FELIX", effect: { trust: 1 } }]
    },

    S7_SCAN_PREMIUM: {
      ambience: "digitalHum",
      cue: "mirrorRipple",
      bubbleStyle: "phone",
      text: `Your scan catches something no one else found.\n\nA residual LINK signal — not from a device in the room.\nFrom inside the building's relay infrastructure.\nEmbedded there. Hidden.\n\nSomeone with an unregistered LINK implant was in this room.\nLess than two hours ago.\nThey left through a service exit MERIDIAN's logs say was inactive.\n\nThe signal contains a partial ID fragment:\n\n  NULL — [REDACTED]\n\nYou don't know what that means yet.\nBut something about the shape of those characters\nfeel familiar in a way they shouldn't.`,
      choices: [{ text: "Felix Crane just arrived. Keep this to yourself.", next: "S8_FELIX", effect: { evidence: 1 } }]
    },

    // ── FELİX CRANE ───────────────────────────────────────────────
    S8_FELIX: {
      ambience: "corridor",
      cue: "whisperHit",
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane — MERIDIAN Security", mood: "Gracious" },
      text: `He arrives like he owns the room.\n\nTall. Well-dressed in the specific way of someone who has never been told no.\nHe extends a hand and introduces himself with practiced warmth.\n\n"Felix Crane. Head of Security.\nWe're devastated about Aurora. Absolutely devastated."\n\nA pause — perfectly timed.\n\n"I want to be completely transparent.\nWhatever you need. Full cooperation."\n\nHe is the most helpful person in this building.\nThat is exactly what worries you.`,
      choices: [
        { text: "Accept his offer. Cooperation means access.",        next: "S9_FELIX_TRUST",     effect: { trust: 1 } },
        { text: "Challenge him on the three anomalies. Watch him.",   next: "S9_FELIX_CHALLENGE", effect: { resolve: 1, exposure: 1 } },
        { text: "Say little. Observe.",                               next: "S9_FELIX_WATCH",     effect: { evidence: 1 } }
      ]
    },

    S9_FELIX_TRUST: {
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane", mood: "Pleased" },
      text: `Felix is delighted by your cooperation.\n\nHe opens three doors that would have required hours of paperwork.\nEvery question answered — smoothly, confidently, just enough detail to sound honest.\n\nAt some point you realize:\nhe has also been asking questions.\nAbout what you know. What you have. How you heard about Aurora.\n\nYou've been interviewing each other.\n\nHe's better at it than he pretends.`,
      choices: [{ text: "Captain Yuen just arrived. Twenty-three minutes late.", next: "S10_YUEN", effect: {} }]
    },

    S9_FELIX_CHALLENGE: {
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane", mood: "Attentive" },
      text: `You lay out the three anomalies.\n\nFelix listens without interrupting.\nHis expression doesn't change.\n\nThen, slowly:\n\n"Those are genuinely interesting observations."\n\nNot defensive. Not dismissive.\nInterested — as if he already knew them and is pleased you found them too.\n\n"I think we should speak privately. Very soon."\n\nYou've rattled nothing.\nBut you have his complete attention.\nThat may be the same thing.`,
      choices: [{ text: "Captain Yuen just arrived. Twenty-three minutes late.", next: "S10_YUEN", effect: { exposure: 1 } }]
    },

    S9_FELIX_WATCH: {
      bubbleStyle: "echo",
      text: `You say very little.\n\nFelix talks anyway. About Aurora, the lab, the tragedy.\nHow MERIDIAN takes researcher wellbeing extremely seriously.\n\nHe is very good. The warmth is real.\nBut once you're watching for it you see the architecture beneath:\nevery sentence is positioned, every detail chosen.\n\nHe's not telling you about Aurora.\nHe's managing what you'll think about her.\n\nHe's protecting something.\nAnd he doesn't know you've noticed.`,
      choices: [{ text: "Captain Yuen just arrived. Twenty-three minutes late.", next: "S10_YUEN", effect: { evidence: 1 } }]
    },

    // ── YUEN ──────────────────────────────────────────────────────
    S10_YUEN: {
      ambience: "corridor",
      cue: "clockShift",
      speaker: "Captain Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Captain Yuen", mood: "Late" },
      text: `Captain Yuen arrives twenty-three minutes after he was called.\n\nThat's nineteen minutes too long\nfor a priority-one scene involving a MERIDIAN executive.\n\nHe is a decorated officer. Twenty years on the force.\nHe does not look like a man who makes mistakes like that.\n\nHe looks like a man who arrived exactly when he was told to.\n\nHe still won't meet your eyes.`,
      choices: [
        { text: "Confront him directly. Something is wrong.",      next: "S11_YUEN_CONFRONT", effect: { resolve: 1, exposure: 1 } },
        { text: "Report the anomalies to him. Watch what he does.", next: "S11_YUEN_REPORT",   effect: { trust: 1 } },
        { text: "Leave him alone and watch where he goes.",         next: "S11_YUEN_WATCH",    effect: { evidence: 1 } }
      ]
    },

    S11_YUEN_CONFRONT: {
      speaker: "Captain Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Captain Yuen", mood: "Guarded" },
      text: `You step into his path.\n\n"You're late. For a scene this senior, you're very late."\n\nYuen stops. Looks at you — really looks, for the first time.\n\nSomething crosses his face. Not guilt. Not quite.\nMore like recognition.\n\n"I got held up," he says.\n\n"By who?"\n\nHe doesn't answer. He moves past you.\n\nBut you notice his hands:\nperfectly still. Trained stillness.\nHe's been waiting for someone to ask him that.`,
      choices: [{ text: "A woman in the hallway is watching you.", next: "S12_NADIA_SPOT", effect: {} }]
    },

    S11_YUEN_REPORT: {
      speaker: "Captain Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Captain Yuen", mood: "Careful" },
      text: `Yuen listens carefully this time.\nHe writes each anomaly down.\n\nThen:\n"Don't share this with the MERIDIAN team.\nThese go in the official record. Not with them."\n\nThe first time he's told you to do anything except stay out of the way.\nHe won't tell you what he knows.\n\nBut he just put himself on the opposite side of someone\nhe is clearly afraid of.\n\nThat's something.`,
      choices: [{ text: "A woman in the hallway is watching you.", next: "S12_NADIA_SPOT", effect: { trust: 1 } }]
    },

    S11_YUEN_WATCH: {
      bubbleStyle: "echo",
      text: `You keep your distance and watch.\n\nYuen speaks to no one from MERIDIAN voluntarily.\nHe inspects the scene with the thoroughness of someone doing their job.\n\nBut every thirty seconds, he checks a specific corner of the room.\nSame corner. Same angle.\n\nLike he's looking for something he doesn't want to find.\nOr something he's afraid is still there.`,
      choices: [{ text: "A woman in the hallway is watching you.", next: "S12_NADIA_SPOT", effect: { evidence: 1 } }]
    },

    // ── NADİA — ZAMANLI KARAR ─────────────────────────────────────
    S12_NADIA_SPOT: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "echo",
      timedChoice: true,
      timedSeconds: 10,
      text: `A young woman in the hallway.\n\nNervous in a specific way — not grief. Fear.\nShe's been watching you for the last four minutes.\nWhen you notice her, her eyes go to the floor immediately.\n\nShe turns and walks slowly toward the east stairwell.\n\nShe wants you to follow her\nwithout it looking like she asked.`,
      choices: [
        { text: "⏱ Follow her now.",                  next: "S13_NADIA_FOLLOW", effect: { trust: 1 },   timedFallback: false },
        { text: "⏱ Finish the crime scene first.",    next: "S13_NADIA_MISS",   effect: { evidence: 1 }, timedFallback: true  }
      ]
    },

    S13_NADIA_FOLLOW: {
      ambience: "corridor",
      cue: "clockShift",
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei — Lab Assistant", mood: "Terrified" },
      text: `She pulls you into the stairwell. Checks the landing. Checks again.\n\nShe's younger than you expected. Late twenties. Hands shaking slightly.\n\n"You were sent the message."\nNot a question.\n\n"Aurora told me she had a contact. Someone outside the system.\nSomeone they wouldn't think to monitor."\n\nShe presses something into your hand:\na small encrypted storage drive.\n\n"Her personal research. Off-system. Everything she found about ECHO.\nThey don't know this exists."\n\nHer voice drops to almost nothing.\n\n"Leave. And don't come back here."`,
      choices: [
        { text: "Accept the drive. Promise nothing.",           next: "S14_DRIVE",       effect: { evidence: 2, trust: 1 } },
        { text: "Ask her what Project ECHO actually is.",       next: "S14_NADIA_ECHO",  effect: { evidence: 1, exposure: 1 } },
        { text: "Ask how Aurora chose you as the contact.",     next: "S14_NADIA_WHY",   effect: { resolve: 1 } }
      ]
    },

    S13_NADIA_MISS: {
      bubbleStyle: "echo",
      text: `You finish the crime scene.\n\nThe woman is gone when you check the hallway.\nAn officer tells you she left — distressed.\n\nShe had something for you.\nYou don't know what.\n\nThe missed contact sits differently than a regular mistake.\nLike a sentence left incomplete at exactly the wrong word.\n\nYou'll try to find her later.\nIf later is still an option.`,
      choices: [{ text: "Leave the scene. Go home.", next: "S15_HOME", effect: {} }]
    },

    S14_DRIVE: {
      bubbleStyle: "echo",
      text: `You take the drive.\n\nNadia disappears through a different exit than she came in.\n\nYou keep the drive in your inside pocket.\nDon't look at it here. Don't think about it visibly.\n\nYou know how surveillance works:\nthey don't catch what you found.\nThey catch what you do with it.`,
      choices: [{ text: "Leave the scene. Go home.", next: "S15_HOME", effect: { evidence: 1 } }]
    },

    S14_NADIA_ECHO: {
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei", mood: "Afraid to say it" },
      text: `Nadia looks at you for a long moment.\n\n"ECHO doesn't just erase memory," she says, very quietly.\n"It replaces it. They overwrite neural architecture.\nNew history. New personality. New identity. The whole stack."\n\nShe pushes the drive harder into your palm.\n\n"Aurora found the subject list six weeks ago.\nShe found a name on it that she recognized.\nThat's when she contacted you."\n\n"Whose name?" you ask.\n\nNadia looks like she might be sick.\n\n"Yours."`,
      choices: [{ text: "Take the drive. Leave now.", next: "S15_HOME", effect: { evidence: 2, resolve: 1, trust: 1 } }]
    },

    S14_NADIA_WHY: {
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei", mood: "Searching" },
      text: `Nadia pauses.\n\n"Your name was in the files," she says carefully.\n"That's all she told me.\nWhatever ECHO did — it involved you."\n\nShe holds your gaze.\n\n"She thought if anyone would follow this to the end,\nit was someone who already had something to find."\n\nA breath.\n\n"She trusted you before she knew you.\nBecause of what was done to you.\nNot despite it."`,
      choices: [{ text: "Take the drive. Leave.", next: "S15_HOME", effect: { resolve: 1, trust: 1, evidence: 1 } }]
    },

    // ── EVE DÖNÜŞ ─────────────────────────────────────────────────
    S15_HOME: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `You return to your apartment at 1:47 PM.\n\nYou've been careful:\nvaried your route, checked twice for surveillance,\navoided public transit.\n\nThe front door of your apartment is unlocked.\n\nYou locked it this morning.\nYou always lock it.\n\nYou stand in the corridor for eleven seconds.\n\nThe apartment is dark. Quiet.\nNothing visible through the gap.`,
      choices: [
        { text: "Enter carefully. Search methodically.",    next: "S16_SEARCH", effect: { resolve: 1 } },
        { text: "Call someone before you go in.",          next: "S16_CALL",   effect: { trust: 1 } },
        { text: "Leave. Trust your instincts.",            next: "S16_LEAVE",  effect: { exposure: 1 } }
      ]
    },

    S16_SEARCH: {
      ambience: "roomTone",
      cue: "glassTap",
      bubbleStyle: "echo",
      text: `The apartment has been searched.\nProfessionally. With care.\nMost people wouldn't notice.\n\nYou notice:\n\nA drawer 3mm further open than you leave it.\nYour chair 4 centimeters from the wall instead of 6.\nThe device charger at the wrong angle.\n\nThey were looking for something specific.\nThey didn't find it — or they would have taken it.\n\nOr they already have everything they need,\nand they wanted you to know they were here.`,
      choices: [{ text: "Check the desk.", next: "S17_IMPLANT", effect: {} }]
    },

    S16_CALL: {
      ambience: "roomTone",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `You call the one person you trust.\n\nNo answer. Voicemail.\n\nYou hang up without leaving a message.\n\nThe apartment is quiet. Nothing moves.\n\nYou go inside anyway.\n\nYou've seen the photograph:\nMERIDIAN has eyes on your window.\nIf they wanted to hurt you here,\nthey would have done it before now.\n\nThe apartment has been searched. Carefully. Professionally.\nThey were looking for something.`,
      choices: [{ text: "Check the desk.", next: "S17_IMPLANT", effect: { trust: 1 } }]
    },

    S16_LEAVE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `You start to leave.\n\nThen you stop.\n\nAurora is dead. The message is gone from official records.\nYou are the only person in this city who heard it.\n\nYou have a drive in your pocket with her research.\nSomeone has been inside your apartment.\n\nLeaving means leaving whatever they placed inside.\nOr whatever they removed.\nOr whatever they want you to find.\n\nYou go inside.`,
      choices: [{ text: "Check the desk.", next: "S17_IMPLANT", effect: {} }]
    },

    // ── BÖLÜM 1 FİNALİ — LINK IMPLANT ────────────────────────────
    S17_IMPLANT: {
      ambience: "memory",
      cue: "memoryHit",
      effect: "glitch",
      bubbleStyle: "memory",
      backdrop: "linear-gradient(180deg, rgba(40,8,8,0.30), rgba(0,0,0,0.58)), radial-gradient(circle at 50% 70%, rgba(201,75,58,0.14), transparent 20%)",
      text: `Your desk.\n\nThe note you wrote this morning — Aurora's last words,\ncopied in your own handwriting — is gone.\n\nThey took the only physical record.\n\nBut they left something.\n\nA small object on the desk where the note was.\n\nYou pick it up.\n\nA LINK implant. Surgical grade.\nThe kind implanted directly at the base of the skull.\n\nOn its casing, etched with a precision tool:\n\na name.\n\nNot the name you use now.\nA name you don't recognize.\n\nBut something inside you —\nsomething that doesn't live in your conscious memory —\n\nknows exactly what it means.`,
      choices: [
        { text: "Continue to Episode 2 — Ghost Protocol →",    next: "EPISODE_1_END", effect: { resolve: 1 } }
      ]
    },

    EPISODE_1_END: {
      ending: true,
      title:  "END OF EPISODE 1 — DEAD FREQUENCY",
      text:   `A woman is dead.\nShe chose you before she knew you.\nShe said they did something to you.\n\nOn your desk:\nan implant with a name you should not recognize.\nBut you do.\n\nAurora's drive is in your pocket.\nThe city is watching.\nThe investigation has barely begun.\n\nAnd somewhere in the silence between what you remember\nand what that name means —\nthere is the shape of a truth\nyou are not sure you want to find.`,
      sub:    "Episode 2 — Ghost Protocol — unlocks with energy, an ad, or premium currency. 💎"
    }

  }, // end en

  // ─────────────────────────────────────────────────────────────────
  //  TÜRKÇE
  // ─────────────────────────────────────────────────────────────────
  tr: {

    S1: {
      ambience: "roomTone",
      cue: "phoneBuzz",
      bubbleStyle: "echo",
      backdrop: "radial-gradient(circle at 40% 18%, rgba(201,75,58,0.10), transparent 30%), linear-gradient(180deg, rgba(8,8,16,0.20), rgba(2,2,8,0.56))",
      text: `03:14.\n\nCihazın bu saatte sinyal almaması gerekiyor.\nŞifreli kanal izlemeyi üç ay önce devre dışı bıraktın.\n\nYine de—\n\nTek bir gelen iletim. Kaynak: karartılmış.\nŞifreleme: askeri düzey.\nGönderen kimliği yavaşça çözülüyor...\n\n  AURORA VOSS\n\nSesli mesaj. Yedi saniye uzunluğunda.`,
      choices: [
        { text: "Mesajı dinle.",                               next: "S2_LISTEN",  effect: { evidence: 1 } },
        { text: "Önce sinyali izle.",                          next: "S2_TRACE",   effect: { evidence: 1, exposure: 1 } },
        { text: "Sil. Bu işe karışmak istemiyorsun.",          next: "S2_DELETE",  effect: { exposure: 1 } }
      ]
    },

    S2_LISTEN: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      speaker: "Aurora Voss",
      bubbleStyle: "phone",
      portrait: { initial: "AV", role: "Aurora Voss", mood: "Korku İçinde" },
      backdrop: "radial-gradient(circle at 50% 20%, rgba(74,143,212,0.14), transparent 28%), linear-gradient(180deg, rgba(6,18,32,0.30), rgba(0,0,0,0.52))",
      text: `Statik gürültü. Sonra onun sesi — alçak, acil, bir fısıltıdan biraz yüksek.\n\n"Bu gece beni silecekler.\nECHO denek dosyalarını buldum.\nSana ne yaptıklarını buldum.\n\nÖlü kanalı kontrol et — 2.47. Her şey orada.\n\nGüvenme—"\n\nKeskin bir kesilme. Statik.\n\nYedi saniye. Hepsi bu.`,
      choices: [
        { text: "Tekrar çal. Her kelimeyi yaz.",               next: "S3_RECORDED",  effect: { evidence: 1, resolve: 1 } },
        { text: "'Sana ne yaptıklarını' — bu ne anlama geliyor?", next: "S3_CONFUSION", effect: { resolve: 1 } },
        { text: "Kaydet ve hemen 2.47 kanalını bul.",           next: "S3_SIGNAL",    effect: { evidence: 2 } }
      ]
    },

    S2_TRACE: {
      ambience: "digitalHum",
      cue: "clockShift",
      bubbleStyle: "phone",
      backdrop: "radial-gradient(circle at 50% 18%, rgba(74,143,212,0.16), transparent 22%), linear-gradient(180deg, rgba(4,12,28,0.32), rgba(0,0,0,0.50))",
      text: `İzlemeyi başlatıyorsun.\n\nSinyal sana ulaşmadan önce dört aktarıcıdan geçmiş —\nhepsi MERIDIAN altyapısı. Voss'taki her şey onlardan geçer.\n\nKaynak: MERIDIAN Araştırma Laboratuvarı — 7. Kat.\nGönderim saati: 02:58.\nGönderen: AURORA VOSS, Baş Araştırmacı, Proje ECHO.\n\nProje ECHO'yu hiç duymamışsın.\n\nAma bu şehirdeki üç milyon kişi arasından\nseni seçti.`,
      choices: [
        { text: "Mesajı şimdi dinle.",                         next: "S2_LISTEN",     effect: { evidence: 1 } },
        { text: "ECHO için MERIDIAN kayıtlarını ara.",         next: "S3_ECHO_SEARCH",effect: { evidence: 1 } },
        { text: "İzlemenin ekran görüntüsünü al ve izlerini kapat.", next: "S3_CAREFUL", effect: { resolve: 1 } }
      ]
    },

    S2_DELETE: {
      ambience: "roomTone",
      cue: "glassTap",
      bubbleStyle: "whisper",
      text: `Mesajı siliyorsun.\n\nBuna gerek yok. Bunu istemiyorsun.\n\nÜç dakika geçiyor.\n\nCihazın ikinci bir iletim alıyor.\nAynı kaynak. Aynı şifreleme.\nAma bu farklı.\n\nBir görsel dosya.\n\nBir fotoğraf.\n\nSenin.\n\nBu gece, pencerenin dışından çekilmiş.\nZaman damgası altı dakika önce.`,
      choices: [
        { text: "Fotoğrafı aç.",                               next: "S3_PHOTO_WINDOW",effect: { exposure: 1, resolve: 1 } },
        { text: "Fotoğrafın nereden çekildiğini izle.",        next: "S2_TRACE",        effect: { evidence: 1, exposure: 1 } },
        { text: "Hemen pencereden uzaklaş.",                   next: "S3_CAREFUL",      effect: { resolve: 1 } }
      ]
    },

    S3_RECORDED: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Dört kez dinliyorsun.\n\nÜçüncü dinleyişte bir şey fark ediyorsun:\nSon kelimesi rastgele statik değil.\nBir ismin ortasında kesildi.\n\nDört, belki beş harf. F ile başlıyor.\n\nMesajı kelimesi kelimesine yazıp cihazı saklıyorsun.\n\n──\n\n07:23. Haber bildirimi:\n\nAURORA VOSS, 29 — MERIDIAN BAŞ ARAŞTIRMACISI\nLABORAFUVARINDA ÖLÜ BULUNDU.\nÖlüm sebebi: kalp durması.`,
      choices: [
        { text: "Hemen suç mahalline git.",                    next: "S4_ARRIVE",     effect: { evidence: 1, exposure: 1 } },
        { text: "Önce Aurora'yı araştır.",                     next: "S3_RESEARCH",   effect: { evidence: 1 } },
        { text: "Her şeyden önce 2.47 ölü kanalını bul.",      next: "S3_SIGNAL",     effect: { evidence: 2 } }
      ]
    },

    S3_CONFUSION: {
      ambience: "memory",
      cue: "mirrorRipple",
      bubbleStyle: "memory",
      text: `"Sana ne yaptıklarını."\n\nYirmi dakika o cümleyle oturuyorsun.\n\nAnıların sağlam hissettiriyor. İsmin. İşin. Evin.\nHepsi yerli yerinde.\n\nO zaman neden bu cümle farklı oturuyor?\nÇözülecek bir gizemmiş gibi değil.\nZaten bilmen gereken bir şey hakkında uyarıymış gibi.\n\n07:23. Haber bildirimi:\n\nAURORA VOSS — ÖLMÜŞ. KALP DURUMU.\n\nBu gece onu sileceklerini söyledi.\nHaklıydı.\nVe uyarıyı sana gönderdi.`,
      choices: [
        { text: "Suç mahalline git.",                          next: "S4_ARRIVE",      effect: { resolve: 1, exposure: 1 } },
        { text: "Proje ECHO'yu araştır.",                      next: "S3_ECHO_SEARCH", effect: { evidence: 1 } },
        { text: "Bahsettiği ölü kanalı kontrol et — 2.47.",    next: "S3_SIGNAL",       effect: { evidence: 1 } }
      ]
    },

    S3_SIGNAL: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `Kanal 2.47. Ölü hava. Yıllardır burada yayın yok.\n\nAma aktif tarama yapınca buluyorsun:\npassif bir veri akışı, sıkıştırılmış, uyuyor.\n\nErişmek için 64 karakterlik bir kilit anahtarı gerekiyor.\n\nAurora burada bir şeyler sakladı —\nözellikle bu kanalda, çünkü diğer her şeyi izliyorlar.\n\nAnahtar henüz sende yok.\n\n──\n\n07:23. Aurora Voss ölümü teyit edildi.`,
      choices: [
        { text: "Sahneye git. Anahtar orada olabilir.",        next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Kanalı işaretle. Şifre üzerinde çalışmaya başla.", next: "S3_CAREFUL", effect: { evidence: 1 } }
      ]
    },

    S3_ECHO_SEARCH: {
      bubbleStyle: "echo",
      text: `MERIDIAN'ın halka açık belgelerini arıyorsun.\n\nProje ECHO görünmüyor.\nYıllık raporlarda değil. Patentlerde değil. Hiçbir yerde.\n\nAma iki yıl önceki arşivlenmiş çalışan değerlendirmelerinde\ngömülü tek bir referans buluyorsun:\nişten çıkarılan bir araştırmacının "ECHO birimi"nden bahsettiği\nbir şikayet dosyası — sessizce kaldırılmadan önce.\n\nAraştırmacının adı: sansürlenmiş.\n\nAurora ölmüş.\nVe üzerinde çalıştığı şeyin var olmaması gerekiyor.`,
      choices: [
        { text: "Suç mahalline git.",                          next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Bunu kaydet ve arama geçmişini temizle.",     next: "S4_ARRIVE",  effect: { resolve: 1 } }
      ]
    },

    S3_PHOTO_WINDOW: {
      ambience: "corridor",
      cue: "whisperHit",
      effect: "glitch",
      bubbleStyle: "whisper",
      text: `Fotoğrafın zaman damgası 03:08.\n\nSensin. Pencerede duruyorsun.\nYüzün görünür. Bina ve kat belirlenebilir.\n\nAçı karşıdaki binadan — en az 12. kat. Profesyonel ekipman.\n\nBir köşede küçük bir simge:\nMERIDIAN filigranı.\n\nAurora mesajı göndermeden önce\nsenin kim olduğunu zaten biliyorlardı.\n\nNeden?`,
      choices: [
        { text: "Aurora'nın mesajını çal. Ne dediğini bilmen lazım.",  next: "S2_LISTEN",  effect: { evidence: 1, resolve: 1 } },
        { text: "Seni durdurmak isteseydiler, zaten yaparlardı.",      next: "S4_ARRIVE",  effect: { resolve: 1 } }
      ]
    },

    S3_CAREFUL: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Yavaşla. Düşün.\n\nAurora ölmüş.\nBir fotoğraf MERIDIAN'ın pencerenizi izlediğini kanıtlıyor.\nBir mesaj sana bir şeyler yaptıklarını söyledi.\n\nNe yaptıklarını bilmiyorsun.\n\nAma bir kadın seni seçti — özellikle.\nÜç milyonluk bir şehirden.\nBunun bir anlamı olmak zorunda.\n\n07:23. Haber teyit ediyor:\nKalp durması. Doğal sebepler. Dava kapandı.\n\nKapanmadı.`,
      choices: [
        { text: "Suç mahalline git.",                          next: "S4_ARRIVE",   effect: { resolve: 1, exposure: 1 } },
        { text: "Çıkmadan önce Aurora'yı araştır.",            next: "S3_RESEARCH", effect: { evidence: 1 } }
      ]
    },

    S3_RESEARCH: {
      bubbleStyle: "echo",
      text: `Aurora Voss. 29. MERIDIAN kurucusunun torunu.\n\n24 yaşında sinir mimarisi alanında doktora.\n26 yaşında adsız bir MERIDIAN bölümünde baş araştırmacı.\nSon 18 ayda sosyal medya yok.\nAdsız birime katıldıktan sonra hiç kamuoyu önüne çıkmamış,\nhiç röportaj vermemiş, makale yayınlamamış.\n\nKendini ECHO üzerinde çalışmaya başladığı tam anda\nkamuoyundan sildi.\n\nÜç yıl öncesine ait tek bir fotoğraf var — bir MERIDIAN galası.\nGülümsüyor. İnşa ettiği şeye hâlâ inanan\nbiri gibi görünüyor.`,
      choices: [
        { text: "Suç mahalline git.",                          next: "S4_ARRIVE",  effect: { evidence: 1, exposure: 1 } },
        { text: "Yakın olduğu birini bulmaya çalış.",          next: "S4_ARRIVE",  effect: { trust: 1 } }
      ]
    },

    S4_ARRIVE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      backdrop: "linear-gradient(180deg, rgba(8,10,22,0.20), rgba(0,0,0,0.60)), radial-gradient(circle at 50% 12%, rgba(201,75,58,0.08), transparent 20%)",
      text: `MERIDIAN Araştırma Laboratuvarı. 7. Kat.\nAna koridorda sarı bant.\nTanımadığın üç memur.\nAçıkça polis olmayan güvenlik personeli.\n\nBina, ceset soğumadan kontrol altına alındı.\n\nİçeri girmen gerekiyor.\n\nBunu nasıl yapacağın, kim olduğuna bağlı.`,
      choices: [
        { text: "Dedektif kimliğini göster. Resmi iş.",               next: "S5_DET", effect: { evidence: 1 } },
        { text: "40 dakika önce kamera akışlarını döngüye aldın. Zaten içerisindesin.", next: "S5_HCK", effect: { evidence: 1, exposure: 1 } },
        { text: "Basınsın. MERIDIAN hakkında bir haber şu an yükleniyor.", next: "S5_JRN", effect: { trust: 1 } },
        { text: "Nöbetteki memur Malik. Birlikte eğitim yaptınız. Sana borçlu.", next: "S5_EXP", effect: { trust: 1, resolve: 1 } }
      ]
    },

    S5_DET: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "echo",
      text: `Kimliğin geçiyor. Güçlükle.\nMasa memuru üç kez kontrol ediyor.\nBiri birini arıyor. Gözler koridorda seni izliyor.\n\nBurada bulunma yetkin var.\nAma biri bunu değiştirmeye zaten çalışıyor.\n\nLaboratuvar içinde: gereğinden temiz.\nKimyasal koku, örtbas etmeye çalıştıkları bir şeyin üzerine sinmiş.\nAurora'nın istasyonu yapay bir kesinlikle düzenlenmiş —\ninsanlar çalışma alanlarını böyle bırakmaz.\n\nBirisi onu öldükten sonra düzenledi.`,
      choices: [{ text: "Sahneyi incelemeye başla.", next: "S6_CRIME_SCENE", effect: { evidence: 1 } }]
    },

    S5_HCK: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `Ön girişi kullanmıyorsun.\n\nKamera döngüsü sana dört dakika otuz saniye kazandırıyor.\nServis asansörü. 7. Kat.\nKapsama gridindeki kör noktayı biliyorsun.\n\nLaboratuvar: adli tıp henüz gelmedi, ama temizlenmiş —\ndar bir pencereye sahip olduğunu bilen biri tarafından.\n\nLINK sinyal taraması çalıştırıyorsun.\nAlanda sekiz kayıtlı cihaz. Normal.\n\nAma bir tane kayıt dışı sinyal. Zayıf. Doğu koridorunda\nyavaşça hareket ediyor.`,
      choices: [{ text: "Sahneyi incelerken kayıtsız sinyali izle.", next: "S6_CRIME_SCENE", effect: { evidence: 2 } }]
    },

    S5_JRN: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `MERIDIAN sözcüsü adını tanıyor.\nYani MERIDIAN'ı araştırdığını biliyorlar.\n\nAma şu an basını kovamayacakları için seni alıyorlar.\nKısıtlı erişim. Refakatçi. Üç gözetmen.\n\nBir PR temsilcisi konuşurken\nbir laboratuvar teknisyeni gözünüze çarpıyor.\nYardımcı bir iş istasyonuna kasıtlı olarak bakıyor, sonra ekranına dönüyor.\n\nYardım etmek istiyor —\ngörünmeden.`,
      choices: [{ text: "İş istasyonunu not al. Önce sahneyi incele.", next: "S6_CRIME_SCENE", effect: { trust: 1, evidence: 1 } }]
    },

    S5_EXP: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "whisper",
      text: `Malik seni hemen tanıyor.\nKimse görmeden bir kenara çekiyor.\n\n"Burada olmamalısın," diyor. Kötü niyetle değil.\n\n"İçerideki insanların yarısı da olmamalı."\n\nMERIDIAN güvenlik ekibine bakıyor. Yüzünden bir şey geçiyor.\n\nSana bir ziyaretçi kordon uzatıyor.\n\n"Yirmi dakika. Resmi hiçbir şeye dokunma.\nBiri sorarsa — bina izinleri."\n\nO da burada bir şeylerin yanlış olduğunu biliyor.\nNe kadar yanlış olduğunu henüz bilmiyor.`,
      choices: [{ text: "İçeri gir. Yirmi dakika.", next: "S6_CRIME_SCENE", effect: { trust: 1, resolve: 1 } }]
    },

    S6_CRIME_SCENE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Aurora'nın laboratuvarı.\n\nNe kadar çok baksan, o kadar yanlış hissettiriyor.\n\nKalp durması böyle görünmüyor.\nKalp durması sahneleri gördün.\n\nÜç şey uymuyor:\n\nBir — kahve bardağı hâlâ ılık. Dört saat önce öldü.\nİki — araştırma terminali kilitli değil, boş bir belge görüntülüyor.\n  Her araştırmacının son eylemi terminalini kilitlemektir.\nÜç — LINK implant izi yok.\n  Her MERIDIAN çalışanının implant takması zorunlu.`,
      choices: [
        { text: "Üçünü de dikret şekilde belgele. Kimseye söyleme.",      next: "S7_DOCUMENT",     effect: { evidence: 2 } },
        { text: "Yetkililere doğrudan meydan oku.",                        next: "S7_CONFRONT",     effect: { exposure: 2, resolve: 1 } },
        { text: "Bulgularını Yüzbaşı Yuen gelince bildir.",                next: "S7_REPORT",       effect: { trust: 1 } },
        { text: "💎 Daha derin tarama yap. Dördüncü bir anomali var. [Premium]", next: "S7_SCAN_PREMIUM", effect: { evidence: 3 } }
      ]
    },

    S7_DOCUMENT: {
      bubbleStyle: "echo",
      text: `Kameralar görmeden hiçbir şey fotoğraflayıp yazmıyorsun.\nHafızanı kullanıyorsun.\n\nIlık kahve. Kilitli olmayan terminal. LINK izi yok.\n\nMERIDIAN'ın ya gözden kaçırdığı\nya da bırakmayı seçtiği üç şey.\n\nBu iki anlama geliyor:\nAcelesi vardı.\nYa da biri bunları bulsun ve peşinden gitsin diye bıraktı.`,
      choices: [{ text: "Felix Crane az önce geldi.", next: "S8_FELIX", effect: {} }]
    },

    S7_CONFRONT: {
      bubbleStyle: "echo",
      effect: "flash-red",
      text: `MERIDIAN güvenlik şefi üç anomaliyi de tamamen düz bir ifadeyle dinliyor.\n\n"Resmi rapora not alacağım."\n\nYürüyüp gidiyor.\n\nİki dakika sonra kahve bardağının sahneden kaldırıldığını fark ediyorsun.\n\nGözden kaçırmadılar. Ne aradığını zaten biliyorlardı.\nVe şimdi tam olarak neyi aradığını biliyorlar.`,
      choices: [{ text: "Felix Crane az önce geldi.", next: "S8_FELIX", effect: { exposure: 1 } }]
    },

    S7_REPORT: {
      speaker: "Yüzbaşı Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Yüzbaşı Yuen", mood: "Kaçınan" },
      text: `Yuen dinliyor. Başını sallıyor. Hiçbir şey yazmıyor.\n\nDuruşunda yanlış bir şey var —\nbiraz yana dönmüş, MERIDIAN ekibini görüş alanında tutuyor.\n\n"İnceleyeceğim."\n\nGözleri seninle buluşmuyor.\n\nSenden korkmuyordu.\nBu odadaki başka bir şeyden korkuyor.\n\nBunu not al.`,
      choices: [{ text: "Felix Crane az önce geldi.", next: "S8_FELIX", effect: { trust: 1 } }]
    },

    S7_SCAN_PREMIUM: {
      ambience: "digitalHum",
      cue: "mirrorRipple",
      bubbleStyle: "phone",
      text: `Tarama başkalarının kaçırdığı bir şey yakalıyor.\n\nKalıntı bir LINK sinyali — odadaki bir cihazdan değil.\nBinanın röle altyapısının içine gömülmüş.\nSaklı.\n\nKayıtsız bir LINK implantına sahip biri bu odadaydı.\nİki saatten az önce.\nMERIDIAN'ın kayıtlarının aktif olmadığını söylediği\nbir servis çıkışından ayrıldı.\n\nSinyalde kısmi bir kimlik parçası var:\n\n  NULL — [SİLİNMİŞ]\n\nNe anlama geldiğini henüz bilmiyorsun.\nAma o karakter şekli\nolmaması gereken bir şekilde tanıdık hissettiriyor.`,
      choices: [{ text: "Felix Crane az önce geldi. Bunu kendin için sakla.", next: "S8_FELIX", effect: { evidence: 1 } }]
    },

    S8_FELIX: {
      ambience: "corridor",
      cue: "whisperHit",
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane — MERIDIAN Güvenlik", mood: "Nazik" },
      text: `Odanın sahibi gibi geliyor. Çünkü öyle.\n\nUzun boylu. Hiç hayır denilmemiş birinin kendine özgü şıklığıyla giyinmiş.\nEline uzanıp alıştırılmış bir sıcaklıkla kendini tanıtıyor.\n\n"Felix Crane. Güvenlik Şefi.\nAurora için mahvolmuş durumdayız. Kesinlikle mahvolmuş."\n\nTam zamanlanmış bir duraklama.\n\n"Tamamen şeffaf olmak istiyorum.\nNeye ihtiyacın olursa. Tam işbirliği."\n\nBu binada en yardımsever insan o.\nBu tam olarak seni endişelendiren şey.`,
      choices: [
        { text: "Teklifini kabul et. İşbirliği = erişim.",             next: "S9_FELIX_TRUST",     effect: { trust: 1 } },
        { text: "Üç anomaliyle ona meydan oku. Tepkisini izle.",        next: "S9_FELIX_CHALLENGE", effect: { resolve: 1, exposure: 1 } },
        { text: "Az konuş. Gözlemle.",                                  next: "S9_FELIX_WATCH",     effect: { evidence: 1 } }
      ]
    },

    S9_FELIX_TRUST: {
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane", mood: "Memnun" },
      text: `Felix işbirliğinden memnun.\n\nSaatlerce evrak gerektirecek üç kapıyı açıyor.\nHer soru yanıtlanıyor — akıcı, kendinden emin, dürüstmüş gibi görünecek kadar ayrıntılı.\n\nBir noktada fark ediyorsun:\nO da soru sormuş.\nNe bildiğin hakkında. Neyin var olduğu hakkında. Aurora'yı nasıl duyduğun hakkında.\n\nBirbirinizle röportaj yapmışsınız.\n\nGöründüğünden daha iyi.`,
      choices: [{ text: "Yüzbaşı Yuen az önce geldi. Yirmi üç dakika geç.", next: "S10_YUEN", effect: {} }]
    },

    S9_FELIX_CHALLENGE: {
      speaker: "Felix Crane",
      bubbleStyle: "echo",
      portrait: { initial: "FC", role: "Felix Crane", mood: "Dikkatli" },
      text: `Üç anomaliyi sıralıyorsun.\n\nFelix kesmeden dinliyor.\nİfadesi değişmiyor.\n\nSonra, yavaşça:\n\n"Bunlar gerçekten ilginç gözlemler."\n\nSavunmacı değil. Küçümseyici değil.\nİlgili — sanki bunları zaten biliyormuş ve sen de bulmuş olmanla memnunmuş gibi.\n\n"Çok yakında özel olarak konuşmalıyız."\n\nHiçbir şeyi sarsmadın.\nAma tam dikkatini aldın.\nBelki aynı şeydir.`,
      choices: [{ text: "Yüzbaşı Yuen az önce geldi. Yirmi üç dakika geç.", next: "S10_YUEN", effect: { exposure: 1 } }]
    },

    S9_FELIX_WATCH: {
      bubbleStyle: "echo",
      text: `Çok az şey söylüyorsun.\n\nFelix yine de konuşuyor. Aurora hakkında, laboratuvar hakkında, trajedi hakkında.\nMERIDIAN'ın araştırmacı refahına ne kadar önem verdiği hakkında.\n\nÇok iyi. Sıcaklık gerçek.\nAma bir kez fark ettikten sonra altta yatan mimariyi görüyorsun:\nher cümle konumlandırılmış, her detay seçilmiş.\n\nSana Aurora hakkında bilgi vermiyordu.\nOnun hakkında ne düşüneceğini yönetiyordu.\n\nBir şeyi koruyor.\nVe fark ettiğini bilmiyor.`,
      choices: [{ text: "Yüzbaşı Yuen az önce geldi. Yirmi üç dakika geç.", next: "S10_YUEN", effect: { evidence: 1 } }]
    },

    S10_YUEN: {
      ambience: "corridor",
      cue: "clockShift",
      speaker: "Yüzbaşı Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Yüzbaşı Yuen", mood: "Geç Kalmış" },
      text: `Yüzbaşı Yuen, arandıktan yirmi üç dakika sonra geliyor.\n\nBir MERIDIAN yöneticisini kapsayan birinci öncelikli bir sahne için\no on dokuz dakika fazla.\n\nDekorasyonlu bir subay. Yirmi yıllık kıdem.\nBöyle hatalar yapan biri gibi görünmüyor.\n\nTam olarak söylendiğinde gelen biri gibi görünüyor.\n\nHâlâ gözlerin seninle buluşmak istemiyor.`,
      choices: [
        { text: "Doğrudan yüzleş. Bir şeyler yanlış.",                next: "S11_YUEN_CONFRONT", effect: { resolve: 1, exposure: 1 } },
        { text: "Anomalileri bildir. Ne yapacağını gör.",              next: "S11_YUEN_REPORT",   effect: { trust: 1 } },
        { text: "Yalnız bırak ve nereye gittiğini izle.",              next: "S11_YUEN_WATCH",    effect: { evidence: 1 } }
      ]
    },

    S11_YUEN_CONFRONT: {
      speaker: "Yüzbaşı Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Yüzbaşı Yuen", mood: "Rahatsız" },
      text: `Yolunu kesiyorsun.\n\n"Geç kaldın. Bu kıdemdeki bir ölüm sahnesi için çok geç kaldın."\n\nYuen duruyor. Sana bakıyor — ilk kez gerçekten.\n\nYüzünden bir şey geçiyor. Suçluluk değil tam olarak.\nDaha çok tanıma gibi.\n\n"Takıldım kaldım," diyor.\n\n"Kim tarafından?"\n\nCevap vermiyor. Yanından geçiyor.\n\nAma ellerine dikkat ediyorsun:\ntamamen hareketsiz. Eğitimli durağanlık.\nBirisinin ona bunu sormasını bekliyordu.`,
      choices: [{ text: "Koridorda bir kadın seni izliyor.", next: "S12_NADIA_SPOT", effect: {} }]
    },

    S11_YUEN_REPORT: {
      speaker: "Yüzbaşı Yuen",
      bubbleStyle: "whisper",
      portrait: { initial: "CY", role: "Yüzbaşı Yuen", mood: "Dikkatli" },
      text: `Yuen bu sefer dikkatle dinliyor.\nHer anomaliyi yazıyor.\n\nSonra:\n"Bunu MERIDIAN ekibiyle paylaşma.\nResmi kayıtta olacak. Onlarla değil."\n\nSana yolundan çekil demekten başka bir şey söylediği ilk an.\nNe bildiğini söylemeyecek.\n\nAma az önce açıkça korktuğu birinin karşı tarafına geçti.\n\nBu bir şey.`,
      choices: [{ text: "Koridorda bir kadın seni izliyor.", next: "S12_NADIA_SPOT", effect: { trust: 1 } }]
    },

    S11_YUEN_WATCH: {
      bubbleStyle: "echo",
      text: `Mesafeni koruyup izliyorsun.\n\nYuen MERIDIAN'dan kimseyle gönüllü olarak konuşmuyor.\nGörevini yapan birinin titizliğiyle sahneyi inceliyor.\n\nAma otuz saniyede bir odanın belirli bir köşesini kontrol ediyor.\nAynı köşe. Aynı açı.\n\nBulmak istemediği bir şeyi arıyor gibi.\nYa da hâlâ orada olduğundan korktuğu bir şeyi.`,
      choices: [{ text: "Koridorda bir kadın seni izliyor.", next: "S12_NADIA_SPOT", effect: { evidence: 1 } }]
    },

    S12_NADIA_SPOT: {
      ambience: "corridor",
      cue: "whisperHit",
      bubbleStyle: "echo",
      timedChoice: true,
      timedSeconds: 10,
      text: `Koridorda genç bir kadın.\n\nBelirli bir şekilde sinirli — yas değil. Korku.\nSon dört dakikadır seni izliyor.\nFark ettiğinde gözleri hemen yere gidiyor.\n\nYavaşça doğu merdiven boşluğuna doğru yürüyor.\n\nSormadan seni takip etmeni istiyor.`,
      choices: [
        { text: "⏱ Hemen takip et.",                    next: "S13_NADIA_FOLLOW", effect: { trust: 1 },   timedFallback: false },
        { text: "⏱ Önce suç mahallini bitir.",           next: "S13_NADIA_MISS",   effect: { evidence: 1 }, timedFallback: true  }
      ]
    },

    S13_NADIA_FOLLOW: {
      ambience: "corridor",
      cue: "clockShift",
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei — Laboratuvar Asistanı", mood: "Korkmuş" },
      text: `Seni merdiven boşluğuna çekiyor. Sahanlığı kontrol ediyor. Tekrar kontrol ediyor.\n\nBeklenenden genç. Yirmili yaşların sonu. Elleri hafifçe titriyor.\n\n"Mesajı aldın."\nSoru değil.\n\n"Aurora bana bir kişiden bahsetmişti. Sistemin dışından.\nİzlemelerinin aklına gelmeyeceği biri."\n\nAvucuna küçük bir şifreleme sürücüsü sıkıştırıyor.\n\n"Onun kişisel araştırması. Sistem dışı. ECHO hakkında bulduğu her şey.\nBunun var olduğunu bilmiyorlar."\n\nSesi neredeyse yok oluyor.\n\n"Git. Ve buraya geri dönme."`,
      choices: [
        { text: "Sürücüyü al. Hiçbir şey vaat etme.",      next: "S14_DRIVE",      effect: { evidence: 2, trust: 1 } },
        { text: "Proje ECHO'nun ne olduğunu sor.",          next: "S14_NADIA_ECHO", effect: { evidence: 1, exposure: 1 } },
        { text: "Aurora'nın neden seni seçtiğini sor.",     next: "S14_NADIA_WHY",  effect: { resolve: 1 } }
      ]
    },

    S13_NADIA_MISS: {
      bubbleStyle: "echo",
      text: `Suç mahallini bitiriyorsun.\n\nKoridoru kontrol ettiğinde kadın gitmiş.\nBir memur söylüyor: ayrıldı, üzgündü.\n\nSana bir şey verecekti.\nNe olduğunu bilmiyorsun.\n\nKaçırılan temas, sıradan bir hatadan farklı oturuyor.\nTam yanlış kelimede bitmemiş bir cümle gibi.\n\nOnu sonra bulmaya çalışacaksın.\nEğer sonra hâlâ bir seçenek ise.`,
      choices: [{ text: "Sahneyi terk et. Eve git.", next: "S15_HOME", effect: {} }]
    },

    S14_DRIVE: {
      bubbleStyle: "echo",
      text: `Sürücüyü alıyorsun.\n\nNadia geldiği girişten farklı bir çıkıştan gidiyor.\n\nSürücüyü içindeki cepe koyuyorsun.\nBurada bakma. Burada düşünme.\n\nGözetim nasıl çalışır biliyorsun:\nNe bulduğunu yakalamıyorlar.\nOnunla ne yaptığını yakalıyorlar.`,
      choices: [{ text: "Sahneyi terk et. Eve git.", next: "S15_HOME", effect: { evidence: 1 } }]
    },

    S14_NADIA_ECHO: {
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei", mood: "Söylemekten Korkuyor" },
      text: `Nadia sana uzun süre bakıyor.\n\n"ECHO sadece belleği silmiyor," diyor, çok sessizce.\n"Değiştiriyor. Sinir mimarisini üzerine yazıyor.\nYeni geçmiş. Yeni kişilik. Yeni kimlik. Tüm yığın."\n\nSürücüyü avucuna daha sert bastırıyor.\n\n"Aurora denek listesini altı hafta önce buldu.\nListede tanıdığı bir isim buldu.\nSana o zaman ulaştı."\n\n"Kimin adıydı?" diye soruyorsun.\n\nNadia hasta olacak gibi görünüyor.\n\n"Senin."`,
      choices: [{ text: "Sürücüyü al. Hemen çık.", next: "S15_HOME", effect: { evidence: 2, resolve: 1, trust: 1 } }]
    },

    S14_NADIA_WHY: {
      speaker: "Nadia Osei",
      bubbleStyle: "whisper",
      portrait: { initial: "NO", role: "Nadia Osei", mood: "Arıyor" },
      text: `Nadia duruyor.\n\n"Adın dosyalardaydı," diyor dikkatle.\n"Bildiğim tek şey bu.\nECHO ne yaptıysa — seni kapsıyordu."\n\nGözlerini seninle buluşturuyor.\n\n"Eğer biri bunu sonuna kadar takip edebilecekse,\no da zaten bulacak bir şeyi olan biriydi, dedi.\nRağmen değil.\nYapılan şey yüzünden."\n\nBir nefes.\n\n"Seni tanımadan önce güveniyordu.\nOnunla ne yapıldığı için. Rağmen değil."`,
      choices: [{ text: "Sürücüyü al. Çık.", next: "S15_HOME", effect: { resolve: 1, trust: 1, evidence: 1 } }]
    },

    S15_HOME: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `13:47'de dairenə dönüyorsun.\n\nDikkatli davrandın:\nrotanı değiştirdin, iki kez gözetim kontrolü yaptın,\ntoplu taşıma kullanmadın.\n\nDairenin ön kapısı açık.\n\nBu sabah kilitlemiştin.\nHer zaman kilitledin.\n\nKoridorda on bir saniye duruyorsun.\n\nDaire karanlık. Sessiz.\nAralıktan hiçbir şey görünmüyor.`,
      choices: [
        { text: "Dikkatlice gir. Sistematik ara.",        next: "S16_SEARCH", effect: { resolve: 1 } },
        { text: "Girmeden önce birine ulaş.",             next: "S16_CALL",   effect: { trust: 1 } },
        { text: "Hemen ayrıl. İçgüdülerine güven.",       next: "S16_LEAVE",  effect: { exposure: 1 } }
      ]
    },

    S16_SEARCH: {
      ambience: "roomTone",
      cue: "glassTap",
      bubbleStyle: "echo",
      text: `Daire arandı.\nProfesyonelce. Özenle.\nÇoğu insan fark etmezdi.\n\nSen fark ediyorsun:\n\nBir çekmece 3 mm daha açık.\nSandalyen duvardan 4 cm yerine 6 cm uzakta.\nCihaz şarj kablosu yanlış açıda.\n\nBelirli bir şey arıyorlardı.\nBulamadılar — ya da bulunsaydılar alırlardı.\n\nYa da ihtiyaçları olan her şeye sahipler\nve burada olduklarını bilmeni istediler.`,
      choices: [{ text: "Masayı kontrol et.", next: "S17_IMPLANT", effect: {} }]
    },

    S16_CALL: {
      ambience: "roomTone",
      cue: "phoneBuzz",
      bubbleStyle: "phone",
      text: `Güvendiğin kişiyi arıyorsun.\n\nCevap yok. Sesli mesaj.\n\nMesaj bırakmadan kapatıyorsun.\n\nDaire sessiz. Hiçbir şey hareket etmiyor.\n\nYine de içeri giriyorsun.\n\nMERIDIAN'ın pencerenizde göz olduğunu kanıtlayan fotoğrafı gördün.\nSeni burada durdurmak isteseydiler, şimdiye kadar yaparlardı.\n\nDaire arandı. Profesyonelce. Sistematik olarak.\nBir şey arıyorlardı.`,
      choices: [{ text: "Masayı kontrol et.", next: "S17_IMPLANT", effect: { trust: 1 } }]
    },

    S16_LEAVE: {
      ambience: "corridor",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Gitmeye başlıyorsun.\n\nSonra duruyorsun.\n\nAurora ölmüş. Mesaj resmi kayıtlardan silindi.\nBu şehirde onu duyan tek kişi sensin.\n\nCebinde araştırmasıyla dolu bir sürücü var.\nDairene birisi girmiş.\n\nGitmek — içeride bıraktıkları şeyi bırakmak demek.\nYa da kaldırdıklarını.\nYa da bulmana neden olacak şeyi.\n\nİçeri giriyorsun.`,
      choices: [{ text: "Masayı kontrol et.", next: "S17_IMPLANT", effect: {} }]
    },

    S17_IMPLANT: {
      ambience: "memory",
      cue: "memoryHit",
      effect: "glitch",
      bubbleStyle: "memory",
      backdrop: "linear-gradient(180deg, rgba(40,8,8,0.30), rgba(0,0,0,0.58)), radial-gradient(circle at 50% 70%, rgba(201,75,58,0.14), transparent 20%)",
      text: `Masanız.\n\nBu sabah yazdığın not —\nAurora'nın son sözleri, kendi el yazınla kopyalanmış —\ngitmiş.\n\nTek fiziksel kaydı aldılar.\n\nAma bir şey bıraktılar.\n\nNotun olduğu masada küçük bir nesne.\n\nAlıyorsun.\n\nBir LINK implantı. Cerrahi kalite.\nDoğrudan kafatasının tabanına yerleştirilen türden.\n\nKılıfının üzerine hassas bir aletle kazınmış:\n\nbir isim.\n\nŞu an kullandığın isim değil.\nTanımadığın bir isim.\n\nAma içinde bir şey —\nbilinçli belleğinde yaşamayan bir şey —\n\ntam olarak ne anlama geldiğini biliyor.`,
      choices: [
        { text: "2. Bölüm'e Devam Et →",    next: "EPISODE_1_END", effect: { resolve: 1 } }
      ]
    },

    EPISODE_1_END: {
      ending: true,
      title: "BÖLÜM 1 SONU — ÖLMÜŞ FREKANS",
      text:  `Bir kadın ölmüş.\nSeni tanımadan önce seçti.\nSana ne yaptıklarını söyledi.\n\nMasanda:\ntanımadığın ama bir şekilde bilen olduğun bir isim taşıyan bir implant.\n\nAurora'nın sürücüsü cebinde.\nŞehir izliyor.\nSoruşturma yeni başladı.\n\nVe hatırladıkların ile\no ismin ne anlama geldiği arasındaki sessizlikte —\nbulmak istediğinden emin olmadığın\nbir gerçeğin şekli var.`,
      sub:   "Bölüm 2 — Hayalet Protokolü — enerji, reklam izleme veya premium para birimiyle açılır. 💎"
    }

  } // end tr

}; // end allScenes


// ══════════════════════════════════════════════════════════════════
//  OAK STORIES MOTORU — DEAD SIGNAL İÇİN GELİŞTİRİLMİŞ VERSİYON
//  (Zamanlı seçim mekaniği eklendi)
// ══════════════════════════════════════════════════════════════════

const state = {
  stats:        {},
  loopCount:    0,
  currentScene: "S1",
  language:     "en",
  sceneHistory: [],
  totalScenes:  0,
  ambience:     null,
  volume:       0.7,
  isMuted:      false
};

let activeTimer = null;

function applyTheme() {
  if (typeof STORY_THEME === 'undefined') return;
  const r = document.documentElement;
  const props = {
    '--accent': STORY_THEME.accent, '--accent-hex': STORY_THEME.accentHex,
    '--accent-2': STORY_THEME.accent2, '--bg-from': STORY_THEME.bgFrom,
    '--bg-mid': STORY_THEME.bgMid, '--bg-to': STORY_THEME.bgTo,
    '--dialog-bg': STORY_THEME.dialogBg, '--dialog-border': STORY_THEME.dialogBorder,
    '--choice-bg': STORY_THEME.choiceBg, '--choice-border': STORY_THEME.choiceBorder,
    '--choice-hover': STORY_THEME.choiceHover, '--choice-text': STORY_THEME.choiceText,
    '--stat-color': STORY_THEME.statColor, '--text-primary': STORY_THEME.textPrimary,
    '--text-secondary': STORY_THEME.textSecondary
  };
  Object.entries(props).forEach(([k,v]) => { if(v) r.style.setProperty(k,v); });
  const titleBar = document.getElementById('story-title-bar');
  if (titleBar && STORY_THEME.title) titleBar.textContent = STORY_THEME.title;
  if (STORY_THEME.title) document.title = STORY_THEME.title + ' | Oak Stories';
}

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
}

function applyEffect(effect = {}) {
  Object.keys(effect).forEach(key => {
    if (state.stats[key] !== undefined) state.stats[key] += effect[key];
  });
}

let typewriterTimeout = null;
let isTyping = false;
let currentFullText = '';
let typeCallback = null;
const AUDIO_STORAGE_KEY = 'oak_story_volume';
const AUDIO_MUTE_KEY    = 'oak_story_muted';

let audioCtx   = null;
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
  const sv = parseFloat(localStorage.getItem(AUDIO_STORAGE_KEY) || '0.7');
  const sm = localStorage.getItem(AUDIO_MUTE_KEY) === 'true';
  if (!Number.isNaN(sv)) state.volume = Math.min(1, Math.max(0, sv));
  state.isMuted = sm;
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
  try { const ctx = getAudioCtx(); if (ctx.state === 'suspended') ctx.resume(); } catch(e) {}
}
function createNoiseSource(ctx, gainValue) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
  const source = ctx.createBufferSource(); source.buffer = buffer; source.loop = true;
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.setValueAtTime(240, ctx.currentTime);
  const gain = ctx.createGain(); gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  source.connect(filter); filter.connect(gain);
  return { source, gain };
}
function stopSceneAmbience(fade = 0.25) {
  if (!state.ambience) return;
  const ctx = getAudioCtx();
  const endAt = ctx.currentTime + fade;
  const cv = Math.max(state.ambience.gain.gain.value, 0.001);
  try {
    state.ambience.gain.gain.cancelScheduledValues(ctx.currentTime);
    state.ambience.gain.gain.setValueAtTime(cv, ctx.currentTime);
    state.ambience.gain.gain.exponentialRampToValueAtTime(0.001, endAt);
  } catch(e) {}
  const amb = state.ambience; state.ambience = null;
  setTimeout(() => {
    try { amb.oscA.stop(); } catch(e) {}
    try { amb.oscB.stop(); } catch(e) {}
    try { amb.noise?.source.stop(); } catch(e) {}
  }, (fade * 1000) + 100);
}
function startSceneAmbience(presetName) {
  if (!presetName) { stopSceneAmbience(); return; }
  ensureAudioRunning();
  const ctx = getAudioCtx();
  const presets = {
    roomTone:   { typeA:'sine',     typeB:'triangle', freqA:63,  freqB:126, gain:0.016, noise:0.006 },
    digitalHum: { typeA:'square',   typeB:'triangle', freqA:92,  freqB:184, gain:0.010, noise:0.003 },
    corridor:   { typeA:'triangle', typeB:'sine',     freqA:74,  freqB:148, gain:0.015, noise:0.005 },
    rainDrone:  { typeA:'sine',     typeB:'sine',     freqA:58,  freqB:116, gain:0.014, noise:0.010 },
    memory:     { typeA:'sawtooth', typeB:'triangle', freqA:84,  freqB:168, gain:0.009, noise:0.004 },
    release:    { typeA:'sine',     typeB:'triangle', freqA:220, freqB:330, gain:0.008, noise:0.002 }
  };
  const preset = presets[presetName]; if (!preset) return;
  stopSceneAmbience(0.12);
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(preset.gain, ctx.currentTime + 0.45);
  master.connect(getMasterGain());
  const oscA = ctx.createOscillator(); const oscB = ctx.createOscillator();
  oscA.type = preset.typeA; oscB.type = preset.typeB;
  oscA.frequency.setValueAtTime(preset.freqA, ctx.currentTime);
  oscB.frequency.setValueAtTime(preset.freqB, ctx.currentTime);
  const gainA = ctx.createGain(); const gainB = ctx.createGain();
  gainA.gain.value = 0.8; gainB.gain.value = 0.35;
  oscA.connect(gainA); oscB.connect(gainB); gainA.connect(master); gainB.connect(master);
  oscA.start(); oscB.start();
  let noise = null;
  if (preset.noise) { noise = createNoiseSource(ctx, preset.noise); noise.gain.connect(master); noise.source.start(); }
  state.ambience = { oscA, oscB, noise, gain: master };
}
function playSceneCue(cueName) {
  if (!cueName) return;
  ensureAudioRunning();
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(getMasterGain());
    const cueMap = {
      phoneBuzz:   { type:'square',   from:170, to:120, peak:0.045, dur:0.18 },
      doorCreak:   { type:'sawtooth', from:240, to:90,  peak:0.030, dur:0.40 },
      whisperHit:  { type:'triangle', from:310, to:180, peak:0.028, dur:0.26 },
      glassTap:    { type:'sine',     from:980, to:780, peak:0.020, dur:0.08 },
      mirrorRipple:{ type:'triangle', from:420, to:130, peak:0.045, dur:0.34 },
      memoryHit:   { type:'sawtooth', from:520, to:70,  peak:0.050, dur:0.50 },
      rainDrop:    { type:'sine',     from:480, to:220, peak:0.022, dur:0.14 },
      clockShift:  { type:'triangle', from:660, to:520, peak:0.024, dur:0.28 }
    };
    const cue = cueMap[cueName]; if (!cue) return;
    osc.type = cue.type;
    osc.frequency.setValueAtTime(cue.from, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(cue.to, ctx.currentTime + cue.dur);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(cue.peak, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + cue.dur);
    osc.start(); osc.stop(ctx.currentTime + cue.dur + 0.02);
  } catch(e) {}
}
function playTypeClick() {
  try {
    const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(getMasterGain());
    osc.type = 'square'; osc.frequency.setValueAtTime(180 + Math.random() * 80, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.start(); osc.stop(ctx.currentTime + 0.04);
  } catch(e) {}
}
function typeWriter(text, index, callback) {
  const el = document.getElementById('storyText'); if (!el) return;
  isTyping = true; currentFullText = text; typeCallback = callback;
  if (index < text.length) {
    el.textContent += text.charAt(index);
    if (index % 3 === 0) playTypeClick();
    typewriterTimeout = setTimeout(() => typeWriter(text, index + 1, callback), 28);
  } else {
    isTyping = false; if (callback) callback();
  }
}
function skipTypewriter() {
  if (!isTyping) return;
  clearTimeout(typewriterTimeout); isTyping = false;
  const el = document.getElementById('storyText');
  if (el) el.textContent = currentFullText;
  if (typeCallback) typeCallback(); typeCallback = null;
}
function triggerEffect(effectName) {
  if (!effectName) return;
  const el = document.getElementById('scene-effect'); if (!el) return;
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
    if (scene.speaker) { speakerEl.style.display = 'block'; speakerEl.textContent = scene.speaker; }
    else { speakerEl.style.display = 'none'; speakerEl.textContent = ''; }
  }
  if (portraitCard) {
    if (scene.portrait) {
      portraitCard.style.display = 'block';
      if (portraitInitial) portraitInitial.textContent = scene.portrait.initial || '?';
      if (portraitRole) portraitRole.textContent = scene.portrait.role || 'Presence';
      if (portraitMood) portraitMood.textContent = scene.portrait.mood || 'Watching';
    } else { portraitCard.style.display = 'none'; }
  }
  if (visualTitle) visualTitle.textContent = scene.speaker || (scene.ending ? 'Signal Lost' : 'DEAD SIGNAL');
  if (visualSub) {
    if (scene.portrait?.mood) visualSub.textContent = scene.portrait.mood;
    else if (scene.ending) visualSub.textContent = scene.sub || 'End of episode.';
    else visualSub.textContent = 'Voss City — 2031';
  }
  const backdrop = document.getElementById('scene-backdrop');
  if (backdrop) {
    if (scene.backdrop) { backdrop.style.backgroundImage = scene.backdrop; backdrop.classList.add('visible'); }
    else { backdrop.style.backgroundImage = 'none'; backdrop.classList.remove('visible'); }
  }
  startSceneAmbience(scene.ambience || null);
  playSceneCue(scene.cue || null);
}
function updateProgress() {
  const fill = document.getElementById('progress-fill');
  if (!fill || !state.totalScenes) return;
  const pct = Math.min(100, (state.sceneHistory.length / state.totalScenes) * 100);
  fill.style.width = pct + '%';
}

// ── ZAMANLAYICI (yeni mekanik) ─────────────────────────────────────
function clearTimer() {
  if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  const timerEl = document.getElementById('scene-timer');
  if (timerEl) timerEl.remove();
}

function startChoiceTimer(seconds, onExpire) {
  clearTimer();
  const choicesEl = document.getElementById('choices');
  if (!choicesEl) return;

  const timerEl = document.createElement('div');
  timerEl.id = 'scene-timer';
  timerEl.style.cssText = [
    'font-family:"Share Tech Mono",monospace',
    'font-size:12px',
    'letter-spacing:3px',
    'text-transform:uppercase',
    `color:rgba(${STORY_THEME.accent},0.7)`,
    'text-align:right',
    'padding:4px 0 8px',
    'transition:color .3s'
  ].join(';');
  choicesEl.parentNode.insertBefore(timerEl, choicesEl);

  let remaining = seconds;
  const update = () => {
    timerEl.textContent = `⏱  ${remaining}s`;
    if (remaining <= 3) timerEl.style.color = '#C94B3A';
    if (remaining <= 0) {
      clearTimer();
      timerEl.textContent = 'TIME';
      onExpire();
    }
    remaining--;
  };
  update();
  activeTimer = setInterval(update, 1000);
}

// ── ANA SAHNE RENDER ──────────────────────────────────────────────
function renderScene(sceneKey) {
  clearTimeout(typewriterTimeout); clearTimer(); isTyping = false;
  state.currentScene = sceneKey;
  const lang = state.language;
  const scene = allScenes[lang] && allScenes[lang][sceneKey];
  if (!scene) { console.error('Scene not found:', sceneKey, lang); return; }
  if (!state.sceneHistory.includes(sceneKey)) state.sceneHistory.push(sceneKey);
  updateProgress();

  const sceneIdEl = document.getElementById('scene-id-text');
  if (sceneIdEl) sceneIdEl.textContent = sceneKey.replace(/_/g, ' ');
  applyScenePresentation(scene);
  if (scene.effect) triggerEffect(scene.effect);

  const choicesEl   = document.getElementById('choices');
  const storyTextEl = document.getElementById('storyText');
  const continueHint= document.getElementById('continue-hint');
  if (choicesEl)   choicesEl.innerHTML   = '';
  if (storyTextEl) storyTextEl.textContent = '';
  if (continueHint) continueHint.style.display = 'none';

  if (scene.ending) {
    typeWriter(scene.text, 0, () => {
      if (storyTextEl) {
        storyTextEl.innerHTML =
          `<div class="ending-title">${scene.title}</div>` +
          scene.text.replace(/\n/g,'<br>') +
          `<div class="ending-sub">${scene.sub || ''}</div>`;
      }
      if (continueHint) continueHint.style.display = 'none';
      const rb = document.getElementById('restartBtn');
      if (rb) rb.style.opacity = '1';
    });
    return;
  }

  typeWriter(scene.text, 0, () => {
    if (continueHint) continueHint.style.display = 'block';
    renderChoices(scene.choices || [], scene);
  });
  updateStats();
}

// ── SEÇENEKLERİ RENDER (zamanli seçim desteğiyle) ─────────────────
function renderChoices(choices, scene) {
  const el = document.getElementById('choices'); if (!el) return;
  el.innerHTML = '';

  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    const isPremium = choice.text.startsWith('💎');
    if (isPremium) {
      btn.style.cssText = 'border-color:rgba(184,134,11,0.4);background:rgba(184,134,11,0.06);';
    }
    btn.innerHTML = `<span class="choice-num">${String.fromCharCode(65+i)}.</span>${choice.text}`;

    btn.onclick = () => {
      clearTimer();
      applyEffect(choice.effect || {});
      if (choice.loop) { state.loopCount++; updateLoopBadge(); }
      updateStats();
      try {
        const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.connect(gain); gain.connect(getMasterGain());
        osc.type = 'sine'; osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + .12);
        gain.gain.setValueAtTime(.07, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .15);
        osc.start(); osc.stop(ctx.currentTime + .15);
      } catch(e) {}
      renderScene(choice.next);
    };
    el.appendChild(btn);
  });

  // Zamanlı seçim mekaniği
  if (scene && scene.timedChoice && scene.timedSeconds) {
    const fallbackChoice = choices.find(c => c.timedFallback === true) || choices[choices.length - 1];
    startChoiceTimer(scene.timedSeconds, () => {
      applyEffect(fallbackChoice.effect || {});
      updateStats();
      renderScene(fallbackChoice.next);
    });
  }

  document.onkeydown = (e) => {
    const idx = e.key.toUpperCase().charCodeAt(0) - 65;
    const btns = document.querySelectorAll('.choice-btn');
    if (idx >= 0 && idx < btns.length) btns[idx].click();
    if (e.key === 'Enter' || e.key === ' ') skipTypewriter();
  };
}

function updateLoopBadge() {
  let badge = document.getElementById('loop-badge');
  if (!badge && state.loopCount > 0) {
    badge = document.createElement('div'); badge.id = 'loop-badge'; badge.className = 'loop-badge';
    document.body.appendChild(badge);
  }
  if (badge) badge.textContent = `LOOP × ${state.loopCount}`;
}

function setLanguage(lang) {
  state.language = lang;
  const el = document.getElementById('language-select');
  if (el) el.style.display = 'none';
  restartStory();
}

function showLanguageSelector() {
  let el = document.getElementById('language-select');
  if (!el) {
    el = document.createElement('div'); el.id = 'language-select';
    el.style.cssText = [
      'position:fixed','top:0','left:0','width:100%','height:100%',
      'display:flex','flex-direction:column','align-items:center','justify-content:center',
      'z-index:9999','gap:24px',
      `background:linear-gradient(160deg,${STORY_THEME.bgFrom} 0%,${STORY_THEME.bgTo} 100%)`
    ].join(';');
    el.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:56px;margin-bottom:16px;">${STORY_THEME.emoji}</div>
        <h2 style="font-family:'Cinzel',serif;font-size:30px;letter-spacing:5px;color:${STORY_THEME.accentHex};margin-bottom:8px;">${STORY_THEME.title}</h2>
        <p style="font-family:'Share Tech Mono',monospace;font-size:13px;letter-spacing:3px;color:rgba(255,255,255,0.3);">${STORY_THEME.sub}</p>
      </div>
      <p style="font-size:14px;color:rgba(255,255,255,0.35);letter-spacing:2px;font-family:'Share Tech Mono',monospace;">SELECT LANGUAGE / DİL SEÇİN</p>
      <div style="display:flex;gap:16px;">
        <button onclick="setLanguage('en')" style="padding:14px 40px;border-radius:999px;cursor:none;background:linear-gradient(135deg,${STORY_THEME.accentHex},${STORY_THEME.accent2});color:#fff;font-weight:700;font-size:16px;border:none;letter-spacing:2px;font-family:'Cinzel',serif;transition:transform .15s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">ENGLISH</button>
        <button onclick="setLanguage('tr')" style="padding:14px 40px;border-radius:999px;cursor:none;background:linear-gradient(135deg,${STORY_THEME.accentHex},${STORY_THEME.accent2});color:#fff;font-weight:700;font-size:16px;border:none;letter-spacing:2px;font-family:'Cinzel',serif;transition:transform .15s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">TÜRKÇE</button>
      </div>
    `;
    document.body.appendChild(el);
  } else { el.style.display = 'flex'; }
}

function restartStory() {
  clearTimeout(typewriterTimeout); clearTimer(); isTyping = false;
  stopSceneAmbience(0.12);
  if (typeof STORY_STATS !== 'undefined') STORY_STATS.forEach(s => { state.stats[s.key] = 0; });
  state.loopCount = 0; state.currentScene = 'S1'; state.sceneHistory = [];
  const badge = document.getElementById('loop-badge'); if (badge) badge.remove();
  const fill = document.getElementById('progress-fill'); if (fill) fill.style.width = '0%';
  updateStats(); renderScene('S1');
}

document.addEventListener('DOMContentLoaded', () => {
  loadAudioPreferences(); applyTheme(); initStats(); syncAudioUI();
  if (typeof allScenes !== 'undefined') {
    const scenes = allScenes['en'] || allScenes['tr'] || {};
    state.totalScenes = Object.keys(scenes).filter(k => !k.startsWith('ENDING') && !k.startsWith('LOOP') && !k.startsWith('EPISODE')).length;
  }
  const dialogBox = document.getElementById('dialog-box');
  if (dialogBox) dialogBox.addEventListener('click', skipTypewriter);
  const audioSlider = document.getElementById('audio-slider');
  if (audioSlider) audioSlider.addEventListener('input', (e) => {
    state.volume = Number(e.target.value) / 100; state.isMuted = state.volume === 0; applyVolume();
  });
  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) audioToggle.addEventListener('click', () => { state.isMuted = !state.isMuted; applyVolume(); });
  const rb = document.getElementById('restartBtn');
  if (rb) rb.addEventListener('click', () => { showLanguageSelector(); });
  showLanguageSelector();
});