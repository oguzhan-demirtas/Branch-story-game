/* ═══════════════════════════════════════════════════════════════════
   LOOP 23:59 — story.js
   Oak Stories | Mystery Branch Story
═══════════════════════════════════════════════════════════════════ */
 
// ── TEMA (Mor / Gece) ─────────────────────────────────────────────
const STORY_THEME = {
  title:         "LOOP 23:59",
  sub:           "MYSTERY · 2147",
  emoji:         "🕐",
  accent:        "160, 80, 255",
  accentHex:     "#a050ff",
  accent2:       "#ff6090",
  bgFrom:        "#080412",
  bgMid:         "#0e0620",
  bgTo:          "#06040f",
  dialogBg:      "rgba(6, 3, 16, 0.93)",
  dialogBorder:  "rgba(160, 80, 255, 0.28)",
  choiceBg:      "rgba(160, 80, 255, 0.07)",
  choiceBorder:  "rgba(160, 80, 255, 0.28)",
  choiceHover:   "rgba(160, 80, 255, 0.2)",
  choiceText:    "#e8d0ff",
  statColor:     "#c080ff",
  textPrimary:   "#ede0ff",
  textSecondary: "#a090c0"
};
 
// ── STAT TANIMLARI ────────────────────────────────────────────────
const STORY_STATS = [
  { key: "bravery",   icon: "⚔️",  label: "Bravery"   },
  { key: "fear",      icon: "😨",  label: "Fear"      },
  { key: "curiosity", icon: "🔍",  label: "Curiosity" },
  { key: "awareness", icon: "👁",  label: "Awareness" }
];
 
const allScenes = {
  en: {
    S1: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      backdrop: "radial-gradient(circle at 50% 24%, rgba(180, 180, 255, 0.10), transparent 28%), linear-gradient(180deg, rgba(10, 10, 18, 0.18), rgba(2, 2, 8, 0.52))",
      text: `You open your eyes.\n\nThe glow of your phone screen hits your face.\n\n23:59\n\nYou lock the phone.\nYou open it again.\n\n23:59\n\nThe room is too quiet.\nNo traffic.\nNo voices.\nNothing.`,
      choices: [
        { text: "Check the phone", next: "S2_PHONE", effect: { curiosity: 1 } },
        { text: "Open the door", next: "S2_DOOR", effect: { bravery: 1 } },
        { text: "Look out the window", next: "S2_WINDOW", effect: { curiosity: 1 } }
      ]
    },
    S2_PHONE: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      speaker: "Unknown Number",
      bubbleStyle: "phone",
      portrait: { initial: "?", role: "Unknown Number", mood: "Persistent" },
      backdrop: "radial-gradient(circle at 50% 18%, rgba(90, 180, 255, 0.18), transparent 24%), linear-gradient(180deg, rgba(6, 18, 30, 0.30), rgba(0, 0, 0, 0.48))",
      text: `Your phone vibrates.\n\nUnknown number.\n\nA message appears:\n\n“YOU TRIED. YOU FAILED AGAIN.”\n\nAnother message follows immediately:\n\n“This time, do something different.”`,
      choices: [
        { text: "Reply to the message", next: "S3_REPLY", effect: { curiosity: 1 } },
        { text: "Turn the phone off", next: "S3_IGNORE", effect: { fear: 1 } },
        { text: "Investigate the number", next: "S3_SEARCH", effect: { curiosity: 1 } }
      ]
    },
    S2_DOOR: {
      ambience: "corridor",
      cue: "doorCreak",
      speaker: "Unknown Voice",
      bubbleStyle: "whisper",
      portrait: { initial: "V", role: "Unknown Voice", mood: "Behind You" },
      backdrop: "linear-gradient(180deg, rgba(6, 4, 18, 0.12), rgba(2, 2, 2, 0.58)), radial-gradient(circle at 50% 16%, rgba(255,255,255,0.08), transparent 16%)",
      text: `You open the door.\n\nThe corridor is dark.\n\nA wall clock at the end of the hall also shows 23:59.\n\nThen a voice behind you whispers:\n\n“Are you going to make the same mistake again?”`,
      choices: [
        { text: "Follow the voice", next: "S3_VOICE", effect: { bravery: 1, curiosity: 1 } },
        { text: "Run to the stairs", next: "S3_STAIRS", effect: { fear: 1 } },
        { text: "Go back into your room", next: "S3_RETURN", effect: { fear: 1 } }
      ]
    },
    S2_WINDOW: {
      ambience: "rainDrone",
      cue: "rainDrop",
      bubbleStyle: "echo",
      backdrop: "linear-gradient(180deg, rgba(4, 8, 18, 0.18), rgba(0,0,0,0.58)), radial-gradient(circle at 50% 70%, rgba(255,255,255,0.08), transparent 12%)",
      text: `You move the curtain aside.\n\nThe street is empty.\n\nExcept for one man.\n\nHe stands in the middle of the road, motionless, staring directly at you.\n\nThen he slowly raises a hand...\nand points at the building entrance.`,
      choices: [
        { text: "Keep watching him", next: "S3_OBSERVE", effect: { curiosity: 1 } },
        { text: "Close the curtain", next: "S3_HIDE", effect: { fear: 1 } },
        { text: "Go downstairs and face him", next: "S3_STREET", effect: { bravery: 1 } }
      ]
    },
    S3_REPLY: {
      ambience: "digitalHum",
      cue: "phoneBuzz",
      speaker: "Unknown Number",
      bubbleStyle: "phone",
      portrait: { initial: "Y", role: "Future You", mood: "Calm" },
      text: `You type:\n\n“Who are you?”\n\nThe reply comes instantly:\n\n“I am you.\nJust later.”`,
      choices: [
        { text: "Ask: 'What do you mean?'", next: "S4_SELF_TEXT", effect: { curiosity: 1 } },
        { text: "Call the number", next: "S4_CALL", effect: { bravery: 1 } },
        { text: "Throw the phone away", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_IGNORE: {
      text: `You turn the phone off.\n\nThree seconds later, it turns itself back on.\n\nA single line appears on the screen:\n\n“You cannot hide from time.”`,
      choices: [
        { text: "Hide the phone", next: "S4_HIDEPHONE", effect: { fear: 1 } },
        { text: "Open the message again", next: "S4_REOPEN", effect: { curiosity: 1 } },
        { text: "Leave the room", next: "S2_DOOR", effect: { bravery: 1 } }
      ]
    },
    S3_SEARCH: {
      text: `You search the number.\n\nNo results.\n\nBut in your contacts, the same number is saved under a strange name:\n\n“23:59”\n\nYou do not remember saving it.`,
      choices: [
        { text: "Open the contact card", next: "S4_CONTACT", effect: { curiosity: 1 } },
        { text: "Check your call logs", next: "S4_LOGS", effect: { awareness: 1 } },
        { text: "Try to shut the phone down completely", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_VOICE: {
      ambience: "corridor",
      cue: "whisperHit",
      speaker: "Reflection",
      bubbleStyle: "whisper",
      portrait: { initial: "R", role: "Reflection", mood: "Smiling Late" },
      backdrop: "radial-gradient(circle at 50% 28%, rgba(255,255,255,0.14), transparent 20%), linear-gradient(180deg, rgba(12, 16, 32, 0.25), rgba(0,0,0,0.58))",
      text: `You move toward the voice.\n\nThe bathroom light is on.\n\nIn the mirror, your reflection is delayed by a second.\n\nIt smiles after you stop moving.`,
      choices: [
        { text: "Walk closer to the mirror", next: "S4_MIRROR", effect: { curiosity: 1 } },
        { text: "Step away", next: "S3_STAIRS", effect: { fear: 1 } },
        { text: "Touch the mirror", next: "S4_TOUCH_MIRROR", effect: { bravery: 1, awareness: 1 } }
      ]
    },
    S3_STAIRS: {
      text: `You run toward the stairs.\n\nBut the building feels wrong.\n\nYou keep going down...\nyet the floors never end.\n\nOn the third floor, one apartment door is slightly open.`,
      choices: [
        { text: "Enter the open apartment", next: "S4_OPENFLAT", effect: { bravery: 1 } },
        { text: "Keep going down", next: "LOOP_1", effect: { fear: 1 } },
        { text: "Return to your floor", next: "S3_RETURN", effect: { curiosity: 1 } }
      ]
    },
    S3_RETURN: {
      text: `You return to your room.\n\nSomething is different.\n\nA chair has moved.\nA drawer is half open.\nA photo lies on the desk where nothing was before.`,
      choices: [
        { text: "Look at the photo", next: "S4_PHOTO", effect: { curiosity: 1 } },
        { text: "Open the drawer", next: "S4_DRAWER", effect: { curiosity: 1 } },
        { text: "Sit on the bed and do nothing", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_OBSERVE: {
      text: `The man does not move.\n\nHe tilts his head slightly and points once more toward the building entrance.\n\nYour phone vibrates in your pocket.\n\n23:59`,
      choices: [
        { text: "Look at the entrance", next: "S4_ENTRANCE", effect: { curiosity: 1 } },
        { text: "Open the window and shout", next: "S4_SHOUT", effect: { bravery: 1 } },
        { text: "Step back from the window", next: "S3_HIDE", effect: { fear: 1 } }
      ]
    },
    S3_HIDE: {
      ambience: "roomTone",
      cue: "glassTap",
      bubbleStyle: "whisper",
      text: `You close the curtain.\n\nA second later, a light tapping sound comes from the glass.\n\nOne tap.\nThen silence.`,
      choices: [
        { text: "Open the curtain again", next: "S3_OBSERVE", effect: { curiosity: 1 } },
        { text: "Check the drawer near the bed", next: "S4_DRAWER", effect: { curiosity: 1 } },
        { text: "Cover your ears and wait", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_STREET: {
      ambience: "rainDrone",
      cue: "rainDrop",
      bubbleStyle: "echo",
      backdrop: "linear-gradient(180deg, rgba(8, 12, 24, 0.18), rgba(0,0,0,0.54)), radial-gradient(circle at 50% 76%, rgba(255, 240, 180, 0.10), transparent 14%)",
      text: `You rush downstairs and step outside.\n\nThe street is empty.\n\nThe man is gone.\n\nOn the wet road, a broken watch lies under a streetlight.\n\nIt also shows 23:59.`,
      choices: [
        { text: "Pick up the watch", next: "S4_BROKENWATCH", effect: { awareness: 1 } },
        { text: "Search the street", next: "S4_STREETLOOK", effect: { curiosity: 1 } },
        { text: "Go back inside", next: "S4_ENTRANCE", effect: { fear: 1 } }
      ]
    },
    S4_SELF_TEXT: {
      text: `A new message appears:\n\n“You asked that in the first loop too.”\n\nFirst loop?\n\nThe screen flickers.`,
      choices: [
        { text: "Ask: 'How many loops?'", next: "S5_COUNT", effect: { awareness: 1 } },
        { text: "Ask: 'What happened to me?'", next: "S5_WHATHAPPENED", effect: { curiosity: 1 } },
        { text: "Stop replying", next: "S5_COMMON_CLUE", effect: { fear: 1 } }
      ]
    },
    S4_CALL: {
      ambience: "digitalHum",
      cue: "whisperHit",
      speaker: "Your Voice",
      bubbleStyle: "phone",
      portrait: { initial: "Y", role: "Future You", mood: "Breathing" },
      text: `You call the number.\n\nAt first, only breathing.\n\nThen your own voice answers:\n\n“You do not remember this night because if you do...\nyou will have to live with it.”`,
      choices: [
        { text: "Keep listening", next: "S5_RECORDING", effect: { awareness: 1 } },
        { text: "Hang up", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Ask: 'What am I running from?'", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_HIDEPHONE: {
      text: `You hide the phone.\n\nA sentence slowly appears on the wall in front of you:\n\n“You can hide the device.\nNot the time.”`,
      choices: [
        { text: "Touch the writing", next: "S5_COMMON_CLUE", effect: { bravery: 1, awareness: 1 } },
        { text: "Leave the room", next: "S2_DOOR", effect: { fear: 1 } },
        { text: "Take the phone back", next: "S4_REOPEN", effect: { curiosity: 1 } }
      ]
    },
    S4_REOPEN: {
      text: `You unlock the phone again.\n\nOne photo fills the screen:\n\nA rainy road.\nA damaged car.\nBlood on glass.`,
      choices: [
        { text: "Zoom in on the photo", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "Try to delete it", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Open the gallery", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_CONTACT: {
      text: `The contact card shows your own old number.\n\nThe saved name is not “Me.”\nIt is “Do Not Ignore.”`,
      choices: [
        { text: "Call the number", next: "S4_CALL", effect: { bravery: 1 } },
        { text: "Read the contact notes", next: "S5_TRUTH_HINT", effect: { curiosity: 1, awareness: 1 } },
        { text: "Close the contact card", next: "S5_COMMON_CLUE", effect: { fear: 1 } }
      ]
    },
    S4_LOGS: {
      text: `You open the call history.\n\nThe same number appears again and again.\n\nEvery call was made at exactly 23:59.`,
      choices: [
        { text: "Open the oldest log", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "Open the latest log", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Close the logs", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_MIRROR: {
      ambience: "corridor",
      cue: "mirrorRipple",
      speaker: "Older You",
      bubbleStyle: "echo",
      portrait: { initial: "Y", role: "Older You", mood: "Damaged" },
      text: `You stand in front of the mirror.\n\nThe person inside looks like you...\nbut older, exhausted, damaged.\n\nWhen you whisper “Who are you?”, it answers:\n\n“You, after the truth.”`,
      choices: [
        { text: "Speak to it", next: "S5_COMMON_CLUE", effect: { bravery: 1 } },
        { text: "Shut your eyes", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Study it carefully", next: "S5_TRUTH_HINT", effect: { curiosity: 1, awareness: 1 } }
      ]
    },
    S4_TOUCH_MIRROR: {
      ambience: "memory",
      cue: "mirrorRipple",
      effect: "glitch",
      bubbleStyle: "memory",
      backdrop: "radial-gradient(circle at 50% 26%, rgba(255,255,255,0.16), transparent 18%), linear-gradient(180deg, rgba(40, 10, 16, 0.24), rgba(0,0,0,0.56))",
      text: `Your fingers touch the glass.\n\nIt ripples like water.\n\nA flash strikes your mind:\n\nRain.\nA scream.\nA car door.\nRed lights in the dark.`,
      choices: [
        { text: "Push deeper into the vision", next: "S6_MEMORY_GATE", effect: { bravery: 1, awareness: 1 } },
        { text: "Pull your hand back", next: "S5_COMMON_CLUE", effect: { fear: 1 } },
        { text: "Try to understand the memory", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_OPENFLAT: {
      text: `The apartment is empty.\n\nA television is on.\n\nIt shows security camera footage of the street outside.\n\nThe same man stands there, waiting.`,
      choices: [
        { text: "Watch the screen carefully", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Search the apartment", next: "S5_COMMON_CLUE", effect: { bravery: 1 } },
        { text: "Leave immediately", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_PHOTO: {
      text: `The photo shows you and a woman.\n\nHer face is scratched out.\n\nOn the back of the photo, someone wrote:\n\n“You did not say sorry that night.”`,
      choices: [
        { text: "Try to remember who she is", next: "S6_WOMAN_REVEAL", effect: { awareness: 1 } },
        { text: "Look again at the writing", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Tear the photo apart", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_DRAWER: {
      text: `Inside the drawer, you find three things:\n\n- A broken car key\n- A hospital wristband\n- An unfinished letter`,
      choices: [
        { text: "Take the car key", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "Read the hospital band", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Read the unfinished letter", next: "S6_WOMAN_REVEAL", effect: { bravery: 1, awareness: 1 } }
      ]
    },
    S4_ENTRANCE: {
      text: `You stand at the building entrance.\n\nA convex mirror hangs on the wall.\n\nIn the mirror, someone stands behind you.\n\nWhen you turn around, no one is there.`,
      choices: [
        { text: "Look into the mirror again", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Go out into the street", next: "S3_STREET", effect: { bravery: 1 } },
        { text: "Get into the elevator", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_SHOUT: {
      text: `You shout through the window:\n\n“Who are you?!”\n\nThe man answers from below:\n\n“I stay here until you remember.”`,
      choices: [
        { text: "Go downstairs", next: "S3_STREET", effect: { bravery: 1 } },
        { text: "Ask what you must remember", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Close the window", next: "S3_HIDE", effect: { fear: 1 } }
      ]
    },
    S4_BROKENWATCH: {
      text: `On the back of the watch, a message is engraved:\n\n“Face it before 00:00.”`,
      choices: [
        { text: "Think about the message", next: "S5_COMMON_CLUE", effect: { awareness: 1 } },
        { text: "Put the watch in your pocket", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Throw the watch away", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_STREETLOOK: {
      text: `You walk through the empty street.\n\nFor one brief second, under the rain, you see the outline of a crashed car.\n\nThen it disappears.`,
      choices: [
        { text: "Move toward where it appeared", next: "S6_MEMORY_GATE", effect: { bravery: 1, awareness: 1 } },
        { text: "Look back at the apartment", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Run away from the street", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S5_COMMON_CLUE: {
      ambience: "memory",
      cue: "memoryHit",
      bubbleStyle: "echo",
      text: `You feel it now.\n\nThis night is not random.\n\nSomething happened.\n\nSomething terrible.\n\nAnd every strange detail around you points to one truth:\n\nYou are not trapped in time.\nYou are trapped in refusal.`,
      choices: [
        { text: "Force yourself to remember", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Find the man outside", next: "S6_FIND_MAN", effect: { bravery: 1 } },
        { text: "Reject everything", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_COUNT: {
      text: `A message arrives:\n\n“This is your ninth loop.”\n\nNinth.\n\nYou suddenly understand that the fear you feel is older than tonight.`,
      choices: [
        { text: "Ask why you always fail", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Ask how to stop it", next: "S6_FIND_MAN", effect: { curiosity: 1 } },
        { text: "Delete the message", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_WHATHAPPENED: {
      text: `The screen lights up again:\n\n“That night, you left someone behind.”`,
      choices: [
        { text: "Ask who", next: "S6_WOMAN_REVEAL", effect: { curiosity: 1 } },
        { text: "Ask if it was your fault", next: "S6_GUILT", effect: { awareness: 1 } },
        { text: "Refuse to believe it", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_RECORDING: {
      text: `The recording continues.\n\n“She was still in the car.\nAnd you walked away.”`,
      choices: [
        { text: "Remember everything", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Listen again", next: "S6_GUILT", effect: { curiosity: 1 } },
        { text: "End the call", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_TRUTH_HINT: {
      text: `The fragments become clearer.\n\nRain.\nA crash.\nA woman.\nA fight.\nA choice you cannot forgive.\n\nYou still do not remember the full truth,\nbut now you know the shape of it.`,
      choices: [
        { text: "Remember the woman", next: "S6_WOMAN_REVEAL", effect: { awareness: 1 } },
        { text: "Remember the crash", next: "S6_MEMORY_GATE", effect: { curiosity: 1 } },
        { text: "Deny it all", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S6_MEMORY_GATE: {
      ambience: "memory",
      cue: "memoryHit",
      effect: "flash-red",
      bubbleStyle: "memory",
      backdrop: "linear-gradient(180deg, rgba(48, 12, 12, 0.28), rgba(0,0,0,0.54)), radial-gradient(circle at 50% 70%, rgba(255, 0, 0, 0.12), transparent 18%)",
      text: `The memory hits you in broken flashes.\n\nRain pouring over the windshield.\n\nA heated argument.\n\nThe woman crying.\n\nThe impact.\n\nThe car twisted.\n\nYou got out.\n\nBut you did not pull her out.\n\nYou left.`,
      choices: [
        { text: "Accept the full truth", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Defend yourself", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Find the man first", next: "S6_FIND_MAN", effect: { bravery: 1 } }
      ]
    },
    S6_WOMAN_REVEAL: {
      text: `You remember her.\n\nShe was someone you loved.\n\nOr used to.\n\nThat night, she asked you not to leave.\n\nBut you did.\n\nAnd after the crash, you left again.`,
      choices: [
        { text: "Face what happened to her", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Refuse to accept she is gone", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Talk to the man outside first", next: "S6_FIND_MAN", effect: { bravery: 1 } }
      ]
    },
    S6_GUILT: {
      text: `Now you understand the deeper truth.\n\nThe loop was not born from the accident.\n\nIt was born from your refusal to carry the guilt.`,
      choices: [
        { text: "Accept your guilt", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Try to forgive yourself", next: "S7_CONFRONT_MAN", effect: { curiosity: 1 } },
        { text: "Bury it all again", next: "LOOP_4", effect: { fear: 1 } }
      ]
    },
    S6_FIND_MAN: {
      ambience: "rainDrone",
      cue: "whisperHit",
      speaker: "Older You",
      bubbleStyle: "echo",
      portrait: { initial: "Y", role: "Older You", mood: "Waiting" },
      text: `You find him at last.\n\nUnder a dim streetlight.\n\nHe turns toward you.\n\nIt is you.\n\nOlder.\nExhausted.\nBroken.\n\nHe speaks softly:\n\n“I am the version of you that chose to remember.”`,
      choices: [
        { text: "Ask him to explain everything", next: "S7_CONFRONT_MAN", effect: { curiosity: 1 } },
        { text: "Say he cannot be you", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Say you want to end this", next: "S7_FINAL_GATE", effect: { bravery: 1 } }
      ]
    },
    S7_CONFRONT_MAN: {
      ambience: "rainDrone",
      cue: "whisperHit",
      speaker: "Older You",
      bubbleStyle: "echo",
      portrait: { initial: "Y", role: "Older You", mood: "Certain" },
      text: `He tells you the truth.\n\nEvery loop, you reached the edge.\nEvery loop, you stepped back.\n\n“You think remembering will destroy you,” he says.\n“But denial already did.”`,
      choices: [
        { text: "Go to the crash site", next: "S7_FINAL_GATE", effect: { bravery: 1 } },
        { text: "Ask to hear her voice", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Run away", next: "LOOP_4", effect: { fear: 1 } }
      ]
    },
    S7_FULL_MEMORY: {
      text: `You remember everything now.\n\nThe rain.\nThe anger.\nThe crash.\nThe silence after impact.\n\nYou did not kill her with intention.\n\nBut you left her there.\n\nAnd that truth became your prison.`,
      choices: [
        { text: "Accept what you did", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Let guilt consume you", next: "ENDING_DARK_GUILT", effect: { fear: 1 } },
        { text: "Try to live with the truth", next: "S7_FINAL_GATE", effect: { curiosity: 1 } }
      ]
    },
    S7_DENIAL: {
      ambience: "memory",
      cue: "clockShift",
      effect: "glitch",
      bubbleStyle: "memory",
      text: `No.\n\nYou reject it.\n\nThe buildings around you distort.\nThe street bends.\nPhones ring from empty windows.\n\nThe time 23:59 appears everywhere.\n\nThe world cannot hold your lie anymore.`,
      choices: [
        { text: "Keep denying it", next: "ENDING_ENDLESS_LOOP", effect: { fear: 1 } },
        { text: "Turn back at the last second", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Attack the man outside", next: "ENDING_BECOME_THE_MAN", effect: { bravery: 1 } }
      ]
    },
    S7_FINAL_GATE: {
      ambience: "rainDrone",
      cue: "clockShift",
      speaker: "Familiar Voice",
      bubbleStyle: "echo",
      portrait: { initial: "?", role: "Familiar Voice", mood: "Final Question" },
      text: `You stand at the place where the crash happened.\n\nThe rain falls harder.\n\nFor the first time, the clock trembles between 23:59 and 00:00.\n\nA familiar voice speaks from the darkness:\n\n“Will you run again?”`,
      choices: [
        { text: "No. I accept the truth.", next: "ENDING_TRUE_RELEASE", effect: { awareness: 1 } },
        { text: "I should have saved you.", next: "ENDING_FORGIVENESS", effect: { awareness: 1, curiosity: 1 } },
        { text: "Turn around and run", next: "ENDING_ENDLESS_LOOP", effect: { fear: 1 } },
        { text: "Walk toward the older version of yourself", next: "ENDING_BECOME_THE_MAN", effect: { bravery: 1 } }
      ]
    },
    LOOP_1: {
      ambience: "roomTone",
      cue: "clockShift",
      bubbleStyle: "echo",
      text: `Everything goes black.\n\nA ringing sound fills your ears.\n\nYou open your eyes again.\n\nYour phone screen glows in the dark.\n\n23:59\n\nYou feel that this has happened before.`,
      choices: [
        { text: "Begin again", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_2: {
      ambience: "memory",
      cue: "memoryHit",
      effect: "glitch",
      bubbleStyle: "memory",
      text: `The room fractures like broken glass.\n\nFor one second, you see rain, headlights, and blood.\n\nThen—\n\nYou wake up again.\n\n23:59`,
      choices: [
        { text: "Start the loop again", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_3: {
      text: `Darkness swallows the scene.\n\nThis time, the reset hurts.\n\nYou are back in your room.\n\n23:59\n\nBut now you know:\nsomething is waiting for your answer.`,
      choices: [
        { text: "Try again", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_4: {
      text: `The world folds inward.\n\nA whisper reaches you before everything resets:\n\n“You know what happened now.\nAnd you are still running.”\n\nYou wake up.\n\n23:59`,
      choices: [
        { text: "Face the night again", next: "S1", effect: {}, loop: true }
      ]
    },
    ENDING_TRUE_RELEASE: {
      ending: true,
      ambience: "release",
      cue: "clockShift",
      bubbleStyle: "echo",
      title: "ENDING: TRUE RELEASE",
      text: `You do not run.\n\nYou do not lie.\n\nYou do not look away.\n\nFor the first time, you let the truth stay inside you.\n\nThe clock changes.\n\n00:00\n\nThe loop breaks.\n\nNot because you escaped the past—\nbut because you stopped hiding from it.`,
      sub: "The strongest ending. Acceptance breaks the cycle."
    },
    ENDING_FORGIVENESS: {
      ending: true,
      ambience: "release",
      cue: "rainDrop",
      speaker: "Her Voice",
      bubbleStyle: "echo",
      portrait: { initial: "H", role: "Her Voice", mood: "Soft" },
      title: "ENDING: FORGIVENESS",
      text: `You whisper into the rain:\n\n“I should have saved you.”\n\nFor a long moment, there is only silence.\n\nThen her voice answers:\n\n“You are late.\nBut you finally stopped running.”\n\nThe world softens.\n\nWhen you open your eyes again, you are in a hospital room.\n\nThis time, the clock is moving.`,
      sub: "A sad but healing ending."
    },
    ENDING_ENDLESS_LOOP: {
      ending: true,
      ambience: "memory",
      cue: "clockShift",
      bubbleStyle: "memory",
      title: "ENDING: ENDLESS LOOP",
      text: `You turn away.\n\nAgain.\n\nEverything collapses into darkness.\n\nWhen the screen of your phone lights up once more, it reads:\n\n23:59\n\nBut this time, the wallpaper is wrong.\n\nThe face on it no longer feels fully like yours.`,
      sub: "You escaped nothing. The loop owns more of you now."
    },
    ENDING_BECOME_THE_MAN: {
      ending: true,
      ambience: "rainDrone",
      cue: "whisperHit",
      speaker: "Older You",
      bubbleStyle: "echo",
      portrait: { initial: "Y", role: "Older You", mood: "Relieved" },
      title: "ENDING: BECOME THE MAN",
      text: `You step toward the older version of yourself.\n\nHe looks tired.\n\nRelieved.\n\nAs if he has been waiting for you to take his place.\n\nThe next loop begins.\n\nInside the building, someone opens a curtain.\n\nAnd now, on the road below, it is you who waits.`,
      sub: "The darkest twist. You do not escape the loop—you inherit it."
    },
    ENDING_DARK_GUILT: {
      ending: true,
      ambience: "memory",
      cue: "memoryHit",
      bubbleStyle: "memory",
      title: "ENDING: DARK GUILT",
      text: `You remember everything.\n\nAnd instead of accepting it, you drown in it.\n\nDöngü sıfırlanmıyor.\n\nDerinleşiyor.\n\nArtık oda yok, apartman yok, telefon yok.\n\nSadece sonsuz yağmur, parçalanmış metal ve başarısız olduğun o an—sonsuza dek tekrarlanıyor.`,
      sub: "You remembered the truth, but could not survive it."
    }
  },
  tr: {
    S1: {
      text: `Gözlerini açıyorsun.\n\nTelefon ekranının soğuk ışığı yüzüne vuruyor.\n\n23:59\n\nTelefonu kilitliyorsun.\nTekrar açıyorsun.\n\n23:59\n\nOda çok sessiz.\nTrafik gürültüsü yok.\nSes yok.\nHiçbir şey yok.`,
      choices: [
        { text: "Telefonu kontrol et", next: "S2_PHONE", effect: { curiosity: 1 } },
        { text: "Kapıyı aç", next: "S2_DOOR", effect: { bravery: 1 } },
        { text: "Pencereden dışarı bak", next: "S2_WINDOW", effect: { curiosity: 1 } }
      ]
    },
    S2_PHONE: {
      text: `Telefonun titriyor.\n\nBilinmeyen numara.\n\nBir mesaj beliriyor:\n\n“DENEDİN. YİNE BAŞARAMADIN.”\n\nHemen ardından bir mesaj daha geliyor:\n\n“Bu sefer, farklı bir şey yap.”`,
      choices: [
        { text: "Mesajı cevapla", next: "S3_REPLY", effect: { curiosity: 1 } },
        { text: "Telefonu kapat", next: "S3_IGNORE", effect: { fear: 1 } },
        { text: "Numarayı araştır", next: "S3_SEARCH", effect: { curiosity: 1 } }
      ]
    },
    S2_DOOR: {
      soundFile:"sounds/doorcreaking.mp3",
      text: `Kapıyı açıyorsun.\n\nKoridor karanlık.\n\nKoridorun sonundaki duvar saati de 23:59'u gösteriyor.\n\nTam o sırada arkandan bir ses fısıldıyor:\n\n“Aynı hatayı tekrar mı yapacaksın?”`,
      choices: [
        { text: "Sesi takip et", next: "S3_VOICE", effect: { bravery: 1, curiosity: 1 } },
        { text: "Merdivenlere koş", next: "S3_STAIRS", effect: { fear: 1 } },
        { text: "Odana geri dön", next: "S3_RETURN", effect: { fear: 1 } }
      ]
    },
    S2_WINDOW: {
      text: `Perdeyi kenara çekiyorsun.\n\nSokak bomboş.\n\nBir kişi hariç.\n\nYolun ortasında, kıpırtısızca duran bir adam doğrudan sana bakıyor.\n\nYavaşça elini kaldırıyor...\nve binanın girişini işaret ediyor.`,
      choices: [
        { text: "Onu izlemeye devam et", next: "S3_OBSERVE", effect: { curiosity: 1 } },
        { text: "Perdeyi kapat", next: "S3_HIDE", effect: { fear: 1 } },
        { text: "Aşağı inip onunla yüzleş", next: "S3_STREET", effect: { bravery: 1 } }
      ]
    },
    S3_REPLY: {
      text: `Yazıyorsun:\n\n“Kimsin sen?”\n\nCevap anında geliyor:\n\n“Ben senim.\nSadece biraz sonraki halin.”`,
      choices: [
        { text: "Sora: 'Ne demek istiyorsun?'", next: "S4_SELF_TEXT", effect: { curiosity: 1 } },
        { text: "Numarayı ara", next: "S4_CALL", effect: { bravery: 1 } },
        { text: "Telefonu fırlatıp at", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_IGNORE: {
      text: `Telefonu kapatıyorsun.\n\nÜç saniye sonra kendi kendine tekrar açılıyor.\n\nEkranda tek bir satır beliriyor:\n\n“Zamandan saklanamazsın.”`,
      choices: [
        { text: "Telefonu sakla", next: "S4_HIDEPHONE", effect: { fear: 1 } },
        { text: "Mesajı tekrar aç", next: "S4_REOPEN", effect: { curiosity: 1 } },
        { text: "Odadan çık", next: "S2_DOOR", effect: { bravery: 1 } }
      ]
    },
    S3_SEARCH: {
      text: `Numarayı aratıyorsun.\n\nSonuç yok.\n\nAncak rehberinde aynı numaranın garip bir isimle kayıtlı olduğunu görüyorsun:\n\n“23:59”\n\nBunu kaydettiğini hatırlamıyorsun.`,
      choices: [
        { text: "Kişi kartını aç", next: "S4_CONTACT", effect: { curiosity: 1 } },
        { text: "Arama kayıtlarını kontrol et", next: "S4_LOGS", effect: { awareness: 1 } },
        { text: "Telefonu tamamen kapatmayı dene", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_VOICE: {
      text: `Sese doğru ilerliyorsun.\n\nBanyonun ışığı yanıyor.\n\nAynadaki yansıman bir saniye gecikmeli hareket ediyor.\n\nSen durduktan sonra yansıman gülümsüyor.`,
      choices: [
        { text: "Aynaya yaklaş", next: "S4_MIRROR", effect: { curiosity: 1 } },
        { text: "Uzaklaş", next: "S3_STAIRS", effect: { fear: 1 } },
        { text: "Aynaya dokun", next: "S4_TOUCH_MIRROR", effect: { bravery: 1, awareness: 1 } }
      ]
    },
    S3_STAIRS: {
      text: `Merdivenlere doğru koşuyorsun.\n\nAma bina bir tuhaf hissettiriyor.\n\nAşağı inmeye devam ediyorsun...\nama katlar hiç bitmiyor.\n\nÜçüncü katta, bir dairenin kapısı hafifçe aralık.`,
      choices: [
        { text: "Açık daireye gir", next: "S4_OPENFLAT", effect: { bravery: 1 } },
        { text: "İnmeye devam et", next: "LOOP_1", effect: { fear: 1 } },
        { text: "Kendi katına dön", next: "S3_RETURN", effect: { curiosity: 1 } }
      ]
    },
    S3_RETURN: {
      text: `Odana dönüyorsun.\n\nBir şeyler farklı.\n\nBir sandalye hareket etmiş.\nBir çekmece yarı açık.\nMasada daha önce orada olmayan bir fotoğraf duruyor.`,
      choices: [
        { text: "Fotoğrafa bak", next: "S4_PHOTO", effect: { curiosity: 1 } },
        { text: "Çekmeceyi aç", next: "S4_DRAWER", effect: { curiosity: 1 } },
        { text: "Yatağa otur ve hiçbir şey yapma", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_OBSERVE: {
      text: `Adam hareket etmiyor.\n\nBaşını hafifçe yana eğiyor ve bir kez daha binanın girişini işaret ediyor.\n\nCebindeki telefon titriyor.\n\n23:59`,
      choices: [
        { text: "Girişe bak", next: "S4_ENTRANCE", effect: { curiosity: 1 } },
        { text: "Pencereyi aç ve bağır", next: "S4_SHOUT", effect: { bravery: 1 } },
        { text: "Pencereden geri çekil", next: "S3_HIDE", effect: { fear: 1 } }
      ]
    },
    S3_HIDE: {
      text: `Perdeyi kapatıyorsun.\n\nBir saniye sonra camdan hafif bir tıklama sesi geliyor.\n\nBir kez tıklar...\nSonra sessizlik.`,
      choices: [
        { text: "Perdeyi tekrar aç", next: "S3_OBSERVE", effect: { curiosity: 1 } },
        { text: "Yatağın yanındaki çekmeceyi kontrol et", next: "S4_DRAWER", effect: { curiosity: 1 } },
        { text: "Kulaklarını kapat ve bekle", next: "LOOP_1", effect: { fear: 1 } }
      ]
    },
    S3_STREET: {
      text: `Merdivenlerden aşağı fırlayıp dışarı çıkıyorsun.\n\nSokak bomboş.\n\nAdam gitmiş.\n\nIslak yolda, bir sokak lambasının altında kırık bir saat duruyor.\n\nO da 23:59'u gösteriyor.`,
      choices: [
        { text: "Saati yerden al", next: "S4_BROKENWATCH", effect: { awareness: 1 } },
        { text: "Sokağı araştır", next: "S4_STREETLOOK", effect: { curiosity: 1 } },
        { text: "İçeri geri dön", next: "S4_ENTRANCE", effect: { fear: 1 } }
      ]
    },
    S4_SELF_TEXT: {
      text: `Yeni bir mesaj beliriyor:\n\n“Bunu ilk döngüde de sormuştun.”\n\nİlk döngü mü?\n\nEkran gidip geliyor.`,
      choices: [
        { text: "Sor: 'Kaç döngü oldu?'", next: "S5_COUNT", effect: { awareness: 1 } },
        { text: "Sor: 'Bana ne oldu?'", next: "S5_WHATHAPPENED", effect: { curiosity: 1 } },
        { text: "Cevap vermeyi bırak", next: "S5_COMMON_CLUE", effect: { fear: 1 } }
      ]
    },
    S4_CALL: {
      text: `Numarayı arıyorsun.\n\nÖnce sadece nefes sesi.\n\nSonra kendi sesin cevap veriyor:\n\n“Bu geceyi hatırlamıyorsun çünkü hatırlarsan...\nonunla yaşamak zorunda kalacaksın.”`,
      choices: [
        { text: "Dinlemeye devam et", next: "S5_RECORDING", effect: { awareness: 1 } },
        { text: "Kapat", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Sor: 'Neyden kaçıyorum?'", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_HIDEPHONE: {
      text: `Telefonu saklıyorsun.\n\nÖnündeki duvarda yavaşça bir cümle beliriyor:\n\n“Cihazı saklayabilirsin.\nZamanı değil.”`,
      choices: [
        { text: "Yazıya dokun", next: "S5_COMMON_CLUE", effect: { bravery: 1, awareness: 1 } },
        { text: "Odadan çık", next: "S2_DOOR", effect: { fear: 1 } },
        { text: "Telefonu geri al", next: "S4_REOPEN", effect: { curiosity: 1 } }
      ]
    },
    S4_REOPEN: {
      text: `Telefonun kilidini tekrar açıyorsun.\n\nBir fotoğraf tüm ekranı kaplıyor:\n\nYağmurlu bir yol.\nHasarlı bir araba.\nCamdaki kan izleri.`,
      choices: [
        { text: "Fotoğrafı yakınlaştır", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "Silmeyi dene", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Galeriyi aç", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_CONTACT: {
      text: `Kişi kartı senin eski numaranı gösteriyor.\n\nKayıtlı isim “Ben” değil.\n“Görmezden Gelme” yazıyor.`,
      choices: [
        { text: "Numarayı ara", next: "S4_CALL", effect: { bravery: 1 } },
        { text: "Kişi notlarını oku", next: "S5_TRUTH_HINT", effect: { curiosity: 1, awareness: 1 } },
        { text: "Kişi kartını kapat", next: "S5_COMMON_CLUE", effect: { fear: 1 } }
      ]
    },
    S4_LOGS: {
      text: `Arama geçmişini açıyorsun.\n\nAynı numara tekrar tekrar görüniyor.\n\nHer arama tam olarak 23:59'da yapılmış.`,
      choices: [
        { text: "En eski kaydı aç", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "En son kaydı aç", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Kayıtları kapat", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_MIRROR: {
      text: `Aynanın önünde duruyorsun.\n\nİçerideki kişi sana benziyor...\nama daha yaşlı, bitkin, hırpalanmış.\n\n“Kimsin sen?” diye fısıldadığında, cevap veriyor:\n\n“Gerçekten sonraki sen.”`,
      choices: [
        { text: "Onunla konuş", next: "S5_COMMON_CLUE", effect: { bravery: 1 } },
        { text: "Gözlerini kapat", next: "LOOP_2", effect: { fear: 1 } },
        { text: "Dikkatlice incele", next: "S5_TRUTH_HINT", effect: { curiosity: 1, awareness: 1 } }
      ]
    },
    S4_TOUCH_MIRROR: {
      text: `Parmakların cama dokunuyor.\n\nSu gibi dalgalanıyor.\n\nZihninde bir an beliriyor:\n\nYağmur.\nBir çığlık.\nBir araba kapısı.\nKaranlıkta kırmızı ışıklar.`,
      choices: [
        { text: "Görüntünün derinliklerine it", next: "S6_MEMORY_GATE", effect: { bravery: 1, awareness: 1 } },
        { text: "Elini geri çek", next: "S5_COMMON_CLUE", effect: { fear: 1 } },
        { text: "Anıyı anlamaya çalış", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } }
      ]
    },
    S4_OPENFLAT: {
      text: `Daire boş.\n\nBir televizyon açık.\n\nDışarıdaki sokağın güvenlik kamerası görüntülerini gösteriyor.\n\nAynı adam orada durmuş, bekliyor.`,
      choices: [
        { text: "Ekranı dikkatlice izle", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Daireyi araştır", next: "S5_COMMON_CLUE", effect: { bravery: 1 } },
        { text: "Hemen çık", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_PHOTO: {
      text: `Fotoğrafta sen ve bir kadın varsınız.\n\nKadının yüzü kazınmış.\n\nFotoğrafın arkasında birisi şöyle yazmış:\n\n“O gece özür dilemedin.”`,
      choices: [
        { text: "Kimin olduğunu hatırlamaya çalış", next: "S6_WOMAN_REVEAL", effect: { awareness: 1 } },
        { text: "Yazıya tekrar bak", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Fotoğrafı parçala", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_DRAWER: {
      text: `Çekmecenin içinde üç şey buluyorsun:\n\n- Kırık bir araba anahtarı\n- Bir hastane bilekliği\n- Yarım kalmış bir mektup`,
      choices: [
        { text: "Araba anahtarını al", next: "S5_TRUTH_HINT", effect: { awareness: 1 } },
        { text: "Hastane bilekliğini oku", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Mektubu oku", next: "S6_WOMAN_REVEAL", effect: { bravery: 1, awareness: 1 } }
      ]
    },
    S4_ENTRANCE: {
      text: `Binanın girişinde duruyorsun.\n\nDuvarda bombeli bir ayna asılı.\n\nAynada, birisi arkanda duruyor.\n\nArkana döndüğünde, kimse yok.`,
      choices: [
        { text: "Aynaya tekrar bak", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Sokağa çık", next: "S3_STREET", effect: { bravery: 1 } },
        { text: "Asansöre bin", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_SHOUT: {
      text: `Pencereden bağırıyorsun:\n\n“Kimsin sen?!”\n\nAdam aşağıdan cevap veriyor:\n\n“Sen hatırlayana kadar buradayım.”`,
      choices: [
        { text: "Aşağı in", next: "S3_STREET", effect: { bravery: 1 } },
        { text: "Neyi hatırlamam gerektiğini sor", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Pencereyi kapat", next: "S3_HIDE", effect: { fear: 1 } }
      ]
    },
    S4_BROKENWATCH: {
      text: `Saatin arkasında bir mesaj kazılı:\n\n“00:00 olmadan onunla yüzleş.”`,
      choices: [
        { text: "Mesaj üzerine düşün", next: "S5_COMMON_CLUE", effect: { awareness: 1 } },
        { text: "Saati cebine koy", next: "S5_COMMON_CLUE", effect: { curiosity: 1 } },
        { text: "Saati fırlatıp at", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S4_STREETLOOK: {
      text: `Boş sokakta yürüyorsun.\n\nYağmurun altında, bir anlığına kaza yapmış bir arabanın silüetini görüyorsun.\n\nSonra yok oluyor.`,
      choices: [
        { text: "Göründüğü yere doğru git", next: "S6_MEMORY_GATE", effect: { bravery: 1, awareness: 1 } },
        { text: "Apartmana geri bak", next: "S5_TRUTH_HINT", effect: { curiosity: 1 } },
        { text: "Sokaktan kaç", next: "LOOP_2", effect: { fear: 1 } }
      ]
    },
    S5_COMMON_CLUE: {
      text: `Artık hissediyorsun.\n\nBu gece rastgele değil.\n\nBir şeyler oldu.\n\nKorkunç bir şeyler.\n\nEtrafındaki her garip detay tek bir gerçeği işaret ediyor:\n\nZamana hapsolmadın.\nReddişine hapsoldun.`,
      choices: [
        { text: "Kendini hatırlamaya zorla", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Dışarıdaki adamı bul", next: "S6_FIND_MAN", effect: { bravery: 1 } },
        { text: "Her şeyi reddet", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_COUNT: {
      text: `Bir mesaj geliyor:\n\n“Bu senin dokuzuncu döngün.”\n\nDokuzuncu.\n\nHissettiğin korkunun bu geceden daha eski olduğunu aniden fark ediyorsun.`,
      choices: [
        { text: "Neden hep başarısız olduğunu sor", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Nasıl durduracağını sor", next: "S6_FIND_MAN", effect: { curiosity: 1 } },
        { text: "Mesajı sil", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_WHATHAPPENED: {
      text: `Ekran tekrar aydınlanıyor:\n\n“O gece, birini geride bıraktın.”`,
      choices: [
        { text: "Kimi olduğunu sor", next: "S6_WOMAN_REVEAL", effect: { curiosity: 1 } },
        { text: "Senin suçun olup olmadığını sor", next: "S6_GUILT", effect: { awareness: 1 } },
        { text: "İnanmayı reddet", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_RECORDING: {
      text: `Kayıt devam ediyor.\n\n“Hala arabanın içindeydi.\nVe sen yürüyüp gittin.”`,
      choices: [
        { text: "Her şeyi hatırla", next: "S6_MEMORY_GATE", effect: { awareness: 1 } },
        { text: "Tekrar dinle", next: "S6_GUILT", effect: { curiosity: 1 } },
        { text: "Aramayı sonlandır", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S5_TRUTH_HINT: {
      text: `Parçalar netleşiyor.\n\nYağmur.\nBir kaza.\nBir kadın.\nBir kavga.\nAffedemediğin bir seçim.\n\nHala gerçeğin tamamını hatırlamıyorsun,\nama artık şeklini biliyorsun.`,
      choices: [
        { text: "Kadını hatırla", next: "S6_WOMAN_REVEAL", effect: { awareness: 1 } },
        { text: "Kazayı hatırla", next: "S6_MEMORY_GATE", effect: { curiosity: 1 } },
        { text: "Hepsini inkar et", next: "LOOP_3", effect: { fear: 1 } }
      ]
    },
    S6_MEMORY_GATE: {
      text: `Anılar kesik kesik zihnine çarpıyor.\n\nÖn cama boşalan yağmur.\n\nŞiddetli bir tartışma.\n\nKadının ağlayışı.\n\nÇarpışma.\n\nParçalanmış bir araba.\n\nDışarı çıktın.\n\nAma onu çekip çıkarmadın.\n\nGittin.`,
      choices: [
        { text: "Gerçeği tamamen kabul et", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Kendini savun", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Önce adamı bul", next: "S6_FIND_MAN", effect: { bravery: 1 } }
      ]
    },
    S6_WOMAN_REVEAL: {
      text: `Onu hatırlıyorsun.\n\nSevdiğin biriydi.\n\nYa da sevmiş olduğun.\n\nO gece, senden gitmemeni istemişti.\n\nAma sen gittin.\n\nVe kazadan sonra, tekrar gittin.`,
      choices: [
        { text: "Ona ne olduğuyla yüzleş", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Gittiğini kabul etmeyi reddet", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Önce dışarıdaki adamla konuş", next: "S6_FIND_MAN", effect: { bravery: 1 } }
      ]
    },
    S6_GUILT: {
      text: `Şimdi asıl gerçeği anlıyorsun.\n\nDöngü kazadan doğmadı.\n\nSuçluluğu taşıyamayıp reddedişinden doğdu.`,
      choices: [
        { text: "Suçunu kabul et", next: "S7_FULL_MEMORY", effect: { awareness: 1 } },
        { text: "Kendini affetmeye çalış", next: "S7_CONFRONT_MAN", effect: { curiosity: 1 } },
        { text: "Hepsini tekrar göm", next: "LOOP_4", effect: { fear: 1 } }
      ]
    },
    S6_FIND_MAN: {
      text: `Onu sonunda buluyorsun.\n\nLoş bir sokak lambasının altında.\n\nSana dönüyor.\n\nBu sensin.\n\nDaha yaşlı.\nBitkin.\nKırılmış.\n\nYavaşça konuşuyor:\n\n“Ben senin hatırlamayı seçen halinim.”`,
      choices: [
        { text: "Her şeyi açıklamasını iste", next: "S7_CONFRONT_MAN", effect: { curiosity: 1 } },
        { text: "O senin olamaz", next: "S7_DENIAL", effect: { fear: 1 } },
        { text: "Bunu bitirmek istediğini söyle", next: "S7_FINAL_GATE", effect: { bravery: 1 } }
      ]
    },
    S7_CONFRONT_MAN: {
      text: `Sana gerçeği anlatıyor.\n\nHer döngüde sınıra ulaştın.\nHer döngüde geri adım attın.\n\n“Hatırlamanın seni yok edeceğini sanıyorsun,” diyor.\n“Ama inkarın seni zaten yok etti.”`,
      choices: [
        { text: "Kaza yerine git", next: "S7_FINAL_GATE", effect: { bravery: 1 } },
        { text: "Onun sesini duymayı iste", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Kaç", next: "LOOP_4", effect: { fear: 1 } }
      ]
    },
    S7_FULL_MEMORY: {
      text: `Şimdi her şeyi hatırlıyorsun.\n\nYağmur.\nÖfke.\nKaza.\nÇarpmadan sonraki sessizlik.\n\nOnu isteyerek öldürmedin.\n\nAma onu orada bıraktın.\n\nVe bu gerçek senin hapishanen oldu.`,
      choices: [
        { text: "Yaptığını kabul et", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Suçluluğun seni yutmasına izin ver", next: "ENDING_DARK_GUILT", effect: { fear: 1 } },
        { text: "Gerçekle yaşamayı dene", next: "S7_FINAL_GATE", effect: { curiosity: 1 } }
      ]
    },
    S7_DENIAL: {
      text: `Hayır.\n\nBunu reddediyorsun.\n\nBinalar etrafında bükülüyor.\nSokak eğriliyor.\nBoş pencerelerden telefonlar çalıyor.\n\n23:59 saati her yerde beliriyor.\n\nDünya artık yalanını taşıyamıyor.`,
      choices: [
        { text: "İnkar etmeye devam et", next: "ENDING_ENDLESS_LOOP", effect: { fear: 1 } },
        { text: "Son saniyede geri dön", next: "S7_FINAL_GATE", effect: { awareness: 1 } },
        { text: "Dışarıdaki adama saldır", next: "ENDING_BECOME_THE_MAN", effect: { bravery: 1 } }
      ]
    },
    S7_FINAL_GATE: {
      text: `Kazanın olduğu yerde duruyorsun.\n\nYağmur daha şiddetli yağıyor.\n\nİlk defa, saat 23:59 ile 00:00 arasında titriyor.\n\nKaranlığın içinden tanıdık bir ses geliyor:\n\n“Yine mi kaçacaksın?”`,
      choices: [
        { text: "Hayır. Gerçeği kabul ediyorum.", next: "ENDING_TRUE_RELEASE", effect: { awareness: 1 } },
        { text: "Seni kurtarmalıydım.", next: "ENDING_FORGIVENESS", effect: { awareness: 1, curiosity: 1 } },
        { text: "Arkanı dön ve kaç", next: "ENDING_ENDLESS_LOOP", effect: { fear: 1 } },
        { text: "Yaşlı haline doğru yürü", next: "ENDING_BECOME_THE_MAN", effect: { bravery: 1 } }
      ]
    },
    LOOP_1: {
      text: `Her yer kararıyor.\n\nKulaklarında bir çınlama sesi.\n\nGözlerini tekrar açıyorsun.\n\nTelefonun ekranı karanlıkta parlıyor.\n\n23:59\n\nBunun daha önce olduğunu hissediyorsun.`,
      choices: [
        { text: "Tekrar başla", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_2: {
      text: `Oda kırılan bir cam gibi parçalanıyor.\n\nBir saniyeliğine yağmur, farlar ve kan görüyorsun.\n\nSonra—\n\nTekrar uyanıyorsun.\n\n23:59`,
      choices: [
        { text: "Döngüyü tekrar başlat", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_3: {
      text: `Karanlık sahneyi yutuyor.\n\nBu sefer sıfırlanış canını yakıyor.\n\nTekrar odandasın.\n\n23:59\n\nAma artık biliyorsun:\nBir şeyler senin cevabını bekliyor.`,
      choices: [
        { text: "Tekrar dene", next: "S1", effect: {}, loop: true }
      ]
    },
    LOOP_4: {
      text: `Dünya içine katlanıyor.\n\nHer şey sıfırlanmadan önce bir fısıltı sana ulaşıyor:\n\n“Artık ne olduğunu biliyorsun.\nVe hala kaçıyorsun.”\n\nUyanıyorsun.\n\n23:59`,
      choices: [
        { text: "Geceyle tekrar yüzleş", next: "S1", effect: {}, loop: true }
      ]
    },
    ENDING_TRUE_RELEASE: {
      ending: true,
      title: "SON: GERÇEK KURTULUŞ",
      text: `Kaçmıyorsun.\n\nYalan söylemiyorsun.\n\nBaşka yere bakmıyorsun.\n\nİlk defa, gerçeğin içinde kalmasına izin veriyorsun.\n\nSaat değişiyor.\n\n00:00\n\nDöngü kırılıyor.\n\nGeçmişten kaçtığın için değil—\nonunla yüzleştiğin için.`,
      sub: "En güçlü son. Kabul ediş döngüyü bozar."
    },
    ENDING_FORGIVENESS: {
      ending: true,
      title: "SON: AFFEDİLİŞ",
      text: `Yağmurun içine fısıldıyorsun:\n\n“Seni kurtarmalıydım.”\n\nUzun bir sessizlik oluyor.\n\nSonra onun sesi cevap veriyor:\n\n“Geç kaldın.\nAma sonunda kaçmayı bıraktın.”\n\nDünya yumuşuyor.\n\nGözlerini tekrar açtığında bir hastane odasındasın.\n\nBu sefer, saat ilerliyor.`,
      sub: "Hüzünlü ama iyileştirici bir son."
    },
    ENDING_ENDLESS_LOOP: {
      ending: true,
      title: "SON: SONSUZ DÖNGÜ",
      text: `Arkanı dönüyorsun.\n\nYine.\n\nHer şey karanlığa gömülüyor.\n\nTelefonunun ekranı tekrar aydınlandığında şöyle yazıyor:\n\n23:59\n\nAma bu sefer, duvar kağıdı farklı.\n\nOradaki yüz artık tamamen seninmiş gibi hissettirmiyor.`,
      sub: "Hiçbir şeyden kaçamadın. Döngü artık senin daha büyük bir parçana sahip."
    },
    ENDING_BECOME_THE_MAN: {
      ending: true,
      title: "SON: O ADAMA DÖNÜŞMEK",
      text: `Yaşlı haline doğru bir adım atıyorsun.\n\nYorgun görünüyor.\n\nRahatlamış.\n\nSanki senin onun yerini almanı bekliyormuş gibi.\n\nSıradaki döngü başlıyor.\n\nBinanın içinde birisi perdeyi açıyor.\n\nVe şimdi, aşağıdaki yolda bekleyen kişi sensin.`,
      sub: "En karanlık sürpriz. Döngüden kaçamadın—onu devraldın."
    },
    ENDING_DARK_GUILT: {
      ending: true,
      title: "SON: KARANLIK SUÇLULUK",
      text: `Her şeyi hatırlıyorsun.\n\nVe kabul etmek yerine, içinde boğuluyorsun.\n\nDöngü sıfırlanmıyor.\n\nDerinleşiyor.\n\nArtık oda yok, apartman yok, telefon yok.\n\nSadece sonsuz yağmur, parçalanmış metal ve başarısız olduğun o an—sonsuza dek tekrarlanıyor.`,
      sub: "Gerçeği hatırladın ama onunla hayatta kalamadın."
    }
  }
};
 
 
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
  if(scene.soundFile){
    let audio = new Audio(scene.soundFile);
    audio.volume = state.volume;
    audio.play(); 
  }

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
