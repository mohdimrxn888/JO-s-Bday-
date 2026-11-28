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
  /* the hint line under the console */
  lockHint: "hint: the last 4 digits of the number every aunty wants for her daughter 👀",
  /* extra hints, one per SELECT press */
  passcodeHint: [
    "STILL STUCK? IT STARTS WITH +91. WE ONLY NEED HOW IT ENDS.",
    "THE ONE MUMMY CALLS 10 TIMES WHEN YOU DON'T REPLY. LAST 4.",
  ],
  /* plays on the lock screen only (starts on his first tap, stops at START) */
  lockSong: "assets/lock/raise-a-glass-for-joseph.mp3",

  /* ---------- MISSION 01: the secret message ----------
     He has to hit this button combo on the virtual controller to fill the
     love meter. Buttons: A B X Y UP DOWN LEFT RIGHT LB RB               */
  loveCombo: ["A", "B", "X", "Y", "UP", "UP", "DOWN", "LB", "RB", "A"],
  coverLine: ["we love you more", "than you love", "your xbox"],
  secretLetter: [
    "we've put together a little something for you. A collection of memories, laughs, and messages from the people who've been part of your journey.",
    "So, JO, press START. Your birthday level awaits. 🎮",
    "Happy 21st!",
  ].join("\n\n"),
  letterSignoff: "Love you, the squad ❤️",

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
    /* wide: "16 / 9" (or the photo's own shape) makes a landscape tile across two columns.
       pos: which part of a tall photo stays in view, "x% y%" (0% = top). */
    { src: "assets/photos/jo-labcoat.jpg", caption: "Dr. JO, loading…" },
    { src: "assets/photos/jo-studying.jpg", caption: "USMLE grind, 2 a.m.", pos: "50% 0%" },
    { src: "assets/photos/squad-boys.jpg", caption: "the boys 🫶", wide: "4 / 3" },
    { src: "assets/photos/jo-scrubs.jpg", caption: "scrubs & sneakers era" },
    { src: "assets/photos/jo-hostel-cap.jpg", caption: "hostel mode: ON", pos: "50% 15%" },
    { src: "assets/photos/jo-laughing.jpg", caption: "caught him laughing", pos: "50% 15%" },
    { src: "assets/photos/squad-scrubs.jpg", caption: "squad in scrubs" },
    { src: "assets/photos/squad-campus.jpg", caption: "campus crew", wide: "16 / 9" },
    { src: "assets/photos/jo-bw.jpg", caption: "a classic, in black & white" },
    { src: "assets/photos/jo-glitch.jpg", caption: "face.exe has stopped working", pos: "50% 44%" },
    { src: "assets/photos/squad-trio.jpg", caption: "the trio", wide: "16 / 9" },
    { src: "assets/photos/jo-maroon-tee.jpg", caption: "caught experiencing mood swings" },
    /* a note instead of a photo */
    {
      note: {
        head: "📸 SAVE FILE INCOMPLETE",
        body: "We need more photos together. Building this vault: 30% coding, 70% digging through our galleries for ONE pic with you in it. 😩",
        quest: "LEVEL 22 QUEST: MORE SELFIES. STARTS AT THE TREAT 📸",
      },
      caption: "photo not found 🔍",
    },
  ],

  /* ---------- MISSION 04: soundtrack ----------
     Short clips (the best ~45 s of each song) in assets/music/. */
  songs: [
    { title: "Tearin' Up My Heart", artist: "*NSYNC", src: "assets/music/song1.mp3" },
    { title: "Love Nwantiti", artist: "CKay", src: "assets/music/song2.mp3" },
    { title: "Double Take", artist: "Dhruv", src: "assets/music/song3.mp3" },
    { title: "Without Me", artist: "Halsey", src: "assets/music/song4.mp3" },
    { title: "Don't Let Me Down", artist: "The Chainsmokers", src: "assets/music/song5.mp3" },
    { title: "Stay", artist: "The Kid LAROI & Justin Bieber", src: "assets/music/song6.mp3" },
    { title: "Laugh Now Cry Later", artist: "Drake ft. Lil Durk", src: "assets/music/song7.mp3" },
  ],

  /* ---------- MISSION 05: the squad's game cases (Xbox style) ----------
     photo:   the duo pic (friend + JO) on the cover and the disc. "" shows a big initial instead.
     pos:     which part of the photo shows on the cover, "x% y%".
     zoom:    1 = the whole cover; 1.3 = 30% closer. origin: the point it zooms towards. light: 1.3 = brighter.
     edition: the cover line "PART 21 · ___ EDITION".
     fit: "whole" shows the whole (tall) photo with blurred sides; titleAt: "27%" moves the title up
              (for a photo whose faces are far apart, so the name sits between them).
     message: their letter (inside the case). Use \n\n for a new paragraph. "" hides that case. */
  friends: [
    {
      name: "Imran", photo: "assets/photos/duo-imran.jpg", pos: "30% 0%", zoom: 1.25, origin: "34% 0%", edition: "Brotherhood",
      message: [
        "Many Many happy returns of the day Joseph. May god bless you! stay the same you are..",
        "i think we need to spend more time together and build better connection..i am seeing you working hard for usmle every day and i really appreciate it! i know you have a good soul and i hope this entire thing will make you happy without feeling cringe haha..",
        "enjoy your day and lets keep roasting ppl around.",
        "thankyou for helping me with video production, you have been there with me when i had 2k followers, i do remember every effort you have made for me.",
        "thanks jo! i love you brother.",
      ].join("\n\n"),
    },
    {
      name: "Abhin", photo: "assets/photos/duo-abhin-hd.jpg", fit: "whole", titleAt: "27%", edition: "Squad",
      message: "Happy 21st, Jo! 🎂\n\nWishing you a year full of wins: in exams, in games and in life. May all those late nights pay off big. Proud of you, bro. Have a great one! 🙌",
    },
    {
      name: "Samjid", photo: "assets/photos/duo-samjid.jpg", pos: "50% 0%", zoom: 1.6, origin: "51% 0%", edition: "Blessed",
      message: "Happy birthday Joseph! 🎉\n\nMay God bless you with good health, happiness and success in everything you do. All the best for USMLE, future doctor, you've got this. Stay blessed, brother 🤍",
    },
    {
      name: "Sayana", photo: "assets/photos/duo-sayana.jpg", pos: "46% 50%", edition: "GOAT",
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
      name: "Shreya", photo: "assets/photos/duo-shreya-selfie.jpg", pos: "50% 65%", zoom: 1.2, origin: "47% 32%", edition: "Rage-Bait",
      message: [
        "Happyyy Birthday Josephhhh!!!🧸♥️",
        "Wishing you happiness, success, good health and everything your heart wishes for!Hope you never lose your talent for rage-baiting and then acting like you’ve done absolutely nothing wrong. And hopefully this year finally teach you to stop overthinking and blaming me for absolutely everything🐣 PLEASE……and i really really hope this year bless you with some common sense too😭😭….May your mood swings be manageable, unnecessary conclusions be fewer and your happiness levels remain high…..Ohhhh and of course cheers to being first in everything, because second place clearly isn’t an option for you, righttttt??😭 keep winning at life (and occasionally lose an argument to me) Jokes apart…..i’m glad that we’ve met!!!🐣",
        "Have the happiest birthday Josephhhh!!!",
      ].join("\n\n"),
    },
    {
      name: "Gouri", photo: "assets/photos/duo-gouri.jpg", pos: "50% 10%", edition: "Bestie",
      message: "Happy birthday Joseph! 🎂✨\n\nWishing you a year full of laughter, good health and big wins. May all your hard work pay off and every dream on your list come true. Stay as kind and genuine as you are. Have the best day! 🤍",
    },
    {
      name: "Sangamithra", photo: "assets/photos/duo-sangamithra.jpg", pos: "40% 50%", zoom: 1.15, origin: "50% 100%", light: 1.3, edition: "Irreplaceable",
      message: "Happy birthday jo...you are the most annoying yet irreplaceable guy in my life 😁 but deep down you are the most genuine and caring person i know ❤️ thankyou for always having my back even if you pretend you dont 🫣 never change idiot 😌 have a best birthday ever ✨",
    },
  ],

  /* ---------- MISSION 06: the birthday-wish video ---------- */
  /* src: "" hides this section. poster: the picture shown before PLAY. */
  video: { src: "assets/video/birthday-wish.mp4", poster: "assets/video/birthday-wish.jpg" },

  /* ---------- BONUS LEVEL: the treat wheel ----------
     It always lands on one of the winners, after crawling up to the option listed right AFTER
     that winner (so it looks like it will stop on "No Treat" / "Mess Food"). Keep each winner
     directly before its fake-out in this list. */
  treat: {
    question: "where are you taking us for the birthday treat, JO?",
    options: ["Basaking", "Ali Baba", "No Treat", "KFC", "Faizal Shop", "Book Cafe", "Sulthan Ahmet", "Mess Food", "Local Fried Chicken", "Iris Cafe"],
    winners: ["Ali Baba", "Sulthan Ahmet"],
  },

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
