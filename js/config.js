/* =====================================================================
   EDIT ME 🎮  —  everything you can change for JO's birthday site
   ---------------------------------------------------------------------
   • Photos live in  assets/photos/   (any .jpg / .png)
   • Songs live in   assets/music/    (.mp3)
   • The video lives in assets/video/  (.mp4)
   To swap something: change the path / text below and refresh.
   To remove one: delete its { ... } block (and the comma after it).
   To add one: copy a block, paste it, change it.
   ===================================================================== */

window.BDAY = {
  name: "Joseph Ajith",
  nick: "JO",
  age: 21,
  born: 2005,
  dob: "29 · 11 · 2005",
  birthdayLong: "Sunday, 29 November 2026",

  /* ---------- lock screen ---------- */
  passcode: "2911",
  passcodeHint: "HIS BIRTHDAY  DD MM",

  /* ---------- MISSION 01: the secret message ----------
     He has to hit this button combo on the virtual controller to fill the
     love meter. Buttons: A B X Y UP DOWN LEFT RIGHT LB RB               */
  loveCombo: ["A", "B", "X", "Y", "UP", "UP", "DOWN", "LB", "RB", "A"],
  coverLine: ["we love you more", "than you love", "your xbox"],
  secretLetter:
    "Happy birthday, JO! 21 looks good on you.\n\n" +
    "From late-night study grinds to even later-night gaming sessions, you make everything more fun just by being there. " +
    "Future Dr. Joseph — we're so proud of you and everything you're working towards.\n\n" +
    "(✏️ replace this with the squad's real letter in js/config.js → secretLetter)",
  letterSignoff: "Love you, the squad",

  /* ---------- MISSION 02: player select ---------- */
  playerPhoto: "assets/photos/jo-white-jacket.jpg",
  playerClass: "Future Doctor · 3rd Year",
  stats: [
    { label: "GAMING", value: 99 },
    { label: "MUSIC TASTE", value: 100 },
    { label: "ANIME KNOWLEDGE", value: 96 },
    { label: "MED-SCHOOL GRIND", value: 98 },
    { label: "CUTENESS", value: 101 },
    { label: "SLEEP", value: 12 },
  ],
  perks: [
    "Special move: USMLE Crusher",
    "Passive: never without earphones",
    "Diet: pure veg 🥦 (non-veg? nope)",
    "Side quest: one more episode",
  ],
  /* sticker heads, shown as unlockable skins. hats: dots | stars | tinsel | stripes | glitter */
  heads: [
    { src: "assets/cutouts/head-1.png", hat: "stars" },
    { src: "assets/cutouts/head-2.png", hat: "tinsel" },
    { src: "assets/cutouts/head-3.png", hat: "dots" },
    { src: "assets/cutouts/head-4.png", hat: "stripes" },
    { src: "assets/cutouts/head-5.png", hat: "glitter" },
  ],

  /* ---------- MISSION 03: memory vault ----------
     src: ""  →  an empty save slot (placeholder)                         */
  memories: [
    { src: "assets/photos/jo-labcoat.jpg", caption: "Dr. JO, loading…" },
    { src: "assets/photos/squad-boys.jpg", caption: "the boys 🫶" },
    { src: "assets/photos/jo-studying.jpg", caption: "USMLE grind, 2 a.m." },
    { src: "assets/photos/jo-scrubs.jpg", caption: "scrubs & sneakers era" },
    { src: "assets/photos/squad-campus.jpg", caption: "campus crew" },
    { src: "assets/photos/jo-hostel-cap.jpg", caption: "hostel mode: ON" },
    { src: "assets/photos/jo-laughing.jpg", caption: "caught him laughing" },
    { src: "assets/photos/squad-scrubs.jpg", caption: "squad in scrubs" },
    { src: "assets/photos/jo-bw.jpg", caption: "a classic, in black & white" },
    { src: "assets/photos/squad-trio.jpg", caption: "the trio" },
    { src: "assets/photos/jo-puffer.jpg", caption: "winter fit check" },
    { src: "assets/photos/jo-maroon-tee.jpg", caption: "lost in a playlist" },
    { src: "assets/photos/jo-candid.jpg", caption: "listening face" },
    { src: "", caption: "empty slot" },
    { src: "", caption: "empty slot" },
    { src: "", caption: "empty slot" },
  ],

  /* ---------- MISSION 04: soundtrack ----------
     Put the .mp3 files in assets/music/ with these names (or change them). */
  songs: [
    { title: "Track 1 — add your pick", artist: "for JO", src: "assets/music/song1.mp3" },
    { title: "Track 2 — add your pick", artist: "for JO", src: "assets/music/song2.mp3" },
    { title: "Track 3 — add your pick", artist: "for JO", src: "assets/music/song3.mp3" },
    { title: "Track 4 — add your pick", artist: "for JO", src: "assets/music/song4.mp3" },
  ],

  /* ---------- MISSION 05: squad UNO cards ----------
     photo: the duo pic (friend + JO). "" shows a "photo coming soon" card.
     message: their letter. Use \n\n for a new paragraph.               */
  friends: [
    { name: "Imran", photo: "assets/photos/duo-imran.jpg", message: "✏️ Imran's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Abhin", photo: "", message: "✏️ Abhin's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Samjid", photo: "assets/photos/duo-samjid.jpg", message: "✏️ Samjid's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Sayana", photo: "assets/photos/duo-sayana.jpg", message: "✏️ Sayana's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Shreya", photo: "assets/photos/duo-shreya.jpg", message: "✏️ Shreya's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Gouri", photo: "", message: "✏️ Gouri's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Sangamithra", photo: "assets/photos/duo-sangamithra.jpg", message: "✏️ Sangamithra's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
  ],

  /* ---------- MISSION 06: the birthday-wish video ---------- */
  video: { src: "assets/video/birthday-wish.mp4", poster: "" },

  /* ---------- FINAL LEVEL: end credits ---------- */
  credits: [
    ["STARRING", "Joseph Ajith as JO"],
    ["DIRECTED BY", "the squad"],
    ["WRITTEN BY", "Imran · Abhin · Samjid · Sayana · Shreya · Gouri · Sangamithra"],
    ["SOUNDTRACK", "whatever JO has on repeat"],
    ["SPECIAL THANKS", "Xbox · anime · late-night playlists · coffee"],
    ["NO NON-VEG FOOD", "was harmed in the making of this birthday"],
  ],
  finale: {
    line: "LEVEL 21 COMPLETE",
    note: "Keep grinding, keep gaming, keep the music loud. We're proud of you — today and every level after.",
  },
};
