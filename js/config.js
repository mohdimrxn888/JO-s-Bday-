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
  passcode: "8018",
  passcodeHint: "LAST 4 DIGITS OF YOUR PHONE NO.",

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
    { title: "Tearin' Up My Heart", artist: "*NSYNC", src: "assets/music/song1.mp3" },
    { title: "Love Nwantiti", artist: "CKay", src: "assets/music/song2.mp3" },
    { title: "Double Take", artist: "Dhruv", src: "assets/music/song3.mp3" },
    { title: "Without Me", artist: "Halsey", src: "assets/music/song4.mp3" },
    { title: "Don't Let Me Down", artist: "The Chainsmokers", src: "assets/music/song5.mp3" },
    { title: "Stay", artist: "The Kid LAROI & Justin Bieber", src: "assets/music/song6.mp3" },
  ],

  /* ---------- MISSION 05: squad UNO cards ----------
     photo: the duo pic (friend + JO). "" shows a "photo coming soon" card.
     focus: "x% y%" = the spot in the photo (between the faces) that sits in the middle of the card's oval.
     zoom:  how big the photo is (1 = as tall as the oval; smaller fits more people in).
     message: their letter. Use \n\n for a new paragraph.               */
  friends: [
    { name: "Imran", photo: "assets/photos/duo-imran.jpg", focus: "34% 25%", zoom: 1.32, message: "✏️ Imran's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Abhin", photo: "", message: "✏️ Abhin's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Samjid", photo: "assets/photos/duo-samjid.jpg", focus: "53% 15%", zoom: 1.4, message: "✏️ Samjid's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    {
      name: "Sayana", photo: "assets/photos/duo-sayana.jpg", focus: "49% 45%", zoom: 0.78,
      message: [
        "Hi Joseph,",
        "When you read this, you'll be 21 years old.... Imagine...😭 You're old...(coming from a 23-year-old, by the way 😗)... Anyway... also, I'm not responsible for any mental distress you may experience while reading this. 🙏",
        "We've been friends for more than a year now... and tbh, I didn't know we'd grow this close. I used to think you were that \"paavam guy in class with the glasses who didn't open his mouth unless he was asked something.\" But later, I got to know that you're the exact opposite. 😗 Also, the way you came into my life was soo random. 😭 Taste of India 🇮🇳 played an important role in this friendship. You should be grateful and pay them 100 dollars every month for bringing me into your life. 😗✌️",
        "Now, let's drop the part where I try to be funny (I'm funny, actually)... Anyway...",
        "Joseph... you're actually a good guy. I shouldn't be admitting this, but since it's your birthday, I will! After Shreya, you've also rented a little space in my heart, Joseph. (Pay me... you have many months' rent due 🙄). I think I just said I'd stop being funny... Never mind!",
        "Sometimes, you annoy me with your rage-baiting, but this whole friendship is built on mutual bullying, so it's fine.",
        "I'll always be that friend you can trust and be vulnerable with, Joseph. If there's ever a time when you get swallowed by your own thoughts, you can always come to me. I can sit with you through the whole thing. Maybe consider me a source of wisdom, Joseph.",
        "I know you don't always show what you feel and that you have a lot on your mind. Whenever you need someone to help you process the things running around in your mind, text me. 24/7 emotional support available. Contact: 73XXXXXXXX. Per session: 20 USD only. (Jk, Joseph 😭)",
        "And I hope life will be kinder to you in the coming years and that everything will work out in your favour. Also, you'll pass the test on your first attempt, Joseph. You're smart. 😌",
        "Congratulations in advance. ⭐️",
        "I wish you happiness and good health on your birthday.",
        "Consider taking us to Alibaba or Sultan Ahmet, Joseph. Special request. 😗",
        "Soooo.... Happiest birthday to you, kid! 👼",
        "Also Thank you for being friends with me... questionable life choice... but I appreciate it. 😌✌️",
        "With lots of fake love...\nThe GOAT – Sayana Asif 🥰",
      ].join("\n\n"),
    },
    {
      name: "Shreya", photo: "assets/photos/duo-shreya.jpg", focus: "49% 39%", zoom: 0.54,
      message: [
        "Happyyy Birthday Josephhhh!!!🧸♥️",
        "Wishing you happiness, success, good health and everything your heart wishes for!Hope you never lose your talent for rage-baiting and then acting like you’ve done absolutely nothing wrong. And hopefully this year finally teach you to stop overthinking and blaming me for absolutely everything🐣 PLEASE……and i really really hope this year bless you with some common sense too😭😭….May your mood swings be manageable, unnecessary conclusions be fewer and your happiness levels remain high…..Ohhhh and of course cheers to being first in everything, because second place clearly isn’t an option for you, righttttt??😭 keep winning at life (and occasionally lose an argument to me) Jokes apart…..i’m glad that we’ve met!!!🐣",
        "Have the happiest birthday Josephhhh!!!",
      ].join("\n\n"),
    },
    { name: "Gouri", photo: "", message: "✏️ Gouri's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
    { name: "Sangamithra", photo: "assets/photos/duo-sangamithra.jpg", focus: "46% 47%", zoom: 0.74, message: "✏️ Sangamithra's letter goes here.\n\nOpen js/config.js and paste the message in place of this text." },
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
